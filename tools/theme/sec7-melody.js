/* Section 7: Melodic patterns. Pattern settings and a tab preview, driving the section's own controls. */
(function(){
 function start(){
  var sec=document.getElementById('melody'),body=document.getElementById('melBody');
  if(!sec||!body||!document.getElementById('mp_preset')||!document.getElementById('mpPlayBtn'))return setTimeout(start,500);
  if(document.getElementById('mrgM'))return;
  var syncs=[],onSync=f=>syncs.push(f),all=[];
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var top=el('div'),panel=el('div'),pv=el('div','mrg-pv x8tabsvg');top.id='mrgM';panel.id='mrgMc';panel.setAttribute('translate','no');
  top.append(el('p','now'),pv);
  var src=id=>id[0]==='['?sec.querySelector(id):document.getElementById(id);
  var wake=o=>{if(o&&o.dataset.u60k)['pointerdown','mousedown','focusin','focus'].forEach(t=>o.dispatchEvent(new Event(t,{bubbles:t!=='focus'})))};
  var put=(id,v)=>{const o=src(id);if(!o)return;wake(o);o.value=v;['input','change'].forEach(t=>o.dispatchEvent(new Event(t,{bubbles:true})));later()};
  var press=a=>sec.querySelector('[data-act="'+a+'"]')?.click();
  var box=g=>panel.querySelector('[data-group="'+g+'"] .body');
  var ctl=k=>panel.querySelector('[data-k="'+k+'"]');
  function group(n,t){const f=el('fieldset');f.dataset.group=n;f.append(el('legend','',t),el('div','body'));panel.append(f)}
  function button(g,text,id,fn){const b=el('button','',text);b.type='button';b.dataset.do=id;b.onclick=()=>{fn();later()};box(g).append(b)}
  function field(g,label,control,cls){const l=el('label',cls||'f');if(cls==='k')l.append(control,el('span','',label));else l.append(el('span','',label),control);box(g).append(l);return l}
  function pick(g,id,label){const s=el('select');s.dataset.k=id;const f=field(g,label,s);let sig='';s.onchange=()=>put(id,s.value);
   onSync(()=>{const o=src(id);f.hidden=!o;if(!o)return;wake(o);if(o.innerHTML!==sig){sig=o.innerHTML;s.innerHTML=sig}if(document.activeElement!==s)s.value=o.value})}
  function input(type,g,id,label){const i=el('input');i.type=type;i.dataset.k=id;field(g,label,i);i.onchange=()=>{put(id,i.value);if(id==='mp_custom')['input','change'].forEach(t=>src('mp_useCustom')?.dispatchEvent(new Event(t,{bubbles:true})))};
   onSync(()=>{const o=src(id);if(!o)return;if(type==='number'){i.min=o.min;i.max=o.max}if(document.activeElement!==i&&i.value!==o.value)i.value=o.value})}
  var number=(g,id,label)=>input('number',g,id,label);
  var text=(g,id,label)=>input('text',g,id,label);
  function range(g,id,label){const r=el('input');r.type='range';r.dataset.k=id;const out=el('output');const f=field(g,label,r);f.firstChild.append(' ',out);r.oninput=()=>{out.textContent=r.value+'%';put(id,r.value)};
   onSync(()=>{const o=src(id);if(!o)return;r.min=o.min;r.max=o.max;r.step=o.step||1;if(document.activeElement!==r)r.value=o.value;out.textContent=r.value+'%'})}
  function check(g,id,label){const c=el('input');c.type='checkbox';c.dataset.k=id;const f=field(g,label,c,'k');c.onchange=()=>{const o=src(id);if(o&&o.checked!==c.checked)o.click();later()};
   onSync(()=>{const o=src(id);if(o)c.checked=o.checked})}
  function finder(){const i=el('input');i.type='search';i.dataset.k='find';i.placeholder='for example: thirds, triplet, 1 3 2';const f=field('find','Search patterns',i);f.append(el('output'));i.oninput=filterList}
  function list(){const s=el('select');s.dataset.k='mp_preset';field('find','Pattern',s);s.onchange=()=>put('mp_preset',s.value);onSync(()=>{const o=src('mp_preset');if(o&&document.activeElement!==s)s.value=o.value})}
  var listSig='';
  function filterList(){const o=src('mp_preset'),s=ctl('mp_preset'),q=ctl('find');if(!o||!s||!q)return;wake(o);const t=q.value.trim().toLowerCase();const sig=t+'|'+o.options.length+'|'+o.value;if(sig===listSig&&s.options.length)return;listSig=sig;
   const m=[...o.options].filter(x=>!t||(x.text+' '+x.value).toLowerCase().includes(t));s.replaceChildren(...m.map(x=>new Option(x.text,x.value)));s.value=o.value;if(s.selectedIndex<0&&s.options.length){s.add(new Option('Choose from the matches…',''),0);s.value=''}
   q.parentNode.querySelector('output').textContent=m.length?m.length+' of '+o.options.length+' patterns':'No pattern matches. Try fewer letters.'}
  function walk(d){const o=src('mp_preset'),s=ctl('mp_preset');if(!o)return;const v=[...s.options].map(x=>x.value).filter(Boolean);if(!v.length)return;let i=v.indexOf(o.value);i=i<0?(d>0?0:v.length-1):(i+d+v.length)%v.length;put('mp_preset',v[i])}
  function setTempo(v){const o=src('mp_bpm');if(o)put('mp_bpm',String(Math.max(+o.min||20,Math.min(+o.max||300,v))))}
  function tempo(d){setTempo(+src('mp_bpm').value+d)}
  var last='';
  function draw(){if(!sec.open)return;const s=sec.querySelector('.x11mt .x8tabsvg svg');if(!s){pv.hidden=true;last='';return}pv.hidden=false;const h=s.outerHTML;if(h===last)return;last=h;const c=s.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));c.querySelectorAll('[data-act],[data-x],[tabindex]').forEach(e=>['data-act','data-x','tabindex'].forEach(a=>e.removeAttribute(a)));c.setAttribute('aria-hidden','true');pv.replaceChildren(c)}
  function preview(){setTimeout(draw)}
  var dt,queue=()=>{clearTimeout(dt);dt=setTimeout(draw,150)};
  function watch(){new MutationObserver(queue).observe(body,{subtree:true,childList:true});sec.addEventListener('toggle',queue)}
  function summary(){const p=top.querySelector('.now');onSync(()=>{const o=src('mp_preset'),use=src('mp_useCustom')?.checked,n=use?'My pattern '+(src('mp_custom')?.value||''):o?.selectedOptions[0]?.text||'';const st=(src('mpStat')?.textContent||'').trim(),info=[...sec.querySelectorAll('#melBody .row .mut')].find(m=>/notes/.test(m.textContent))?.textContent.trim()||'';const s=n+(info?' · '+info.replace(/^on · /,''):'')+(st?' · '+st:'');if(p.textContent!==s)p.textContent=s})}
  function keys(key,act){sec.addEventListener('keydown',e=>{if(e.key!==key||e.target.matches('input,select,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();e.stopPropagation();press(act);later()})}
  var sync=()=>{syncs.forEach(f=>{try{f()}catch(e){console.warn('melody sync',e)}})};
  var t,t2,later=()=>{clearTimeout(t);clearTimeout(t2);t=setTimeout(()=>{sync();draw()},150);t2=setTimeout(()=>{sync();draw()},700)};
  function live(){['click','change','keyup'].forEach(n=>document.addEventListener(n,later,true));sec.addEventListener('toggle',later);setInterval(()=>{if(sec.open&&!document.hidden){sync();draw()}},1200)}
  var steps=[
  // 1. A summary says which pattern, how many notes and what scale
  ()=>{summary()},
  // 2. Summary is read out when it changes
  ()=>{set(top.querySelector('.now'),'aria-live','polite')},
  // 3. The pattern tab is shown on screen without opening a menu
  ()=>{preview()},
  // 4. The tab preview follows pattern, scale and shape changes
  ()=>{watch()},
  // 5. The tab preview is described to screen readers
  ()=>{set(pv,'role','img');set(pv,'aria-label','Tab of the current pattern')},
  // 6. A clearly titled "Choose a pattern" group
  ()=>{group('find',"Choose a pattern")},
  // 7. A clearly titled "Shape" group
  ()=>{group('shape',"Shape")},
  // 8. A clearly titled "Rhythm" group
  ()=>{group('rhythm',"Rhythm")},
  // 9. A clearly titled "Practice" group
  ()=>{group('play',"Practice")},
  // 10. A clearly titled "Save and export" group
  ()=>{group('out',"Save and export")},
  // 11. Search box to find a pattern among hundreds
  ()=>{finder()},
  // 12. Search shows how many patterns match
  ()=>{onSync(()=>filterList())},
  // 13. Enter in the search box picks the first match
  ()=>{panel.querySelector('[data-k=find]').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const o=panel.querySelector('[data-k=mp_preset] option');if(o)put('mp_preset',o.value)}})},
  // 14. Escape clears the search
  ()=>{panel.querySelector('[data-k=find]').addEventListener('keydown',e=>{if(e.key==='Escape'&&e.target.value){e.stopPropagation();e.target.value='';filterList()}})},
  // 15. Pattern list showing the matches
  ()=>{list()},
  // 16. Previous-pattern button
  ()=>{button('find','‹ Previous','prev',()=>walk(-1))},
  // 17. Next-pattern button
  ()=>{button('find','Next ›','next',()=>walk(1))},
  // 18. Random-pattern button on screen
  ()=>{button('find','🎲 Random','rand',()=>press('mpRandom'))},
  // 19. Switch to type your own pattern
  ()=>{check('find','mp_useCustom','Use my own pattern')},
  // 20. Box for your own pattern, shown when switched on
  ()=>{text('find','mp_custom','My pattern (for example 1 3 2 4)')},
  // 21. Own-pattern box is hidden until needed
  ()=>{onSync(()=>{const f=panel.querySelector('[data-k=mp_custom]')?.closest('label'),o=src('mp_useCustom');if(f&&o)f.hidden=!o.checked})},
  // 22. Direction picker on screen
  ()=>{pick('shape','mp_dir',"Direction")},
  // 23. Octaves picker on screen
  ()=>{pick('shape','mp_oct',"Octaves")},
  // 24. Length picker on screen
  ()=>{pick('shape','mp_len',"Length")},
  // 25. Fingering picker on screen
  ()=>{pick('shape','mp_finger',"Fingering")},
  // 26. Note value picker on screen
  ()=>{pick('rhythm','mp_rv',"Note value")},
  // 27. Number-of-notes box, shown for a fixed length
  ()=>{number('shape','mp_count','Number of notes')},
  // 28. Note count box hides unless the length needs it
  ()=>{onSync(()=>{const f=panel.querySelector('[data-k=mp_count]')?.closest('label'),o=src('mp_len');if(f&&o)f.hidden=o.value!=='count'})},
  // 29. Draw-path-on-neck switch
  ()=>{check('shape','mp_show','Draw the path on the neck')},
  // 30. Swing slider with its percentage
  ()=>{range('rhythm','mp_swing','Swing')},
  // 31. Accent switch
  ()=>{check('rhythm','mp_accent','Accent each group')},
  // 32. Rest switch
  ()=>{check('rhythm','mp_rest','Rest after each group')},
  // 33. End-on-chord switch
  ()=>{check('rhythm','mp_endChord','End on the root chord')},
  // 34. Tempo box
  ()=>{number('rhythm','mp_bpm','Tempo (BPM)')},
  // 35. Slower button (−5 BPM)
  ()=>{button('rhythm','− 5 BPM','slower',()=>tempo(-5))},
  // 36. Faster button (+5 BPM)
  ()=>{button('rhythm','+ 5 BPM','faster',()=>tempo(5))},
  // 37. Half-speed button for learning
  ()=>{button('rhythm','Half speed','half',()=>setTempo(Math.round(+src('mp_bpm').value/2)))},
  // 38. Double-speed button
  ()=>{button('rhythm','Double speed','double',()=>setTempo(+src('mp_bpm').value*2))},
  // 39. Follow-the-metronome switch
  ()=>{check('rhythm','mp_follow','Use the metronome tempo')},
  // 40. Large Play button beside the settings
  ()=>{button('play','▶ Play pattern','play',()=>press('mpPlay'))},
  // 41. Step back one note
  ()=>{button('play','◀ Step back','stepback',()=>press('mpPrev'))},
  // 42. Step forward one note
  ()=>{button('play','Step ▶','step',()=>press('mpNext'))},
  // 43. Loop switch
  ()=>{check('play','mp_loop','Loop')},
  // 44. Count-in switch
  ()=>{check('play','mp_countin','Count-in')},
  // 45. Speed-up box: BPM added each loop
  ()=>{number('play','mp_ramp','Speed up per loop (BPM)')},
  // 46. Speed-up limit box
  ()=>{number('play','mp_rampMax','Stop speeding up at (BPM)')},
  // 47. Play button label follows play and stop
  ()=>{onSync(()=>{const o=document.getElementById('mpPlayBtn'),b=panel.querySelector('[data-do=play]');if(o&&b&&b.textContent!==o.textContent)b.textContent=o.textContent})},
  // 48. Add to chain button
  ()=>{button('play','+ Add to chain','chain',()=>{press('mpChainAdd');sec.querySelector('#x23bar_melody [data-k=g3]')?.click()})},
  // 49. Name box for saving a pattern
  ()=>{text('out','mpName','Pattern name')},
  // 50. Save pattern button
  ()=>{button('out','Save pattern','save',()=>press('mpSave'))},
  // 51. Copy tab button
  ()=>{button('out','Copy tab','copytab',()=>press('mpTab'))},
  // 52. Copy notes button
  ()=>{button('out','Copy notes','copynotes',()=>press('mpText'))},
  // 53. MIDI button
  ()=>{button('out','MIDI','midi',()=>press('mpMidi'))},
  // 54. All-12-keys MIDI button
  ()=>{button('out','MIDI in all 12 keys','midikeys',()=>press('mpMidiKeys'))},
  // 55. Whole-family MIDI button
  ()=>{button('out','MIDI of the whole family','midifam',()=>press('mpMidiFam'))},
  // 56. 🎬 Video export without opening a menu
  ()=>{button('out',"\ud83c\udfac Video",'xvideo',()=>sec.querySelector('[data-x=melEx10][data-f=video]')?.click())},
  // 57. Guitar Pro export without opening a menu
  ()=>{button('out',"Guitar Pro",'xgp5',()=>sec.querySelector('[data-x=melEx10][data-f=gp5]')?.click())},
  // 58. PDF export without opening a menu
  ()=>{button('out',"PDF",'xpdf',()=>sec.querySelector('[data-x=melEx10][data-f=pdf]')?.click())},
  // 59. PNG picture export without opening a menu
  ()=>{button('out',"PNG picture",'xpng',()=>sec.querySelector('[data-x=melEx10][data-f=png]')?.click())},
  // 60. Send to Song player export without opening a menu
  ()=>{button('out',"Send to Song player",'xsong',()=>sec.querySelector('[data-x=melEx10][data-f=song]')?.click())},
  // 61. Power Tab export without opening a menu
  ()=>{button('out',"Power Tab",'xptb',()=>sec.querySelector('[data-x=melEx10][data-f=ptb]')?.click())},
  // 62. Word (DOCX) export without opening a menu
  ()=>{button('out',"Word (DOCX)",'xdocx',()=>sec.querySelector('[data-x=melEx10][data-f=docx]')?.click())},
  // 63. SVG drawing export without opening a menu
  ()=>{button('out',"SVG drawing",'xsvg',()=>sec.querySelector('[data-x=melEx10][data-f=svg]')?.click())},
  // 64. Text file export without opening a menu
  ()=>{button('out',"Text file",'xtxt',()=>sec.querySelector('[data-x=melEx10][data-f=txt]')?.click())},
  // 65. Copy as text export without opening a menu
  ()=>{button('out',"Copy as text",'xcopy',()=>sec.querySelector('[data-x=melEx10][data-f=copy]')?.click())},
  // 66. Diagrams per page picker for printed exports
  ()=>{pick('out','[data-xi=xpp][data-k=per]',"Diagrams per page")},
  // 67. Page orientation picker for printed exports
  ()=>{pick('out','[data-xi=xpp][data-k=orient]',"Page orientation")},
  // 68. Paper size picker for printed exports
  ()=>{pick('out','[data-xi=xpp][data-k=paper]',"Paper size")},
  // 69. Show-the-neck button to follow the path
  ()=>{button('play','Show the neck ↑','neck',()=>document.getElementById('sec_boardCard').scrollIntoView({block:'start'}))},
  // 70. A shortcut to the pattern chain
  ()=>{button('out','Chain and more…','more',()=>sec.querySelector('#x23bar_melody [data-k=g3]')?.click())},
  // 71. Keyboard: left and right arrows step through notes
  ()=>{keys('ArrowLeft','mpPrev');keys('ArrowRight','mpNext')},
  // 72. The panel has a spoken name
  ()=>{set(panel,'role','group');set(panel,'aria-label','Melodic pattern controls')},
  // 73. Controls stay in step with the menus
  ()=>{live()},
  ];
  /* outside #melBody, so the menu toolbar does not fold these away */
  body.before(top);body.after(panel);
  steps.forEach((f,i)=>{try{f()}catch(e){console.warn('melody step',i,e)}});
  pv.setAttribute('tabindex','0');sync();draw();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
