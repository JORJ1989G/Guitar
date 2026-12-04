/* Section 30: Jam Band 5. Each step is one numbered improvement; the quick controls mirror the app's own 188 Jam Band 5 options. */
(()=>{
 function start(){
  const card=document.getElementById('jamband5');if(!card||!card.querySelector('#j5Body')){return setTimeout(start,400)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},sets:{},big:false,compact:false,hc:false};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.jamband5')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.jamband5',JSON.stringify(o))}catch(e){}later()};
  const pn=el('div','mrg-j5'),msg=el('p','mrg-msg'),G={},repeat=[];msg.setAttribute('role','status');
  let m,t,pb,qs,sq,nm,ls,lastPlay=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...document.querySelectorAll(s)].find(n=>!pn.contains(n));
  const fire=(n,v)=>{if(typeof v==='boolean'){if(n.checked!==v)n.click();return}n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const clickReal=s=>{const b=real(s);if(b)b.click();else say('That control is not available yet')};
  const R=id=>real('[data-xi=j5v][data-id="'+id+'"]');
  const act=(a,d)=>{const b=real('[data-x=j5][data-a="'+a+'"]'+(d!==undefined?'[data-d="'+d+'"]':''));if(b&&!b.disabled)b.click();else say('Open this card once to load the options')};
  const setV=(id,v)=>{const r=R(id);if(r)fire(r,String(v))};
  function snap(){const r={};document.querySelectorAll('#j5Body [data-xi=j5v]').forEach(i=>{const k=i.dataset.id+(i.dataset.k?'.'+i.dataset.k:'');r[k]=i.type==='checkbox'?i.checked:i.value});return r}
  function apply(s){Object.entries(s).forEach(([k,v])=>{const [id,sub]=k.split('.');const i=real('[data-xi=j5v][data-id="'+id+'"]'+(sub?'[data-k="'+sub+'"]':''));if(!i)return;if(i.type==='checkbox')fire(i,!!v);else if(i.value!==String(v))fire(i,String(v))})}
  function rng(g,id,label){const w=el('label','mrg-sl'),s=el('span','',label),i=el('input'),v=el('b');i.type='range';i.setAttribute('aria-label',label);i.oninput=ev=>{ev.stopPropagation();const r=R(id);if(r){fire(r,i.value);txt(v,r.parentNode.querySelector('.j5v')?r.parentNode.querySelector('.j5v').textContent:i.value)}};i.onchange=ev=>ev.stopPropagation();w.append(s,i,v);G[g].append(w);repeat.push(()=>{const r=R(id);if(!r)return;['min','max','step'].forEach(a=>{if(i.getAttribute(a)!==r.getAttribute(a))i.setAttribute(a,r.getAttribute(a))});if(document.activeElement!==i&&i.value!==r.value)i.value=r.value;const u=r.parentNode.querySelector('.j5v');txt(v,u?u.textContent:r.value)})}
  function sel(g,id,label){const w=el('label','mrg-wide'),s=el('select');s.setAttribute('aria-label',label);w.append(document.createTextNode(label+' '),s);G[g].append(w);s.onchange=ev=>{ev.stopPropagation();const r=R(id);if(r)fire(r,s.value)};repeat.push(()=>{const r=R(id);if(!r)return;const k=[...r.options].map(x=>x.value+x.text).join('|');if(s.dataset.k!==k){s.dataset.k=k;s.replaceChildren(...[...r.options].map(x=>new Option(x.text,x.value)))}if(s.value!==r.value)s.value=r.value})}
  function tgl(g,id,label){const w=el('label','mrg-wide'),i=el('input');i.type='checkbox';i.onchange=ev=>{ev.stopPropagation();const r=R(id);if(r&&r.checked!==i.checked)r.click()};w.append(i,document.createTextNode(label));G[g].append(w);repeat.push(()=>{const r=R(id);if(r&&i.checked!==r.checked)i.checked=r.checked})}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function group(k,title,open,where){if(where==='a'){const body=el('div','mrg-body');pn.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);pn.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const b=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(b,'aria-pressed',String(!!o[key])));return b}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('jamband5',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
()=>{group("play","Quick controls",true,"a")},
()=>{pb=btn("play","▶ Play jam","play",()=>clickReal("[data-x=jbPlay]"));repeat.push(()=>{const b=real("[data-x=jbPlay]"),on=!!(b&&/Stop|■/.test(b.textContent));txt(pb,on?"■ Stop jam":"▶ Play jam");set(pb,"aria-pressed",String(on))})},
()=>{line("play",()=>{const n=real("#j5cnt");return n?n.textContent:"Open this card once to load the options"})},
()=>{line("play",()=>{const b=real("[data-xi=jb][data-k=bpm]");return b?"Tempo: "+b.value+" BPM":"Open the Jam Band card to see the tempo here"})},
()=>{[[-5,"−5"],[-1,"−1"],[1,"+1"],[5,"+5"]].forEach(([d,t])=>btn("play","BPM "+t,"n"+d,()=>act("nudge",d)))},
()=>{btn("play","👆 Tap tempo","tap",()=>act("tap"));line("play",()=>{const n=real("#j5tapv");return n&&n.textContent?"Tapped: "+n.textContent:""})},
()=>{btn("play","½ tempo","bh",()=>act("bpmHalf"));btn("play","2× tempo","bd",()=>act("bpmDbl"));btn("play","Round to 5","b5",()=>act("bpm5"))},
()=>{btn("play","♯ Key up","ku",()=>act("keyUp"));btn("play","♭ Key down","kd2",()=>act("keyDn"))},
()=>{rng("play","speed","Practice speed")},
()=>{sel("play","countbars","Count-in");sel("play","metro","Click");sel("play","stopafter","Stop after")},
()=>{btn("play","↶ Undo","undo",()=>act("undo"));btn("play","↷ Redo","redo",()=>act("redo"))},
()=>{qs=el("div","mrg-cat");G.play.append(qs);repeat.push(()=>{const L=[...document.querySelectorAll("[data-x=j5][data-a^=st_]")].filter(n=>!pn.contains(n));const k=L.map(n=>n.dataset.a+n.textContent).join("|");if(qs.dataset.k===k)return;qs.dataset.k=k;qs.replaceChildren(...L.map(n=>{const b=el("button","",n.textContent);b.type="button";b.onclick=ev=>{ev.stopPropagation();act(n.dataset.a);later()};return b}))})},
()=>{group("feel","Feel and timing",true,"b")},
()=>{rng("feel","hum_t","Humanize timing");rng("feel","hum_v","Humanize loudness")},
()=>{rng("feel","swing_x","Extra swing");rng("feel","push","Rush or drag")},
()=>{rng("feel","lay_bass","Bass back");rng("feel","lay_mel","Melodies ahead")},
()=>{rng("feel","acc1","Accent beat 1");rng("feel","accbb","Backbeat accent")},
()=>{rng("feel","drop","Random drop-outs");rng("feel","ghost","Ghost notes");rng("feel","strumsp","Strum spread")},
()=>{[["Tight",{hum_t:0,hum_v:0,push:0,lay_bass:0,swing_x:0}],["Human",{hum_t:8,hum_v:10,push:0,lay_bass:0,swing_x:0}],["Loose",{hum_t:18,hum_v:20,lay_bass:10,swing_x:0}],["Laid back",{hum_t:6,hum_v:8,push:8,lay_bass:20}],["Pushing",{hum_t:6,hum_v:8,push:-8,lay_bass:0}],["Swing",{swing_x:40,hum_t:6,hum_v:8}]].forEach(([t,v])=>btn("feel",t,"f-"+t,()=>{Object.entries(v).forEach(([k,x])=>setV(k,x));say("Feel: "+t)}))},
()=>{btn("feel","🎲 Random feel","rf",()=>act("rFeel"));btn("feel","↺ Clear feel and dynamics","cf",()=>act("clrFeel"))},
()=>{group("dyn","Dynamics",false,"b")},
()=>{rng("dyn","cresc","Crescendo");rng("dyn","decr","Decrescendo");rng("dyn","breathe","Breathing swell")},
()=>{rng("dyn","vcomp","Compress");rng("dyn","vexp","Expand");rng("dyn","quiet1","First pass level")},
()=>{sel("dyn","loudN","Louder every");sel("dyn","fade","Fade out")},
()=>{btn("dyn","🎲 Random dynamics","rd",()=>act("rDyn"))},
()=>{group("form","Form and passes",false,"b")},
()=>{tgl("form","buildup","Build-up");tgl("form","endI","End on the tonic");tgl("form","stinger","Stinger")},
()=>{tgl("form","ppdrum","New drums each pass");tgl("form","ppbass","New bass each pass");tgl("form","ppstrum","New strum each pass");tgl("form","ppmel","New melody each pass")},
()=>{sel("form","breakn","Breakdown every");sel("form","solon","Lead spot every");sel("form","stopn","Stop-time every")},
()=>{rng("form","ramp","Tempo change per pass");rng("form","rampcap","Ramp limit");rng("form","drift","Tempo drift");rng("form","rit","Slow last bar")},
()=>{group("harm","Harmony",false,"b")},
()=>{sel("harm","sevenths","Add 7ths");sel("harm","susx","Suspend plain chords");tgl("harm","ninths","Upgrade to 9ths")},
()=>{rng("harm","tritone","Tritone substitution");rng("harm","relswap","Relative swap");rng("harm","colour","Chord colour")},
()=>{[["reverse","Backwards"],["pedal","Pedal bass"],["bassfifth","Bass to the fifth"],["power","Power chords"],["dom7all","Dominant 7ths"],["min7all","Minor 7ths"]].forEach(([k,t])=>tgl("harm",k,t))},
()=>{rng("harm","xpose","Key change step");sel("harm","xposeEvery","Every")},
()=>{btn("harm","⟳ Rotate the chords","rot",()=>act("rotUp"));btn("harm","⇄ Reverse the chords","rev",()=>act("revChords"))},
()=>{group("rnd","Randomizers",false,"b")},
()=>{[["randprog","🎲 Progression"],["randkey","🎲 Key"],["randdrum","🎲 Drums"],["randbass","🎲 Bass"],["randsound","🎲 Sounds"],["randstrum","🎲 Strum"],["randmel","🎲 Melody"],["surprise","✨ Surprise me"]].forEach(([a,t])=>btn("rnd",t,"r-"+a,()=>act(a)))},
()=>{tgl("rnd","lock","Use locks")},
()=>{sel("rnd","gen","Generator");btn("rnd","Use generator","gen",()=>act("gen"))},
()=>{group("trk","Track shortcuts",false,"b")},
()=>{[["drumsOnly","🥁 Drums only"],["unmute","🔊 Unmute all"],["soloNext","🎯 Solo next track"],["rMix","🎛 Random mix"]].forEach(([a,t])=>btn("trk",t,"t-"+a,()=>act(a)))},
()=>{group("disp","Displays",false,"b")},
()=>{[["bigchord","Big chord"],["nextchord","Next chord"],["roman","Roman numerals"],["tones","Chord notes"],["scalehint","Scale to solo with"],["passinfo","Pass and time"],["focus","Focus mode"]].forEach(([k,t])=>tgl("disp",k,t))},
()=>{rng("disp","ov_size","Panel size");sel("disp","ov_pos","Position");sel("disp","ov_col","Colour")},
()=>{group("ses","Sessions and sharing",false,"b")},
()=>{["A","B","C","D"].forEach((s,i)=>{btn("ses","Save "+s,"ss"+i,()=>act("slotSave",i));btn("ses","Load "+s,"sl"+i,()=>act("slotLoad",i))})},
()=>{[["copyChart","📋 Chord chart"],["copyRn","📋 Roman numerals"],["copyBand","📋 Band summary"],["jexp","📋 Settings text"],["share","🔗 Share link"]].forEach(([a,t])=>btn("ses",t,"c-"+a,()=>act(a)))},
()=>{line("ses",()=>{const n=real("#j5log");return n?n.textContent:""});btn("ses","📊 Practice stats","stats",()=>act("stats"))},
()=>{btn("ses","↺ Reset all options","reset",()=>{if(confirm("Reset all Jam Band 5 options?"))act("reset")});btn("ses","↺ Reset the new options","clr2",()=>{if(confirm("Reset the second batch of options?"))act("clr2")})},
()=>{sq=el("input");sq.type="search";sq.placeholder="Search the 188 options";sq.setAttribute("aria-label","Search options");sq.oninput=ev=>{ev.stopPropagation();const r=real("[data-xi=j5q]");if(r)fire(r,sq.value)};sq.onkeydown=ev=>ev.stopPropagation();G.ses.append(sq)},
()=>{group("mine","My mixes",false,"b")},
()=>{nm=el("input");nm.type="text";nm.placeholder="Name, e.g. Slow blues";nm.setAttribute("aria-label","Mix name");nm.onkeydown=ev=>ev.stopPropagation();G.mine.append(nm);btn("mine","Save as…","savenm",()=>{const n=nm.value.trim();if(!n)return say("Type a name first");o.sets[n]=snap();save();run();ls.value=n;nm.value="";say("Saved “"+n+"”")})},
()=>{ls=el("select");ls.setAttribute("aria-label","Saved mixes");G.mine.append(ls);btn("mine","Use","loadnm",()=>{const s=o.sets[ls.value];if(!s)return say("Pick a saved mix");apply(s);say("Using “"+ls.value+"”")});btn("mine","Delete","delnm",()=>{if(ls.value&&confirm("Delete “"+ls.value+"”?")){delete o.sets[ls.value];save()}});btn("mine","Save to file","file",()=>download(JSON.stringify(snap(),null,1),"jam-band-mix.json","application/json"));const f=el("input","mrg-gone");f.type="file";f.accept=".json";G.mine.append(f);btn("mine","Load from file","loadf",()=>f.click());f.onchange=ev=>{ev.stopPropagation();const x=f.files[0];if(x)x.text().then(t=>{const d=JSON.parse(t);if(!d||typeof d!=="object"||!Object.keys(d).length)throw 0;apply(d);say("Mix loaded")}).catch(()=>say("That file is not a Jam Band mix"))};repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(ls.dataset.k!==k){ls.dataset.k=k;ls.replaceChildren(...Object.keys(o.sets).map(n=>new Option(n,n)))}})},
()=>{group("view","Look",false,"b")},
()=>{tog("view","Large buttons","big","big");tog("view","Compact","compact","compact");tog("view","High contrast","hc","hc");btn("view","Reset the look","rlook",()=>{o.big=false;o.compact=false;o.hc=false;save()})},
()=>{group("help","Help",false,"b");G.help.append(el("p","","These controls copy the options below, so both always agree. Open a group of options below for the full list of 188."));G.help.append(el("p","","Ready-made feels set several sliders at once. My mixes remembers every option under a name you choose."))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey||ev.altKey)return;const k=ev.key.toLowerCase();if(k==="j")pb.click();else if(ev.key==="[")act("nudge",-1);else if(ev.key==="]")act("nudge",1);else if(k==="u")act("undo");else if(k==="r")act("redo")});const ul=el("ul");[["J","Play or stop"],["[ and ]","Tempo down or up by 1"],["U and R","Undo or redo"]].forEach(([k,t])=>ul.append(el("li","",k+": "+t)));G.help.append(ul)},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>{const n=real("#j5cnt");const m=n&&/(\d+) in use/.exec(n.textContent);txt(bd,m?" · "+m[1]+" in use":"")})},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{["big","compact","hc"].forEach(k=>card.classList.toggle("mrg-"+k,!!o[k]))})},
()=>{repeat.push(()=>{const b=real("[data-x=jbPlay]"),on=!!(b&&/Stop|■/.test(b.textContent));if(lastPlay!==null&&on!==lastPlay)say(on?"Playing":"Stopped");lastPlay=on})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('jamband5 step',i+1,e)}});
  pn.prepend(msg);card.querySelector('#j5Body').before(pn);
  card.addEventListener('click',()=>later(),true);card.addEventListener('change',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},500);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
