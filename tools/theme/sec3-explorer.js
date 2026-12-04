/* Section 3: Neck Diagram Explorer. Quick controls drive the explorer's own controls. */
(function(){
 function start(){
  var sec=document.getElementById('nde');
  if(!sec||!document.getElementById('ndeDia')||!document.querySelector('[data-xi=nde][data-k=pat]'))return setTimeout(start,500);
  if(document.getElementById('mrgN'))return;
  var panel=document.createElement('div');panel.id='mrgN';panel.setAttribute('translate','no');
  var syncs=[],onSync=f=>syncs.push(f),KEY='mrg.ndefit';
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var src=s=>sec.querySelector(s);
  var fire=e=>['input','change'].forEach(t=>e.dispatchEvent(new Event(t,{bubbles:true})));
  var body=g=>panel.querySelector('[data-group="'+g+'"] .body');
  var flag=(b,on)=>{b.classList.toggle('on',on);set(b,'aria-pressed',String(on))};
  var press=x=>sec.querySelector('[data-x="'+x+'"]')?.click();
  function group(n,t){const f=el('fieldset');f.dataset.group=n;f.append(el('legend','',t),el('div','body'));panel.append(f)}
  function field(g,label,control,cls){const l=el('label',cls||'f');if(cls==='k')l.append(control,el('span','',label));else l.append(el('span','',label),control);body(g).append(l);return l}
  var wake=o=>{if(o&&o.tagName==='SELECT'&&o.dataset.u60k)['pointerdown','mousedown','focusin','focus'].forEach(t=>o.dispatchEvent(new Event(t,{bubbles:t!=='focus'})))};
  function put(id,v){const o=src(id);if(!o)return;o.value=v;fire(o);later()}
  function pick(g,id,label){const s=el('select');s.dataset.for=id;const f=field(g,label,s);let sig='';s.onchange=()=>put(id,s.value);
   onSync(()=>{const o=src(id);f.hidden=!o;if(!o)return;wake(o);if(o.innerHTML!==sig){sig=o.innerHTML;s.innerHTML=sig}if(document.activeElement!==s)s.value=o.value;s.disabled=o.disabled})}
  function number(g,id,label){const n=el('input');n.type='number';const f=field(g,label,n);n.onchange=()=>put(id,n.value);
   onSync(()=>{const o=src(id);f.hidden=!o;if(!o)return;n.min=o.min;n.max=o.max;if(document.activeElement!==n)n.value=o.value})}
  function check(g,id,label){const c=el('input');c.type='checkbox';c.dataset.for=id;const f=field(g,label,c,'k');c.onchange=()=>{const o=src(id);if(o&&o.checked!==c.checked)o.click();later()};
   onSync(()=>{const o=src(id);f.hidden=!o;if(o)c.checked=o.checked})}
  function button(g,text,fn,id){const b=el('button','',text);b.type='button';b.dataset.do=id;b.onclick=()=>{fn();later()};body(g).append(b)}
  function step(id,d){const o=src(id);wake(o);if(!o||!o.options.length)return;const n=o.options.length;put(id,o.options[(o.selectedIndex+d+n)%n].value)}
  function rand(id){const o=src(id);if(!o||o.options.length<2)return;step(id,1+(Math.random()*(o.options.length-1)|0))}
  function toggleFit(){const on=sec.classList.toggle('mrg-fit');try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}}
  function restoreFit(){let v='1';try{v=localStorage.getItem(KEY)??'1'}catch(e){}sec.classList.toggle('mrg-fit',v!=='0')}
  function summary(){const p=el('div','now');panel.prepend(p);onSync(()=>{const names=[...sec.querySelectorAll('#ndeDia .jthd .mut')].map(e=>e.textContent);const cur=sec.querySelector('#ndeDia .ndecur .jthd .mut')?.textContent||names[0]||'';const s='Showing: '+cur+(names.length>1?' ('+names.length+' diagrams)':'');if(p.textContent!==s)p.textContent=s})}
  function place(){const b=document.getElementById('ndeBody');if(b&&b.nextElementSibling!==panel)b.after(panel)}
  var sync=()=>{place();syncs.forEach(f=>{try{f()}catch(e){console.warn('explorer sync',e)}})};
  var t,t2,later=()=>{clearTimeout(t);clearTimeout(t2);t=setTimeout(sync,120);t2=setTimeout(sync,600)};
  function live(){['click','change','keyup'].forEach(n=>document.addEventListener(n,later,true));sec.addEventListener('toggle',later);setInterval(()=>{if(sec.open&&!document.hidden)sync()},1500)}
  var steps=[
  // 1. Quick group: Pattern
  ()=>{group('pat',"Pattern")},
  // 2. Quick group: Diagrams and neck
  ()=>{group('neck',"Diagrams and neck")},
  // 3. Quick group: Show under the diagram
  ()=>{group('show',"Show under the diagram")},
  // 4. Quick group: Listen
  ()=>{group('hear',"Listen")},
  // 5. Quick group: More tools
  ()=>{group('more',"More tools")},
  // 6. Key picker without opening a menu
  ()=>{pick('pat',"[data-xi=nde][data-sc=c][data-k=key]","Key")},
  // 7. Pattern type picker without opening a menu
  ()=>{pick('pat',"[data-xi=nde][data-sc=c][data-k=type]","Pattern type")},
  // 8. Pattern picker without opening a menu
  ()=>{pick('pat',"[data-xi=nde][data-sc=c][data-k=pat]","Pattern")},
  // 9. Text on each note picker without opening a menu
  ()=>{pick('pat',"[data-xi=nde][data-sc=c][data-k=text]","Text on each note")},
  // 10. How many diagrams picker without opening a menu
  ()=>{pick('neck',"[data-xi=nde][data-sc=t][data-k=count]","How many diagrams")},
  // 11. Diagram being edited picker without opening a menu
  ()=>{pick('neck',"[data-xi=nde][data-sc=t][data-k=cur]","Diagram being edited")},
  // 12. Tuning picker without opening a menu
  ()=>{pick('neck',"[data-xi=nde][data-sc=x][data-k=preset]","Tuning")},
  // 13. First fret picker without opening a menu
  ()=>{pick('neck',"[data-xi=nde][data-sc=i][data-k=start]","First fret")},
  // 14. Last fret picker without opening a menu
  ()=>{pick('neck',"[data-xi=nde][data-sc=i][data-k=end]","Last fret")},
  // 15. Note colours picker without opening a menu
  ()=>{pick('neck',"[data-xi=nde][data-sc=g][data-k=palette]","Note colours")},
  // 16. Note shape picker without opening a menu
  ()=>{pick('neck',"[data-xi=nde][data-sc=g][data-k=shape]","Note shape")},
  // 17. Position dots picker without opening a menu
  ()=>{pick('neck',"[data-xi=nde][data-sc=g][data-k=dots]","Position dots")},
  // 18. Reverse string order switch
  ()=>{check('neck',"[data-xi=nde][data-sc=i][data-k=flip]","Reverse string order")},
  // 19. Fret numbers switch
  ()=>{check('neck',"[data-xi=nde][data-sc=g][data-k=fnum]","Fret numbers")},
  // 20. White neck switch
  ()=>{check('neck',"[data-xi=nde][data-sc=g][data-k=white]","White neck")},
  // 21. Capo switch
  ()=>{check('neck',"[data-xi=nde][data-sc=g][data-k=capoOn]","Capo")},
  // 22. Show or hide: Pattern name
  ()=>{check('show',"[data-xi=nde][data-sc=inf][data-k=name]","Pattern name")},
  // 23. Show or hide: Root note
  ()=>{check('show',"[data-xi=nde][data-sc=inf][data-k=root]","Root note")},
  // 24. Show or hide: Note names
  ()=>{check('show',"[data-xi=nde][data-sc=inf][data-k=spell]","Note names")},
  // 25. Show or hide: Formula
  ()=>{check('show',"[data-xi=nde][data-sc=inf][data-k=formula]","Formula")},
  // 26. Show or hide: Quality
  ()=>{check('show',"[data-xi=nde][data-sc=inf][data-k=quality]","Quality")},
  // 27. Show or hide: Tonic function
  ()=>{check('show',"[data-xi=nde][data-sc=inf][data-k=tonic]","Tonic function")},
  // 28. Show or hide: Dominant function
  ()=>{check('show',"[data-xi=nde][data-sc=inf][data-k=dom]","Dominant function")},
  // 29. Previous-pattern button
  ()=>{button('pat',"\u2039 Previous pattern",()=>step("[data-xi=nde][data-sc=c][data-k=pat]",-1),'prevpat')},
  // 30. Next-pattern button
  ()=>{button('pat',"Next pattern \u203a",()=>step("[data-xi=nde][data-sc=c][data-k=pat]",1),'nextpat')},
  // 31. Previous key in the list
  ()=>{button('pat',"\u2039 Key down",()=>step("[data-xi=nde][data-sc=c][data-k=key]",-1),'prevkey')},
  // 32. Next key in the list
  ()=>{button('pat',"Key up \u203a",()=>step("[data-xi=nde][data-sc=c][data-k=key]",1),'nextkey')},
  // 33. Random-pattern button for practice
  ()=>{button('pat',"\ud83c\udfb2 Random pattern",()=>rand("[data-xi=nde][data-sc=c][data-k=pat]"),'rand')},
  // 34. Play button always visible
  ()=>{button('hear',"\u25b6 Play this pattern",()=>press('ndePlay'),'play')},
  // 35. Stop button always visible
  ()=>{button('hear',"\u25a0 Stop",()=>press('ndeStopAll'),'stop')},
  // 36. Circle of fifths loop button
  ()=>{button('hear',"\u25b6 Circle of fifths loop",()=>press('ndeCof'),'cof')},
  // 37. Tempo box beside the Play buttons
  ()=>{number('hear',"[data-xi=nde][data-sc=t][data-k=tempo]",'Tempo (BPM)')},
  // 38. One-tap diagrams in all 12 keys
  ()=>{button('neck',"All 12 keys",()=>press('ndeAllKeys'),'keys')},
  // 39. Reset set asks before clearing your diagrams
  ()=>{button('neck',"Reset diagram set",()=>{if(confirm('Reset every diagram in the set?'))press('ndeResetSet')},'reset')},
  // 40. Open string and range options
  ()=>{button('more',"Strings and range\u2026",()=>document.querySelector('#x23bar_nde [data-k=g3]')?.click(),'g3')},
  // 41. Open appearance options
  ()=>{button('more',"Appearance\u2026",()=>document.querySelector('#x23bar_nde [data-k=g4]')?.click(),'g4')},
  // 42. Open custom patterns
  ()=>{button('more',"Custom patterns\u2026",()=>document.querySelector('#x23bar_nde [data-k=g6]')?.click(),'g6')},
  // 43. Open the slideshow
  ()=>{button('more',"Slideshow\u2026",()=>document.querySelector('#x23bar_nde [data-k=g7]')?.click(),'g7')},
  // 44. Open Export Studio
  ()=>{button('more',"Export\u2026",()=>document.querySelector('#x23bar_nde [data-k=g8]')?.click(),'g8')},
  // 45. Switch between fit-to-width and actual size
  ()=>{button('more',"Fit diagram to width",()=>toggleFit(),'fit')},
  // 46. Jump to the diagram
  ()=>{button('more',"Show the diagram \u2191",()=>document.getElementById('ndeDia')?.scrollIntoView({block:'start'}),'dia')},
  // 47. The fit choice is remembered
  ()=>{restoreFit()},
  // 48. The fit button shows whether it is on
  ()=>{onSync(()=>flag(panel.querySelector('[data-do=fit]'),sec.classList.contains('mrg-fit')))},
  // 49. A summary line names what is on screen
  ()=>{summary()},
  // 50. Summary changes are read to screen readers
  ()=>{set(panel.querySelector('.now'),'aria-live','polite')},
  // 51. The quick panel has a spoken name
  ()=>{set(panel,'role','group');set(panel,'aria-label','Diagram quick controls')},
  // 52. Menu buttons get plain-language hover tips
  ()=>{onSync(()=>{const t=['Extra explorer tools','Key, pattern and title','How many diagrams','Tuning, strings and frets','Colours, shapes and sizes','Facts shown under the diagram','Make your own patterns','Play diagrams as a slideshow','Export diagrams','Export a bundle','Export the whole set'];t.forEach((x,i)=>set(document.querySelector('#x23bar_nde [data-k=g'+i+']'),'title',x))})},
  // 53. Each diagram image is described to screen readers by its pattern
  ()=>{onSync(()=>document.querySelectorAll('#ndeDia .jtblk').forEach(b=>set(b.querySelector('svg'),'aria-label','Neck diagram: '+(b.querySelector('.jthd .mut')?.textContent||''))))},
  // 54. The scrolling diagram can be reached by keyboard
  ()=>{onSync(()=>document.querySelectorAll('#ndeDia .x10scroll').forEach(e=>{set(e,'tabindex','0');set(e,'aria-label','Diagram, scrolls sideways')}))},
  // 55. Settings stay in step with the menus
  ()=>{live()},
  ];
  place();
  steps.forEach((f,i)=>{try{f()}catch(e){console.warn('explorer step',i,e)}});
  sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
