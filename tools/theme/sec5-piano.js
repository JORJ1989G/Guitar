/* Section 5: Piano and staff view. The section was blank until a view was picked in a lab window. */
(function(){
 function start(){
  var sec=document.getElementById('sec_alt'),alt=document.getElementById('alt');
  if(!sec||!alt||!document.getElementById('l43row'))return setTimeout(start,500);
  if(document.getElementById('mrgP'))return;
  var KEY='mrg.altview',syncs=[],onSync=f=>syncs.push(f);
  var panel=document.createElement('div');panel.id='mrgP';panel.setAttribute('translate','no');
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var body=g=>panel.querySelector('[data-group="'+g+'"] .body');
  var flag=(b,on)=>{b.classList.toggle('on',on);set(b,'aria-pressed',String(on))};
  var find=a=>panel.querySelector('[data-do="'+a+'"]');
  /* The app listens for these on the document, so a stand-in element reaches the real handlers. */
  function proxy(node,type){node.hidden=true;document.body.append(node);type==='click'?node.click():node.dispatchEvent(new Event('change',{bubbles:true}));node.remove();later()}
  function tool(a){const b=el('button');b.type='button';b.dataset.l43t=a;proxy(b,'click')}
  function write(k,v){const i=el('input');i.dataset.l43k=k;if(typeof v==='boolean'){i.type='checkbox';i.checked=v}else{i.type='text';i.value=v}proxy(i,'change')}
  /* Saved choices live somewhere inside the app state; unsaved ones are the defaults. */
  var seen={};
  function saved(){try{const find=o=>{if(!o||typeof o!=='object')return null;if(o.l43&&o.l43.set)return o.l43.set;for(const v of Object.values(o)){const r=find(v);if(r)return r}return null};return find(JSON.parse(localStorage.getItem('fretlab.v7')||'{}'))||{}}catch(e){return {}}}
  var val=k=>k in seen?seen[k]:(saved()[k]??DEF[k]);
  var shown=()=>alt.hidden?'':alt.querySelector('svg.l43st,svg[aria-label*="taff"]')?'staff':alt.querySelector('svg')?(document.getElementById('selAlt')?.value||'piano'):'';
  var notes=()=>[...document.querySelectorAll('#legend .lg')].map(b=>b.textContent.trim().split(/\s+/).pop()).join(' ');
  function group(n,t){const f=el('fieldset');f.dataset.group=n;f.append(el('legend','',t),el('div','body'));panel.append(f)}
  function button(g,text,fn,id){const b=el('button','',text);b.type='button';b.dataset.do=id;b.onclick=()=>{fn();if(id==='clearLab'||id==='loadA'){seen={};if(document.querySelector('#mbox [data-l43t=close]'))tool('close')}later()};body(g).append(b)}
  function field(g,label,control,cls){const l=el('label',cls||'f');if(cls==='k')l.append(control,el('span','',label));else l.append(el('span','',label),control);body(g).append(l)}
  function number(g,k,label){const n=el('input');n.type='number';n.dataset.k=k;const r=RANGE[k];if(r){n.min=r[0];n.max=r[1];n.step=r[2]}field(g,label,n);
   n.onchange=()=>{seen={};write(k,String(Math.max(+n.min,Math.min(+n.max,+n.value||+DEF[k]))))};onSync(()=>{if(document.activeElement!==n)n.value=val(k)})}
  function pick(g,k,label,opts){const s=el('select');s.dataset.k=k;for(const[v,t]of opts)s.add(new Option(t,v));field(g,label,s);s.onchange=()=>write(k,s.value);onSync(()=>{if(document.activeElement!==s)s.value=val(k)})}
  function check(g,k,label){const c=el('input');c.type='checkbox';c.dataset.k=k;field(g,label,c,'k');c.onchange=()=>write(k,c.checked);onSync(()=>{c.checked=!!val(k)})}
  function summary(){const p=el('div','now');panel.prepend(p);onSync(()=>{const v=shown(),s=v?(v==='staff'?'Staff':'Piano')+' · notes: '+(notes()||'none'):alt.hidden&&document.querySelector('.fl-tab[data-v=quiz][aria-selected=true]')?'Hidden during the quiz':'Nothing shown. Choose Piano or Staff.';if(p.textContent!==s)p.textContent=s})}
  function firstShow(){sec.addEventListener('toggle',auto);auto()}
  function auto(){let v=null;try{v=localStorage.getItem(KEY)}catch(e){}if(sec.open&&v!=='hidden'&&!shown())tool('showPiano')}
  function remember(){panel.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.do;if(/^(show|hide)/.test(a||''))try{localStorage.setItem(KEY,a==='hideAlt'?'hidden':'shown')}catch(x){}},true)}
  var sync=()=>syncs.forEach(f=>{try{f()}catch(e){console.warn('piano sync',e)}});
  var t,t2,later=()=>{clearTimeout(t);clearTimeout(t2);t=setTimeout(sync,150);t2=setTimeout(sync,700)};
  function live(){['click','change','keyup'].forEach(n=>document.addEventListener(n,later,true));sec.addEventListener('toggle',later);setInterval(()=>{if(sec.open&&!document.hidden){saved();sync()}},1500)}
  var DEF={"accMode": "app", "allLab": false, "barEvery": 0, "caption": false, "clef": "treble", "clefGlyph": "letter", "clefLab": true, "colScheme": "app", "dimKeys": false, "dotLab": "name", "dotLabSz": 8, "endBar": false, "flip": false, "fnote": true, "highlightPlaying": true, "hoverKey": false, "keyH": 104, "keyW": 24, "loC": 3, "midC": false, "noteShape": "oval", "octLab": true, "octs": 3, "playGap": 220, "playOct": false, "rootRing": false, "spacing": 40, "stNameSz": 11, "stNames": "name", "stack": false, "stems": "none", "strumGap": 25, "wrap": false},RANGE={"barEvery": [0, 16, 1], "dotLabSz": [6, 14, 1], "keyH": [60, 200, 2], "keyW": [14, 48, 1], "loC": [1, 5, 1], "octs": [1, 6, 1], "playGap": [60, 1000, 10], "spacing": [22, 90, 2], "stNameSz": [8, 18, 1], "strumGap": [0, 200, 5]};
  var OPT={"accMode": [["app", "As the app spells them"], ["sharps", "Always sharps"], ["flats", "Always flats"]], "clef": [["treble", "Treble"], ["bass", "Bass"], ["grand", "Both (grand staff)"]], "clefGlyph": [["letter", "Letter (G / F)"], ["symbol", "Music symbol"]], "colScheme": [["app", "As the app"], ["one", "One colour"], ["root", "Root in colour, others grey"], ["mono", "Black and white"]], "dotLab": [["name", "Note names"], ["num", "Steps from the root (0–11)"], ["int", "Intervals (R ♭3 5…)"], ["sol", "Do Re Mi"], ["octn", "Names with octave (C4)"], ["midi", "MIDI numbers"], ["hz", "Frequency (Hz)"], ["none", "Nothing"]], "noteShape": [["oval", "Oval"], ["open", "Open (hollow)"], ["diamond", "Diamond"], ["x", "Cross"]], "stNames": [["name", "Note names"], ["num", "Steps from the root (0–11)"], ["int", "Intervals (R ♭3 5…)"], ["sol", "Do Re Mi"], ["octn", "Names with octave (C4)"], ["midi", "MIDI numbers"], ["hz", "Frequency (Hz)"], ["none", "Nothing"]], "stems": [["none", "None (as the app)"], ["auto", "Auto"], ["up", "Up"], ["down", "Down"]]};
  var steps=[
  // 1. A clearly titled "Choose a view" group
  ()=>{group('view',"Choose a view")},
  // 2. A clearly titled "Range and size" group
  ()=>{group('range',"Range and size")},
  // 3. A clearly titled "Labels and marks" group
  ()=>{group('look',"Labels and marks")},
  // 4. A clearly titled "Staff" group
  ()=>{group('staff',"Staff")},
  // 5. A clearly titled "Listen and save" group
  ()=>{group('play',"Listen and save")},
  // 6. The piano now shows by itself the first time you open the section
  ()=>{firstShow()},
  // 7. Choosing Hide is remembered, so it stays hidden
  ()=>{remember()},
  // 8. One-tap Piano view
  ()=>{button('view',"\ud83c\udfb9 Piano",()=>tool('showPiano'),'showPiano')},
  // 9. One-tap Staff view
  ()=>{button('view',"\ud834\udd1e Staff",()=>tool('showStaff'),'showStaff')},
  // 10. One-tap Hide
  ()=>{button('view',"\u2715 Hide",()=>tool('hideAlt'),'hideAlt')},
  // 11. The chosen view button is highlighted and announced
  ()=>{onSync(()=>{const v=shown();flag(find('showPiano'),v==='piano');flag(find('showStaff'),v==='staff');flag(find('hideAlt'),v==='')})},
  // 12. A line says what is shown and lists its notes
  ()=>{summary()},
  // 13. That line is read out when it changes
  ()=>{set(panel.querySelector('.now'),'aria-live','polite')},
  // 14. Move the range down an octave
  ()=>{button('range',"Octave \u2193",()=>tool('octDown'),'octDown')},
  // 15. Move the range up an octave
  ()=>{button('range',"Octave \u2191",()=>tool('octUp'),'octUp')},
  // 16. Show fewer octaves
  ()=>{button('range',"Fewer octaves",()=>tool('octLess'),'octLess')},
  // 17. Show one more octave
  ()=>{button('range',"More octaves",()=>tool('octMore'),'octMore')},
  // 18. Return to the normal range
  ()=>{button('range',"\u21ba Normal range",()=>tool('rangeReset'),'rangeReset')},
  // 19. Starting octave box on screen
  ()=>{number('range','loC',"Starting octave")},
  // 20. Number of octaves box on screen
  ()=>{number('range','octs',"Number of octaves")},
  // 21. Key width (px) box on screen
  ()=>{number('range','keyW',"Key width (px)")},
  // 22. Key height (px) box on screen
  ()=>{number('range','keyH',"Key height (px)")},
  // 23. Label on the dots picker on screen
  ()=>{pick('look','dotLab',"Label on the dots",[["name", "Note names"], ["num", "Steps 0\u201311"], ["int", "Intervals"], ["sol", "Do Re Mi"], ["octn", "Names with octave"], ["midi", "MIDI numbers"], ["hz", "Frequency (Hz)"], ["none", "Nothing"]])},
  // 24. Sharps or flats picker on screen
  ()=>{pick('look','accMode',"Sharps or flats",OPT.accMode)},
  // 25. Dot colours picker on screen
  ()=>{pick('look','colScheme',"Dot colours",OPT.colScheme)},
  // 26. Clef picker on screen
  ()=>{pick('staff','clef',"Clef",[["treble", "Treble"], ["bass", "Bass"], ["grand", "Both (grand staff)"]])},
  // 27. Name under each note picker on screen
  ()=>{pick('staff','stNames',"Name under each note",[["name", "Note names"], ["num", "Steps 0\u201311"], ["int", "Intervals"], ["sol", "Do Re Mi"], ["octn", "Names with octave"], ["midi", "MIDI numbers"], ["hz", "Frequency (Hz)"], ["none", "Nothing"]])},
  // 28. Note stems picker on screen
  ()=>{pick('staff','stems',"Note stems",[["none", "None"], ["auto", "Automatic"], ["up", "Up"], ["down", "Down"]])},
  // 29. Note head shape picker on screen
  ()=>{pick('staff','noteShape',"Note head shape",OPT.noteShape)},
  // 30. Mark middle C switch on screen
  ()=>{check('look','midC',"Mark middle C")},
  // 31. Octave names on C keys switch on screen
  ()=>{check('look','octLab',"Octave names on C keys")},
  // 32. Names on every white key switch on screen
  ()=>{check('look','allLab',"Names on every white key")},
  // 33. Ring around the root switch on screen
  ()=>{check('look','rootRing',"Ring around the root")},
  // 34. Fade unused keys switch on screen
  ()=>{check('look','dimKeys',"Fade unused keys")},
  // 35. Mirror the keyboard switch on screen
  ()=>{check('look','flip',"Mirror the keyboard")},
  // 36. Stack as a chord switch on screen
  ()=>{check('staff','stack',"Stack as a chord")},
  // 37. Wrap long staves switch on screen
  ()=>{check('staff','wrap',"Wrap long staves")},
  // 38. End bar line switch on screen
  ()=>{check('staff','endBar',"End bar line")},
  // 39. Label the clef switch on screen
  ()=>{check('staff','clefLab',"Label the clef")},
  // 40. Octave remark under staff switch on screen
  ()=>{check('staff','fnote',"Octave remark under staff")},
  // 41. Light notes while playing switch on screen
  ()=>{check('play','highlightPlaying',"Light notes while playing")},
  // 42. Play in the octave shown switch on screen
  ()=>{check('play','playOct',"Play in the octave shown")},
  // 43. Caption above the picture switch on screen
  ()=>{check('play','caption',"Caption above the picture")},
  // 44. Play low to high
  ()=>{button('play',"\u25b6 Up",()=>tool('playUp'),'playUp')},
  // 45. Play high to low
  ()=>{button('play',"\u25b6 Down",()=>tool('playDown'),'playDown')},
  // 46. Play up and back down
  ()=>{button('play',"\u25b6 Up and down",()=>tool('playUpDown'),'playUpDown')},
  // 47. Play all notes together
  ()=>{button('play',"\u25b6 Chord",()=>tool('playChord'),'playChord')},
  // 48. Stop button beside the Play buttons
  ()=>{button('play',"\u25a0 Stop",()=>tool('stop'),'stop')},
  // 49. Note spacing in time box (milliseconds)
  ()=>{number('play','playGap','Gap between notes (ms)')},
  // 50. Copy the notes with one tap
  ()=>{button('play',"Copy note names",()=>tool('copyNotes'),'copyNotes')},
  // 51. Save the view as a PNG picture
  ()=>{button('play',"Save picture (PNG)",()=>tool('savePng'),'savePng')},
  // 52. Save the view as an SVG drawing
  ()=>{button('play',"Save drawing (SVG)",()=>tool('saveSvg'),'saveSvg')},
  // 53. Print the view
  ()=>{button('play',"Print",()=>tool('printAlt'),'printAlt')},
  // 54. Save, copy and play are disabled while nothing is shown
  ()=>{onSync(()=>{const off=!shown();['playUp','playDown','playUpDown','playChord','copyNotes','savePng','saveSvg','printAlt'].forEach(a=>find(a).disabled=off)})},
  // 55. Only the settings for the view on screen are shown
  ()=>{onSync(()=>{const v=shown();panel.querySelector('[data-group=range]').hidden=v!=='piano';panel.querySelector('[data-group=look]').hidden=v!=='piano';panel.querySelector('[data-group=staff]').hidden=v!=='staff'})},
  // 56. All 100+ lab settings stay one tap away
  ()=>{button('view','⚙ All settings…',()=>tool('open'),'open')},
  // 57. A picture description tells screen readers what is drawn
  ()=>{onSync(()=>{const s=document.querySelector('#alt svg');if(s)set(s,'aria-label',(shown()==='staff'?'Staff: ':'Piano keyboard: ')+notes())})},
  // 58. A wide picture can be scrolled with the keyboard
  ()=>{onSync(()=>{const a=document.getElementById('alt');set(a,'tabindex','0');set(a,'aria-label','Piano or staff picture')})},
  // 59. The panel has a spoken name
  ()=>{set(panel,'role','group');set(panel,'aria-label','Piano and staff controls')},
  // 60. Everything stays in step with the fretboard and key changes
  ()=>{live()},
  // 61. Dot label size box on screen
  ()=>{number('look','dotLabSz',"Dot label size")},
  // 62. Note name size box on screen
  ()=>{number('staff','stNameSz',"Note name size")},
  // 63. Space between notes box on screen
  ()=>{number('staff','spacing',"Space between notes")},
  // 64. Bar line every N notes box on screen
  ()=>{number('staff','barEvery',"Bar line every N notes")},
  // 65. Chord spread (ms) box on screen
  ()=>{number('play','strumGap',"Chord spread (ms)")},
  // 66. Clef sign style picker on screen
  ()=>{pick('staff','clefGlyph','Clef sign',OPT.clefGlyph)},
  // 67. Highlight-key-under-mouse switch
  ()=>{check('look','hoverKey','Highlight keys on hover')},
  // 68. Save your choices to come back to
  ()=>{button('play',"Save my choices",()=>tool('saveA'),'saveA')},
  // 69. Load your saved choices
  ()=>{button('play',"Load my choices",()=>tool('loadA'),'loadA')},
  // 70. Put every piano and staff setting back to normal
  ()=>{button('play',"Reset piano settings",()=>tool('clearLab'),'clearLab')},
  ];
  alt.after(panel); /* picture first, controls under it */
  /* remember what was just chosen, so a box does not jump back before the app saves */
  panel.addEventListener('change',e=>{const k=e.target.dataset.k;if(k)seen[k]=e.target.type==='checkbox'?e.target.checked:e.target.value},true);
  steps.forEach((f,i)=>{try{f()}catch(e){console.warn('piano step',i,e)}});
  later();sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
