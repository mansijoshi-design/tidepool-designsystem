#!/usr/bin/env python3
"""Map a client's design system onto Tidepool (prototype).

Usage:  python3 map.py <client.css|tokens.json> [--md mapping.md] [--json mapping.json] [--brand brand-inputs.json]

For each colour, spacing value, radius, font size, shadow and component in the client's file it proposes the
Tidepool token or component it should become, with a confidence (high / medium / low), and lists what has no
match. It also extracts the brand identity (primary, secondary, font, corner radii) that the Brand Studio needs.
Mappings are SUGGESTED: a designer confirms them. Nothing edits the client's files.
"""
import re, sys, json, math, collections
sys.path.insert(0, __import__("os").path.dirname(__import__("os").path.abspath(__file__)))
import audit as A

SPACE=[4,8,12,16,20,24,32,40,48]; RADII={"sm":6,"md":10,"lg":16}; TYPE=[12,14,18,24]

def hue_class(rgb):
    L,a,b=A.oklab(rgb); C=math.hypot(a,b); h=(math.degrees(math.atan2(b,a))+360)%360
    if C<0.015: return "neutral",L,C,h
    if h<50 or h>=345: return "danger",L,C,h
    if h<115: return "warning",L,C,h
    if h<175: return "success",L,C,h
    return "primary",L,C,h
def hexs(rgb): return "#%02x%02x%02x"%rgb

def load(path):
    raw=open(path,encoding="utf-8").read()
    css=A.json_to_css(raw) if path.endswith(".json") else raw
    rules=A.parse_css(css); light={}
    for at,sel,d in rules:
        if re.search(r"(^|,)\s*(:root|html|body|\*)\s*(,|$)",sel) and not any("prefers-color-scheme" in a for a in at):
            for k,v in d.items():
                if k.startswith("--"): light.setdefault(k,v)
    def resolve(v,n=0):
        if n>6: return v
        return A.VAR_RE.sub(lambda m: resolve(light[m.group(1)],n+1) if m.group(1) in light else (m.group(2) or m.group(0)),v)
    return rules,light,resolve

def nearest(n,opts): return min(opts,key=lambda o:abs(o-n))

