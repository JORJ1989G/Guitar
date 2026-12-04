/* Section 31: Export Hub. Each step is one numbered improvement; the quick export strip drives the app's own Export Hub. */
(()=>{
 function start(){
  const card=document.getElementById('exporthub');if(!card||!card.querySelector('#xhBody')){return setTimeout(start,400)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  const FM=[['mid','MIDI'],['gp5','Guitar Pro 5'],['ptb','Power Tab'],['txt','ASCII tab'],['copy','Copy ASCII tab'],['zip','All four (.zip)'],['docx','Word'],['pdf','PDF'],['png','PNG'],['svg','SVG'],['video','Video'],['all','Every source (.zip)']];
  let o={open:{},sets:{},hist:[],pins:[],multi:{mid:true},ask:true,delay:1500,big:false,compact:false,hc:false};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.exporthub')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.exporthub',JSON.stringify(o))}catch(e){}later()};
  const pn=el('div','mrg-xh'),msg=el('p','mrg-msg'),G={},repeat=[];msg.setAttribute('role','status');
  let m,t,bigc,jbb,sgb,pnb,hl,bf,nm,ls,lastMsg='',prog='',stopFlag=false,busy=false;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...document.querySelectorAll(s)].find(n=>!pn.contains(n));
  const q=k=>pn.querySelector('[data-m="'+k+'"]');
  const fire=(n,v)=>{if(typeof v==='boolean'){if(n.checked!==v)n.click();return}n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const clickReal=s=>{const b=real(s);if(b)b.click();else say('That control is not available yet')};
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const srcEl=()=>real('[data-xi=xhSrc]');
  const curSrc=()=>{const s=srcEl();return s?s.value:''};
  const srcLabel=()=>{const s=srcEl();return s&&s.selectedIndex>=0?s.options[s.selectedIndex].text:''};
  const srcOpts=()=>{const s=srcEl();return s?[...s.options].map(x=>({v:x.value,t:x.text})):[]};
  function setSrc(v){const s=srcEl();if(s)fire(s,v)}
  function stepSrc(d){const s=srcEl();if(!s)return;const n=s.options.length;fire(s,s.options[(s.selectedIndex+d+n)%n].value)}
  function addHist(f){const d=new Date(),h=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');o.hist.unshift({n:Date.now()+Math.random(),d:d.toDateString(),t:h,l:srcLabel().replace(/\s*\(.*$/,''),f:(FM.find(x=>x[0]===f)||[0,f])[1]});o.hist=o.hist.slice(0,30);save()}
  function doFmt(f){const b=real('[data-x=xhEx][data-f="'+f+'"]');if(!b)return say('Open this card once to load the export buttons');b.click();addHist(f)}
  async function runFormats(L){if(busy)return say('An export run is already going');if(!L.length)return say('Tick at least one format');if(L.length>1&&o.ask&&!confirm('This sends '+L.length+' files, one after another. Your browser may ask to allow multiple downloads. Continue?'))return;busy=true;stopFlag=false;try{for(let i=0;i<L.length;i++){if(stopFlag)break;prog='Exporting '+(i+1)+' of '+L.length+': '+L[i];later();doFmt(L[i]);await sleep(o.delay||1500)}}finally{prog=stopFlag?'Stopped':'Done';busy=false;later();setTimeout(()=>{prog='';later()},6000)}}
  async function runBatch(f,L){if(busy)return say('An export run is already going');busy=true;stopFlag=false;const keep=curSrc();try{for(let i=0;i<L.length;i++){if(stopFlag)break;prog='Source '+(i+1)+' of '+L.length+': '+L[i].t.replace(/\s*\(.*$/,'');later();setSrc(L[i].v);await sleep(600);doFmt(f);await sleep((o.delay||1500)+300)}}finally{setSrc(keep);prog=stopFlag?'Stopped':'Done';busy=false;later();setTimeout(()=>{prog='';later()},6000)}}
  function setMulti(L){o.multi={};L.forEach(f=>o.multi[f]=true);pn.querySelectorAll('.mrg-wide input[type=checkbox]').forEach((i,k)=>{if(FM[k]&&i.closest('[class]')){i.checked=!!o.multi[FM[k][0]]}});save()}
  function goto(id){const d=document.getElementById(id);if(!d)return say('That section is not on the page');d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}
  const snap=()=>({src:curSrc(),loops:(real('[data-xi=xhLoops]')||{}).value||'',multi:Object.assign({},o.multi)});
  function useSnap(s){if(s.src)setSrc(s.src);const l=real('[data-xi=xhLoops]');if(l&&s.loops)fire(l,s.loops);setMulti(Object.keys(s.multi||{}).filter(k=>s.multi[k]))}
  function mirror(g,selector,label){const w=el('label','mrg-wide'),s=el('select');s.setAttribute('aria-label',label);w.append(document.createTextNode(label+' '),s);G[g].append(w);s.onchange=ev=>{ev.stopPropagation();const r=real(selector);if(r)fire(r,s.value)};repeat.push(()=>{const r=real(selector);if(!r)return;const k=[...r.options].map(x=>x.value+x.text).join('|');if(s.dataset.k!==k){s.dataset.k=k;s.replaceChildren(...[...r.options].map(x=>new Option(x.text,x.value)))}if(s.value!==r.value)s.value=r.value})}
  function chipsSel(g,selector){const w=el('div','mrg-cat');G[g].append(w);repeat.push(()=>{const s=real(selector);if(!s){if(w.dataset.k){w.dataset.k='';w.replaceChildren()}return}const key=[...s.options].map(x=>x.value+x.text).join('|');if(w.dataset.k!==key){w.dataset.k=key;w.replaceChildren(...[...s.options].map(x=>{const b=el('button','',x.text);b.type='button';b.dataset.v=x.value;b.onclick=ev=>{ev.stopPropagation();const r=real(selector);if(r)fire(r,x.value);later()};return b}))}[...w.children].forEach(b=>set(b,'aria-pressed',String(b.dataset.v===s.value)))})}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function group(k,title,open,where){if(where==='a'){const body=el('div','mrg-body');pn.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);pn.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const b=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(b,'aria-pressed',String(!!o[key])));return b}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('exporthub',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
()=>{group("go","Quick export",true,"a")},
()=>{bigc=el("div","mrg-bigchord");G.go.append(bigc);repeat.push(()=>txt(bigc,srcLabel()||"–"))},
()=>{line("go",()=>/switched off/.test(srcLabel())?"This Jam Band instrument is switched off, so there may be nothing to export. Switch it on in the Jam Band first.":"")},
()=>{mirror("go","[data-xi=xhSrc]","Export")},
()=>{btn("go","◀ Previous source","sprev",()=>stepSrc(-1));btn("go","Next source ▶","snext",()=>stepSrc(1))},
()=>{[["board","Fretboard"],["piano","Piano"],["bass","Bass neck"],["drums","Drums"],["tab","Tab section"],["mel","Melodic patterns"]].forEach(([v,t])=>btn("go",t,"s-"+v,()=>setSrc(v)))},
()=>{jbb=el("div","mrg-cat");G.go.append(jbb);repeat.push(()=>{const L=srcOpts().filter(x=>x.v.startsWith("jb:"));const k=L.map(x=>x.v+x.t).join("|");if(jbb.dataset.k!==k){jbb.dataset.k=k;jbb.replaceChildren(...L.map(x=>{const b=el("button","",x.t.replace("  (switched off)"," ✕"));b.type="button";b.dataset.v=x.v;b.onclick=ev=>{ev.stopPropagation();setSrc(x.v);later()};return b}))}[...jbb.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.v===curSrc())))})},
()=>{sgb=el("div","mrg-cat");G.go.append(sgb);repeat.push(()=>{const L=srcOpts().filter(x=>x.v.startsWith("song:"));const k=L.map(x=>x.v+x.t).join("|");if(sgb.dataset.k!==k){sgb.dataset.k=k;sgb.replaceChildren(...L.map(x=>{const b=el("button","","🎵 "+x.t);b.type="button";b.dataset.v=x.v;b.onclick=ev=>{ev.stopPropagation();setSrc(x.v);later()};return b}))}[...sgb.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.v===curSrc())))})},
()=>{btn("go","☆ Pin this source","pin",()=>{const v=curSrc();if(!v)return;const i=o.pins.indexOf(v);if(i<0)o.pins.push(v);else o.pins.splice(i,1);save()});repeat.push(()=>{const p=q("pin"),on=o.pins.includes(curSrc());txt(p,on?"★ Unpin this source":"☆ Pin this source");set(p,"aria-pressed",String(on))})},
()=>{pnb=el("div","mrg-cat");G.go.append(pnb);repeat.push(()=>{const k=o.pins.join("|")+"|"+srcOpts().length;if(pnb.dataset.k===k)return;pnb.dataset.k=k;pnb.replaceChildren(...o.pins.map(v=>{const x=srcOpts().find(z=>z.v===v);if(!x)return null;const b=el("button","","★ "+x.t.replace(/\s*\(.*$/,""));b.type="button";b.onclick=ev=>{ev.stopPropagation();setSrc(v);later()};return b}).filter(Boolean))})},
()=>{chipsSel("go","[data-xi=xhLoops]")},
()=>{group("mus","Music files",true,"b")},
()=>{[["mid","MIDI"],["gp5","Guitar Pro 5"],["ptb","Power Tab"],["txt","ASCII tab"]].forEach(([f,t])=>btn("mus",t,"f-"+f,()=>doFmt(f)))},
()=>{btn("mus","📋 Copy ASCII tab","f-copy",()=>doFmt("copy"));btn("mus","All four (.zip)","f-zip",()=>doFmt("zip"))},
()=>{group("doc","Documents, video and everything",true,"b")},
()=>{[["docx","Word"],["pdf","PDF"],["png","PNG"],["svg","SVG"]].forEach(([f,t])=>btn("doc",t,"f-"+f,()=>doFmt(f)))},
()=>{btn("doc","🎬 Make a video…","f-video",()=>doFmt("video"))},
()=>{btn("doc","📦 Export every source (.zip)","f-all",()=>doFmt("all"));G.doc.append(el("p","mrg-hint","The zip holds MIDI, Guitar Pro, Power Tab and ASCII tab for every source that has notes."))},
()=>{line("go",()=>lastMsg?"Last message: "+lastMsg:"")},
()=>{group("multi","Export several formats",false,"b")},
()=>{FM.forEach(([f,t])=>{const w=el("label","mrg-wide"),i=el("input");i.type="checkbox";i.checked=!!o.multi[f];i.onchange=ev=>{ev.stopPropagation();o.multi[f]=i.checked;save()};w.append(i,document.createTextNode(t));G.multi.append(w)})},
()=>{btn("multi","Tick the music files","tm",()=>setMulti(["mid","gp5","ptb","txt"]));btn("multi","Tick the documents","td",()=>setMulti(["docx","pdf","png","svg"]));btn("multi","Clear ticks","tc",()=>setMulti([]))},
()=>{btn("multi","⬇ Export the ticked formats","tgo",()=>runFormats(FM.map(x=>x[0]).filter(f=>o.multi[f])))},
()=>{line("multi",()=>prog);btn("multi","■ Stop","tstop",()=>{stopFlag=true;say("Stopping after this file")})},
()=>{group("bat","One format for every source",false,"b")},
()=>{bf=el("select");bf.setAttribute("aria-label","Format for every source");FM.filter(x=>!["video","all"].includes(x[0])).forEach(([f,t])=>bf.append(new Option(t,f)));G.bat.append(bf)},
()=>{btn("bat","⬇ Export every source in this format","bgo",()=>{const L=srcOpts().filter(x=>!/switched off/.test(x.t));if(!L.length)return say("No sources yet");if(!confirm("This starts up to "+L.length+" downloads, one per source. Your browser may ask to allow multiple downloads. Continue?"))return;runBatch(bf.value,L)})},
()=>{btn("bat","■ Stop the batch","bstop",()=>{stopFlag=true;say("Stopping after this file")});line("bat",()=>prog)},
()=>{group("hist","Requests from this panel",false,"b")},
()=>{hl=el("ul","mrg-hist");G.hist.append(hl);repeat.push(()=>{const k=o.hist.map(h=>h.n).join("|");if(hl.dataset.k===k)return;hl.dataset.k=k;hl.replaceChildren(...(o.hist.length?o.hist.map(h=>el("li","",h.t+" · "+h.l+" · "+h.f)):[el("li","","Nothing yet")]))})},
()=>{line("hist",()=>{const d=new Date().toDateString();const n=o.hist.filter(h=>h.d===d).length;return n+" request"+(n===1?"":"s")+" today"})},
()=>{btn("hist","Clear the list","clrh",()=>{if(confirm("Clear the list?")){o.hist=[];save()}});btn("hist","Copy the list","cph",()=>copy(o.hist.map(h=>h.t+" · "+h.l+" · "+h.f).join("\n")))},
()=>{group("mine","My export sets",false,"b")},
()=>{nm=el("input");nm.type="text";nm.placeholder="Name, e.g. Band pack";nm.setAttribute("aria-label","Set name");nm.onkeydown=ev=>ev.stopPropagation();G.mine.append(nm);btn("mine","Save as…","savenm",()=>{const n=nm.value.trim();if(!n)return say("Type a name first");o.sets[n]=snap();save();run();ls.value=n;nm.value="";say("Saved “"+n+"”")})},
()=>{ls=el("select");ls.setAttribute("aria-label","Saved sets");G.mine.append(ls);btn("mine","Use","loadnm",()=>{const s=o.sets[ls.value];if(!s)return say("Pick a saved set");useSnap(s);say("Using “"+ls.value+"”")});btn("mine","Delete","delnm",()=>{if(ls.value&&confirm("Delete “"+ls.value+"”?")){delete o.sets[ls.value];save()}});btn("mine","Save to file","file",()=>download(JSON.stringify(snap(),null,1),"export-set.json","application/json"));const f=el("input","mrg-gone");f.type="file";f.accept=".json";G.mine.append(f);btn("mine","Load from file","loadf",()=>f.click());f.onchange=ev=>{ev.stopPropagation();const x=f.files[0];if(x)x.text().then(t=>{const d=JSON.parse(t);if(!d||!d.multi)throw 0;useSnap(d);say("Set loaded")}).catch(()=>say("That file is not an export set"))};repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(ls.dataset.k!==k){ls.dataset.k=k;ls.replaceChildren(...Object.keys(o.sets).map(n=>new Option(n,n)))}})},
()=>{btn("go","Go to the Jam Band","gjb",()=>goto("jamband"));btn("go","Go to the fretboard","gfb",()=>goto("sec_boardCard"));btn("go","Go to the Song player","gsg",()=>goto("songs8"))},
()=>{btn("go","⚙ Export Hub lab 2","lab",()=>clickReal("[data-l29t=open]"))},
()=>{group("view","Look",false,"b")},
()=>{tog("view","Large buttons","big","big");tog("view","Compact","compact","compact");tog("view","High contrast","hc","hc");btn("view","Reset the look","rlook",()=>{o.big=false;o.compact=false;o.hc=false;save()})},
()=>{group("help","Help",false,"b");G.help.append(el("p","","MIDI plays in any music program. Guitar Pro 5 and Power Tab open in those tab editors. ASCII tab is plain text you can paste anywhere."));G.help.append(el("p","","Word, PDF, PNG and SVG are for printing and sharing. Video opens a window with GIF, MP4 and WebM choices."));G.help.append(el("p","","Pick a source first, then press a format. Your browser saves each file in its Downloads folder."))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey||ev.altKey)return;const k=ev.key.toLowerCase(),M={m:"mid",g:"gp5",p:"ptb",t:"txt",c:"copy",z:"zip"};if(M[k])doFmt(M[k]);else if(ev.key==="[")stepSrc(-1);else if(ev.key==="]")stepSrc(1)});const ul=el("ul");[["M, G, P, T","MIDI, Guitar Pro, Power Tab, ASCII tab"],["C","Copy ASCII tab"],["Z","All four in a zip"],["[ and ]","Previous or next source"]].forEach(([k,t])=>ul.append(el("li","",k+": "+t)));G.help.append(ul)},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>{const l=srcLabel().replace(/\s*\(.*$/,"");txt(bd,l?" · "+l:"")})},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{["big","compact","hc"].forEach(k=>card.classList.toggle("mrg-"+k,!!o[k]))})},
()=>{const tt=document.getElementById("x_toast");if(tt)new MutationObserver(()=>{const v=tt.textContent.trim();if(v&&v!==lastMsg){lastMsg=v;later()}}).observe(tt,{childList:true,characterData:true,subtree:true})},
()=>{repeat.push(()=>{["board","piano","bass","drums","tab","mel"].forEach(v=>{const b=q("s-"+v);if(b)set(b,"aria-pressed",String(curSrc()===v))})})},
()=>{G.mus.append(el("p","mrg-hint","MIDI is the notes only. Guitar Pro and Power Tab keep the tab too. ASCII tab is plain text."))},
()=>{G.doc.append(el("p","mrg-hint","Word and PDF are for printing. PNG and SVG are pictures of the tab."))},
()=>{btn("go","↓ More options below","more",()=>{const b=card.querySelector("#xhBody");if(b)b.scrollIntoView({behavior:"smooth",block:"start"})})},
()=>{line("go",()=>{const L=srcOpts();if(!L.length)return "";const off=L.filter(x=>/switched off/.test(x.t)).length;return L.length+" sources"+(off?" · "+off+" switched off":"")})},
()=>{sj=el("input");sj.type="text";sj.setAttribute("list","mrg-xh-src");sj.placeholder="Type a source, e.g. Bass";sj.setAttribute("aria-label","Jump to a source");const dl=el("datalist");dl.id="mrg-xh-src";G.go.append(sj,dl);sj.onkeydown=ev=>ev.stopPropagation();sj.onchange=ev=>{ev.stopPropagation();const x=srcOpts().find(z=>z.t.toLowerCase()===sj.value.trim().toLowerCase())||srcOpts().find(z=>z.t.toLowerCase().includes(sj.value.trim().toLowerCase()));if(x){setSrc(x.v);sj.value=""}else say("No source matches that")};repeat.push(()=>{const k=srcOpts().map(x=>x.t).join("|");if(dl.dataset.k!==k){dl.dataset.k=k;dl.replaceChildren(...srcOpts().map(x=>{const op=el("option");op.value=x.t;return op}))}})},
()=>{btn("go","🎲 Random source","srand",()=>{const L=srcOpts().filter(x=>!/switched off/.test(x.t));if(L.length)setSrc(L[Math.floor(Math.random()*L.length)].v)})},
()=>{btn("go","↻ Repeat the last format","again",()=>{const h=o.hist[0];if(!h)return say("Nothing to repeat yet");const f=(FM.find(x=>x[1]===h.f)||[])[0];if(f)doFmt(f)})},
()=>{line("hist",()=>{const h=o.hist[0];return h?"Last request: "+h.t+" · "+h.l+" · "+h.f:""})},
()=>{[["Handout (PDF + Word)",["pdf","docx"]],["Tab pack (ASCII + Guitar Pro + Power Tab)",["txt","gp5","ptb"]],["Backing track (MIDI)",["mid"]]].forEach(([t,L])=>btn("multi",t,"pk-"+L[0],()=>{setMulti(L);runFormats(L)}))},
()=>{line("multi",()=>{const n=FM.filter(x=>o.multi[x[0]]).length;return n+" format"+(n===1?"":"s")+" ticked"})},
()=>{[[1000,"Short pause"],[1500,"Normal pause"],[3000,"Long pause"]].forEach(([v,t])=>btn("multi",t,"d"+v,()=>{o.delay=v;save()}));repeat.push(()=>[1000,1500,3000].forEach(v=>{const b=q("d"+v);if(b)set(b,"aria-pressed",String((o.delay||1500)===v))}))},
()=>{tog("multi","Ask before several files","ask","ask")},
()=>{btn("go","■ Stop","gstop",()=>{stopFlag=true;say("Stopping after this file")})},
()=>{btn("help","Reset panel settings","reset",()=>{if(confirm("Forget saved sets, pins and the request list?")){o.sets={};o.pins=[];o.hist=[];save();say("Panel settings reset")}})},
()=>{repeat.push(()=>{pn.querySelectorAll("[data-m^=f-],[data-m=tgo],[data-m=bgo]").forEach(b=>{b.disabled=busy})})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('exporthub step',i+1,e)}});
  pn.prepend(msg);card.querySelector('#xhBody').before(pn);
  card.addEventListener('click',()=>later(),true);card.addEventListener('change',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},500);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
