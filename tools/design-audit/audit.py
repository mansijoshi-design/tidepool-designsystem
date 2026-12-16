#!/usr/bin/env python3
"""Tidepool design-system audit (prototype).

Usage:  python3 audit.py <file.css|tokens.json> [--json out.json] [--md out.md]

Reads a client's CSS (custom properties + rules) or a flat/nested tokens JSON and measures how far it is
from a structured system. Every finding is tagged MEASURED (counted from the file) or SUGGESTED (a judgement
a designer should confirm). Nothing here edits the client's files.
"""
import re, sys, json, math, collections

# ---------- colour maths ----------
NAMED = {"white":"#ffffff","black":"#000000","transparent":None}
def hex_rgb(h):
    h=h.lstrip("#")
    if len(h)==3: h="".join(c*2 for c in h)
    if len(h)==8: h=h[:6]
    if len(h)!=6: return None
    try: return tuple(int(h[i:i+2],16) for i in (0,2,4))
    except ValueError: return None
def parse_color(s):
    s=s.strip().lower()
    if s in NAMED: return hex_rgb(NAMED[s]) if NAMED[s] else None
    if s.startswith("#"): return hex_rgb(s)
    m=re.match(r"rgba?\(([^)]+)\)",s)
    if m:
        p=[x for x in re.split(r"[\s,/]+",m.group(1)) if x]
        try: return tuple(int(float(x.strip("%"))*(2.55 if x.endswith("%") else 1)) for x in p[:3])
        except ValueError: return None
    m=re.match(r"hsla?\(([^)]+)\)",s)
    if m:
        p=[x for x in re.split(r"[\s,/]+",m.group(1)) if x]
        try:
            h=float(p[0].replace("deg",""))/360; sat=float(p[1].strip("%"))/100; l=float(p[2].strip("%"))/100
        except (ValueError,IndexError): return None
        def f(n):
            k=(n+h*12)%12; a=sat*min(l,1-l); return l-a*max(-1,min(k-3,9-k,1))
        return tuple(round(f(n)*255) for n in (0,8,4))
    return None
def lin(c):
    c/=255; return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def lum(rgb): r,g,b=map(lin,rgb); return 0.2126*r+0.7152*g+0.0722*b
def contrast(a,b):
    la,lb=lum(a),lum(b); hi,lo=max(la,lb),min(la,lb); return (hi+0.05)/(lo+0.05)
def oklab(rgb):
    r,g,b=map(lin,rgb)
    l=0.4122214708*r+0.5363325363*g+0.0514459929*b
    m=0.2119034982*r+0.6806995451*g+0.1073969566*b
    s=0.0883024619*r+0.2817188376*g+0.6299787005*b
    l,m,s=[x**(1/3) for x in (l,m,s)]
    return (0.2104542553*l+0.7936177850*m-0.0040720468*s,
            1.9779984951*l-2.4285922050*m+0.4505937099*s,
            0.0259040371*l+0.7827717662*m-0.8086757660*s)
def dE(a,b): return math.dist(oklab(a),oklab(b))

# ---------- tiny CSS parser ----------
def parse_css(text):
    text=re.sub(r"/\*.*?\*/","",text,flags=re.S)
    rules=[];stack=[];buf="";i=0
    ctx=[]
    for ch in text:
        if ch=="{":
            stack.append(buf.strip());buf=""
        elif ch=="}":
            if stack:
                head=stack.pop()
                if buf.strip(): rules.append((list(c for c in stack if c.startswith("@")),head,buf.strip()))
            buf=""
        else: buf+=ch
    out=[]
    for at,sel,body in rules:
        decls={}
        for d in body.split(";"):
            if ":" in d:
                k,v=d.split(":",1); decls[k.strip().lower()]=v.strip()
        out.append((at,sel,decls))
    return out

