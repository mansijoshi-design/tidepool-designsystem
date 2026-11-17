/*IMPORT*/
/* ---------- step 3: Claude designs it here ---------- */
var REF=/*REF*/, EXD=/*EXD*/, EXM=/*EXM*/, ICONS=/*ICONS*/, TPCSS=/*TPCSS*/;
var ALLOWED=(function(){var s={},m=TPCSS.match(/\.tp-[a-z0-9-]+/g)||[];m.forEach(function(x){s[x.slice(1)]=1});return s})();
var ALLOWED_LIST=Object.keys(ALLOWED).sort().join(" ");
var NEUTRAL=/*NEUTRAL*/, DSREF=/*DSREF*/, EXDD=/*EXDD*/, EXMD=/*EXMD*/;
var ALLOWED_DS=(function(){var s={},m=NEUTRAL.match(/\.ds-[a-z0-9-]+/g)||[];m.forEach(function(x){s[x.slice(1)]=1});return s})();
var ALLOWED_DS_LIST=Object.keys(ALLOWED_DS).sort().join(" ");
function dsOn(){return !!(state.manifest&&state.dsCss)}
function allowedMap(){return dsOn()?ALLOWED_DS:ALLOWED}
var TRAITS={tabs:["underline","pill","segmented"],card:["outline","shadow","flat"],button:["rounded","pill","square"],tag:["rounded","pill"],nav:["light","tinted","dark"],table:["lines","zebra","open"]};
function traitAttrs(){var t=state.traits||{},o="";Object.keys(TRAITS).forEach(function(k){o+=' data-'+k+'="'+(TRAITS[k].indexOf(t[k])>=0?t[k]:TRAITS[k][0])+'"'});return o}
var designs=[],active=-1,pvTheme="light",running=false,ctl=null,sampleApi=null,dlApi=null;

