/* Section 13: Tuner. A tuner that works inside its card: big readout, string buttons, reference tones. */
(function(){
 function start(){
  var card=document.getElementById('sec_tuner');
  if(!card||!document.getElementById('tuner')||!document.getElementById('selTstr'))return setTimeout(start,500);
  if(card.querySelector(':scope>.mrg-tuner'))return;
  var $=id=>document.getElementById(id);
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var txt=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v};
  var o={chime:true,buzz:true,next:false,strict:5,hold:true,tap:true,large:false,classic:false};
  try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.tuner')))}catch(e){}
  var repeat=[],repeatSave=()=>{},done=new Set(),steady={i:-1,t:0},finished=false,tk='',last=null,lastAt=0,now=null,view=null,near=-1,quiet=Date.now(),seq=[],drone=null,ac=null,muteUntil=0,selectTuning,pitch;
  var saved=()=>{try{return JSON.parse(localStorage.getItem('fretlab.v7'))||{}}catch(e){return {}}};
  var snap={tun:[40,45,50,55,59,64],a4:440};
  var read=()=>{const s=saved();if(Array.isArray(s.tun)&&s.tun.length)snap.tun=s.tun;snap.a4=+s.a4||440};
  var notes=()=>snap.tun,a4=()=>snap.a4;
  var NAMES=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
  var nm=m=>NAMES[((m%12)+12)%12]+(Math.floor(m/12)-1),hz=m=>a4()*Math.pow(2,(m-69)/12);
  var running=()=>!$('tuner').hidden;
  var toggle=()=>{document.querySelector('[data-act=tunerToggle]').click();later()};
  var target=()=>{const v=$('selTstr').value;return v===''?-1:+v};
  function push(id,v){const s=$(id);if(!s)return;s.value=v;s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}));setTimeout(later,150)}
  function pickString(i){push('selTstr',String(i))}
  function setA4(v){v=Math.min(450,Math.max(430,Math.round(+v)||440));push('numA4',String(v));snap.a4=v;say('Concert pitch A4 = '+v+' Hz');later()}
  function reading(){if(!running())return null;const m=/([\d.]+) Hz/.exec($('tHz').textContent);if(!m)return null;const f=+m[1],midi=69+12*Math.log2(f/a4()),i=target(),to=i>=0&&notes()[i]!=null?notes()[i]:Math.round(midi);return{hz:f,midi,cents:(midi-to)*100,name:nm(Math.round(midi))}}
  var inTune=r=>Math.abs(r.cents)<=o.strict;
  function audio(){ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}
  function beep(f,len,vol){if(len>1)muteUntil=Date.now()+len*1000+300;const a=audio(),s=a.createOscillator(),g=a.createGain(),t=a.currentTime;s.type='triangle';s.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(g);g.connect(a.destination);s.start(t);s.stop(t+len+.05)}
  function tone(i){const m=notes()[i];if(m!=null)beep(hz(m),1.6,.25)}
  function startDrone(){const a=audio(),s=a.createOscillator(),g=a.createGain(),i=target()>=0?target():0;s.type='triangle';s.frequency.value=hz(notes()[i]);g.gain.value=.12;s.connect(g);g.connect(a.destination);s.start();drone={o:s}}
  function stopDrone(){if(drone){try{drone.o.stop()}catch(e){}drone=null}}
  function clearAll(){seq.forEach(clearTimeout);seq=[]}
  function tuned(i){say('String '+(notes().length-i)+' ('+nm(notes()[i])+') is in tune');if(o.chime)beep(1320,.25,.12);if(o.buzz&&navigator.vibrate)try{navigator.vibrate(80)}catch(e){}if(o.next&&target()>=0){for(let k=1;k<notes().length;k++){const n=(i+k)%notes().length;if(!done.has(n)){setTimeout(()=>pickString(n),600);break}}}}
  var panel=el('div','mrg-tuner'),top=el('div','mrg-top'),state=el('span','mrg-state'),help=el('div','mrg-help mrg-gone'),big=el('div','mrg-big'),note=el('div','mrg-note','–'),dir=el('div','mrg-dir'),nums=el('div','mrg-nums'),cents=el('span'),hzv=el('span'),gauge=el('div','mrg-gauge'),zone=el('div','mrg-zone'),pin=el('div','mrg-pin mrg-gone'),hint=el('div','mrg-priv mrg-gone','Not hearing anything? Move closer to the microphone and pluck one string firmly.'),strings=el('div','mrg-strings'),progress=el('div','mrg-progress'),count=el('span'),bar=el('progress'),tools=el('div','mrg-tools'),settings=el('div','mrg-settings'),opts=el('div','mrg-opts'),msg=el('div','mrg-msg'),live=el('div','mrg-sr');
  live.setAttribute('aria-live','polite');msg.setAttribute('role','status');bar.setAttribute('aria-label','Strings tuned');gauge.setAttribute('aria-hidden','true');
  top.append(state);nums.append(cents,hzv);progress.append(count,bar);big.append(nums);
  panel.append(top,help,big,hint);
  card.querySelector(':scope>summary').after(panel);
  function say(m){txt(msg,m);clearTimeout(say.t);say.t=setTimeout(()=>txt(msg,''),4000)}
  function btn(where,label,id,fn,cls){const b=el('button',cls||'',label);b.type='button';b.dataset.do=id;b.onclick=ev=>{ev.stopPropagation();fn();later()};if(id==='power')where.prepend(b);else where.append(b)}
  var q=id=>panel.querySelector('[data-do="'+id+'"]');
  function toggleOpt(k,label){const w=el('label'),c=el('input');c.type='checkbox';c.checked=!!o[k];c.dataset.k=k;c.onchange=ev=>{ev.stopPropagation();o[k]=c.checked;repeatSave();later()};w.append(c,document.createTextNode(label));opts.append(w)}
  function selectOpt(k,label,list){const s=el('select');list.forEach(x=>s.add(new Option(x[1],x[0])));s.value=o[k];s.dataset.k=k;s.onchange=ev=>{ev.stopPropagation();o[k]=+s.value;repeatSave();later()};field(label,s,opts)}
  function field(label,ctl,where){const w=el('label','mrg-field',label);w.append(ctl);(where||settings).append(w)}
  function run(){read();repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('tuner',i,e)}})}
  var t;function later(){clearTimeout(t);t=setTimeout(run,60)}
  var steps=[
  // 1. Fixed: the card has its own Start button (opening it showed only the title)
  ()=>{btn(top,'🎤 Start tuner','power',()=>toggle(),'main')},
  // 2. The same button stops the tuner
  ()=>{repeat.push(()=>{txt(q('power'),running()?'■ Stop tuner':'🎤 Start tuner')})},
  // 3. A status line says whether the microphone is listening
  ()=>{repeat.push(()=>{const m=$('tMsg').textContent,on=running();txt(state,!on?'Microphone off':/Could not/.test(m)?'Microphone not available':/Starting/.test(m)?'Starting the microphone…':'Listening');set(state,'data-on',String(on&&!/Could not/.test(m)))})},
  // 4. A privacy line says sound stays on this device
  ()=>{panel.append(el('p','mrg-priv','The microphone is only used while the tuner is on. Sound is analysed on this device and not recorded.'))},
  // 5. A blocked or missing microphone gets plain next steps
  ()=>{repeat.push(()=>{const bad=running()&&/Could not/.test($('tMsg').textContent);help.classList.toggle('mrg-gone',!bad);if(bad&&!help.firstChild){help.append(el('b','','The tuner cannot hear you'),el('p','','Allow the microphone for this site in your browser’s address bar, check that no other app is using it, then press Try again. Reference tones below still work without it.'));const b=el('button','','Try again');b.type='button';b.onclick=()=>{toggle();setTimeout(toggle,250)};help.append(b)}})},
  // 6. Closing the card switches the microphone off
  ()=>{card.addEventListener('toggle',()=>{if(!card.open){if(running())toggle();stopDrone()}})},
  // 7. Leaving the browser tab switches the microphone off
  ()=>{document.addEventListener('visibilitychange',()=>{if(document.hidden){if(running()){toggle();say('Tuner paused while you were away')}stopDrone()}})},
  // 8. The card header shows when the microphone is on
  ()=>{repeat.push(()=>{set(card,'data-mic',running()?'on':'off')})},
  // 9. A large note readout
  ()=>{nums.before(note)},
  // 10. The note follows what you play
  ()=>{repeat.push(()=>{const r=reading();if(r){last=r;lastAt=Date.now()}const v=r||(o.hold&&Date.now()-lastAt<2500?last:null);now=r;view=v;txt(note,v?v.name:'–')})},
  // 11. A plain instruction: tune up, tune down or in tune
  ()=>{nums.before(dir)},
  // 12. Direction uses words and arrows, not colour alone
  ()=>{repeat.push(()=>{txt(dir,!running()?'Press Start, then pluck one string':!view?'Pluck one string and let it ring':inTune(view)?'✓ In tune':view.cents<0?'▲ Too low – tighten the string':'▼ Too high – loosen the string')})},
  // 13. How far out you are is shown in cents
  ()=>{repeat.push(()=>{txt(cents,view?(view.cents>0?'+':'')+Math.round(view.cents)+' cents':'')})},
  // 14. The frequency is shown beside it
  ()=>{repeat.push(()=>{txt(hzv,view?view.hz.toFixed(1)+' Hz':'')})},
  // 15. A wide gauge with a marked in-tune zone
  ()=>{gauge.append(zone,pin);big.append(gauge)},
  // 16. The gauge pointer moves with the pitch
  ()=>{repeat.push(()=>{pin.style.left=(50+Math.max(-50,Math.min(50,view?view.cents:0)))+'%';pin.classList.toggle('mrg-gone',!view)})},
  // 17. The gauge is labelled flat, centre and sharp
  ()=>{const s=el('div','mrg-scale');['♭ −50','−25','0','+25','+50 ♯'].forEach(t=>s.append(el('span','',t)));big.append(s)},
  // 18. The whole readout changes when you are in tune
  ()=>{repeat.push(()=>{set(big,'data-state',!view?'idle':inTune(view)?'ok':view.cents<0?'low':'high')})},
  // 19. The last reading stays for a moment as the note fades
  ()=>{repeat.push(()=>{big.classList.toggle('mrg-fading',!!view&&!now)})},
  // 20. A hint appears if nothing is heard for a while
  ()=>{repeat.push(()=>{if(!running()||now)quiet=Date.now();hint.classList.toggle('mrg-gone',!(running()&&Date.now()-quiet>6000&&!/Could not/.test($('tMsg').textContent)))})},
  // 21. Screen readers hear the advice, not every flicker
  ()=>{setInterval(()=>{if(!card.open||!running()||!view)return;const m=view.name+', '+(inTune(view)?'in tune':view.cents<0?'too low':'too high');if(live.textContent!==m)live.textContent=m},2000)},
  // 22. One large button for every string
  ()=>{panel.append(strings)},
  // 23. Buttons run from the low string to the high one
  ()=>{repeat.push(()=>{const k=notes().join()+a4();if(strings.dataset.k!==k){strings.dataset.k=k;strings.replaceChildren();notes().forEach((m,i)=>{const b=el('button');b.type='button';b.dataset.s=i;b.onclick=()=>{pickString(i);if(o.tap)tone(i)};b.append(el('small','','String '+(notes().length-i)),el('b'),el('em'));strings.append(b)})}})},
  // 24. Each button shows its note and octave
  ()=>{repeat.push(()=>{strings.querySelectorAll('button').forEach(b=>txt(b.querySelector('b'),nm(notes()[+b.dataset.s])))})},
  // 25. Each button shows its target frequency
  ()=>{repeat.push(()=>{strings.querySelectorAll('button').forEach(b=>txt(b.querySelector('em'),hz(notes()[+b.dataset.s]).toFixed(1)+' Hz'))})},
  // 26. The chosen string is highlighted
  ()=>{repeat.push(()=>{strings.querySelectorAll('button').forEach(b=>set(b,'aria-pressed',String(target()===+b.dataset.s)))})},
  // 27. An Auto button finds the nearest string by itself
  ()=>{btn(tools,'Auto-detect string','auto',()=>pickString(-1))},
  // 28. Auto shows when it is on
  ()=>{repeat.push(()=>{set(q('auto'),'aria-pressed',String(target()<0))})},
  // 29. In Auto the string you are playing is outlined
  ()=>{repeat.push(()=>{let n=-1;if(view&&target()<0){let d=2.5;notes().forEach((m,i)=>{const x=Math.abs(view.midi-m);if(x<d){d=x;n=i}})}near=n;strings.querySelectorAll('button').forEach(b=>b.classList.toggle('mrg-near',+b.dataset.s===n))})},
  // 30. A string is ticked off after holding in tune for a second
  ()=>{repeat.push(()=>{const i=target()>=0?target():near;if(now&&!drone&&Date.now()>muteUntil&&i>=0&&inTune(now)&&Math.abs(now.midi-notes()[i])<.5){if(steady.i!==i)steady={i,t:Date.now()};else if(Date.now()-steady.t>=900&&!done.has(i)){done.add(i);tuned(i)}}else if(now)steady={i:-1,t:0}})},
  // 31. Ticked strings stay marked
  ()=>{repeat.push(()=>{strings.querySelectorAll('button').forEach(b=>b.classList.toggle('mrg-done',done.has(+b.dataset.s)))})},
  // 32. A progress line counts the tuned strings
  ()=>{repeat.push(()=>{txt(count,done.size+' of '+notes().length+' strings tuned');bar.value=done.size;bar.max=notes().length})},
  // 33. Finishing all strings is announced
  ()=>{repeat.push(()=>{if(done.size===notes().length&&done.size&&!finished){finished=true;say('All strings are in tune. Strum a chord to check.')}})},
  // 34. Reset the ticks to tune again
  ()=>{btn(tools,'Reset ticks','reset',()=>{done.clear();finished=false;say('Ticks cleared')})},
  // 35. Changing tuning or pitch clears old ticks
  ()=>{repeat.push(()=>{const k=notes().join()+a4();if(k!==tk){if(tk){done.clear();finished=false}tk=k}})},
  // 36. A chime confirms each tuned string (can be turned off)
  ()=>{toggleOpt('chime','Chime when tuned')},
  // 37. A buzz on phones when a string is tuned (can be turned off)
  ()=>{toggleOpt('buzz','Vibrate when tuned')},
  // 38. Optionally move to the next string once one is tuned
  ()=>{toggleOpt('next','Go to the next string by itself')},
  // 39. Choose how strict “in tune” is
  ()=>{selectOpt('strict','In tune means',[[3,'Within 3 cents (fine)'],[5,'Within 5 cents'],[10,'Within 10 cents (easy)']])},
  // 40. The green zone matches your strictness
  ()=>{repeat.push(()=>{zone.style.width=(o.strict*2)+'%'})},
  // 41. Choose whether the reading holds after the note stops
  ()=>{toggleOpt('hold','Hold the last reading')},
  // 42. Hear the chosen string
  ()=>{btn(tools,'🔊 Play string','play',()=>tone(target()>=0?target():near>=0?near:0))},
  // 43. Tapping a string can also sound it
  ()=>{toggleOpt('tap','Tap a string to hear it')},
  // 44. Play all strings in order
  ()=>{btn(tools,'Play all strings','all',()=>{clearAll();notes().forEach((m,i)=>seq.push(setTimeout(()=>tone(i),i*900)))})},
  // 45. A steady drone of the chosen string to tune by ear
  ()=>{btn(tools,'Hold tone','drone',()=>drone?stopDrone():startDrone())},
  // 46. The drone button shows when it is sounding
  ()=>{repeat.push(()=>{txt(q('drone'),drone?'■ Stop tone':'Hold tone');set(q('drone'),'aria-pressed',String(!!drone))})},
  // 47. The drone follows the string you pick
  ()=>{repeat.push(()=>{if(drone){const i=target()>=0?target():0;drone.o.frequency.value=hz(notes()[i])}})},
  // 48. Stop silences every reference tone
  ()=>{btn(tools,'Silence','hush',()=>{clearAll();stopDrone()})},
  // 49. Change the tuning without leaving the card
  ()=>{selectTuning=el('select');selectTuning.dataset.k='tuning';selectTuning.onchange=ev=>{ev.stopPropagation();push('selTuning',selectTuning.value);say('Tuning changed')};field('Tuning',selectTuning)},
  // 50. The tuning list matches the app’s
  ()=>{repeat.push(()=>{const s=$('selTuning');if(s&&s.options.length>1){if(selectTuning.options.length!==s.options.length)selectTuning.replaceChildren(...[...s.options].map(x=>new Option(x.textContent,x.value)));if(document.activeElement!==selectTuning)selectTuning.value=s.value}})},
  // 51. Set concert pitch (A4) in the card
  ()=>{pitch=el('input');pitch.type='number';pitch.min=430;pitch.max=450;pitch.onchange=ev=>{ev.stopPropagation();setA4(pitch.value)};field('A4 (Hz)',pitch)},
  // 52. The pitch box shows the current value
  ()=>{repeat.push(()=>{if(document.activeElement!==pitch)pitch.value=a4()})},
  // 53. One-tap pitch presets: 432, 440 and 442
  ()=>{[432,440,442].forEach(v=>btn(settings,v+' Hz','a'+v,()=>setA4(v)))},
  // 54. The preset in use is highlighted
  ()=>{repeat.push(()=>{[432,440,442].forEach(v=>set(q('a'+v),'aria-pressed',String(a4()===v)))})},
  // 55. Copy the tuning as text
  ()=>{btn(settings,'Copy tuning','copy',()=>{const t='Tuning (low to high): '+notes().map(m=>nm(m)+' '+hz(m).toFixed(1)+' Hz').join(', ');navigator.clipboard?navigator.clipboard.writeText(t).then(()=>say('Tuning copied'),()=>say(t)):say(t)})},
  // 56. Keyboard: Space starts or stops, 0 is Auto, 1–9 pick strings
  ()=>{card.addEventListener('keydown',ev=>{if(ev.target.matches('input,select,textarea,summary,button')&&ev.key===' ')return;if(ev.target.matches('input,select,textarea')||ev.ctrlKey||ev.metaKey||ev.altKey)return;const n=notes().length;if(ev.key===' '){ev.preventDefault();toggle()}else if(ev.key==='0')pickString(-1);else if(+ev.key>=1&&+ev.key<=n)pickString(n-+ev.key);else if(ev.key==='Escape'){if(running())toggle();stopDrone()}else return;later()})},
  // 57. A Large display option for reading from a music stand
  ()=>{toggleOpt('large','Large display')},
  // 58. The large display applies at once
  ()=>{repeat.push(()=>{card.classList.toggle('mrg-large',!!o.large)})},
  // 59. The older tuner controls stay available under a switch
  ()=>{toggleOpt('classic','Show the classic controls')},
  // 60. Classic controls are hidden until asked for
  ()=>{repeat.push(()=>{card.classList.toggle('mrg-classic',!!o.classic)})},
  // 61. A short “How to tune” guide
  ()=>{const d=el('details','mrg-how');d.append(el('summary','','How to tune'));const ol=el('ol');['Press Start and allow the microphone.','Pluck one string near the neck and let it ring.','Turn the peg until the pointer sits in the green zone.','Finish each string coming up from below, so it holds.','Check all strings once more at the end.'].forEach(t=>ol.append(el('li','',t)));d.append(ol);panel.append(d)},
  // 62. Your tuner options are remembered
  ()=>{repeatSave=()=>{try{localStorage.setItem('mrg.tuner',JSON.stringify(o))}catch(e){}}}
  ];
  steps.forEach((fn,i)=>{
   /* the string buttons, tools and settings go in after the readout */
   if(i===20)panel.append(progress,tools,settings,opts,msg,live);
   try{fn()}catch(e){console.warn('tuner step',i+1,e)}
  });
  panel.insertBefore(strings,progress);
  run();setInterval(()=>{if(card.open)run()},120);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
