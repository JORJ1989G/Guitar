/* Section 19: Sound engines. Each step is one numbered improvement; controls drive the app's own engine settings. */
(()=>{
 function start(){
  const card=document.getElementById('engines');if(!card||!card.querySelector('[data-xc=engSet]')){return setTimeout(start,300)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},classic:false,sets:{}};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.engines')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.engines',JSON.stringify(o))}catch(e){}};
  const ORIG={note:'howler',keys:'builtin',bass:'builtin',drum:'builtin'};
  const ROLES=[["note", "Guitar and tapped notes", "The notes you tap on the neck, plus every guitar part."], ["keys", "Keyboards", "Piano and organ style parts."], ["bass", "Bass", "Bass lines in progressions and the Jam Band."], ["drum", "Drums", "The drum machine and band drums."]],ENG=[["builtin", "ManicRulesGuitar built-in", "The app\u2019s own sound. Works offline and needs nothing extra."], ["howler", "Howler.js", "Plays ready-made sounds. Default for guitar notes."], ["tone", "Tone.js", "Synthesizers with rich, smooth tones."], ["wad", "Wad", "Web audio synth with simple, clean voices."], ["pizz", "Pizzicato.js", "Plucked, soft sounds."], ["zzfx", "ZzFX", "Tiny retro sounds, bright and sharp."], ["sfxr", "jsfxr", "Chip-tune game sounds."]];
  const FX=[['off','Off','No effect.'],['chorus','Chorus','Thickens the sound, as if several players.'],['overdrive','Overdrive','Warm crunch.'],['delay','Delay','Repeating echoes.'],['pingpong','Ping-pong delay','Echoes that bounce left and right.'],['phaser','Phaser','A slow swooshing sweep.'],['tremolo','Tremolo','The volume wobbles.'],['wahwah','Wah-wah','A vocal “wah” sweep.'],['moog','Moog filter','A fat, rounded filter sweep.'],['bitcrusher','Bit-crusher','Gritty, low-fi digital sound.']];
  const panel=el('div','mrg-eng'),msg=el('p','mrg-msg'),G={},repeat=[],undo=[];msg.setAttribute('role','status');
  let amt,amtOut,lim,b_,cmpText='',m,t,tim=[];
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const q=k=>panel.querySelector('[data-m="'+k+'"]'),say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...card.querySelectorAll(s)].find(n=>!panel.contains(n));
  const sel=r=>real('[data-xc=engSet][data-r="'+r+'"]'),val=r=>{const s=sel(r);return s?s.value:''};
  const opts=r=>{const s=sel(r);return s?[...s.options].map(x=>x.value):[]};
  const label=k=>(ENG.find(e=>e[0]===k)||[0,k])[1];
  const fxVal=()=>{const s=real('[data-xc=engFx]');return s?s.value:'off'};
  const remember=()=>{undo.push(state());if(undo.length>20)undo.shift()};
  const fire=(n,v)=>{n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  function setVal(r,v){const s=sel(r);if(s&&[...s.options].some(x=>x.value===v))fire(s,v)}
  function setFxKey(k){remember();const s=real('[data-xc=engFx]');if(s)fire(s,k);later()}
  function state(){const a=real('[data-xi=engFxAmt]'),l=real('[data-xc=engLim]');return{roles:Object.fromEntries(ROLES.map(r=>[r[0],val(r[0])])),fx:fxVal(),amount:a?+a.value:50,limit:l?l.checked:true}}
  function applyState(d,quiet){ROLES.forEach(r=>d.roles&&d.roles[r[0]]&&setVal(r[0],d.roles[r[0]]));const f=real('[data-xc=engFx]');if(f&&d.fx)fire(f,d.fx);const a=real('[data-xi=engFxAmt]');if(a&&d.amount!=null)fire(a,d.amount);const l=real('[data-xc=engLim]');if(l&&d.limit!=null&&l.checked!==d.limit)l.click();later()}
  function setAll_(n,k,bs,d){remember();setVal('note',n);setVal('keys',k);setVal('bass',bs);setVal('drum',d);later()}
  const summary=()=>'Sound set-up\n'+ROLES.map(r=>r[1]+': '+label(val(r[0]))).join('\n')+'\nEffect: '+((FX.find(f=>f[0]===fxVal())||[0,fxVal()])[1])+' at '+(state().amount)+'%\nLimiter: '+(state().limit?'on':'off');
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  function tryRole(r){const b=real('[data-x=engTry][data-r="'+r+'"]');if(b)b.click();else say('That test is not available')}
  function stopAll(){tim.forEach(clearTimeout);tim=[];try{const s=real('[data-act=stopAll],[data-act=stop]');s&&s.click()}catch(e){}say('Stopped')}
  function tryOn(k,n){btn('setup','▶ '+n,'on-'+k,()=>{const was=val('note');if(!opts('note').includes(k))return say(n+' does not play guitar notes');setVal('note',k);tryRole('note');tim.push(setTimeout(()=>{setVal('note',was);later()},1700))})}
  function fxTour(){const was=fxVal(),F_=()=>real('[data-xc=engFx]');if(!F_())return;FX.slice(1).forEach(([k,n],i)=>tim.push(setTimeout(()=>{fire(F_(),k);cmpText='Effect: '+n;tryRole('note');later()},i*1500)));tim.push(setTimeout(()=>{fire(F_(),was);cmpText='Tour finished. Your effect is back.';later()},(FX.length-1)*1500))}
  function compare(){const was=val('note'),list=['howler','builtin','tone'].filter(k=>opts('note').includes(k));remember();list.forEach((k,i)=>tim.push(setTimeout(()=>{setVal('note',k);cmpText='Now playing: '+label(k)+' ('+(i+1)+' of '+list.length+')';later();tryRole('note')},i*1800)));tim.push(setTimeout(()=>{setVal('note',was);cmpText='Comparison finished. Back to '+label(was)+'.';later()},list.length*1800))}
  const field=(w,cls)=>{const n=el('div',cls||'mrg-info');w.append(n);return n};
  function group(k,title,open){const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);panel.append(d);G[k]=body}
  const info=g=>field(G[g],'mrg-info');
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function role(k,n,h){const w=el('div','mrg-role'),s=el('select');s.setAttribute('aria-label',n+' engine');s.dataset.r=k;s.onchange=ev=>{ev.stopPropagation();remember();setVal(k,s.value);later()};
   const hb=el('button','','▶ Hear '+n.toLowerCase());hb.type='button';hb.dataset.m='hear-'+k;hb.onclick=ev=>{ev.stopPropagation();tryRole(k)};const d=el('p','mrg-hint',h),e=el('p','mrg-hint');e.dataset.e=k;w.append(el('b','',n),s,e,hb,d);G.setup.append(w);
   repeat.push(()=>{const r=sel(k);if(!r)return;const key=[...r.options].map(x=>x.value).join();if(s.dataset.k!==key){s.dataset.k=key;s.replaceChildren(...[...r.options].map(x=>new Option(x.text,x.value)))}if(s.value!==r.value)s.value=r.value;txt(e,(ENG.find(x=>x[0]===r.value)||[0,0,''])[2])})}
  function preset(k,n,h){const x=el('button','mrg-pre');x.type='button';x.dataset.m='all-'+k;x.append(el('b','',n),el('small','',h));x.onclick=ev=>{ev.stopPropagation();remember();ROLES.forEach(r=>setVal(r[0],k));say(n+" now plays every part it can");later()};G.quick.append(x);
   repeat.push(()=>set(x,'aria-pressed',String(ROLES.every(r=>!opts(r[0]).includes(k)||val(r[0])===k))))}
  function fxBtn(k,n,h){const x=el('button','mrg-pre');x.type='button';x.dataset.m='fx-'+k;x.append(el('b','',n),el('small','',h));x.onclick=ev=>{ev.stopPropagation();setFxKey(k)};G.fx.append(x);repeat.push(()=>set(x,'aria-pressed',String(fxVal()===k)))}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('engines',i,e)}});if(amt&&document.activeElement!==amt){const a=real('[data-xi=engFxAmt]');if(a){amt.value=a.value;txt(amtOut,a.value+'%')}}if(lim){const l=real('[data-xc=engLim]');if(l)lim.checked=l.checked}q('fxhear')&&0}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