function slugify(s){return String(s||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"screen"}
function setStatus(m){$("dsStatus").textContent=m}
function errCopy(e){
  switch(e&&e.code){
    case "not_granted":case "sampling_disabled":case "not_declared":return "Claude is not available for this page. You can still copy the request.";
    case "rate_limited":return "You have reached a usage limit. Try again later.";
    case "session_expired":return "Please sign in again, then try again.";
    case "prompt_too_large":return "The brief is too long. Shorten it and try again.";
    case "refused":return "Claude could not work with that brief. Change it and try again.";
    case "empty_completion":case "invalid_json":return "Claude did not return a usable answer. Try again or simplify the brief.";
    default:return "Something went wrong. Try again.";
  }
}

/* keep only Tidepool: strip unsafe markup, unknown classes and off-system styles */
function cleanHtml(raw,plat){
  var P=dsOn()?"ds":"tp";
  var t=String(raw||"").replace(/^\s*```(?:html)?\s*/i,"").replace(/```\s*$/,"").trim();
  var i=t.indexOf("<");if(i<0) return {html:"",unknown:[],removed:0,h:0,w:0};
  t=t.slice(i);
  var doc=new DOMParser().parseFromString("<body>"+t+"</body>","text/html"),body=doc.body,removed=0,unknown={};
  body.querySelectorAll("script,style,link,iframe,object,embed,meta,base,img,picture,video,audio,source,canvas,use,foreignObject,image").forEach(function(n){n.remove();removed++});
  var BADVAL=/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|url\(|expression|javascript/i;
  body.querySelectorAll("*").forEach(function(el){
    Array.prototype.slice.call(el.attributes).forEach(function(a){
      var n=a.name.toLowerCase(),v=a.value;
      if(n.indexOf("on")===0||n==="srcdoc"||n==="action"||n==="formaction"){el.removeAttribute(a.name);removed++;return}
      if((n==="href"||n==="src"||n==="xlink:href")&&v.charAt(0)!=="#"){el.setAttribute(a.name,"#")}
      if(n==="style"){
        var keep=[];
        v.split(";").forEach(function(d){
          if(!d.trim())return;
          var k=d.indexOf(":"),p=d.slice(0,k).trim().toLowerCase(),val=d.slice(k+1).trim();
          var bad=BADVAL.test(val);
          if(/^(font-size|font-family|font-weight|line-height|border-radius|box-shadow|text-shadow|letter-spacing)$/.test(p)&&val.indexOf("var(")<0) bad=true;
          if(/^(color|background|background-color|border-color)$/.test(p)&&val.indexOf("var(--")<0&&!/^(transparent|inherit|currentcolor|none)$/i.test(val)) bad=true;
          if(bad)removed++;else keep.push(d.trim());
        });
        el.setAttribute("style",keep.join(";"));
      }
      if(n==="class"){
        var ok=[];v.split(/\s+/).filter(Boolean).forEach(function(c){if(allowedMap()[c])ok.push(c);else unknown[c]=1});
        el.setAttribute("class",ok.join(" "));
      }
    });
  });
  var root=body.firstElementChild;
  if(!root||!root.classList.contains(P+"-app")){
    var w=doc.createElement("div");w.className=P+"-app";
    while(body.firstChild)w.appendChild(body.firstChild);
    body.appendChild(w);root=w;
  }
  var mobile=plat==="mobile";
  root.classList.remove("tp-mobile","tp-desktop","ds-mobile","ds-desktop");root.classList.add(P+(mobile?"-mobile":"-desktop"));
  var hm=(root.getAttribute("style")||"").match(/height:\s*(\d+)px/),hh=hm?parseInt(hm[1],10):900;
  var W=mobile?390:1440,H=mobile?844:Math.max(640,Math.min(1800,hh));
  root.style.setProperty("width",W+"px");root.style.setProperty("height",H+"px");
  if(mobile){root.style.setProperty("display","flex");root.style.setProperty("flex-direction","column");root.style.setProperty("overflow","hidden");root.style.setProperty("position","relative")}
  return {html:body.innerHTML,unknown:Object.keys(unknown),removed:removed,h:H,w:W};
}

function shellHint(d){
  for(var i=0;i<designs.length;i++){
    var f=designs[i];
    if(f!==d&&f.html&&f.platform===d.platform){
      var s=shellOf(f.html),items=d.platform==="mobile"?s.tabs:s.nav;
      return "CONSISTENCY: this product's shell is already set by the screen \""+f.title+"\". Reuse it exactly. Product name: \""+s.brand+"\". "+(d.platform==="mobile"?"Tab bar items":"Sidebar items")+" in this order: "+items.join(", ")+". Put aria-current=\"page\" on the item for this screen, or on the closest one.";
    }
  }
  return "";
}
function usableComps(){var m=state.manifest;return m?m.components.filter(function(c){return c.status==="mapped"||c.status==="composed"}):[]}
function manifestPrompt(){var u=usableComps();if(!u.length)return "";
  return ["","CLIENT COMPONENTS (the client's own design system, repaired onto Tidepool). Build with these:","- For each element that is one of these components, give it the attribute data-component=\"<name>\" and build it from its Tidepool classes. Set a variant prop with a data attribute, for example data-variant=\"hover\".","- Use ONLY components named here. Any other thing must be built from plain ALLOWED CLASSES with no data-component. Never write a data-component name that is not in this list.","- The HARD RULES above still apply: only ALLOWED CLASSES, no colours, no one-off CSS.","name | classes | variants"].concat(u.map(function(c){var v=Object.keys(c.props).filter(function(k){return c.props[k].type==="variant"}).map(function(k){return k+"="+c.props[k].values.join("/")}).join("; ");return c.name+" | "+(dsOn()?c.tidepoolClass.replace(/tp-/g,"ds-"):c.tidepoolClass)+" | "+(v||"-")})).join("\n")}
function badComponents(html){var ok={};usableComps().forEach(function(c){ok[c.name]=1});var bad=[],re=/data-component="([^"]*)"/g,m;if(!state.manifest)return bad;while((m=re.exec(html))){if(!ok[m[1]]&&bad.indexOf(m[1])<0)bad.push(m[1])}return bad}
function screenPrompt(spec,extra){var ds=dsOn(),sp=screenPrompt0(spec,extra);
  return ds?sp.replace(/\btp-/g,"ds-").replace(/var\(--space-/g,"var(--ds-space-").replace("with the Tidepool design system","with the client's own design system (a neutral component layer driven by their repaired tokens)").replace("Tidepool","the client design system"):sp}
function screenPrompt0(spec,extra){
  var desk=spec.platform!=="mobile",ds=dsOn();
  var names=designs.map(function(d){return d.title}).join(", ");
  return [
    "You are a senior product designer building ONE screen with the Tidepool design system.",
    "OUTPUT: only the screen's HTML. Start with "+(desk?'<div class="tp-app tp-desktop" style="width:1440px;height:900px">':'<div class="tp-app tp-mobile" style="width:390px;height:844px;display:flex;flex-direction:column;overflow:hidden;position:relative">')+" and end with its closing tag. No markdown fences, no explanation, no html, head, style or script tags.",
    "HARD RULES:",
    "- Use only classes from ALLOWED CLASSES. Never invent a class. If the design needs something the library lacks, build the closest screen from what exists.",
    "- No colours, font sizes or raw px values in style attributes. Inline style is only for layout (display, flex, grid, gap, padding, margin, width, height, min-width) with var(--space-1) to var(--space-12) for spacing.",
    '- Icons: inline SVG only, <svg class="tp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="..."/></svg>, with a path from ICONS. If no icon fits, use none.',
    '- No images, no external links, no scripts. Links use href="#".',
    "- One contained primary button (tp-btn tp-primary) per screen. Button labels start with a verb. Status is never colour alone: pair tp-tag or tp-alert colour with a word.",
    "- Write real, specific, believable content for this product: names, numbers, dates. No lorem ipsum.",
    "- Desktop screens use the tp-shell layout from the example. Mobile screens use tp-page, tp-section, tp-actionbar and a tp-tabbar of 3 to 5 items.",
    "- Use semantic classes only so the screen works in light and dark.",
    "","LIBRARY GUIDE:",ds?DSREF:REF,"","ALLOWED CLASSES:",ds?ALLOWED_DS_LIST:ALLOWED_LIST,manifestPrompt(),"","ICONS (name: path data):",ICONS,"",
    "EXAMPLE SCREEN ("+(desk?"desktop":"mobile")+"):",ds?(desk?EXDD:EXMD):(desk?EXD:EXM),"",
    "PRODUCT: "+(state.product.trim()||"unnamed product"),"BRIEF:",state.brief.trim().slice(0,40000),"",
    "SCREENS IN THIS SET: "+names,
    "BUILD THIS SCREEN: "+spec.title+(spec.purpose?" - "+spec.purpose:""),
    extra||""
  ].join("\n");
}

async function planScreens(signal){
  var typed=state.screens.split(/\n/).map(function(s){return s.trim()}).filter(Boolean).slice(0,5),plat=state.platform;
  if(typed.length){
    var out=typed.map(function(t){return {title:t,platform:plat==="mobile"?"mobile":"desktop",purpose:""}});
    if(plat==="both") out.push({title:typed[0]+" (mobile)",platform:"mobile",purpose:"The mobile version of "+typed[0]+"."});
    return out;
  }
  var rule=plat==="desktop"?'every screen has platform "desktop"':plat==="mobile"?'every screen has platform "mobile"':'3 or 4 desktop screens and 1 or 2 mobile screens';
  var plan=await sampleApi.json('Reply with only a JSON array of 3 to 5 screens that best show this product\'s key flows, for example [{"title":"Inbox","platform":"desktop","purpose":"One sentence on what the user does here."}]. Platform rule: '+rule+'. Titles are short screen names.\n\nPRODUCT: '+(state.product.trim()||"unnamed product")+'\nBRIEF:\n'+state.brief.trim().slice(0,40000),{signal:signal,modelTier:"quick",cache:false});
  if(!Array.isArray(plan)||!plan.length) throw {code:"invalid_json"};
  return plan.slice(0,5).map(function(p){return {title:String((p&&p.title)||"Screen").slice(0,60),platform:(p&&p.platform)==="mobile"?"mobile":"desktop",purpose:String((p&&p.purpose)||"").slice(0,200)}});
}

function applyResult(d,text,truncated){
  var c=cleanHtml(text,d.platform);
  d.html=c.html;d.badComp=badComponents(c.html);d.unknown=c.unknown;d.removed=c.removed;d.h=c.h;d.w=c.w;d.truncated=!!truncated;d.status=c.html.trim()?"done":"failed";
}

function fontHead(){return '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600&family=Fraunces:wght@600&display=swap">'+fontLink()}
function fullDoc(html,theme,key){
  key=key||"preview";
  if(dsOn())return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+fontLink()+'<style>'+NEUTRAL+'\n'+state.dsCss+'\nbody{margin:0;background:var(--ds-bg-canvas,#fff)}</style></head><body data-theme="light"'+traitAttrs()+'>'+html+'</body></html>';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+fontHead()+'<style>'+TPCSS+'\n'+brandCss(key)+'\nbody{margin:0}</style></head><body data-theme="'+theme+'" data-brand="'+key+'">'+html+'</body></html>';
}

function renderTabs(){
  $("dsTabs").innerHTML=designs.map(function(d,i){
    var suffix=d.status==="working"?" …":d.status==="queued"?" (queued)":d.status==="failed"?" (failed)":"";
    return '<button class="tp-tab" role="tab" aria-selected="'+(i===active)+'" data-i="'+i+'">'+esc(d.title)+suffix+'</button>';
  }).join("");
}
function layout(){
  var d=designs[active],st=$("stage"),fr=$("frame");
  if(!d||!d.html){fr.hidden=true;$("stageEmpty").hidden=false;st.style.height="";
    $("stageEmpty").textContent=d?(d.status==="working"?"Designing this screen…":d.status==="failed"?"This screen could not be built. Try Design it again.":"Waiting for its turn."):"Your screens appear here as they are designed.";return}
  fr.hidden=false;$("stageEmpty").hidden=true;
  var W=d.w,H=d.h,cw=st.clientWidth,mob=d.platform==="mobile",s=Math.min(1,(cw-(mob?32:0))/W);
  fr.style.width=W+"px";fr.style.height=H+"px";fr.style.transform="scale("+s+")";
  fr.style.left=Math.max(0,(cw-W*s)/2)+"px";fr.style.top=(mob?16:0)+"px";
  st.style.height=Math.round(H*s+(mob?32:0))+"px";
}
function renderPreview(){
  var d=designs[active];
  if(d&&d.html){var pv=$("pv");pv.onload=function(){
    var ok=false;try{var b=pv.contentDocument&&pv.contentDocument.body;ok=!!(b&&b.children.length&&b.getBoundingClientRect().height>20)}catch(e){}
    var n=$("pvNote");if(n)n.hidden=ok};
    pv.srcdoc=fullDoc(d.html,pvTheme)}
  layout();
  var chip=$("libChip");
  if(!d||!d.html){chip.innerHTML="";$("checks").innerHTML="";return}
  var msgs=[];
  if(state.manifest)msgs.push((d.badComp&&d.badComp.length)?ICON.warn+'<span>'+d.badComp.length+(d.badComp.length===1?' component is':' components are')+' not in the client library: '+esc(d.badComp.slice(0,4).join(", "))+'.</span>':ICON.ok+'<span>Uses only the client\'s components.</span>');
  msgs.push(d.unknown.length?ICON.info+'<span>'+d.unknown.length+(d.unknown.length===1?' class was':' classes were')+' not in Tidepool and removed: '+esc(d.unknown.slice(0,6).join(", "))+'.</span>':ICON.ok+'<span>Built only from Tidepool classes.</span>');
  if(d.removed) msgs.push(ICON.info+'<span>'+d.removed+(d.removed===1?' off-system style or unsafe item was':' off-system styles or unsafe items were')+' removed.</span>');
  if(d.truncated) msgs.push(ICON.warn+'<span>The answer was cut off, so this screen may be incomplete. Ask for a change to finish it.</span>');
  chip.innerHTML='<div class="stack" style="gap:var(--space-1)">'+msgs.map(function(m){return '<span class="fontstatus">'+m+'</span>'}).join("")+'</div>';
  $("undoBtn").hidden=!d.prev;
  renderChecks();
}

/* ---------- checks: contrast and consistency ---------- */
function lbl(el){return (el.textContent||"").replace(/\d+/g,"").replace(/\s+/g," ").trim()}
function shellOf(html){
  var doc=new DOMParser().parseFromString("<body>"+html+"</body>","text/html");
  var q=function(sel){return Array.prototype.map.call(doc.querySelectorAll(sel),lbl).filter(Boolean)};
  var b=doc.querySelector(".tp-brand,.ds-brand");
  return {brand:b?lbl(b):"",nav:q(".tp-nav-item,.ds-nav-item"),tabs:q(".tp-tab-item,.ds-tabbar a"),
    primaries:doc.querySelectorAll(".tp-btn.tp-primary:not(.tp-outlined):not(.tp-text),.ds-btn.ds-primary:not(.ds-outlined):not(.ds-ghost)").length};
}
function rgbParse(s){var m=String(s).match(/rgba?\(([^)]+)\)/);if(!m)return null;var p=m[1].split(/[\s,\/]+/).filter(Boolean).map(Number);return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1}}
function lumC(c){function f(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)}return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b)}
function blendC(top,bot){var a=top.a;return {r:top.r*a+bot.r*(1-a),g:top.g*a+bot.g*(1-a),b:top.b*a+bot.b*(1-a),a:1}}
function effBg(el,win){
  var layers=[],n=el;
  while(n&&n.nodeType===1){var c=rgbParse(win.getComputedStyle(n).backgroundColor);if(c&&c.a>0){layers.push(c);if(c.a>=0.99)break}n=n.parentElement}
  var base={r:255,g:255,b:255,a:1};
  for(var i=layers.length-1;i>=0;i--)base=blendC(layers[i],base);
  return base;
}
function contrastIn(doc){
  var win=doc.defaultView,bad=[],checked=0,seen=new Set(),n,walker=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT);
  while((n=walker.nextNode())){
    var t=n.nodeValue.trim();if(!t)continue;
    var el=n.parentElement;if(!el||seen.has(el))continue;seen.add(el);
    var cs=win.getComputedStyle(el);if(cs.visibility==="hidden"||cs.display==="none")continue;
    var r=el.getBoundingClientRect();if(r.width<1||r.height<1)continue;
    var fg=rgbParse(cs.color);if(!fg)continue;
    var bg=effBg(el,win),fgc=fg.a<1?blendC(fg,bg):fg;
    var L1=lumC(fgc),L2=lumC(bg),ratio=(Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);
    var fs=parseFloat(cs.fontSize),bold=parseInt(cs.fontWeight,10)>=600,large=fs>=24||(fs>=18.66&&bold),need=large?3:4.5;
    checked++;
    if(ratio<need-0.01)bad.push({text:t.slice(0,28),ratio:Math.round(ratio*10)/10,need:need});
  }
  return {checked:checked,bad:bad};
}
function runChecks(d){
  return new Promise(function(res){
    var f=document.createElement("iframe");
    f.setAttribute("sandbox","allow-same-origin");f.setAttribute("aria-hidden","true");f.tabIndex=-1;
    f.style.cssText="position:fixed;left:-99999px;top:0;border:0;visibility:hidden;width:"+d.w+"px;height:"+d.h+"px";
    var guard=setTimeout(function(){f.remove();res(null)},8000);
    f.onload=function(){setTimeout(function(){
      try{
        var doc=f.contentDocument,st=doc.createElement("style");
        st.textContent="*{transition:none!important;animation:none!important}";doc.head.appendChild(st);
        var out={};["light","dark"].forEach(function(m){doc.body.setAttribute("data-theme",m);out[m]=contrastIn(doc)});
        clearTimeout(guard);f.remove();res(out);
      }catch(e){clearTimeout(guard);f.remove();res(null)}
    },300)};
    f.srcdoc=fullDoc(d.html,"light");document.body.appendChild(f);
  });
}
function checkDesign(d){
  d.shell=shellOf(d.html);
  runChecks(d).then(function(c){d.checks=c;d.checked=true;if(designs[active]===d)renderChecks()});
}
function renderChecks(){
  var d=designs[active],box=$("checks");
  if(!d||!d.html){box.innerHTML="";return}
  var lines=[],sh=d.shell||shellOf(d.html);
  if(!d.checked){lines.push(['info','Checking contrast…'])}
  else if(!d.checks){lines.push(['info','Contrast check was not available for this screen.'])}
  else["light","dark"].forEach(function(m){
    var c=d.checks[m],name=m==="light"?"Light":"Dark";
    if(!c.bad.length)lines.push(['ok','Pass. Contrast in '+name+': all '+c.checked+' text items meet WCAG AA.']);
    else{var w=c.bad[0];lines.push(['warn','Check. Contrast in '+name+': '+c.bad.length+' of '+c.checked+' text items '+(c.bad.length===1?'is':'are')+' below target, for example "'+w.text+'" at '+w.ratio+':1 (needs '+w.need+':1).'])}
  });
  if(sh.primaries===1)lines.push(['ok','Pass. One primary button on this screen.']);
  else if(sh.primaries>1)lines.push(['warn','Check. '+sh.primaries+' primary buttons. Tidepool allows one per screen.']);
  else lines.push(['info','This screen has no primary button.']);
  var first=null;for(var i=0;i<designs.length;i++){if(designs[i].html&&designs[i].platform===d.platform){first=designs[i];break}}
  if(first&&first!==d){
    var a=first.shell||shellOf(first.html),key=d.platform==="mobile"?"tabs":"nav",miss=a[key].filter(function(x){return sh[key].indexOf(x)<0}),extra=sh[key].filter(function(x){return a[key].indexOf(x)<0});
    if(a.brand&&sh.brand&&a.brand!==sh.brand)lines.push(['warn','Check. Product name here is "'+sh.brand+'", but "'+first.title+'" uses "'+a.brand+'".']);
    if(miss.length||extra.length)lines.push(['warn','Check. Navigation differs from "'+first.title+'"'+(miss.length?'. Missing: '+miss.join(", "):'')+(extra.length?'. Extra: '+extra.join(", "):'')+'.']);
    else lines.push(['ok','Pass. Navigation matches "'+first.title+'".']);
  }
  box.innerHTML=lines.map(function(l){return '<span class="fontstatus">'+(l[0]==="ok"?ICON.ok:l[0]==="warn"?ICON.warn:ICON.info)+'<span>'+esc(l[1])+'</span></span>'}).join("");
}