def json_to_css(text):
    data=json.loads(text); flat={}
    def walk(o,p):
        if isinstance(o,dict):
            if "$value" in o or "value" in o:
                v=o.get("$value",o.get("value"))
                if isinstance(v,(str,int,float)): flat["-".join(p)]=str(v)
            else:
                for k,v in o.items(): walk(v,p+[k])
        elif isinstance(o,(str,int,float)): flat["-".join(p)]=str(o)
    walk(data,[])
    return ":root{"+";".join("--%s:%s"%(re.sub(r"[^a-zA-Z0-9_-]","-",k),v) for k,v in flat.items())+"}"

COLOR_RE=re.compile(r"#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)")
VAR_RE=re.compile(r"var\(\s*(--[\w-]+)\s*(?:,\s*([^)]*))?\)")

ROLE_WORDS={"primary","secondary","danger","success","warning","info","error","foreground","background","border","surface","text","accent","brand","muted","subtle","default","disabled","focus","overlay","emphasis","on"}
APPEAR_WORDS={"blue","red","green","orange","yellow","grey","gray","dark","light","white","black","purple","pink","teal","offwhite","beige"}
COMPONENTS={ # Tidepool component -> selector hints
 "Button":r"btn|button","Input":r"input|text-?field","Select":r"select|dropdown-?select","Checkbox":r"check","Radio":r"radio",
 "Switch":r"switch|toggle","Alert":r"alert|banner|notice","Tag":r"tag|badge|chip|pill","Card":r"card|panel","Dialog":r"modal|dialog",
 "Menu":r"menu|dropdown","Tooltip":r"tooltip","Table":r"table","Tabs":r"tabs?\b|tab-","Avatar":r"avatar","Toast":r"toast|snackbar",
 "Progress":r"progress","Breadcrumb":r"breadcrumb","Sidebar":r"sidebar|side-?nav","Empty state":r"empty","Pagination":r"pagination|pager",
 "Top bar":r"topbar|top-bar|navbar|app-?bar|header-bar","Divider":r"divider|separator|hr\b"}