()=>{group("setup",'Sound set-up',true)},
()=>{role("note",'Guitar and tapped notes','The notes you tap on the neck, plus every guitar part.')},
()=>{role("keys",'Keyboards','Piano and organ style parts.')},
()=>{role("bass",'Bass','Bass lines in progressions and the Jam Band.')},
()=>{role("drum",'Drums','The drum machine and band drums.')},
()=>{{const n=info("setup");repeat.push(()=>txt(n,ROLES.map(r=>r[1]+": "+label(val(r[0]))).join(" · ")))}},
()=>{{const n=info("setup");repeat.push(()=>txt(n,new Set(ROLES.map(r=>val(r[0]))).size>1?"Parts use different engines. That is fine; the Jam Band mixes them.":"All parts use the same engine."))}},
()=>{btn("setup",'▶ Hear every part',"hearall",()=>{ROLES.forEach((r,i)=>setTimeout(()=>tryRole(r[0]),i*1700))})},
()=>{btn("setup",'■ Stop',"stoptest",()=>{stopAll()})},
()=>{group("quick",'Quick choices',true)},
()=>{preset("builtin",'ManicRulesGuitar built-in','The app’s own sound. Works offline and needs nothing extra.')},
()=>{preset("howler",'Howler.js','Plays ready-made sounds. Default for guitar notes.')},
()=>{preset("tone",'Tone.js','Synthesizers with rich, smooth tones.')},
()=>{preset("wad",'Wad','Web audio synth with simple, clean voices.')},
()=>{preset("pizz",'Pizzicato.js','Plucked, soft sounds.')},
()=>{preset("zzfx",'ZzFX','Tiny retro sounds, bright and sharp.')},
()=>{preset("sfxr",'jsfxr','Chip-tune game sounds.')},
()=>{btn("quick",'Original choices',"orig",()=>{setAll_("howler","builtin","builtin","builtin")})},
()=>{btn("quick",'↶ Undo',"undo",()=>{const u=undo.pop();if(!u)return say("Nothing to undo");applyState(u,true);say("Undone")})},
()=>{btn("quick",'🎲 Surprise me',"rand",()=>{remember();ROLES.forEach(r=>{const o=opts(r[0]).filter(x=>x!=="");setVal(r[0],o[Math.floor(Math.random()*o.length)])});say("Random mix chosen. Press Hear every part.")})},
()=>{btn("quick",'Compare guitar engines',"cmp",()=>{compare()})},
()=>{{const n=info("quick");repeat.push(()=>txt(n,cmpText))}},
()=>{group("fx",'Effects',false)},
()=>{FX.forEach(([k,n,h])=>fxBtn(k,n,h))},
()=>{amt=el("input");amt.type="range";amt.min=0;amt.max=100;amt.setAttribute("aria-label","Effect strength");amtOut=el("output");amt.oninput=ev=>{ev.stopPropagation();amtOut.textContent=amt.value+"%"};amt.onchange=ev=>{ev.stopPropagation();remember();const r=real("[data-xi=engFxAmt]");r.value=amt.value;r.dispatchEvent(new Event("input",{bubbles:true}));r.dispatchEvent(new Event("change",{bubbles:true}))};const w=el("label","","Strength");w.append(amt,amtOut);G.fx.append(w)},
()=>{btn("fx",'▶ Hear with effect',"fxhear",()=>{tryRole("note")})},
()=>{btn("fx",'No effect',"fxoff",()=>{setFxKey("off")})},
()=>{{const n=info("fx");repeat.push(()=>txt(n,(FX.find(f=>f[0]===fxVal())||[])[2]||""))}},
()=>{const lw=el("label","mrg-wide");lim=el("input");lim.type="checkbox";lim.onchange=ev=>{ev.stopPropagation();remember();const r=real("[data-xc=engLim]");if(r.checked!==lim.checked)r.click()};lw.append(lim,document.createTextNode("Limiter: stops loud peaks from crackling"));G.fx.append(lw)},
()=>{group("save",'Save and share',false)},
()=>{btn("save",'Copy set-up',"copy",()=>{copy(summary())})},
()=>{btn("save",'Save to file',"file",()=>{download(JSON.stringify(state(),null,1),"guitar-sound-setup.json")})},
()=>{const f=el("input","mrg-gone");f.type="file";f.accept=".json";G.save.append(f);btn("save","Load from file","load",()=>f.click());f.onchange=ev=>{ev.stopPropagation();const x=f.files[0];if(x)x.text().then(t=>{const d=JSON.parse(t);if(!d||!d.roles)throw 0;remember();applyState(d);say("Set-up loaded. Undo is available.")}).catch(()=>say("That file is not a sound set-up"));f.value=""}},
()=>{const nm=el("input");nm.placeholder="Name, e.g. Warm band";nm.setAttribute("aria-label","Set-up name");G.save.append(nm);btn("save","Save as…","named",()=>{const n=nm.value.trim();if(!n)return say("Type a name first");o.sets[n]=state();save();nm.value="";say("Saved “"+n+"”")})},
()=>{const ps=el("select");ps.setAttribute("aria-label","Saved set-ups");G.save.append(ps);btn("save","Use","useset",()=>{const s=o.sets[ps.value];if(!s)return say("Pick a saved set-up");remember();applyState(s);say("Using “"+ps.value+"”")});btn("save","Delete","delset",()=>{if(ps.value&&confirm("Delete “"+ps.value+"”?")){delete o.sets[ps.value];save()}});repeat.push(()=>{const k=Object.keys(o.sets);if(ps.dataset.k!==k.join()){ps.dataset.k=k.join();ps.replaceChildren(...k.map(x=>new Option(x,x)))}})},
()=>{group("help",'About the engines',false)},
()=>{const ul=el("ul");ENG.forEach(([k,n,h])=>ul.append(el("li","",n+": "+h)));G.help.append(ul)},
()=>{G.help.append(el("p","","Changing an engine changes the sound, not the notes. Your music, tempo and saved songs are not affected."))},
()=>{G.help.append(el("p","","Crackling or distortion: turn the limiter on, lower the effect strength, or choose the built-in engine."))},
()=>{G.help.append(el("p","","No sound? Tap anywhere first (browsers wait for a tap), check your device volume and that Mute all sound in Settings is off."))},
()=>{b_=btn("help","Show the classic controls","classic",()=>{o.classic=!o.classic;later()});repeat.push(()=>{card.classList.toggle("mrg-classic",!!o.classic);txt(b_,o.classic?"Hide the classic controls":"Show the classic controls")})},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>txt(bd," · Guitar: "+label(val("note"))))},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})});repeat.push(save)},
()=>{const sn=el("p","mrg-hint");G.setup.append(sn);repeat.push(()=>txt(sn,(document.getElementById("eng18s")||{}).textContent||""))},
()=>{window.addEventListener("click",()=>{},{once:true})},
()=>{btn("setup",'Reset guitar and tapped notes',"reset-note",()=>{remember();setVal("note",ORIG["note"])})},
()=>{btn("setup",'Reset keyboards',"reset-keys",()=>{remember();setVal("keys",ORIG["keys"])})},
()=>{btn("setup",'Reset bass',"reset-bass",()=>{remember();setVal("bass",ORIG["bass"])})},
()=>{btn("setup",'Reset drums',"reset-drum",()=>{remember();setVal("drum",ORIG["drum"])})},
()=>{btn("fx",'Subtle 25%',"amt25",()=>{remember();const r=real("[data-xi=engFxAmt]");if(r)fire(r,25)})},
()=>{btn("fx",'Medium 50%',"amt50",()=>{remember();const r=real("[data-xi=engFxAmt]");if(r)fire(r,50)})},
()=>{btn("fx",'Strong 80%',"amt80",()=>{remember();const r=real("[data-xi=engFxAmt]");if(r)fire(r,80)})},
()=>{tryOn("builtin",'ManicRulesGuitar built-in')},
()=>{tryOn("howler",'Howler.js')},
()=>{tryOn("tone",'Tone.js')},
()=>{tryOn("wad",'Wad')},
()=>{tryOn("pizz",'Pizzicato.js')},
()=>{tryOn("zzfx",'ZzFX')},
()=>{tryOn("sfxr",'jsfxr')},
()=>{btn("fx",'▶ Hear every effect',"fxtour",()=>{fxTour()})},
()=>{card.addEventListener("keydown",ev=>{if(ev.key==="h"&&!ev.target.matches("input,select,textarea")&&!ev.ctrlKey&&!ev.metaKey){ev.preventDefault();tryRole("note")}})},
()=>{card.addEventListener("keydown",ev=>{if(ev.key==="Escape")stopAll()})},
()=>{{const n=info("setup");repeat.push(()=>txt(n,ROLES.map(r=>r[1]+": "+(opts(r[0]).filter(Boolean).length)).join(" · ")))}},
()=>{{const n=info("fx");repeat.push(()=>txt(n,"Effect: "+((FX.find(f=>f[0]===fxVal())||[0,fxVal()])[1])+" at "+state().amount+"%"))}},
()=>{{const n=info("fx");repeat.push(()=>txt(n,state().limit?"Limiter is on: loud peaks are tamed":"Limiter is off: loud sounds may crackle"))}}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('engines step',i+1,e)}});
  panel.prepend(msg);card.querySelector(':scope>summary').after(panel);
  card.addEventListener('toggle',()=>{if(!card.open)stopAll();setTimeout(run,300)});run();setInterval(()=>{if(card.open&&!panel.querySelector('select:focus'))run()},900);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
