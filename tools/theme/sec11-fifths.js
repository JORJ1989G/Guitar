/* Section 11: Circle of fifths. Keyboard access, key facts, chords, sound, tour and quizzes. */
(function(){
 function start(){
  var sec=document.getElementById('fifths'),body=document.getElementById('fifthsBody');
  if(!sec||!body||!body.querySelector('svg'))return setTimeout(start,500);
  if(sec.querySelector('.mrg-nav'))return;
  var NS='http://www.w3.org/2000/svg',repeat=[],o={},tour=0,ctx,nodes=[],q=null,score={r:0,n:0};
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var txt=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v};
  var MAJ=['C','G','D','A','E','B','F♯','D♭','A♭','E♭','B♭','F'],MIN=['A','E','B','F♯','C♯','G♯','E♭','B♭','F','C','G','D'];
  var other=t=>t==='maj'?'min':'maj';
  var pcAt=(i,t)=>(i*7+(t==='min'?9:0))%12;
  function keyOf(pc,type){
   const i=((type==='min'?(pc+3)%12:pc)*7)%12,tonic=(type==='min'?MIN:MAJ)[i],steps=type==='min'?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11];
   const L='CDEFGAB',base=[0,2,4,5,7,9,11],li=L.indexOf(tonic[0]);
   const notes=steps.map((s,k)=>{const l=(li+k)%7,d=((pc+s-base[l]+18)%12)-6;return L[l]+({'-2':'𝄫','-1':'♭','0':'','1':'♯','2':'𝄪'})[d]});
   const n=i<=6?i:12-i,sign=i<=6?'♯':'♭',acc=(i<=6?'FCGDAEB':'BEADGCF').slice(0,n).split('').map(x=>x+sign);
   const qual=type==='min'?['m','°','','m','m','','']:['','m','m','','','m','°'];
   return {pc,type,i,tonic,steps,notes,acc,name:tonic+(type==='min'?' minor':' major'),sigText:n?n+' '+(i<=6?'sharp':'flat')+(n>1?'s':''):'no sharps or flats',sigShort:n?n+sign:'no ♯ or ♭',chords:notes.map((x,k)=>x+qual[k]),romans:type==='min'?['i','ii°','III','iv','v','VI','VII']:['I','ii','iii','IV','V','vi','vii°']}}
  function cur(){const m=/^(\S+)\s+(major|minor)/.exec(body.querySelector('.big')?.textContent||'C major')||[0,'C','major'];let pc=({C:0,D:2,E:4,F:5,G:7,A:9,B:11})[m[1][0]];for(const ch of m[1].slice(1))pc+=ch==='♯'||ch==='#'?1:ch==='♭'||ch==='b'?-1:0;return keyOf((pc+12)%12,m[2]==='minor'?'min':'maj')}
  var keys=()=>[...body.querySelectorAll('circle[data-act=cof]')];
  var circle=(pc,t)=>body.querySelector('circle[data-act=cof][data-pc="'+pc+'"][data-t='+t+']');
  var go=(pc,t)=>circle(pc,t)?.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  var move=d=>{const x=cur();go(pcAt((x.i+d+12)%12,x.type),x.type)};
  var triad=d=>{const x=cur(),s=k=>x.steps[k%7]+12*Math.floor(k/7);return [0,2,4].map(n=>x.pc+s(d+n))};
  function stopSound(){nodes.forEach(n=>{try{n.stop()}catch(e){}});nodes=[]}
  function stopAll(){stopSound();clearInterval(tour);tour=0;later()}
  function play(list){stopSound();try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume();const t0=ctx.currentTime+.05;list.forEach(([ns,at,len])=>ns.forEach(n=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=261.63*Math.pow(2,n/12);g.gain.setValueAtTime(0,t0+at);g.gain.linearRampToValueAtTime(.16/Math.sqrt(ns.length),t0+at+.02);g.gain.exponentialRampToValueAtTime(.001,t0+at+len);o.connect(g).connect(ctx.destination);o.start(t0+at);o.stop(t0+at+len+.05);nodes.push(o)}))}catch(e){say('Sound is not available')}}
  var rows=new Map();
  function row(name,val){let r=rows.get(name);if(!r){r=el('div','mrg-row');r.append(el('span','',name),el('b'));rows.set(name,r);facts.append(r)}txt(r.lastChild,val)}
  function block(cls,sig,make){let b=facts.querySelector('.'+cls);if(!b){b=el('div',cls);facts.append(b)}if(b.dataset.sig!==sig){b.dataset.sig=sig;b.replaceChildren(...make())}}
  function chips(id,list){block('mrg-chips',list.join(),()=>list.map(([n,r,d])=>{const b=el('button');b.type='button';b.dataset.deg=d;b.title='Hear '+n;b.append(el('b','',n),el('small','',r));return b}))}
  function progs(list){block('mrg-progs',list.map(p=>p.names).join(),()=>list.map(p=>{const b=el('button');b.type='button';b.dataset.prog=p.p.join();b.append(el('b','','▶ '+p.names),el('small','',p.label));return b}))}
  var summary=()=>{const x=cur();return [x.name,'Signature: '+x.sigText+(x.acc.length?' ('+x.acc.join(' ')+')':''),'Notes: '+x.notes.join(' '),'Chords: '+x.chords.join(' '),'Relative: '+keyOf(pcAt(x.i,other(x.type)),other(x.type)).name].join('\n')};
  function say(m){txt(msg,m);setTimeout(()=>txt(msg,''),2500)}
  function copy(t,ok){const old=()=>{const a=el('textarea');a.value=t;document.body.append(a);a.select();let d=false;try{d=document.execCommand('copy')}catch(e){}a.remove();say(d?ok:'Copying is blocked in this browser')};navigator.clipboard?navigator.clipboard.writeText(t).then(()=>say(ok),old):old()}
  var shuffle=a=>{for(let i=a.length-1;i>0;i--){const k=Math.random()*(i+1)|0;[a[i],a[k]]=[a[k],a[i]]}return a};
  function ask(kind){stopAll();const t=Math.random()<.5?'maj':'min',i=Math.random()*12|0,x=keyOf(pcAt(i,t),t);let text,right,pool;
   if(kind==='sig'){text='How many sharps or flats are in '+x.name+'?';right=x.sigShort;pool=[...Array(12)].map((_,k)=>keyOf(pcAt(k,'maj'),'maj').sigShort)}
   else if(kind==='rel'){text='What is the relative key of '+x.name+'?';right=keyOf(pcAt(i,other(t)),other(t)).name;pool=[...Array(12)].map((_,k)=>keyOf(pcAt(k,other(t)),other(t)).name)}
   else{text='Which key is a fifth above '+x.name+'?';right=keyOf(pcAt((i+1)%12,t),t).name;pool=[...Array(12)].map((_,k)=>keyOf(pcAt(k,t),t).name)}
   q={kind,right};const opts=shuffle([right,...shuffle([...new Set(pool)].filter(p=>p!==right)).slice(0,3)]);
   const b=(label,attr,val)=>{const e=el('button','',label);e.type='button';e.setAttribute(attr,val);return e};
   quiz.replaceChildren(el('p','',text),...opts.map(p=>b(p,'data-ans',p)),el('p','mrg-result',''),b('Next question','data-next',''),b('Close quiz','data-close',''));quiz.classList.toggle('mrg-gone',false);later()}
  function endQuiz(){q=null;quiz.classList.toggle('mrg-gone',true);later()}
  var nav=el('div','mrg-nav'),msg=el('div','mrg-msg'),quiz=el('div','mrg-quizbox'),facts=el('div','mrg-facts');quiz.classList.toggle('mrg-gone',true);
  body.before(nav,msg,quiz);body.after(facts);
  function button(t,id,fn){const b=el('button','',t);b.type='button';b.dataset.do=id;b.onclick=()=>{fn();later()};nav.append(b)}
  var press=(id,on)=>set(nav.querySelector('[data-do='+id+']'),'aria-pressed',String(!!on));
  var mo=new MutationObserver(()=>later());
  function run(){mo.disconnect();repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('fifths',i,e)}});mo.observe(body,{childList:true,subtree:true})}
  var t;function later(){clearTimeout(t);t=setTimeout(run,60)}
  var steps=[
  // 1. Every key on the circle can be reached with the keyboard
  ()=>{repeat.push(()=>{keys().forEach(k=>set(k,'tabindex','0'))})},
  // 2. Each key is announced as a button
  ()=>{repeat.push(()=>{keys().forEach(k=>set(k,'role','button'))})},
  // 3. Each key has a spoken name with its signature
  ()=>{repeat.push(()=>{keys().forEach(k=>{const x=keyOf(+k.dataset.pc,k.dataset.t);set(k,'aria-label',x.name+', '+x.sigText)})})},
  // 4. Hovering a key shows its signature
  ()=>{repeat.push(()=>{keys().forEach(k=>{if(k.querySelector('title'))return;const x=keyOf(+k.dataset.pc,k.dataset.t),t=document.createElementNS(NS,'title');t.textContent=x.name+' – '+x.sigText;k.append(t)})})},
  // 5. Enter or Space chooses the focused key
  ()=>{body.addEventListener('keydown',ev=>{const k=ev.target.closest('circle[data-act=cof]');if(k&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();ev.stopPropagation();go(+k.dataset.pc,k.dataset.t);setTimeout(()=>circle(+k.dataset.pc,k.dataset.t)?.focus(),150)}})},
  // 6. Arrow keys walk around the circle
  ()=>{body.addEventListener('keydown',ev=>{const k=ev.target.closest('circle[data-act=cof]');if(!k)return;const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[ev.key];if(!d)return;ev.preventDefault();ev.stopPropagation();const t=k.dataset.t,i=(keyOf(+k.dataset.pc,t).i+d+12)%12;circle(pcAt(i,t),t)?.focus()})},
  // 7. The chosen key is marked as pressed
  ()=>{repeat.push(()=>{const x=cur();keys().forEach(k=>set(k,'aria-pressed',String(+k.dataset.pc===x.pc&&k.dataset.t===x.type)))})},
  // 8. The chosen key gets a bold ring
  ()=>{repeat.push(()=>{const x=cur();keys().forEach(k=>k.classList.toggle('mrg-sel',+k.dataset.pc===x.pc&&k.dataset.t===x.type))})},
  // 9. The two neighbouring keys are outlined
  ()=>{repeat.push(()=>{const x=cur();keys().forEach(k=>{const d=(keyOf(+k.dataset.pc,k.dataset.t).i-x.i+12)%12;k.classList.toggle('mrg-near',k.dataset.t===x.type&&(d===1||d===11))})})},
  // 10. The relative key is outlined with dashes
  ()=>{repeat.push(()=>{const x=cur();keys().forEach(k=>k.classList.toggle('mrg-rel',k.dataset.t!==x.type&&keyOf(+k.dataset.pc,k.dataset.t).i===x.i))})},
  // 11. The other keys can be dimmed to focus on the family
  ()=>{repeat.push(()=>{sec.classList.toggle('mrg-focus',!!o.focus)})},
  // 12. The key is named in the middle of the circle
  ()=>{repeat.push(()=>{const s=body.querySelector('svg');if(!s)return;let t=s.querySelector('.mrg-centre');if(!t){t=document.createElementNS(NS,'text');t.setAttribute('class','mrg-centre');t.setAttribute('x',135);t.setAttribute('y',128);s.append(t)}const x=cur();txt(t,x.tonic+(x.type==='min'?'m':''))})},
  // 13. The signature is shown under it
  ()=>{repeat.push(()=>{const s=body.querySelector('svg');if(!s)return;let t=s.querySelector('.mrg-centre2');if(!t){t=document.createElementNS(NS,'text');t.setAttribute('class','mrg-centre2');t.setAttribute('x',135);t.setAttribute('y',150);s.append(t)}txt(t,cur().sigShort)})},
  // 14. The notes of the key are listed with correct spelling
  ()=>{repeat.push(()=>{row('Notes',cur().notes.join('  '))})},
  // 15. Sharps or flats are named in order
  ()=>{repeat.push(()=>{const x=cur();row('Signature',x.sigText+(x.acc.length?': '+x.acc.join(' '):''))})},
  // 16. The relative key is named
  ()=>{repeat.push(()=>{const x=cur(),r=keyOf(pcAt(x.i,other(x.type)),other(x.type));row('Relative',x.i===6?(x.type==='maj'?'D♯ / E♭ minor':'G♭ / F♯ major'):r.name)})},
  // 17. The parallel key is named
  ()=>{repeat.push(()=>{const x=cur(),p=keyOf(x.pc,other(x.type));row('Parallel',p.name)})},
  // 18. The key a fifth up is named
  ()=>{repeat.push(()=>{const x=cur();row('A fifth up',keyOf(pcAt((x.i+1)%12,x.type),x.type).name)})},
  // 19. The key a fourth up is named
  ()=>{repeat.push(()=>{const x=cur();row('A fourth up',keyOf(pcAt((x.i+11)%12,x.type),x.type).name)})},
  // 20. All seven chords of the key are shown
  ()=>{repeat.push(()=>{const x=cur();chips('chords',x.chords.map((n,i)=>[n,x.romans[i],i]))})},
  // 21. Common progressions are spelled out in the key
  ()=>{repeat.push(()=>{const x=cur(),list=x.type==='maj'?[[0,3,4],[1,4,0],[0,4,5,3]]:[[0,3,4],[0,5,2,6],[0,6,5,6]];progs(list.map(p=>({p,label:p.map(i=>x.romans[i]).join(' – '),names:p.map(i=>x.chords[i]).join(' – ')})))})},
  // 22. A memory tip for the sharp and flat order
  ()=>{repeat.push(()=>{const x=cur();row('Memory tip',x.i===0?'No sharps or flats to remember':x.i<=6?'Sharps arrive as F C G D A E B':'Flats arrive as B E A D G C F')})},
  // 23. Hear the scale of the chosen key
  ()=>{button('▶ Hear scale','scale',()=>{const x=cur();play(x.steps.concat(12).map((s,i)=>[[x.pc+s],i*.32,.3]))})},
  // 24. Hear the home chord
  ()=>{button('▶ Home chord','home',()=>play([[triad(0),0,1.2]]))},
  // 25. Tap any chord to hear it
  ()=>{facts.addEventListener('click',ev=>{const b=ev.target.closest('[data-deg]');if(b)play([[triad(+b.dataset.deg),0,1]])})},
  // 26. Tap a progression to hear it
  ()=>{facts.addEventListener('click',ev=>{const b=ev.target.closest('[data-prog]');if(b)play(b.dataset.prog.split(',').map((d,i)=>[triad(+d),i*.9,.85]))})},
  // 27. Stop button for sound and tours
  ()=>{button('■ Stop','stop',stopAll)},
  // 28. Escape also stops
  ()=>{sec.addEventListener('keydown',ev=>{if(ev.key==='Escape')stopAll()})},
  // 29. Closing the card stops sound
  ()=>{sec.addEventListener('toggle',()=>{if(!sec.open)stopAll()})},
  // 30. Leaving the page stops sound
  ()=>{document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAll()})},
  // 31. Step clockwise by a fifth
  ()=>{button('Fifth up ›','up',()=>move(1))},
  // 32. Step anticlockwise by a fourth
  ()=>{button('‹ Fourth up','down',()=>move(-1))},
  // 33. Jump to the relative major or minor
  ()=>{button('Relative key','rel',()=>{const x=cur(),t=other(x.type);go(pcAt(x.i,t),t)})},
  // 34. Jump to the parallel key
  ()=>{button('Parallel key','par',()=>{const x=cur();go(x.pc,other(x.type))})},
  // 35. Pick a random key
  ()=>{button('🎲 Random key','rand',()=>{const x=cur();go(pcAt((x.i+1+(Math.random()*11|0))%12,x.type),x.type)})},
  // 36. Return to C major
  ()=>{button('C major','home-c',()=>go(0,'maj'))},
  // 37. Take an automatic tour round the circle
  ()=>{button('Tour the circle','tour',()=>{if(tour){stopAll();return}tour=setInterval(()=>move(1),2200);move(1)})},
  // 38. The tour button shows when a tour is running
  ()=>{repeat.push(()=>{press('tour',!!tour);txt(nav.querySelector('[data-do=tour]'),tour?'Stop tour':'Tour the circle')})},
  // 39. Quiz: how many sharps or flats?
  ()=>{button('Quiz: signature','q1',()=>ask('sig'))},
  // 40. Quiz: find the relative key
  ()=>{button('Quiz: relative','q2',()=>ask('rel'))},
  // 41. Quiz: which key is a fifth up?
  ()=>{button('Quiz: fifth up','q3',()=>ask('five'))},
  // 42. Quiz answers are checked at once
  ()=>{quiz.addEventListener('click',ev=>{const b=ev.target.closest('[data-ans]');if(!b||!q)return;const ok=b.dataset.ans===q.right;score.n++;if(ok)score.r++;quiz.querySelectorAll('[data-ans]').forEach(x=>{x.disabled=true;if(x.dataset.ans===q.right)x.classList.add('mrg-right')});if(!ok)b.classList.add('mrg-wrong');txt(quiz.querySelector('.mrg-result'),(ok?'Correct. ':'Not quite – it is '+q.right+'. ')+'Score '+score.r+' of '+score.n)})},
  // 43. Next question button
  ()=>{quiz.addEventListener('click',ev=>{if(ev.target.closest('[data-next]'))ask(q.kind)})},
  // 44. Close the quiz and bring the answers back
  ()=>{quiz.addEventListener('click',ev=>{if(ev.target.closest('[data-close]'))endQuiz()})},
  // 45. Facts hide during a quiz so answers are not given away
  ()=>{repeat.push(()=>{facts.classList.toggle('mrg-gone',!!q);sec.classList.toggle('mrg-quiz',!!q)})},
  // 46. Show or hide the inner minor ring
  ()=>{button('Hide minor ring','minor',()=>{o.nominor=!o.nominor})},
  // 47. Focus mode on the key family
  ()=>{button('Focus family','focus',()=>{o.focus=!o.focus})},
  // 48. Larger circle on demand
  ()=>{button('Bigger circle','big',()=>{o.big=!o.big})},
  // 49. Option buttons show their state
  ()=>{repeat.push(()=>{press('minor',o.nominor);press('focus',o.focus);press('big',o.big);sec.classList.toggle('mrg-nominor',!!o.nominor);sec.classList.toggle('mrg-big',!!o.big)})},
  // 50. Options are remembered
  ()=>{try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.fifths'))||{})}catch(e){}},
  // 51. Options are saved as they change
  ()=>{repeat.push(()=>{try{localStorage.setItem('mrg.fifths',JSON.stringify(o))}catch(e){}})},
  // 52. Copy the key facts
  ()=>{button('Copy key facts','copy',()=>copy(summary(),'Key facts copied'))},
  // 53. Save a table of all keys
  ()=>{button('Save all keys','save',()=>{const rows=['maj','min'].flatMap(t=>[...Array(12)].map((_,i)=>{const x=keyOf(pcAt(i,t),t);return x.name+' | '+x.sigText+' | '+x.notes.join(' ')}));const a=el('a');a.href=URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/plain'}));a.download='circle-of-fifths.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)})},
  // 54. Jump to the neck to see the key
  ()=>{button('Show the neck ↑','neck',()=>{const p=document.getElementById('sec_fretboard')||document.querySelector('details.sec');p.open=true;p.scrollIntoView({block:'start'})})},
  // 55. Messages are announced politely
  ()=>{set(msg,'role','status')},
  // 56. Tool bar is named for screen readers
  ()=>{set(nav,'role','group');set(nav,'aria-label','Circle of fifths tools')},
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('fifths step',i,e)}});
  run();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
