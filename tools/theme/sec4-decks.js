/* Section 4: Theory Decks. Adds shortcuts and tidies what the deck viewer draws. */
(function(){
 function start(){
  var sec=document.getElementById('tdecks');
  var body=document.getElementById('tdBody');
  if(!sec||!body||!document.getElementById('tdOut')||!sec.querySelector('[data-xi=td][data-k=deck]'))return setTimeout(start,500);
  if(sec.querySelector('.mrg-quick'))return;
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var txt=(e,v)=>{if(e.textContent!==v)e.textContent=v};
  var src=k=>sec.querySelector('[data-xi=td][data-k="'+k+'"]');
  var all=s=>[...sec.querySelectorAll(s)];
  var out=()=>document.getElementById('tdOut');
  var view=()=>{const b=sec.querySelector('[data-x=tdView].main');return{v:b?.dataset.v||'',label:(b?.textContent||'').replace(/\s*\(\d+\)/,'')}};
  var wake=o=>{if(o&&o.dataset.u60k)['pointerdown','mousedown','focusin','focus'].forEach(t=>o.dispatchEvent(new Event(t,{bubbles:t!=='focus'})))};
  var put=(k,v)=>{const o=src(k);if(!o||v==null)return;o.value=v;['input','change'].forEach(t=>o.dispatchEvent(new Event(t,{bubbles:true})));later()};
  var first=k=>{const o=src(k);wake(o);return o?.options[0]?.value};
  var step=(k,d)=>{const o=src(k);wake(o);if(!o?.options.length)return;const n=o.options.length;put(k,o.options[(o.selectedIndex+d+n)%n].value)};
  var name=b=>b.closest('.tdcard')?.querySelector('.tdhd b')?.textContent||'this card';
  var top=()=>sec.scrollIntoView({block:'start'});
  var quick,status,store={},KEY='mrg.tdecks',repeat=[];
  var each=f=>repeat.push(f);
  function bar(){status=el('p','mrg-status');quick=el('div','mrg-quick');quick.setAttribute('translate','no');body.before(status,quick)}
  function btn(t,id,fn){const b=el('button','',t);b.type='button';b.dataset.do=id;b.onclick=()=>{fn();later()};quick.append(b)}
  function flag(b,cls,on){sec.classList.toggle(cls,on);set(b,'aria-pressed',String(on))}
  function toggle(t,cls){btn(t,cls,()=>{const b=quick.querySelector('[data-do="'+cls+'"]'),on=!sec.classList.contains(cls);flag(b,cls,on);store[cls]=on;if(cls==='mrg-blur')all('.mrg-shown').forEach(c=>c.classList.remove('mrg-shown'));try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}});set(quick.lastChild,'aria-pressed','false')}
  function restore(){try{store=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){store={}}for(const b of quick.querySelectorAll('[aria-pressed]'))flag(b,b.dataset.do,!!store[b.dataset.do])}
  function dealBtn(id,label,want){const l=sec.querySelector('.mrg-decks');if(!l)return;let r=l.parentNode.querySelector('.mrg-dealrow');if(!r){r=el('div','mrg-dealrow');l.before(r)}if(r.querySelector('[data-do="'+id+'"]'))return;const b=el('button','',label);b.type='button';b.dataset.do=id;
   b.onclick=()=>{for(let i=0;i<60;i++){const c=all('.mrg-decks input').find(want);if(!c)break;c.click();run()}later()};r.append(b)}
  var inside=false;
  function keys(when,act){document.addEventListener('keydown',ev=>{const t=ev.target;if(!sec.open||ev.ctrlKey||ev.metaKey||ev.altKey)return;if(!(sec.contains(t)||t===document.body&&inside))return;if(t.matches('select,textarea,input')&&!(t===src('q')&&ev.key==='Escape'))return;if(!when(ev))return;ev.preventDefault();ev.stopImmediatePropagation();act(ev);later()},true)}
  document.addEventListener('pointerdown',ev=>{inside=sec.contains(ev.target)},true);
  var mo=new MutationObserver(()=>later());
  function run(){mo.disconnect();repeat.forEach(f=>{try{f()}catch(e){console.warn('decks',e)}});mo.observe(body,{childList:true,subtree:true})}
  var t,later=()=>{clearTimeout(t);t=setTimeout(run,80)};
  var steps=[
  // 1. Quick bar above the cards
  ()=>{bar()},
  // 2. Previous-deck button
  ()=>{btn('‹ Previous deck','prevdeck',()=>step('deck',-1))},
  // 3. Next-deck button
  ()=>{btn('Next deck ›','nextdeck',()=>step('deck',1))},
  // 4. Previous key button
  ()=>{btn('‹ Key down','prevkey',()=>step('key',-1))},
  // 5. Next key button
  ()=>{btn('Key up ›','nextkey',()=>step('key',1))},
  // 6. Clear the search in one tap
  ()=>{btn('✕ Clear search','clear',()=>put('q',''))},
  // 7. Reset deck group, key and search together
  ()=>{btn('↺ Reset filters','reset',()=>{put('grp',first('grp'));const k=src('key');wake(k);put('key',[...k.options].find(o=>o.text==='C')?.value);put('q','')})},
  // 8. Compact cards switch for seeing more at once
  ()=>{toggle('Compact cards','mrg-compact')},
  // 9. Hide-descriptions switch
  ()=>{toggle('Hide descriptions','mrg-nodesc')},
  // 10. Hide-detail-tables switch
  ()=>{toggle('Hide details','mrg-nodetail')},
  // 11. Self-test switch blurs notes until you tap a card
  ()=>{toggle('Hide notes (self-test)','mrg-blur')},
  // 12. Display switches are remembered
  ()=>{restore()},
  // 13. Quick bar has a spoken name
  ()=>{set(quick,'role','toolbar');set(quick,'aria-label','Deck shortcuts')},
  // 14. Clear search is disabled when there is nothing to clear
  ()=>{each(()=>{const b=quick.querySelector('[data-do=clear]'),q=src('q');if(b&&q)b.disabled=!q.value})},
  // 15. A status line says deck, key and view
  ()=>{each(()=>{const d=src('deck'),k=src('key'),v=view();if(!d||!k)return;txt(status,'Deck '+(d.selectedIndex+1)+' of '+d.options.length+': '+d.selectedOptions[0].text+' · key of '+k.selectedOptions[0].text+' · '+v.label)})},
  // 16. Status changes are read to screen readers
  ()=>{set(status,'aria-live','polite')},
  // 17. Fixes the doubled key label on cards ("C: C: …")
  ()=>{each(()=>{all('.tdkey').forEach(k=>{const b=k.querySelector('b');if(b&&/^\s*\S+:\s/.test(b.nextSibling?.textContent||''))b.hidden=true})})},
  // 18. Selected view is announced as pressed
  ()=>{each(()=>{all('[data-x=tdView]').forEach(b=>set(b,'aria-pressed',String(b.classList.contains('main'))))})},
  // 19. Deck-switching row is labelled as view tabs
  ()=>{each(()=>{const r=sec.querySelector('[data-x=tdView]')?.parentNode;if(r){set(r,'role','group');set(r,'aria-label','Card views')}})},
  // 20. Previous page button has a clear name
  ()=>{each(()=>{const b=all('[data-x=tdPg]')[0];if(b)set(b,'aria-label','Previous page of cards')})},
  // 21. Next page button has a clear name
  ()=>{each(()=>{const b=all('[data-x=tdPg]')[1];if(b)set(b,'aria-label','Next page of cards')})},
  // 22. Flash-card arrows now say Previous and Next card
  ()=>{each(()=>{all('[data-x=tdFl]').forEach(b=>set(b,'aria-label',b.dataset.d<0?'Previous card':'Next card'))})},
  // 23. Each Play button names its card
  ()=>{each(()=>{all('[data-x=tdPlay]').forEach(b=>set(b,'aria-label','Play '+name(b)))})},
  // 24. Each Neck button names its card
  ()=>{each(()=>{all('[data-x=tdNeck]').forEach(b=>set(b,'aria-label','Show '+name(b)+' on the neck'))})},
  // 25. Each favourite button names its card
  ()=>{each(()=>{all('[data-x=tdFav]').forEach(b=>set(b,'aria-label','Favourite '+name(b)))})},
  // 26. Favourite buttons announce on or off
  ()=>{each(()=>{all('[data-x=tdFav]').forEach(b=>set(b,'aria-pressed',String(b.textContent.includes('★'))))})},
  // 27. Favourite buttons explain themselves on hover
  ()=>{each(()=>{all('[data-x=tdFav]').forEach(b=>set(b,'title','Save to favourites'))})},
  // 28. All-12-keys buttons explain themselves on hover
  ()=>{each(()=>{all('[data-x=tdAll]').forEach(b=>set(b,'title','See this card in every key'))})},
  // 29. Export button explains what a CSV is for
  ()=>{each(()=>{all('[data-x=tdCsv]').forEach(b=>set(b,'title','Download this deck as a spreadsheet file'))})},
  // 30. Search box says what it searches
  ()=>{each(()=>{const q=src('q');if(q){set(q,'aria-label','Search cards by name or notes');set(q,'enterkeyhint','search')}})},
  // 31. A second page control under long card grids
  ()=>{each(()=>{const o=out(),g=o?.querySelector('.tdgrid'),pg=o?.querySelector('[data-x=tdPg]')?.parentNode;let f=o?.querySelector('.mrg-foot');if(g&&pg&&!f&&g.children.length>4){f=el('div','mrg-foot');const info=pg.querySelector('span')?.textContent||'';const a=el('button','','◀ Previous page'),n=el('button','','Next page ▶'),t=el('button','','Back to top ↑');[a,n,t].forEach(b=>b.type='button');a.onclick=()=>{all('[data-x=tdPg]')[0]?.click();top()};n.onclick=()=>{all('[data-x=tdPg]')[1]?.click();top()};t.onclick=()=>top();f.append(a,el('span','',info),n,t);o.append(f)}})},
  // 32. A friendly message and way back when a search finds nothing
  ()=>{each(()=>{const o=out(),g=o?.querySelector('.tdgrid');if(g&&!g.children.length&&!o.querySelector('.mrg-empty')){const d=el('div','mrg-empty','No cards match. '),b=el('button','','Clear search');b.type='button';b.onclick=()=>put('q','');d.append(b);o.append(d)}})},
  // 33. Empty favourites offers a Browse button
  ()=>{each(()=>{const o=out();if(view().v==='fav'&&o&&!o.querySelector('.tdcard,.mrg-empty')){const d=el('div','mrg-empty'),b=el('button','','Browse cards');b.type='button';b.onclick=()=>sec.querySelector('[data-x=tdView][data-v=browse]').click();d.append(b);o.append(d)}})},
  // 34. Flash cards show a progress bar
  ()=>{each(()=>{const o=out(),m=/Card (\d+) of (\d+)/.exec(o?.textContent||'');if(view().v==='flash'&&m&&!o.querySelector('progress')){const p=el('progress');p.max=+m[2];p.value=+m[1];p.setAttribute('aria-label','Position in the deck');o.prepend(p)}})},
  // 35. Flash cards list their keyboard shortcuts
  ()=>{each(()=>{const o=out();if(view().v==='flash'&&o&&!o.querySelector('.mrg-hint'))o.append(el('p','mrg-hint','Keys: ← previous · → next · Space reveal'))})},
  // 36. Quiz lists its keyboard shortcuts
  ()=>{each(()=>{const o=out();if(view().v==='quiz'&&o&&!o.querySelector('.mrg-hint'))o.append(el('p','mrg-hint','Keys: 1–4 choose an answer'))})},
  // 37. Quiz answers are numbered
  ()=>{each(()=>{all('[data-x=tdAns]').forEach((b,i)=>set(b,'data-n',String(i+1)))})},
  // 38. Deal-game decks are arranged as a checklist
  ()=>{each(()=>{const c=sec.querySelector('[data-sc=deal][data-k^="deck:"]');if(c)c.closest('label').parentNode.classList.add('mrg-decks')})},
  // 39. Select every deal-game deck at once
  ()=>{each(()=>{dealBtn('all','Select all decks',c=>!c.checked)})},
  // 40. Clear every deal-game deck at once
  ()=>{each(()=>{dealBtn('none','Clear decks',c=>c.checked)})},
  // 41. Deal game shows how many decks are chosen
  ()=>{each(()=>{const l=sec.querySelector('.mrg-decks');if(!l)return;const a=[...l.querySelectorAll('input')];let n=l.parentNode.querySelector('.mrg-count');if(!n){n=el('p','mrg-count');l.before(n)}txt(n,a.filter(c=>c.checked).length+' of '+a.length+' decks chosen')})},
  // 42. Cards can be reached with the keyboard in self-test mode
  ()=>{each(()=>{all('.tdcard').forEach(c=>set(c,'tabindex','0'))})},
  // 43. Tapping a card reveals its notes in self-test mode
  ()=>{sec.addEventListener('click',ev=>{const c=ev.target.closest('.tdcard');if(c&&!ev.target.closest('button'))c.classList.toggle('mrg-shown')})},
  // 44. Enter reveals the focused card in self-test mode
  ()=>{keys(ev=>ev.key==='Enter'&&ev.target.matches('.tdcard'),ev=>ev.target.classList.toggle('mrg-shown'))},
  // 45. Left arrow goes to the previous flash card
  ()=>{keys(ev=>ev.key==='ArrowLeft'&&view().v==='flash',()=>all('[data-x=tdFl]')[0]?.click())},
  // 46. Right arrow goes to the next flash card
  ()=>{keys(ev=>ev.key==='ArrowRight'&&view().v==='flash',()=>all('[data-x=tdFl]')[1]?.click())},
  // 47. Space reveals the flash-card answer
  ()=>{keys(ev=>ev.key===' '&&view().v==='flash'&&!ev.target.matches('button'),()=>sec.querySelector('[data-x=tdFlip]')?.click())},
  // 48. Number keys answer the quiz
  ()=>{keys(ev=>/^[1-4]$/.test(ev.key)&&view().v==='quiz',ev=>all('[data-x=tdAns]')[ev.key-1]?.click())},
  // 49. Slash jumps to the search box
  ()=>{keys(ev=>ev.key==='/',()=>src('q')?.focus())},
  // 50. Escape clears the search box
  ()=>{keys(ev=>ev.key==='Escape'&&ev.target===src('q')&&ev.target.value,()=>put('q',''))},
  ];
  steps.forEach((f,i)=>{try{f()}catch(e){console.warn('decks step',i,e)}});
  ['click','input','change','toggle'].forEach(n=>sec.addEventListener(n,later,true));
  run();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
