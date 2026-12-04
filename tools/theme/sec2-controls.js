/* Section 2: Controls. The panel drives the app's own controls, so it always matches the toolbar. */
(function(){
 function start(){
  var sec=document.getElementById('sec_controls');
  if(!sec||!document.getElementById('selScale'))return setTimeout(start,400);
  if(document.getElementById('mrgC'))return;
  var panel=document.createElement('div');panel.id='mrgC';panel.setAttribute('translate','no');
  var syncs=[],onSync=f=>syncs.push(f);
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var src=s=>document.querySelector(s.split(',').map(x=>/^[a-z]\w*$/i.test(x.trim())?'#'+x.trim():x.trim()).join(','));
  var click=s=>document.querySelector(s)?.click();
  var fire=(e,types)=>types.forEach(t=>e.dispatchEvent(new Event(t,{bubbles:true})));
  var body=g=>panel.querySelector('[data-group="'+g+'"] .body');
  var flag=(b,on)=>{b.classList.toggle('on',on);set(b,'aria-pressed',String(on))};
  function group(n,t){const f=el('fieldset');f.dataset.group=n;f.append(el('legend','',t),el('div','body'));if(n==='key')f.querySelector('.body').append(el('div','keys'));panel.append(f)}
  function button(g,text,cls,fn,id){const b=el('button',cls,text);b.type='button';if(id)b.dataset.do=id;b.onclick=()=>{fn();later()};body(g).append(b);return b}
  function mode(v,t){button('mode',t,'',()=>click('.fl-tab[data-v="'+v+'"]')).dataset.mode=v}
  /* The app listens for clicks on data-act="root" anywhere on the page. */
  function key(i,n){const b=el('button','',n);b.type='button';b.dataset.act='root';b.dataset.v=i;b.dataset.key=i;if(n.length>1)b.dataset.sharp='';b.addEventListener('click',()=>later());body('key').querySelector('.keys').append(b)}
  var rootNow=()=>{try{const r=JSON.parse(localStorage.getItem('fretlab.v7')||'{}').root;const t=document.querySelector('#x20v_root')?.textContent.replace(/.*:|▾/g,'').trim();const flats={'D♭':1,'E♭':3,'G♭':6,'A♭':8,'B♭':10};const names=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];const i=names.indexOf(t);return i>=0?i:t in flats?flats[t]:r}catch(e){return -1}};
  function step(d){const k=rootNow();if(k>=0)panel.querySelector('[data-key="'+(k+d+12)%12+'"]').click()}
  function field(g,label,control,cls){const l=el('label',cls||'f');if(cls==='k')l.append(control,el('span','',label));else l.append(el('span','',label),control);body(g).append(l);return l}
  function pick(g,id,label,only){const s=el('select');const f=field(g,label,s);let sig='';
   s.onchange=()=>{const o=src(id);if(!o)return;o.value=s.value;fire(o,['input','change']);later()};
   onSync(()=>{const o=src(id);const m=document.querySelector('.fl-tab[aria-selected=true]')?.dataset.v;f.hidden=!o||!!only&&m!==only;if(f.hidden)return;
    const now=o.innerHTML;if(now!==sig){sig=now;s.innerHTML=now}if(document.activeElement!==s)s.value=o.value;s.disabled=o.disabled})}
  function check(g,id,label){const c=el('input');c.type='checkbox';const f=field(g,label,c,'k');
   c.onchange=()=>{const o=src(id);if(o&&o.checked!==c.checked)o.click();later()};
   onSync(()=>{const o=src(id);f.hidden=!o;if(o)c.checked=o.checked})}
  var tempo;
  function range(g,id,label){const r=el('input');r.type='range';const out=el('output');const f=field(g,label,r);f.firstChild.append(' ',out);tempo={r,id};
   r.oninput=()=>{const o=src(id);if(!o)return;o.value=r.value;fire(o,['input','change']);out.textContent=r.value+' BPM'};
   onSync(()=>{const o=src(id);f.hidden=!o;if(!o)return;r.min=o.min;r.max=o.max;r.step=o.step||1;if(document.activeElement!==r)r.value=o.value;out.textContent=o.value+' BPM';set(r,'aria-valuetext',o.value+' beats per minute')})}
  function nudge(d){if(!tempo)return;tempo.r.value=+tempo.r.value+d;tempo.r.oninput()}
  function summaryLine(){const p=el('div','now');panel.prepend(p);onSync(()=>{const t=document.getElementById('sth_controls')?.textContent.replace(/^\s*·\s*/,'')||'';const i=document.querySelector('#x20v_inst')?.textContent.replace(/.*:|▾/g,'').trim()||'';const s='Showing: '+t+(i?' on '+i:'');if(p.textContent!==s)p.textContent=s})}
  function arrows(sel){panel.addEventListener('keydown',e=>{if(!e.target.matches(sel)||!/^Arrow(Left|Right)$/.test(e.key))return;const l=[...panel.querySelectorAll(sel)],i=l.indexOf(e.target);e.preventDefault();e.stopPropagation();l[(i+(e.key==='ArrowRight'?1:l.length-1))%l.length].focus()})}
  var sync=()=>syncs.forEach(f=>{try{f()}catch(e){console.warn('controls sync',e)}});
  var t,t2,later=()=>{clearTimeout(t);clearTimeout(t2);t=setTimeout(sync,120);t2=setTimeout(sync,600)};
  function live(){['click','change','keyup'].forEach(n=>document.addEventListener(n,later,true));sec.addEventListener('toggle',later);setInterval(()=>{if(sec.open&&!document.hidden)sync()},1500)}
  var steps=[
  // 1. A clearly titled "What to show" group
  ()=>{group('mode','What to show')},
  // 2. A clearly titled "Key" group
  ()=>{group('key','Key')},
  // 3. A clearly titled "Pattern" group
  ()=>{group('sound','Pattern')},
  // 4. A clearly titled "Neck setup" group
  ()=>{group('neck','Neck setup')},
  // 5. A clearly titled "Playback" group
  ()=>{group('play','Playback')},
  // 6. One-tap Scales mode button
  ()=>{mode('scales','Scales')},
  // 7. One-tap Chords mode button
  ()=>{mode('chords','Chords')},
  // 8. One-tap Intervals mode button
  ()=>{mode('intervals','Intervals')},
  // 9. One-tap Progressions mode button
  ()=>{mode('progress','Progressions')},
  // 10. One-tap Explore mode button
  ()=>{mode('explore','Explore')},
  // 11. One-tap Quiz mode button
  ()=>{mode('quiz','Quiz')},
  // 12. One-tap key button: C
  ()=>{key(0,'C')},
  // 13. One-tap key button: C♯
  ()=>{key(1,'C♯')},
  // 14. One-tap key button: D
  ()=>{key(2,'D')},
  // 15. One-tap key button: D♯
  ()=>{key(3,'D♯')},
  // 16. One-tap key button: E
  ()=>{key(4,'E')},
  // 17. One-tap key button: F
  ()=>{key(5,'F')},
  // 18. One-tap key button: F♯
  ()=>{key(6,'F♯')},
  // 19. One-tap key button: G
  ()=>{key(7,'G')},
  // 20. One-tap key button: G♯
  ()=>{key(8,'G♯')},
  // 21. One-tap key button: A
  ()=>{key(9,'A')},
  // 22. One-tap key button: A♯
  ()=>{key(10,'A♯')},
  // 23. One-tap key button: B
  ()=>{key(11,'B')},
  // 24. Scale picker, shown in Scales mode
  ()=>{pick('sound','selScale','Scale','scales')},
  // 25. Chord picker, shown in Chords mode
  ()=>{pick('sound','selChord','Chord','chords')},
  // 26. Interval picker, shown in Intervals mode
  ()=>{pick('sound','selIv','Interval','intervals')},
  // 27. Progression key picker, shown in Progressions mode
  ()=>{pick('sound','selPkey','Progression key','progress')},
  // 28. Progression picker, shown in Progressions mode
  ()=>{pick('sound','selProg','Progression','progress')},
  // 29. Instrument picker
  ()=>{pick('neck','[data-xi=instr8]','Instrument')},
  // 30. Tuning picker
  ()=>{pick('neck','#selTuning','Tuning')},
  // 31. Fret count picker
  ()=>{pick('neck','#x13_inst_frets, #selFrets','Frets')},
  // 32. Note label picker
  ()=>{pick('neck','#x13_inst_label, #selLabel','Note labels')},
  // 33. Capo picker
  ()=>{pick('neck','#x13_inst_capo','Capo')},
  // 34. Left-handed switch
  ()=>{check('neck','#x13_inst_lefty','Left-handed')},
  // 35. Note spelling picker (sharps or flats)
  ()=>{pick('neck','#x13_inst_spell','Spelling')},
  // 36. Fretless view switch
  ()=>{check('neck','[data-xi=fretless8]','Fretless view')},
  // 37. Tab-under-diagram switch
  ()=>{check('neck','#x8tabchk','Tab under diagram')},
  // 38. Strum style picker
  ()=>{pick('play','#x13_play_strumPat','Strum style')},
  // 39. Drum groove picker
  ()=>{pick('play','#x13_play_drum','Drums')},
  // 40. Large Play button
  ()=>{button('play','▶ Play','main',()=>click('[data-x=boardPlay]'),'play')},
  // 41. Stop button beside Play
  ()=>{button('play','■ Stop','',()=>click('[data-x=boardStop]'),'stop')},
  // 42. Tempo slider
  ()=>{range('play','#x13_play_bpm','Tempo')},
  // 43. Slower tempo button (−5)
  ()=>{button('play','− 5 BPM','',()=>nudge(-5),'slower')},
  // 44. Faster tempo button (+5)
  ()=>{button('play','+ 5 BPM','',()=>nudge(5),'faster')},
  // 45. Direction picker
  ()=>{pick('play','#x13_play_dir','Direction')},
  // 46. Loop switch
  ()=>{check('play','#x13_play_loop','Loop')},
  // 47. Count-in switch
  ()=>{check('play','#x13_play_countin','Count-in')},
  // 48. End-on-chord switch
  ()=>{check('play','#x13_play_endChord','End on the chord')},
  // 49. Surprise me button picks a random key
  ()=>{button('key','🎲 Random key','',()=>{const a=[...panel.querySelectorAll('[data-key]')].filter(b=>!b.classList.contains('on'));a[Math.random()*a.length|0].click()},'rand')},
  // 50. Back to C button
  ()=>{button('key','↺ Back to C','',()=>panel.querySelector('[data-key="0"]').click(),'resetkey')},
  // 51. Previous-key button steps down a semitone
  ()=>{button('key','‹ Key down','',()=>step(-1),'down')},
  // 52. Next-key button steps up a semitone
  ()=>{button('key','Key up ›','',()=>step(1),'up')},
  // 53. Up a fifth button follows the circle of fifths
  ()=>{button('key','Up a 5th','',()=>step(7),'fifth')},
  // 54. Show-the-neck button scrolls back to the fretboard
  ()=>{button('play','Show the neck ↑','',()=>document.getElementById('sec_boardCard').scrollIntoView({block:'start'}),'neck')},
  // 55. A plain-language summary of the current choice
  ()=>{summaryLine()},
  // 56. Summary is read out when it changes
  ()=>{set(panel.querySelector('.now'),'aria-live','polite')},
  // 57. Panel has a spoken name
  ()=>{set(panel,'role','group');set(panel,'aria-label','Quick controls')},
  // 58. Mode buttons announce which is selected
  ()=>{onSync(()=>panel.querySelectorAll('[data-mode]').forEach(b=>flag(b,document.querySelector('.fl-tab[data-v="'+b.dataset.mode+'"]')?.getAttribute('aria-selected')==='true')))},
  // 59. Key buttons announce which is selected
  ()=>{onSync(()=>{const k=rootNow();panel.querySelectorAll('[data-key]').forEach(b=>flag(b,+b.dataset.key===k))})},
  // 60. Play button explains the Space key alternative on hover
  ()=>{set(panel.querySelector('[data-do=play]'),'title','Play what is on the neck')},
  // 61. Stop button explains itself on hover
  ()=>{set(panel.querySelector('[data-do=stop]'),'title','Stop all sound (Esc)')},
  // 62. Random key button explains itself on hover
  ()=>{set(panel.querySelector('[data-do=rand]'),'title','Practise in a random key')},
  // 63. Fifth button explains itself on hover
  ()=>{set(panel.querySelector('[data-do=fifth]'),'title','C → G → D → A …')},
  // 64. Arrow keys move across key buttons
  ()=>{arrows('[data-key]')},
  // 65. Arrow keys move across mode buttons
  ()=>{arrows('[data-mode]')},
  // 66. Settings stay in step with the toolbar and shortcuts
  ()=>{live()},
  ];
  steps.forEach((f,i)=>{try{f()}catch(e){console.warn('controls step',i,e)}});
  sec.append(panel);sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
