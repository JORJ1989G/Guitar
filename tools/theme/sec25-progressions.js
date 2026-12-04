/* Section 25: Progression library. Each step is one numbered improvement; the quick controls drive the app's own library. */
(()=>{
 function start(){
  const card=document.getElementById('prog9');if(!card||!card.querySelector('#prog9Body')||!card.querySelector('#x9plist')||!card.querySelector('[data-xi=px9Opt][data-k=q]')){return setTimeout(start,400)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},fav:[],recent:[],hist:[],len:0,sort:false,onlyfav:false,compact:false,bigtxt:false,undo:null};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.prog9')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.prog9',JSON.stringify(o))}catch(e){}later()};
  const pn=el('div','mrg-pp'),msg=el('p','mrg-msg'),G={},repeat=[];msg.setAttribute('role','status');
  let m,t,sq,cats,fv,rc,hs,hq,lastQ='',lastN=null,stepped=false;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...card.querySelectorAll(s)].find(n=>!pn.contains(n));
  const q=k=>pn.querySelector('[data-m="'+k+'"]');
  const fire=(n,v)=>{if(typeof v==='boolean'){if(n.checked!==v)n.click();return}n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const clickReal=s=>{const b=real(s);if(b)b.click();else say('That control is not available yet')};
  const items=()=>[...document.querySelectorAll('#x9plist .x9pi')];
  const curItem=()=>document.querySelector('#x9plist .x9pi.on');
  const iname=it=>it.querySelector('b').textContent,ichords=it=>{const s=it.querySelector('small').textContent;const i=s.indexOf(' · ');return i<0?s:s.slice(i+3)};
  const fkey=it=>{const b=it.querySelector('[data-x=px9Go]');return{k:b.dataset.c+'|'+b.dataset.i+'|'+iname(it),name:iname(it),chords:ichords(it)}};
  function setQ(v){const r=real('[data-xi=px9Opt][data-k=q]');if(r){fire(r,v);sq.value=v}}
  function setCat(v){const r=real('[data-xi=px9Opt][data-k=cat]');if(r)fire(r,v===''?r.options[0].value:v)}
  function randItem(){const l=items();if(!l.length)return clickReal('[data-x=px9Rand]');const it=l[Math.floor(Math.random()*l.length)];it.querySelector('[data-x=px9Go]').click();stepped=true}
  function stepItem(d){const l=items();if(!l.length)return say('Nothing in the list');const i=l.indexOf(curItem());const n=l[(i<0?(d>0?0:l.length-1):(i+d+l.length)%l.length)];n.querySelector('[data-x=px9Go]').click();stepped=true;later()}
  function openFav(f){setCat('');setQ(f.name);setTimeout(()=>{const it=items().find(x=>fkey(x).k===f.k)||items()[0];if(it){it.querySelector('[data-x=px9Go]').click();stepped=true}later()},250)}
  const listText=()=>items().map(it=>iname(it)+': '+ichords(it)).join('\n');
  function chips(g,k){const w=el('div','mrg-cat');w.dataset.g=k;G[g].append(w);repeat.push(()=>{const s=real('[data-xi=px9Opt][data-k='+k+']');if(!s)return;const key=[...s.options].map(x=>x.value+x.text).join('|');if(w.dataset.k!==key){w.dataset.k=key;w.replaceChildren(...[...s.options].map(x=>{const b=el('button','',x.text);b.type='button';b.dataset.v=x.value;b.onclick=ev=>{ev.stopPropagation();const r=real('[data-xi=px9Opt][data-k='+k+']');if(r)fire(r,x.value);later()};return b}))}})}
  function sw(g,k,tx){const w=el('label','mrg-wide'),i=el('input');i.type='checkbox';i.onchange=ev=>{ev.stopPropagation();const r=real('[data-xi=px9Opt][data-k='+k+']');if(r)fire(r,i.checked)};w.append(i,document.createTextNode(tx));G[g].append(w);repeat.push(()=>{const r=real('[data-xi=px9Opt][data-k='+k+']');if(r&&i.checked!==r.checked)i.checked=r.checked})}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function group(k,title,open,where){if(where==='a'){const body=el('div','mrg-body');pn.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);pn.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const b=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(b,'aria-pressed',String(!!o[key])));return b}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('prog9q',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,80)}
  const steps=[
()=>{group("find","Find a progression",true,"a")},
()=>{sq=el("input");sq.type="search";sq.placeholder="Search, e.g. Andalusian, blues, ii–V";sq.setAttribute("aria-label","Search progressions");sq.oninput=ev=>{ev.stopPropagation();setQ(sq.value)};G.find.append(sq);repeat.push(()=>{const r=real("[data-xi=px9Opt][data-k=q]");if(r&&document.activeElement!==sq&&sq.value!==r.value)sq.value=r.value})},
()=>{btn("find","✕ Clear","clr",()=>{setQ("");setCat("")})},
()=>{cats=el("div","mrg-cat");G.find.append(cats);repeat.push(()=>{const s=real("[data-xi=px9Opt][data-k=cat]");if(!s)return;const k=[...s.options].map(x=>x.value+x.text).join("|");if(cats.dataset.k!==k){cats.dataset.k=k;cats.replaceChildren(...[...s.options].map(x=>{const b=el("button","",x.text.replace(/ \(\d+\)/,""));b.type="button";b.title=x.text;b.dataset.v=x.value;b.onclick=ev=>{ev.stopPropagation();setCat(x.value);later()};return b}))}[...cats.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.v===s.value)))})},
()=>{["ii–V–I","blues","canon","12-bar","minor","sus","jazz"].forEach(t=>btn("find",t,"qs-"+t,()=>setQ(t)))},
()=>{line("find",()=>{const l=document.getElementById("x9plist");if(!l)return "";const n=l.querySelectorAll(".x9pi").length,m=l.querySelector(".mut:last-child");return n+" shown"+(m&&/first/.test(m.textContent)?" (the first 400 – refine the search to see others)":"")})},
()=>{btn("find","🎲 Random","rand",()=>randItem())},
()=>{line("find",()=>{const it=curItem();return it?"Open: "+iname(it)+" — "+ichords(it):"Tap a name in the list to open a progression"})},
()=>{btn("find","◀ Previous","prev",()=>stepItem(-1));btn("find","Next ▶","next",()=>stepItem(1))},
()=>{btn("find","▶ Hear it","hear",()=>{const it=curItem();if(!it)return say("Open a progression first");it.querySelector("[data-x=px9Play]").click()})},
()=>{btn("find","☆ Favourite","fav",()=>{const it=curItem();if(!it)return say("Open a progression first");const f=fkey(it),i=o.fav.findIndex(x=>x.k===f.k);if(i>=0)o.fav.splice(i,1);else o.fav.push(f);save();say(i>=0?"Removed from favourites":"Added to favourites")});repeat.push(()=>{const it=curItem(),b=q("fav");if(b)txt(b,it&&o.fav.some(x=>x.k===fkey(it).k)?"★ Favourite":"☆ Favourite")})},
()=>{fv=el("div","mrg-cat");G.find.append(fv);repeat.push(()=>{const k=o.fav.map(x=>x.k).join("|");if(fv.dataset.k===k)return;fv.dataset.k=k;fv.replaceChildren(...o.fav.map(f=>{const b=el("button","","★ "+f.name);b.type="button";b.title=f.chords;b.onclick=ev=>{ev.stopPropagation();openFav(f)};return b}))})},
()=>{rc=el("div","mrg-cat");G.find.append(rc);repeat.push(()=>{const it=curItem();if(it){const f=fkey(it);if(o.recent[0]&&o.recent[0].k===f.k)return;o.recent=[f,...o.recent.filter(x=>x.k!==f.k)].slice(0,8);save()}const k=o.recent.map(x=>x.k).join("|");if(rc.dataset.k===k)return;rc.dataset.k=k;rc.replaceChildren(...o.recent.map(f=>{const b=el("button","",f.name);b.type="button";b.title=f.chords;b.onclick=ev=>{ev.stopPropagation();openFav(f)};return b}))})},
()=>{group("opt","Play and export",true,"b")},
()=>{chips("opt","style")},
()=>{chips("opt","bars")},
()=>{chips("opt","reps")},
()=>{sw("opt","bass","Add a bass line")},
()=>{[["ASCII (.txt)","ASCII tab (.txt)"],["MIDI (.mid)","MIDI (.mid)"],["Guitar Pro (.gp5)","Guitar Pro (.gp5)"],["Power Tab (.ptb)","Power Tab (.ptb)"],["All four (.zip)","All four (.zip)"]].forEach(([m,t])=>btn("opt",t,"ex-"+m,()=>{const b=[...document.querySelectorAll("#prog9 [data-x=px9Ex]")].find(x=>x.textContent.trim()===m);b?b.click():say("Open a progression first")}))},
()=>{btn("opt","📋 Copy chords","cpc",()=>{const it=curItem();if(!it)return say("Open a progression first");copy(ichords(it))})},
()=>{btn("opt","Copy name and chords","cpn",()=>{const it=curItem();if(!it)return say("Open a progression first");copy(iname(it)+": "+ichords(it))})},
()=>{["ASCII","MIDI","Guitar Pro","Power Tab"].forEach(m=>btn("opt","All of this category: "+m,"cat-"+m,()=>{const b=[...document.querySelectorAll("#prog9 [data-x=px9ExCat]")].find(x=>x.textContent.trim()===m);b?b.click():say("Not available")}))},
()=>{btn("opt","Save the list as text","lst",()=>download(listText(),"progressions.txt","text/plain"))},
()=>{btn("opt","Copy the list","cpl",()=>copy(listText()))},
()=>{group("mine","My favourites",false,"b")},
()=>{btn("mine","Copy favourites","cpf",()=>copy(o.fav.map(f=>f.name+": "+f.chords).join("\n")||"No favourites yet"))},
()=>{btn("mine","Save to file","filef",()=>download(JSON.stringify(o.fav,null,1),"favourite-progressions.json","application/json"))},
()=>{const f=el("input","mrg-gone");f.type="file";f.accept=".json";G.mine.append(f);btn("mine","Load from file","loadf",()=>f.click());f.onchange=ev=>{ev.stopPropagation();const x=f.files[0];if(x)x.text().then(t=>{const d=JSON.parse(t);if(!Array.isArray(d))throw 0;d.forEach(z=>{if(z&&z.k&&!o.fav.some(y=>y.k===z.k))o.fav.push(z)});save();say("Favourites loaded")}).catch(()=>say("That file is not a favourites list"))}},
()=>{btn("mine","Remove all","rmall",()=>{if(!o.fav.length)return;if(!confirm("Remove all favourites?"))return;o.undo=o.fav;o.fav=[];save();say("Removed. Undo is available.")});btn("mine","↶ Undo","undo",()=>{if(o.undo){o.fav=o.undo;o.undo=null;save()}})},
()=>{line("mine",()=>o.fav.length+" favourites · "+o.recent.length+" recent")},
()=>{btn("mine","Clear recent","clrrec",()=>{o.recent=[];save()})},
()=>{group("help","Help",false,"b")},
()=>{G.help.append(el("p","","Tap a name to open a progression in the Progressions tool. Tap ▶ to hear it. Only the first 400 matches are listed, so use the search to narrow it down."))},
()=>{G.help.append(el("p","","Numbers like I, IV and V are chords counted from the key. Capital letters are major chords and small letters are minor. The chords under each name are shown in the key you chose under Controls."))},
()=>{G.help.append(el("p","","Strummed or block chords, one or more bars per chord, and a bass line are all your choice. Guitar Pro and Power Tab open in those programs; MIDI opens in any music software."))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey)return;const k=ev.key.toLowerCase();if(ev.key==="/"){ev.preventDefault();sq.focus()}if(k==="n")stepItem(1);if(k==="p")stepItem(-1);if(k==="r")q("rand").click();if(k==="h")q("hear").click()})},
()=>{const ks_=el("ul");[["/","Search"],["N and P","Next or previous progression"],["R","Random progression"],["H","Hear the open progression"]].forEach(([k,t])=>ks_.append(el("li","",k+": "+t)));G.help.append(ks_)},
()=>{btn("help","Reset panel settings","reset",()=>{o.fav=[];o.recent=[];save();say("Panel settings reset")})},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>{const it=curItem();txt(bd,it?" · "+iname(it):"")})},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{["style","bars","reps"].forEach(k=>{const s=real("[data-xi=px9Opt][data-k="+k+"]"),w=pn.querySelector("[data-g="+k+"]");if(s&&w)[...w.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.v===s.value)))})})},
()=>{repeat.push(()=>{if(!stepped)return;const it=curItem();if(it){it.scrollIntoView({block:"nearest"});stepped=false}})},
()=>{repeat.push(()=>{const keys=new Set(o.fav.map(x=>x.k));items().forEach(it=>{const s=keys.has(fkey(it).k);it.classList.toggle("mrg-isfav",s)})})},
()=>{btn("find","Open in Jam Band","jam",()=>{const it=curItem();if(!it)return say("Open a progression first");const j_=document.getElementById("jamband");if(j_){j_.open=true;j_.scrollIntoView({behavior:"smooth",block:"start"})}})},
()=>{const pl=document.getElementById("x9plist");pl&&pl.addEventListener("dblclick",ev=>{const b=ev.target.closest("[data-x=px9Go]");if(b){const p=b.parentElement.querySelector("[data-x=px9Play]");p&&p.click()}})},
()=>{repeat.push(()=>{const l=document.getElementById("x9plist");if(!l)return;const n=l.querySelectorAll(".x9pi").length;if(lastN!==null&&n!==lastN&&(sq.value||real("[data-xi=px9Opt][data-k=cat]")&&real("[data-xi=px9Opt][data-k=cat]").value))say(n+" progressions shown");lastN=n})},
()=>{tog("opt","Sort A–Z","sort","sort")},
()=>{tog("opt","Favourites only","onlyfav","onlyfav")},
()=>{tog("opt","Compact list","compact","compact")},
()=>{tog("opt","Larger list text","bigtxt","bigtxt")},
()=>{[[0,"Any length"],[2,"2 chords"],[3,"3 chords"],[4,"4 chords"],[8,"8 chords"],[12,"12 or more"]].forEach(([v,t])=>btn("find",t,"len"+v,()=>{o.len=v;save()}))},
()=>{line("find",()=>{const it=curItem();if(!it)return "";const n=ichords(it).split(" – ").length;return n+" chords"})},
()=>{line("opt",()=>{const it=curItem(),b=real("[data-xi=px9Opt][data-k=bars]"),r=real("[data-xi=px9Opt][data-k=reps]");if(!it||!b)return "";const n=ichords(it).split(" – ").length,bars=n*(parseFloat(b.value)||1)*(parseFloat(r&&r.value)||1);return "About "+bars+" bars in the export"})},
()=>{btn("find","🎲 Random and hear it","randhear",()=>{randItem();setTimeout(()=>{const it=curItem();it&&it.querySelector("[data-x=px9Play]").click()},250)})},
()=>{btn("find","⇧ Top of list","top",()=>{const l=document.getElementById("x9plist");if(l)l.scrollTop=0;card.scrollIntoView({block:"start"})})},
()=>{line("find",()=>{const l=document.querySelector("#x9plist")||{},m=card.querySelector("#prog9Body .mut");const t=[...card.querySelectorAll("#x9plist .mut")][0];return t?t.textContent:""})},
()=>{hs=el("div","mrg-cat mrg-hist");G.find.append(hs);repeat.push(()=>{const v=sq.value.trim();if(v.length>2&&v!==lastQ){clearTimeout(hq);hq=setTimeout(()=>{if(sq.value.trim()===v&&!o.hist.includes(v)){o.hist=[v,...o.hist].slice(0,6);save()}},1500)}lastQ=v;const k=o.hist.join("|");if(hs.dataset.k===k)return;hs.dataset.k=k;hs.replaceChildren(...o.hist.map(h=>{const b=el("button","","🔍 "+h);b.type="button";b.onclick=ev=>{ev.stopPropagation();setQ(h)};return b}))})},
()=>{repeat.push(()=>{const l=document.getElementById("x9plist");if(!l)return;l.classList.toggle("mrg-sorted",!!o.sort);l.classList.toggle("mrg-onlyfav",!!o.onlyfav);l.classList.toggle("mrg-compact",!!o.compact);l.classList.toggle("mrg-bigtxt",!!o.bigtxt);const its=items();const names=o.sort?its.map(i=>iname(i)).sort((a,b)=>a.localeCompare(b)):[];its.forEach(it=>{const n=ichords(it).split(" – ").length;const hide=o.len&&(o.len===12?n<12:n!==o.len);it.classList.toggle("mrg-lenhide",!!hide);it.style.order=o.sort?String(names.indexOf(iname(it))+1):""});const mu=l.querySelectorAll(".mut");mu.forEach(x=>x.style.order=o.sort?"99999":"")})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('prog9q step',i+1,e)}});
  pn.prepend(msg);card.querySelector('#prog9Body').before(pn);
  card.addEventListener('click',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},700);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
