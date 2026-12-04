/* Section 14: Settings. Each step is one numbered improvement; controls drive the app's own settings. */
(()=>{
 function start(){
  const card=document.getElementById('settings');if(!card||!card.querySelector('#selTheme')){return setTimeout(start,300)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  const CATS=[['look','Look'],['board','Fretboard'],['notes','Notes and tuning'],['sound','Sound'],['play','Playback'],['access','Access and more']];
  let o={cat:'look',classic:false};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.settings')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.settings',JSON.stringify(o))}catch(e){}};
  const panel=el('div','mrg-set'),top=el('div','mrg-top'),tabs=el('div','mrg-tabs'),body=el('div'),tools=el('div','mrg-tools'),msg=el('p','mrg-msg'),empty=el('p','mrg-hint mrg-gone'),badge=el('span','mrg-badge');
  msg.setAttribute('role','status');
  const search=el('input');search.type='search';search.placeholder='Search settings';search.setAttribute('aria-label','Search settings');
  const count=el('span','mrg-hint'),rows=[],repeat=[],undo=[],groups={},extra={};let pname,psel,pf,t,m;
  CATS.forEach(([k,n])=>{const g=el('div','mrg-group'),grid=el('div','mrg-grid'),x=el('div','mrg-extra');g.append(el('h4','',n),grid,x);body.append(g);groups[k]={g,grid};extra[k]=x});
  const txt=(n,v)=>{if(n&&n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const q=k=>panel.querySelector('[data-m="'+k+'"]');
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const btn=(w,label,k,fn)=>{const b=el('button','',label);b.type='button';b.dataset.m=k;b.onclick=ev=>{ev.stopPropagation();fn();later()};w.append(b);return b};
  const real=s=>[...card.querySelectorAll(s)].find(n=>!panel.contains(n))||[...document.querySelectorAll(s)].find(n=>!panel.contains(n));
  const get=r=>{const n=real(r.s.sel);return n?(n.type==='checkbox'?n.checked:n.value):null};
  const differs=r=>{const v=get(r),d=r.s.def;if(v===null)return false;if(typeof d==='boolean')return v!==d;return isNaN(+d)||v===''?String(v).toLowerCase()!==String(d).toLowerCase():+v!==+d};
  const shown=r=>{const v=get(r),n=real(r.s.sel);if(typeof v==='boolean')return v?'On':'Off';if(n&&n.tagName==='SELECT'&&n.selectedOptions[0])return n.selectedOptions[0].textContent;return r.s.kind==='pct'?Math.round(v*100)+'%':v};
  function apply(r,v){const n=real(r.s.sel);if(!n)return;
   if(r.s.sel==="#colAcc"&&v===r.s.def){const b=real('[data-act="accReset"]');if(b){b.click();later();return}}
   if(n.type==='checkbox'){if(n.checked!==!!v)n.click()}
   else{if(n.tagName==='SELECT'){wake(n);if(![...n.options].some(x=>x.value===String(v)))return}n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))}
   later()}
  const remember=l=>{undo.push(l.map(r=>[r,get(r)]));if(undo.length>30)undo.shift()};
  const wake=n=>{n.dispatchEvent(new Event('pointerdown',{bubbles:true}));n.dispatchEvent(new FocusEvent('focusin',{bubbles:true}));n.dispatchEvent(new FocusEvent('focus'))};
  function copyOptions(r){const n=real(r.s.sel);if(!n||n.tagName!=='SELECT')return;const k=n.options.length+'|'+(n.options[0]||{}).value;if(r.k!==k){r.k=k;r.ctl.innerHTML=n.innerHTML}}
  function field(s){const n=real(s.sel);if(!n)return;
   const row=el('label','mrg-row'),sel=n.tagName==='SELECT',ctl=el(sel?'select':'input');
   if(!sel){ctl.type=n.type;['min','max','step'].forEach(a=>{if(n.hasAttribute(a))ctl.setAttribute(a,n.getAttribute(a))})}
   const r={s,row,ctl,out:n.type==='range'?el('output'):null};
   ctl.setAttribute('aria-label',s.label);row.append(el('span','mrg-name',s.label),ctl);if(r.out)row.append(r.out);row.append(el('span','mrg-hint',s.hint));
   if(sel){const load=()=>{const x=real(s.sel);if(x){wake(x);copyOptions(r);r.ctl.value=x.value}};ctl.addEventListener('pointerdown',load);ctl.addEventListener('focus',load)}
   ctl.addEventListener('input',ev=>{ev.stopPropagation();if(r.out)r.out.textContent=s.kind==='pct'?Math.round(ctl.value*100)+'%':ctl.value});
   ctl.addEventListener('change',ev=>{ev.stopPropagation();remember([r]);apply(r,ctl.type==='checkbox'?ctl.checked:ctl.value)});
   rows.push(r);groups[s.cat].grid.append(row)}
  function sync(r){const n=real(r.s.sel);r.row.classList.toggle('mrg-missing',!n);if(!n)return;if(n.tagName==='SELECT'){copyOptions(r);if(r.ctl.value!==n.value)r.ctl.value=n.value}else if(n.type==='checkbox')r.ctl.checked=n.checked;else if(document.activeElement!==r.ctl)r.ctl.value=n.value;if(r.out)txt(r.out,String(shown(r)))}
  function filter(){const s=search.value.trim().toLowerCase();let n=0;
   rows.forEach(r=>{const on=s?(r.s.label+' '+r.s.hint).toLowerCase().includes(s):o.cat==='all'||(o.cat==='changed'?differs(r):r.s.cat===o.cat);r.row.classList.toggle('mrg-gone',!on);if(on)n++});
   CATS.forEach(([k])=>{const g=groups[k].g;g.classList.toggle('mrg-gone',!g.querySelector('.mrg-row:not(.mrg-gone)'));extra[k].classList.toggle('mrg-gone',!!s)});
   [...CATS.map(x=>x[0]),'changed','all'].forEach(k=>{const b=q('cat-'+k);if(b)set(b,'aria-pressed',String(!s&&o.cat===k))});
   txt(count,s?n+(n===1?' match':' matches'):'');q('clear')&&q('clear').classList.toggle('mrg-gone',!s);
   empty.classList.toggle('mrg-gone',n>0);txt(empty,s?'No setting matches “'+search.value.trim()+'”. Try a shorter word.':'Nothing changed yet. Everything is at its default.')}
  function testNote(){if(real('[data-xi="opt"][data-k="mute"]')?.checked)return say('Sound is muted. Turn off Mute all sound first.');try{const A=window.AudioContext||window.webkitAudioContext;testNote.a=testNote.a||new A();const a=testNote.a;a.resume();const F=window.__fretlab;if(F&&F.pluck){F.getAC&&F.getAC();[52,59,64].forEach((n,i)=>setTimeout(()=>F.pluck(n),i*180));say('Played a note with your sound')}else{const x=a.createOscillator(),g=a.createGain();x.frequency.value=220;g.gain.setValueAtTime(.2,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+1);x.connect(g).connect(a.destination);x.start();x.stop(a.currentTime+1);say('Played a plain test tone')}}catch(e){say('This browser could not play sound')}}
  function run(){rows.forEach(sync);repeat.forEach(fn=>{try{fn()}catch(e){console.warn('settings',e)}});filter()}
  function later(){clearTimeout(t);t=setTimeout(run,80)}
  const steps=[
()=>{card.querySelector(":scope>summary").after(panel)},
()=>{top.append(search);search.oninput=ev=>{ev.stopPropagation();filter()}},
()=>{top.append(count)},
()=>{btn(top,"Clear","clear",()=>{search.value="";filter();search.focus()})},
()=>{panel.append(top,tabs);CATS.forEach(([k,n])=>btn(tabs,n,"cat-"+k,()=>{o.cat=k;search.value="";save();filter()}))},
()=>{if(!CATS.some(x=>x[0]===o.cat))o.cat="look"},
()=>{btn(tabs,"Changed","cat-changed",()=>{o.cat="changed";search.value="";save();filter()})},
()=>{btn(tabs,"All","cat-all",()=>{o.cat="all";search.value="";save();filter()});panel.append(body,empty,tools,msg)},
()=>{field({"cat": "look", "sel": "#selTheme", "label": "Theme", "hint": "Colours of the whole app. The app opens in Light each time.", "def": "light", "kind": "auto"})},
()=>{field({"cat": "look", "sel": "#colAcc", "label": "Accent colour", "hint": "Highlights and buttons. The app stays blue until you pick a colour.", "def": "#d98200", "kind": "auto"})},
()=>{btn(extra.look,"Original accent colour","accreset",()=>{const b=real("[data-act=accReset]");if(b)b.click();later()})},
()=>{field({"cat": "look", "sel": "#rngUi", "label": "Text size", "hint": "Makes all app text smaller or larger.", "def": "1", "kind": "pct"})},
()=>{field({"cat": "look", "sel": "[data-xi=\"opt\"][data-k=\"font\"]", "label": "Font", "hint": "The typeface used across the app.", "def": "system", "kind": "auto"})},
()=>{field({"cat": "look", "sel": "[data-xi=\"opt\"][data-k=\"lh\"]", "label": "Line spacing", "hint": "Space between lines of text.", "def": "1.45", "kind": "num"})},
()=>{field({"cat": "look", "sel": "#chkDense", "label": "Compact layout", "hint": "Fits more on screen with tighter spacing.", "def": false, "kind": "auto"})},
()=>{field({"cat": "look", "sel": "#chkCb", "label": "Colour-blind palette", "hint": "Note colours that are easier to tell apart.", "def": false, "kind": "auto"})},
()=>{field({"cat": "look", "sel": "[data-xi=\"opt\"][data-k=\"sticky\"]", "label": "Keep header pinned on phones", "hint": "The header stays at the top while you scroll.", "def": false, "kind": "auto"})},
()=>{field({"cat": "look", "sel": "[data-xi=\"opt\"][data-k=\"tipOff\"]", "label": "Hide tip of the day", "hint": "Removes the daily tip.", "def": false, "kind": "auto"})},
()=>{field({"cat": "board", "sel": "#selFrets", "label": "Frets shown", "hint": "How far up the neck the board goes.", "def": "17", "kind": "auto"})},
()=>{field({"cat": "board", "sel": "#selZoom", "label": "Board width", "hint": "Fit the screen or draw a wider, scrollable neck.", "def": "wide", "kind": "auto"})},
()=>{field({"cat": "board", "sel": "#selShape", "label": "Note markers", "hint": "Shape of the dots on the neck.", "def": "circle", "kind": "auto"})},
()=>{field({"cat": "board", "sel": "#rngMsize", "label": "Marker size", "hint": "How big the note dots are.", "def": "1", "kind": "pct"})},
()=>{field({"cat": "board", "sel": "#selFinish", "label": "Neck finish", "hint": "Wood or colour of the fingerboard.", "def": "rosewood", "kind": "auto"})},
()=>{field({"cat": "board", "sel": "#selInlay", "label": "Inlays", "hint": "Position markers on the neck.", "def": "dots", "kind": "auto"})},
()=>{field({"cat": "board", "sel": "#chkLefty", "label": "Left-handed", "hint": "Mirrors the neck.", "def": false, "kind": "auto"})},
()=>{field({"cat": "board", "sel": "#chkRoman", "label": "Roman fret numbers", "hint": "Shows I, II, III under the frets.", "def": false, "kind": "auto"})},
()=>{field({"cat": "board", "sel": "#chkGhost", "label": "Show other notes faintly", "hint": "Notes outside the scale stay visible.", "def": false, "kind": "auto"})},
()=>{field({"cat": "board", "sel": "#chkGhostNames", "label": "Name the faint notes", "hint": "Adds note names to those faint dots.", "def": false, "kind": "auto"})},
()=>{field({"cat": "board", "sel": "[data-xi=\"opt\"][data-k=\"ghostOp\"]", "label": "Faint note visibility", "hint": "Higher is easier to see.", "def": "13", "kind": "num"})},
()=>{field({"cat": "board", "sel": "[data-xi=\"opt\"][data-k=\"hideFN\"]", "label": "Hide fret numbers", "hint": "Practise without the numbers.", "def": false, "kind": "auto"})},
()=>{field({"cat": "board", "sel": "[data-xi=\"opt\"][data-k=\"hideSN\"]", "label": "Hide string names", "hint": "Practise without the open-string names.", "def": false, "kind": "auto"})},
()=>{field({"cat": "board", "sel": "[data-xi=\"opt\"][data-k=\"xh\"]", "label": "Crosshair on hover", "hint": "Lines mark the string and fret under the pointer.", "def": false, "kind": "auto"})},
()=>{field({"cat": "notes", "sel": "#selTuning", "label": "Tuning", "hint": "The notes of your open strings.", "def": "standard", "kind": "auto"})},
()=>{field({"cat": "notes", "sel": "#selLabel", "label": "Marker labels", "hint": "What is written inside each dot.", "def": "note", "kind": "auto"})},
()=>{field({"cat": "notes", "sel": "#selSpell", "label": "Sharps or flats", "hint": "Auto follows the key.", "def": "auto", "kind": "auto"})},
()=>{field({"cat": "notes", "sel": "#chkSolfege", "label": "Solfège (Do Re Mi)", "hint": "Shows syllables instead of letters.", "def": false, "kind": "auto"})},
()=>{field({"cat": "notes", "sel": "#chkGerman", "label": "German note names", "hint": "Uses H for B and B for B flat.", "def": false, "kind": "auto"})},
()=>{field({"cat": "notes", "sel": "#chkNash", "label": "Nashville numbers", "hint": "Chords shown as numbers in the key.", "def": false, "kind": "auto"})},
()=>{field({"cat": "notes", "sel": "[data-xi=\"opt\"][data-k=\"sym\"]", "label": "Chord symbols", "hint": "How chord names are written.", "def": "std", "kind": "auto"})},
()=>{field({"cat": "notes", "sel": "[data-xi=\"opt\"][data-k=\"ascii\"]", "label": "Plain # and b", "hint": "Uses keyboard characters for sharps and flats.", "def": false, "kind": "auto"})},
()=>{field({"cat": "notes", "sel": "#chkSortAZ", "label": "Scale list A to Z", "hint": "Otherwise scales are grouped by family.", "def": false, "kind": "auto"})},
()=>{field({"cat": "sound", "sel": "[data-xi=\"opt\"][data-k=\"mute\"]", "label": "Mute all sound", "hint": "Silences everything at once.", "def": false, "kind": "auto"})},
()=>{field({"cat": "sound", "sel": "#selTimbre", "label": "Instrument sound", "hint": "The voice used to play notes.", "def": "nylon", "kind": "auto"})},
()=>{btn(extra.sound,"▶ Test sound","test",()=>testNote())},
()=>{field({"cat": "sound", "sel": "#selSustain", "label": "Sustain", "hint": "How long notes ring.", "def": "1", "kind": "auto"})},
()=>{field({"cat": "sound", "sel": "#rngReverb", "label": "Reverb", "hint": "Room echo.", "def": "0.2", "kind": "pct"})},
()=>{field({"cat": "sound", "sel": "[data-xi=\"opt\"][data-k=\"tone\"]", "label": "Tone", "hint": "Left is dark, right is bright.", "def": "100", "kind": "num"})},
()=>{field({"cat": "sound", "sel": "[data-xi=\"opt\"][data-k=\"pan\"]", "label": "Stereo spread", "hint": "Places strings left to right.", "def": "0", "kind": "num"})},
()=>{field({"cat": "sound", "sel": "#numA4", "label": "Concert pitch (A4, Hz)", "hint": "Standard is 440.", "def": "440", "kind": "auto"})},
()=>{field({"cat": "play", "sel": "#selStrum", "label": "Strum", "hint": "Direction and pattern of chord strums.", "def": "down", "kind": "auto"})},
()=>{field({"cat": "play", "sel": "#rngStrum", "label": "Strum speed", "hint": "Gap between strings, in milliseconds.", "def": "38", "kind": "num"})},
()=>{field({"cat": "play", "sel": "#rngTempo", "label": "Scale note gap", "hint": "Milliseconds per note; lower is faster.", "def": "420", "kind": "num"})},
()=>{field({"cat": "play", "sel": "#chkSsync", "label": "Follow metronome tempo", "hint": "Scales play as eighth notes at the metronome speed.", "def": false, "kind": "auto"})},
()=>{field({"cat": "play", "sel": "[data-xi=\"opt\"][data-k=\"bassSt\"]", "label": "Bass style", "hint": "Bass line used in progressions.", "def": "root", "kind": "auto"})},
()=>{field({"cat": "play", "sel": "[data-xi=\"opt\"][data-k=\"csnd\"]", "label": "Click sound", "hint": "Voice of the metronome.", "def": "classic", "kind": "auto"})},
()=>{field({"cat": "play", "sel": "[data-xi=\"opt\"][data-k=\"cvol\"]", "label": "Click volume", "hint": "How loud the click is.", "def": "100", "kind": "num"})},
()=>{field({"cat": "play", "sel": "[data-xi=\"opt\"][data-k=\"flash\"]", "label": "Flash on each beat", "hint": "The screen edge flashes with the metronome.", "def": false, "kind": "auto"})},
()=>{field({"cat": "play", "sel": "[data-xi=\"opt\"][data-k=\"haptic\"]", "label": "Vibrate on each beat", "hint": "For phones that support it.", "def": false, "kind": "auto"})},
()=>{field({"cat": "access", "sel": "[data-xi=\"opt\"][data-k=\"rm\"]", "label": "Reduce motion", "hint": "Turns off animations.", "def": false, "kind": "auto"})},
()=>{field({"cat": "access", "sel": "[data-xi=\"opt\"][data-k=\"touch\"]", "label": "Large touch targets", "hint": "Bigger buttons for fingers.", "def": false, "kind": "auto"})},
()=>{field({"cat": "access", "sel": "[data-xi=\"opt\"][data-k=\"hif\"]", "label": "Strong focus outline", "hint": "Makes keyboard focus easy to spot.", "def": false, "kind": "auto"})},
()=>{field({"cat": "access", "sel": "[data-xi=\"opt\"][data-k=\"aria\"]", "label": "Screen-reader announcements", "hint": "Speaks changes through your screen reader.", "def": true, "kind": "auto"})},
()=>{field({"cat": "access", "sel": "[data-xi=\"opt\"][data-k=\"speak\"]", "label": "Speak note names", "hint": "Says each note you tap.", "def": false, "kind": "auto"})},
()=>{field({"cat": "access", "sel": "[data-xi=\"opt\"][data-k=\"wake\"]", "label": "Keep screen awake", "hint": "Stops the display sleeping while you play.", "def": false, "kind": "auto"})},
()=>{field({"cat": "access", "sel": "[data-xi=\"opt\"][data-k=\"acc\"]", "label": "One section at a time", "hint": "Opening a section closes the others.", "def": false, "kind": "auto"})},
()=>{field({"cat": "access", "sel": "#chkMidi", "label": "MIDI keyboard input", "hint": "Play notes from a connected keyboard, if your browser allows.", "def": false, "kind": "auto"})},
()=>{field({"cat": "access", "sel": ".fl-opt input", "label": "Optional content", "hint": "Buckethead and Carcassi analysis, demos and drum patterns.", "def": false, "kind": "auto"})},
()=>{card.addEventListener("toggle",later);document.addEventListener("change",ev=>{if(!panel.contains(ev.target))later()})},
()=>{repeat.push(()=>rows.forEach(r=>r.row.classList.toggle("mrg-diff",differs(r))))},
()=>{rows.forEach(r=>{const b=el("button","mrg-def","Default");b.type="button";b.setAttribute("aria-label","Reset "+r.s.label+" to default");b.onclick=()=>{remember([r]);apply(r,r.s.def);say(r.s.label+" is back to default")};r.row.append(b)})},
()=>{repeat.push(()=>{const n=rows.filter(differs).length;txt(q("cat-changed"),n?"Changed ("+n+")":"Changed")})},
()=>{repeat.push(()=>{const n=rows.filter(differs).length;set(card,"data-changed",n?String(n):"0");txt(badge,n?n+" changed":"")});card.querySelector(":scope>summary").append(badge)},
()=>{btn(tools,"Reset this category","resetcat",()=>{const l=rows.filter(r=>differs(r)&&(o.cat==="all"||o.cat==="changed"||r.s.cat===o.cat));if(!l.length)return say("Nothing to reset here");if(!confirm("Reset "+l.length+" setting(s) to default?"))return;remember(l);l.forEach(r=>apply(r,r.s.def));say(l.length+" reset. Undo is available.")})},
()=>{btn(tools,"Undo","undo",()=>{const u=undo.pop();if(!u)return say("Nothing to undo");u.forEach(([r,v])=>apply(r,v));say("Undone")})},
()=>{btn(tools,"Copy my changes","copy",()=>{const t=rows.filter(differs).map(r=>r.s.label+": "+shown(r)).join("\n")||"All settings are at their defaults.";const fail=()=>say(t);navigator.clipboard?navigator.clipboard.writeText(t).then(()=>say("Copied"),fail):fail()})},
()=>{btn(tools,"Save to file","export",()=>{const d={app:"ManicRulesGuitar settings",values:{}};rows.forEach(r=>{const v=get(r);if(v!==null)d.values[r.s.sel]=v});const a=el("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,1)],{type:"application/json"}));a.download="guitar-settings.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);say("Settings file saved")})},
()=>{const file=el("input","mrg-gone");file.type="file";file.accept=".json,application/json";file.onchange=ev=>{ev.stopPropagation();const x=file.files[0];if(!x)return;x.text().then(t=>{const d=JSON.parse(t);const l=rows.filter(r=>d.values&&Object.prototype.hasOwnProperty.call(d.values,r.s.sel));if(!l.length)throw 0;remember(l);l.forEach(r=>apply(r,d.values[r.s.sel]));say(l.length+" settings loaded. Undo is available.")}).catch(()=>say("That file does not contain settings"));file.value=""};tools.append(file);btn(tools,"Load from file","import",()=>file.click())},
()=>{pf=el("div","mrg-prof");pname=el("input");pname.placeholder="Profile name";pname.setAttribute("aria-label","Profile name");pf.append(el("h4","","Profiles"),el("p","mrg-hint","Keep different set-ups, for example practice and stage."),pname);btn(pf,"Save profile","psave",()=>{const n=real("#x_pname"),b=real('[data-x="profSave"],#profSave');if(!pname.value.trim())return say("Type a profile name first");if(n&&b){n.value=pname.value.trim();n.dispatchEvent(new Event("input",{bubbles:true}));b.click();say("Profile saved");later()}});tools.after(pf)},
()=>{psel=el("select");psel.setAttribute("aria-label","Saved profiles");psel.onchange=ev=>ev.stopPropagation();pf.append(psel);const act=(a,word)=>{const s=real("#x_psel"),b=real('[data-x="'+a+'"],#'+a);if(!s||!b||!psel.value)return say("No saved profile selected");if(a==="profDel"&&!confirm("Delete profile "+psel.value+"?"))return;s.value=psel.value;b.click();say("Profile "+word);later()};btn(pf,"Load","pload",()=>act("profLoad","loaded"));btn(pf,"Delete","pdel",()=>act("profDel","deleted"));repeat.push(()=>{const s=real("#x_psel");if(s&&psel.dataset.k!==s.innerHTML){psel.dataset.k=s.innerHTML;psel.innerHTML=s.innerHTML}})},
()=>{btn(tools,"Show the classic controls","classic",()=>{o.classic=!o.classic;save();later()});repeat.push(()=>{card.classList.toggle("mrg-classic",!!o.classic);txt(q("classic"),o.classic?"Hide the classic controls":"Show the classic controls")})},
()=>{card.addEventListener("keydown",ev=>{if(ev.key==="/"&&!ev.target.matches("input,textarea,select")){ev.preventDefault();search.focus()}else if(ev.key==="Escape"&&ev.target===search){search.value="";filter()}})},
()=>{panel.append(el("p","mrg-hint","Changes apply at once and are saved on this device."))}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('settings step',i+1,e)}});
  run();setInterval(()=>{if(card.open&&!panel.contains(document.activeElement))run()},900);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