def audit(path):
    raw=open(path,encoding="utf-8").read()
    css=json_to_css(raw) if path.endswith(".json") else raw
    rules=parse_css(css)
    # variables
    vars_={}; var_light={}
    for at,sel,d in rules:
        if re.search(r"(^|,)\s*(:root|html|body|\*)\s*(,|$)",sel) and not any("prefers-color-scheme" in a for a in at):
            for k,v in d.items():
                if k.startswith("--"): var_light.setdefault(k,v)
    def resolve(v,depth=0):
        if depth>6: return v
        def rep(m):
            val=var_light.get(m.group(1))
            if val is None: return m.group(2) or m.group(0)
            return resolve(val,depth+1)
        return VAR_RE.sub(rep,v)
    findings=[];cats={}
    # 1 colours
    raw_colors=[];token_colors=[]
    def is_dark(at,sel): return any("prefers-color-scheme: dark" in a.replace("  "," ") or "prefers-color-scheme:dark" in a for a in at) or bool(re.search(r"dark",sel))
    for at,sel,d in rules:
        if is_dark(at,sel): continue   # count one theme only, so a light+dark system is not penalised for having both
        for k,v in d.items():
            for m in COLOR_RE.findall(v):
                (token_colors if k.startswith("--") else raw_colors).append(m.lower())
    all_literals=raw_colors+token_colors
    distinct=collections.OrderedDict()
    for c in all_literals:
        rgb=parse_color(c)
        if rgb: distinct.setdefault(rgb,c)
    cols=list(distinct)
    clusters=[]
    for rgb in cols:
        for cl in clusters:
            if dE(rgb,cl[0])<0.015: cl.append(rgb);break
        else: clusters.append([rgb])
    dup=[cl for cl in clusters if len(cl)>1]
    used_var=sum(1 for _,_,d in rules for k,v in d.items() if not k.startswith("--") and "var(--" in v and COLOR_RE.search(resolve(v)) )
    raw_n=len(raw_colors)
    cats["Colour"]=dict(
      measured=["%d distinct colours in the light theme (%d raw values written straight into rules, %d defined as variables)"%(len(cols),raw_n,len(token_colors)),
                "%d groups of very close colours: %s"%(len(dup)," | ".join(", ".join("#%02x%02x%02x"%c for c in cl[:4]) for cl in dup[:4])) if dup else "No very close colours found"],
      score=max(0,100-max(0,len(cols)-40)*2-len(dup)*8-min(40,raw_n*1.5)))
    # 2 naming
    names=[k for k in var_light if COLOR_RE.search(var_light[k])]
    role=sum(1 for n in names if set(re.split(r"[-_]",n[2:].lower()))&ROLE_WORDS)
    appear=sum(1 for n in names if set(re.split(r"[-_]",n[2:].lower()))&APPEAR_WORDS or re.search(r"\d$",n))
    cats["Naming"]=dict(
      measured=["%d of %d colour variables are named by role (primary, danger, border...); %d are named by appearance or number (blue, grey3...)"%(role,len(names),appear) if names else "No colour variables defined"],
      score=(100*role/len(names)) if names else 0)
    # 3 spacing / type / radius / shadow
    sp=collections.Counter();fs=collections.Counter();rad=collections.Counter();sh=collections.Counter()
    for at,sel,d in rules:
        for k,v in d.items():
            if k.startswith("--"): continue
            vv=resolve(v)
            if re.match(r"(padding|margin|gap)",k):
                for n in re.findall(r"(-?\d+(?:\.\d+)?)px",vv): sp[float(n)]+=1
            if k=="font-size":
                for n in re.findall(r"(\d+(?:\.\d+)?)px",vv): fs[float(n)]+=1
            if k=="border-radius":
                for n in re.findall(r"(\d+(?:\.\d+)?)px",vv): rad[float(n)]+=1
            if k=="box-shadow": sh[vv]+=1
    off=[n for n in sp if n%4!=0 and n!=0]
    cats["Spacing"]=dict(measured=["%d distinct spacing values; %d are off a 4px grid (%s)"%(len(sp),len(off),", ".join("%gpx"%n for n in sorted(off)[:8]))],
      score=max(0,100-len(off)*9-max(0,len(sp)-8)*3))
    cats["Type and shape"]=dict(measured=["%d font sizes (%s)"%(len(fs),", ".join("%gpx"%n for n in sorted(fs))),
      "%d corner radii (%s)"%(len(rad),", ".join("%gpx"%n for n in sorted(rad))),"%d different shadows"%len(sh)],
      score=max(0,100-max(0,len(fs)-7)*6-max(0,len(rad)-4)*8-max(0,len(sh)-3)*8))
    # 4 contrast
    bad=[];checked=0
    for at,sel,d in rules:
        if re.search(r"disabled",sel) or is_dark(at,sel): continue   # inactive controls are exempt from WCAG contrast; dark is checked separately
        fg=d.get("color");bg=d.get("background") or d.get("background-color")
        if fg and bg:
            f=parse_color(resolve(fg).split()[0] if resolve(fg).split() else "");b=None
            for tok in resolve(bg).split():
                b=parse_color(tok)
                if b: break
            if f and b:
                checked+=1;r=contrast(f,b)
                size=None
                try: size=float(re.search(r"([\d.]+)px",d.get("font-size","")).group(1))
                except Exception: pass
                if r<4.5: bad.append((sel.strip(),round(r,1)))
    cats["Contrast"]=dict(measured=["%d of %d text and background pairs are below 4.5:1%s"%(len(bad),checked,(" ("+", ".join("%s %s:1"%(s,r) for s,r in bad[:6])+")") if bad else "")],
      score=100*(1-len(bad)/checked) if checked else 50)
    # 5 themes
    dark=bool(re.search(r"prefers-color-scheme\s*:\s*dark|data-theme\s*=\s*[\"']?dark|\.(?:theme-)?dark\s*[,{ >.\[:]",css))
    cats["Dark mode"]=dict(measured=["Dark mode found" if dark else "No dark mode found"],score=100 if dark else 0)
    # 6 components
    sels=" ".join(s for _,s,_ in rules).lower()
    found={c for c,p in COMPONENTS.items() if re.search(p,sels)}
    missing=[c for c in COMPONENTS if c not in found]
    btn=sorted({s.strip() for _,s,_ in rules if re.match(r"\.(btn|button)\b[\w-]*$",s.strip().split(",")[0].split(":")[0])})
    plain=[b for b in btn if not re.search(r"primary|secondary|danger|ghost|outline|text|sm|lg|disabled|hover",b)]
    para=[]
    if len(plain)>1: para.append("%d unrelated button classes (%s) doing the same job"%(len(plain),", ".join(plain)))
    cards=sorted({s.strip() for _,s,_ in rules if re.match(r"\.card\d*$",s.strip())})
    if len(cards)>1: para.append("%d card variants (%s)"%(len(cards),", ".join(cards)))
    cats["Components"]=dict(measured=["%d of %d common components have styles: missing %s"%(len(found),len(COMPONENTS),", ".join(missing) if missing else "none"),
        *(["Parallel versions: "+"; ".join(para)] if para else [])],
      score=max(0,100*len(found)/len(COMPONENTS)-len(para)*10))
    weights={"Colour":2,"Naming":2,"Spacing":1,"Type and shape":1,"Contrast":3,"Dark mode":1,"Components":2}
    total=sum(cats[k]["score"]*w for k,w in weights.items())/sum(weights.values())
    for k in cats: cats[k]["score"]=round(cats[k]["score"])
    return dict(file=path,score=round(total),categories=cats,missing_components=missing,
                near_duplicate_groups=[["#%02x%02x%02x"%c for c in cl] for cl in dup],
                low_contrast=bad,off_grid_spacing=sorted(off))

