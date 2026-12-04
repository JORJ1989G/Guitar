/* DAW tools for the Studio and the Jam DAW: add patterns next to each other, save as a song pattern, export every type, mini video, and what is selected and playing. */
(function(){
 var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
 var A=()=>window.__mrgJam,F=()=>window.__fretlab,clone=x=>JSON.parse(JSON.stringify(x));
 var KEYS=['drum','drumOn','strum','bassStyle','bassOn','chordOn','g1Mode','g1Arp','g2On','g2Strum','kbOn','kbStyle','kb2On','kb2Style','melOn','melPreset','soloOn','soloStyle'];
 /* style lists in the Studio's Patterns tab: setting, switch that must be on */
 var PATS=[['strum','chordOn'],['g1Mode','chordOn'],['g1Arp','chordOn'],['g2Strum','g2On'],['bassStyle','bassOn'],['kbStyle','kbOn'],['kb2Style','kb2On'],['melPreset','melOn'],['soloStyle','soloOn'],['drum','drumOn']];
 var chosen=null;
 try{chosen=JSON.parse(localStorage.getItem('mrg.dawsel'))}catch(e){}
 var sigOf=j=>JSON.stringify(j.chords.map(c=>[c.off,c.key,c.len||0]));
 function choose(type,name){setTimeout(()=>{chosen={type,name,sig:sigOf(A().S())};try{localStorage.setItem('mrg.dawsel',JSON.stringify(chosen))}catch(e){};tick()},200)}
 function toast(m){document.querySelectorAll('.mrg-dmsg').forEach(e=>e.textContent=m)}
 var refresh=()=>{try{window.__l46&&window.__l46.S.open&&window.__l46.render()}catch(e){}};
 function starts(j){const a=[];j.chords.forEach((c,i)=>{if(c.sec||i===0)a.push(i)});return a}
 function change(fn){
  const j=A().S(),L=window.__l46;
  if(L&&L.S.open)L.push();
  fn(j);j.src='mine';A().render();refresh()
 }
 /* put the chords of another jam after what is already there, as its own section with its own style */
 function append(src,name){
  const j=A().S();
  if(!src||!src.chords||!src.chords.length){toast('Nothing to add');return}
  if(j.chords.length+src.chords.length>300){toast('Not added: a song holds up to 300 chords');return}
  const base={};KEYS.forEach(k=>{if(src[k]!==undefined&&typeof src[k]!=='object')base[k]=src[k]});
  const add=src.chords.map((c,i)=>{const o={off:c.off,key:c.key,len:c.len||src.cb||j.cb,set:Object.assign({},base,c.set||{})};if(c.sec||i===0)o.sec=String(c.sec||name).slice(0,24);if(c.cres)o.cres=1;return o});
  add[0].sec=String(name).slice(0,24);
  change(J=>{if(J.chords[0]&&!J.chords[0].sec)J.chords[0].sec=(chosen&&chosen.name||'Part 1').slice(0,24);J.chords=J.chords.concat(add)});
  chosen={type:'song',name:'Combined song',sig:sigOf(A().S())};
  toast('Added “'+name+'” after the last section ('+add.length+' chords, in your current key and tempo)')
 }
 function demoJam(i){
  const a=A(),before=clone(a.S()),title=a.title();let got=null;
  try{a.loadDemo(i);got=clone(a.S())}finally{a.apply(before);a.setTitle(title);setTimeout(()=>a.setTitle(title),50)}
  return got&&sigOf(got)!=null?got:null
 }
 function addDemo(i){const d=A().demos()[i];if(!d)return;append(demoJam(i),d.n.split('·').pop().trim()||d.n)}
 function addStyle(key,on,value,label){
  const j=A().S(),L=window.__l46,sel=L&&L.S.open?L.S.sel:j.chords.length-1,s=starts(j);
  let a=0;s.forEach(x=>{if(x<=sel)a=x});const b=s[s.indexOf(a)+1]??j.chords.length;
  const src={chords:j.chords.slice(a,b).map(c=>{const o=clone(c);delete o.sec;o.set=Object.assign({},o.set,{[key]:value,[on]:true});return o}),cb:j.cb};
  KEYS.forEach(k=>{if(j[k]!==undefined)src[k]=j[k]});
  append(src,label)
 }
 function saveSong(name){
  const a=A(),list=a.saved().slice();
  name=(name||'').trim()||('Song pattern '+(list.length+1));
  list.push({n:name.slice(0,40),j:clone(a.S())});a.setSaved(list.slice(-30));a.render();refresh();
  chosen={type:'saved song',name:name.slice(0,40),sig:sigOf(a.S())};
  toast('Saved “'+name+'”. Find it under Songs and in the Jam Band’s saved jams.')
 }
 var EXPORTS=[['mp4','Video (MP4 or FLV)'],['gif','Animated GIF (no sound)'],['mp3','Audio (MP3 or WAV)'],['x:mid','MIDI'],['x:gp5','Guitar Pro'],['x:ptb','Power Tab'],['x:txt','ASCII tab'],['copy','Copy chord chart']];
 function doExport(k){
  if(!k)return;
  if(k.startsWith('x:'))A().exp(k.slice(2));else if(k==='copy')A().copy();else window.__mrgXport&&window.__mrgXport.open(k)
 }
 function select(label,list,fn){
  const s=el('select');s.setAttribute('aria-label',label);s.add(new Option(label,''));list.forEach(([v,t])=>s.add(new Option(t,v)));
  s.onchange=ev=>{ev.stopPropagation();const v=s.value;s.value='';if(v!=='')fn(v)};return s
 }
 /* ---------- the bar shared by the Studio and the Jam DAW ---------- */
 function bar(inStudio){
  const w=el('div','mrg-daw');
  const now=el('div','mrg-now');now.setAttribute('role','status');now.append(el('span','mrg-sel'),el('span','mrg-play'));
  const row=el('div','mrg-dawrow');
  if(!inStudio){
   const add=select('Add a demo next…',[],v=>addDemo(+v));
   add.addEventListener('pointerdown',()=>fill(add));add.addEventListener('focus',()=>fill(add));
   const mine=select('Add a saved song next…',[],v=>{const x=A().saved()[+v];if(x)append(x.j,x.n)});
   const f=()=>{while(mine.length>1)mine.remove(1);A().saved().forEach((x,i)=>mine.add(new Option(x.n,i)))};mine.addEventListener('pointerdown',f);mine.addEventListener('focus',f);
   row.append(add,mine)
  }else row.append(el('span','mrg-hint','＋ in the list on the left adds that item after the song.'));
  const name=el('input');name.type='text';name.maxLength=40;name.placeholder='Song pattern name';name.setAttribute('aria-label','Song pattern name');
  const save=el('button','btn sm','Save as song pattern');save.type='button';save.onclick=ev=>{ev.stopPropagation();saveSong(name.value);name.value=''};
  const vid=el('button','btn sm mrg-vbtn','Mini video');vid.type='button';vid.onclick=ev=>{ev.stopPropagation();hide=!hide;try{localStorage.setItem('mrg.minivideo',hide?'off':'on')}catch(e){};tick()};
  row.append(name,save,select('Export as…',EXPORTS,doExport),vid);
  const msg=el('div','mrg-dmsg');msg.setAttribute('role','status');
  const cv=el('canvas','mrg-mini');cv.setAttribute('role','img');cv.setAttribute('aria-label','Video of the progression: current chord, beat and chord strip');
  w.append(now,row,msg,cv);return w
 }
 function fill(s){
  if(s.dataset.full)return;s.dataset.full='1';let g=null,last='';
  A().demos().forEach((d,i)=>{if(typeof d.i==='string'&&/^pl:/.test(d.i))return;if(d.g!==last){last=d.g;g=el('optgroup');g.label=d.g||'Demos';s.append(g)}g.append(new Option(d.n,i))})
 }
 /* ---------- add buttons beside items in the Studio browser ---------- */
 function decorate(){
  const r=document.getElementById('l46');if(!r)return;const L=window.__l46;
  r.querySelectorAll('.l46bl button.it').forEach(b=>{
   const k=b.dataset.l46;
   if(!b.dataset.mrg){
    b.dataset.mrg='1';
    let fn=null;
    if(k==='demo')fn=()=>addDemo(+b.dataset.i);
    else if(k==='load')fn=()=>{const x=A().saved()[+b.dataset.i];if(x)append(x.j,x.n)};
    else if(k==='lload')fn=()=>{const x=A().parts()[+b.dataset.i];if(x)append(x.j,x.n)};
    else if(k==='pat'){const p=PATS[L.S.pat];if(p)fn=()=>addStyle(p[0],p[1],b.dataset.v,b.textContent)}
    if(fn){
     const plus=el('button','mrg-next','＋');plus.type='button';plus.title=k==='pat'?'Add a copy of the selected section next, played with this pattern':'Add next to the current song';plus.setAttribute('aria-label',plus.title+': '+b.textContent);
     plus.onclick=ev=>{ev.preventDefault();ev.stopPropagation();fn()};
     const row=el('div','mrg-itrow');b.before(row);row.append(b);const del=row.nextElementSibling;if(k==='load'&&del&&del.dataset.l46==='sdel')row.append(del);row.append(plus)
    }
   }
   const hit=!!chosen&&b.textContent===chosen.name&&({demo:'demo',load:'saved song',lload:'song list part'})[k]===chosen.type;
   b.classList.toggle('mrg-chosen',hit);b.classList.toggle('mrg-playing',hit&&A().JB.on);
   if(hit)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')
  })
 }
 /* ---------- selected / playing, and the mini video ---------- */
 var hide=false;try{hide=localStorage.getItem('mrg.minivideo')==='off'}catch(e){}
 var plan,tl,opt,sig='',raf=0,last=0;
 function position(){const a=A(),j=a.JB;if(!j.on||!j.C)return null;let p=j.beat-(j.next-a.now()+a.lat())/(60/j.C.J.bpm);return p<0?p:p%j.C.total}
 function describe(){
  const s=A().S(),j=A().JB,L=window.__l46;
  let sel='Selected: ';
  if(chosen)sel+=chosen.type+' “'+chosen.name+'”'+(chosen.sig!==sigOf(s)?' (edited)':'');else sel+='your own jam';
  const st=starts(s);
  if(L&&L.S.open&&s.chords[L.S.sel]){let a=0;st.forEach(x=>{if(x<=L.S.sel)a=x});sel+=' · chord '+(L.S.sel+1)+' of '+s.chords.length+(s.chords[a].sec?' in section “'+s.chords[a].sec+'”':'')}
  const p=position();let play='Stopped',sec=-1;
  if(j.on&&p!=null){
   if(p<0)play='Playing: count-in';
   else{let i=0;(j.C.st||[]).forEach((b,k)=>{if(b<=p)i=k});let a=0;st.forEach(x=>{if(x<=i)a=x});sec=a;
    play='Playing: '+(s.chords[a]&&s.chords[a].sec?'section “'+s.chords[a].sec+'” ('+(st.indexOf(a)+1)+' of '+st.length+')':chosen?'“'+chosen.name+'”':'your own jam')+' · chord '+(i+1)+' of '+s.chords.length}
  }
  return{sel,play,sec}
 }
 function draw(ts){
  raf=A().JB.on?requestAnimationFrame(draw):0;
  if(ts-last<50)return;last=ts;
  const cvs=[...document.querySelectorAll('.mrg-mini.mrg-on')];if(!cvs.length||!plan)return;
  const j=A().JB,p=position();if(p==null)return;
  const t=Math.max(0,plan.t0+(plan.count+p)*(60/j.C.J.bpm));
  cvs.forEach(cv=>{try{F().x17Draw(cv.getContext('2d'),cv.width,cv.height,t,tl,opt);cv.dataset.pos=p.toFixed(2)}catch(e){console.warn('mini video',e)}})
 }
 function prepare(){
  const x=F(),now=JSON.stringify(A().S());if(now===sig)return;sig=now;
  if(!x.X17S.fmt)x.x17Load();
  opt=Object.assign({},x.X17S,{src:'current',fmt:'mp4',mode:'reps',reps:1,count:'auto',lead:0,tail:0,fade:0});
  plan=x.x17Plan(opt);tl=x.x17Tl(opt,plan);
  const [W,H]=x.x17Size(opt),k=384/Math.max(W,H);
  document.querySelectorAll('.mrg-mini').forEach(c=>{c.width=Math.round(W*k);c.height=Math.round(H*k)})
 }
 function place(){
  const r=document.getElementById('l46');
  if(r&&!r.querySelector('.mrg-daw'))r.querySelector('.l46main').before(bar(true));
  const d=document.getElementById('jamdaw');
  if(d&&!d.querySelector(':scope>.mrg-daw')){const at=d.querySelector(':scope>.mrg-mix')||d.querySelector(':scope>summary');at.after(bar(false))}
 }
 function tick(){
  if(!A()||!F()||!F().x17Plan)return;
  place();decorate();
  const bars=[...document.querySelectorAll('.mrg-daw')].filter(b=>b.offsetParent!==null||b.closest('#l46'));
  if(!bars.length)return;
  const d=describe(),on=A().JB.on;
  bars.forEach(b=>{
   const put=(q,t)=>{const e=b.querySelector(q);if(e.textContent!==t)e.textContent=t};
   put('.mrg-sel',d.sel);put('.mrg-play',d.play);b.classList.toggle('mrg-live-now',on);
   put('.mrg-vbtn',hide?'Show mini video':'Hide mini video');
   b.querySelector('.mrg-mini').classList.toggle('mrg-on',on&&!hide)
  });
  document.querySelectorAll('#l46 .l46sec').forEach(c=>c.classList.toggle('mrg-playing',+c.dataset.i===d.sec));
  if(on&&!hide){try{prepare()}catch(e){console.warn('mini video',e)}if(!raf)raf=requestAnimationFrame(draw)}
 }
 window.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('#l46 [data-l46]');if(!b)return;
  const t=({demo:'demo',load:'saved song',lload:'song list part'})[b.dataset.l46];if(t)choose(t,b.textContent)
 },true);
 window.addEventListener('change',e=>{
  const s=e.target;if(!s.matches||!s.matches('select')||s.closest('.mrg-daw'))return;
  if(Object.values(s.dataset).includes('jbDemo')&&s.value!=='')choose('demo',s.options[s.selectedIndex].textContent)
 },true);
 function start(){if(!A()||!document.getElementById('jamdaw'))return setTimeout(start,700);setInterval(tick,250)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
