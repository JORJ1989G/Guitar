/* Section 33: Neck Diagram Explorer – Export Studio. Each step is one numbered improvement; the quick strip drives the page inside the card's frame. */
(()=>{
 const card=()=>document.getElementById('pg_nde2');
 const fr=()=>{const c=card();return c?c.querySelector('iframe.pgfr'):null};
 const fd=()=>{try{const f=fr();const d=f&&f.contentDocument;return d&&d.body?d:null}catch(e){return null}};
 const fw=()=>{try{const f=fr();return fd()?f.contentWindow:null}catch(e){return null}};
 const fq=s=>{const d=fd();return d?d.querySelector(s):null};
 const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 let o={open:{},q:'',h:750,z:1,big:false,compact:false,hc:false,sets:{},hist:[]};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.exportstudio')||'{}'))}catch(e){}
 const save=()=>{try{localStorage.setItem('mrg.exportstudio',JSON.stringify(o))}catch(e){}if(cur)cur.later()};
 let cur=null,keyFn=null,lastMsg='';
 const tt=document.getElementById('x_toast');if(tt)new MutationObserver(()=>{const v=tt.textContent.trim();if(v)lastMsg=v}).observe(tt,{childList:true,characterData:true,subtree:true});
 const studioOpen=()=>{const x=fq('#beta-close');return !!(x&&x.offsetParent)};
 const ftabs=()=>{const d=fd();return d?[...d.querySelectorAll('[id^=fretboard-tab-]')]:[]};
 const stabs=()=>{const d=fd();return d?[...d.querySelectorAll('[id^=beta-tab-]')].filter(n=>!/-about$/.test(n.id)):[]};
 const boardTab=()=>{const x=ftabs().find(n=>n.getAttribute('aria-selected')==='true'||n.classList.contains('active'));return x?x.id.replace('fretboard-tab-',''):''};
 function build(){
  const c=card(),body=c.querySelector('.pgbody');
  const pn=el('div','mrg-es'),msg=el('p','mrg-msg'),G={},repeat=[],lines=[];msg.setAttribute('role','status');
  let m,t,tbw,sw,wl,fi,ssl,sn,keys=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const hist=l=>{if(!l)return;o.hist.unshift(l);o.hist=o.hist.slice(0,8);try{localStorage.setItem('mrg.exportstudio',JSON.stringify(o))}catch(e){}};
  const clickCard=s=>{const x=c.querySelector(s);x?x.click():say('That button is not here')};
  const fclick=s=>{const x=fq(s);if(x)x.click();else say(fd()?'That control is not on the page':'The page is not loaded yet')};
  const fbtn=re=>{const d=fd();const x=d&&[...d.querySelectorAll('button')].find(n=>re.test(n.textContent)||re.test(n.title||''));if(x)x.click();else say('That control is not on the page')};
  const ffire=(n,v)=>{const w=fw();if(!w)return;if(typeof v==='boolean'){if(n.checked!==v)n.click();return}n.value=v;n.dispatchEvent(new w.Event('input',{bubbles:true}));n.dispatchEvent(new w.Event('change',{bubbles:true}))};
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  function stepTab(d){const L=ftabs();if(!L.length)return say('The page is not loaded yet');const i=Math.max(0,L.findIndex(n=>n.id==='fretboard-tab-'+boardTab()));L[(i+d+L.length)%L.length].click()}
  function findIt(back){const w=fw();if(!w)return say('The page is not loaded yet');const q=fi.value.trim();if(!q)return say('Type what to find');if(!w.find(q,false,back,true))say('Not found: '+q)}
  function applyFrame(){const f=fr();if(!f)return;const h=o.h?o.h+'px':Math.max(360,innerHeight-140)+'px';if(f.style.height!==h)f.style.height=h;const d=fd();if(d){const z=String(o.z||1);if(d.body.style.zoom!==z)d.body.style.zoom=z}}
  const nudge=(s,k)=>{const n=fq(s);if(!n)return say('That control is not on the page');const v=+n.value+k*(+n.step||1);ffire(n,String(Math.min(+n.max||999,Math.max(+n.min||0,v))))};
  const SN=['#key-select','#pattern-type','#pattern-select','#display-mode','#instrument-select','#start-fret','#end-fret','#tuning-preset'];
  const snap=()=>{const r={};SN.forEach(s=>{const n=fq(s);if(n)r[s]=n.value});return r};
  async function applySnap(r){if(!r)return say('Choose a saved view first');for(const s of SN){const n=fq(s);if(n&&r[s]!=null&&n.value!==r[s]){ffire(n,r[s]);await sleep(200)}}say('View applied')}
  const snapText=()=>Object.entries(snap()).map(([k,v])=>k.slice(1)+": "+v).join('\n')||'Page not loaded';
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  function group(k,title,open,where){if(where==='a'){const b=el('div','mrg-body');pn.append(b);G[k]=b;return}const d=el('details'),b=el('div','mrg-body');d.open=open;d.append(el('summary','',title),b);pn.append(d);G[k]=b}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn,need){const x=el('button','',label);x.type='button';x.dataset.m=k;if(need)x.dataset.need='1';x.onclick=ev=>{ev.stopPropagation();hist(label.replace(/^[^\w]+/,'').trim());fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const x=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(x,'aria-pressed',String(!!o[key])));return x}
  function togF(g,label,s){const x=btn(g,label,'t'+s,()=>{const n=fq(s);n?ffire(n,!n.checked):say('That control is not on the page')},1);repeat.push(()=>{const n=fq(s);set(x,'aria-pressed',String(!!(n&&n.checked)))});return x}
  function chipsF(g,s,label){const w=el('div','mrg-cat');w.setAttribute('role','group');w.setAttribute('aria-label',label);G[g].append(w);repeat.push(()=>{const n=fq(s);if(!n){if(w.dataset.k){w.dataset.k='';w.replaceChildren()}return}const k=[...n.options].map(x=>x.value+x.text).join('|');if(w.dataset.k!==k){w.dataset.k=k;w.replaceChildren(...[...n.options].filter(x=>x.value!=='').map(x=>{const b=el('button','',x.text);b.type='button';b.dataset.v=x.value;b.onclick=ev=>{ev.stopPropagation();const r=fq(s);if(r)ffire(r,x.value);later()};return b}))}[...w.children].forEach(b=>set(b,'aria-pressed',String(b.dataset.v===n.value)))});return w}
  function selF(g,s,label){const w=el('label','mrg-lab');w.append(el('span','',label+': '));const sl=el('select');sl.setAttribute('aria-label',label);w.append(sl);G[g].append(w);sl.onchange=ev=>{ev.stopPropagation();const n=fq(s);if(n)ffire(n,sl.value);hist(label+' '+sl.selectedOptions[0].text);later()};repeat.push(()=>{const n=fq(s);w.hidden=!n;if(!n)return;const k=[...n.options].map(x=>x.value+x.text).join('|');if(sl.dataset.k!==k){sl.dataset.k=k;sl.replaceChildren(...[...n.options].map(x=>{const y=el('option','',x.text);y.value=x.value;return y}))}if(document.activeElement!==sl&&sl.value!==n.value)sl.value=n.value});return w}
  function stepF(g,s,label){const w=el('div','mrg-cat');const a=el('button','','−'),b=el('button','','+'),v=el('span','mrg-wide');a.type=b.type='button';a.setAttribute('aria-label',label+' down');b.setAttribute('aria-label',label+' up');a.dataset.need=b.dataset.need='1';a.onclick=ev=>{ev.stopPropagation();nudge(s,-1);later()};b.onclick=ev=>{ev.stopPropagation();nudge(s,1);later()};w.append(el('span','mrg-wide',label+': '),a,v,b);G[g].append(w);repeat.push(()=>{const n=fq(s);txt(v,n?n.value:'–')});return w}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('exportstudio',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
()=>{group("main","Quick controls",true,"a")},
()=>{btn("main","↻ Reload","rl",()=>clickCard("[data-x=pgReload]"));btn("main","⛶ Full screen","fs",()=>clickCard("[data-x=pgFull]"));btn("main","⚙ Page lab 2","lab",()=>{const x=[...card().querySelectorAll(".pgbar button")].find(n=>/Page lab/.test(n.textContent));x?x.click():say("Page lab is not available")})},
()=>{btn("main","📤 Open Export Studio","open",()=>fclick("#fretboard-beta-open"),1)},
()=>{btn("main","Close the Export Studio","close",()=>fclick("#beta-close"),1)},
()=>{btn("main","▶ Create export","create",()=>fclick("#export-play-button"),1)},
()=>{line("main",()=>{const d=fd();if(!d)return "The page is not loaded yet – open this card and wait a moment";return "Page loaded"+(studioOpen()?" · Export Studio is open":" · Export Studio is closed")+" · board tab: "+(boardTab()||"?")})},
()=>{repeat.push(()=>{const s=card().querySelector("summary");if(!s)return;let b=s.querySelector(".mrg-badge");if(!b){b=el("span","mrg-badge");s.append(b)}txt(b,fd()?(studioOpen()?" · studio open":" · studio closed"):"")})},
()=>{[["Short",500],["Medium",750],["Tall",1000],["Fit window",0]].forEach(([t,h])=>btn("main","Height: "+t,"h"+h,()=>{o.h=h;save();applyFrame()}))},
()=>{repeat.push(applyFrame)},
()=>{btn("main","⇈ Page top","top",()=>{const w=fw();w&&w.scrollTo({top:0,behavior:"smooth"})},1);btn("main","⇊ Page bottom","bot",()=>{const w=fw(),d=fd();w&&d&&w.scrollTo({top:d.documentElement.scrollHeight,behavior:"smooth"})},1)},
()=>{fi=el("input");fi.type="search";fi.placeholder="Find in this page";fi.setAttribute("aria-label","Find in this page");fi.value=o.q||"";fi.oninput=ev=>{ev.stopPropagation();o.q=fi.value;save()};fi.onkeydown=ev=>{ev.stopPropagation();if(ev.key==="Enter"){ev.preventDefault();findIt(ev.shiftKey)}};G.main.append(fi)},
()=>{btn("main","Find next","fn",()=>findIt(false),1);btn("main","Find previous","fp",()=>findIt(true),1)},
()=>{btn("main","A−","zo",()=>{o.z=Math.max(.5,+((o.z||1)-.1).toFixed(2));save();applyFrame()},1);btn("main","A+","zi",()=>{o.z=Math.min(2,+((o.z||1)+.1).toFixed(2));save();applyFrame()},1);btn("main","Zoom 100%","zr",()=>{o.z=1;save();applyFrame()},1)},
()=>{line("main",()=>"Zoom "+Math.round((o.z||1)*100)+"% · height "+(o.h?o.h+" px":"fits the window"))},
()=>{btn("main","🖨 Print the page","print",()=>{const w=fw();w?w.print():say("Page not loaded")},1)},
()=>{group("tabs","Fretboard tabs",true,"b")},
()=>{tbw=el("div","mrg-cat");G.tabs.append(tbw);repeat.push(()=>{const L=ftabs();const k=L.map(n=>n.id+n.textContent).join("|");if(tbw.dataset.k!==k){tbw.dataset.k=k;tbw.replaceChildren(...L.map(n=>{const b=el("button","",n.textContent.trim());b.type="button";b.dataset.id=n.id;b.onclick=ev=>{ev.stopPropagation();const x=fq("#"+n.id);x&&x.click();later()};return b}))}[...tbw.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.id==="fretboard-tab-"+boardTab())))})},
()=>{btn("tabs","◀ Previous tab","tp",()=>stepTab(-1),1);btn("tabs","Next tab ▶","tn",()=>stepTab(1),1)},
()=>{group("studio","Export Studio",true,"b")},
()=>{sw=el("div","mrg-cat");G.studio.append(sw);repeat.push(()=>{const L=stabs();const k=L.map(n=>n.id+n.textContent).join("|");if(sw.dataset.k!==k){sw.dataset.k=k;sw.replaceChildren(...L.map(n=>{const b=el("button","",n.textContent.trim());b.type="button";b.dataset.id=n.id;b.onclick=ev=>{ev.stopPropagation();const x=fq("#"+n.id);x&&x.click();later()};return b}))}[...sw.children].forEach(b=>{const x=fq("#"+b.dataset.id);set(b,"aria-pressed",String(!!x&&(x.getAttribute("aria-selected")==="true"||x.classList.contains("active")||x.classList.contains("on"))))})})},
()=>{btn("studio","Check shown patterns","ca",()=>fclick("#beta-check-all"),1);btn("studio","Uncheck all","ua",()=>fclick("#beta-clear-all"),1)},
()=>{btn("studio","Current key","kc",()=>fclick("#beta-keys-current"),1);btn("studio","All keys","ka",()=>fclick("#beta-keys-all"),1);btn("studio","No keys","kn",()=>fclick("#beta-keys-clear"),1)},
()=>{btn("studio","Clear search filters","cf",()=>fclick("#beta-filter-reset"),1)},
()=>{btn("studio","▶ Export","exp",()=>fclick("#beta-export"),1)},
()=>{chipsF("studio","#beta-paper","Paper")},
()=>{chipsF("studio","#beta-orientation","Orientation")},
()=>{chipsF("studio","#beta-columns","Columns")},
()=>{selF("studio","#beta-per-page","Per page")},
()=>{selF("studio","#beta-export-format","Format")},
()=>{chipsF("studio","#beta-border-style","Border")},
()=>{chipsF("studio","#beta-page-numbers","Page numbers")},
()=>{group("zips","Save everything",false,"b")},
()=>{[["Scales ZIP","#save-scales-zip"],["Chords ZIP","#save-chords-zip"],["Intervals ZIP","#save-intervals-zip"],["All combined ZIP","#save-all-combined-zip"],["Gamuts ZIP","#save-gamuts-zip"]].forEach(([t,s])=>btn("zips",t,"z"+s,()=>fclick(s),1))},
()=>{[["Scales via circle","#save-scales-circle-zip"],["Chords via circle","#save-chords-circle-zip"],["Intervals via circle","#save-intervals-circle-zip"]].forEach(([t,s])=>btn("zips",t,"z"+s,()=>fclick(s),1))},
()=>{[["JPG scales","#save-scales-all-strings-zip"],["JPG chords","#save-chords-all-strings-zip"],["JPG intervals","#save-intervals-all-strings-zip"]].forEach(([t,s])=>btn("zips",t,"z"+s,()=>fclick(s),1))},
()=>{wl=el("select");wl.setAttribute("aria-label","Word exports");G.zips.append(wl);repeat.push(()=>{const L=[...(fd()?fd().querySelectorAll("button[id^=save-][id*=word],button#export-info-pages-word"):[])];const k=L.map(n=>n.id).join("|");if(wl.dataset.k!==k){wl.dataset.k=k;wl.replaceChildren(...L.map(n=>{const x=el("option","",n.textContent.trim());x.value=n.id;return x}))}});btn("zips","Save that Word file","wsave",()=>{const x=fq("#"+wl.value);x?x.click():say("Choose a Word export first")},1)},
()=>{btn("zips","Export the current diagram","cur",()=>fclick("#export-current-diagram-bottom"),1)},
()=>{group("pat","Board and pattern",false,"b")},
()=>{btn("pat","▶ Play pattern","play",()=>fclick("#header-play-pattern"),1);btn("pat","■ Stop","stop",()=>fclick("#header-stop-pattern"),1)},
()=>{btn("pat","🎲 Random pattern","rnd",()=>fclick("#random-custom-pattern-btn"),1)},
()=>{btn("pat","Tune down","td",()=>fbtn(/Tune down/),1);btn("pat","Tune up","tu",()=>fbtn(/Tune up/),1);btn("pat","Reverse strings","fl",()=>fclick("#flip-string-order"),1)},
()=>{selF("pat","#key-select","Key")},
()=>{selF("pat","#pattern-type","Type")},
()=>{selF("pat","#pattern-select","Pattern")},
()=>{chipsF("pat","#display-mode","Notes")},
()=>{selF("pat","#instrument-select","Instrument")},
()=>{chipsF("pat","#tuning-preset","Tuning")},
()=>{stepF("pat","#start-fret","Start fret")},
()=>{stepF("pat","#end-fret","End fret")},
()=>{togF("pat","Show fret numbers","#show-fret-numbers")},
()=>{togF("pat","Capo","#capo-enable");stepF("pat","#capo-fret","Capo fret")},
()=>{btn("pat","Notes smaller","ns",()=>nudge("#note-size",-1),1);btn("pat","Notes bigger","nb",()=>nudge("#note-size",1),1)},
()=>{btn("pat","⟳ Reset settings","rs",()=>{if(confirm("Reset the Export Studio page settings?"))fclick("#reset-settings")},1)},
()=>{btn("pat","Run app checks","chk",()=>fclick("#run-diagnostics"),1)},
()=>{btn("pat","▶ Play exercise","pe",()=>fclick("#play-melodic-pattern"),1);btn("pat","■ Stop exercise","se",()=>fclick("#stop-melodic-pattern"),1)},
()=>{btn("pat","+ Slideshow","sa",()=>fclick("#sidebar-add-slideshow-btn"),1);btn("pat","Start slideshow","ss",()=>fclick("#play-slideshow"),1)},
()=>{group("sets","Saved views",false,"b");ssl=el("select");ssl.setAttribute("aria-label","Saved views");G.sets.append(ssl);repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(ssl.dataset.k!==k){ssl.dataset.k=k;ssl.replaceChildren(...Object.keys(o.sets).map(n=>{const x=el("option","",n);x.value=n;return x}));if(!k){const x=el("option","","No saved views yet");x.value="";ssl.append(x)}}})},
()=>{sn=el("input");sn.type="text";sn.placeholder="Name for this view";sn.setAttribute("aria-label","Name for this view");sn.onkeydown=ev=>ev.stopPropagation();G.sets.append(sn);btn("sets","Save view","sv",()=>{const n=sn.value.trim()||"View "+(Object.keys(o.sets).length+1);o.sets[n]=snap();save();sn.value="";say("Saved “"+n+"”");later()},1)},
()=>{btn("sets","Apply view","av",()=>applySnap(o.sets[ssl.value]),1);btn("sets","Delete view","dv",()=>{const n=ssl.value;if(n&&confirm("Delete “"+n+"”?")){delete o.sets[n];save()}})},
()=>{btn("sets","Copy set-up as text","cp",()=>copy(snapText()),1)},
()=>{btn("sets","Save set-up as text","dl",()=>download(snapText(),"export-studio-setup.txt","text/plain"),1)},
()=>{line("sets",()=>o.hist.length?"Recent: "+o.hist.slice(0,6).join(" · "):"")},
()=>{group("look","Look",false,"b");tog("look","Large buttons","big","big");tog("look","Compact","compact","compact");tog("look","High contrast","hc","hc");btn("look","Reset the look","rlook",()=>{o.big=o.compact=o.hc=false;save()})},
()=>{repeat.push(()=>{["big","compact","hc"].forEach(k=>pn.classList.toggle("mrg-"+k,!!o[k]))})},
()=>{group("help","Help",false,"b");G.help.append(el("p","","This page is the older Neck Diagram Explorer with its Export Studio. The strip above works on the page inside the frame."));G.help.append(el("p","","Buttons marked on the page itself still work. If the page was reloaded, wait a moment for the strip to find it again."))},
()=>{keys=ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey||ev.altKey)return;if(ev.key==="[")stepTab(-1);else if(ev.key==="]")stepTab(1);else if(ev.key==="/"){ev.preventDefault();fi.focus()}else if(ev.key==="e")fclick(studioOpen()?"#beta-close":"#fretboard-beta-open")};const ul=el("ul");[["[ and ]","Previous or next fretboard tab"],["/","Find in the page"],["e","Open or close the Export Studio"]].forEach(([k,t])=>ul.append(el("li","",k+": "+t)));G.help.append(ul)},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{const ok=!!fd();pn.querySelectorAll("button[data-need]").forEach(b=>{if(b.disabled===ok)b.disabled=!ok})})},
()=>{line("main",()=>lastMsg?"Last: "+lastMsg:"")},
()=>{btn("help","Reset strip settings","reset",()=>{if(confirm("Forget the zoom, height, find and look settings?")){o.h=750;o.z=1;o.q="";fi.value="";o.big=o.compact=o.hc=false;save();applyFrame();say("Strip settings reset")}})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('exportstudio step',i+1,e)}});
  pn.prepend(msg);body.before(pn);
  keyFn=keys;cur={pn,run,later};run()
 }
 function check(){const c=card();if(!c||!c.querySelector('.pgbody')||c.querySelector('.mrg-es'))return;try{build()}catch(e){console.warn('exportstudio build',e)}}
 function start(){setInterval(()=>{check();const c=card();if(c&&c.open&&cur&&cur.pn.isConnected)cur.run()},600);
  document.addEventListener('keydown',ev=>{const c=card();if(c&&c.open&&cur&&cur.pn.isConnected&&keyFn&&!ev.defaultPrevented&&fd())keyFn(ev)})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