SUGGEST={
 "Colour":"SUGGESTED: merge each group of very close colours into one colour and keep one neutral ramp. A designer should choose which value to keep.",
 "Naming":"SUGGESTED: rename by role (background-primary, foreground-default, border-danger). Tidepool's names are the target.",
 "Spacing":"SUGGESTED: snap to the 4px scale (space-1 to space-12) and review components that visibly change.",
 "Type and shape":"SUGGESTED: reduce to one type scale, three radii and three shadows (sm, md, lg).",
 "Contrast":"SUGGESTED: darken the foreground or the fill until each pair reaches 4.5:1; confirm brand colours with the client.",
 "Dark mode":"SUGGESTED: generate dark values from the repaired tokens, as the Brand Studio does.",
 "Components":"SUGGESTED: merge parallel versions into one component with variants, and add the missing components from Tidepool.",
}
def to_md(r):
    L=["# Design system audit","","File: `%s`"%r["file"],"","**Health score: %d / 100**"%r["score"],"",
       "MEASURED lines are counted from the file. SUGGESTED lines are judgements a designer should confirm.","",
       "| Area | Score |","|---|---|"]
    L+=["| %s | %d |"%(k,v["score"]) for k,v in r["categories"].items()]
    for k,v in r["categories"].items():
        L+=["","## %s (%d)"%(k,v["score"])]
        L+=["- MEASURED: "+m for m in v["measured"]]
        if v["score"]<80: L.append("- "+SUGGEST[k])
    return "\n".join(L)+"\n"
if __name__=="__main__":
    a=sys.argv[1:]
    if not a: sys.exit(__doc__)
    r=audit(a[0]); md=to_md(r)
    if "--json" in a: open(a[a.index("--json")+1],"w").write(json.dumps(r,indent=2))
    if "--md" in a: open(a[a.index("--md")+1],"w").write(md)
    print(md)
