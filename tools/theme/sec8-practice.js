/* Section 8: Practice. A readable metronome and practice panel, driving the app's own controls. */
(function(){
 function start(){
  var sec=document.getElementById('sec_practice'),body=document.getElementById('practice');
  if(!sec||!body||!document.getElementById('btnMet')||!document.getElementById('rngBpm')||!document.getElementById('numTrMax'))return setTimeout(start,500);
  if(document.getElementById('mrgR'))return;
  var syncs=[],onSync=f=>syncs.push(f),ends=[],onEnd=f=>ends.push(f);
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var txt=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v};
  var src=id=>document.getElementById(id);
  var top=el('div'),panel=el('div');top.id='mrgR';panel.id='mrgRc';panel.setAttribute('translate','no');
  top.append(el('div','mrg-bpm'),el('div','mrg-name'),el('div','mrg-beats'),el('p','mrg-log'));
  var wake=o=>{if(o&&o.dataset.u60k)['pointerdown','mousedown','focusin','focus'].forEach(t=>o.dispatchEvent(new Event(t,{bubbles:t!=='focus'})))};
  var put=(id,v)=>{const o=src(id);if(!o)return;wake(o);o.value=v;['input','change'].forEach(t=>o.dispatchEvent(new Event(t,{bubbles:true})));later()};
  var press=s=>document.querySelector(s)?.click();
  var act=a=>(body.querySelector('[data-act="'+a+'"]')||document.querySelector('[data-act="'+a+'"]'))?.click();
  var box=g=>panel.querySelector('[data-group="'+g+'"] .body');
  var find=a=>panel.querySelector('[data-do="'+a+'"]');
  var flag=(b,on)=>{b.classList.toggle('on',on);set(b,'aria-pressed',String(on))};
  function group(n,t){const f=el('fieldset');f.dataset.group=n;f.append(el('legend','',t),el('div','body'));panel.append(f)}
  function button(g,text,id,fn){const b=el('button','',text);b.type='button';b.dataset.do=id;b.onclick=()=>{fn();later()};box(g).append(b)}
  function field(g,label,control,cls){const l=el('label',cls||'f');if(cls==='k')l.append(control,el('span','',label));else l.append(el('span','',label),control);box(g).append(l);return l}
  function pick(g,id,label){const s=el('select');s.dataset.k=id;const f=field(g,label,s);let sig='';s.onchange=()=>put(id,s.value);
   onSync(()=>{const o=src(id);f.hidden=!o;if(!o)return;if(sec.open)wake(o);if(o.innerHTML!==sig){sig=o.innerHTML;s.innerHTML=sig}if(document.activeElement!==s)s.value=o.value})}
  function number(g,id,label){const i=el('input');i.type='number';i.dataset.k=id;field(g,label,i);i.onchange=()=>put(id,i.value);
   onSync(()=>{const o=src(id);if(!o)return;i.min=o.min;i.max=o.max;if(document.activeElement!==i)i.value=o.value})}
  function range(g,id,label){const r=el('input');r.type='range';r.dataset.k=id;field(g,label,r);r.oninput=()=>put(id,r.value);
   onSync(()=>{const o=src(id);if(!o)return;r.min=o.min;r.max=o.max;r.step=o.step||'any';if(document.activeElement!==r)r.value=o.value;set(r,'aria-valuetext',o.value)})}
  function check(g,id,label){const c=el('input');c.type='checkbox';c.dataset.k=id;field(g,label,c,'k');c.onchange=()=>{const o=src(id);if(o&&o.checked!==c.checked)o.click();later()};
   onSync(()=>{const o=src(id);if(o)c.checked=o.checked})}
  function note(g,fn){const p=el('p','mrg-note');box(g).append(p);onSync(()=>txt(p,fn()))}
  function setTempo(v){const o=src('rngBpm');put('rngBpm',String(Math.max(+o.min,Math.min(+o.max,v))))}
  function big(){const n=top.querySelector('.mrg-bpm');set(n,'role','status');onSync(()=>txt(n,src('rngBpm').value+' BPM'))}
  function drawLights(){const from=src('beatDots'),to=top.querySelector('.mrg-beats');if(!from)return;const d=[...from.children];while(to.children.length>d.length)to.lastChild.remove();
   while(to.children.length<d.length){const b=el('button');b.type='button';b.dataset.i=to.children.length;b.textContent=to.children.length+1;to.append(b)}
   d.forEach((i,n)=>{const b=to.children[n],lv=(/lv\d/.exec(i.className)||['lv1'])[0],c=lv+(i.classList.contains('on')?' hit':'');if(b.className!==c)b.className=c;set(b,'aria-label','Beat '+(n+1)+': '+(lv==='lv2'?'accent':lv==='lv0'?'silent':'normal')+'. Tap to change.')})}
  function lights(){onSync(drawLights);new MutationObserver(drawLights).observe(src('beatDots'),{childList:true,subtree:true,attributes:true})}
  var until=0,timer=null,face=null;
  function tick(){const left=Math.max(0,Math.ceil((until-Date.now())/1000));txt(face,until?Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'0:00');if(until&&!left){endClock();txt(face,'Done! Well played.');ends.forEach(f=>f())}}
  function clock(){face=el('div','mrg-clock','0:00');set(face,'role','timer');box('clock').append(face)}
  function startClock(m){until=Date.now()+m*60000;clearInterval(timer);timer=setInterval(tick,500);tick()}
  function endClock(){until=0;clearInterval(timer);tick()}
  function keys(){sec.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select,textarea'))return;let f=null;if(e.key==='t'||e.key==='T')f=()=>act('tap');else if(e.key==='ArrowUp')f=()=>setTempo(+src('rngBpm').value+1);else if(e.key==='ArrowDown')f=()=>setTempo(+src('rngBpm').value-1);if(f){e.preventDefault();e.stopPropagation();f();later()}})}
  var sync=()=>{syncs.forEach(f=>{try{f()}catch(e){console.warn('practice sync',e)}})};
  var t,t2,later=()=>{clearTimeout(t);clearTimeout(t2);t=setTimeout(sync,120);t2=setTimeout(sync,600)};
  function live(){['click','change','keyup','input'].forEach(n=>document.addEventListener(n,later,true));sec.addEventListener('toggle',later);setInterval(()=>{if(sec.open&&!document.hidden)sync()},1000)}
  var steps=[
  // 1. A large tempo readout you can see from your instrument
  ()=>{big()},
  // 2. The tempo name (Andante, Allegro…) beside the number
  ()=>{onSync(()=>txt(top.querySelector('.mrg-name'),(src('x_tname')?.textContent||'')))},
  // 3. Large beat lights that follow the metronome
  ()=>{lights()},
  // 4. Tap a beat light to change its accent
  ()=>{top.querySelector('.mrg-beats').addEventListener('click',e=>{const b=e.target.closest('button');if(b){src('beatDots')?.children[+b.dataset.i]?.click();later()}})},
  // 5. Today’s practice minutes and streak are shown
  ()=>{onSync(()=>txt(top.querySelector('.mrg-log'),src('plog')?.textContent||''))},
  // 6. A clearly titled "Metronome" group
  ()=>{group('met',"Metronome")},
  // 7. A clearly titled "Tempo shortcuts" group
  ()=>{group('time',"Tempo shortcuts")},
  // 8. A clearly titled "Backing and drone" group
  ()=>{group('back',"Backing and drone")},
  // 9. A clearly titled "Speed trainer" group
  ()=>{group('train',"Speed trainer")},
  // 10. A clearly titled "Gap click" group
  ()=>{group('click',"Gap click")},
  // 11. A clearly titled "Session timer" group
  ()=>{group('clock',"Session timer")},
  // 12. A clearly titled "Progress and tools" group
  ()=>{group('more',"Progress and tools")},
  // 13. Large Start / Stop metronome button
  ()=>{button('met','▶ Start metronome','met',()=>src('btnMet').click())},
  // 14. Metronome button says Start or Stop
  ()=>{onSync(()=>{const on=/■|stop/i.test(src('btnMet').textContent),b=find('met');txt(b,on?'■ Stop metronome':'▶ Start metronome');flag(b,on)})},
  // 15. Tap-tempo button
  ()=>{button('met','👆 Tap tempo','tap',()=>act('tap'))},
  // 16. Tempo slider
  ()=>{range('met','rngBpm','Tempo (BPM)')},
  // 17. Fine tempo button − 5 BPM
  ()=>{button('met',"\u2212 5 BPM",'n-5',()=>setTempo(+src('rngBpm').value+(-5)))},
  // 18. Fine tempo button − 1 BPM
  ()=>{button('met',"\u2212 1 BPM",'n-1',()=>setTempo(+src('rngBpm').value+(-1)))},
  // 19. Fine tempo button + 1 BPM
  ()=>{button('met',"+ 1 BPM",'n1',()=>setTempo(+src('rngBpm').value+(1)))},
  // 20. Fine tempo button + 5 BPM
  ()=>{button('met',"+ 5 BPM",'n5',()=>setTempo(+src('rngBpm').value+(5)))},
  // 21. Beats-per-bar picker
  ()=>{pick('met','selBeats','Beats per bar')},
  // 22. Subdivision picker
  ()=>{pick('met','selSub','Clicks between beats')},
  // 23. One-tap tempo 40 (Largo)
  ()=>{button('time','40 Largo','t40',()=>setTempo(40))},
  // 24. One-tap tempo 60 (Slow)
  ()=>{button('time','60 Slow','t60',()=>setTempo(60))},
  // 25. One-tap tempo 80 (Andante)
  ()=>{button('time','80 Andante','t80',()=>setTempo(80))},
  // 26. One-tap tempo 100 (Moderate)
  ()=>{button('time','100 Moderate','t100',()=>setTempo(100))},
  // 27. One-tap tempo 120 (Allegro)
  ()=>{button('time','120 Allegro','t120',()=>setTempo(120))},
  // 28. One-tap tempo 140 (Fast)
  ()=>{button('time','140 Fast','t140',()=>setTempo(140))},
  // 29. One-tap tempo 160 (Vivace)
  ()=>{button('time','160 Vivace','t160',()=>setTempo(160))},
  // 30. One-tap tempo 200 (Presto)
  ()=>{button('time','200 Presto','t200',()=>setTempo(200))},
  // 31. Half-tempo button for learning a hard passage
  ()=>{button('time','Half','half',()=>setTempo(Math.round(+src('rngBpm').value/2)))},
  // 32. Double-tempo button
  ()=>{button('time','Double','double',()=>setTempo(+src('rngBpm').value*2))},
  // 33. Random-tempo button
  ()=>{button('time','🎲 Random','rand',()=>press('[data-x=bpmRand]'))},
  // 34. Lowest random tempo box
  ()=>{number('time','x_rmin','Random from')},
  // 35. Highest random tempo box
  ()=>{number('time','x_rmax','Random to')},
  // 36. The current tempo shortcut is highlighted
  ()=>{onSync(()=>{const v=+src('rngBpm').value;panel.querySelectorAll('[data-do^=t]').forEach(b=>{const m=/^t(\d+)$/.exec(b.dataset.do);if(m)flag(b,+m[1]===v)})})},
  // 37. Drum groove picker
  ()=>{pick('back','selDrum','Drum groove')},
  // 38. Random-groove button
  ()=>{button('back','🎲 Random groove','drum',()=>press('#x101drr, [data-x=drRand10]'))},
  // 39. Drone note picker for tuning your ear
  ()=>{pick('back','selDrone','Drone')},
  // 40. Bass-notes switch
  ()=>{check('back','chkBass','Bass notes')},
  // 41. Count-in switch
  ()=>{check('back','chkCount','Count-in')},
  // 42. Mix slider
  ()=>{range('back','rngMix','Mix')},
  // 43. Humanize-strum slider
  ()=>{range('back','rngHuman','Humanize strum')},
  // 44. Speed trainer switch in its own group
  ()=>{check('train','chkTrain','Speed up as I play')},
  // 45. BPM-added box with a plain label
  ()=>{number('train','numTrStep','Add BPM')},
  // 46. How-often box with a plain label
  ()=>{number('train','numTrBars','Every how many bars')},
  // 47. Top-speed box with a plain label
  ()=>{number('train','numTrMax','Up to BPM')},
  // 48. The speed trainer explains itself in one sentence
  ()=>{note('train',()=>src('chkTrain').checked?'Adds '+src('numTrStep').value+' BPM every '+src('numTrBars').value+' bars, up to '+src('numTrMax').value+'.':'Off. Switch on to speed up gradually while you play.')},
  // 49. Gap-click switch to test your inner timing
  ()=>{check('click','chkGap','Mute some bars')},
  // 50. Bars-played box
  ()=>{number('click','numGapP','Bars with click')},
  // 51. Bars-muted box
  ()=>{number('click','numGapM','Silent bars')},
  // 52. The gap click explains itself
  ()=>{note('click',()=>src('chkGap').checked?src('numGapP').value+' bar(s) with the click, then '+src('numGapM').value+' silent. Keep time yourself.':'Off. Switch on to practise keeping time without the click.')},
  // 53. A countdown for your practice session
  ()=>{clock()},
  // 54. One-tap 5-minute session
  ()=>{button('clock','5 min','s5',()=>startClock(5))},
  // 55. One-tap 10-minute session
  ()=>{button('clock','10 min','s10',()=>startClock(10))},
  // 56. One-tap 15-minute session
  ()=>{button('clock','15 min','s15',()=>startClock(15))},
  // 57. One-tap 25-minute session
  ()=>{button('clock','25 min','s25',()=>startClock(25))},
  // 58. End the session early
  ()=>{button('clock','End session','send',()=>endClock())},
  // 59. The metronome stops when the session ends
  ()=>{onEnd(()=>{if(/■|stop/i.test(src('btnMet').textContent))src('btnMet').click()})},
  // 60. Auto-stop box with a plain label
  ()=>{number('clock','x_astop','Auto-stop after minutes (0 = off)')},
  // 61. Daily challenge button
  ()=>{button('more','🎯 Daily challenge','daily',()=>act('daily'))},
  // 62. Practice log button
  ()=>{button('more','📈 Practice log','log',()=>act('logView'))},
  // 63. Tuner button
  ()=>{button('more','🎤 Tuner','tuner',()=>act('tunerToggle'))},
  // 64. Stop-all-sound button
  ()=>{button('more','■ Stop all sound','stopall',()=>act('stopAll'))},
  // 65. Practice lab shortcut
  ()=>{button('more','⚙ Practice lab…','lab',()=>press('[data-l56t=lab]'))},
  // 66. Keyboard: T taps the tempo, arrows change it
  ()=>{keys()},
  // 67. The panel lists those keys
  ()=>{note('met',()=>'Keys: T tap · ↑ ↓ change tempo by 1')},
  // 68. The panel has a spoken name
  ()=>{set(panel,'role','group');set(panel,'aria-label','Practice controls')},
  // 69. Controls stay in step with the menus and shortcuts
  ()=>{live()},
  ];
  /* outside #practice, so the menu toolbar does not fold these away */
  body.before(top);body.after(panel);
  steps.forEach((f,i)=>{try{f()}catch(e){console.warn('practice step',i,e)}});
  sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
