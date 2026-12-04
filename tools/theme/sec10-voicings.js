/* Section 10: Chord voicings. Filtering, sorting, favourites and clearer shape cards. */
(function(){
 function start(){
  var sec=document.getElementById('sec_voicings'),box=document.getElementById('voicings');
  if(!sec||!box)return setTimeout(start,500);
  if(sec.querySelector('.mrg-nav'))return;
  var KEY='mrg.voicings',FKEY='mrg.voicefav',timers=[],repeat=[],nav,status,count,picked,none,empty,fav=new Set();
  var f={area:'',bass:'',count:'',span:'',barre:'',sort:'neck',onlyfav:false,quiz:false,big:false,nocaged:false};
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var txt=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v};
  var cards=()=>[...box.querySelectorAll('.vo')];
  var voices=()=>[...box.querySelectorAll('.vo[data-act=voice]')];
  var shown=()=>voices().filter(v=>!v.classList.contains('mrg-off')).sort((a,b)=>a.style.order-b.style.order);
  var sel=()=>box.querySelector('.vo.on');
  function info(v){const t=(v.dataset.fr||'').split(/\s+/),fr=t.map(x=>x==='x'?null:+x),on=fr.filter(x=>x>0),min=on.length?Math.min(...on):0,max=on.length?Math.max(...on):0,open=fr.includes(0),barre=!open&&on.filter(x=>x===min).length>1,strings=fr.filter(x=>x!==null).length,span=max-min,bass=6-fr.findIndex(x=>x!==null),where=open&&max<=4?'Open':'Fret '+min,score=span+(barre?2:0)+(min>=12?1:0)+(strings===6&&barre?1:0),level=score<=2?'Easy':score<=4?'Medium':'Hard';return {open,min,barre,strings,span,bass,where,score,level}}
  var chord=()=>(box.querySelector('h3')?.firstChild?.textContent||'').replace('Voicings for','').trim();
  var favKey=v=>chord()+'|'+v.dataset.fr;
  function match(v){const i=info(v);if(f.onlyfav&&!fav.has(favKey(v)))return false;if(f.area==='open'&&!i.open)return false;if(f.area==='low'&&!(i.min>=1&&i.min<=5))return false;if(f.area==='mid'&&!(i.min>=6&&i.min<=11))return false;if(f.area==='high'&&i.min<12)return false;if(f.bass&&i.bass!==+f.bass)return false;if(f.count==='4'&&i.strings>4)return false;if((f.count==='5'||f.count==='6')&&i.strings!==+f.count)return false;if(f.span&&i.span>+f.span)return false;if(f.barre&&i.barre!==(f.barre==='yes'))return false;return true}
  function tag(v,k,val){let s=v.querySelector('.mrg-'+k);if(!s){s=el('span','mrg-'+k);set(s,'aria-hidden','true');v.append(s)}txt(s,val);if(k==='level')set(s,'data-v',val)}
  var listText=()=>chord()+' voicings (strings low E to high E)\n'+shown().map(v=>v.dataset.fr+'   '+info(v).where+', '+info(v).level).join('\n');
  function say(m){txt(status.querySelector('.mrg-msg'),m);setTimeout(()=>txt(status.querySelector('.mrg-msg'),''),2500)}
  function copy(t,ok){if(!t){say('Tap a shape first');return}const old=()=>{const a=el('textarea');a.value=t;document.body.append(a);a.select();let done=false;try{done=document.execCommand('copy')}catch(e){}a.remove();say(done?ok:'Copying is blocked in this browser')};navigator.clipboard?navigator.clipboard.writeText(t).then(()=>say(ok),old):old()}
  function wake(s){['pointerdown','mousedown','focusin','focus'].forEach(n=>s.dispatchEvent(new Event(n,{bubbles:true})))}
  var tab=v=>document.querySelector('.fl-tab[data-v='+v+']')?.click();
  function stop(){timers.forEach(clearTimeout);timers=[]}
  function step(d){const l=shown();if(!l.length)return;let i=l.indexOf(sel());i=i<0?(d>0?0:l.length-1):(i+d+l.length)%l.length;l[i].click()}
  function pick(label,opts,id,fn){const w=el('label','',label),s=el('select');s.dataset.pick=id;s.append(...opts.map(o=>new Option(o[1],o[0])));s.onchange=ev=>{ev.stopPropagation();fn(s.value);later()};w.append(s);nav.append(w)}
  function button(t,id,fn){const b=el('button','',t);b.type='button';b.dataset.do=id;b.onclick=()=>{fn();later()};nav.append(b)}
  var press=(id,on)=>set(nav.querySelector('[data-do='+id+']'),'aria-pressed',String(!!on));
  function keep(){try{localStorage.setItem(KEY,JSON.stringify(f))}catch(e){}}
  function load(){try{Object.assign(f,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}try{fav=new Set(JSON.parse(localStorage.getItem(FKEY))||[])}catch(e){}}
  function saveFav(){try{localStorage.setItem(FKEY,JSON.stringify([...fav]))}catch(e){}}
  nav=el('div','mrg-nav');status=el('div','mrg-status');count=el('span');picked=el('span','mrg-picked');status.append(count,picked,el('span','mrg-msg'));
  none=el('div','mrg-none','No shapes match these filters. Tap “Clear filters” to see them all.');none.classList.toggle('mrg-gone',true);
  box.before(nav,status,none);
  var mo=new MutationObserver(()=>later());
  var watch=()=>mo.observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  function run(){mo.disconnect();repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('voicings',i,e)}});watch()}
  var t,later=()=>{clearTimeout(t);t=setTimeout(run,80)};
  var steps=[
  // 1. A friendly message replaces the empty card outside chord mode
  ()=>{empty=el('div','mrg-empty');empty.append(el('p','','Chord shapes appear here when a chord is selected.'));const b=el('button','','Show chord voicings');b.type='button';b.dataset.do='tochords';b.onclick=()=>{tab('chords');later()};empty.append(b);box.before(empty)},
  // 2. The message and tools swap automatically with the mode
  ()=>{repeat.push(()=>{const has=!!cards().length;empty.classList.toggle('mrg-gone',has);box.style.display=has?'':'none';nav.classList.toggle('mrg-gone',!has);status.classList.toggle('mrg-gone',!has)})},
  // 3. Pick the chord root without leaving the card
  ()=>{pick('Root',['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'].map((n,i)=>[i,n]),'root',v=>document.querySelector('[data-act=root][data-v="'+v+'"]')?.click())},
  // 4. Pick the chord type without leaving the card
  ()=>{pick('Chord type',[],'type',v=>{const s=document.getElementById('selChord');if(!s)return;wake(s);s.value=v;s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))})},
  // 5. The chord type list stays in step with the app
  ()=>{repeat.push(()=>{const s=document.getElementById('selChord'),m=nav.querySelector('[data-pick=type]');if(!s||!m)return;if(s.options.length<2)wake(s);if(m.options.length!==s.options.length){m.replaceChildren(...[...s.options].map(o=>new Option(o.textContent,o.value)))}if(m.value!==s.value)m.value=s.value})},
  // 6. The root list shows the current root
  ()=>{repeat.push(()=>{const m=nav.querySelector('[data-pick=root]'),t=(document.querySelector('#x20v_root')?.textContent||'').replace(/.*:|▾/g,'').trim(),o=[...m.options].find(o=>o.text===t);if(o&&m.value!==o.value)m.value=o.value})},
  // 7. Show every shape, or only open, low, middle or high ones
  ()=>{pick('Neck area',[['','Anywhere'],['open','Open strings'],['low','Frets 1–5'],['mid','Frets 6–11'],['high','Fret 12 and up']],'area',v=>{f.area=v})},
  // 8. Filter by which string carries the lowest note
  ()=>{pick('Bass string',[['','Any'],['6','6th (low E)'],['5','5th (A)'],['4','4th (D)']],'bass',v=>{f.bass=v})},
  // 9. Filter by how many strings ring
  ()=>{pick('Strings used',[['','Any number'],['6','All 6'],['5','5 strings'],['4','4 or fewer']],'count',v=>{f.count=v})},
  // 10. Filter by hand stretch
  ()=>{pick('Hand stretch',[['','Any'],['2','Up to 3 frets'],['3','Up to 4 frets']],'span',v=>{f.span=v})},
  // 11. Choose between barre and non-barre shapes
  ()=>{pick('Barre',[['','Either'],['no','No barre'],['yes','Barre only']],'barre',v=>{f.barre=v})},
  // 12. Sort shapes by neck position, ease or fullness
  ()=>{pick('Sort by',[['neck','Neck position'],['easy','Easiest first'],['full','Most strings first'],['fav','Favourites first']],'sort',v=>{f.sort=v})},
  // 13. Favourites-only view
  ()=>{button('★ Only favourites','onlyfav',()=>{f.onlyfav=!f.onlyfav})},
  // 14. Pressed state shows when favourites-only is on
  ()=>{repeat.push(()=>{press('onlyfav',f.onlyfav)})},
  // 15. Clear all filters in one tap
  ()=>{button('Clear filters','clear',()=>{Object.assign(f,{area:'',bass:'',count:'',span:'',barre:'',onlyfav:false,sort:'neck'});nav.querySelectorAll('select[data-pick]').forEach(s=>{if(!/root|type/.test(s.dataset.pick))s.selectedIndex=0})})},
  // 16. Each shape is read into fret numbers for filtering
  ()=>{repeat.push(()=>{voices().forEach(v=>{if(v.dataset.fr!=null)return;const t=v.querySelector('small')?.textContent.trim()||'';v.dataset.fr=t})})},
  // 17. Each shape has a spoken description
  ()=>{repeat.push(()=>{voices().forEach(v=>{const i=info(v);set(v,'aria-label','Chord shape, frets low to high: '+v.dataset.fr+', '+i.where+(i.barre?', barre':'')+(fav.has(favKey(v))?', favourite':''))})})},
  // 18. Hovering a shape explains it
  ()=>{repeat.push(()=>{voices().forEach(v=>{const i=info(v);set(v,'title',i.where+' · '+i.strings+' strings · '+i.level+(i.barre?' · barre':''))})})},
  // 19. Each shape is labelled with its position
  ()=>{repeat.push(()=>{voices().forEach(v=>tag(v,'pos',info(v).where))})},
  // 20. Each shape is rated easy, medium or hard
  ()=>{repeat.push(()=>{voices().forEach(v=>tag(v,'level',info(v).level))})},
  // 21. Barre shapes are marked
  ()=>{repeat.push(()=>{voices().forEach(v=>tag(v,'barre',info(v).barre?'Barre':''))})},
  // 22. Favourite shapes carry a star
  ()=>{repeat.push(()=>{voices().forEach(v=>tag(v,'star',fav.has(favKey(v))?'★':''))})},
  // 23. Selected shape is announced to screen readers
  ()=>{repeat.push(()=>{cards().forEach(v=>set(v,'aria-pressed',String(v.classList.contains('on'))))})},
  // 24. Filters hide shapes that do not match
  ()=>{repeat.push(()=>{voices().forEach(v=>v.classList.toggle('mrg-off',!match(v)))})},
  // 25. Sorting reorders the shapes on screen
  ()=>{repeat.push(()=>{const list=voices(),key={neck:v=>+v.dataset.i,easy:v=>info(v).score*100+ +v.dataset.i,full:v=>-info(v).strings*100+ +v.dataset.i,fav:v=>(fav.has(favKey(v))?0:1000)+ +v.dataset.i}[f.sort];[...list].sort((a,b)=>key(a)-key(b)).forEach((v,i)=>{if(v.style.order!==String(i))v.style.order=i})})},
  // 26. A live count says how many shapes are showing
  ()=>{repeat.push(()=>{const all=voices(),n=shown().length;txt(count,all.length?'Showing '+n+' of '+all.length+' shapes':'')})},
  // 27. Help appears when filters hide everything
  ()=>{repeat.push(()=>{none.classList.toggle('mrg-gone',!(voices().length&&!shown().length))})},
  // 28. The selected shape is described in words
  ()=>{repeat.push(()=>{const v=sel();txt(picked,v?'Selected: '+(v.dataset.fr||v.querySelector('small')?.textContent||'')+(v.dataset.fr?' · '+info(v).level:''):'Tap a shape to see and hear it')})},
  // 29. Filters are remembered between visits
  ()=>{load()},
  // 30. Filter choices are saved as they change
  ()=>{repeat.push(()=>{keep()})},
  // 31. Remembered choices are shown in the lists
  ()=>{repeat.push(()=>{nav.querySelectorAll('select[data-pick]').forEach(s=>{const k=s.dataset.pick;if(k in f&&s.value!==f[k])s.value=f[k]})})},
  // 32. Previous shape button
  ()=>{button('‹ Previous','prev',()=>step(-1))},
  // 33. Next shape button
  ()=>{button('Next ›','next',()=>step(1))},
  // 34. Random shape from the filtered list
  ()=>{button('🎲 Random shown','randshown',()=>{const l=shown();l[Math.random()*l.length|0]?.click()})},
  // 35. Hear only the filtered shapes, one after another
  ()=>{button('▶ Hear shown','hear',()=>{stop();shown().map(v=>v.dataset.i).forEach((i,n)=>timers.push(setTimeout(()=>box.querySelector('.vo[data-act=voice][data-i="'+i+'"]')?.click(),n*1100)))})},
  // 36. Stop the playback
  ()=>{button('■ Stop','stop',stop)},
  // 37. Add or remove the selected shape as a favourite
  ()=>{button('☆ Favourite','fav',()=>{const v=sel();if(!v||v.dataset.act!=='voice'){say('Tap a shape first');return}const k=favKey(v);fav.has(k)?fav.delete(k):fav.add(k);saveFav();say(fav.has(k)?'Added to favourites':'Removed from favourites')})},
  // 38. Copy the selected fingering
  ()=>{button('Copy shape','copy1',()=>{const v=sel();copy(v?chord()+': '+(v.dataset.fr||v.querySelector('small').textContent):'','Shape copied')})},
  // 39. Copy every shown fingering as a list
  ()=>{button('Copy list','copyall',()=>copy(listText(),'List copied'))},
  // 40. Save the shown fingerings as a text file
  ()=>{button('Save as text','save',()=>{const a=el('a');a.href=URL.createObjectURL(new Blob([listText()],{type:'text/plain'}));a.download='chord-voicings.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)})},
  // 41. Memory test: hide the fret numbers
  ()=>{button('Hide numbers','quiz',()=>{f.quiz=!f.quiz})},
  // 42. The hide-numbers button shows its state
  ()=>{repeat.push(()=>{press('quiz',f.quiz);sec.classList.toggle('mrg-quiz',!!f.quiz)})},
  // 43. Larger diagrams on demand
  ()=>{button('Bigger diagrams','big',()=>{f.big=!f.big})},
  // 44. The bigger-diagrams button shows its state
  ()=>{repeat.push(()=>{press('big',f.big);sec.classList.toggle('mrg-big',!!f.big)})},
  // 45. Hide or show the CAGED shapes
  ()=>{button('Hide CAGED','caged',()=>{f.nocaged=!f.nocaged})},
  // 46. The CAGED toggle updates its label and content
  ()=>{repeat.push(()=>{txt(nav.querySelector('[data-do=caged]'),f.nocaged?'Show CAGED':'Hide CAGED');const h=box.querySelectorAll(':scope>h3')[1],g=box.querySelector('[data-act=caged]')?.parentElement;[h,g].forEach(x=>x?.classList.toggle('mrg-off',!!f.nocaged))})},
  // 47. Jump to the neck to see the shape
  ()=>{button('Show the neck ↑','neck',()=>{const p=document.getElementById('sec_fretboard')||document.querySelector('details.sec');p.open=true;p.scrollIntoView({block:'start'})})},
  // 48. Arrow keys move between shapes
  ()=>{box.addEventListener('keydown',ev=>{if(!ev.target.classList.contains('vo'))return;const d={ArrowRight:1,ArrowLeft:-1}[ev.key];if(!d)return;const l=cards().filter(v=>v.offsetParent),n=l[(l.indexOf(ev.target)+d+l.length)%l.length];ev.preventDefault();ev.stopPropagation();n.focus()},true)},
  // 49. Escape stops playback
  ()=>{sec.addEventListener('keydown',ev=>{if(ev.key==='Escape')stop()})},
  // 50. Playback stops when the card is closed
  ()=>{sec.addEventListener('toggle',()=>{if(!sec.open)stop()})},
  // 51. Playback stops when you leave the page
  ()=>{document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})},
  // 52. Messages are read out politely
  ()=>{set(status,'role','status')},
  // 53. The tool bar is named for screen readers
  ()=>{set(nav,'role','group');set(nav,'aria-label','Chord voicing tools')},
  // 54. Buttons that need shapes are disabled when none show
  ()=>{repeat.push(()=>{const n=!shown().length;['prev','next','randshown','hear','copyall','save'].forEach(k=>{const b=nav.querySelector('[data-do='+k+']');if(b.disabled!==n)b.disabled=n})})},
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('voicings step',i,e)}});
  ['change','click'].forEach(n=>document.addEventListener(n,later,true));
  run();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
