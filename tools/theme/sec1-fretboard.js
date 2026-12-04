/* Section 1: Fretboard behaviour. Safe to run repeatedly: attributes are only written when they change. */
(function(){
 var done={};
 function start(){
  var sec=document.getElementById('sec_boardCard');if(!sec)return setTimeout(start,300);
  var q=s=>sec.querySelector(s),all=s=>[...sec.querySelectorAll(s)];
  var attr=(el,k,v)=>{if(el&&el.getAttribute(k)!==v)el.setAttribute(k,v)};
  var once=(k,f)=>{if(!done[k]){done[k]=1;f()}};
  var steps=[
  // 72. Instrument button explains itself on hover
  ()=>{attr(q('#x20v_inst')?.closest('button'),'title','Choose the instrument shown on the neck')},
  // 73. Root button explains itself on hover
  ()=>{attr(q('#x20v_root')?.closest('button'),'title','Choose the key note')},
  // 74. Scale button explains itself on hover
  ()=>{attr(q('#x20v_scale')?.closest('button'),'title','Choose the scale to show')},
  // 75. Play button explains itself on hover
  ()=>{attr(q('#x20v_play')?.closest('button'),'title','Playback: listen to the notes shown')},
  // 76. Strings button explains itself on hover
  ()=>{attr(q('#x20v_strings')?.closest('button'),'title','Set how many strings the neck has')},
  // 77. Show button explains itself on hover
  ()=>{attr(q('#x20v_show')?.closest('button'),'title','Choose what appears on each note')},
  // 78. Diagram button explains itself on hover
  ()=>{attr(q('#x20v_diag')?.closest('button'),'title','Change how the diagram is drawn')},
  // 79. Position button explains itself on hover
  ()=>{attr(q('#x20v_pos')?.closest('button'),'title','Show one hand position or the whole neck')},
  // 80. Fret window button explains itself on hover
  ()=>{attr(q('#x20v_fwin')?.closest('button'),'title','Limit the neck to a range of frets')},
  // 81. Practice pattern button explains itself on hover
  ()=>{attr(q('#x20v_prac')?.closest('button'),'title','Pick a pattern to practise')},
  // 82. Tune button explains itself on hover
  ()=>{attr(q('#x20v_tune')?.closest('button'),'title','Change the tuning of the strings')},
  // 83. Export button explains itself on hover
  ()=>{attr(q('#x20v_exp')?.closest('button'),'title','Save the diagram as a picture, document or music file')},
  // 84. Toolbar is announced as a toolbar
  ()=>{attr(q('#x20bar'),'role','toolbar')},
  // 85. Toolbar has a spoken name
  ()=>{attr(q('#x20bar'),'aria-label','Fretboard settings')},
  // 86. Menu buttons announce that they open something
  ()=>{all('#x20bar .x20b:not(.x20m):not(.ms102b):not(#x14fit)').forEach(b=>attr(b,'aria-haspopup','true'))},
  // 87. Menu buttons announce open or closed
  ()=>{all('#x20bar .x20b[aria-haspopup]').forEach(b=>attr(b,'aria-expanded',String(b.classList.contains('on'))))},
  // 88. Close button has a spoken name
  ()=>{all('.x14close').forEach(b=>attr(b,'aria-label','Close this panel'))},
  // 89. Close button explains the Escape shortcut
  ()=>{all('.x14close').forEach(b=>attr(b,'title','Close (Esc)'))},
  // 90. Legend is announced as a group
  ()=>{attr(q('#legend'),'role','group')},
  // 91. Legend chips announce shown or hidden
  ()=>{all('#legend .lg').forEach(b=>attr(b,'aria-pressed',String(!/\boff\b/.test(b.className))))},
  // 92. Note details are read out when they change
  ()=>{attr(q('.x7bar'),'aria-live','polite')},
  // 93. The neck points to its instructions
  ()=>{const h=q('.x7bar');if(h){if(!h.id)h.id='x_bar_help';attr(q('#fb'),'aria-describedby',h.id)}},
  // 94. The section is a named landmark
  ()=>{attr(sec,'role','region');attr(sec,'aria-label','Fretboard')},
  // 95. Arrow keys move between toolbar buttons
  ()=>{once('arrows',()=>sec.addEventListener('keydown',e=>{const bar=e.target.closest&&e.target.closest('#x20bar');if(!bar||!/^Arrow(Left|Right)$/.test(e.key))return;const l=[...bar.querySelectorAll('button')].filter(b=>b.offsetHeight),i=l.indexOf(e.target);if(i<0)return;e.preventDefault();l[(i+(e.key==='ArrowRight'?1:l.length-1))%l.length].focus()}))},
  // 96. Home and End jump to the first and last button
  ()=>{once('homeend',()=>sec.addEventListener('keydown',e=>{const bar=e.target.closest&&e.target.closest('#x20bar');if(!bar||!/^(Home|End)$/.test(e.key))return;const l=[...bar.querySelectorAll('button')].filter(b=>b.offsetHeight);e.preventDefault();l[e.key==='Home'?0:l.length-1].focus()}))},
  // 97. Escape closes the open panel
  ()=>{once('esc',()=>sec.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const x=q('#x20pops .open .x14close');if(x){e.stopPropagation();x.click();const b=q('#x20bar [aria-haspopup]');b&&b.focus()}}))},
  // 98. Sliders speak their current value
  ()=>{all('.x13c input[type=range]').forEach(r=>{const o=r.closest('.x13c').querySelector('output');if(o)attr(r,'aria-valuetext',o.textContent)})},
  // 99. Full values appear on hover when shortened
  ()=>{all('#x20bar .x20v').forEach(v=>attr(v,'title',v.textContent.replace(/[:▾]/g,' ').trim()))},
  // 100. The open menu button scrolls into view on narrow screens
  ()=>{const b=q('#x20bar .x20b.on'),bar=q('#x20bar');if(b&&bar&&bar.scrollWidth>bar.clientWidth&&bar.dataset.last!==b.textContent){bar.dataset.last=b.textContent;bar.scrollLeft=b.offsetLeft-bar.offsetLeft-20}},
  ];
  var pending=false;
  function run(){pending=false;steps.forEach((f,i)=>{try{f()}catch(e){console.warn('fretboard step',i,e)}})}
  new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(run)}}).observe(sec,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
  run();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
