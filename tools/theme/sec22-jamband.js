/* Section 22: Jam Band. Each step is one numbered improvement; the quick controls drive the app's own Jam Band settings. */
(()=>{
 function start(){
  const card=document.getElementById('jamband');if(!card||!card.querySelector('#jbBody')||!card.querySelector('[data-xi=jb][data-k=bpm]')){return setTimeout(start,300)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},sets:{},recent:[],mix:null};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.jamq')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.jamq',JSON.stringify(o))}catch(e){}};
  const PROGS=[["I \u2013 IV \u2013 V \u2013 I", "C F G C"], ["I \u2013 V \u2013 vi \u2013 IV", "C G Am F"], ["ii \u2013 V \u2013 I", "Dm G C C"], ["12-bar blues", "C C C C F F C C G F C G"], ["50s doo-wop", "C Am F G"], ["Minor: i \u2013 VI \u2013 VII", "Am F G Am"], ["Andalusian", "Am G F E"], ["Pachelbel", "C G Am Em F C F G"]];
  const pn=el('div','mrg-jq'),msg=el('p','mrg-msg'),G={},repeat=[],undo=[];msg.setAttribute('role','status');
  let m,t,pb,tb,ks,pt,rc,bs,so,nm,ls,sl,taps=[],lastOn=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...card.querySelectorAll(s)].find(n=>!pn.contains(n));
  const q=k=>pn.querySelector('[data-m="'+k+'"]');
  const fire=(n,v)=>{if(typeof v==='boolean'){if(n.checked!==v)n.click();return}n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const clickReal=s=>{const b=real(s);if(b)b.click();else say('That control is not available yet')};
  const bpm=()=>{const r=real('[data-xi=jb][data-k=bpm]');return r?+r.value||100:100};
  const rem=()=>{undo.push(snap());if(undo.length>20)undo.shift()};
  function setBpm(v){rem();const r=real('[data-xi=jb][data-k=bpm]');if(r)fire(r,String(Math.max(30,Math.min(300,Math.round(v)))))}
  const snap=()=>{const g=k=>real('[data-xi=jb][data-k='+k+']'),ts=real('[data-xi=jbTS]'),tx=real('#jbTxt');return{bpm:bpm(),key:g('key')&&g('key').value,cb:g('cb')&&g('cb').value,ts:ts&&ts.value,count:g('count')&&g('count').checked,swing:g('swing')&&g('swing').checked,loop:g('loop')&&g('loop').checked,prog:tx&&tx.value}};
  function apply(d){const g=k=>real('[data-xi=jb][data-k='+k+']');if(d.bpm!=null)fire(g('bpm'),String(d.bpm));if(d.key!=null&&g('key'))fire(g('key'),d.key);if(d.cb!=null&&g('cb'))fire(g('cb'),d.cb);const ts=real('[data-xi=jbTS]');if(d.ts&&ts)fire(ts,d.ts);['count','swing','loop'].forEach(k=>{if(d[k]!=null&&g(k))fire(g(k),!!d[k])});if(d.prog)useProg(d.prog,true);later()}
  function useProg(v,quiet){v=(v||'').trim();if(!v)return say('Type some chords first');const r=real('#jbTxt');if(!r)return;if(!quiet)rem();fire(r,v);pt&&(pt.value=v);setTimeout(()=>{clickReal('[data-x=jbApply]');o.recent=[v,...o.recent.filter(x=>x!==v)].slice(0,8);save();later()},60)}
  const summary=()=>{const s=snap(),k=real('[data-xi=jb][data-k=key]');return 'Jam Band\nTempo: '+s.bpm+' BPM\nKey: '+(k&&k.selectedOptions[0]?k.selectedOptions[0].text:'')+'\nTime signature: '+s.ts+'\nBeats per chord: '+s.cb+'\nProgression: '+(s.prog||'')};
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function group(k,title,open,where){if(where==='a'){const body=el('div','mrg-body');pn.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);pn.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function sw(k,t){const w=el('label','mrg-wide'),i=el('input');i.type='checkbox';i.onchange=ev=>{ev.stopPropagation();rem();const r=real('[data-xi=jb][data-k='+k+']');if(r)fire(r,i.checked)};w.append(i,document.createTextNode(t));G.play.append(w);repeat.push(()=>{const r=real('[data-xi=jb][data-k='+k+']');if(r&&i.checked!==r.checked)i.checked=r.checked})}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('jamq',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,80)}
  const steps=[
()=>{group("play","Quick controls",true,"a")},
()=>{pb=btn("play","▶ Play","play",()=>{const b=real("#jbPlay");if(b)b.click();else say("Play is not available yet")});repeat.push(()=>{const b=real("#jbPlay"),on=b&&/Stop|Pause|■/.test(b.textContent);txt(pb,on?"■ Stop":"▶ Play");set(pb,"aria-pressed",String(!!on))})},
()=>{line("play",()=>{const f=real("[data-xi=jb][data-k=key]"),ts=real("[data-xi=jbTS]"),cb=real("[data-xi=jb][data-k=cb]");return bpm()+" BPM · key "+(f&&f.selectedOptions[0]?f.selectedOptions[0].text:"")+" · "+(ts?ts.value:"")+" · "+(cb?cb.value:"")+" beats per chord"})},
()=>{tb=el("input");tb.type="number";tb.min=30;tb.max=300;tb.setAttribute("aria-label","Tempo in BPM");tb.onchange=ev=>{ev.stopPropagation();setBpm(+tb.value)};tb.oninput=ev=>ev.stopPropagation();G.play.append(tb);repeat.push(()=>{if(document.activeElement!==tb&&tb.value!==String(bpm()))tb.value=bpm()})},
()=>{[[-5,"−5"],[-1,"−1"],[1,"+1"],[5,"+5"]].forEach(([d,t])=>btn("play",t,"bpm"+d,()=>setBpm(bpm()+d)))},
()=>{[[60,"Slow 60"],[80,"Easy 80"],[100,"Medium 100"],[120,"Brisk 120"],[140,"Fast 140"],[160,"Very fast 160"]].forEach(([v,t])=>btn("play",t,"bp"+v,()=>setBpm(v)))},
()=>{btn("play","10% slower","slow",()=>setBpm(Math.round(bpm()*.9)));btn("play","10% faster","fast",()=>setBpm(Math.round(bpm()*1.1)))},
()=>{btn("play","Tap tempo","tap",()=>{const n=Date.now();taps=taps.filter(x=>n-x<2500);taps.push(n);if(taps.length>=3){const d=[];for(let i=1;i<taps.length;i++)d.push(taps[i]-taps[i-1]);setBpm(Math.round(60000/(d.reduce((a,b)=>a+b)/d.length)))}else say("Keep tapping")})},
()=>{line("play",()=>{const b=bpm();return [[40,"Largo"],[60,"Adagio"],[76,"Andante"],[108,"Moderato"],[120,"Allegro"],[168,"Vivace"],[999,"Presto"]].find(x=>b<x[0])[1]})},
()=>{ks=el("select");ks.setAttribute("aria-label","Key");ks.onchange=ev=>{ev.stopPropagation();rem();const r=real("[data-xi=jb][data-k=key]");if(r)fire(r,ks.value)};G.play.append(ks);repeat.push(()=>{const r=real("[data-xi=jb][data-k=key]");if(!r)return;const k=[...r.options].map(x=>x.value).join();if(ks.dataset.k!==k){ks.dataset.k=k;ks.replaceChildren(...[...r.options].map(x=>new Option(x.text,x.value)))}if(ks.value!==r.value)ks.value=r.value})},
()=>{btn("play","♭ Key down","kd",()=>{rem();clickReal("[data-x=jbKeyStep][data-d=\"-1\"]")});btn("play","♯ Key up","ku",()=>{rem();clickReal("[data-x=jbKeyStep][data-d=\"1\"]")})},
()=>{["3/4","4/4","6/8","5/4","7/8"].forEach(v=>btn("play",v,"ts"+v,()=>{rem();const s=real("[data-xi=jbTS]");if(s)fire(s,v)}))},
()=>{[1,2,4,8].forEach(v=>btn("play",v+(v===1?" beat":" beats")+" per chord","cb"+v,()=>{rem();const s=real("[data-xi=jb][data-k=cb]");if(s)fire(s,String(v))}))},
()=>{sw("count","Count-in")},
()=>{sw("swing","Swing")},
()=>{sw("loop","Loop")},
()=>{repeat.push(()=>{const ts=real("[data-xi=jbTS]"),cb=real("[data-xi=jb][data-k=cb]");[...pn.querySelectorAll("[data-m^=ts]")].forEach(b=>set(b,"aria-pressed",String(ts&&b.dataset.m==="ts"+ts.value)));[...pn.querySelectorAll("[data-m^=cb]")].forEach(b=>set(b,"aria-pressed",String(cb&&b.dataset.m==="cb"+cb.value)));[...pn.querySelectorAll("[data-m^=bp]")].forEach(b=>set(b,"aria-pressed",String(b.dataset.m==="bp"+bpm())))})},
()=>{btn("play","Back to basics","basics",()=>{rem();setBpm(100);const k=real("[data-xi=jb][data-k=key]");if(k)fire(k,"-1");const ts=real("[data-xi=jbTS]");if(ts)fire(ts,"4/4");const cb=real("[data-xi=jb][data-k=cb]");if(cb)fire(cb,"4");say("Basics restored")})},
()=>{btn("play","↶ Undo","undo",()=>{const u=undo.pop();if(!u)return say("Nothing to undo");apply(u);say("Undone")})},
()=>{group("prog","Progression",true,"b")},
()=>{pt=el("input");pt.type="text";pt.placeholder="Type chords, e.g. C F G C";pt.setAttribute("aria-label","Progression chords");pt.onkeydown=ev=>{if(ev.key==="Enter"){ev.preventDefault();useProg(pt.value)}};pt.oninput=ev=>ev.stopPropagation();G.prog.append(pt);repeat.push(()=>{const r=real("#jbTxt");if(r&&document.activeElement!==pt&&!pt.dataset.t){pt.value=r.value;pt.dataset.t=1}})},
()=>{btn("prog","Use this","use",()=>useProg(pt.value))},
()=>{PROGS.forEach(([n,v])=>btn("prog",n,"p-"+n,()=>{pt.value=v;useProg(v)}))},
()=>{btn("prog","🎲 Random progression","prand",()=>{clickReal("[data-x=jbRand]");setTimeout(()=>{const r=real("#jbTxt");if(r){pt.value=r.value}},200)})},
()=>{btn("prog","Copy progression","pcopy",()=>copy(pt.value||(real("#jbTxt")||{}).value||""))},
()=>{rc=el("div","mrg-cat");G.prog.append(rc);repeat.push(()=>{const k=o.recent.join("|");if(rc.dataset.k===k)return;rc.dataset.k=k;rc.replaceChildren(...o.recent.map(v=>{const b=el("button","",v);b.type="button";b.onclick=ev=>{ev.stopPropagation();pt.value=v;useProg(v)};return b}))})},
()=>{G.prog.append(el("p","mrg-hint","Write chord names separated by spaces: C Am F G7. Add m for minor, 7 for seventh. One chord lasts the “beats per chord” you chose."))},
()=>{group("demo","Demos and bands",false,"b")},
()=>{line("demo",()=>{const b=real("[data-x=x28pick]");return b?b.textContent.replace(/\s*\(\d+\)\s*▾?/,"").trim():""})},
()=>{btn("demo","◀ Previous demo","dprev",()=>{rem();clickReal("[data-x=x28prev]")});btn("demo","Next demo ▶","dnext",()=>{rem();clickReal("[data-x=x28next]")});btn("demo","🎲 Random demo","drand",()=>{rem();clickReal("[data-x=x28rand]")})},
()=>{btn("demo","🎼 Browse all demos…","dpick",()=>clickReal("[data-x=x28pick]"))},
()=>{bs=el("select");bs.setAttribute("aria-label","Band setup");bs.onchange=ev=>{ev.stopPropagation();rem();const r=real("[data-xi=jbBand]");if(r)fire(r,bs.value)};G.demo.append(bs);repeat.push(()=>{const r=real("[data-xi=jbBand]");if(!r)return;r.dispatchEvent(new Event("pointerdown",{bubbles:true}));const k=r.options.length+"";if(bs.dataset.k!==k){bs.dataset.k=k;bs.replaceChildren(...[...r.options].map(x=>new Option(x.text,x.value)))}if(bs.value!==r.value)bs.value=r.value})},
()=>{btn("demo","🎲 Random band","brand",()=>{rem();const r=real("[data-xi=jbBand]");if(!r)return;r.dispatchEvent(new Event("pointerdown",{bubbles:true}));const l=[...r.options].filter(x=>x.value!=="");if(l.length)fire(r,l[Math.floor(Math.random()*l.length)].value)})},
()=>{group("mix","Mix",false,"b")},
()=>{line("mix",()=>{const s=document.querySelector("#jamband .mrg-mix>summary");return s?s.textContent.replace("🎚 ",""):""})},
()=>{so=el("select");so.setAttribute("aria-label","Solo one instrument");G.mix.append(so);repeat.push(()=>{const rows=[...document.querySelectorAll("#jamband .mrg-mixrow")];const k=rows.map(r=>r.dataset.inst).join();if(so.dataset.k!==k){so.dataset.k=k;so.replaceChildren(...rows.map(r=>new Option(r.querySelector("span").textContent,r.dataset.inst)))}})},
()=>{btn("mix","Solo it","solo",()=>{const rows=[...document.querySelectorAll("#jamband .mrg-mixrow")];if(!rows.length)return;o.mix=rows.map(r=>r.querySelector("input[type=checkbox]").checked);rows.forEach(r=>{const cb=r.querySelector("input[type=checkbox]");if(cb.checked!==(r.dataset.inst===so.value))cb.click()});say("Only "+so.selectedOptions[0].text+" is playing")});btn("mix","Restore the mix","unsolo",()=>{const rows=[...document.querySelectorAll("#jamband .mrg-mixrow")];if(!o.mix)return say("Nothing to restore");rows.forEach((r,i)=>{const cb=r.querySelector("input[type=checkbox]");if(cb.checked!==!!o.mix[i])cb.click()});o.mix=null})},
()=>{btn("mix","Drums and bass only","db",()=>{const b=[...document.querySelectorAll("#jamband .mrg-mixbtn button")].find(x=>/Drums and bass/.test(x.textContent));b?b.click():say("Not available")})},
()=>{group("exp","Export and share",false,"b")},
()=>{[["mp4","🎬 Video"],["gif","🖼 GIF"],["mp3","🎵 MP3"]].forEach(([k,t])=>btn("exp",t,"x-"+k,()=>clickReal("[data-mrgopen=\""+k+"\"]")))},
()=>{[["[data-x=x17Open]","📼 Export audio / video"],["[data-x=bx19Open]","📦 Export all demos"],["[data-l46o=open]","🎚 Open in Studio"],["[data-x=s14Open]","🔊 Playback lab"],["[data-x=jb6Open]","🎛 Jam extras"]].forEach(([s,t],i)=>btn("exp",t,"e"+i,()=>clickReal(s)))},
()=>{btn("exp","Save jam","save",()=>clickReal("[data-x=jbSave]"))},
()=>{btn("exp","Copy jam summary","sum",()=>copy(summary()))},
()=>{group("mine","My jam settings",false,"b")},
()=>{nm=el("input");nm.type="text";nm.placeholder="Name, e.g. Slow blues";nm.setAttribute("aria-label","Settings name");G.mine.append(nm);btn("mine","Save as…","savenm",()=>{const n=nm.value.trim();if(!n)return say("Type a name first");o.sets[n]=snap();save();nm.value="";say("Saved “"+n+"”")})},
()=>{ls=el("select");ls.setAttribute("aria-label","Saved settings");G.mine.append(ls);btn("mine","Use","loadnm",()=>{const s=o.sets[ls.value];if(!s)return say("Pick a saved set-up");rem();apply(s);say("Using “"+ls.value+"”")});btn("mine","Delete","delnm",()=>{if(ls.value&&confirm("Delete “"+ls.value+"”?")){delete o.sets[ls.value];save()}});repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(ls.dataset.k!==k){ls.dataset.k=k;ls.replaceChildren(...Object.keys(o.sets).map(n=>new Option(n,n)))}})},
()=>{btn("mine","Save to file","file",()=>download(JSON.stringify(snap(),null,1),"jam-settings.json","application/json"))},
()=>{const f=el("input","mrg-gone");f.type="file";f.accept=".json";G.mine.append(f);btn("mine","Load from file","loadf",()=>f.click());f.onchange=ev=>{ev.stopPropagation();const x=f.files[0];if(x)x.text().then(t=>{const d=JSON.parse(t);if(!d||d.bpm==null)throw 0;rem();apply(d);say("Settings loaded")}).catch(()=>say("That file is not jam settings"))}},
()=>{group("help","Help",false,"b")},
()=>{G.help.append(el("p","","These buttons change the same settings as the options below. Nothing is lost: use Undo, or open the groups underneath for every detail."))},
()=>{G.help.append(el("p","","Tempo is beats per minute. Key moves the whole band up or down. Main key means the key your progression was written in."))},
()=>{G.help.append(el("p","","Solo plays one instrument so you can hear it alone. Restore the mix puts everything back the way it was."))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey)return;const k=ev.key.toLowerCase();if(k==="p"){pb.click()}if(ev.key==="-")setBpm(bpm()-1);if(ev.key==="=")setBpm(bpm()+1);if(k==="r")q("prand").click()})},
()=>{const ks_=el("ul");[["P","Play or stop"],["- and =","Tempo down or up by 1"],["R","Random progression"]].forEach(([k,t])=>ks_.append(el("li","",k+": "+t)));G.help.append(ks_)},
()=>{btn("help","Reset panel settings","reset",()=>{o.sets={};o.recent=[];save();say("Panel settings reset")})},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>txt(bd," · "+bpm()+" BPM"))},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{const b=real("#jbPlay"),on=!!(b&&/Stop|Pause|■/.test(b.textContent));if(lastOn!==null&&on!==lastOn)say(on?"Playing":"Stopped");lastOn=on})},
()=>{sl=el("input");sl.type="range";sl.min=40;sl.max=220;sl.setAttribute("aria-label","Tempo slider");sl.oninput=ev=>{ev.stopPropagation();const r=real("[data-xi=jb][data-k=bpm]");if(r)fire(r,sl.value)};sl.onchange=ev=>ev.stopPropagation();G.play.append(sl);repeat.push(()=>{if(document.activeElement!==sl&&sl.value!==String(bpm()))sl.value=bpm()})},
()=>{btn("play","Half time","half",()=>setBpm(bpm()/2));btn("play","Double time","dbl",()=>setBpm(bpm()*2))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea"))return;if(ev.key==="_")setBpm(bpm()-5);if(ev.key==="+")setBpm(bpm()+5)})},
()=>{line("prog",()=>{const r=real("#jbTxt");return r&&r.value?"Chords: "+r.value.trim().split(/\s+/).join(" → "):""})},
()=>{line("prog",()=>{const r=real("#jbTxt"),cb=real("[data-xi=jb][data-k=cb]");if(!r||!cb)return "";const n=r.value.trim().split(/\s+/).filter(Boolean).length,s=Math.round(n*(+cb.value)*60/bpm());return n+" chords, about "+s+" seconds per pass"})},
()=>{btn("prog","Clear","pclr",()=>{pt.value="";pt.focus()})},
()=>{btn("prog","Reset to I – IV – V – I","preset0",()=>{pt.value="C F G C";useProg("C F G C")})},
()=>{btn("exp","⊞ Show all options below","allopt",()=>clickReal("[data-x=bk23Mode]"))},
()=>{repeat.push(()=>{const s=card.querySelector(":scope>summary");if(s&&!s.title)s.title="Quick controls are inside this card"})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('jamq step',i+1,e)}});
  pn.prepend(msg);card.querySelector('#jbBody').before(pn);
  card.addEventListener('click',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},700);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
