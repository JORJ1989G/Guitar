/* Section 24: Jam Strip. Each step is one numbered improvement; the quick controls drive the app's own Jam Strip and Jam Band. */
(()=>{
 function start(){
  const card=document.getElementById('jamstrip');if(!card||!card.querySelector('#jsBody')||!document.querySelector('[data-xi=jb][data-k=bpm]')){return setTimeout(start,400)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},sets:{},speak:false,size:'M',cols:'auto',chordsonly:false,nonums:false,pin:false,follow:false,hc:false};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.jamstrip')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.jamstrip',JSON.stringify(o))}catch(e){}later()};
  const pn=el('div','mrg-jp'),msg=el('p','mrg-msg'),G={},repeat=[];msg.setAttribute('role','status');
  let m,t,pb,bigc,tb,wh,fw,fwi,jm,nm,ls,bd2,taps=[],lastSpoken='',lastOn=null,lastPlay=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...document.querySelectorAll(s)].find(n=>!pn.contains(n));
  const q=k=>pn.querySelector('[data-m="'+k+'"]');
  const fire=(n,v)=>{if(typeof v==='boolean'){if(n.checked!==v)n.click();return}n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const clickReal=s=>{const b=real(s);if(b)b.click();else say('That control is not available yet')};
  const bpm=()=>{const r=real('[data-xi=jb][data-k=bpm]');return r?+r.value||100:100};
  function setBpm(v){const r=real('[data-xi=jb][data-k=bpm]');if(r)fire(r,String(Math.max(30,Math.min(300,Math.round(v)))))}
  function stepWho(d){const s=real('[data-xi=jsWho]');if(!s)return;const n=s.options.length;fire(s,s.options[(s.selectedIndex+d+n)%n].value)}
  const snap=()=>({look:{size:o.size,cols:o.cols,chordsonly:o.chordsonly,nonums:o.nonums,pin:o.pin,follow:o.follow,hc:o.hc},bpm:bpm()});
  function chordsText(withStrums){const g=real('#jsGrid');if(!g)return '';const cs=[...g.querySelectorAll('.jsc')].map(c=>{const n=c.querySelector('.jsn').firstChild.textContent.trim();if(!withStrums)return n;return n+': '+[...c.querySelectorAll('.jsb')].map(b=>[...b.querySelectorAll('.jss i')].map(i=>i.textContent).join('')).join(' | ')});return withStrums?cs.join('\n'):cs.join(' | ')}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function group(k,title,open,where){if(where==='a'){const body=el('div','mrg-body');pn.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);pn.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function sw(k,tx){const w=el('label','mrg-wide'),i=el('input');i.type='checkbox';i.onchange=ev=>{ev.stopPropagation();const r=real('[data-xi=jb][data-k='+k+']');if(r)fire(r,i.checked)};w.append(i,document.createTextNode(tx));G.play.append(w);repeat.push(()=>{const r=real('[data-xi=jb][data-k='+k+']');if(r&&i.checked!==r.checked)i.checked=r.checked})}
  function tog(g,label,k,key,inv){const b=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(b,'aria-pressed',String(!!o[key])));return b}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('jamstrip',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
()=>{group("play","Quick controls",true,"a")},
()=>{pb=btn("play","▶ Play","play",()=>clickReal("[data-x=jbPlay]"));repeat.push(()=>{const b=real("[data-x=jbPlay]"),on=b&&/Stop|■/.test(b.textContent);txt(pb,on?"■ Stop":"▶ Play");set(pb,"aria-pressed",String(!!on))})},
()=>{bigc=el("div","mrg-bigchord");bigc.setAttribute("aria-live","off");G.play.append(bigc);repeat.push(()=>{const b=real("#jsBig");txt(bigc,b?b.textContent:"–")})},
()=>{line("play",()=>{const n=real("#jsNow2");return n?n.textContent:""})},
()=>{line("play",()=>{const n=real("#jsNext");return n?n.textContent:""})},
()=>{tb=el("input");tb.type="number";tb.min=30;tb.max=300;tb.setAttribute("aria-label","Tempo in BPM");tb.onchange=ev=>{ev.stopPropagation();setBpm(+tb.value)};tb.oninput=ev=>ev.stopPropagation();G.play.append(tb);repeat.push(()=>{if(document.activeElement!==tb&&tb.value!==String(bpm()))tb.value=bpm()})},
()=>{btn("play","−5","b-5",()=>setBpm(bpm()-5));btn("play","+5","b+5",()=>setBpm(bpm()+5))},
()=>{[60,80,100,120,140].forEach(v=>btn("play",String(v),"bp"+v,()=>setBpm(v)))},
()=>{btn("play","♭ Key down","kd",()=>clickReal("[data-x=jbKeyStep][data-d=\"-1\"]"));btn("play","♯ Key up","ku",()=>clickReal("[data-x=jbKeyStep][data-d=\"1\"]"))},
()=>{sw("count","Count-in")},
()=>{sw("swing","Swing")},
()=>{sw("loop","Loop")},
()=>{wh=el("div","mrg-cat");G.play.append(wh);repeat.push(()=>{const s=real("[data-xi=jsWho]");if(!s)return;const k=[...s.options].map(x=>x.value+x.text).join("|");if(wh.dataset.k!==k){wh.dataset.k=k;wh.replaceChildren(...[...s.options].map(x=>{const b=el("button","",x.value==="auto"?"First on":x.text);b.type="button";b.dataset.v=x.value;b.onclick=ev=>{ev.stopPropagation();const r=real("[data-xi=jsWho]");if(r)fire(r,x.value);later()};return b}))}[...wh.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.v===s.value)))})},
()=>{btn("play","◀ Previous instrument","wprev",()=>stepWho(-1));btn("play","Next instrument ▶","wnext",()=>stepWho(1))},
()=>{fw=el("label","mrg-wide");fwi=el("input");fwi.type="checkbox";fwi.onchange=ev=>{ev.stopPropagation();const r=real("[data-xi=jb][data-k=follow]");if(r)fire(r,fwi.checked)};fw.append(fwi,document.createTextNode("Show the playing chord on the other diagrams"));G.play.append(fw);repeat.push(()=>{const r=real("[data-xi=jb][data-k=follow]");if(r&&fwi.checked!==r.checked)fwi.checked=r.checked})},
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
()=>{[["video","▶ Video / GIF / MP4"],["svg","SVG"],["png","PNG"],["pdf","PDF"],["docx","DOCX"]].forEach(([f,t])=>btn("exp",t,"x-"+f,()=>clickReal("[data-x=jsEx][data-f="+f+"]")))},
()=>{btn("exp","Copy chords","cpc",()=>copy(chordsText(false)))},
()=>{btn("exp","Copy chords and strums","cps",()=>copy(chordsText(true)))},
()=>{btn("exp","Save as text file","txt",()=>download(chordsText(true),"jam-strip.txt","text/plain"))},
()=>{line("exp",()=>{const g=real("#jsGrid");if(!g)return "";const n=g.querySelectorAll(".jsc").length,b=g.querySelectorAll(".jsb").length;return n+" chords, "+b+" beats, about "+Math.round(b*60/bpm())+" seconds per pass at "+bpm()+" BPM"})},
()=>{G.exp.append(el("p","mrg-hint","↓ down strum · ↑ up strum · × muted · • arpeggio note · ■ note · - nothing"))},
()=>{jm=el("div","mrg-cat");G.exp.append(jm);repeat.push(()=>{const g=real("#jsGrid");const names=g?[...new Set([...g.querySelectorAll(".jsc .jsn")].map(n=>n.firstChild.textContent.trim()))]:[];const k=names.join("|");if(jm.dataset.k===k)return;jm.dataset.k=k;jm.replaceChildren(...names.map(n=>{const b=el("button","","Go to "+n);b.type="button";b.onclick=ev=>{ev.stopPropagation();const t=[...real("#jsGrid").querySelectorAll(".jsc")].find(c=>c.querySelector(".jsn").firstChild.textContent.trim()===n);t&&t.scrollIntoView({block:"center",behavior:"smooth"})};return b}))})},
()=>{group("mine","My views",false,"b")},
()=>{nm=el("input");nm.type="text";nm.placeholder="Name, e.g. Stage view";nm.setAttribute("aria-label","View name");G.mine.append(nm);btn("mine","Save as…","savenm",()=>{const n=nm.value.trim();if(!n)return say("Type a name first");o.sets[n]=snap();save();nm.value="";say("Saved “"+n+"”")})},
()=>{ls=el("select");ls.setAttribute("aria-label","Saved views");G.mine.append(ls);btn("mine","Use","loadnm",()=>{const s=o.sets[ls.value];if(!s)return say("Pick a saved view");Object.assign(o,s.look);if(s.bpm)setBpm(s.bpm);save();say("Using “"+ls.value+"”")});btn("mine","Delete","delnm",()=>{if(ls.value&&confirm("Delete “"+ls.value+"”?")){delete o.sets[ls.value];save()}});repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(ls.dataset.k!==k){ls.dataset.k=k;ls.replaceChildren(...Object.keys(o.sets).map(n=>new Option(n,n)))}})},
()=>{btn("mine","Save to file","file",()=>download(JSON.stringify(snap(),null,1),"jam-strip-view.json","application/json"));const f=el("input","mrg-gone");f.type="file";f.accept=".json";G.mine.append(f);btn("mine","Load from file","loadf",()=>f.click());f.onchange=ev=>{ev.stopPropagation();const x=f.files[0];if(x)x.text().then(t=>{const d=JSON.parse(t);if(!d||!d.look)throw 0;Object.assign(o,d.look);if(d.bpm)setBpm(d.bpm);save();say("View loaded")}).catch(()=>say("That file is not a Jam Strip view"))}},
()=>{group("help","Help",false,"b")},
()=>{G.help.append(el("p","","Each box is one chord. The small marks under it show how to strum each beat. While the band plays, the current chord, beat and strum light up."))},
()=>{G.help.append(el("p","","Choose which instrument’s strums to show. “First on” picks the first instrument that is switched on in the Jam Band."))},
()=>{G.help.append(el("p","","Pick a bigger size to read from far away. Chords only hides the strum marks. High contrast helps on a dark stage."))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey)return;const k=ev.key.toLowerCase(),Z=["S","M","L","XL"];if(k==="p")pb.click();if(k==="c"){o.chordsonly=!o.chordsonly;save();later()}if(ev.key==="+"||ev.key==="="){o.size=Z[Math.min(3,Z.indexOf(o.size)+1)];save();later()}if(ev.key==="-"){o.size=Z[Math.max(0,Z.indexOf(o.size)-1)];save();later()}if(k==="f")q("fs").click();if(ev.key==="[")stepWho(-1);if(ev.key==="]")stepWho(1)})},
()=>{const ks_=el("ul");[["P","Play or stop"],["C","Chords only on or off"],["+ and -","Bigger or smaller"],["F","Full screen"],["[ and ]","Previous or next instrument"]].forEach(([k,t])=>ks_.append(el("li","",k+": "+t)));G.help.append(ks_)},
()=>{btn("help","Reset panel settings","reset",()=>{o.sets={};save();say("Panel settings reset")})},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>{const b=real("#jsBig");txt(bd,b?" · "+b.textContent:"")})},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{const cl=card.classList;["S","M","L","XL"].forEach(z=>cl.toggle("mrg-z"+z,o.size===z));["auto","2","3","4","6"].forEach(v=>cl.toggle("mrg-c"+v,String(o.cols)===v));["chordsonly","nonums","pin","hc"].forEach(k=>cl.toggle("mrg-"+k,!!o[k]))})},
()=>{repeat.push(()=>{if(!o.follow)return;const on=real("#jsGrid .jsc.on");if(on&&on!==lastOn){lastOn=on;on.scrollIntoView({block:"nearest",behavior:"smooth"})}})},
()=>{repeat.push(()=>{const b=real("[data-x=jbPlay]"),on=!!(b&&/Stop|■/.test(b.textContent));if(lastPlay!==null&&on!==lastPlay)say(on?"Playing":"Stopped");lastPlay=on})},
()=>{repeat.push(()=>{["S","M","L","XL"].forEach(z=>{const b=q("z-"+z);if(b)set(b,"aria-pressed",String(o.size===z))});["auto",2,3,4,6].forEach(v=>{const b=q("c-"+v);if(b)set(b,"aria-pressed",String(String(o.cols)===String(v)))})})},
()=>{line("play",()=>{const b=bpm();return bpm()+" BPM · "+[[40,"Largo"],[60,"Adagio"],[76,"Andante"],[108,"Moderato"],[120,"Allegro"],[168,"Vivace"],[999,"Presto"]].find(x=>b<x[0])[1]})},
()=>{btn("play","10% slower","slow",()=>setBpm(bpm()*.9));btn("play","10% faster","fast",()=>setBpm(bpm()*1.1))},
()=>{btn("play","Half time","half",()=>setBpm(bpm()/2));btn("play","Double time","dbl",()=>setBpm(bpm()*2))},
()=>{btn("play","Tap tempo","tap",()=>{const n=Date.now();taps=taps.filter(x=>n-x<2500);taps.push(n);if(taps.length>=3){const d=[];for(let i=1;i<taps.length;i++)d.push(taps[i]-taps[i-1]);setBpm(Math.round(60000/(d.reduce((a,b)=>a+b)/d.length)))}else say("Keep tapping")})},
()=>{line("play",()=>{const s=real("[data-xi=jsWho]");return s&&s.selectedOptions[0]?"Showing: "+s.selectedOptions[0].text:""})},
()=>{line("play",()=>{const p=[...document.querySelectorAll("#jsBody .mut,#jsBody p,#jsBody div")].find(n=>/^Pattern:/.test(n.textContent.trim())&&n.children.length===0);return p?p.textContent.trim():""})},
()=>{btn("view","Back to the top","top",()=>{card.scrollIntoView({block:"start",behavior:"smooth"})})},
()=>{btn("exp","Copy as table","tbl",()=>{const g=real("#jsGrid");if(!g)return say("Nothing to copy yet");const cs=[...g.querySelectorAll(".jsc")].map(c=>c.querySelector(".jsn").firstChild.textContent.trim());copy("| Chord |\n| --- |\n"+cs.map(x=>"| "+x+" |").join("\n"))})},
()=>{bd2=el("div","mrg-info mrg-dots");bd2.setAttribute("aria-hidden","true");G.play.append(bd2);repeat.push(()=>{const n=real("#jsNow2"),m=n&&/Beat (\d+) of (\d+)/.exec(n.textContent);txt(bd2,m?Array.from({length:+m[2]},(_,i)=>i+1===+m[1]?"●":"○").join(" "):"")})},
()=>{tog("view","Speak chord names","speak","speak");repeat.push(()=>{const b=real("#jsBig");if(!b)return;const v=b.textContent;if(o.speak&&v!==lastSpoken&&real("[data-x=jbPlay]")&&/Stop|■/.test(real("[data-x=jbPlay]").textContent)&&window.speechSynthesis){try{speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(v.replace("♯"," sharp").replace("♭"," flat")))}catch(e){}}lastSpoken=v})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('jamstrip step',i+1,e)}});
  pn.prepend(msg);card.querySelector('#jsBody').before(pn);
  card.addEventListener('click',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},400);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
