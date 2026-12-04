/* Section 6: Neck Designer. A live preview plus the common settings, driving the designer's own controls. */
(function(){
 function start(){
  var sec=document.getElementById('designer'),body=document.getElementById('designerBody');
  if(!sec||!body||!document.getElementById('vz_shape')||!document.getElementById('fb'))return setTimeout(start,500);
  if(document.getElementById('mrgD'))return;
  var KEY='mrg.designer',syncs=[],onSync=f=>syncs.push(f),styles=[],at=-1;
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var wrap=el('div'),panel=el('div'),pv=el('div','mrg-pv');wrap.id='mrgD';panel.id='mrgDc';panel.setAttribute('translate','no');
  wrap.append(el('p','now'),el('p','mrg-cap','Preview'),pv);
  var src=id=>document.getElementById(id);
  var wake=o=>{if(o&&o.dataset.u60k)['pointerdown','mousedown','focusin','focus'].forEach(t=>o.dispatchEvent(new Event(t,{bubbles:t!=='focus'})))};
  var put=(id,v)=>{const o=src(id);if(!o)return;o.value=v;['input','change'].forEach(t=>o.dispatchEvent(new Event(t,{bubbles:true})));later()};
  var press=a=>sec.querySelector('[data-act="'+a+'"]')?.click();
  var body_=g=>panel.querySelector('[data-group="'+g+'"] .body');
  var flag=(b,on)=>{b.classList.toggle('on',on);set(b,'aria-pressed',String(on))};
  function group(n,t){const f=el('fieldset');f.dataset.group=n;f.append(el('legend','',t),el('div','body'));panel.append(f)}
  function button(g,text,id,fn){const b=el('button','',text);b.type='button';b.dataset.do=id;b.onclick=()=>{fn();later()};body_(g).append(b)}
  function field(g,label,control,cls){const l=el('label',cls||'f');if(cls==='k')l.append(control,el('span','',label));else l.append(el('span','',label),control);body_(g).append(l);return l}
  function pick(g,id,label){const s=el('select');s.dataset.k=id;const f=field(g,label,s);let sig='';s.onchange=()=>put(id,s.value);
   onSync(()=>{const o=src(id);f.hidden=!o;if(!o)return;wake(o);if(o.innerHTML!==sig){sig=o.innerHTML;s.innerHTML=sig}if(document.activeElement!==s)s.value=o.value})}
  function range(g,id,label){const r=el('input');r.type='range';r.dataset.k=id;const out=el('output');const f=field(g,label,r);f.firstChild.append(' ',out);r.oninput=()=>{out.textContent=r.value;put(id,r.value)};
   onSync(()=>{const o=src(id);f.hidden=!o;if(!o)return;r.min=o.min;r.max=o.max;r.step=o.step||'any';if(document.activeElement!==r)r.value=o.value;out.textContent=r.value})}
  function check(g,id,label){const c=el('input');c.type='checkbox';c.dataset.k=id;const f=field(g,label,c,'k');c.onchange=()=>{const o=src(id);if(o&&o.checked!==c.checked)o.click();later()};
   onSync(()=>{const o=src(id);f.hidden=!o;if(o)c.checked=o.checked})}
  function colour(g,id,label){const c=el('input');c.type='color';c.dataset.k=id;field(g,label,c);c.oninput=()=>put(id,c.value);onSync(()=>{const o=src(id);if(o&&document.activeElement!==c)c.value=o.value})}
  /* A picture copy of the main neck, with its ids renamed so the two never clash. */
  function copy(){const f=document.getElementById('fb');if(!f)return null;let h=f.outerHTML;const ids=[...f.querySelectorAll('[id]')].map(e=>e.id);
   for(const id of ids){h=h.split('id="'+id+'"').join('id="mrgd-'+id+'"').split('url(#'+id+')').join('url(#mrgd-'+id+')').split('url("#'+id+'")').join('url(#mrgd-'+id+')').split('href="#'+id+'"').join('href="#mrgd-'+id+'"')}
   h=h.replace(/^<svg([^>]*?) id="fb"/,'<svg$1');const t=el('div');t.innerHTML=h;const s=t.firstElementChild;s.removeAttribute('id');s.removeAttribute('tabindex');s.setAttribute('aria-hidden','true');return s}
  var last='';
  function draw(){const f=document.getElementById('fb');if(!f||!sec.open)return;const sig=f.outerHTML;if(sig===last&&pv.firstChild)return;last=sig;const s=copy();if(s)pv.replaceChildren(s);syncs.forEach(x=>{try{x()}catch(e){}})}
  function preview(){onSync(()=>{if(!pv.firstChild){last='';setTimeout(draw)}})}
  var dt,queue=()=>{clearTimeout(dt);dt=setTimeout(draw,150)};
  function watch(){new MutationObserver(queue).observe(document.getElementById('fb').parentNode,{subtree:true,childList:true,attributes:true});sec.addEventListener('toggle',queue)}
  function presets(){const s=el('select');s.dataset.k='preset';const f=field('start','Style preset',s);s.add(new Option('Choose a style…',''));
   styles=[...sec.querySelectorAll('[data-act=vzPreset]')];styles.forEach((b,i)=>s.add(new Option(b.textContent.trim(),i)));s.onchange=()=>{if(s.value!=='')apply(+s.value)};onSync(()=>{if(document.activeElement!==s)s.value=at<0?'':String(at)})}
  function apply(i){const name=styles[i].textContent.trim();at=i;[...sec.querySelectorAll('[data-act=vzPreset]')].find(b=>b.textContent.trim()===name)?.click();later()}
  function walk(d){if(styles.length)apply(at<0?(d>0?0:styles.length-1):(at+d+styles.length)%styles.length)}
  function snap(){unsnap();const s=copy();if(!s)return;const d=el('div','mrg-snap');d.append(el('p','mrg-cap','Pinned look'),s);
   /* keep the pinned copy's own ids */ d.innerHTML=d.innerHTML.split('mrgd-').join('mrgs-');wrap.querySelector('.now').after(d)}
  function unsnap(){wrap.querySelector('.mrg-snap')?.remove()}
  function remember(){try{localStorage.setItem(KEY,JSON.stringify({big:sec.classList.contains('mrg-big'),stick:sec.classList.contains('mrg-stick')}))}catch(e){}}
  function restore(){let o={};try{o=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}sec.classList.toggle('mrg-big',!!o.big);sec.classList.toggle('mrg-stick',!!o.stick)}
  function summary(){const p=wrap.querySelector('.now');onSync(()=>{const s=at<0?'Your neck design. Pick a style or change a setting and watch the preview.':'Style: '+styles[at].textContent.trim()+' (change any setting to make it yours)';if(p.textContent!==s)p.textContent=s})}
  var sync=()=>{syncs.forEach(f=>{try{f()}catch(e){console.warn('designer sync',e)}})};
  var t,t2,later=()=>{clearTimeout(t);clearTimeout(t2);t=setTimeout(()=>{sync();draw()},120);t2=setTimeout(()=>{sync();draw()},600)};
  function live(){['click','change'].forEach(n=>document.addEventListener(n,later,true));sec.addEventListener('toggle',later);setInterval(()=>{if(sec.open&&!document.hidden){sync();draw()}},1500)}
  var steps=[
  // 1. Live preview of your neck inside the section, so you see each change
  ()=>{preview()},
  // 2. Preview follows key, scale, tuning and design changes
  ()=>{watch()},
  // 3. Preview is a picture only, so tapping it cannot change anything
  ()=>{onSync(()=>pv.querySelectorAll('[data-act],[data-x],[tabindex]').forEach(e=>{e.removeAttribute('data-act');e.removeAttribute('data-x');e.removeAttribute('tabindex')}))},
  // 4. Preview is described to screen readers
  ()=>{set(pv,'role','img');set(pv,'aria-label','Preview of your neck design')},
  // 5. A clearly titled "Start from a style" group
  ()=>{group('start',"Start from a style")},
  // 6. A clearly titled "Markers" group
  ()=>{group('markers',"Markers")},
  // 7. A clearly titled "Labels and colours" group
  ()=>{group('labels',"Labels and colours")},
  // 8. A clearly titled "Strings" group
  ()=>{group('strings',"Strings")},
  // 9. A clearly titled "Frets and numbers" group
  ()=>{group('frets',"Frets and numbers")},
  // 10. A clearly titled "Board" group
  ()=>{group('board',"Board")},
  // 11. A clearly titled "More" group
  ()=>{group('more',"More")},
  // 12. All style presets in one drop-down list
  ()=>{presets()},
  // 13. Previous-style button
  ()=>{button('start','‹ Previous style','prevstyle',()=>walk(-1))},
  // 14. Next-style button
  ()=>{button('start','Next style ›','nextstyle',()=>walk(1))},
  // 15. Surprise me button on screen
  ()=>{button('start','🎲 Surprise me','rand',()=>{at=-1;press('vzRandom')})},
  // 16. Save my style button on screen
  ()=>{button('start','Save my style','save',()=>press('vzSave'))},
  // 17. Reset to classic asks first
  ()=>{button('start','↺ Reset to classic','reset',()=>{if(confirm('Put the neck design back to Classic?')){at=-1;press('vzReset')}})},
  // 18. Marker shape picker on screen
  ()=>{pick('markers','vz_shape',"Marker shape")},
  // 19. Marker effect picker on screen
  ()=>{pick('markers','vz_fx',"Marker effect")},
  // 20. Marker text picker on screen
  ()=>{pick('labels','vz_text',"Marker text")},
  // 21. Colour palette picker on screen
  ()=>{pick('labels','vz_palette',"Colour palette")},
  // 22. String style picker on screen
  ()=>{pick('strings','vz_sStyle',"String style")},
  // 23. String colour picker on screen
  ()=>{pick('strings','vz_sCol',"String colour")},
  // 24. Fret style picker on screen
  ()=>{pick('frets','vz_fStyle',"Fret style")},
  // 25. Fret colour picker on screen
  ()=>{pick('frets','vz_fCol',"Fret colour")},
  // 26. Number position picker on screen
  ()=>{pick('frets','vz_fnPos',"Number position")},
  // 27. Wood and finish picker on screen
  ()=>{pick('board','vz_finish',"Wood and finish")},
  // 28. Inlays picker on screen
  ()=>{pick('board','vz_inlay',"Inlays")},
  // 29. Nut picker on screen
  ()=>{pick('board','vz_nut',"Nut")},
  // 30. Capo picker on screen
  ()=>{pick('board','vz_capo',"Capo")},
  // 31. Marker size slider with its value
  ()=>{range('markers','vz_msize',"Marker size")},
  // 32. Root size slider with its value
  ()=>{range('markers','vz_rootMul',"Root size")},
  // 33. Text size slider with its value
  ()=>{range('labels','vz_fsz',"Text size")},
  // 34. String thickness slider with its value
  ()=>{range('strings','vz_sThick',"String thickness")},
  // 35. String spacing slider with its value
  ()=>{range('strings','vz_gap',"String spacing")},
  // 36. Fret thickness slider with its value
  ()=>{range('frets','vz_fThick',"Fret thickness")},
  // 37. Neck length slider with its value
  ()=>{range('frets','vz_wscale',"Neck length")},
  // 38. Gradient markers switch
  ()=>{check('markers','vz_grad',"Gradient markers")},
  // 39. Own root colour switch
  ()=>{check('markers','vz_rootFillOn',"Own root colour")},
  // 40. One colour for all switch
  ()=>{check('markers','vz_oneFillOn',"One colour for all")},
  // 41. Hide labels (quiz yourself) switch
  ()=>{check('labels','vz_conceal',"Hide labels (quiz yourself)")},
  // 42. Outline the roots switch
  ()=>{check('labels','vz_rootRing',"Outline the roots")},
  // 43. Low string on top switch
  ()=>{check('strings','vz_tab',"Low string on top")},
  // 44. Even fret spacing switch
  ()=>{check('frets','vz_even',"Even fret spacing")},
  // 45. Number every fret switch
  ()=>{check('frets','vz_fnAll',"Number every fret")},
  // 46. Roman numerals switch
  ()=>{check('frets','vz_roman',"Roman numerals")},
  // 47. Wood grain switch
  ()=>{check('board','vz_grain',"Wood grain")},
  // 48. Instrument-style neck switch
  ()=>{check('board','vz_inst',"Instrument-style neck")},
  // 49. Root colour colour box
  ()=>{colour('markers','vz_rootFill',"Root colour")},
  // 50. Marker colour colour box
  ()=>{colour('markers','vz_oneFill',"Marker colour")},
  // 51. Inlay colour colour box
  ()=>{colour('board','vz_inlayCol',"Inlay colour")},
  // 52. A colour box shows only when its switch is on
  ()=>{onSync(()=>[['rootFill','rootFillOn'],['oneFill','oneFillOn']].forEach(([c,s])=>{const f=panel.querySelector('[data-k=vz_'+c+']')?.closest('label'),o=src('vz_'+s);if(f&&o)f.hidden=!o.checked}))},
  // 53. Keep a copy of the look to compare against
  ()=>{button('more','📌 Pin this look to compare','snap',snap)},
  // 54. Remove the pinned copy
  ()=>{button('more','Remove pinned look','unsnap',unsnap)},
  // 55. Remove button is disabled when nothing is pinned
  ()=>{onSync(()=>{panel.querySelector('[data-do=unsnap]').disabled=!wrap.querySelector('.mrg-snap')})},
  // 56. Large preview switch
  ()=>{button('more','Larger preview','big',()=>{sec.classList.toggle('mrg-big');remember()})},
  // 57. Preview stays on screen while you scroll the settings
  ()=>{button('more','Keep preview in view','stick',()=>{sec.classList.toggle('mrg-stick');remember()})},
  // 58. Preview choices are remembered
  ()=>{restore()},
  // 59. Preview switches show whether they are on
  ()=>{onSync(()=>{flag(panel.querySelector('[data-do=big]'),sec.classList.contains('mrg-big'));flag(panel.querySelector('[data-do=stick]'),sec.classList.contains('mrg-stick'))})},
  // 60. Open the twelve note colours
  ()=>{button('more',"All 12 note colours\u2026",'g2',()=>sec.querySelector('#x23bar_designer [data-k=g2]')?.click())},
  // 61. Open hardware options
  ()=>{button('more',"Hardware\u2026",'g8',()=>sec.querySelector('#x23bar_designer [data-k=g8]')?.click())},
  // 62. Open study filters
  ()=>{button('more',"Study filters\u2026",'g9',()=>sec.querySelector('#x23bar_designer [data-k=g9]')?.click())},
  // 63. Open the full style gallery
  ()=>{button('more',"Style gallery\u2026",'g10',()=>sec.querySelector('#x23bar_designer [data-k=g10]')?.click())},
  // 64. A line names the style you last chose
  ()=>{summary()},
  // 65. That line is read out when it changes
  ()=>{set(wrap.querySelector('.now'),'aria-live','polite')},
  // 66. The panel has a spoken name
  ()=>{set(panel,'role','group');set(panel,'aria-label','Neck design controls')},
  // 67. Controls stay in step with the menus and presets
  ()=>{live()},
  ];
  /* outside #designerBody, so the menu toolbar does not fold these away */
  body.before(wrap);body.after(panel);
  steps.forEach((f,i)=>{try{f()}catch(e){console.warn('designer step',i,e)}});
  sync();draw();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
