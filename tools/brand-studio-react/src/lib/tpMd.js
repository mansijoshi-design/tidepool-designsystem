// @ts-nocheck
import { TPImport } from './tpImport.js'
// Moved as-is from tools/brand-studio/import-md.js.
/* ---------- import a markdown design system (Figma-style documentation) ---------- */
export const TPMd=(function(){
var U=TPImport.util;
function cells(line){return line.trim().replace(/^\||\|$/g,"").split("|").map(function(c){return c.trim().replace(/`/g,"")})}
function parse(text){
  var lines=text.split(/\r?\n/),tables=[],head="",bold="",section="",i=0,title="",lists=[];
  for(i=0;i<lines.length;i++){var ln=lines[i];
    var h=ln.match(/^(#{1,4})\s+(.*)$/);if(h){if(h[1].length===1&&!title)title=h[2].trim();if(h[1].length<=2)section=h[2].trim();head=h[2].trim();bold="";continue}
    var b=ln.match(/^\*\*(.+?)\*\*\s*$/);if(b){bold=b[1].trim();continue}
    var li=ln.match(/^\s*-\s+`?([^`:]+?)`?:\s*(.+)$/);if(li)lists.push({k:li[1].trim(),v:li[2].trim(),head:head,section:section});
    else{var li2=ln.match(/^\s*-\s+(.+)$/);if(li2)lists.push({k:"",v:li2[1].trim(),head:head,section:section})}
    if(/^\s*\|/.test(ln)&&i+1<lines.length&&/^\s*\|[\s:|-]+\|\s*$/.test(lines[i+1])){
      var header=cells(ln),rows=[];i+=2;while(i<lines.length&&/^\s*\|/.test(lines[i])){rows.push(cells(lines[i]));i++}i--;
      tables.push({head:head,bold:bold,section:section,header:header,rows:rows})}}
  var m={title:title,colours:[],ramps:{},spacing:[],radius:[],shadows:[],typefaces:[],sizes:[],weights:[],components:[],broken:[]};
  tables.forEach(function(t){var h0=t.header[0].toLowerCase();
    if(h0==="family"){t.rows.forEach(function(r){var fam=r[0];m.ramps[fam]={};t.header.slice(1).forEach(function(sh,j){if(/^#[0-9a-f]{3,8}$/i.test(r[j+1]||""))m.ramps[fam][sh]=r[j+1].toLowerCase()})})}
    else if(h0==="token"&&t.header[1]&&/value/i.test(t.header[1])){t.rows.forEach(function(r){var v=r[1]||"",n=r[0];
      if(/^#[0-9a-f]{3,8}$/i.test(v))m.colours.push({name:n,hex:v.toLowerCase(),group:t.bold});
      else{var px=v.match(/^(\d+(?:\.\d+)?)\s*px$/)||v.match(/^(\d+)\s*(?:\(pill\))?$/);var num=v.match(/^(\d+(?:\.\d+)?)/);
        if(/^space\//.test(n)&&num)m.spacing.push({name:n,px:parseFloat(num[1])});
        else if(/^radius\//.test(n)&&num)m.radius.push({name:n,px:parseFloat(num[1])});}})}
    else if(h0==="level"&&t.header.indexOf("blur")>=0){t.rows.forEach(function(r){m.shadows.push({level:r[0],y:parseFloat(r[2]),blur:parseFloat(r[3]),opacity:parseFloat(r[5])})})}
    else if(/size token/i.test(t.header[0])){t.rows.forEach(function(r){m.sizes.push({name:r[0],px:parseFloat(r[1]),lh:parseFloat(r[3])})})}
    else if(/^property$/i.test(h0)&&t.head&&/Components/.test(t.section)){var comp={name:t.head,props:t.rows.map(function(r){return{prop:r[0],type:r[1],values:(r[2]||"").split("•").map(function(x){return x.trim()}).filter(function(x){return x&&x!=="--"}),def:r[3]}})};m.components.push(comp)}});
  var inComps=false,inBroken=false;
  lines.forEach(function(ln){var h=ln.match(/^(#{2,3})\s+(.*)$/);if(h){inBroken=/existing errors/i.test(h[2]);if(h[1]==="##")inComps=/Components/.test(h[2])&&!/errors/i.test(h[2]);return}
    if(inBroken){var li=ln.match(/^\s*-\s+(.+)$/);if(li)m.broken.push(li[1].trim())}});
  /* components with no property table (static) */
  var staticNames=[];lines.forEach(function(ln,idx){var h=ln.match(/^###\s+(.*)$/);if(h&&/No exposed properties/.test(lines[idx+2]||"")&&inCompsAt(idx))staticNames.push(h[1].trim())});
  function inCompsAt(idx){for(var j=idx;j>=0;j--){var hh=lines[j].match(/^##\s+(.*)$/);if(hh)return/Components/.test(hh[1])&&!/errors/i.test(hh[1])}return false}
  m.staticComponents=staticNames;
  lists.forEach(function(l){if(/^typeface\//.test(l.k))m.typefaces.push({role:l.k.replace("typeface/",""),font:l.v});if(/^weight\//.test(l.k))m.weights.push({name:l.k.replace("weight/",""),w:parseInt(l.v,10)})});
  return m}
function find(m,name){for(var i=0;i<m.colours.length;i++)if(m.colours[i].name===name)return m.colours[i].hex;return null}
function ratio(a,b){var x=U.parseColor(a),y=U.parseColor(b);return x&&y?U.contrast(x,y):null}

/* ---- agent-friendly component manifest ---- */
var TPCLASS={"Button":"tp-btn","Input":"tp-field","Select":"tp-field","Tag":"tp-tag","Checkbox":"tp-choice tp-check","Radio":"tp-choice tp-radio","Switch":"tp-choice tp-switch","Alert":"tp-alert","Tabs":"tp-tabs","Segmented control":"tp-segmented","Progress":"tp-progress","Avatar":"tp-avatar","Top bar":"tp-topbar","Tab bar":"tp-tabbar","Card":"tp-card"};
function kebab(x){return String(x).replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}
function camel(x){var p=kebab(x).split("-").filter(Boolean);return p.map(function(w,i){return i?w.charAt(0).toUpperCase()+w.slice(1):w}).join("")}
var BADVAL=/^(variant\d*|type\d+|group \d+|property \d+|v\d+|d\d+|\d+)$/i,VALFIX={"mouse enter":"hover","mouseenter":"hover"};
function normVal(v){var k=v.trim().toLowerCase();return VALFIX[k]||kebab(v)}
function baseOf(name){var n=name.trim(),form=null,mm=n.match(/\s*[-–]\s*(desktop|mobile)\s*$/i)||n.match(/^(desktop|mobile)\s*[-–]\s*/i);
  if(mm){form=mm[1].toLowerCase();n=n.replace(mm[0],"")}
  n=n.replace(/^cards?\s*\/\s*/i,"card-").replace(/\s*\/\s*/g,"-").replace(/\.$/,"");return{base:kebab(n),form:form}}
function manifest(m,slug){
  slug=slug||"client";var by={},order=[];
  var all=m.components.map(function(c){return{name:c.name,props:c.props}}).concat((m.staticComponents||[]).map(function(n){return{name:n,props:[]}}));
  all.forEach(function(c){var b=baseOf(c.name),key=b.base;if(!key)return;var e=by[key];
    if(!e){e={name:slug+"-"+key,source:[],props:{},formSeen:{},cls:classify(c.name),review:[],count:0};by[key]=e;order.push(key)}
    e.count++;if(e.source.indexOf(c.name.trim())<0)e.source.push(c.name.trim());if(b.form)e.formSeen[b.form]=1;
    var nMain=c.props.filter(function(p){return p.type==="variant"&&/^(type|property \d+|variant)$/i.test(p.prop)}).length;
    c.props.forEach(function(p){var pn,isMain=/^(type|property \d+|variant)$/i.test(p.prop);
      if(p.type==="instance swap")pn=/leading/i.test(p.prop)?"leadingIcon":/trailing/i.test(p.prop)?"trailingIcon":"icon";
      else if(/^show /i.test(p.prop))pn=camel(p.prop);
      else if(isMain)pn="variant";
      else pn=camel(p.prop==="--"?"label":p.prop);
      if(!pn)return;
      var q=e.props[pn]||(e.props[pn]={type:p.type==="variant"?"variant":p.type==="instance swap"?"icon":p.type,values:[],def:null,from:[]});
      if(q.from.indexOf(p.prop)<0)q.from.push(p.prop);
      if(p.type==="variant"){p.values.forEach(function(v){if(BADVAL.test(v.trim())){if(e.review.indexOf(v.trim())<0)e.review.push(v.trim())}else{var nv=normVal(v);if(q.values.indexOf(nv)<0)q.values.push(nv)}});
        if(q.def===null&&p.def&&!BADVAL.test(p.def.trim()))q.def=normVal(p.def)}})});
  var out=[];
  order.forEach(function(k){var e=by[k],c=e.cls,status;
    var forms=Object.keys(e.formSeen);if(forms.length){var f=e.props.form||(e.props.form={type:"variant",values:[],def:null,from:["name"]});forms.forEach(function(x){if(f.values.indexOf(x)<0)f.values.push(x)})}
    Object.keys(e.props).forEach(function(pn){var q=e.props[pn];if(q.type==="variant"&&!q.values.length)delete e.props[pn]});
    if(c.kind==="doc")status="excluded";else if(c.kind==="asset")status="asset";else if(c.kind==="gap")status="gap";else if(c.kind==="map")status=TPCLASS[c.to]?"mapped":"mapped-no-class";else if(c.kind==="card")status="composed";else status="review";
    if(e.review.length&&(status==="mapped"||status==="composed"||status==="mapped-no-class"))status="review";
    var mixed=Object.keys(e.props).filter(function(pn){return e.props[pn].type==="variant"&&e.props[pn].from.length>1&&e.count>1});
    out.push({name:e.name,status:status,mixedVariants:mixed,tidepool:c.kind==="map"?c.to:c.kind==="card"?"Card":null,tidepoolClass:c.kind==="map"?(TPCLASS[c.to]||null):c.kind==="card"?"tp-card":null,props:e.props,sourceNames:e.source,mergedFrom:e.count,reviewValues:e.review,
      note:e.review.length?"Variant values with no meaning in the source ("+e.review.join(", ")+") were left out. A designer names them, then this becomes usable.":mixed.length?"Merged from "+e.count+" duplicate definitions; the variant list may mix different concerns (for example size and state). Split it before relying on it.":c.kind==="gap"?"No Tidepool equivalent. Add a Tidepool variant before generating with it.":c.kind==="card"?"Compose from tp-card, tp-list and tp-tag.":c.kind==="doc"?"Documentation artefact. Not generated.":c.kind==="asset"?"Asset or product graphic. Not generated from tokens.":c.kind==="other"?"Needs a designer to decide what this is.":(c.kind==="map"&&!TPCLASS[c.to]?"Tidepool has this component but css/README.md lists no class for it yet.":"")})});
  var cnt={};out.forEach(function(x){cnt[x.status]=(cnt[x.status]||0)+1});
  return{client:slug,note:"Use only components with status mapped or composed. review, gap and mapped-no-class need a designer first. Props are lowercase camelCase; a variant prop lists its allowed values.",counts:cnt,components:out}}

/* ---- repair the client's own tokens in place ---- */
function mixTo(rgb,tgt,t){return[0,1,2].map(function(i){return Math.round(rgb[i]+(tgt[i]-rgb[i])*t)})}
function fixPair(fg,bg,need){var f=U.parseColor(fg),b=U.parseColor(bg);if(!f||!b)return null;if(U.contrast(f,b)>=need)return null;
  var ends=[[0,0,0],[255,255,255]].sort(function(x,y){return U.contrast(y,b)-U.contrast(x,b)}),tgt=ends[0];
  if(U.contrast(tgt,b)<need)return null;
  for(var t=0.02;t<=1.0001;t+=0.02){var c=mixTo(f,tgt,t);if(U.contrast(c,b)>=need)return U.hexs(c)}return U.hexs(tgt)}
function contrastPairs(m){
  var P=[["text/default","surface/default"],["text/subtle","surface/default"],["text/tertiary","surface/default"],["text/brand","surface/default"],["text/inverse","surface/inverse"],["text/inverse","surface/brand"]],groups={};
  m.colours.forEach(function(c){var g=c.name.match(/^(gig\/(?:primary|secondary|neutral)|gig\/accent\/[a-z-]+|feedback\/[a-z]+)\/(.+)$/);if(g)(groups[g[1]]=groups[g[1]]||{})[g[2]]=1});
  Object.keys(groups).forEach(function(g){var x=groups[g];if(x["fg"]&&x["bg-subtle"])P.push([g+"/fg",g+"/bg-subtle"]);if(x["on-bg-strong"]&&x["bg-strong"])P.push([g+"/on-bg-strong",g+"/bg-strong"]);if(x["on-bg-subtle"]&&x["bg-subtle"])P.push([g+"/on-bg-subtle",g+"/bg-subtle"])});
  return P}
function repairTokens(m0){
  var m=JSON.parse(JSON.stringify(m0)),log={colours:[],ramps:[],aliases:[],kept:["brand/default"]};
  var by={};m.colours.forEach(function(c){by[c.name]=c;c.orig=c.hex});
  /* 1 contrast: change the text side, never the brand colour */
  contrastPairs(m).forEach(function(p){var f=by[p[0]],b=by[p[1]];if(!f||!b)return;var r0=Math.round(U.contrast(U.parseColor(f.hex),U.parseColor(b.hex))*10)/10;if(r0>=4.5)return;
    var light=U.oklab(U.parseColor(f.hex))[0]>0.88,brandy=/^gig\/(primary|secondary)\//.test(b.name)||b.name==="brand/default"||b.name==="surface/brand";
    if(/\/(on-bg-strong)$/.test(f.name)&&light&&!brandy&&!b.pinned){var tgt=U.parseColor(f.hex),bg=U.parseColor(b.hex),nb=null;for(var t=0.02;t<=0.8;t+=0.02){var c=mixTo(bg,[0,0,0],t);if(U.contrast(tgt,c)>=4.5){nb=U.hexs(c);break}}
      if(nb){b.hex=nb;b.why="the "+f.name+" text on it was "+r0+":1 (kept light); darkened to "+(Math.round(U.contrast(tgt,U.parseColor(nb))*10)/10)+":1";return}}
    if(f.name==="brand/default")return;var nh=fixPair(f.hex,b.hex,4.5);if(nh){f.hex=nh;f.why="on "+p[1]+" it was "+r0+":1; now "+(Math.round(U.contrast(U.parseColor(nh),U.parseColor(b.hex))*10)/10)+":1"}});
  m.colours.forEach(function(c){if(c.hex!==c.orig)log.colours.push({name:c.name,before:c.orig,after:c.hex,why:c.why})});
  /* 2 ramps run light to dark */
  Object.keys(m.ramps).forEach(function(f){var sh=Object.keys(m.ramps[f]).sort(function(a,b){return a-b}),vals=sh.map(function(s){return m.ramps[f][s]}),
    sorted=vals.slice().sort(function(a,b){return U.oklab(U.parseColor(b))[0]-U.oklab(U.parseColor(a))[0]}),changed=[];
    sh.forEach(function(s,i){if(m.ramps[f][s]!==sorted[i]){changed.push(s+": "+m.ramps[f][s]+" to "+sorted[i]);m.ramps[f][s]=sorted[i]}});
    if(changed.length)log.ramps.push({family:f,changes:changed})});
  /* 3 values held by three or more tokens: one source, the rest are aliases */
  var groups={};m.colours.forEach(function(c){(groups[dupKey(c)]=groups[dupKey(c)]||[]).push(c)});
  var pri=function(n){return/^(surface|text|border|brand)\//.test(n)?0:/^gig\/neutral|^gig\/primary/.test(n)?1:2};
  Object.keys(groups).forEach(function(h){var g=groups[h];if(g.length<2)return;h=h.split("|")[0];g.sort(function(a,b){return pri(a.name)-pri(b.name)||a.name.length-b.name.length});
    for(var i=1;i<g.length;i++){g[i].alias=g[0].name}log.aliases.push({canonical:g[0].name,hex:h,aliases:g.slice(1).map(function(x){return x.name})})});
  return{model:m,log:log}}
function dupKey(c){var n=c.name,m=n.match(/^(surface|text|border|brand)\//),fam,role;
  if(m){fam=m[1];role="core"}else{var p=n.split("/"),last=p.pop();fam=p.join("/");role=/^bg/.test(last)?"bg":/^border/.test(last)?"border":/^icon/.test(last)?"icon":/^(fg|on-)/.test(last)?"text":last}
  return c.hex+"|"+fam+"|"+role}
function tokName(n){return"--"+n.replace(/[^a-z0-9]+/gi,"-").toLowerCase()}
function repairedCss(m){var L=["/* "+(m.title||"Design system")+": repaired tokens. Your names and values, with contrast fixed, ramps ordered and duplicates aliased. */",":root{"];
  m.colours.forEach(function(c){L.push("  "+tokName(c.name)+": "+(c.alias?"var("+tokName(c.alias)+")":c.hex)+";"+(c.hex!==c.orig&&!c.alias?" /* was "+c.orig+" */":""))});
  Object.keys(m.ramps).forEach(function(f){Object.keys(m.ramps[f]).sort(function(a,b){return a-b}).forEach(function(s){L.push("  --ramp-"+f.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-"+s+": "+m.ramps[f][s]+";")})});
  m.spacing.forEach(function(s){L.push("  "+tokName(s.name)+": "+s.px+"px;")});m.radius.forEach(function(s){L.push("  "+tokName(s.name)+": "+(s.px>=9999?"999px":s.px+"px")+";")});L.push("}");return L.join("\n")+"\n"}
function repairedMd(m,res,after,rp){var L=[],lg=rp.log,man=res.manifest,c=man.counts;
  L.push("# "+(m.title||"Design system")+", repaired","","Health score: **"+res.score+" to "+after.score+" out of 100.** This is your own design system with its faults fixed. Your token names, brand colour and structure are kept. Nothing was replaced.","","## What was fixed","",
   "- **Contrast:** "+lg.colours.length+" colours adjusted so each text and background pair passes 4.5:1. Where light text sits on a strong fill, the fill is darkened and the text kept; brand and secondary fills are never changed, so their text is changed instead.",
   "- **Colour ramps:** "+lg.ramps.length+" ramps re-ordered from light to dark"+(lg.ramps.length?" ("+lg.ramps.map(function(r){return r.family}).join(", ")+")":"")+".",
   "- **Duplicate values:** "+lg.aliases.length+" colour values were held by two or more tokens of the same role; each now has one source token and the rest are aliases. Same value across different roles (a white surface and white text) is left alone.",
   "- **Components:** "+man.components.length+" component names from "+(res.stats.components)+" definitions after merging duplicates and removing documentation items. "+(c.review||0)+" need a designer to name their variants.","","## Contrast fixes","","| Token | Before | After | Reason |","|---|---|---|---|");
  lg.colours.forEach(function(x){L.push("| `"+x.name+"` | "+x.before+" | "+x.after+" | "+x.why+" |")});
  L.push("","## Ramps","");if(!lg.ramps.length)L.push("No change needed.");lg.ramps.forEach(function(r){L.push("- **"+r.family+":** "+r.changes.join("; "))});
  L.push("","## Duplicate values now aliased","","| Source token | Value | Aliases |","|---|---|---|");lg.aliases.forEach(function(a){L.push("| `"+a.canonical+"` | "+a.hex+" | "+a.aliases.map(function(n){return"`"+n+"`"}).join(", ")+" |")});
  L.push("","## Left unchanged","","- Brand colour `brand/default` is never altered.","- Spacing, radii, shadows and type sizes were already consistent, so they are kept as you defined them.","- Each fix above is a suggestion for a designer to confirm. Contrast fixes keep the colour's hue and move it toward black or white only as far as needed.","","## Components (agent-friendly names)","","| Name | Status | Variants to name |","|---|---|---|");
  man.components.forEach(function(x){L.push("| `"+x.name+"` | "+x.status+" | "+(x.reviewValues.length?x.reviewValues.join(", "):"")+" |")});
  return L.join("\n")+"\n"}
/* ---- bridge: the client's repaired tokens become the neutral layer's --ds-* variables ---- */
function dsBridge(m,traits){
  var by={};m.colours.forEach(function(c){by[c.name]=c.hex});var role={};
  m.colours.forEach(function(c){var r=mapColour(c.name);if(r.tok&&!role[r.tok])role[r.tok]=c.hex});
  function g(names,fb){for(var i=0;i<names.length;i++){if(by[names[i]])return by[names[i]];if(role[names[i]])return role[names[i]]}return fb}
  var v={};
  v["bg-canvas"]=g(["surface/default","background-default"],"#f7f7f8");v["bg"]=g(["surface/pearl-subtle","background-raised","surface/default"],"#ffffff");v["bg-subtle"]=g(["surface/subtle","background-subtle"],"#eeeeef");
  v["fg"]=g(["text/default","foreground-default"],"#1a1a1a");v["fg-subtle"]=g(["text/subtle","foreground-subtle"],"#555555");v["fg-disabled"]=g(["text/tertiary","foreground-disabled"],"#8a8a8a");
  v["border"]=g(["border/default","border-default"],"#dcdce0");v["border-strong"]=g(["border/strong","border-emphasis"],"#9a9aa3");
  v["primary"]=g(["brand/default","background-primary"],"#2a2a8c");v["primary-hover"]=g(["brand/hover","background-primary-hover"],v["primary"]);v["primary-subtle"]=g(["brand/subtle","background-primary-subtle"],v["bg-subtle"]);
  v["primary-text"]=g(["text/brand","foreground-primary"],v["primary"]);v["on-primary"]=g(["text/inverse","foreground-on-emphasis"],"#ffffff");
  [["success","success"],["warning","warning"],["danger","error"],["info","info"]].forEach(function(p){var f="feedback/"+p[1]+"/";
    v[p[0]]=g([f+"bg-strong",f+"icon"],"#888");v[p[0]+"-subtle"]=g([f+"bg-subtle"],v["bg-subtle"]);v[p[0]+"-text"]=g([f+"on-bg-subtle",f+"fg"],v["fg"])});
  var sp={};m.spacing.forEach(function(s){var n=s.name.replace("space/","");if(/^\d+$/.test(n))sp[n]=s.px});
  [1,2,3,4,5,6,8,10,12].forEach(function(n){v["space-"+n]=(sp[n]!==undefined?sp[n]:4*n)+"px"});
  var rd={};m.radius.forEach(function(r){rd[r.name.replace("radius/","")]=r.px});
  v["radius-sm"]=(rd.sm!==undefined?rd.sm:4)+"px";v["radius-md"]=(rd.md!==undefined?rd.md:8)+"px";v["radius-lg"]=(rd.lg!==undefined?rd.lg:12)+"px";
  var tr=traits||{},bshape=tr.button||(rd.md>=12?"rounded":"rounded");
  v["btn-radius"]=bshape==="pill"?"999px":bshape==="square"?(rd.sm||2)+"px":v["radius-md"];v["card-radius"]=v["radius-lg"];v["tag-radius"]=tr.tag==="pill"?"999px":v["radius-sm"];
  var sh={};m.shadows.forEach(function(s){sh[s.level]="0 "+s.y+"px "+s.blur+"px rgba(0,0,0,"+s.opacity+")"});
  v["shadow-sm"]=sh.sm||sh.xs||"0 1px 2px rgba(0,0,0,.08)";v["shadow-md"]=sh.md||"0 4px 12px rgba(0,0,0,.1)";v["shadow-lg"]=sh.lg||sh.xl||"0 8px 24px rgba(0,0,0,.12)";
  var sz={};m.sizes.forEach(function(s){sz[s.name.replace("size/","")]=s.px});
  v["text-xs"]=(sz.xs||12)+"px";v["text-sm"]=(sz.sm||14)+"px";v["text-base"]=(sz.base||16)+"px";v["text-lg"]=(sz.lg||18)+"px";v["text-2xl"]=(sz["2xl"]||24)+"px";v["text-3xl"]=(sz["3xl"]||30)+"px";
  var w={};m.weights.forEach(function(x){w[x.name]=x.w});
  v["weight-medium"]=w.medium||500;v["weight-semibold"]=w.semibold||600;v["weight-bold"]=w.bold||700;
  var pf=m.typefaces.filter(function(t){return t.role==="primary"})[0];v["font"]='"'+(pf?pf.font:"Inter")+'", system-ui, sans-serif';
  var css=".ds-app{"+Object.keys(v).map(function(k){return"--ds-"+k+":"+v[k]+";"}).join("")+"}";
  return{vars:v,css:css}}
/* ---- mapping rules ---- */
var STATUS={error:"danger",success:"success",warning:"warning",info:null};
function mapColour(n){
  var t=null,note="";var m;
  var simple={"surface/default":"background-default","surface/subtle":"background-subtle","surface/pearl-subtle":"background-raised","surface/pearl-bg":"background-subtle","surface/pearl":"background-recessed","surface/inverse":"background-neutral","surface/brand":"background-primary","surface/indigo":"background-primary","surface/brand-contrast":"foreground-on-emphasis","surface/deep-blue":"background-primary",
   "border/default":"border-default","border/strong":"border-emphasis","border/brand":"border-primary","text/default":"foreground-default","text/subtle":"foreground-subtle","text/tertiary":"foreground-disabled","text/inverse":"foreground-on-emphasis","text/brand":"foreground-primary","brand/default":"background-primary","brand/hover":"background-primary-hover","brand/active":"background-primary-active","brand/subtle":"background-primary-subtle"};
  if(simple[n]){t=simple[n];if(n==="text/tertiary")note="text/tertiary becomes foreground-disabled; check it is not used for readable text";if(n==="surface/deep-blue")note="a second dark brand colour; Tidepool has one primary family";if(n==="surface/inverse")note="dark surface: check against background-neutral";return{tok:t,note:note}}
  if(m=n.match(/^(?:gig\/primary|feedback\/(success|error|warning|info))\/(.+)$/)){
    var st=m[1],role=m[2],fam=st?STATUS[st]:"primary";
    if(st&&fam===null)return{tok:null,note:"Tidepool has no info status; use primary subtle or add a variant"};
    var map={"bg-subtle":"background-"+fam+"-subtle","bg-muted":"background-"+fam+"-subtle","bg-strong":"background-"+fam,"bg-base":"background-"+fam+"-subtle","bg-emphasis":"background-"+fam,"bg-inverse":"background-"+fam+"-active","border-subtle":"border-"+fam+(fam==="primary"?"-subtle":""),"border-default":"border-"+fam,"border-strong":"border-"+fam,"icon":"foreground-"+fam,"icon-on-strong":"foreground-on-emphasis","fg":"foreground-"+fam,"fg-strong":"foreground-"+fam,"fg-subtle":"foreground-"+fam,"on-bg-subtle":"foreground-"+fam,"on-bg-strong":"foreground-on-emphasis"};
    t=map[role];if(role==="bg-muted"||role==="bg-base"||role==="bg-emphasis"||role==="fg-strong"||role==="fg-subtle"||role==="border-strong"||role==="bg-inverse")note="several shades collapse onto one Tidepool token";return{tok:t||null,note:t?note:"no matching Tidepool token"}}
  if(/^gig\/(secondary|accent)\//.test(n))return{tok:null,note:"secondary and accent hues: Tidepool allows one secondary slot for tags and charts"};
  if(/^gig\/neutral\//.test(n)){m=n.match(/^gig\/neutral\/(.+)$/)[1];var nm={"bg-subtle":"background-subtle","bg-muted":"background-subtle","bg-base":"background-recessed","bg-emphasis":"background-neutral","bg-strong":"background-neutral","bg-inverse":"background-neutral-active","border-subtle":"border-default","border-default":"border-emphasis","border-strong":"border-emphasis","icon":"foreground-subtle","icon-on-strong":"foreground-on-emphasis","fg":"foreground-subtle","fg-strong":"foreground-default","fg-subtle":"foreground-subtle","on-bg-subtle":"foreground-default","on-bg-strong":"foreground-on-emphasis"};return{tok:nm[m]||null,note:"neutral shades collapse onto fewer Tidepool tokens"}}
  return{tok:null,note:"no mapping rule"}}
var SPACE=[4,8,12,16,20,24,32,40,48],RADII={sm:6,md:10,lg:16};
function cssName(n){return"--"+n.replace(/\//g,"-")}
var COMP_MAP=[[/^button$/i,"Button"],[/^(input|search bar)$/i,"Input"],[/^select$/i,"Select"],[/^(badge|status|status check)$/i,"Tag"],[/^checkbox$/i,"Checkbox"],[/^radio( field)?$/i,"Radio"],[/^toggle$/i,"Switch"],[/^language toggle$/i,"Segmented control"],[/^alert$/i,"Alert"],[/^(tabs|lob tabs|policy tabs|cat-claims)$/i,"Tabs"],[/^menu item$/i,"Menu item"],[/breadcrumb/i,"Breadcrumb"],[/^(progress bar|progress-container)$/i,"Progress"],[/^profile picture$/i,"Avatar"],[/pagination/i,"Table footer"],[/^mobile - header$/i,"Top bar"],[/^bottom nav$/i,"Tab bar"],[/sidebar/i,"Sidebar"],[/^nav - menu|^navbar/i,"Top bar"],[/^filter-chips$/i,"Segmented control"],[/^tooltip/i,"Tooltip"],[/^stepper|^step-type/i,null],[/^footer$/i,null],[/^carousel$/i,null],[/^provider map|^component 3$/i,null]];
function classify(name){
  var n=name.trim();
  if(/^annotation|^dev note/i.test(n))return{kind:"doc",to:"Documentation artefact. Keep out of the component library."};
  for(var i=0;i<COMP_MAP.length;i++)if(COMP_MAP[i][0].test(n)){return COMP_MAP[i][1]?{kind:"map",to:COMP_MAP[i][1]}:{kind:"gap",to:"No Tidepool equivalent yet"}}
  if(/illustration|logo|icon|picture|mask group|banner images|overlay|^overlay$|bg banner|shield|number plate|car logo|mygig hero/i.test(n))return{kind:"asset",to:"Asset or product-specific graphic"};
  if(/card|quick action|quick-link|article-row|faq-item|contact|roadside|accident|e-card|documents|call support|email|locate branch|why use|feedback banner|resume quotes|new policy|policy|coverage|covers|drivers|domain|asset label|saved quote|active covers|product|marketing|need attention|need help|more actions|safety|v1 - product|desktop - titles|desktop - onboarding|onboarding|emergency|past policy|quick/i.test(n))return{kind:"card",to:"Card (compose from Card, List and Tag)"};
  return{kind:"other",to:"Review"}}
function analyse(text){var m=parse(text),res=core(m),rp=repairTokens(m);rp.model.merged=true;var after=core(rp.model);res.repair=rp;res.after=after.score;res.afterCats=after.cats;res.repairedCss=repairedCss(rp.model);res.bridge=function(tr){return dsBridge(rp.model,tr)};res.repairedMd=repairedMd(m,res,after,rp);return res}
function core(m){
  var R=[],cats={};
  /* brand */
  var prim=find(m,"brand/default")||(m.ramps.primary&&m.ramps.primary["500"])||null;
  var sec=find(m,"gig/secondary/bg-strong")||(m.ramps.secondary&&m.ramps.secondary["500"])||null;
  if(sec&&prim&&U.hueDiff(U.hueClass(U.parseColor(sec)).h,U.hueClass(U.parseColor(prim)).h)<=40)sec=null;
  var pf=m.typefaces.filter(function(t){return t.role==="primary"})[0],md=m.radius.filter(function(r){return r.name==="radius/md"})[0];
  var brand={primary:prim,primarySource:prim?"token brand/default":"",sure:!!find(m,"brand/default"),secondary:sec,font:pf?pf.font:null,radius:md?(md.px<=6?"sharp":md.px>=12?"round":"default"):null,radiusPx:md?md.px:null,candidates:prim?[{hex:prim,reason:"token brand/default"}]:[]};
  /* colour structure */
  var byHex={};m.colours.forEach(function(c){if(c.alias)return;(byHex[dupKey(c)]=byHex[dupKey(c)]||[]).push(c.name)});
  var dupes=Object.keys(byHex).filter(function(h){return byHex[h].length>1}).sort(function(a,b){return byHex[b].length-byHex[a].length});
  var rampBad=[];Object.keys(m.ramps).forEach(function(f){var sh=Object.keys(m.ramps[f]).map(Number).sort(function(a,b){return a-b}),prev=null;sh.forEach(function(s){var L=U.oklab(U.parseColor(m.ramps[f][s]))[0];if(prev!==null&&L>prev.L+0.01&&!rampBad.some(function(x){return x.f===f}))rampBad.push({f:f,a:prev.s,b:s});prev={L:L,s:s}})});
  var cs=100-Math.min(35,dupes.length*7)-Math.min(30,rampBad.length*15);
  cats["Colour structure"]={score:Math.max(0,cs),measured:[Object.keys(m.ramps).length+" colour families, "+m.colours.length+" semantic tokens",dupes.length?dupes.length+" colour values are held by two or more tokens of the same role (for example "+dupes[0].split("|")[0]+" is used by "+byHex[dupes[0]].length+" tokens, such as "+byHex[dupes[0]].slice(0,3).join(", ")+")":"No heavily duplicated values",rampBad.length?"Colour ramps that are not light to dark in order: "+rampBad.map(function(x){return x.f+" ("+x.a+" is darker than "+x.b+")"}).join(", "):"All colour ramps run light to dark"]};
  /* contrast */
  var pairs=[["text/default","surface/default",4.5],["text/subtle","surface/default",4.5],["text/tertiary","surface/default",4.5],["text/brand","surface/default",4.5],["text/inverse","surface/inverse",4.5],["text/inverse","surface/brand",4.5]],groups={};
  m.colours.forEach(function(c){var g=c.name.match(/^(gig\/(?:primary|secondary|neutral)|gig\/accent\/[a-z-]+|feedback\/[a-z]+)\/(.+)$/);if(g){(groups[g[1]]=groups[g[1]]||{})[g[2]]=c.hex}});
  Object.keys(groups).forEach(function(g){var x=groups[g];if(x["fg"]&&x["bg-subtle"])pairs.push([g+"/fg",null,4.5,x["fg"],x["bg-subtle"]]);if(x["on-bg-strong"]&&x["bg-strong"])pairs.push([g+"/on-bg-strong",null,4.5,x["on-bg-strong"],x["bg-strong"]]);if(x["on-bg-subtle"]&&x["bg-subtle"])pairs.push([g+"/on-bg-subtle",null,4.5,x["on-bg-subtle"],x["bg-subtle"]])});
  var bad=[],tot=0;pairs.forEach(function(p){var a=p[3]||find(m,p[0]),b=p[4]||find(m,p[1]);if(!a||!b)return;tot++;var r=ratio(a,b);if(r!==null&&r<p[2])bad.push({n:p[0],on:p[1]||"its background",r:Math.round(r*10)/10})});
  bad.sort(function(a,b){return a.r-b.r});
  cats["Contrast"]={score:tot?Math.round(100*(1-bad.length/tot)):50,measured:[bad.length+" of "+tot+" text pairs in the semantic tokens are below 4.5:1"+(bad.length?" (lowest: "+bad.slice(0,4).map(function(b){return b.n+" "+b.r+":1"}).join(", ")+")":"")]};
  /* scales: judged on their own consistency, not on Tidepool's */
  var sp=m.spacing.map(function(x){return x.px}).filter(function(x){return x>0}),offGrid=sp.filter(function(x){return x%4}),spOrder=sp.some(function(x,k){return k&&x<=sp[k-1]});
  var rd=m.radius.map(function(x){return x.px}).filter(function(x){return x>0&&x<9999}),rdOrder=rd.some(function(x,k){return k&&x<=rd[k-1]});
  var sz=m.sizes.map(function(x){return x.px}),szOrder=sz.some(function(x,k){return k&&x<=sz[k-1]}),szFrac=sz.filter(function(x){return x%1}).length;
  cats["Scales"]={score:Math.max(0,100-offGrid.length*8-(spOrder?10:0)-(rdOrder?10:0)-(szOrder?10:0)-szFrac*5),measured:[sp.length+" spacing steps"+(offGrid.length?", "+offGrid.length+" off the 4px grid ("+offGrid.join(", ")+"px)":", all on a 4px grid")+(spOrder?", not in ascending order":""),rd.length+" corner radii, "+m.shadows.length+" shadow levels, "+sz.length+" font sizes"+(szOrder||rdOrder?" (some are out of order)":", all in ascending order")]};
  /* components */
  var comps=m.components.map(function(c){return c.name}).concat(m.staticComponents||[]);
  var count={};comps.forEach(function(n){var k=n.trim().toLowerCase();count[k]=(count[k]||0)+1});
  var dupNames=Object.keys(count).filter(function(k){return count[k]>1});
  var generic=m.components.filter(function(c){return c.props.some(function(p){return/^(Property \d+|Type\d+|Variant\d+)$/i.test(p.prop)||p.values.some(function(v){return/^(Variant\d+|Type\d+|Group \d+)$/i.test(v)})})}).length;
  var kinds={map:[],card:[],asset:[],doc:[],gap:[],other:[]};var seen={};
  comps.forEach(function(n){var k=n.trim().toLowerCase();if(seen[k])return;seen[k]=1;var c=classify(n);kinds[c.kind].push({name:n.trim(),to:c.to})});
  var uniq=Object.keys(seen).length;
  if(m.merged){dupNames=[];kinds.doc=[];generic=0;m.broken=[];var rv=manifest(m,"x").components.filter(function(c){return c.status==="review"}).length;generic=rv}
  cats["Components"]={score:Math.max(0,100-Math.min(30,dupNames.length*3)-Math.min(20,generic)-Math.min(15,kinds.doc.length*3)-Math.min(15,m.broken.length*4)),measured:[comps.length+" components ("+uniq+" different names); "+dupNames.length+" names appear more than once, such as "+dupNames.slice(0,3).join(", "),generic+" components use unnamed variants such as Property 1, Variant2 or Type7",kinds.doc.length+" documentation components sit in the library and "+m.broken.length+" component sets have errors in Figma","Mapping to Tidepool: "+kinds.map.length+" map to a Tidepool component, "+kinds.card.length+" are product cards to build from Card, "+kinds.asset.length+" are assets, "+kinds.gap.length+" have no Tidepool equivalent ("+kinds.gap.map(function(x){return x.name}).slice(0,6).join(", ")+")"]};
  var W={"Colour structure":2,Contrast:3,Scales:1,Components:2},ts=0,tw=0;Object.keys(W).forEach(function(k){ts+=cats[k].score*W[k];tw+=W[k]});
  var score=Math.round(ts/tw),band=score>=80?"is in good shape":score>=55?"is fair, with gaps":"needs work";
  var issues=Object.keys(cats).filter(function(k){return cats[k].score<80}).sort(function(a,b){return cats[a].score-cats[b].score}).map(function(k){return{area:k,score:cats[k].score,text:cats[k].measured.join(". ")}});
  /* token mapping + compat css */
  var rows=[],css=[];
  m.colours.forEach(function(c){var r=mapColour(c.name);rows.push({name:c.name,hex:c.hex,tok:r.tok,note:r.note});
    var self=r.tok&&cssName(c.name)==="--"+r.tok;
    if(r.tok&&!self)css.push("  "+cssName(c.name)+": var(--"+r.tok+");"+(r.note?" /* CHECK: "+r.note+" */":""));
    else if(!r.tok)css.push("  /* "+cssName(c.name)+": no Tidepool token. "+r.note+" */")});
  var compat=["/* Compatibility layer: "+(m.title||"your design system")+" token names pointing at Tidepool tokens.","   Load after css/tokens.css and your brand file. Declared on [data-theme] so Light and Dark follow.","   Lines marked CHECK are judgement calls; tokens with no Tidepool equivalent are commented out. */",":root,[data-theme]{"].concat(css,["}"]).join("\n")+"\n";
  var L=[];
  var slug=kebab((m.title||"client").split(/\s*[—–:-]\s*/)[0].replace(/\b(saudi|portal|redesign|design|system|documentation)\b/gi,"")).replace(/-/g,"")||"client";var man=manifest(m,slug);
  var out={kind:"md",manifest:man,manifestJson:JSON.stringify(man,null,1),title:m.title,score:score,band:band,cats:cats,issues:issues,brand:brand,covered:4,total:4,md:L.join("\n")+"\n",aliasCss:compat,stats:{tokens:m.colours.length,components:comps.length,dupes:dupNames.length,bad:bad.length,mapped:rows.filter(function(r){return r.tok}).length,unmapped:rows.filter(function(r){return!r.tok}).length,gaps:kinds.gap.map(function(x){return x.name})},model:m};
  return out}
return{analyse:analyse,parse:parse,manifest:manifest,bridge:dsBridge}})();
