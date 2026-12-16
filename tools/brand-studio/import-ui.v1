/* ---------- import UI: check a client's design system and prefill the brand ---------- */
var lastReport="";
function impEsc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function impRun(text,isJson){
  var out=$("impOut"),r;
  var fix;try{TPImport.setTokens(TPCSS);fix=TPImport.repair(text,isJson);r=fix.analysis}catch(e){out.innerHTML='<div class="tp-alert tp-danger">'+ICON.err+'<div><span class="tp-alert-title">We could not read that file</span>Use a CSS file or a tokens JSON file.</div></div>';return}
  if(!r.colours.length&&!r.brand.primary){out.innerHTML='<div class="tp-alert tp-warning">'+ICON.warn+'<div><span class="tp-alert-title">No colours found</span>Check that the file has colours in it, or paste the CSS instead.</div></div>';return}
  var after=null;try{after=TPImport.analyse(TPCSS+'\n'+fix.css,false).score}catch(e){}
  lastReport=r.md;var b=r.brand,set=[];
  if(b.primary){state.hex=b.primary;set.push((b.sure?"brand colour ":"likely brand colour ")+b.primary.toUpperCase()+(b.sure?" ("+b.primarySource.replace("variable named ","from ")+")":""))}
  if(b.secondary){state.hex2=b.secondary;set.push("second colour "+b.secondary.toUpperCase())}
  if(b.font){state.sans=b.font;set.push("font "+b.font)}
  if(b.radius){state.radius=b.radius;set.push(b.radius+" corners")}
  if(set.length){syncInputs();fontsAndRender()}
  var tag=r.score>=80?"tp-success":r.score>=55?"tp-warning":"tp-danger";
  out.innerHTML='<div class="stack" style="gap:var(--space-3)">'+
   '<div class="fontstatus">'+ICON.info+'<span>'+(set.length?'We filled in your '+impEsc(set.join(", "))+' below. Please check they are right.':'We could not find a brand colour, so nothing was filled in.')+'</span></div>'+
   (b.candidates&&b.candidates.length>1?'<details class="more"'+(b.sure?'':' open')+'><summary>'+(b.sure?'Not your brand colour? Show other options':'We could not tell for sure. Pick your brand colour')+'</summary><div class="stack" style="gap:var(--space-2)"><span class="tp-label">Is this your brand colour? If not, pick the right one.</span><div class="presets" id="impCands">'+b.candidates.map(function(c,i){return'<button class="tp-btn tp-outlined tp-sm preset" data-hex="'+c.hex+'" title="'+impEsc(c.reason)+'" aria-pressed="'+(i===0?'true':'false')+'"><span class="dot" style="background:'+c.hex+'"></span>'+c.hex.toUpperCase()+'</button>'}).join('')+'</div></div></details>':'')+
   (fix.css?'<div class="stack" style="gap:var(--space-3)"><div class="row"><span class="tp-tag '+(after!==null&&after>=80?'tp-success':'tp-warning')+'">'+ICON.ok+'<span>'+r.score+' to '+(after===null?'?':after)+' out of 100</span></span><span>We repaired your design system.</span></div>'+
     '<p class="tp-caption">We rewrote your own CSS onto Tidepool: '+fix.stats.colour+' colours, '+fix.stats.space+' spacing values, '+fix.stats.radius+' corners and '+fix.stats.shadow+' shadows now use Tidepool tokens, and fonts and heading sizes follow the Tidepool scale. '+(fix.stats.check?fix.stats.check+' lines are marked CHECK for your designer. ':'')+'The second score is your rules on Tidepool tokens with Tidepool\'s components, so it describes the repaired system, not your page markup.</p>'+
     '<div class="row"><button class="tp-btn tp-primary" id="repDl" hidden>Download repaired CSS</button><button class="tp-btn tp-outlined tp-primary" id="repCopy">Copy repaired CSS</button></div></div>':'')+
   '<details class="more"><summary>For your designer: health check and files</summary><div class="stack" style="gap:var(--space-3)">'+
   (r.covered<4?'<div class="row"><span class="tp-tag">'+ICON.info+'<span>Partial check</span></span><span>There is too little in this file for a full score.</span></div>':'<div class="row"><span class="tp-tag '+tag+'">'+(r.score>=80?ICON.ok:ICON.warn)+'<span>'+r.score+' out of 100</span></span><span>Your design system '+impEsc(r.band)+'.</span></div>')+
   (r.covered<r.total?'<div class="tp-caption">This file only covers '+r.covered+' of '+r.total+' areas, so the score is based on less.</div>':'')+(r.issues.length?'<ul class="notes">'+r.issues.slice(0,4).map(function(i){return'<li class="tp-alert tp-warning">'+ICON.warn+'<div><span class="tp-alert-title">'+impEsc(i.area)+'</span>'+impEsc(i.text)+'.</div></li>'}).join("")+'</ul>':'<div class="tp-caption">No major problems found.</div>')+
   '<div class="row"><button class="tp-btn tp-outlined tp-primary" id="impDl" hidden>Download full report</button><button class="tp-btn tp-outlined tp-primary" id="impCopy">Copy full report</button><button class="tp-btn tp-outlined tp-primary" id="impCssDl" hidden>Download compatibility CSS</button><button class="tp-btn tp-outlined tp-primary" id="impCssCopy"'+(r.aliasCss?'':' hidden')+'>Copy compatibility CSS</button></div>'+
   '<div class="tp-caption">The report shows how each of your colours, spacing values and components maps to the design system. The compatibility CSS lets your existing code use the repaired system without renaming anything. Everything is checked in your browser; nothing is uploaded.</div></div></details></div>';
  if($("impCands"))$("impCands").addEventListener("click",function(e){var bt=e.target.closest("button");if(!bt)return;state.hex=bt.dataset.hex;this.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===bt?"true":"false")});syncInputs();render()});
  $("repDl").hidden=!dlApi;
  $("repDl").addEventListener("click",async function(){try{await dlApi.save({filename:"repaired-design-system.css",data:fix.css})}catch(e){}});
  $("repCopy").addEventListener("click",function(){var b=this,t=fix.css;function ok(){b.textContent="Copied"}function fb(){var x=document.createElement("textarea");x.value=t;document.body.appendChild(x);x.select();try{document.execCommand("copy");ok()}catch(e){}x.remove()}try{navigator.clipboard.writeText(t).then(ok,fb)}catch(e){fb()}});
  $("impCssDl").hidden=!(dlApi&&r.aliasCss);
  $("impCssDl").addEventListener("click",async function(){try{await dlApi.save({filename:"tidepool-compat.css",data:r.aliasCss})}catch(e){}});
  $("impCssCopy").addEventListener("click",function(){var b=this,t=r.aliasCss;function ok(){b.textContent="Copied"}function fb(){var x=document.createElement("textarea");x.value=t;document.body.appendChild(x);x.select();try{document.execCommand("copy");ok()}catch(e){}x.remove()}try{navigator.clipboard.writeText(t).then(ok,fb)}catch(e){fb()}});
  $("impDl").hidden=!dlApi;
  $("impDl").addEventListener("click",async function(){try{await dlApi.save({filename:"design-system-report.md",data:lastReport})}catch(e){}});
  $("impCopy").addEventListener("click",function(){var b=this;function ok(){b.textContent="Copied"}try{navigator.clipboard.writeText(lastReport).then(ok,function(){fallback()})}catch(e){fallback()}
    function fallback(){var t=document.createElement("textarea");t.value=lastReport;document.body.appendChild(t);t.select();try{document.execCommand("copy");ok()}catch(e){}t.remove()}});
}
$("impFile").addEventListener("change",function(){var f=this.files&&this.files[0];if(!f)return;$("impName").textContent=f.name;
  var rd=new FileReader();rd.onload=function(){$("impText").value=String(rd.result).slice(0,2000000);impRun(String(rd.result),/\.json$/i.test(f.name))};rd.readAsText(f)});
$("impBtn").addEventListener("click",function(){var t=$("impText").value.trim();if(!t){$("impOut").innerHTML='<div class="tp-alert tp-warning">'+ICON.warn+'<div><span class="tp-alert-title">Nothing to check</span>Upload a file or paste your CSS first.</div></div>';return}impRun(t,t[0]==="{"&&/^\{[\s\S]*\}$/.test(t))});
