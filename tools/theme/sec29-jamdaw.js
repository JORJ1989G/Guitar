/* Section 29: Jam DAW. Each step is one numbered improvement; the quick controls drive the app's own Jam DAW editor. */
(()=>{
 function start(){
  const card=document.getElementById('jamdaw');if(!card||!card.querySelector('#dawBody')){return setTimeout(start,400)}
  const CH='[data-xi=dawCh][data-k=';
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},sets:{},size:'M',big:false,compact:false,hc:false};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.jamdaw')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.jamdaw',JSON.stringify(o))}catch(e){}later()};
  const pn=el('div','mrg-dw'),msg=el('p','mrg-msg'),G={},repeat=[];msg.setAttribute('role','status');
  let m,t,pb,bigc,bs,zs,rz,sn,nm,ls,taps=[],lastPlay=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...document.querySelectorAll(s)].find(n=>!pn.contains(n));
  const q=k=>pn.querySelector('[data-m="'+k+'"]');
  const fire=(n,v)=>{if(typeof v==='boolean'){if(n.checked!==v)n.click();return}n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const wake=r=>{if(r&&r.dataset.u60k&&r.options.length<2)['pointerdown','mousedown','focusin','focus'].forEach(x=>r.dispatchEvent(new Event(x,{bubbles:x!=='focus'})))};
  const clickReal=s=>{const b=real(s);if(b)b.click();else say('That control is not available yet')};
  const setSel=(s,v)=>{const r=real(s);if(r){wake(r);fire(r,v)}};
  const bpmEl=()=>real('[data-xi=dawJ][data-k=bpm]'),bpm=()=>{const r=bpmEl();return r?+r.value||100:100};
  const setBpm=v=>{const r=bpmEl();if(r)fire(r,String(Math.max(30,Math.min(300,Math.round(v)))))};
  const zoom=()=>{const r=real('[data-xi=dawTl]');return r?+r.value||30:30};
  const selI=()=>{const s=real('#dawBody .dawc.sel');return s?+s.dataset.i:0};
  function pick(i){const all=[...document.querySelectorAll('#dawBody .dawc')].filter(n=>!pn.contains(n));if(!all.length)return;const b=all[Math.max(0,Math.min(all.length-1,i))];b.click();setTimeout(()=>{const x=real('#dawBody .dawc.sel');x&&x.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})},120)}
  const op=o2=>clickReal('[data-x=dawOp][data-o='+o2+']');
  const note=o2=>clickReal('[data-x=dawNote][data-o='+o2+']');
  function shiftRoot(d){const r=real(CH+'root]');if(!r)return;const n=r.options.length;fire(r,r.options[(r.selectedIndex+d+n)%n].value)}
  function nameSec(){const v=sn.value.trim();if(!v)return say('Type a section name first');const r=real(CH+'sec]');if(r){fire(r,v);sn.value='';say('Section named “'+v+'”')}}
  function stepDemo(d){const r=real('[data-xi=dawDemo]');if(!r)return;wake(r);const n=r.options.length;if(n<2)return say('The demo list is still loading');let i=d===0?1+Math.floor(Math.random()*(n-1)):r.selectedIndex+d;if(i<1)i=n-1;if(i>=n)i=1;fire(r,r.options[i].value)}
  function chart(){const rows=[],all=[];let cur=null;[...document.querySelectorAll('#dawBody .dawsec,#dawBody .dawc')].filter(n=>!pn.contains(n)).forEach(n=>{if(n.classList.contains('dawsec')){cur={n:n.textContent,c:[]};rows.push(cur)}else{if(!cur){cur={n:'Start',c:[]};rows.push(cur)}const sm=n.querySelector('small'),l=sm?sm.textContent:'';all.push(l);cur.c.push([n.firstChild.textContent,l])}});const cnt={};all.forEach(l=>cnt[l]=(cnt[l]||0)+1);const mode=Object.keys(cnt).sort((x,y)=>cnt[y]-cnt[x])[0];return rows.map(r=>r.n+': '+r.c.map(([a,l])=>a+(l&&l!==mode?' ('+l+')':'')).join(' | ')).join('\n')}
  const snap=()=>({bpm:bpm(),zoom:zoom(),size:o.size,big:o.big,compact:o.compact,hc:o.hc});
  function useSnap(s){setBpm(s.bpm);if(s.zoom)setSel('[data-xi=dawTl]',String(s.zoom));['size','big','compact','hc'].forEach(k=>{if(k in s)o[k]=s[k]});save()}
  function mirror(g,selector,label){const w=el('label','mrg-wide'),s=el('select');s.setAttribute('aria-label',label);w.append(document.createTextNode(label+' '),s);G[g].append(w);s.onchange=ev=>{ev.stopPropagation();const r=real(selector);if(r){wake(r);fire(r,s.value)}};repeat.push(()=>{const r=real(selector);if(!r)return;wake(r);const k=[...r.options].map(x=>x.value+x.text).join('|');if(s.dataset.k!==k){s.dataset.k=k;s.replaceChildren(...[...r.options].map(x=>new Option(x.text,x.value)))}if(s.value!==r.value)s.value=r.value})}
  function chipsSel(g,selector){const w=el('div','mrg-cat');G[g].append(w);repeat.push(()=>{const s=real(selector);if(!s){if(w.dataset.k){w.dataset.k='';w.replaceChildren()}return}const key=[...s.options].map(x=>x.value+x.text).join('|');if(w.dataset.k!==key){w.dataset.k=key;w.replaceChildren(...[...s.options].map(x=>{const b=el('button','',x.text);b.type='button';b.dataset.v=x.value;b.onclick=ev=>{ev.stopPropagation();const r=real(selector);if(r)fire(r,x.value);later()};return b}))}[...w.children].forEach(b=>set(b,'aria-pressed',String(b.dataset.v===s.value)))})}
  function swSet(k,tx){const w=el('label','mrg-wide'),i=el('input');i.type='checkbox';i.onchange=ev=>{ev.stopPropagation();const r=real('[data-xi=dawSet][data-k='+k+']');if(r&&r.checked!==i.checked)r.click()};w.append(i,document.createTextNode(tx));G.snd.append(w);repeat.push(()=>{const r=real('[data-xi=dawSet][data-k='+k+']');if(r&&i.checked!==r.checked)i.checked=r.checked})}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function group(k,title,open,where){if(where==='a'){const body=el('div','mrg-body');pn.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);pn.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const b=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(b,'aria-pressed',String(!!o[key])));return b}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('jamdaw',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
()=>{group("play","Quick controls",true,"a")},
()=>{pb=btn("play","▶ Play jam","play",()=>clickReal("[data-x=jbPlay]"));repeat.push(()=>{const b=real("#dawJbPlay"),on=!!(b&&/Stop|■/.test(b.textContent));txt(pb,on?"■ Stop jam":"▶ Play jam");set(pb,"aria-pressed",String(on))})},
()=>{bigc=el("div","mrg-bigchord");G.play.append(bigc);repeat.push(()=>{const s=real("#dawBody .dawc.sel");txt(bigc,s?s.firstChild.textContent:"–")})},
()=>{line("play",()=>{const s=real("#dawBody .dawc.play");return s?"Playing: "+s.firstChild.textContent+" (chord "+(+s.dataset.i+1)+")":""})},
()=>{line("play",()=>{const L=[...document.querySelectorAll("#dawBody .dawc small")].filter(n=>!pn.contains(n)).map(n=>+n.textContent||0);if(!L.length)return "";const beats=L.reduce((a,b)=>a+b,0),b=bpm(),secs=Math.round(beats*60/b);return L.length+" chords · "+beats+" beats · "+Math.floor(secs/60)+":"+String(secs%60).padStart(2,"0")+" at "+b+" BPM"})},
()=>{mirror("play","[data-xi=dawDemo]","Demo jam");},
()=>{btn("play","◀ Previous demo","dprev",()=>stepDemo(-1));btn("play","Next demo ▶","dnext",()=>stepDemo(1))},
()=>{btn("play","🎲 Random demo","drand",()=>stepDemo(0))},
()=>{bs=el("input");bs.type="range";bs.min=30;bs.max=300;bs.setAttribute("aria-label","Tempo in BPM");bs.oninput=ev=>{ev.stopPropagation();setBpm(bs.value)};bs.onchange=ev=>ev.stopPropagation();G.play.append(bs);repeat.push(()=>{if(document.activeElement!==bs&&bs.value!==String(bpm()))bs.value=bpm()})},
()=>{line("play",()=>"Tempo: "+bpm()+" BPM");[60,80,100,120,140].forEach(v=>btn("play",String(v),"bp"+v,()=>setBpm(v)))},
()=>{btn("play","Slower −5","slow",()=>setBpm(bpm()-5));btn("play","Faster +5","fast",()=>setBpm(bpm()+5))},
()=>{btn("play","Tap tempo","tap",()=>{const n=performance.now();if(taps.length&&n-taps[taps.length-1]>2000)taps=[];taps.push(n);taps=taps.slice(-6);if(taps.length>1){setBpm(60000/((taps[taps.length-1]-taps[0])/(taps.length-1)))}else say("Tap again in time")})},
()=>{zs=el("input");zs.type="range";zs.min=12;zs.max=60;zs.setAttribute("aria-label","Timeline zoom");zs.oninput=ev=>{ev.stopPropagation();setSel("[data-xi=dawTl]",zs.value)};zs.onchange=ev=>ev.stopPropagation();G.play.append(zs);btn("play","Zoom out","zo",()=>setSel("[data-xi=dawTl]",String(Math.max(12,zoom()-6))));btn("play","Zoom in","zi",()=>setSel("[data-xi=dawTl]",String(Math.min(60,zoom()+6))));repeat.push(()=>{if(document.activeElement!==zs&&zs.value!==String(zoom()))zs.value=zoom()})},
()=>{group("ch","Edit chord",true,"b")},
()=>{line("ch",()=>{const b=real("#dawBody .row b");return b?b.textContent:""})},
()=>{btn("ch","◀ Previous chord","cprev",()=>pick(selI()-1));btn("ch","Next chord ▶","cnext",()=>pick(selI()+1))},
()=>{btn("ch","⏮ First","cfirst",()=>pick(0));btn("ch","Last ⏭","clast",()=>pick(1e9))},
()=>{chipsSel("ch",CH+"root]")},
()=>{mirror("ch",CH+"key]","Chord type")},
()=>{[["maj","Major"],["min","Minor"],["7","7"],["maj7","Maj 7"],["m7","Min 7"],["dim","Dim"],["sus4","Sus 4"]].forEach(([v,t])=>btn("ch",t,"t-"+v,()=>setSel(CH+"key]",v)))},
()=>{[1,2,3,4,6,8].forEach(v=>btn("ch",v+(v===1?" beat":" beats"),"l"+v,()=>setSel(CH+"len]",String(v))))},
()=>{btn("ch","Root ♯ +1","up1",()=>shiftRoot(1));btn("ch","Root ♭ −1","dn1",()=>shiftRoot(-1))},
()=>{sn=el("input");sn.type="text";sn.placeholder="Section name, e.g. Verse";sn.setAttribute("aria-label","Section name");sn.onkeydown=ev=>{ev.stopPropagation();if(ev.key==="Enter"){ev.preventDefault();nameSec()}};G.ch.append(sn);btn("ch","Set section name","nsec",nameSec)},
()=>{btn("ch","◀ Move chord","mvl",()=>op("left"));btn("ch","Move chord ▶","mvr",()=>op("right"))},
()=>{btn("ch","⧉ Duplicate","dup",()=>op("dup"));btn("ch","＋ Insert after","ins",()=>op("ins"))},
()=>{btn("ch","✂ Split","split",()=>op("split"));btn("ch","⇥ Merge with next","merge",()=>op("merge"))},
()=>{btn("ch","✕ Delete chord","del",()=>{if(confirm("Delete this chord?"))op("del")})},
()=>{btn("ch","＋ Chord at end","add",()=>op("add"))},
()=>{btn("ch","↶ Undo chord edit","cu",()=>clickReal("[data-x=dawUndo]"));btn("ch","↷ Redo","cr",()=>clickReal("[data-x=dawRedo]"))},
()=>{[["dup","⧉ Duplicate section"],["left","◀ Move section"],["right","Move section ▶"],["clear","Clear section sound"]].forEach(([o,t])=>btn("ch",t,"s-"+o,()=>clickReal("[data-x=dawSec][data-o="+o+"]")))},
()=>{btn("ch","✕ Delete section","sdel",()=>{if(confirm("Delete this whole section?"))clickReal("[data-x=dawSec][data-o=del]")})},
()=>{group("snd","Section sound",false,"b")},
()=>{line("snd",()=>{const l=real("#dawBody fieldset.jbfs legend");return l?l.textContent:""})},
()=>{mirror("snd","[data-xi=dawSet][data-k=drum]","Drums")},
()=>{chipsSel("snd","[data-xi=dawSet][data-k=bassStyle]")},
()=>{chipsSel("snd","[data-xi=dawSet][data-k=g1Mode]")},
()=>{[["kbOn","Keys"],["melOn","Melody"],["soloOn","Solo"],["g2On","Guitar 2"],["drumOn","Drums"]].forEach(([k,t])=>swSet(k,t))},
()=>{group("roll","Piano roll",false,"b")},
()=>{mirror("roll","[data-xi=dawSong]","Piece")},
()=>{btn("roll","▶ / ⏸ Play piece","rplay",()=>clickReal("#dawPlay"));btn("roll","⏹ Stop","rstop",()=>clickReal("#dawBody [data-x=songStop8]"))},
()=>{chipsSel("roll","[data-xi=dawRoll][data-k=part]")},
()=>{chipsSel("roll","[data-xi=dawRoll][data-k=snap]")},
()=>{rz=el("input");rz.type="range";rz.min=4;rz.max=40;rz.setAttribute("aria-label","Piano roll zoom");rz.oninput=ev=>{ev.stopPropagation();setSel("[data-xi=dawRoll][data-k=zoom]",rz.value)};rz.onchange=ev=>ev.stopPropagation();G.roll.append(rz);repeat.push(()=>{const r=real("[data-xi=dawRoll][data-k=zoom]");if(r&&document.activeElement!==rz&&rz.value!==r.value)rz.value=r.value})},
()=>{[["del","⌫ Note"],["delev","⌫ Chord"],["up","♯ +1"],["down","♭ −1"]].forEach(([o,t])=>btn("roll",t,"n-"+o,()=>note(o)))},
()=>{btn("roll","+8ve","n-oct",()=>note("oct"));btn("roll","−8ve","n-octd",()=>note("octd"))},
()=>{[["long","Longer"],["short","Shorter"],["early","◀ Earlier"],["late","Later ▶"],["dupbar","⧉ +1 bar"]].forEach(([o,t])=>btn("roll",t,"n-"+o,()=>note(o)))},
()=>{btn("roll","↶ Undo note edit","ru",()=>clickReal("[data-x=dawRUndo]"));btn("roll","↷ Redo","rr",()=>clickReal("[data-x=dawRRedo]"));btn("roll","Reset piece","rreset",()=>{if(confirm("Throw away every edit to this piece?"))clickReal("[data-x=dawRReset]")})},
()=>{line("roll",()=>{const e=real("#dawStat");return e?e.textContent:""})},
()=>{[["mid","MIDI"],["gp5","Guitar Pro"],["ptb","Power Tab"],["txt","ASCII tab"]].forEach(([f,t])=>btn("roll","Export "+t,"x-"+f,()=>clickReal("[data-x=dawEx][data-f="+f+"]")))},
()=>{group("txt","Copy and save",false,"b")},
()=>{btn("txt","Copy chord chart","cpchart",()=>copy(chart()))},
()=>{btn("txt","Copy one line","cpline",()=>copy(chart().replace(/\n/g," | ").replace(/[A-Za-z0-9 ]+: /g,"")))},
()=>{btn("txt","Save as text file","savetxt",()=>download(chart(),"jam-chords.txt","text/plain"))},
()=>{group("mine","My jam settings",false,"b")},
()=>{nm=el("input");nm.type="text";nm.placeholder="Name, e.g. Slow practice";nm.setAttribute("aria-label","Setting name");G.mine.append(nm);btn("mine","Save as…","savenm",()=>{const n=nm.value.trim();if(!n)return say("Type a name first");o.sets[n]=snap();save();run();ls.value=n;nm.value="";say("Saved “"+n+"”")})},
()=>{ls=el("select");ls.setAttribute("aria-label","Saved settings");G.mine.append(ls);btn("mine","Use","loadnm",()=>{const s=o.sets[ls.value];if(!s)return say("Pick a saved setting");useSnap(s);say("Using “"+ls.value+"”")});btn("mine","Delete","delnm",()=>{if(ls.value&&confirm("Delete “"+ls.value+"”?")){delete o.sets[ls.value];save()}});btn("mine","Save to file","file",()=>download(JSON.stringify(snap(),null,1),"jam-daw-setting.json","application/json"));const f=el("input","mrg-gone");f.type="file";f.accept=".json";G.mine.append(f);btn("mine","Load from file","loadf",()=>f.click());f.onchange=ev=>{ev.stopPropagation();const x=f.files[0];if(x)x.text().then(t=>{const d=JSON.parse(t);if(!d||!d.bpm)throw 0;useSnap(d);say("Setting loaded")}).catch(()=>say("That file is not a Jam DAW setting"))};repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(ls.dataset.k!==k){ls.dataset.k=k;ls.replaceChildren(...Object.keys(o.sets).map(n=>new Option(n,n)))}})},
()=>{group("view","Look",false,"b")},
()=>{[["S","Small"],["M","Medium"],["L","Large"],["XL","Extra large"]].forEach(([k,t])=>btn("view",t,"z-"+k,()=>{o.size=k;save()}))},
()=>{tog("view","Large buttons","big","big");tog("view","Compact","compact","compact");tog("view","High contrast","hc","hc");btn("view","Reset the look","rlook",()=>{o.size="M";o.big=false;o.compact=false;o.hc=false;save()})},
()=>{group("help","Help",false,"b");G.help.append(el("p","","Pick a demo jam, press Play, then click a chord to change it. Use the root, type and length buttons, or move, split and merge chords."));G.help.append(el("p","","The piano roll edits the notes of a demo song. Click empty space to add a note, click a note to choose it, then use the note buttons."))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea")||ev.target.id==="dawRollScroll"||ev.ctrlKey||ev.metaKey||ev.altKey)return;const k=ev.key.toLowerCase();if(k==="j")pb.click();else if(ev.key==="[")pick(selI()-1);else if(ev.key==="]")pick(selI()+1);else if(k==="u")clickReal("[data-x=dawUndo]");else if(k==="r")clickReal("[data-x=dawRedo]");else if(k==="d")op("dup");else if(k==="s")op("split");else if(k==="m")op("merge");else if(k==="t")q("tap").click()});const ul=el("ul");[["J","Play or stop the jam"],["[ and ]","Previous or next chord"],["U and R","Undo or redo a chord edit"],["D, S, M","Duplicate, split or merge the chord"],["T","Tap the tempo"]].forEach(([k,t])=>ul.append(el("li","",k+": "+t)));G.help.append(ul)},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>{const s=real("#dawBody .dawc.sel");txt(bd,s?" · "+s.firstChild.textContent+" · "+bpm()+" BPM":"")})},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{["S","M","L","XL"].forEach(z=>card.classList.toggle("mrg-z"+z,o.size===z));["big","compact","hc"].forEach(k=>card.classList.toggle("mrg-"+k,!!o[k]))})},
()=>{repeat.push(()=>{const b=real("#dawJbPlay"),on=!!(b&&/Stop|■/.test(b.textContent));if(lastPlay!==null&&on!==lastPlay)say(on?"Playing":"Stopped");lastPlay=on})},
()=>{repeat.push(()=>{["S","M","L","XL"].forEach(z=>{const b=q("z-"+z);if(b)set(b,"aria-pressed",String(o.size===z))});const k=real(CH+"key]");[...pn.querySelectorAll("[data-m^=t-]")].forEach(b=>set(b,"aria-pressed",String(!!k&&b.dataset.m==="t-"+k.value)));const L=real(CH+"len]");[...pn.querySelectorAll("[data-m^=l]")].forEach(b=>{if(/^l\d+$/.test(b.dataset.m))set(b,"aria-pressed",String(!!L&&b.dataset.m==="l"+L.value))});[60,80,100,120,140].forEach(v=>{const b=q("bp"+v);if(b)set(b,"aria-pressed",String(bpm()===v))})})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('jamdaw step',i+1,e)}});
  pn.prepend(msg);card.querySelector('#dawBody').before(pn);
  card.addEventListener('click',()=>later(),true);card.addEventListener('change',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},500);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
