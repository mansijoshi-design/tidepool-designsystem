// @ts-nocheck
// Moved as-is from tools/brand-studio/import.js. Typed at the boundary in index.ts.
/* ---------- import a client's design system: audit + mapping (port of tools/design-audit) ---------- */
export const TPImport=(function(){
var COLOR_RE=/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/g, VAR_RE=/var\(\s*(--[\w-]+)\s*(?:,\s*([^)]*))?\)/g;
var SPACE=[4,8,12,16,20,24,32,40,48],TYPE=[12,14,16,18,24,36],RADII={sm:6,md:10,lg:16};
var COMPONENTS={Button:/btn|button/,Input:/input|text-?field/,Select:/select|dropdown-?select/,Checkbox:/check/,Radio:/radio/,Switch:/switch|toggle/,Alert:/alert|banner|notice/,Tag:/tag|badge|chip|pill/,Card:/card|panel/,Dialog:/modal|dialog/,Menu:/menu|dropdown/,Tooltip:/tooltip/,Table:/table/,Tabs:/tabs?\b|tab-/,Avatar:/avatar/,Toast:/toast|snackbar/,Progress:/progress/,Breadcrumb:/breadcrumb/,Sidebar:/sidebar|side-?nav/,"Empty state":/empty/,Pagination:/pagination|pager/,"Top bar":/topbar|top-bar|navbar|app-?bar|header-bar/,Divider:/divider|separator|hr\b/};
var ROLE=["primary","secondary","danger","success","warning","info","error","foreground","background","border","surface","text","accent","brand","muted","subtle","default","disabled","focus","overlay","emphasis","on"];
var APPEAR=["blue","red","green","orange","yellow","grey","gray","dark","light","white","black","purple","pink","teal","offwhite","beige"];
function hexRgb(h){h=h.replace("#","");if(h.length===3)h=h.split("").map(function(c){return c+c}).join("");if(h.length===8)h=h.slice(0,6);if(h.length!==6)return null;var r=[0,2,4].map(function(i){return parseInt(h.substr(i,2),16)});return r.some(isNaN)?null:r}
function parseColor(s){s=String(s).trim().toLowerCase();if(s==="white")return[255,255,255];if(s==="black")return[0,0,0];if(s[0]==="#")return hexRgb(s);
  var m=s.match(/^rgba?\(([^)]+)\)/);if(m){var p=m[1].split(/[\s,\/]+/).filter(Boolean).slice(0,3).map(function(x){return x.indexOf("%")>0?parseFloat(x)*2.55:parseFloat(x)});return p.some(isNaN)?null:p.map(Math.round)}
  m=s.match(/^hsla?\(([^)]+)\)/);if(m){var q=m[1].split(/[\s,\/]+/).filter(Boolean),h=parseFloat(q[0])/360,sa=parseFloat(q[1])/100,l=parseFloat(q[2])/100;if([h,sa,l].some(isNaN))return null;var f=function(n){var k=(n+h*12)%12,a=sa*Math.min(l,1-l);return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return[0,8,4].map(function(n){return Math.round(f(n)*255)})}
  return null}
function lin(c){c/=255;return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4)}
function lum(c){return 0.2126*lin(c[0])+0.7152*lin(c[1])+0.0722*lin(c[2])}
function contrast(a,b){var x=lum(a),y=lum(b);return(Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)}
function oklab(c){var r=lin(c[0]),g=lin(c[1]),b=lin(c[2]);var l=Math.cbrt(0.4122214708*r+0.5363325363*g+0.0514459929*b),m=Math.cbrt(0.2119034982*r+0.6806995451*g+0.1073969566*b),s=Math.cbrt(0.0883024619*r+0.2817188376*g+0.6299787005*b);
  return[0.2104542553*l+0.7936177850*m-0.0040720468*s,1.9779984951*l-2.4285922050*m+0.4505937099*s,0.0259040371*l+0.7827717662*m-0.8086757660*s]}
function dE(a,b){var x=oklab(a),y=oklab(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])}
function hexs(c){return"#"+c.map(function(v){return("0"+v.toString(16)).slice(-2)}).join("")}
function hueClass(c){var o=oklab(c),L=o[0],C=Math.hypot(o[1],o[2]),h=(Math.atan2(o[2],o[1])*180/Math.PI+360)%360;
  var k=C<0.015?"neutral":(h<50||h>=345)?"danger":h<115?"warning":h<175?"success":"primary";return{cls:k,L:L,C:C,h:h}}