function selectDesign(i){active=i;renderTabs();renderPreview()}
try{new ResizeObserver(function(){layout()}).observe($("stage"))}catch(e){}
$("dsTabs").addEventListener("click",function(e){var b=e.target.closest(".tp-tab");if(b)selectDesign(+b.dataset.i)});
$("themeSeg").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;pvTheme=b.dataset.v;setSeg("themeSeg",pvTheme);renderPreview()});
$("stopBtn").addEventListener("click",function(){if(ctl)ctl.abort()});

function endRun(){running=false;ctl=null;$("stopBtn").hidden=true;$("designBtn").disabled=false;$("refineBtn").disabled=false}
function handleErr(e,d){
  if(d&&d.status==="working"&&!d.html)d.status="failed";
  setStatus(e&&e.code==="cancelled"?"Stopped.":errCopy(e));renderTabs();if(designs[active])renderPreview();else layout();
}
async function startDesign(){
  if(running||!briefOk())return;
  if(!sampleApi){note("Designing here is not available. Use Copy request.");return}
  running=true;ctl=new AbortController();designs=[];active=-1;
  $("designSec").hidden=false;$("designBtn").disabled=true;$("refineBtn").disabled=true;$("stopBtn").hidden=false;
  renderTabs();layout();setStatus("Planning screens…");
  $("designSec").scrollIntoView({behavior:"smooth",block:"start"});
  var cur=null;
  try{
    var plan=await planScreens(ctl.signal);
    designs=plan.map(function(p){return {title:p.title,platform:p.platform,purpose:p.purpose,html:"",status:"queued",unknown:[],removed:0,prev:null,h:900,w:1440}});
    renderTabs();
    for(var i=0;i<designs.length;i++){
      cur=designs[i];cur.status="working";renderTabs();if(active<0||active===i)layout();
      var label="Designing "+(i+1)+" of "+designs.length+": "+cur.title;setStatus(label+"…");
      var res=await sampleApi(screenPrompt(cur,shellHint(cur)),{signal:ctl.signal,cache:false,onText:function(u){setStatus(label+" · "+Math.round(u.text.length/1000)+"k characters")}});
      applyResult(cur,res.text,res.truncated);
      if(active<0)selectDesign(i);else{renderTabs();if(active===i)renderPreview()}
      if(cur.html)checkDesign(cur);
    }
    setStatus("Done. "+designs.length+" screens. Ask for changes below, or download one.");
  }catch(e){handleErr(e,cur)}
  endRun();
}
async function refine(){
  var d=designs[active];if(running||!d||!d.html)return;
  var ins=$("refine").value.trim();
  if(ins.length<5){setStatus("Describe the change first.");$("refine").focus();return}
  running=true;ctl=new AbortController();$("stopBtn").hidden=false;$("designBtn").disabled=true;$("refineBtn").disabled=true;
  setStatus("Updating "+d.title+"…");
  try{
    var res=await sampleApi(screenPrompt(d,"CURRENT HTML OF THIS SCREEN:\n"+d.html+"\n\nCHANGE REQUEST: "+ins+"\nReturn the complete updated screen HTML, built under the same rules."),{signal:ctl.signal,cache:false});
    var keep={html:d.html,unknown:d.unknown,removed:d.removed,h:d.h,w:d.w,truncated:d.truncated};
    applyResult(d,res.text,res.truncated);
    if(d.status==="failed"){Object.assign(d,keep);d.status="done";setStatus("Claude did not return a screen. Try rephrasing the change.")}
    else{d.prev=keep;d.checked=false;d.checks=null;$("refine").value="";setStatus("Updated "+d.title+".");checkDesign(d)}
    renderPreview();
  }catch(e){handleErr(e,null);if(e&&e.code!=="cancelled")renderPreview()}
  endRun();
}
$("designBtn").addEventListener("click",startDesign);
$("refineBtn").addEventListener("click",refine);
$("undoBtn").addEventListener("click",function(){var d=designs[active];if(!d||!d.prev)return;var p=d.prev;d.prev=null;Object.assign(d,p);renderPreview();setStatus("Reverted "+d.title+".")});
$("dlBtn").addEventListener("click",async function(){
  var d=designs[active];if(!d||!d.html||!dlApi)return;
  try{await dlApi.save({filename:slug(state.name)+"-"+slugify(d.title)+".html",data:fullDoc(d.html,pvTheme,slug(state.name))});setStatus("Saved "+d.title+".")}
  catch(e){setStatus(e&&e.code==="declined"?"Download cancelled.":"Could not save the file.")}
});