def map_all(path):
    rules,light,resolve=load(path)
    is_dark=lambda at,sel: any("prefers-color-scheme" in a and "dark" in a for a in at) or "dark" in sel
    # --- colour usage ---
    use=collections.defaultdict(lambda: collections.Counter()); names=collections.defaultdict(set)
    for at,sel,d in rules:
        if is_dark(at,sel): continue
        btn=bool(re.search(r"btn|button",sel,re.I))
        for k,v in d.items():
            if k.startswith("--"): continue
            ctx="fg" if k=="color" else "bg" if k.startswith("background") else "bd" if k.startswith("border") else None
            if not ctx: continue
            if ctx=="bg" and ":hover" in sel: ctx="hover"
            if ctx=="bg" and ":active" in sel: ctx="active"
            vr=resolve(v)
            for lit in A.COLOR_RE.findall(vr):
                rgb=A.parse_color(lit)
                if rgb:
                    use[rgb][ctx]+=1
                    if btn and ctx=="bg": use[rgb]["button"]+=1
            for vn in A.VAR_RE.findall(v): names[vn[0]]  # keep order
    var_by_rgb=collections.defaultdict(set)
    for k,v in light.items():
        for lit in A.COLOR_RE.findall(v):
            rgb=A.parse_color(lit)
            if rgb: var_by_rgb[rgb].add(k)
    # --- brand primary: role-named variable first, else most-used chromatic button fill ---
    cands=[]
    def add(rgb,score,reason):
        for c in cands:
            if A.dE(c[0],rgb)<0.02:
                if score>c[1]: c[1],c[2]=score,reason
                return
        cands.append([rgb,score,reason])
    for rgb,vs in var_by_rgb.items():
        L,_,_,_=0,0,0,0
        cls,L,C,h=hue_class(rgb)
        if cls=="neutral": continue
        for k in vs:
            w=re.split(r"[-_]",k[2:].lower()); sc=0
            if any(x in("primary","brand") for x in w): sc+=3
            elif any(x in("accent","main") for x in w): sc+=1
            else: continue
            if any(re.fullmatch(r"hover|active|focus|disabled|light|lighter|dark|darker|subtle|tint|shade|on|text|contrast|border|outline|container|fixed|variant",x) for x in w): sc-=4
            nums=[int(x) for x in w if x.isdigit()]
            if nums and not (400<=nums[0]<=600): sc-=3
            if L>0.92 or L<0.2: sc-=3
            u=use.get(rgb)
            if u and u["button"]: sc+=1
            if u and u["bg"]: sc+=1
            add(rgb,sc,"variable named "+k)
    for rgb,c in use.items():
        if c["button"] and hue_class(rgb)[0]!="neutral": add(rgb,c["button"],"most-used button fill")
    cands.sort(key=lambda c:-c[1])
    primary=cands[0][0] if cands else None; why=cands[0][2] if cands else ""
    colours=[]
    prim_hue=hue_class(primary)[3] if primary else None
    SLOTS={"violet":300,"magenta":350,"cobalt":262,"coral":45,"olive":115}
    for rgb,c in sorted(use.items(),key=lambda x:-sum(x[1].values())):
        cls,L,C,h=hue_class(rgb)
        if primary and A.dE(rgb,primary)<0.015: cls="primary"
        elif cls=="primary" and primary and abs((h-prim_hue+180)%360-180)>40: cls="other"
        toks={}; conf="medium"; note=""
        for ctx in ("fg","bg","bd","hover","active"):
            if not c[ctx]: continue
            if cls=="neutral":
                if ctx=="fg":
                    t="foreground-on-emphasis" if L>0.95 else "foreground-default" if L<0.45 else "foreground-subtle"
                    if 0.72<=L<=0.95: note="too light for text on white; becomes the darker foreground-subtle"; conf="low"
                elif ctx=="bd": t="border-default" if L>0.8 else "border-emphasis"
                elif ctx=="bg": t=("background-default" if L>0.985 else "background-subtle" if L>0.94 else "background-recessed" if L>0.85 else "background-neutral-active")
                else: t="background-neutral-"+ctx
            elif cls=="other":
                slot=min(SLOTS,key=lambda k:abs((SLOTS[k]-h+180)%360-180))
                t=("tag-foreground-" if ctx=="fg" else "tag-background-")+slot; conf="low"; note="a second hue; use as one secondary slot for tags and charts, never for buttons or alerts"
            else:
                if ctx=="fg": t="foreground-"+cls
                elif ctx=="bd": t="border-"+cls
                elif ctx in("hover","active"): t="background-%s-%s"%(cls,ctx)
                else: t="background-"+cls+("-subtle" if L>0.9 else "")
            toks[ctx]=t
        if cls=="primary" and primary and A.dE(rgb,primary)<0.015: conf="high"
        elif cls in("danger","success","warning") and C>0.1: conf="high" if conf=="medium" else conf
        elif cls=="neutral" and L>0.94 and not note: conf="high"
        if cls=="warning" and c["button"]: note="warning colour used as a button fill; Tidepool keeps warning for alerts and uses one primary button"; conf="low"
        colours.append(dict(color=hexs(rgb),vars=sorted(var_by_rgb.get(rgb,[])),uses={k:v for k,v in c.items() if k!="button"},tokens=toks,confidence=conf,note=note,hue_class=cls))
    # collapse very close colours onto one token
    merged=[]
    for i,x in enumerate(colours):
        for y in colours[:i]:
            if all(y["tokens"].get(k)==v for k,v in x["tokens"].items()) and A.dE(A.parse_color(x["color"]),A.parse_color(y["color"]))<0.03:
                x["merged_into"]=y["color"];break
    # --- spacing / radius / type / shadow ---
    sp=collections.Counter();rad=collections.Counter();fs=collections.Counter();sh=collections.Counter();fam=None
    for at,sel,d in rules:
        for k,v in d.items():
            if k.startswith("--"): continue
            vv=resolve(v)
            if re.match(r"(padding|margin|gap)",k):
                for n in re.findall(r"(\d+(?:\.\d+)?)px",vv): sp[float(n)]+=1
            if k=="border-radius":
                for n in re.findall(r"(\d+(?:\.\d+)?)px",vv): rad[float(n)]+=1
                if "%" in vv: rad[999]+=1
            if k=="font-size":
                for n in re.findall(r"(\d+(?:\.\d+)?)px",vv): fs[float(n)]+=1
            if k=="box-shadow": sh[vv]+=1
            if k=="font-family" and fam is None and re.search(r"body|html|:root|\*",sel): fam=vv
    spacing=[dict(client="%gpx"%n,tidepool="space-%d"%(nearest(n,SPACE)//4),px=nearest(n,SPACE),shift="%+gpx"%(nearest(n,SPACE)-n),count=c) for n,c in sorted(sp.items()) if n>0]
    rs=sorted(r for r in rad if r<999)
    radius=[dict(client="%gpx"%n,tidepool="radius-pill" if n>=999 else "radius-"+min(RADII,key=lambda k:abs(RADII[k]-n)),count=c) for n,c in sorted(rad.items())]
    types=[dict(client="%gpx"%n,tidepool="%dpx step"%nearest(n,TYPE),count=c) for n,c in sorted(fs.items())]
    shadows=[]
    for s,c in sh.items():
        parts=re.sub(r"(rgba?|hsla?)\([^)]*\)|#[0-9a-fA-F]{3,8}","",s).replace("inset","").split()
        nums=[float(re.sub("px","",p)) for p in parts if re.fullmatch(r"-?\d*\.?\d+(px)?",p)]; blur=nums[2] if len(nums)>2 else 0
        shadows.append(dict(client=s,tidepool="shadow-sm" if blur<=4 else "shadow-md" if blur<=14 else "shadow-lg",count=c))
    # --- components ---
    sels=[(s.strip(),d) for _,s,d in rules]
    comps=[]
    def fam_of(rx): return sorted({s for s,_ in sels if re.match(rx,s) and re.fullmatch(r"\.[\w-]+",s)})
    btn=fam_of(r"\.(btn|button)\b")
    for s in btn:
        if re.search(r"danger",s): m="Button variant=primary color=danger (final destructive step only)"
        elif re.search(r"secondary|ghost|outline",s): m="Button variant=outlined"
        elif re.search(r"primary",s): m="Button variant=primary"
        else: m="Button variant=primary (same job as the other plain buttons; one primary per view)"
        comps.append(dict(client=s,tidepool=m))
    for s in fam_of(r"\.card\d*$"): comps.append(dict(client=s,tidepool="Card (one component; use the raised variant)"))
    for s in fam_of(r"\.(badge|tag|chip)\b"): comps.append(dict(client=s,tidepool="Tag (status tags use status colour plus a word or icon)"))
    for rx,t in [(r"\.(input|form-field)","Input"),(r"\.select","Select"),(r"\.modal","Dialog"),(r"\.alert","Alert"),(r"\.table","Table"),(r"\.nav","Sidebar or Top bar"),(r"\.dropdown","Menu"),(r"\.tooltip","Tooltip"),(r"\.avatar","Avatar")]:
        for x in fam_of(rx): comps.append(dict(client=x,tidepool=t))
    covered={c["tidepool"].split(" ")[0] for c in comps}
    missing=[k for k in A.COMPONENTS if k not in {t.split(" ")[0] for t in covered} and not any(k in c["tidepool"] for c in comps)]
    # --- brand inputs ---
    secondary=None
    chrom=[(sum(c.values()),r) for r,c in use.items() if primary and hue_class(r)[0]=="primary" and abs((hue_class(r)[3]-hue_class(primary)[3]+180)%360-180)>40]
    if chrom: secondary=max(chrom)[1]
    r3=[rs[0],rs[len(rs)//2],rs[-1]] if rs else []
    fontsans=None
    if fam:
        first=fam.split(",")[0].strip().strip("'\"")
        fontsans=None if first.lower() in("arial","helvetica","sans-serif","system-ui","inherit") else first
    brand=dict(primary=hexs(primary) if primary else None,primary_source=why,candidates=[dict(hex=hexs(c[0]),reason=c[2]) for c in cands[:4]],
               secondary=hexs(secondary) if secondary else None,
               font_sans=fontsans,font_note=("Client body font is "+fam) if fam else "No body font found",
               radius=dict(zip(("sm","md","lg"),r3)) if r3 else None,
               note="Enter these in the Brand Studio; it derives hover, active and subtle shades and checks contrast in Light and Dark.")
    return dict(file=path,colours=colours,spacing=spacing,radius=radius,type=types,shadows=shadows,components=comps,missing_components=missing,brand_inputs=brand)

def md(r):
    L=["# Mapping to Tidepool","","File: `%s`"%r["file"],"","All mappings are SUGGESTED. A designer confirms them.","",
       "## Brand inputs for the Brand Studio"]
    b=r["brand_inputs"]
    L+=["- Primary: `%s` (%s)"%(b["primary"],b["primary_source"]) if b["primary"] else "- Primary: not found, ask the client",
        "- Secondary (tag and chart slot): `%s`"%b["secondary"] if b["secondary"] else "- Secondary: none found",
        "- Font: %s"%(b["font_sans"] or "no distinctive font found; "+b["font_note"]),
        "- Corner radii: %s"%(", ".join("%s %gpx"%(k,v) for k,v in b["radius"].items()) if b["radius"] else "none found"),"",
        "## Colours","","| Client colour | Used as | Becomes | Confidence | Note |","|---|---|---|---|---|"]
    for c in r["colours"]:
        L.append("| `%s`%s | %s | %s%s | %s | %s |"%(c["color"],(" "+", ".join(c["vars"])) if c["vars"] else "",
          ", ".join("%s×%d"%(k,v) for k,v in c["uses"].items()),"; ".join("%s: `%s`"%(k,v) for k,v in c["tokens"].items()),(" (same as `%s`)"%c["merged_into"]) if c.get("merged_into") else "",c["confidence"],c["note"]))
    L+=["","## Spacing","","| Client | Becomes | Shift |","|---|---|---|"]+["| %s | %s (%dpx) | %s |"%(s["client"],s["tidepool"],s["px"],s["shift"]) for s in r["spacing"]]
    L+=["","## Corner radius","","| Client | Becomes |","|---|---|"]+["| %s | %s |"%(s["client"],s["tidepool"]) for s in r["radius"]]
    L+=["","## Font sizes","","| Client | Becomes |","|---|---|"]+["| %s | %s |"%(s["client"],s["tidepool"]) for s in r["type"]]
    L+=["","## Shadows","","| Client | Becomes |","|---|---|"]+["| `%s` | %s |"%(s["client"],s["tidepool"]) for s in r["shadows"]]
    L+=["","## Components","","| Client | Becomes |","|---|---|"]+["| `%s` | %s |"%(c["client"],c["tidepool"]) for c in r["components"]]
    L+=["","Add from Tidepool (client has none): "+(", ".join(r["missing_components"]) or "nothing")]
    return "\n".join(L)+"\n"
if __name__=="__main__":
    a=sys.argv[1:]
    if not a: sys.exit(__doc__)
    r=map_all(a[0]); m=md(r)
    for flag,data in (("--json",json.dumps(r,indent=2)),("--md",m),("--brand",json.dumps(r["brand_inputs"],indent=2))):
        if flag in a: open(a[a.index(flag)+1],"w").write(data)
    print(m)
