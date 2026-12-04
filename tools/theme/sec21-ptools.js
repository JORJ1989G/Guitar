/* Section 21: Practice tools. Each step is one numbered improvement; controls drive the app's own tools. */
(()=>{
 function start(){
  const card=document.getElementById('ptools');if(!card||!card.querySelector('[data-x=ptTab]')||!card.querySelector('#ptoolsBody')){return setTimeout(start,300)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},classic:false,laps:[],pats:[],big:false,ach:'all',ju:''};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.ptools')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.ptools',JSON.stringify(o))}catch(e){}};
  const T=[["timer", "Timers", "A stopwatch and a countdown."], ["routine", "Routines", "Checklists for warm-ups and workouts."], ["journal", "Journal", "A short note for each day."], ["week", "Weekly summary", "Minutes and days this week and last."], ["ach", "Achievements", "13 badges to earn."], ["strum", "Strum editor", "Build and play strumming patterns."], ["tone", "Tone generator", "A steady reference tone."]],NOTES=["C", "D\u266d", "D", "E\u266d", "E", "F", "F\u266f", "G", "A\u266d", "A", "B\u266d", "B"];
  const pA=el('div','mrg-pt mrg-pta'),pB=el('div','mrg-pt mrg-ptb'),msg=el('p','mrg-msg'),G={},repeat=[],seen={sw:'0:00',cd:'10:00'};msg.setAttribute('role','status');
  let m,t,b_,lapl,spl_,tools_;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...card.querySelectorAll(s)].find(n=>!pA.contains(n)&&!pB.contains(n));
  const q=k=>card.querySelector('.mrg-pt [data-m="'+k+'"]');
  const cur=()=>{const t=real('[data-x=ptTab][aria-selected=true]')||real('[data-x=ptTab].on');return t?t.dataset.v:''};
  const fire=(n,v)=>{n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const clickReal=s=>{const b=real(s);if(b)b.click();else say('That control is not available yet')};
  function go(v){const t=real('[data-x=ptTab][data-v="'+v+'"]');if(t){t.click();later()}}
  function onTab(v,fn){if(cur()===v){fn();later();return}go(v);setTimeout(()=>{try{fn()}catch(e){console.warn('ptools',e)}later()},180)}
  function stepT(d){const i=T.findIndex(x=>x[0]===cur());go(T[(i+d+T.length)%T.length][0])}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  const cdv=()=>{const s=real('#x_cdmin');return s?+s.value||10:10};
  function setCd(v,start){onTab('timer',()=>{const s=real('#x_cdmin');if(s)fire(s,v);if(start){const b=real('[data-x=cdGo]');if(b&&/Start/.test(b.textContent))b.click()}})}
  function addJ(text){onTab('journal',()=>{const t=real('#x_jour');if(!t)return;const a=t.selectionStart==null?t.value.length:t.selectionStart;fire(t,t.value.slice(0,a)+text+t.value.slice(a));t.focus();t.selectionStart=t.selectionEnd=a+text.length})}
  function tickAll(on){const n=document.querySelectorAll('#ptPane [data-xi=rtick]').length;for(let i=0;i<n;i++){const b=document.querySelector('#ptPane [data-xi=rtick][data-i="'+i+'"]');if(b&&b.checked!==on)b.click()}}
  const steps_=()=>[...document.querySelectorAll('#ptPane [data-x=spStep]')];
  const st=b=>{const a=b.getAttribute('aria-label')||'';return /down/.test(a)?'d':/up/.test(a)?'u':/mut/.test(a)?'x':'-'};
  const pat=()=>steps_().map(st);
  function setStep(i,w){for(let k=0;k<5;k++){const b=document.querySelector('#ptPane [data-x=spStep][data-i="'+i+'"]');if(!b||st(b)===w)return;b.click()}}
  const allSteps=w=>steps_().forEach((_,i)=>setStep(i,w));
  function stepPre(d){const s=real('#x_spre');if(!s)return;s.dispatchEvent(new Event('pointerdown',{bubbles:true}));s.focus();const n=s.options.length;if(!n)return;let i=d===0?Math.floor(Math.random()*n):(s.selectedIndex+d+n)%n;fire(s,s.options[i].value);say('Preset: '+s.options[i].text)}
  function setTone(i){onTab('tone',()=>{const s=real('#x_tgn');if(s)fire(s,String(i))})}
  function setOct(d){onTab('tone',()=>{const s=real('#x_tgo');if(s)fire(s,String(Math.max(0,Math.min(7,+s.value+d))))})}
  function strTone(x){const n=NOTES.indexOf(x.slice(0,-1)),oc=x.slice(-1);onTab('tone',()=>{const s=real('#x_tgn'),p=real('#x_tgo');if(s)fire(s,String(n));if(p)fire(p,oc);const b=real('[data-x=tgGo]');if(b&&/Play/.test(b.textContent))b.click()})}
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function group(k,title,open,where){const host=where==='a'?pA:pB;if(where==='a'){const body=el('div','mrg-body');host.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);host.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function tbtn(v,n,h){if(!G.tools){G.tools=el('div','mrg-tools');pA.append(G.tools)}const x=el('button','mrg-pre');x.type='button';x.dataset.m='t-'+v;x.append(el('b','',n),el('small','',h));x.onclick=ev=>{ev.stopPropagation();go(v)};G.tools.append(x)}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('ptools',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,80)}
  const steps=[
()=>{T.forEach(([k,n,h])=>tbtn(k,n,h))},
()=>{group("now","Now using",true,"a")},
()=>{line("now",()=>{const d=T.find(x=>x[0]===cur());return d?d[1]+": "+d[2]:""})},
()=>{btn("now","◀ Previous tool","prev",()=>stepT(-1))},
()=>{btn("now","Next tool ▶","next",()=>stepT(1))},
()=>{line("now",()=>{const s=real("#x_sw"),d=real("#x_cd");if(s)seen.sw=s.textContent;if(d)seen.cd=d.textContent;return "Session timer "+seen.sw+" · Countdown "+seen.cd})},
()=>{btn("now","🔍 Big timer view","big",()=>{o.big=!o.big;go("timer");save()})},
()=>{group("tim","Timer helpers",true,"b")},
()=>{[5,10,15,20].forEach(m=>btn("tim",m+" min","cd"+m,()=>setCd(m)))},
()=>{[30,45,60].forEach(m=>btn("tim",m+" min","cd"+m,()=>setCd(m)))},
()=>{btn("tim","−5","cdm",()=>setCd(Math.max(1,cdv()-5)));btn("tim","+5","cdp",()=>setCd(Math.min(180,cdv()+5)))},
()=>{btn("tim","▶ 25-minute focus","focus",()=>{setCd(25,true)})},
()=>{btn("tim","▶ Start / stop countdown","cdgo",()=>onTab("timer",()=>clickReal("[data-x=cdGo]")))},
()=>{btn("tim","▶ Start / pause timer","swgo",()=>onTab("timer",()=>clickReal("[data-x=swGo]")))},
()=>{btn("tim","Add to practice log","swlog",()=>onTab("timer",()=>clickReal("[data-x=swLog]")))},
()=>{btn("tim","⚑ Lap","lap",()=>{const s=real("#x_sw");if(!s)return go("timer");o.laps.push(s.textContent);save()})},
()=>{lapl=el("p","mrg-hint");G.tim.append(lapl);repeat.push(()=>txt(lapl,o.laps.length?"Laps: "+o.laps.join(" · "):"No laps yet"));btn("tim","Copy laps","lapcopy",()=>copy(o.laps.join("\n")||"No laps"));btn("tim","Clear laps","lapclr",()=>{o.laps=[];save()})},
()=>{group("rou","Routine helpers",false,"b")},
()=>{["Warm-up","Scales workout","Chord changes","Ear training","My own list"].forEach((n,i)=>btn("rou",n,"r"+i,()=>onTab("routine",()=>{const s=real("#x_rsel");if(s)fire(s,String(i))})))},
()=>{btn("rou","Tick all","tickall",()=>onTab("routine",()=>tickAll(true)))},
()=>{btn("rou","Untick all","untick",()=>onTab("routine",()=>tickAll(false)))},
()=>{btn("rou","Copy routine","rcopy",()=>onTab("routine",()=>copy([...document.querySelectorAll("#ptPane .x7chk li")].map(l=>(l.querySelector("input").checked?"[x] ":"[ ] ")+l.textContent.trim()).join("\n"))))},
()=>{line("rou",()=>{const l=[...document.querySelectorAll("#ptPane .x7chk li")].find(l=>!l.querySelector("input").checked);return cur()==="routine"?(l?"Next: "+l.textContent.trim():"All done for today"):""})},
()=>{group("jou","Journal helpers",false,"b")},
()=>{["Scale: ","Tempo: "," BPM","Song: ","Next: ","Felt easy: ","Felt hard: "].forEach((t,i)=>btn("jou",t.trim(),"j"+i,()=>addJ(t)))},
()=>{btn("jou","Insert date","jdate",()=>addJ(new Date().toISOString().slice(0,10)+" "))},
()=>{line("jou",()=>{const t=real("#x_jour");return t?t.value.trim().split(/\s+/).filter(Boolean).length+" words":""})},
()=>{btn("jou","Copy entry","jcopy",()=>onTab("journal",()=>{const t=real("#x_jour");copy(t?t.value:"")}))},
()=>{btn("jou","Save entry as file","jfile",()=>onTab("journal",()=>{const t=real("#x_jour");download(t?t.value:"","practice-journal-"+new Date().toISOString().slice(0,10)+".txt","text/plain")}))},
()=>{btn("jou","Clear entry","jclr",()=>onTab("journal",()=>{const t=real("#x_jour");if(!t||!t.value)return;o.ju=t.value;fire(t,"");say("Entry cleared. Undo is available.")}));btn("jou","↶ Undo clear","jundo",()=>onTab("journal",()=>{const t=real("#x_jour");if(t&&o.ju){fire(t,o.ju);o.ju=""}}))},
()=>{group("wk","Summary and badges",false,"b")},
()=>{btn("wk","Copy weekly summary","wcopy",()=>onTab("week",()=>copy([...document.querySelectorAll("#ptPane tr")].map(r=>[...r.children].map(c=>c.textContent.trim()).join(" | ")).join("\n"))))},
()=>{[["all","All badges"],["earned","Earned"],["locked","Locked"]].forEach(([k,t])=>btn("wk",t,"a-"+k,()=>{o.ach=k;save();go("ach")}))},
()=>{group("str","Strum helpers",false,"b")},
()=>{btn("str","◀ Previous preset","sp-",()=>onTab("strum",()=>stepPre(-1)));btn("str","Next preset ▶","sp+",()=>onTab("strum",()=>stepPre(1)))},
()=>{btn("str","🎲 Random preset","sprand",()=>onTab("strum",()=>stepPre(0)))},
()=>{btn("str","▶ Play pattern","spgo",()=>onTab("strum",()=>clickReal("[data-x=spGo]")))},
()=>{btn("str","All down","spd",()=>onTab("strum",()=>allSteps("d")))},
()=>{btn("str","Clear","spc",()=>onTab("strum",()=>allSteps("-")))},
()=>{btn("str","Flip ↓↑","spflip",()=>onTab("strum",()=>{const a=pat().map(x=>x==="d"?"u":x==="u"?"d":x);a.forEach((w,i)=>setStep(i,w))}))},
()=>{btn("str","Reverse","sprev",()=>onTab("strum",()=>{pat().reverse().forEach((w,i)=>setStep(i,w))}))},
()=>{btn("str","Shift ◀","spl",()=>onTab("strum",()=>{const a=pat();a.push(a.shift());a.forEach((w,i)=>setStep(i,w))}));btn("str","Shift ▶","spr",()=>onTab("strum",()=>{const a=pat();a.unshift(a.pop());a.forEach((w,i)=>setStep(i,w))}))},
()=>{btn("str","🎲 Random pattern","sprp",()=>onTab("strum",()=>{pat().forEach((_,i)=>setStep(i,i%2===0?(Math.random()<.8?"d":"-"):["u","u","-","x"][Math.floor(Math.random()*4)]))}))},
()=>{line("str",()=>cur()==="strum"?"Pattern: "+pat().map(x=>({d:"D",u:"U",x:"x","-":"–"}[x])).join(" "):"")},
()=>{btn("str","Copy pattern","spcopy",()=>onTab("strum",()=>copy(pat().map(x=>({d:"D",u:"U",x:"x","-":"-"}[x])).join(" "))))},
()=>{btn("str","Save pattern","spsave",()=>onTab("strum",()=>{o.pats.push(pat().join(""));o.pats=o.pats.slice(-6);save();say("Pattern saved")}));},
()=>{spl_=el("div","mrg-cat");G.str.append(spl_);repeat.push(()=>{const k=o.pats.join();if(spl_.dataset.k===k)return;spl_.dataset.k=k;spl_.replaceChildren(...o.pats.map((p,i)=>{const b=el("button","","Pattern "+(i+1)+": "+[...p].map(x=>({d:"D",u:"U",x:"x","-":"–"}[x])).join(" "));b.type="button";b.onclick=ev=>{ev.stopPropagation();onTab("strum",()=>[...p].forEach((w,n)=>setStep(n,w)))};return b}))})},
()=>{group("ton","Tone helpers",false,"b")},
()=>{NOTES.forEach((n,i)=>btn("ton",n,"n"+i,()=>setTone(i)))},
()=>{btn("ton","Octave −","oct-",()=>setOct(-1));btn("ton","Octave +","oct+",()=>setOct(1))},
()=>{["sine","triangle","square","sawtooth"].forEach(w=>btn("ton",w,"w-"+w,()=>onTab("tone",()=>{const s=real("#x_tgw");if(s)fire(s,w)})))},
()=>{[["E2","Low E"],["A2","A"],["D3","D"],["G3","G"],["B3","B"],["E4","High E"]].forEach(([x,l])=>btn("ton",l+" string","s-"+x,()=>strTone(x)))},
()=>{[432,440,442].forEach(hz=>btn("ton","A = "+hz+" Hz","hz"+hz,()=>onTab("tone",()=>{const s=real("#x_tgn"),o_=real("#x_tgo"),h=real("#x_tgh");if(s)fire(s,"9");if(o_)fire(o_,"4");if(h)fire(h,String(hz))})))},
()=>{[[10,"Quiet"],[30,"Medium"],[60,"Loud"]].forEach(([v,t])=>btn("ton","Volume: "+t,"v"+v,()=>onTab("tone",()=>{const s=real("#x_tgv");if(s)fire(s,v)})))},
()=>{btn("ton","▶ Play / stop tone","tgo",()=>onTab("tone",()=>clickReal("[data-x=tgGo]")))},
()=>{line("ton",()=>{const n=real("#x_tgn"),o_=real("#x_tgo"),w=real("#x_tgw"),h=real("#x_tgh");return n&&cur()==="tone"?"Tone: "+NOTES[+n.value]+o_.value+" · "+w.value+" · "+h.value+" Hz":""})},
()=>{group("help","Settings and help",false,"b")},
()=>{G.help.append(el("p","","The session timer counts up while you practise. Use Add to practice log to save the minutes. The countdown rings when time is up."))},
()=>{G.help.append(el("p","","Routines are checklists that reset each day. The journal keeps one short note per day in this browser."))},
()=>{G.help.append(el("p","","Tap a step to cycle down, up, muted or rest. Play it at the metronome tempo, over a progression if you like."))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey)return;if(ev.key==="[")stepT(-1);if(ev.key==="]")stepT(1);if(ev.key.toLowerCase()==="l"&&cur()==="timer")q("lap").click();if(ev.key.toLowerCase()==="b"){o.big=!o.big;save();later()}})},
()=>{b_=btn("help","Show the classic controls","classic",()=>{o.classic=!o.classic;save()});repeat.push(()=>{card.classList.toggle("mrg-classic",!!o.classic);txt(b_,o.classic?"Hide the classic controls":"Show the classic controls")})},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>txt(bd,(T.find(x=>x[0]===cur())?" · "+T.find(x=>x[0]===cur())[1]:"")))},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{card.classList.toggle("mrg-bigt",!!o.big);const a=document.querySelector("#ptPane .x7ach");if(a){a.dataset.f=o.ach;a.querySelectorAll(":scope>div").forEach(d=>{const off=d.classList.contains("off");d.classList.toggle("mrg-gone",(o.ach==="earned"&&off)||(o.ach==="locked"&&!off))})}})},
()=>{repeat.push(()=>[...pA.querySelectorAll("[data-m^=t-]")].forEach(b=>set(b,"aria-pressed",String(b.dataset.m==="t-"+cur()))))}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('ptools step',i+1,e)}});
  pA.prepend(msg);const body=card.querySelector('#ptoolsBody');body.before(pA);body.after(pB);
  card.addEventListener('click',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},700);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
