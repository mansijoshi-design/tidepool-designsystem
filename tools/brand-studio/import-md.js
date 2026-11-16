/* ---------- import a markdown design system (Figma-style documentation) ---------- */
var TPMd=(function(){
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
function analyse(text){
  var m=parse(text),R=[],cats={};
  /* brand */
  var prim=find(m,"brand/default")||(m.ramps.primary&&m.ramps.primary["500"])||null;
  var sec=find(m,"gig/secondary/bg-strong")||(m.ramps.secondary&&m.ramps.secondary["500"])||null;
  if(sec&&prim&&U.hueDiff(U.hueClass(U.parseColor(sec)).h,U.hueClass(U.parseColor(prim)).h)<=40)sec=null;
  var pf=m.typefaces.filter(function(t){return t.role==="primary"})[0],md=m.radius.filter(function(r){return r.name==="radius/md"})[0];
  var brand={primary:prim,primarySource:prim?"token brand/default":"",sure:!!find(m,"brand/default"),secondary:sec,font:pf?pf.font:null,radius:md?(md.px<=6?"sharp":md.px>=12?"round":"default"):null,radiusPx:md?md.px:null,candidates:prim?[{hex:prim,reason:"token brand/default"}]:[]};
  /* colour structure */
  var byHex={};m.colours.forEach(function(c){(byHex[c.hex]=byHex[c.hex]||[]).push(c.name)});
  var dupes=Object.keys(byHex).filter(function(h){return byHex[h].length>2}).sort(function(a,b){return byHex[b].length-byHex[a].length});
  var rampBad=[];Object.keys(m.ramps).forEach(function(f){var sh=Object.keys(m.ramps[f]).map(Number).sort(function(a,b){return a-b}),prev=null;sh.forEach(function(s){var L=U.oklab(U.parseColor(m.ramps[f][s]))[0];if(prev!==null&&L>prev.L+0.01&&!rampBad.some(function(x){return x.f===f}))rampBad.push({f:f,a:prev.s,b:s});prev={L:L,s:s}})});
  var cs=100-Math.min(35,dupes.length*7)-Math.min(30,rampBad.length*15);
  cats["Colour structure"]={score:Math.max(0,cs),measured:[Object.keys(m.ramps).length+" colour families, "+m.colours.length+" semantic tokens",dupes.length?dupes.length+" colour values are shared by three or more token names (for example "+dupes[0]+" is used by "+byHex[dupes[0]].length+" tokens, such as "+byHex[dupes[0]].slice(0,3).join(", ")+")":"No heavily duplicated values",rampBad.length?"Colour ramps that are not light to dark in order: "+rampBad.map(function(x){return x.f+" ("+x.a+" is darker than "+x.b+")"}).join(", "):"All colour ramps run light to dark"]};
  /* contrast */
  var pairs=[["text/default","surface/default",4.5],["text/subtle","surface/default",4.5],["text/tertiary","surface/default",4.5],["text/brand","surface/default",4.5],["text/inverse","surface/inverse",4.5],["text/inverse","surface/brand",4.5]],groups={};
  m.colours.forEach(function(c){var g=c.name.match(/^(gig\/(?:primary|secondary|neutral)|gig\/accent\/[a-z-]+|feedback\/[a-z]+)\/(.+)$/);if(g){(groups[g[1]]=groups[g[1]]||{})[g[2]]=c.hex}});
  Object.keys(groups).forEach(function(g){var x=groups[g];if(x["fg"]&&x["bg-subtle"])pairs.push([g+"/fg",null,4.5,x["fg"],x["bg-subtle"]]);if(x["on-bg-strong"]&&x["bg-strong"])pairs.push([g+"/on-bg-strong",null,4.5,x["on-bg-strong"],x["bg-strong"]]);if(x["on-bg-subtle"]&&x["bg-subtle"])pairs.push([g+"/on-bg-subtle",null,4.5,x["on-bg-subtle"],x["bg-subtle"]])});
  var bad=[],tot=0;pairs.forEach(function(p){var a=p[3]||find(m,p[0]),b=p[4]||find(m,p[1]);if(!a||!b)return;tot++;var r=ratio(a,b);if(r!==null&&r<p[2])bad.push({n:p[0],on:p[1]||"its background",r:Math.round(r*10)/10})});
  bad.sort(function(a,b){return a.r-b.r});
  cats["Contrast"]={score:tot?Math.round(100*(1-bad.length/tot)):50,measured:[bad.length+" of "+tot+" text pairs in the semantic tokens are below 4.5:1"+(bad.length?" (lowest: "+bad.slice(0,4).map(function(b){return b.n+" "+b.r+":1"}).join(", ")+")":"")]};
  /* scales */
  var sp=m.spacing.map(function(s){return s.px}).filter(function(x){return x>0}),spBig=sp.filter(function(x){return x>48});
  var rdN=m.radius.filter(function(r){return r.px>0&&r.px<9999}).length;
  cats["Scales"]={score:Math.max(0,100-spBig.length*5-Math.max(0,rdN-3)*5-Math.max(0,m.shadows.length-3)*5-Math.max(0,m.sizes.length-6)*3),measured:[sp.length+" spacing steps, "+spBig.length+" larger than Tidepool's biggest (48px): "+spBig.join(", ")+"px",rdN+" corner radii and "+m.shadows.length+" shadow levels, where Tidepool has 3 of each",m.sizes.length+" font sizes, where Tidepool has 6"]};
  /* components */
  var comps=m.components.map(function(c){return c.name}).concat(m.staticComponents||[]);
  var count={};comps.forEach(function(n){var k=n.trim().toLowerCase();count[k]=(count[k]||0)+1});
  var dupNames=Object.keys(count).filter(function(k){return count[k]>1});
  var generic=m.components.filter(function(c){return c.props.some(function(p){return/^(Property \d+|Type\d+|Variant\d+)$/i.test(p.prop)||p.values.some(function(v){return/^(Variant\d+|Type\d+|Group \d+)$/i.test(v)})})}).length;
  var kinds={map:[],card:[],asset:[],doc:[],gap:[],other:[]};var seen={};
  comps.forEach(function(n){var k=n.trim().toLowerCase();if(seen[k])return;seen[k]=1;var c=classify(n);kinds[c.kind].push({name:n.trim(),to:c.to})});
  var uniq=Object.keys(seen).length;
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
  /* repaired markdown */
  var L=["# "+(m.title||"Design system")+", repaired onto Tidepool","","Health score: **"+score+" / 100** ("+(band.replace("is ","").replace("needs work","needs work"))+"). Findings are counted from your file. Mappings are suggestions for a designer to confirm.","","## 1. Brand",
    "- Primary colour: "+(brand.primary||"not found")+(brand.sure?" (token brand/default)":""),"- Second colour: "+(brand.secondary||"none"),"- Font: "+(brand.font||"not found")+(m.typefaces.length>1?" (your secondary typeface is "+m.typefaces[1].font+"; Tidepool uses one body font and one display font)":""),"- Corners: "+(brand.radius||"not found")+(brand.radiusPx?" (your radius/md is "+brand.radiusPx+"px)":""),"","## 2. What to fix in your source"];
  Object.keys(cats).forEach(function(k){L.push("","### "+k+" ("+cats[k].score+")");cats[k].measured.forEach(function(x){L.push("- "+x)})});
  if(bad.length){L.push("","Contrast pairs to fix:");bad.slice(0,12).forEach(function(b){L.push("- `"+b.n+"` on "+(b.on==="its background"?"its background":"`"+b.on+"`")+": "+b.r+":1")})}
  L.push("","## 3. Colour tokens and what they become","","| Your token | Value | Becomes | Note |","|---|---|---|---|");
  rows.forEach(function(r){L.push("| `"+r.name+"` | "+r.hex+" | "+(r.tok?"`"+r.tok+"`":"no Tidepool token")+" | "+(r.note||"")+" |")});
  L.push("","## 4. Scales","","Spacing: "+m.spacing.filter(function(s){return s.px>0}).map(function(s){var t=U.nearest(s.px,SPACE);return s.name+" "+s.px+"px "+(s.px>48?"has no Tidepool step":"= space-"+(t/4))}).join("; "),"","Corners: "+m.radius.map(function(r){return r.name+" "+r.px+"px = "+(r.px>=9999?"radius-pill":"radius-"+Object.keys(RADII).reduce(function(a,b){return Math.abs(RADII[b]-r.px)<Math.abs(RADII[a]-r.px)?b:a}))}).join("; "),"","Shadows: "+m.shadows.map(function(s){return s.level+" (blur "+s.blur+"px) = "+(s.blur<=4?"shadow-sm":s.blur<=14?"shadow-md":"shadow-lg")}).join("; "),"","## 5. Components","","| Your component | Becomes |","|---|---|");
  ["map","card","gap","doc","asset","other"].forEach(function(k){kinds[k].forEach(function(c){L.push("| "+c.name+" | "+c.to+" |")})});
  var slug=kebab((m.title||"client").split(/\s*[—–:-]\s*/)[0].replace(/\b(saudi|portal|redesign|design|system|documentation)\b/gi,"")).replace(/-/g,"")||"client";var man=manifest(m,slug);
  var out={kind:"md",manifest:man,manifestJson:JSON.stringify(man,null,1),title:m.title,score:score,band:band,cats:cats,issues:issues,brand:brand,covered:4,total:4,md:L.join("\n")+"\n",aliasCss:compat,stats:{tokens:m.colours.length,components:comps.length,dupes:dupNames.length,bad:bad.length,mapped:rows.filter(function(r){return r.tok}).length,unmapped:rows.filter(function(r){return!r.tok}).length,gaps:kinds.gap.map(function(x){return x.name})},model:m};
  return out}
return{analyse:analyse,parse:parse,manifest:manifest}})();
