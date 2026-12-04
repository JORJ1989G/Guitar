/* Section 23: Song player. Each step is one numbered improvement; the quick controls drive the app's own song player. */
(()=>{
 function start(){
  const card=document.getElementById('songs8');if(!card||!card.querySelector('#songs8Body')||!card.querySelector('[data-x=songPlay8]')){return setTimeout(start,300)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},sets:{},recent:[],fav:[]};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.songq')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.songq',JSON.stringify(o))}catch(e){}};
  const pn=el('div','mrg-sq'),msg=el('p','mrg-msg'),G={},repeat=[];msg.setAttribute('role','status');
  let m,t,pb,ps,gb,ts,la,lb,pq,pl,nm,ls,sb,rcl,fv,lastP='',lastOn=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...card.querySelectorAll(s)].find(n=>!pn.contains(n));
  const q=k=>pn.querySelector('[data-m="'+k+'"]');
  const fire=(n,v)=>{if(typeof v==='boolean'){if(n.checked!==v)n.click();return}n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const clickReal=s=>{const b=real(s);if(b)b.click();else say('That control is not available yet')};
  const speed=()=>{const r=real('[data-xi=songTempo8]');return r?+r.value||100:100};
  function setSpeed(v){const r=real('[data-xi=songTempo8]');if(r)fire(r,String(Math.max(+r.min||25,Math.min(+r.max||200,Math.round(v)))))}
  function seek(d){const r=real('[data-xi=songSeek8]');if(r)fire(r,String(Math.max(0,Math.min(+r.max,(+r.value)+d))))}
  function goBar(){const r=real('[data-xi=goBar9]');if(r&&gb.value){fire(r,gb.value);r.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))}}
  function stepBar(d){const t=real('#songs8Body'),b=t&&/Bar (\d+)\/(\d+)/.exec(t.innerText);if(!b)return;const r=real('[data-xi=goBar9]');if(r){fire(r,String(Math.max(1,Math.min(+b[2],+b[1]+d))));r.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))}}
  function trans(d,zero){const r=real('[data-xi=song9n][data-k=transpose]');if(r)fire(r,String(zero?0:Math.max(-12,Math.min(12,(+r.value)+d))))}
  function hear(i){[0,1].forEach(k=>{const mu=real('[data-xi=part9][data-k=mute][data-i="'+k+'"]');if(mu&&mu.checked)mu.click()});if(i!==null){const o_=real('[data-xi=part9][data-k=mute][data-i="'+(1-i)+'"]');if(o_&&!o_.checked)o_.click()}}
  const pieceSel=()=>{const s=real('[data-xi=song8][data-k=id]');if(s){s.dispatchEvent(new Event('pointerdown',{bubbles:true}));s.dispatchEvent(new Event('focus'))}return s};
  function fillPieces(){const s=pieceSel();if(!s||!pl)return;const f=pq.value.trim().toLowerCase(),all=[...s.options].filter(x=>x.value!==''&&!/^More/.test(x.text)),sel=all.filter(x=>!f||x.text.toLowerCase().includes(f));const k=sel.length+'|'+f+'|'+all.length;if(pl.dataset.k!==k){pl.dataset.k=k;pl.replaceChildren(...sel.map(x=>new Option(x.text,x.value)))}if(!f&&pl.value!==s.value&&[...pl.options].some(x=>x.value===s.value)&&document.activeElement!==pl)pl.value=s.value}
  function setPiece(v){const s=pieceSel();if(s){fire(s,v);say('Loading the piece…')}}
  function stepPiece(d){const s=pieceSel();if(!s)return;const l=[...s.options].filter(x=>x.value!==''&&!/^More/.test(x.text));if(!l.length)return;const i=l.findIndex(x=>x.value===s.value);const n=d===0?Math.floor(Math.random()*l.length):(i+d+l.length)%l.length;setPiece(l[n].value)}
  const snap=()=>{const g=(s)=>real(s),sw_=k=>{const r=g('[data-xi=songMute8][data-k='+k+']');return r&&r.checked};const a=g('[data-xi=song9n][data-k=la]'),b=g('[data-xi=song9n][data-k=lb]'),tr=g('[data-xi=song9n][data-k=transpose]');return{speed:speed(),transpose:tr?+tr.value:0,la:a&&a.value,lb:b&&b.value,countIn:sw_('countIn'),click:sw_('click'),loop:sw_('loop'),trainer:sw_('trainer')}};
  function apply(d){setSpeed(d.speed);const tr=real('[data-xi=song9n][data-k=transpose]');if(tr)fire(tr,String(d.transpose||0));const a=real('[data-xi=song9n][data-k=la]'),b=real('[data-xi=song9n][data-k=lb]');if(a&&d.la)fire(a,d.la);if(b&&d.lb)fire(b,d.lb);['countIn','click','loop','trainer'].forEach(k=>{const r=real('[data-xi=songMute8][data-k='+k+']');if(r&&d[k]!=null)fire(r,!!d[k])})}
  const summary=()=>{const t=real('#songs8Body'),l=t?t.innerText.split('\n').find(x=>/bars ·/.test(x)):'';const s=snap();return 'Song player\n'+(l||'')+'\nSpeed: '+s.speed+'%\nTranspose: '+s.transpose+'\nLoop: '+(s.loop?'bars '+s.la+' to '+s.lb:'off')};
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function group(k,title,open,where){if(where==='a'){const body=el('div','mrg-body');pn.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);pn.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function sw(k,tx){const w=el('label','mrg-wide'),i=el('input');i.type='checkbox';i.onchange=ev=>{ev.stopPropagation();const r=real('[data-xi=songMute8][data-k='+k+']');if(r)fire(r,i.checked)};w.append(i,document.createTextNode(tx));G.play.append(w);repeat.push(()=>{const r=real('[data-xi=songMute8][data-k='+k+']');if(r&&i.checked!==r.checked)i.checked=r.checked})}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('songq',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,80)}
  const steps=[
()=>{group("play","Quick controls",true,"a")},
()=>{pb=btn("play","▶ Play","play",()=>clickReal("[data-x=songPlay8]"));repeat.push(()=>{const b=real("[data-x=songPlay8]"),on=b&&/Pause|⏸/.test(b.textContent);txt(pb,on?"⏸ Pause":"▶ Play");set(pb,"aria-pressed",String(!!on))})},
()=>{btn("play","⏹ Stop","stop",()=>clickReal("[data-x=songStop8]"))},
()=>{line("play",()=>{const t=real("#songs8Body");const m=t&&/(\d+:\d\d) \/ (\d+:\d\d)/.exec(t.innerText),b=t&&/Bar (\d+)\/(\d+)/.exec(t.innerText);return (m?m[1]+" of "+m[2]:"")+(b?" · bar "+b[1]+" of "+b[2]:"")})},
()=>{ps=el("input");ps.type="range";ps.min=0;ps.step=1;ps.setAttribute("aria-label","Position in the song");ps.oninput=ev=>{ev.stopPropagation();const r=real("[data-xi=songSeek8]");if(r)fire(r,ps.value)};ps.onchange=ev=>ev.stopPropagation();G.play.append(ps);repeat.push(()=>{const r=real("[data-xi=songSeek8]");if(!r||document.activeElement===ps)return;ps.max=r.max;if(ps.value!==r.value)ps.value=r.value})},
()=>{btn("play","◀ 10 s","back",()=>seek(-10));btn("play","10 s ▶","fwd",()=>seek(10))},
()=>{btn("play","⏮ Start","start",()=>seek(-1e9))},
()=>{gb=el("input");gb.type="number";gb.min=1;gb.placeholder="Bar";gb.setAttribute("aria-label","Go to bar");gb.onkeydown=ev=>{if(ev.key==="Enter"){ev.preventDefault();goBar()}};gb.oninput=ev=>ev.stopPropagation();G.play.append(gb);btn("play","Go to bar","gobar",goBar)},
()=>{ts=el("input");ts.type="range";ts.min=25;ts.max=200;ts.setAttribute("aria-label","Tempo percent");ts.oninput=ev=>{ev.stopPropagation();const r=real("[data-xi=songTempo8]");if(r)fire(r,ts.value)};ts.onchange=ev=>ev.stopPropagation();G.play.append(ts);repeat.push(()=>{const r=real("[data-xi=songTempo8]");if(r&&document.activeElement!==ts&&ts.value!==r.value)ts.value=r.value})},
()=>{line("play",()=>{const r=real("[data-xi=songTempo8]");return r?"Speed: "+r.value+"% of the written tempo":""})},
()=>{[50,70,85,100].forEach(v=>btn("play",v+"%","sp"+v,()=>setSpeed(v)))},
()=>{btn("play","Slower −5","slow",()=>setSpeed(speed()-5));btn("play","Faster +5","fast",()=>setSpeed(speed()+5))},
()=>{sw("countIn","Count-in")},
()=>{sw("click","Click track")},
()=>{sw("loop","Loop")},
()=>{sw("trainer","Speed trainer")},
()=>{sw("refinger","Re-finger for the neck")},
()=>{sw("showTab","Show the tab")},
()=>{la=el("input");la.type="number";la.min=1;la.placeholder="From bar";la.setAttribute("aria-label","Loop from bar");lb=el("input");lb.type="number";lb.min=1;lb.placeholder="To bar";lb.setAttribute("aria-label","Loop to bar");[la,lb].forEach(i=>{i.oninput=ev=>ev.stopPropagation()});G.play.append(la,lb);btn("play","Loop these bars","loopbars",()=>{const a=real("[data-xi=song9n][data-k=la]"),b=real("[data-xi=song9n][data-k=lb]"),l=real("[data-xi=songMute8][data-k=loop]");if(a&&la.value)fire(a,la.value);if(b&&lb.value)fire(b,lb.value);if(l&&!l.checked)l.click();say("Looping bars "+la.value+" to "+lb.value)})},
()=>{btn("play","Transpose −1","tr-",()=>trans(-1));btn("play","Transpose +1","tr+",()=>trans(1));btn("play","Original key","tr0",()=>trans(0,true));line("play",()=>{const r=real("[data-xi=song9n][data-k=transpose]");return r?"Transpose: "+(+r.value>0?"+":"")+r.value+" semitones":""})},
()=>{[["practice","🐢 Practice"],["lead","🎤 Lead sheet"],["clean","🧹 Clean copy"]].forEach(([p,t])=>btn("play",t,"pre-"+p,()=>clickReal("[data-x=exoPreset][data-p="+p+"]")))},
()=>{group("piece","Piece",true,"b")},
()=>{pq=el("input");pq.type="search";pq.placeholder="Search pieces, e.g. nocturne";pq.setAttribute("aria-label","Search pieces");pq.oninput=ev=>{ev.stopPropagation();fillPieces()};G.piece.append(pq)},
()=>{pl=el("select");pl.setAttribute("aria-label","Piece");pl.onchange=ev=>{ev.stopPropagation();setPiece(pl.value)};G.piece.append(pl);repeat.push(fillPieces)},
()=>{btn("piece","◀ Previous piece","pprev",()=>stepPiece(-1));btn("piece","Next piece ▶","pnext",()=>stepPiece(1));btn("piece","🎲 Random piece","prand",()=>stepPiece(0))},
()=>{btn("piece","📂 Open a file…","open",()=>{const f=real("[data-xi=songFile8]");f?f.click():say("File opening is not available")})},
()=>{line("piece",()=>pl?pl.options.length+" pieces"+(pq.value?" match “"+pq.value+"”":" in the library"):"")},
()=>{line("piece",()=>{const t=real("#songs8Body");const l=t?t.innerText.split("\n").find(x=>/bars ·/.test(x)):"";return l||""})},
()=>{group("parts","Parts and drums",false,"b")},
()=>{[["Both parts",null],["Treble only",0],["Bass only",1]].forEach(([t,i])=>btn("parts",t,"hp"+i,()=>hear(i)))},
()=>{[["Mute treble",0],["Mute bass",1]].forEach(([t,i])=>btn("parts",t,"mu"+i,()=>{const m=real("[data-xi=part9][data-k=mute][data-i=\""+i+"\"]");if(m)m.click();else say("That part is not in this piece")}))},
()=>{[["Drums: automatic","auto"],["Drums: off","off"]].forEach(([t,v])=>btn("parts",t,"d-"+v,()=>{const s=real("[data-xi=u100sd]");if(s)fire(s,v)}))},
()=>{[[40,"Quiet drums"],[80,"Medium drums"],[100,"Loud drums"]].forEach(([v,t])=>btn("parts",t,"dv"+v,()=>{const s=real("[data-xi=u100sdv]");if(s)fire(s,String(v))}))},
()=>{group("exp","Export and share",false,"b")},
()=>{[["txt","ASCII tab (.txt)"],["gp5","Guitar Pro (.gp5)"],["ptb","Power Tab (.ptb)"],["mid","MIDI (.mid)"],["zip","All four (.zip)"],["copy","📋 Copy tab"]].forEach(([f,t])=>btn("exp",t,"ex-"+f,()=>clickReal("[data-x=songEx8][data-f="+f+"]")))},
()=>{btn("exp","→ Send chords to Progressions","chords",()=>clickReal("[data-x=chordsToProg9]"))},
()=>{btn("exp","Copy piece summary","sum",()=>copy(summary()))},
()=>{group("mine","My practice set-ups",false,"b")},
()=>{nm=el("input");nm.type="text";nm.placeholder="Name, e.g. Bars 5–8 slow";nm.setAttribute("aria-label","Set-up name");G.mine.append(nm);btn("mine","Save as…","savenm",()=>{const n=nm.value.trim();if(!n)return say("Type a name first");o.sets[n]=snap();save();nm.value="";say("Saved “"+n+"”")})},
()=>{ls=el("select");ls.setAttribute("aria-label","Saved set-ups");G.mine.append(ls);btn("mine","Use","loadnm",()=>{const s=o.sets[ls.value];if(!s)return say("Pick a saved set-up");apply(s);say("Using “"+ls.value+"”")});btn("mine","Delete","delnm",()=>{if(ls.value&&confirm("Delete “"+ls.value+"”?")){delete o.sets[ls.value];save()}});repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(ls.dataset.k!==k){ls.dataset.k=k;ls.replaceChildren(...Object.keys(o.sets).map(n=>new Option(n,n)))}})},
()=>{btn("mine","Save to file","file",()=>download(JSON.stringify(snap(),null,1),"song-practice-setup.json","application/json"));const f=el("input","mrg-gone");f.type="file";f.accept=".json";G.mine.append(f);btn("mine","Load from file","loadf",()=>f.click());f.onchange=ev=>{ev.stopPropagation();const x=f.files[0];if(x)x.text().then(t=>{const d=JSON.parse(t);if(!d||d.speed==null)throw 0;apply(d);say("Set-up loaded")}).catch(()=>say("That file is not a practice set-up"))}},
()=>{group("help","Help",false,"b")},
()=>{G.help.append(el("p","","Speed is a percentage of the written tempo. The speed trainer raises the speed a little each time the loop repeats."))},
()=>{G.help.append(el("p","","Choose a first and last bar, press Loop these bars, then press Play. Start slow and raise the speed when it feels easy."))},
()=>{G.help.append(el("p","","Treble and bass are the two hands. Re-fingering rewrites the notes so they fit the neck of your guitar."))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey)return;const k=ev.key.toLowerCase();if(k==="p")pb.click();if(k==="s")q("stop").click();if(ev.key===",")seek(-10);if(ev.key===".")seek(10);if(ev.key==="[")setSpeed(speed()-5);if(ev.key==="]")setSpeed(speed()+5)})},
()=>{const ks_=el("ul");[["P","Play or pause"],["S","Stop"],[", and .","Back or forward 10 seconds"],["[ and ]","Slower or faster by 5%"]].forEach(([k,t])=>ks_.append(el("li","",k+": "+t)));G.help.append(ks_)},
()=>{btn("help","Reset panel settings","reset",()=>{o.sets={};save();say("Panel settings reset")})},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>txt(bd," · "+speed()+"%"))},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{const b=real("[data-x=songPlay8]"),on=!!(b&&/Pause|⏸/.test(b.textContent));if(lastOn!==null&&on!==lastOn)say(on?"Playing":"Paused");lastOn=on})},
()=>{repeat.push(()=>[...pn.querySelectorAll("[data-m^=sp]")].forEach(b=>set(b,"aria-pressed",String(b.dataset.m==="sp"+speed()))))},
()=>{repeat.push(()=>{const a=real("[data-xi=song9n][data-k=la]"),b=real("[data-xi=song9n][data-k=lb]");if(a&&document.activeElement!==la&&a.value&&!la.dataset.t){la.value=a.value;lb.value=b.value;la.dataset.t=1}})},
()=>{line("play",()=>{const l=real("[data-xi=songMute8][data-k=loop]"),t=real("[data-xi=songMute8][data-k=trainer]");return [l&&l.checked?"Looping":"",t&&t.checked?"Speed trainer on":""].filter(Boolean).join(" · ")})},
()=>{btn("play","◀ 1 bar","bar-",()=>stepBar(-1));btn("play","1 bar ▶","bar+",()=>stepBar(1))},
()=>{btn("play","⟲ Restart and play","restart",()=>{seek(-1e9);setTimeout(()=>{const b=real("[data-x=songPlay8]");if(b&&!/Pause|⏸/.test(b.textContent))b.click()},150)})},
()=>{btn("play","Play from this bar","playfrom",()=>{goBar();setTimeout(()=>{const b=real("[data-x=songPlay8]");if(b&&!/Pause|⏸/.test(b.textContent))b.click()},200)})},
()=>{sb=el("input");sb.type="number";sb.min=25;sb.max=200;sb.setAttribute("aria-label","Speed percent");sb.onchange=ev=>{ev.stopPropagation();setSpeed(+sb.value)};sb.oninput=ev=>ev.stopPropagation();G.play.append(sb);repeat.push(()=>{if(document.activeElement!==sb&&sb.value!==String(speed()))sb.value=speed()})},
()=>{line("piece",()=>{const t=real("#songs8Body"),l=t?t.innerText.split("\n").find(x=>/notes ·/.test(x)):"";return l?l.split(" · ").slice(0,2).join(" · "):""})},
()=>{btn("play","Silent practice","silent",()=>{["click","countIn"].forEach(k=>{const r=real("[data-xi=songMute8][data-k="+k+"]");if(r)fire(r,false)})})},
()=>{btn("play","Stop looping","unloop",()=>{const r=real("[data-xi=songMute8][data-k=loop]");if(r)fire(r,false)})},
()=>{btn("play","Loop the whole piece","loopall",()=>{const t=real("#songs8Body"),b=t&&/Bar \d+\/(\d+)/.exec(t.innerText),a=real("[data-xi=song9n][data-k=la]"),z=real("[data-xi=song9n][data-k=lb]"),l=real("[data-xi=songMute8][data-k=loop]");if(a)fire(a,"1");if(z&&b)fire(z,b[1]);if(l)fire(l,true)})},
()=>{rcl=el("div","mrg-cat");G.piece.append(rcl);repeat.push(()=>{const k=o.recent.map(x=>x[0]).join("|");if(rcl.dataset.k===k)return;rcl.dataset.k=k;rcl.replaceChildren(...o.recent.map(([v,n])=>{const b=el("button","",n);b.type="button";b.onclick=ev=>{ev.stopPropagation();setPiece(v)};return b}))})},
()=>{btn("piece","☆ Favourite piece","favp",()=>{const v=pl.value;if(!v)return;const i=o.fav.findIndex(x=>x[0]===v);if(i>=0)o.fav.splice(i,1);else o.fav.push([v,pl.selectedOptions[0].text]);save();say(i>=0?"Removed from favourites":"Added to favourites")})},
()=>{fv=el("div","mrg-cat");G.piece.append(fv);repeat.push(()=>{const k=o.fav.map(x=>x[0]).join("|");if(fv.dataset.k===k)return;fv.dataset.k=k;fv.replaceChildren(...o.fav.map(([v,n])=>{const b=el("button","","★ "+n);b.type="button";b.onclick=ev=>{ev.stopPropagation();setPiece(v)};return b}))})},
()=>{repeat.push(()=>{const s=real("[data-xi=song8][data-k=id]");if(!s||!s.value||s.value===lastP)return;lastP=s.value;const n=(s.selectedOptions[0]||{}).text||s.value;o.recent=[[s.value,n],...o.recent.filter(x=>x[0]!==s.value)].slice(0,6);save()})},
()=>{btn("exp","Go to the tab","totab",()=>{const p=real("#x8songtab");p?p.scrollIntoView({block:"start"}):say("Turn on Show the tab first")})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('songq step',i+1,e)}});
  pn.prepend(msg);card.querySelector('#songs8Body').before(pn);
  card.addEventListener('click',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},700);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
