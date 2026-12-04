/* Section 32: Library. Each step is one numbered improvement; the quick strip drives the app's own Library dialog. */
(()=>{
 const mb=()=>document.getElementById('mbox');
 const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 let o={open:{},q:'',cyc:0,big:false,compact:false,hc:false};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.library')||'{}'))}catch(e){}
 const save=()=>{try{localStorage.setItem('mrg.library',JSON.stringify(o))}catch(e){}if(cur)cur.later()};
 let cur=null,keyFn=null,lastMsg='';
 const tt=document.getElementById('x_toast');if(tt)new MutationObserver(()=>{const v=tt.textContent.trim();if(v)lastMsg=v}).observe(tt,{childList:true,characterData:true,subtree:true});
 const store=()=>{try{return JSON.parse(localStorage.getItem('fretlab.lib')||'{}')||{}}catch(e){return {}}};
 function build(){
  const b=mb();
  const pn=el('div','mrg-lb'),msg=el('p','mrg-msg'),G={},repeat=[],lines=[],regs=[];msg.setAttribute('role','status');
  let m,t,lastTab='',tb,fi,nm,fb,pr,sp,cs,cb,cp,dp,dc,clr,mlb,sb,keys=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...b.querySelectorAll(s)].find(n=>!pn.contains(n));
  const fire=(n,v)=>{if(typeof v==='boolean'){if(n.checked!==v)n.click();return}n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const clickReal=s=>{const x=real(s);if(x)x.click();else say('That control is not on this tab')};
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const curTab=()=>{const p=real('.x101tabs .pill.on');return p?p.dataset.t:''};
  function stepTab(d){const L=[...b.querySelectorAll('[data-x=libTab]')].filter(n=>!pn.contains(n));if(!L.length)return;const i=L.findIndex(n=>n.dataset.t===curTab());L[(i+d+L.length)%L.length].click()}
  const rows=()=>[...b.querySelectorAll('table.x101t tbody tr')].filter(r=>!pn.contains(r)&&r.querySelector('[data-x=libUse]'));
  const names=()=>rows().map(r=>r.querySelector('b').textContent);
  const useBtns=()=>rows().filter(r=>r.style.display!=='none').map(r=>r.querySelector('[data-x=libUse]'));
  function useRow(i){const L=useBtns();if(!L.length)return say('Nothing saved in this tab yet');L[i==='r'?Math.floor(Math.random()*L.length):i<0?L.length+i:Math.min(i,L.length-1)].click()}
  function applyFilter(){const q=(o.q||'').trim().toLowerCase();rows().forEach(r=>{const v=!q||r.textContent.toLowerCase().includes(q);const d=v?'':'none';if(r.style.display!==d)r.style.display=d})}
  const nameEl=()=>real('#x101scN,#x101chN,#x101prN,#x101stN,#x101drN');
  function setToks(g,L){let guard=0;const sel=()=>[...b.querySelectorAll('[data-x=libTok][data-g="'+g+'"]')].filter(n=>!pn.contains(n));sel().filter(n=>n.getAttribute('aria-pressed')==='true'&&!n.disabled).forEach(n=>{});while(guard++<40){const on=sel().find(n=>n.getAttribute('aria-pressed')==='true'&&!n.disabled&&!L.includes(n.dataset.t));if(!on)break;on.click()}L.forEach(tk=>{const x=sel().find(n=>n.dataset.t===tk);if(x&&x.getAttribute('aria-pressed')!=='true'&&!x.disabled)x.click()})}
  function setDrums(v){clickReal('[data-x=libDrClear]');const P={'-':0,x:1,X:2,g:3};['k','s','h','o','r','y','c','x','t','u','b','w'].forEach(k=>{const pat=v[k];if(!pat)return;[...pat].forEach((ch,i)=>{if(ch==='-')return;const btn=real('[data-x=libDrStep][data-v="'+k+'"][data-i="'+i+'"]');if(btn&&!/: hit$/.test(btn.getAttribute('aria-label')))btn.click()})});say('Groove filled in')}
  async function delAll(){const n=rows().length;if(!n)return say('Nothing to delete in this tab');if(!confirm('Delete all '+n+' items in this tab?'))return;for(let i=0;i<n+2;i++){const d=real('table.x101t [data-x=libDel]');if(!d)break;d.click();d.click();await sleep(120)}say('Deleted')}
  function chipsSelCtl(g,selector){const w=el('div','mrg-cat');G[g].append(w);repeat.push(()=>{const s=real(selector);if(!s){if(w.dataset.k){w.dataset.k='';w.replaceChildren()}return}const key=[...s.options].map(x=>x.value+x.text).join('|');if(w.dataset.k!==key){w.dataset.k=key;w.replaceChildren(...[...s.options].map(x=>{const bt=el('button','',x.text);bt.type='button';bt.dataset.v=x.value||x.text;bt.onclick=ev=>{ev.stopPropagation();const r=real(selector);if(r)fire(r,x.value||x.text);later()};return bt}))}[...w.children].forEach(bt=>set(bt,'aria-pressed',String(bt.dataset.v===(s.value||s.options[s.selectedIndex].text))))});return w}
  function only(tabs,items,g){const w=el('div','mrg-cat');G.new.append(w);items.forEach(([t,L])=>{const x=el('button','',t);x.type='button';x.dataset.tk=L.join(',');x.onclick=ev=>{ev.stopPropagation();setToks(g,L);later()};w.append(x)});regs.push([w,tabs])}
  const reg=(n,tabs)=>{regs.push([n,tabs]);return n};
  const hint=(tab,text)=>{const p=el('p','mrg-hint',text);G.new.append(p);regs.push([p,[tab]])};
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  function group(k,title,open,where){if(where==='a'){const body=el('div','mrg-body');pn.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);pn.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const x=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(x,'aria-pressed',String(!!o[key])));return x}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('library',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
()=>{group("tabs","Quick controls",true,"a")},
()=>{tb=el("div","mrg-cat");G.tabs.append(tb);repeat.push(()=>{const L=[...mb().querySelectorAll("[data-x=libTab]")].filter(n=>!pn.contains(n));const k=L.map(n=>n.dataset.t+n.textContent).join("|");if(tb.dataset.k!==k){tb.dataset.k=k;tb.replaceChildren(...L.map(n=>{const b=el("button","",n.textContent);b.type="button";b.dataset.t=n.dataset.t;b.onclick=ev=>{ev.stopPropagation();clickReal("[data-x=libTab][data-t="+n.dataset.t+"]")};return b}))}[...tb.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.t===curTab())))})},
()=>{btn("tabs","◀ Previous tab","tprev",()=>stepTab(-1));btn("tabs","Next tab ▶","tnext",()=>stepTab(1))},
()=>{line("tabs",()=>{const L=store();return [["scales","Scales"],["chords","Chords"],["progs","Progressions"],["strums","Strums"],["drums","Grooves"]].map(([k,t])=>t+" "+((L[k]||[]).length)).join(" · ")})},
()=>{line("tabs",()=>{const r=rows();if(!r.length)return "Nothing saved in this tab yet";const v=r.filter(x=>x.style.display!=="none").length;return v===r.length?r.length+" saved here":"Showing "+v+" of "+r.length})},
()=>{fi=el("input");fi.type="search";fi.placeholder="Find in this tab";fi.setAttribute("aria-label","Find in this tab");fi.value=o.q||"";fi.oninput=ev=>{ev.stopPropagation();o.q=fi.value;save();applyFilter()};fi.onkeydown=ev=>ev.stopPropagation();G.tabs.append(fi);repeat.push(applyFilter)},
()=>{btn("tabs","Clear filter","cf",()=>{o.q="";fi.value="";save();applyFilter()})},
()=>{btn("tabs","Use the first","u1",()=>useRow(0));btn("tabs","Use the last","u2",()=>useRow(-1));btn("tabs","🎲 Use a random one","u3",()=>useRow("r"))},
()=>{btn("tabs","Use the next saved","unext",()=>{const n=useBtns().length;if(!n)return say("Nothing saved in this tab yet");o.cyc=((o.cyc||0)+1)%n;save();useRow(o.cyc)})},
()=>{btn("tabs","↓ My saved items","jump",()=>{const h=[...mb().querySelectorAll("h3")].find(x=>/^My /.test(x.textContent));if(h)h.scrollIntoView({behavior:"smooth",block:"start"});else say("Nothing saved here yet")})},
()=>{group("new","New item",true,"b")},
()=>{nm=el("input");nm.type="text";nm.placeholder="Name for the new item";nm.setAttribute("aria-label","Name");nm.onkeydown=ev=>ev.stopPropagation();nm.oninput=ev=>{ev.stopPropagation();const r=nameEl();if(r)fire(r,nm.value)};G.new.append(nm);repeat.push(()=>{const r=nameEl();if(r&&document.activeElement!==nm&&nm.value!==r.value)nm.value=r.value;nm.disabled=!r})},
()=>{btn("new","▶ Hear it","hear",()=>clickReal("[data-x=libHear]"));btn("new","Save it","save2",()=>clickReal("[data-x=libAdd]"))},
()=>{fb=el("div","mrg-cat");G.new.append(fb);repeat.push(()=>{const L=[...mb().querySelectorAll("[data-x=libFromCur]")].filter(n=>!pn.contains(n));const k=L.map(n=>n.dataset.k+n.textContent).join("|");if(fb.dataset.k===k)return;fb.dataset.k=k;fb.replaceChildren(...L.map(n=>{const b=el("button","",n.textContent);b.type="button";b.onclick=ev=>{ev.stopPropagation();clickReal("[data-x=libFromCur][data-k="+n.dataset.k+"]");later()};return b}))})},
()=>{only(["scales"],[["Major",["1","2","3","4","5","6","7"]],["Natural minor",["1","2","b3","4","5","b6","b7"]],["Major pentatonic",["1","2","3","5","6"]],["Minor pentatonic",["1","b3","4","5","b7"]],["Blues",["1","b3","4","b5","5","b7"]],["Dorian",["1","2","b3","4","5","6","b7"]]],"sc")},
()=>{only(["chords"],[["Major",["1","3","5"]],["Minor",["1","b3","5"]],["Sus 2",["1","2","5"]],["Sus 4",["1","4","5"]],["Major 7",["1","3","5","7"]],["Dominant 7",["1","3","5","b7"]],["Minor 7",["1","b3","5","b7"]]],"ch")},
()=>{clr=btn("new","Clear the notes","clrn",()=>setToks(curTab()==="scales"?"sc":"ch",[]));reg(clr,["scales","chords"])},
()=>{pr=el("div","mrg-cat");G.new.append(pr);[["I V vi IV","Pop"],["I vi IV V","50s"],["ii V I","Jazz ii-V-I"],["I IV V","Three chords"],["vi IV I V","Axis"],["i bVII bVI V7","Minor rock"],["I IV I V","Blues-ish"],["I bVII IV I","Mixolydian"]].forEach(([v,t])=>{const b=el("button","",t+": "+v);b.type="button";b.onclick=ev=>{ev.stopPropagation();const r=real("#x101prR");if(r){fire(r,v);r.focus()}};pr.append(b)});reg(pr,["progs"])},
()=>{sp=el("div","mrg-cat");G.new.append(sp);[["D-DU-UDU","Folk"],["D-D-DUDU","Campfire"],["DDUUDU","Six step"],["D-U-D-U-","Down-up"],["D---D---","Slow"],["DxDxDxDx","Chuck"]].forEach(([v,t])=>{const b=el("button","",t+": "+v);b.type="button";b.onclick=ev=>{ev.stopPropagation();const r=real("#x101stP");if(r)fire(r,v)};sp.append(b)});reg(sp,["strums"])},
()=>{cs=chipsSelCtl("new","#x101stR");reg(cs,["strums"])},
()=>{cb=chipsSelCtl("new","[data-xi=libDrB]");reg(cb,["drums"])},
()=>{cp=chipsSelCtl("new","[data-xi=libDrP]");reg(cp,["drums"])},
()=>{dp=el("div","mrg-cat");G.new.append(dp);[["Rock",{k:"x-------x-------",s:"----x-------x---",h:"x-x-x-x-x-x-x-x-"}],["Four on the floor",{k:"x---x---x---x---",s:"----x-------x---",h:"--x---x---x---x-"}],["Half time",{k:"x---------x-----",s:"--------x-------",h:"x-x-x-x-x-x-x-x-"}],["Funk 16ths",{k:"x--x--x---x--x--",s:"----x--x-x--x---",h:"xxxxxxxxxxxxxxxx"}],["Backbeat only",{s:"----x-------x---"}]].forEach(([t,v])=>{const b=el("button","",t);b.type="button";b.onclick=ev=>{ev.stopPropagation();setDrums(v)};dp.append(b)});reg(dp,["drums"])},
()=>{dc=el("div","mrg-cat");G.new.append(dc);[["Clear the steps","[data-x=libDrClear]"],["▶ Try it with the metronome","[data-x=libDrTry]"]].forEach(([t,s])=>{const b=el("button","",t);b.type="button";b.onclick=ev=>{ev.stopPropagation();clickReal(s)};dc.append(b)});reg(dc,["drums"])},
()=>{group("man","Manage",false,"b")},
()=>{btn("man","🗑 Delete everything in this tab","delall",()=>delAll())},
()=>{btn("man","Export library…","exp",()=>clickReal("[data-x=libExport]"))},
()=>{btn("man","Import…","imp",()=>{const f=real("[data-xi=libImport]");f?f.click():say("Import is not available")})},
()=>{btn("man","📚 Library lab 2","lab",()=>clickReal("[data-l26a=open]"))},
()=>{btn("man","Copy the names","cpn",()=>copy(names().join("\n")||"Nothing saved here"))},
()=>{btn("man","Save the names as text","txtn",()=>download(names().join("\n")||"Nothing saved here","library-"+curTab()+".txt","text/plain"))},
()=>{line("man",()=>{const r=rows();return r.length?r.length+" items in this tab":""})},
()=>{group("view","Look",false,"b")},
()=>{tog("view","Large buttons","big","big");tog("view","Compact","compact","compact");tog("view","High contrast","hc","hc");btn("view","Reset the look","rlook",()=>{o.big=false;o.compact=false;o.hc=false;save()})},
()=>{group("help","Help",false,"b");G.help.append(el("p","","The Library keeps scales, chords, progressions, strums and drum grooves that you make. They are saved in this browser and appear in the menus."));G.help.append(el("p","","Pick a tab, type a name, choose the notes or steps, then press Save it. Use puts the saved item to work and closes this window."))},
()=>{keys=ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey||ev.altKey)return;if(ev.key==="[")stepTab(-1);else if(ev.key==="]")stepTab(1);else if(ev.key==="/"){ev.preventDefault();fi.focus()}};const ul=el("ul");[["[ and ]","Previous or next tab"],["/","Find in this tab"]].forEach(([k,t])=>ul.append(el("li","",k+": "+t)));G.help.append(ul)},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{["big","compact","hc"].forEach(k=>mb().classList.toggle("mrg-"+k,!!o[k]))})},
()=>{line("tabs",()=>lastMsg?"Last message: "+lastMsg:"")},
()=>{repeat.push(()=>{const t=curTab();regs.forEach(([n,tabs])=>{const v=tabs.includes(t);if(n.hidden===v)n.hidden=!v})})},
()=>{btn("help","Reset panel settings","reset",()=>{if(confirm("Forget the filter and look settings?")){o.q="";fi.value="";o.big=false;o.compact=false;o.hc=false;save();say("Panel settings reset")}})},
()=>{repeat.push(()=>{const g=curTab()==="scales"?"sc":"ch";const cur=[...mb().querySelectorAll("[data-x=libTok][data-g=\""+g+"\"]")].filter(n=>!pn.contains(n)&&n.getAttribute("aria-pressed")==="true").map(n=>n.dataset.t).join(",");pn.querySelectorAll("[data-tk]").forEach(x=>set(x,"aria-pressed",String(x.dataset.tk===cur)))})},
()=>{hint("scales","Choose the notes with the buttons, name the scale, then press Save it. It appears in the Scales menu.")},
()=>{hint("chords","Choose the notes, name the chord and give it a short symbol such as add2. It appears in the Chords menu.")},
()=>{hint("progs","Type Roman numerals such as I vi IV V. Saved progressions appear under My progressions.")},
()=>{hint("strums","D is down, U is up, x is a muted chuck and a dash is a rest. One letter for each step.")},
()=>{hint("drums","Tap a step to cycle: hit, accent, ghost, off. Use Try it to hear the groove with the metronome.")},
()=>{hint("mel","Melodic patterns are saved in the Melodic patterns section. They are listed here.");mlb=btn("new","Open the Melodic patterns section","omel",()=>{clickReal("[data-act=closeModal]");const d=document.getElementById("melody");if(d){d.open=true;d.scrollIntoView({behavior:"smooth",block:"start"})}});reg(mlb,["mel"])},
()=>{sb=btn("new","Open the strum editor","ostr",()=>{clickReal("[data-act=closeModal]");const d=document.getElementById("sec_strum");if(d){d.open=true;d.scrollIntoView({behavior:"smooth",block:"start"})}});reg(sb,["strums"])},
()=>{btn("tabs","✕ Close the Library","close",()=>clickReal("[data-act=closeModal]"))},
()=>{line("new",()=>{if(!/scales|chords/.test(curTab()))return "";const p=[...mb().querySelectorAll("p.mut")].find(n=>!pn.contains(n)&&/^[A-G][♯♭#b]?: /.test(n.textContent));return p?p.textContent:""})},
()=>{line("new",()=>{if(!/scales|chords/.test(curTab()))return "";const g=curTab()==="scales"?"sc":"ch";const n=[...mb().querySelectorAll("[data-x=libTok][data-g=\""+g+"\"]")].filter(x=>!pn.contains(x)&&x.getAttribute("aria-pressed")==="true").length;return n+" note"+(n===1?"":"s")+" chosen"+(n<2?" – choose at least two to save":"")})},
()=>{line("new",()=>{const r=nameEl();return r&&!r.value.trim()?"No name typed: the app will call it “My …” and a number.":""})},
()=>{line("new",()=>{const r=nameEl();const v=r?r.value.trim().toLowerCase():"";return v&&names().some(x=>x.toLowerCase()===v)?"You already have an item with that name.":""})},
()=>{repeat.push(()=>{const st=store();[...tb.children].forEach(x=>{const k=x.dataset.t,base=x.dataset.base||(x.dataset.base=x.textContent);const n=(st[k]||[]).length;const v=k==="mel"?base:base+" ("+n+")";if(x.textContent!==v)x.textContent=v})})},
()=>{repeat.push(()=>{const t=curTab();if(lastTab&&t&&t!==lastTab)say("Tab: "+t);if(t)lastTab=t})},
()=>{btn("man","↑ Back to the top","top",()=>{const h=mb().querySelector("h2");(h||mb()).scrollIntoView({behavior:"smooth",block:"start"})})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('library step',i+1,e)}});
  pn.prepend(msg);const h=b.querySelector('h2');if(h)h.after(pn);else b.prepend(pn);
  keyFn=keys;cur={pn,run,later};run()
 }
 function check(){const b=mb();if(!b||!b.querySelector('.x101tabs')||b.querySelector(':scope>.mrg-lb'))return;try{build()}catch(e){console.warn('library build',e)}}
 function start(){const b=mb();if(!b)return setTimeout(start,400);new MutationObserver(check).observe(b,{childList:true});check();
  document.addEventListener('keydown',ev=>{const md=document.getElementById('modal');if(md&&!md.hidden&&cur&&cur.pn.isConnected&&keyFn&&!ev.defaultPrevented)keyFn(ev)});
  setInterval(()=>{const md=document.getElementById('modal');if(md&&!md.hidden&&cur&&cur.pn.isConnected)cur.run()},500)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