function hueDiff(a,b){return Math.abs(((a-b+540)%360)-180)}
function parseCss(text){text=text.replace(/\/\*[\s\S]*?\*\//g,"");var stack=[],buf="",rules=[];
  for(var i=0;i<text.length;i++){var ch=text[i];if(ch==="{"){stack.push(buf.trim());buf=""}else if(ch==="}"){if(stack.length){var head=stack.pop();if(buf.trim())rules.push({at:stack.filter(function(c){return c[0]==="@"}),sel:head,body:buf.trim()})}buf=""}else buf+=ch}
  return rules.map(function(r){var d={};r.body.split(";").forEach(function(x){var j=x.indexOf(":");if(j>0)d[x.slice(0,j).trim().toLowerCase()]=x.slice(j+1).trim()});return{at:r.at,sel:r.sel,d:d}})}
function jsonToCss(text){var data=JSON.parse(text),flat={};(function walk(o,p){if(o&&typeof o==="object"){if("$value"in o||"value"in o){var v="$value"in o?o.$value:o.value;if(typeof v==="string"||typeof v==="number")flat[p.join("-")]=String(v)}else Object.keys(o).forEach(function(k){walk(o[k],p.concat([k]))})}else if(typeof o==="string"||typeof o==="number")flat[p.join("-")]=String(o)})(data,[]);
  return":root{"+Object.keys(flat).map(function(k){return"--"+k.replace(/[^a-zA-Z0-9_-]/g,"-")+":"+flat[k]}).join(";")+"}"}
var LAST=null,VALID=null;
function setTokens(css){VALID={};(css.match(/--[\w-]+(?=\s*:)/g)||[]).forEach(function(n){VALID[n.slice(2)]=1})}
function fixTok(t){if(!VALID||VALID[t])return t;var u=t.replace(/-(hover|active)$/,"");if(VALID[u])return u;u=t.replace(/-subtle$/,"");if(VALID[u])return u;return t}
function matches(re,s){return(s.match(re)||[])}
function nearest(n,o){return o.reduce(function(a,b){return Math.abs(b-n)<=Math.abs(a-n)?b:a})}
function load(text,isJson){var css=isJson?jsonToCss(text):text,rules=parseCss(css),light={};
  rules.forEach(function(r){if(/(^|,)\s*(:root|html|body|\*)\s*(,|$)/.test(r.sel)&&!r.at.some(function(a){return a.indexOf("prefers-color-scheme")>=0}))Object.keys(r.d).forEach(function(k){if(k.indexOf("--")===0&&!(k in light))light[k]=r.d[k]})});
  function resolve(v,n){n=n||0;if(n>6)return v;return v.replace(VAR_RE,function(m,name,fb){return name in light?resolve(light[name],n+1):(fb||m)})}
  var isDark=function(r){return r.at.some(function(a){return a.indexOf("prefers-color-scheme")>=0&&a.indexOf("dark")>=0})||/dark/.test(r.sel)};
  return{css:css,rules:rules,light:light,resolve:resolve,isDark:isDark}}
function analyse(text,isJson){
  var L=load(text,isJson),rules=L.rules,light=L.light,resolve=L.resolve,isDark=L.isDark;
  /* ---- audit ---- */
  var rawC=[],tokC=[];
  rules.forEach(function(r){if(isDark(r))return;Object.keys(r.d).forEach(function(k){matches(COLOR_RE,r.d[k]).forEach(function(m){(k.indexOf("--")===0?tokC:rawC).push(m.toLowerCase())})})});
  var seen={},cols=[];rawC.concat(tokC).forEach(function(c){var p=parseColor(c);if(p&&!seen[p]){seen[p]=1;cols.push(p)}});
  var clusters=[];cols.forEach(function(c){for(var i=0;i<clusters.length;i++)if(dE(c,clusters[i][0])<0.015){clusters[i].push(c);return}clusters.push([c])});
  var dup=clusters.filter(function(c){return c.length>1});
  var cats={};
  cats.Colour={score:Math.max(0,100-Math.max(0,cols.length-40)*2-dup.length*8-Math.min(40,rawC.length*1.5)),measured:[cols.length+" colours, "+rawC.length+" written straight into rules instead of being named",dup.length?dup.length+" groups of colours that are almost the same: "+dup.slice(0,3).map(function(g){return g.slice(0,3).map(hexs).join(", ")}).join(" | "):"No near-duplicate colours"]};
  var names=Object.keys(light).filter(function(k){return COLOR_RE.test(light[k])&&(COLOR_RE.lastIndex=0,true)});
  function words(n){return n.slice(2).toLowerCase().split(/[-_]/)}
  var role=names.filter(function(n){return words(n).some(function(w){return ROLE.indexOf(w)>=0})}).length;
  cats.Naming={score:names.length?100*role/names.length:0,measured:[names.length?role+" of "+names.length+" colour names say what the colour is for (primary, danger, border); the rest say what it looks like (blue, grey3)":"No named colours found"]};
  var sp={},fs={},rad={},sh={},fam=null;
  rules.forEach(function(r){Object.keys(r.d).forEach(function(k){if(k.indexOf("--")===0)return;var v=resolve(r.d[k]);
    if(/^(padding|margin|gap)/.test(k))matches(/(\d+(?:\.\d+)?)px/g,v).forEach(function(m){var n=parseFloat(m);sp[n]=(sp[n]||0)+1});
    if(k==="font-size")matches(/(\d+(?:\.\d+)?)px/g,v).forEach(function(m){var n=parseFloat(m);fs[n]=(fs[n]||0)+1});
    if(k==="border-radius"){matches(/(\d+(?:\.\d+)?)px/g,v).forEach(function(m){var n=parseFloat(m);rad[n]=(rad[n]||0)+1});if(v.indexOf("%")>=0)rad[999]=(rad[999]||0)+1}
    if(k==="box-shadow")sh[v]=(sh[v]||0)+1;
    if(k==="font-family"&&fam===null&&/body|html|:root|\*/.test(r.sel))fam=v})});
  var spK=Object.keys(sp).map(Number).filter(function(n){return n>0}).sort(function(a,b){return a-b}),off=spK.filter(function(n){return n%4!==0});
  cats.Spacing={na:!spK.length,score:Math.max(0,100-off.length*9-Math.max(0,spK.length-8)*3),measured:[spK.length+" different spacing values, "+off.length+" of them off the 4px grid"]};
  var fsK=Object.keys(fs).map(Number).sort(function(a,b){return a-b}),rdK=Object.keys(rad).map(Number).sort(function(a,b){return a-b}),shK=Object.keys(sh);
  cats["Type and shape"]={na:!fsK.length&&!rdK.length&&!shK.length,score:Math.max(0,100-Math.max(0,fsK.length-7)*6-Math.max(0,rdK.filter(function(n){return n<999}).length-4)*8-Math.max(0,shK.length-3)*8),measured:[fsK.length+" font sizes, "+rdK.filter(function(n){return n<999}).length+" corner radii, "+shK.length+" shadows"]};
  var bad=[],checked=0;
  rules.forEach(function(r){if(/disabled/.test(r.sel)||isDark(r))return;var fg=r.d.color,bg=r.d.background||r.d["background-color"];if(!fg||!bg)return;
    var f=parseColor((resolve(fg).split(/\s+/)[0])||""),b=null,bt=resolve(bg).split(/\s+/);for(var i=0;i<bt.length&&!b;i++)b=parseColor(bt[i]);
    if(f&&b){checked++;var ratio=contrast(f,b);if(ratio<4.5)bad.push({sel:r.sel.trim(),ratio:Math.round(ratio*10)/10})}});
  cats.Contrast={na:!checked,score:checked?100*(1-bad.length/checked):50,measured:[!checked?"Not enough text styles in this file to check contrast":bad.length+" of "+checked+" text and background pairs are too faint to read comfortably"+(bad.length?" (for example "+bad.slice(0,3).map(function(b){return b.sel+" "+b.ratio+":1"}).join(", ")+")":"")]};
  var dark=/prefers-color-scheme\s*:\s*dark|data-theme\s*=\s*["']?dark|\.(?:theme-)?dark\s*[,{ >.\[:]/.test(L.css);
  cats["Dark mode"]={score:dark?100:0,measured:[dark?"Dark mode found":"No dark mode found"]};
  var sels=rules.map(function(r){return r.sel}).join(" ").toLowerCase(),missing=Object.keys(COMPONENTS).filter(function(k){return!COMPONENTS[k].test(sels)}),found=Object.keys(COMPONENTS).length-missing.length;
  var plainBtn=rules.map(function(r){return r.sel.trim()}).filter(function(s,i,a){return a.indexOf(s)===i&&/^\.(btn|button)[\w-]*$/.test(s)&&!/primary|secondary|danger|ghost|outline|text|sm|lg|disabled|hover/.test(s)});
  var cardV=rules.map(function(r){return r.sel.trim()}).filter(function(s,i,a){return a.indexOf(s)===i&&/^\.card\d*$/.test(s)});
  var para=[];if(plainBtn.length>1)para.push(plainBtn.length+" separate button styles doing the same job");if(cardV.length>1)para.push(cardV.length+" card styles");
  var hasClasses=rules.some(function(r){return/\.[\w-]+/.test(r.sel)});
  cats.Components={na:!hasClasses,score:Math.max(0,100*found/Object.keys(COMPONENTS).length-para.length*10),measured:[found+" of "+Object.keys(COMPONENTS).length+" common components are styled"+(missing.length?"; missing "+missing.slice(0,6).join(", ")+(missing.length>6?" and more":""):""),].concat(para.length?["Duplicates: "+para.join("; ")]:[])};
  var W={Colour:2,Naming:2,Spacing:1,"Type and shape":1,Contrast:3,"Dark mode":1,Components:2},tw=0,ts=0;Object.keys(W).forEach(function(k){if(!cats[k].na){ts+=cats[k].score*W[k];tw+=W[k]}cats[k].score=Math.round(cats[k].score)});
  /* ---- mapping: brand inputs ---- */
  var use=new Map(),varBy=new Map();
  function bump(rgb,ctx){var key=rgb.join(",");if(!use.has(key))use.set(key,{rgb:rgb,c:{}});var o=use.get(key);o.c[ctx]=(o.c[ctx]||0)+1}
  rules.forEach(function(r){if(isDark(r))return;var btn=/btn|button/i.test(r.sel);Object.keys(r.d).forEach(function(k){if(k.indexOf("--")===0)return;
    var ctx=k==="color"?"fg":k.indexOf("background")===0?"bg":k.indexOf("border")===0?"bd":null;if(!ctx)return;if(ctx==="bg"&&r.sel.indexOf(":hover")>=0)ctx="hover";if(ctx==="bg"&&r.sel.indexOf(":active")>=0)ctx="active";
    matches(COLOR_RE,resolve(r.d[k])).forEach(function(l){var p=parseColor(l);if(p){bump(p,ctx);if(btn&&ctx==="bg")bump(p,"button")}})})});
  Object.keys(light).forEach(function(k){matches(COLOR_RE,light[k]).forEach(function(l){var p=parseColor(l);if(p){var key=p.join(",");(varBy.get(key)||varBy.set(key,[]).get(key)).push(k)}})});
  var cands=[];
  function addCand(rgb,score,reason){var key=rgb.join(",");for(var i=0;i<cands.length;i++)if(dE(cands[i].rgb,rgb)<0.02){if(score>cands[i].score){cands[i].score=score;cands[i].reason=reason}return}cands.push({rgb:rgb,score:score,reason:reason})}
  varBy.forEach(function(vs,key){var p=key.split(",").map(Number),hc=hueClass(p);if(hc.cls==="neutral")return;
    vs.forEach(function(k){var w=k.slice(2).toLowerCase().split(/[-_]/),sc=0;
      if(w.indexOf("primary")>=0)sc+=4;else if(w.indexOf("brand")>=0)sc+=3;else if(w.some(function(x){return x==="accent"||x==="main"}))sc+=1;else return;
      if(w.some(function(x){return/^(hover|active|focus|disabled|light|lighter|dark|darker|subtle|tint|shade|on|text|contrast|border|outline|container|fixed|variant)$/.test(x)}))sc-=4;
      var num=w.filter(function(x){return/^\d+$/.test(x)}).map(Number)[0];if(num!==undefined){if(num>=400&&num<=600)sc+=0;else sc-=3}
      if(hc.L>0.92||hc.L<0.2)sc-=3;
      var u=use.get(key);if(u&&u.c.button)sc+=1;if(u&&u.c.bg)sc+=1;
      addCand(p,sc,"variable named "+k)})});
  use.forEach(function(o){var b=o.c.button||0;if(b&&hueClass(o.rgb).cls!=="neutral")addCand(o.rgb,b,"most-used button fill")});
  cands.sort(function(a,b){return b.score-a.score});
  var primary=cands.length?cands[0].rgb:null,why=cands.length?cands[0].reason:"";
  var sure=cands.length>0&&cands[0].reason.indexOf("variable named")===0&&cands[0].score>=4&&(cands.length<2||cands[0].score-cands[1].score>=3);
  var candList=cands.slice(0,4).map(function(c){return{hex:hexs(c.rgb),reason:c.reason}});
  var secondary=null,sbest=0;
  if(primary){var ph=hueClass(primary).h;use.forEach(function(o){var hc=hueClass(o.rgb);if(hc.cls==="primary"&&hueDiff(hc.h,ph)>40){var n=Object.keys(o.c).reduce(function(a,k){return a+o.c[k]},0);if(n>sbest){sbest=n;secondary=o.rgb}}})}
  var r3=rdK.filter(function(n){return n<999}),mdR=r3.length?r3[Math.floor(r3.length/2)]:null;
  var first=fam?fam.split(",")[0].trim().replace(/^['"]|['"]$/g,""):null;
  if(first&&/^(arial|helvetica|sans-serif|system-ui|inherit|-apple-system|segoe ui|roboto)$/i.test(first))first=null;
  var brand={primary:primary?hexs(primary):null,primarySource:why,candidates:candList,sure:sure,secondary:secondary?hexs(secondary):null,font:first,radius:mdR===null?null:mdR<=6?"sharp":mdR>=12?"round":"default",radiusPx:mdR};
  /* ---- mapping: tables for the report ---- */
  var colours=[];var ph2=primary?hueClass(primary).h:null,SLOTS={violet:300,magenta:350,cobalt:262,coral:45,olive:115};
  function tokFor(rgb,ctx){var hc=hueClass(rgb),cls=hc.cls,t,note="";
    if(primary&&dE(rgb,primary)<0.015)cls="primary";else if(cls==="primary"&&primary&&hueDiff(hc.h,ph2)>40)cls="other";
    if(cls==="neutral"){if(ctx==="fg"){t=hc.L>0.95?"foreground-on-emphasis":hc.L<0.45?"foreground-default":"foreground-subtle";if(hc.L>=0.72&&hc.L<=0.95)note="too light for text on white"}else if(ctx==="bd")t=hc.L>0.8?"border-default":"border-emphasis";else if(ctx==="bg")t=hc.L>0.985?"background-default":hc.L>0.94?"background-subtle":hc.L>0.85?"background-recessed":"background-neutral";else t="background-neutral-"+ctx}
    else if(cls==="other"){var slot=Object.keys(SLOTS).reduce(function(a,b){return hueDiff(SLOTS[b],hc.h)<hueDiff(SLOTS[a],hc.h)?b:a});t=(ctx==="fg"?"tag-foreground-":"tag-background-")+slot;note="a second hue: tags and charts only"}
    else{t=ctx==="fg"?"foreground-"+cls:ctx==="bd"?"border-"+cls:(ctx==="hover"||ctx==="active")?"background-"+cls+"-"+ctx:"background-"+cls+(hc.L>0.9?"-subtle":"")}
    return{tok:fixTok(t),cls:cls,hc:hc,note:note}}
  use.forEach(function(o){var toks={},conf="medium",note="",first=null;
    ["fg","bg","bd","hover","active"].forEach(function(ctx){if(!o.c[ctx])return;var r=tokFor(o.rgb,ctx);toks[ctx]=r.tok;first=first||r;if(r.note)note=r.note});
    var cls=first.cls,hc=first.hc;
    if(note==="too light for text on white"||cls==="other")conf="low";
    if(cls==="primary"&&primary&&dE(o.rgb,primary)<0.015)conf="high";else if(/^(danger|success|warning)$/.test(cls)&&hc.C>0.1&&conf!=="low")conf="high";else if(cls==="neutral"&&hc.L>0.94&&!note)conf="high";
    if(cls==="warning"&&o.c.button){note="warning colour used as a button fill";conf="low"}
    colours.push({color:hexs(o.rgb),vars:varBy.get(o.rgb.join(","))||[],uses:o.c,tokens:toks,confidence:conf,note:note})});
  /* ---- compatibility layer: client variable names -> Tidepool tokens ---- */
  var byKey={};colours.forEach(function(c){byKey[parseColor(c.color).join(",")]=c});
  var aliases=[];
  Object.keys(light).forEach(function(name){var v=resolve(light[name]).trim(),lv=name.toLowerCase();
    var cm=matches(COLOR_RE,v);
    if(cm.length===1&&cm[0].toLowerCase()===v.toLowerCase()){var p=parseColor(v);if(!p)return;var c=byKey[p.join(",")],tok,conf,note="";
      if(c){var ctxs=Object.keys(c.uses).filter(function(k){return k!=="button"}),dom=ctxs.sort(function(a,b){return c.uses[b]-c.uses[a]})[0];tok=c.tokens[dom];conf=c.confidence;note=c.note;if(ctxs.length>1&&c.tokens[ctxs[0]]!==c.tokens[ctxs[1]]){note=(note?note+"; ":"")+"also used as "+ctxs[1]+" ("+c.tokens[ctxs[1]]+")";conf="low"}}
      else{tok=tokFor(p,"bg").tok;conf="low";note="not used in any rule; guessed from hue and lightness"}
      aliases.push({name:name,token:tok,confidence:conf,note:note,kind:"colour"})}
    else if(/^-?\d+(\.\d+)?px$/.test(v)&&/pad|space|gap|margin|gutter/.test(lv)){var n=parseFloat(v),t=nearest(n,SPACE);aliases.push({name:name,token:"space-"+(t/4),confidence:n===t?"high":"medium",note:n===t?"":n+"px becomes "+t+"px",kind:"spacing"})}
    else if(/^\d+(\.\d+)?px$/.test(v)&&/radius|round|corner/.test(lv)){var rn=parseFloat(v);aliases.push({name:name,token:"radius-"+Object.keys(RADII).reduce(function(a,b){return Math.abs(RADII[b]-rn)<Math.abs(RADII[a]-rn)?b:a}),confidence:"medium",note:"",kind:"radius"})}
    else if(/shadow|elevation/.test(lv)&&/\d/.test(v)){var pr=v.replace(/(rgba?|hsla?)\([^)]*\)|#[0-9a-fA-F]{3,8}/g,"").replace("inset","").split(/\s+/).filter(Boolean).filter(function(q){return/^-?\d*\.?\d+(px)?$/.test(q)}).map(parseFloat),bl=pr.length>2?pr[2]:0;aliases.push({name:name,token:bl<=4?"shadow-sm":bl<=14?"shadow-md":"shadow-lg",confidence:"medium",note:"",kind:"shadow"})}});
  var aliasCss=buildAliasCss(aliases);
  var bandN=Math.round(ts/tw),band=bandN>=80?"is in good shape":bandN>=55?"is fair, with gaps":"needs work";
  var issues=Object.keys(cats).filter(function(k){return!cats[k].na&&cats[k].score<70}).sort(function(a,b){return cats[a].score-cats[b].score}).map(function(k){return{area:k,score:cats[k].score,text:cats[k].measured[0]}});
  var nChecked=Object.keys(cats).filter(function(k){return!cats[k].na}).length;LAST={L:L,tokFor:tokFor,primary:primary,aliasCss:aliasCss};var out={aliases:aliases,aliasCss:aliasCss,covered:nChecked,total:Object.keys(cats).length,score:bandN,band:band,cats:cats,issues:issues,brand:brand,colours:colours,spacingOff:off,missing:missing};
  out.md=report(out,spK,fsK,rdK,shK,sh);return out}
function buildAliasCss(al){
  if(!al.length)return"";var L=["/* Compatibility layer. Your old variable names now point at Tidepool tokens, so existing code picks up the repaired system.","   Load after css/tokens.css and your brand file. Declared on [data-theme] so Light and Dark follow the tokens.","   Lines marked CHECK are guesses; confirm them with your designer before shipping.","   Only variables are covered. Colours written directly into rules (like #fff) still need replacing: see the report. */",":root,[data-theme]{"];
  al.forEach(function(a){L.push("  "+a.name+": var(--"+a.token+");"+(a.confidence==="low"?" /* CHECK: "+(a.note||"low confidence")+" */":a.note?" /* "+a.note+" */":""))});
  L.push("}");return L.join("\n")+"\n"}
function repair(text,isJson){
  var a=analyse(text,isJson);var L=LAST.L,tokFor=LAST.tokFor,rules=L.rules,resolve=L.resolve,isDark=L.isDark;
  var st={colour:0,space:0,radius:0,shadow:0,type:0,font:0,kept:0,check:0},out=[];
  function colourCtx(k,sel){if(k==="color")return"fg";if(k.indexOf("background")===0){return sel.indexOf(":hover")>=0?"hover":sel.indexOf(":active")>=0?"active":"bg"}if(k.indexOf("border")===0||k.indexOf("outline")===0)return"bd";if(k==="fill"||k==="stroke")return"bg";return null}
  function lowConf(hex){var c=a.colours.filter(function(x){return x.color===hex})[0];return c&&c.confidence==="low"}
  rules.forEach(function(r){
    if(isDark(r)){out.push({r:r,keep:true});return}
    var decls=[];
    Object.keys(r.d).forEach(function(k){if(k.indexOf("--")===0)return;var v=resolve(r.d[k]),nv=v,flag="",cc=colourCtx(k,r.sel);
      if(k==="box-shadow"&&v!=="none"){var nums=v.replace(/(rgba?|hsla?)\([^)]*\)|#[0-9a-fA-F]{3,8}/g,"").replace("inset","").split(/\s+/).filter(Boolean).filter(function(q){return/^-?\d*\.?\d+(px)?$/.test(q)}).map(parseFloat),bl=nums.length>2?nums[2]:0;nv="var(--"+(bl<=4?"shadow-sm":bl<=14?"shadow-md":"shadow-lg")+")";st.shadow++}
      else if(cc&&matches(COLOR_RE,v).length){nv=v.replace(COLOR_RE,function(m){var p=parseColor(m);if(!p)return m;var t=tokFor(p,cc);st.colour++;if(t.note||t.cls==="other"||lowConf(hexs(p)))flag=" /* CHECK: "+(t.note||"low-confidence mapping")+" */";return"var(--"+t.tok+")"})}
      else if(/^(padding|margin|gap|row-gap|column-gap)/.test(k)&&/px/.test(v)){nv=v.replace(/(-?\d+(?:\.\d+)?)px/g,function(m,n){var x=parseFloat(n);if(x===0)return"0";if(x<0){flag=" /* CHECK: negative spacing left as is */";return m}st.space++;return"var(--space-"+(nearest(x,SPACE)/4)+")"})}
      else if(k==="border-radius"&&/px|%/.test(v)){nv=v.replace(/(\d+(?:\.\d+)?)(px|%)/g,function(m,n,u){var x=parseFloat(n);if(x===0)return"0";st.radius++;if(u==="%"||x>=999)return"var(--radius-pill)";return"var(--radius-"+Object.keys(RADII).reduce(function(p,q){return Math.abs(RADII[q]-x)<Math.abs(RADII[p]-x)?q:p})+")"})}
      else if(k==="font-size"&&/px/.test(v)&&/^h[1-6]$/i.test(r.sel.trim())){var hl=parseInt(r.sel.trim()[1],10),hs=hl===1?24:hl===2?18:hl===3?16:14;nv=hs+"px";if(hs!==parseFloat(v))st.type++}
      else if(k==="font-size"&&/px/.test(v)){nv=v.replace(/(\d+(?:\.\d+)?)px/g,function(m,n){var t=nearest(parseFloat(n),TYPE);if(t!==parseFloat(n))st.type++;return t+"px"})}
      else if(k==="font-family"){nv="var(--font-sans)";st.font++}
      if(flag)st.check++;
      decls.push("  "+k+": "+nv+";"+flag)});
    if(decls.length)out.push({r:r,decls:decls})});
  var css=["/* Your design system, repaired onto Tidepool.","   Load after css/tokens.css and your brand file (both come from the Brand Studio).","   Values in your rules now use Tidepool tokens: colours by role, spacing on the 4px scale, three radii, three shadows.","   Lines marked CHECK are guesses; confirm them with your designer. Class names are unchanged. */",""];
  out.forEach(function(o){var open=o.r.at.map(function(x){return x+" {"}).join("\n"),close=o.r.at.map(function(){return"}"}).join("\n");
    if(o.keep){st.kept++;css.push((open?open+"\n":"")+o.r.sel+" { /* dark-theme rule left as written */ "+Object.keys(o.r.d).map(function(k){return k+": "+o.r.d[k]+";"}).join(" ")+" }"+(close?"\n"+close:""))}
    else css.push((open?open+"\n":"")+o.r.sel+" {\n"+o.decls.join("\n")+"\n}"+(close?"\n"+close:""))});
  css.push("","/* Legacy variable names, for code outside this file that still uses them. */",LAST.aliasCss.replace(/^\/\*[\s\S]*?\*\/\n/,""));
  return{css:css.join("\n"),stats:st,analysis:a}}
function report(o,spK,fsK,rdK,shK,sh){var L=["# Design system report","","Health score: **"+o.score+" / 100** ("+o.band+")","","All mappings are suggestions. A designer confirms them.","","| Area | Score | What we found |","|---|---|---|"];
  Object.keys(o.cats).forEach(function(k){L.push("| "+k+" | "+o.cats[k].score+" | "+o.cats[k].measured.join(". ")+" |")});
  var b=o.brand;L.push("","## Brand settings found","- Primary colour: "+(b.primary?b.primary+" ("+b.primarySource+")":"not found"),"- Secondary colour: "+(b.secondary||"none found"),"- Font: "+(b.font||"no distinctive font found"),"- Corners: "+(b.radius?b.radius+" (middle radius "+b.radiusPx+"px)":"not found"),"","## Colours and what they become","","| Colour | Used as | Becomes | Confidence | Note |","|---|---|---|---|---|");
  o.colours.forEach(function(c){L.push("| "+c.color+(c.vars.length?" "+c.vars.join(", "):"")+" | "+Object.keys(c.uses).filter(function(k){return k!=="button"}).map(function(k){return k+" x"+c.uses[k]}).join(", ")+" | "+Object.keys(c.tokens).map(function(k){return k+": "+c.tokens[k]}).join("; ")+" | "+c.confidence+" | "+c.note+" |")});
  L.push("","## Spacing","","Snap to the 4px scale: "+spK.map(function(n){var t=nearest(n,SPACE);return n+"px to space-"+(t/4)}).join(", "),"","## Corners","",rdK.map(function(n){return n+"px to "+(n>=999?"radius-pill":"radius-"+Object.keys(RADII).reduce(function(a,c){return Math.abs(RADII[c]-n)<Math.abs(RADII[a]-n)?c:a}))}).join(", "),"","## Font sizes","",fsK.map(function(n){return n+"px to "+nearest(n,TYPE)+"px"}).join(", "),"","## Shadows","",shK.map(function(s){var parts=s.replace(/(rgba?|hsla?)\([^)]*\)|#[0-9a-fA-F]{3,8}/g,"").replace("inset","").split(/\s+/).filter(Boolean),nums=parts.filter(function(p){return/^-?\d*\.?\d+(px)?$/.test(p)}).map(parseFloat),bl=nums.length>2?nums[2]:0;return s+" to "+(bl<=4?"shadow-sm":bl<=14?"shadow-md":"shadow-lg")}).join("; "),"","## Add from Tidepool (not in your system)","",o.missing.join(", ")||"nothing");
  if(o.aliasCss)L.push("","## Compatibility CSS","","```css",o.aliasCss.trim(),"```");
  return L.join("\n")+"\n"}
return{analyse:analyse,setTokens:setTokens,repair:repair,util:{parseColor:parseColor,contrast:contrast,hueClass:hueClass,dE:dE,hexs:hexs,oklab:oklab,hueDiff:hueDiff,nearest:nearest}}})();
