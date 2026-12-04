/* Section 27: Song Strip. Each step is one numbered improvement; the quick controls drive the app's own Song Strip and Song player. */
(()=>{
 function start(){
  const card=document.getElementById('songstrip');if(!card||!card.querySelector('#ssBody')||!document.querySelector('[data-xi=songTempo8]')){return setTimeout(start,400)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},sets:{},speak:false,size:'M',cols:'auto',chordsonly:false,nonums:false,pin:false,follow:false,hc:false};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.songstrip')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.songstrip',JSON.stringify(o))}catch(e){}later()};
  const pn=el('div','mrg-ssp'),msg=el('p','mrg-msg'),G={},repeat=[];msg.setAttribute('role','status');
  let m,t,pb,bigc,sl,ts,pg,jm,nm,ls,lastSpoken='',lastOn=null,lastPlay=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...document.querySelectorAll(s)].find(n=>!pn.contains(n));
  const q=k=>pn.querySelector('[data-m="'+k+'"]');
  const fire=(n,v)=>{if(typeof v==='boolean'){if(n.checked!==v)n.click();return}n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const clickReal=s=>{const b=real(s);if(b)b.click();else say('That control is not available yet')};
  const speedEl=()=>real('[data-xi=songTempo8]');
  const speed=()=>{const r=speedEl();return r?+r.value||100:100};
  function setSpeed(v){const r=speedEl();if(r)fire(r,String(Math.max(+r.min||25,Math.min(+r.max||200,Math.round(v)))))}
  function stepSong(d){const s=real('[data-xi=ssPick]');if(!s)return;const n=s.options.length;fire(s,s.options[(s.selectedIndex+d+n)%n].value)}
  function pageTo(p){const info=[...document.querySelectorAll('#ssBody .x10bar .mut')].find(n=>/page \d+ of \d+/.test(n.textContent));const m=info&&/page (\d+) of (\d+)/.exec(info.textContent);if(!m)return;const cur=+m[1]-1,last=+m[2]-1;p=Math.max(0,Math.min(last,p));for(let k=0;k<Math.abs(p-cur);k++){const b=document.querySelector('#ssBody [data-x=ssPage][data-d="'+(p>cur?1:-1)+'"]');if(!b||b.disabled)break;b.click()}}
  const snap=()=>({look:{size:o.size,cols:o.cols,chordsonly:o.chordsonly,nonums:o.nonums,pin:o.pin,follow:o.follow,hc:o.hc},speed:speed()});
  function chordsText(withStrums){const g=real('#ssGrid');if(!g)return '';const cs=[...g.querySelectorAll('.jsc')].map(c=>{const n=c.querySelector('.jsn').firstChild.textContent.trim();if(!withStrums)return n;return n+': '+[...c.querySelectorAll('.jsb')].map(b=>[...b.querySelectorAll('.jss i')].map(i=>i.textContent).join('')).join(' | ')});return withStrums?cs.join('\n'):cs.join(' | ')}
  function chips(g,k){const w=el('div','mrg-cat');w.dataset.g=k;G[g].append(w);repeat.push(()=>{const s=real('[data-xi=ssSel][data-k='+k+']');if(!s){if(w.dataset.k){w.dataset.k='';w.replaceChildren()}return}const key=[...s.options].map(x=>x.value+x.text).join('|');if(w.dataset.k!==key){w.dataset.k=key;w.replaceChildren(...[...s.options].map(x=>{const b=el('button','',x.text);b.type='button';b.dataset.v=x.value;b.onclick=ev=>{ev.stopPropagation();const r=real('[data-xi=ssSel][data-k='+k+']');if(r)fire(r,x.value);later()};return b}))}[...w.children].forEach(b=>set(b,'aria-pressed',String(b.dataset.v===s.value)))})}
  function sw(k,tx){const w=el('label','mrg-wide'),i=el('input');i.type='checkbox';i.onchange=ev=>{ev.stopPropagation();const r=real('[data-xi=songMute8][data-k='+k+']');if(r&&r.checked!==i.checked)r.click()};w.append(i,document.createTextNode(tx));G.play.append(w);repeat.push(()=>{const r=real('[data-xi=songMute8][data-k='+k+']');if(r&&i.checked!==r.checked)i.checked=r.checked})}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function group(k,title,open,where){if(where==='a'){const body=el('div','mrg-body');pn.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);pn.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key,inv){const b=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(b,'aria-pressed',String(!!o[key])));return b}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('songstrip',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
()=>{group("play","Quick controls",true,"a")},
()=>{pb=btn("play","▶ Play","play",()=>clickReal("[data-x=ssPlay]"));repeat.push(()=>{const b=real("#ssPlay"),on=b&&/Pause|⏸/.test(b.textContent);txt(pb,on?"⏸ Pause":"▶ Play");set(pb,"aria-pressed",String(!!on))})},
()=>{btn("play","⏹ Stop","stop",()=>clickReal("[data-x=ssStop]"))},
()=>{bigc=el("div","mrg-bigchord");G.play.append(bigc);repeat.push(()=>{const b=real("#ssBig");txt(bigc,b?b.textContent:"–")})},
()=>{line("play",()=>{const n=real("#ssNow");return n?n.textContent:""})},
()=>{line("play",()=>{const n=real("#ssNext");return n?n.textContent:""})},
()=>{line("play",()=>{const p=real("#ssBody p.mut");return p?p.textContent.split(". Chords")[0]:""})},
()=>{sl=el("select");sl.setAttribute("aria-label","Song");sl.onchange=ev=>{ev.stopPropagation();const r=real("[data-xi=ssPick]");if(r)fire(r,sl.value)};G.play.append(sl);repeat.push(()=>{const r=real("[data-xi=ssPick]");if(!r)return;const k=[...r.options].map(x=>x.value+x.text).join("|");if(sl.dataset.k!==k){sl.dataset.k=k;sl.replaceChildren(...[...r.options].map(x=>new Option(x.text,x.value)))}if(sl.value!==r.value)sl.value=r.value})},
()=>{btn("play","◀ Previous song","sprev",()=>stepSong(-1));btn("play","Next song ▶","snext",()=>stepSong(1))},
()=>{btn("play","📂 Add a song…","addf",()=>{const f=real("[data-xi=ssFile]");f?f.click():say("Not available yet")})},
()=>{btn("play","🗑 Remove this song","rmsong",()=>{if(confirm("Remove this song from the Song Strip?"))clickReal("[data-x=ssRemove]")})},
()=>{ts=el("input");ts.type="range";ts.min=25;ts.max=200;ts.setAttribute("aria-label","Speed percent");ts.oninput=ev=>{ev.stopPropagation();const r=speedEl();if(r)fire(r,ts.value)};ts.onchange=ev=>ev.stopPropagation();G.play.append(ts);repeat.push(()=>{const r=speedEl();if(r&&document.activeElement!==ts&&ts.value!==r.value)ts.value=r.value})},
()=>{line("play",()=>{const r=speedEl();return r?"Speed: "+r.value+"% of the written tempo":""})},
()=>{[50,70,85,100].forEach(v=>btn("play",v+"%","sp"+v,()=>setSpeed(v)))},
()=>{btn("play","Slower −5","slow",()=>setSpeed(speed()-5));btn("play","Faster +5","fast",()=>setSpeed(speed()+5))},
()=>{sw("countIn","Count-in")},
()=>{sw("click","Click track")},
()=>{sw("loop","Loop")},
()=>{chips("play","who")},
()=>{chips("play","win")},
()=>{chips("play","res")},
()=>{group("pages","Pages",true,"b")},
()=>{line("pages",()=>{const m=real("#ssBody .x10bar .mut");const x=[...document.querySelectorAll("#ssBody .x10bar .mut")].find(n=>/^Bars /.test(n.textContent));return x?x.textContent:""})},
()=>{btn("pages","◀ Previous bars","pp",()=>clickReal("[data-x=ssPage][data-d=\"-1\"]"));btn("pages","Next bars ▶","pn",()=>clickReal("[data-x=ssPage][data-d=\"1\"]"))},
()=>{btn("pages","⏮ First page","pf",()=>pageTo(0));btn("pages","Last page ⏭","pl",()=>pageTo(1e9))},
()=>{pg=el("input");pg.type="number";pg.min=1;pg.placeholder="Page";pg.setAttribute("aria-label","Go to page");pg.onkeydown=ev=>{if(ev.key==="Enter"){ev.preventDefault();pageTo(+pg.value-1)}};pg.oninput=ev=>ev.stopPropagation();G.pages.append(pg);btn("pages","Go to page","gop",()=>pageTo(+pg.value-1))},
()=>{chips("pages","per")},
()=>{chips("pages","scope")},
()=>{group("view","Display",true,"b")},
()=>{[["S","Small"],["M","Medium"],["L","Large"],["XL","Extra large"]].forEach(([k,t])=>btn("view",t,"z-"+k,()=>{o.size=k;save()}))},
()=>{["auto",2,3,4,6].forEach(v=>btn("view",v==="auto"?"Auto columns":v+" columns","c-"+v,()=>{o.cols=String(v);save()}))},
()=>{tog("view","Chords only","chordsonly","chordsonly")},
()=>{tog("view","Hide beat numbers","nonums","nonums")},
()=>{tog("view","Pin the big chord","pin","pin")},
()=>{tog("view","Follow the playing chord","follow","follow")},
()=>{tog("view","High contrast","hc","hc")},
()=>{btn("view","⛶ Full screen","fs",()=>{if(document.fullscreenElement)document.exitFullscreen();else if(card.requestFullscreen)card.requestFullscreen().catch(()=>say("Full screen was blocked by the browser"));else say("Full screen is not available here")})},
()=>{btn("view","Reset the look","rlook",()=>{o.size="M";o.cols="auto";o.chordsonly=false;o.nonums=false;o.pin=false;o.follow=false;o.hc=false;save()})},
()=>{group("exp","Export and share",false,"b")},
()=>{[["video","▶ Video / GIF / MP4"],["svg","SVG"],["png","PNG"],["pdf","PDF"],["docx","DOCX"]].forEach(([f,t])=>btn("exp",t,"x-"+f,()=>clickReal("[data-x=ssEx][data-f="+f+"]")))},
()=>{[["mid","MIDI"],["gp5","Guitar Pro 5"],["ptb","Power Tab"],["txt","ASCII tab"],["copy","📋 Copy tab"],["zip","All four (.zip)"],["hub","📤 Export Hub"]].forEach(([f,t])=>btn("exp",t,"x-"+f,()=>clickReal("[data-x=ssEx][data-f="+f+"]")))},
()=>{btn("exp","Copy chords","cpc",()=>copy(chordsText(false)))},
()=>{btn("exp","Copy chords and dashes","cps",()=>copy(chordsText(true)))},
()=>{btn("exp","Save as text file","txt",()=>download(chordsText(true),"song-strip.txt","text/plain"))},
()=>{line("exp",()=>{const g=real("#ssGrid");if(!g)return "";return g.querySelectorAll(".jsc").length+" chords and "+g.querySelectorAll(".jsb").length+" beats on this page"})},
()=>{jm=el("div","mrg-cat");G.exp.append(jm);repeat.push(()=>{const g=real("#ssGrid");const names=g?[...new Set([...g.querySelectorAll(".jsc .jsn")].map(n=>n.firstChild.textContent.trim()))]:[];const k=names.join("|");if(jm.dataset.k===k)return;jm.dataset.k=k;jm.replaceChildren(...names.map(n=>{const b=el("button","","Go to "+n);b.type="button";b.onclick=ev=>{ev.stopPropagation();const t=[...real("#ssGrid").querySelectorAll(".jsc")].find(c=>c.querySelector(".jsn").firstChild.textContent.trim()===n);t&&t.scrollIntoView({block:"center",behavior:"smooth"})};return b}))})},
()=>{group("mine","My views",false,"b")},
()=>{nm=el("input");nm.type="text";nm.placeholder="Name, e.g. Stage view";nm.setAttribute("aria-label","View name");G.mine.append(nm);btn("mine","Save as…","savenm",()=>{const n=nm.value.trim();if(!n)return say("Type a name first");o.sets[n]=snap();save();nm.value="";say("Saved “"+n+"”")})},
()=>{ls=el("select");ls.setAttribute("aria-label","Saved views");G.mine.append(ls);btn("mine","Use","loadnm",()=>{const s=o.sets[ls.value];if(!s)return say("Pick a saved view");Object.assign(o,s.look);if(s.speed)setSpeed(s.speed);save();say("Using “"+ls.value+"”")});btn("mine","Delete","delnm",()=>{if(ls.value&&confirm("Delete “"+ls.value+"”?")){delete o.sets[ls.value];save()}});repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(ls.dataset.k!==k){ls.dataset.k=k;ls.replaceChildren(...Object.keys(o.sets).map(n=>new Option(n,n)))}})},
()=>{btn("mine","Save to file","file",()=>download(JSON.stringify(snap(),null,1),"song-strip-view.json","application/json"));const f=el("input","mrg-gone");f.type="file";f.accept=".json";G.mine.append(f);btn("mine","Load from file","loadf",()=>f.click());f.onchange=ev=>{ev.stopPropagation();const x=f.files[0];if(x)x.text().then(t=>{const d=JSON.parse(t);if(!d||!d.look)throw 0;Object.assign(o,d.look);if(d.speed)setSpeed(d.speed);save();say("View loaded")}).catch(()=>say("That file is not a Song Strip view"))}},
()=>{group("help","Help",false,"b")},
()=>{G.help.append(el("p","","Each box is one chord, worked out from the notes in your song. The small marks under it show where notes start on each beat."))},
()=>{G.help.append(el("p","","Long songs are shown a page at a time. Choose how many bars fit on a page, then move with the page buttons."))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey)return;const k=ev.key.toLowerCase(),Z=["S","M","L","XL"];if(k==="p")pb.click();if(k==="c"){o.chordsonly=!o.chordsonly;save()}if(ev.key==="+"||ev.key==="="){o.size=Z[Math.min(3,Z.indexOf(o.size)+1)];save()}if(ev.key==="-"){o.size=Z[Math.max(0,Z.indexOf(o.size)-1)];save()}if(k==="f")q("fs").click();if(ev.key==="[")clickReal("[data-x=ssPage][data-d=\"-1\"]");if(ev.key==="]")clickReal("[data-x=ssPage][data-d=\"1\"]")})},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>{const b=real("#ssBig");txt(bd,b?" · "+b.textContent:"")})},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{const cl=card.classList;["S","M","L","XL"].forEach(z=>cl.toggle("mrg-z"+z,o.size===z));["auto","2","3","4","6"].forEach(v=>cl.toggle("mrg-c"+v,String(o.cols)===v));["chordsonly","nonums","pin","hc"].forEach(k=>cl.toggle("mrg-"+k,!!o[k]))})},
()=>{repeat.push(()=>{if(!o.follow)return;const on=real("#ssGrid .jsc.on");if(on&&on!==lastOn){lastOn=on;on.scrollIntoView({block:"nearest",behavior:"smooth"})}})},
()=>{repeat.push(()=>{const b=real("#ssPlay"),on=!!(b&&/Pause|⏸/.test(b.textContent));if(lastPlay!==null&&on!==lastPlay)say(on?"Playing":"Paused");lastPlay=on})},
()=>{repeat.push(()=>{["S","M","L","XL"].forEach(z=>{const b=q("z-"+z);if(b)set(b,"aria-pressed",String(o.size===z))});["auto",2,3,4,6].forEach(v=>{const b=q("c-"+v);if(b)set(b,"aria-pressed",String(String(o.cols)===String(v)))});[...pn.querySelectorAll("[data-m^=sp]")].forEach(b=>{if(/^sp\d+$/.test(b.dataset.m))set(b,"aria-pressed",String(b.dataset.m==="sp"+speed()))})})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('songstrip step',i+1,e)}});
  pn.prepend(msg);card.querySelector('#ssBody').before(pn);
  card.addEventListener('click',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},400);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