async function initCaps(){
  var cl=window.claude;
  if(cl&&cl.use){
    try{sampleApi=await cl.use("sample")}catch(e){sampleApi=null}
    try{dlApi=await cl.use("downloads")}catch(e){dlApi=null}
    try{
      var u=await cl.use("user"),db=await cl.use("db");
      if(u&&db){
        var id=await u.id(),w=await u.can("data.write");
        if(id&&w!==false){userApi=u;dbApi=db;myUid=id;unsubReq=db.doc("requests/"+id).onSnapshot(function(s){showReq(s.exists?s.data():null)},function(){})}
      }
    }catch(e){}
  }
  $("designBtn").hidden=!sampleApi;$("costNote").hidden=!sampleApi;
  $("copyReq").className="tp-btn tp-lg tp-primary"+(sampleApi?" tp-outlined":"");
  $("dlBtn").hidden=!dlApi;
  $("sendBtn").hidden=!dbApi;
  if(!sampleApi){
    if(dbApi){var row=$("copyReq").parentNode;row.appendChild($("sendBtn"));$("sendBtn").className="tp-btn tp-primary tp-lg"}
    note("Designing here needs Claude on this page. "+(dbApi?"Send the request to your designer, or copy it.":"Copy the request and send it to your designer."));
  }
}
