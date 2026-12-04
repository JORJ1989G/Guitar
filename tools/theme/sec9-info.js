/* Section 9: Information. Shows every topic on the page and adds ways to move around it. */
(function(){
 function start(){
  var sec=document.getElementById('sec_info'),info=document.getElementById('info');
  if(!sec||!info||!info.querySelector('[data-l35b]'))return setTimeout(start,500);
  if(sec.querySelector('.mrg-nav'))return;
  var KEY='mrg.infoclosed',closed=new Set(),timers=[],repeat=[],nav,jumpRow,status;
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var txt=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v};
  var heads=()=>[...info.querySelectorAll(':scope>h3[data-l35h]')];
  var keyOf=h=>h.dataset.l35b;
  var name=h=>[...h.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();
  var noteNames=()=>[...info.querySelectorAll('[data-act=note] b')].map(b=>b.textContent).join(' ');
  function summary(){const t=s=>(info.querySelector(s)?.innerText||'').replace(/\s*\n\s*/g,' ').trim();return [t('.big'),noteNames()&&'Notes: '+noteNames(),t('[data-l35b=formula]'),t('[data-l35b=desc]'),t('[data-l35b=aka]'),t('[data-l35b=key]')].filter(Boolean).join('\n')}
  function say(m){txt(status,m);setTimeout(()=>txt(status,''),2500)}
  function copy(t,ok){if(!t){say('Nothing to copy');return}const old=()=>{const a=el('textarea');a.value=t;document.body.append(a);a.select();let done=false;try{done=document.execCommand('copy')}catch(e){}a.remove();say(done?ok:'Copying is blocked in this browser')};navigator.clipboard?navigator.clipboard.writeText(t).then(()=>say(ok),old):old()}
  function bar(){jumpRow=el('div','mrg-jump');nav=el('div','mrg-nav');jumpRow.setAttribute('translate','no');info.before(jumpRow,nav)}
  function button(t,id,fn){const b=el('button','',t);b.type='button';b.dataset.do=id;b.onclick=()=>{fn();later()};nav.append(b)}
  function jumps(){const h=heads(),sig=h.map(name).join('|');if(jumpRow.dataset.sig===sig)return;jumpRow.dataset.sig=sig;jumpRow.replaceChildren(...h.map(x=>{const b=el('button','',name(x));b.type='button';b.onclick=()=>{closed.delete(keyOf(x));keep();run();const now=heads().find(y=>keyOf(y)===keyOf(x));now?.scrollIntoView({block:'start'});now?.focus({preventScroll:true})};return b}));jumpRow.classList.toggle('mrg-gone',!h.length)}
  function fold(){let off=false;for(const k of info.children){if(k.matches('h3[data-l35h]')){off=closed.has(keyOf(k));k.classList.remove('mrg-off');continue}if(k.matches('details[data-l35b=notes],.x20bar'))off=false;k.classList.toggle('mrg-off',off)}}
  function keep(){try{localStorage.setItem(KEY,JSON.stringify([...closed]))}catch(e){}}
  function load(){try{closed=new Set(JSON.parse(localStorage.getItem(KEY))||[])}catch(e){}}
  function flip(h){const k=keyOf(h);closed.has(k)?closed.delete(k):closed.add(k);keep();run()}
  function hear(){timers.forEach(clearTimeout);const n=[...info.querySelectorAll('[data-act=note]')].map(b=>b.dataset.m);timers=n.map((m,i)=>setTimeout(()=>info.querySelector('[data-act=note][data-m="'+m+'"]')?.click(),i*380))}
  function key(d){const t=(document.querySelector('#x20v_root')?.textContent||'').replace(/.*:|▾/g,'').trim(),N=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'],F={'D♭':1,'E♭':3,'G♭':6,'A♭':8,'B♭':10};let i=N.indexOf(t);if(i<0)i=F[t]??-1;if(i<0){const m=/^([A-G][♯♭]?)/.exec(info.querySelector('.big')?.textContent.replace('Intervals from ','')||'');if(m){i=N.indexOf(m[1]);if(i<0)i=F[m[1]]??-1}}if(i<0)return;document.querySelector('[data-act=root][data-v="'+(i+d+12)%12+'"]')?.click()}
  function print_(){const w=window.open('','_blank');if(!w){say('The browser blocked the print window');return}const p=w.document.createElement('pre');p.style.cssText='font:15px/1.6 system-ui;white-space:pre-wrap';p.textContent=summary();w.document.title='Music facts';w.document.body.append(p);setTimeout(()=>w.print(),300)}
  var mo=new MutationObserver(()=>later());
  function run(){mo.disconnect();repeat.forEach(f=>{try{f()}catch(e){console.warn('info',e)}});mo.observe(info,{childList:true,subtree:true})}
  var t,later=()=>{clearTimeout(t);t=setTimeout(run,100)};
  var steps=[
  // 1. A jump bar to every topic in the section
  ()=>{bar()},
  // 2. Jump bar lists only the topics that exist now
  ()=>{repeat.push(()=>{jumps()})},
  // 3. Each heading folds its topic away or opens it
  ()=>{repeat.push(()=>{heads().forEach(h=>{set(h,'tabindex','0');set(h,'role','button');set(h,'aria-expanded',String(!closed.has(keyOf(h))))})})},
  // 4. Tap a heading to fold it
  ()=>{info.addEventListener('click',ev=>{const h=ev.target.closest('h3[data-l35h]');if(h&&!ev.target.closest('button,a,input,select'))flip(h)})},
  // 5. Enter or Space folds a focused heading
  ()=>{info.addEventListener('keydown',ev=>{if((ev.key==='Enter'||ev.key===' ')&&ev.target.matches('h3[data-l35h]')){ev.preventDefault();ev.stopPropagation();flip(ev.target)}})},
  // 6. Folded topics stay folded when the key changes
  ()=>{repeat.push(()=>{fold()})},
  // 7. Folded topics are remembered next visit
  ()=>{load()},
  // 8. Open-all button
  ()=>{button('Open all','openall',()=>{closed.clear();keep();run()})},
  // 9. Close-all button for a short overview
  ()=>{button('Close all','closeall',()=>{heads().forEach(h=>closed.add(keyOf(h)));keep();run()})},
  // 10. Brightness ladder and notes start opened
  ()=>{repeat.push(()=>{info.querySelectorAll('details.x23h:not([data-mrg])').forEach(d=>{d.dataset.mrg=1;d.open=true})})},
  // 11. Play all the notes in order
  ()=>{button('▶ Hear the notes','hear',hear)},
  // 12. Stop the note playback
  ()=>{button('■ Stop','stop',()=>{timers.forEach(clearTimeout);timers=[];document.querySelector('[data-act=stopAll]')?.click()})},
  // 13. Copy a plain-text summary of the key facts
  ()=>{button('Copy summary','copy',()=>copy(summary(),'Summary copied'))},
  // 14. Copy just the note names
  ()=>{button('Copy notes','copynotes',()=>copy(noteNames(),'Notes copied'))},
  // 15. Copy the chord names
  ()=>{button('Copy chords','copychords',()=>copy([...info.querySelectorAll('[data-act=diat] b')].map(b=>b.textContent).join('  '),'Chords copied'))},
  // 16. Chord copy is disabled when there are no chords
  ()=>{repeat.push(()=>{nav.querySelector('[data-do=copychords]').disabled=!info.querySelector('[data-act=diat]')})},
  // 17. Previous key without leaving the section
  ()=>{button('‹ Key down','down',()=>key(-1))},
  // 18. Next key without leaving the section
  ()=>{button('Key up ›','up',()=>key(1))},
  // 19. Next key around the circle of fifths
  ()=>{button('Up a 5th','fifth',()=>key(7))},
  // 20. Back to the fretboard button
  ()=>{button('Show the neck ↑','neck',()=>document.getElementById('sec_boardCard').scrollIntoView({block:'start'}))},
  // 21. Print button for a study sheet
  ()=>{button('Print this page of facts','print',print_)},
  // 22. A short confirmation appears after copying
  ()=>{status=el('p','mrg-status');set(status,'role','status');nav.after(status)},
  // 23. Note buttons say what they do
  ()=>{repeat.push(()=>{info.querySelectorAll("[data-act=note]").forEach(b=>{set(b,'aria-label','Play '+b.textContent);set(b,'title','Play '+b.textContent)})})},
  // 24. Chord buttons say they show the chord
  ()=>{repeat.push(()=>{info.querySelectorAll("[data-act=diat]").forEach(b=>{set(b,'aria-label','Show chord '+b.querySelector('b').textContent);set(b,'title','Show chord '+b.querySelector('b').textContent)})})},
  // 25. Mode buttons say they jump to the mode
  ()=>{repeat.push(()=>{info.querySelectorAll("[data-act=modejump]").forEach(b=>{set(b,'aria-label','Go to '+[...b.children].map(x=>x.textContent).join(' '));set(b,'title','Go to '+[...b.children].map(x=>x.textContent).join(' '))})})},
  // 26. Scale buttons say they open the scale
  ()=>{repeat.push(()=>{info.querySelectorAll(".chips [data-act=scalejump]").forEach(b=>{set(b,'aria-label','Open scale '+[...b.children].map(x=>x.textContent).join(' '));set(b,'title','Open scale '+[...b.children].map(x=>x.textContent).join(' '))})})},
  // 27. Substitute chords say they can be tried
  ()=>{repeat.push(()=>{info.querySelectorAll("[data-act=chordgo]").forEach(b=>{set(b,'aria-label','Try '+[...b.children].map(x=>x.textContent).join(', '));set(b,'title','Try '+[...b.children].map(x=>x.textContent).join(', '))})})},
  // 28. Capo shapes say what they do
  ()=>{repeat.push(()=>{info.querySelectorAll("[data-act=capoShape]").forEach(b=>{set(b,'aria-label','Use '+[...b.children].map(x=>x.textContent).join(', '));set(b,'title','Use '+[...b.children].map(x=>x.textContent).join(', '))})})},
  // 29. Interval buttons say they isolate the interval
  ()=>{repeat.push(()=>{info.querySelectorAll("[data-act=ivpick]").forEach(b=>{set(b,'aria-label','Show only '+[...b.children].map(x=>x.textContent).join(' '));set(b,'title','Show only '+[...b.children].map(x=>x.textContent).join(' '))})})},
  // 30. The selected chip is announced
  ()=>{repeat.push(()=>{info.querySelectorAll('.chip').forEach(b=>{if(b.classList.contains('on'))set(b,'aria-current','true');else b.removeAttribute('aria-current')})})},
  // 31. Chord overlay picker has a spoken name
  ()=>{repeat.push(()=>{set(info.querySelector('#selOv'),'aria-label','Overlay a chord on the neck')})},
  // 32. Scale comparison picker has a spoken name
  ()=>{repeat.push(()=>{set(info.querySelector('#selCmp'),'aria-label','Compare with another scale')})},
  // 33. Notes box has a helpful placeholder
  ()=>{repeat.push(()=>{set(info.querySelector('#txtNote'),'placeholder','Fingerings, songs that use it, things to remember…')})},
  // 34. Notes box has a spoken name
  ()=>{repeat.push(()=>{set(info.querySelector('#txtNote'),'aria-label','My notes')})},
  // 35. Notes box shows how much you have written
  ()=>{repeat.push(()=>{const t=info.querySelector('#txtNote');if(t){let n=t.parentNode.querySelector('.mrg-count');if(!n){n=el('p','mrg-count');t.after(n)}const w=(t.value.trim().match(/\S+/g)||[]).length;txt(n,w?w+' word'+(w>1?'s':'')+' · saved with the app':'Nothing written yet')}})},
  // 36. Note clock picture has a spoken description
  ()=>{repeat.push(()=>{const s=info.querySelector('[data-l35b=clock] svg');if(s){set(s,'role','img');set(s,'aria-label','Note circle: '+noteNames())}})},
  // 37. Inversion table is labelled
  ()=>{repeat.push(()=>{const t=info.querySelector('table.t');if(t)set(t,'aria-label','Chord inversions')})},
  // 38. The title is marked as a heading for screen readers
  ()=>{repeat.push(()=>{const t=info.querySelector('.big');if(t){set(t,'role','heading');set(t,'aria-level','3')}})},
  // 39. Shortcut: [ and ] fold or open every topic
  ()=>{info.addEventListener('keydown',ev=>{if(ev.target.matches('textarea,input,select'))return;if(ev.key==='{'||ev.key==='}'){ev.preventDefault();nav.querySelector('[data-do='+(ev.key==='{'?'closeall':'openall')+']').click()}})},
  // 40. The shortcut bar has a spoken name
  ()=>{set(nav,'role','toolbar');set(nav,'aria-label','Information shortcuts')},
  // 41. Jump buttons have a spoken name
  ()=>{set(jumpRow,'role','navigation');set(jumpRow,'aria-label','Topics')},
  // 42. Random key button for self-study
  ()=>{button('🎲 Random key','rand',()=>key(1+(Math.random()*11|0)))},
  // 43. Back to C button
  ()=>{button('↺ C','c',()=>document.querySelector('[data-act=root][data-v=\'0\']')?.click())},
  // 44. One-tap switch to Scales facts
  ()=>{button('Scales facts','mscales',()=>document.querySelector('.fl-tab[data-v=scales]')?.click())},
  // 45. One-tap switch to Chords facts
  ()=>{button('Chords facts','mchords',()=>document.querySelector('.fl-tab[data-v=chords]')?.click())},
  // 46. One-tap switch to Intervals facts
  ()=>{button('Intervals facts','mintervals',()=>document.querySelector('.fl-tab[data-v=intervals]')?.click())},
  // 47. Save the summary as a text file
  ()=>{button('Save as text file','save',()=>{const a=el('a');a.href=URL.createObjectURL(new Blob([summary()],{type:'text/plain'}));a.download='music-facts.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)})},
  // 48. Jump to practice with a metronome
  ()=>{button('Practise this ↓','practise',()=>{const p=document.getElementById('sec_practice');p.open=true;p.scrollIntoView({block:'start'})})},
  // 49. Jump to the piano and staff
  ()=>{button('See on piano ↓','piano',()=>{const p=document.getElementById('sec_alt');p.open=true;p.scrollIntoView({block:'start'})})},
  ];
  steps.forEach((f,i)=>{try{f()}catch(e){console.warn('info step',i,e)}});
  ['input','change','toggle','click'].forEach(n=>sec.addEventListener(n,later,true));
  run();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
