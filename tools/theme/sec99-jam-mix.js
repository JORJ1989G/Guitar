/* Jam Band mixer (every instrument, on/off and level, used by audio and video output) and the live video while the jam plays. */
(function(){
 var CARDS=['jamband','jamstrip','jamdaw','jamband5'];
 var INST=[['chord','Guitar 1 (strummed)'],['g2','Guitar 2'],['g3','Guitar 3'],['kb','Keyboard 1'],['kb2','Keyboard 2'],['kb3','Keyboard 3'],['bass','Bass 1'],['bass2','Bass 2'],['drum','Drums'],['mel','Melody 1'],['mel2','Melody 2'],['mel3','Melody 3'],['solo','Solo (see its “Plays” setting)']];
 var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
 var J=()=>window.__mrgJam&&window.__mrgJam.S();
 var ctl=k=>document.querySelector('#jbBody [data-xi="jb"][data-k="'+k+'"]');
 function write(k,v){
  const c=ctl(k);
  if(c){if(c.type==='checkbox')c.checked=v;else c.value=v;c.dispatchEvent(new Event('input',{bubbles:true}));c.dispatchEvent(new Event('change',{bubbles:true}))}
  const s=J();if(s&&s[k]!==v)s[k]=v
 }
 var isOn=(s,id)=>id==='drum'?!!s.drumOn&&s.drum!=='off':!!s[id+'On'];
 function turn(id,on){if(id==='drum'&&on&&J().drum==='off')write('drum','rock');write(id+'On',on)}
 function sync(){
  const s=J();if(!s)return;
  document.querySelectorAll('.mrg-mix').forEach(m=>{
   let n=0;
   INST.forEach(([id])=>{const r=m.querySelector('[data-inst="'+id+'"]');if(!r)return;const on=isOn(s,id),c=r.querySelector('input[type=checkbox]'),v=r.querySelector('input[type=range]'),vol=s[id+'Vol']==null?100:s[id+'Vol'];n+=on;
    if(c.checked!==on)c.checked=on;if(document.activeElement!==v&&+v.value!==+vol)v.value=vol;const o=r.querySelector('output');if(o.textContent!==String(v.value))o.textContent=v.value;r.classList.toggle('mrg-muted',!on)});
   const sm=m.querySelector('summary'),t='🎚 Instruments and levels – '+n+' of '+INST.length+' playing';if(sm.textContent!==t)sm.textContent=t
  })
 }
 function mixer(){
  const m=el('details','mrg-mix');m.append(el('summary','','🎚 Instruments and levels'));
  m.append(el('p','mut','Tick the instruments you want and set their levels. This is what you hear, and what goes into the video and MP3.'));
  const all=el('div','mrg-mixbtn');
  [['All on',()=>INST.forEach(([id])=>turn(id,true))],['All off',()=>INST.forEach(([id])=>turn(id,false))],['Drums and bass only',()=>INST.forEach(([id])=>turn(id,id==='drum'||id==='bass'))],['Level all at 70',()=>INST.forEach(([id])=>write(id+'Vol',70))]].forEach(([t,fn])=>{const b=el('button','btn sm',t);b.type='button';b.onclick=()=>{fn();setTimeout(sync,80)};all.append(b)});
  m.append(all);
  const grid=el('div','mrg-mixgrid');
  INST.forEach(([id,name])=>{const r=el('div','mrg-mixrow');r.dataset.inst=id;
   const l=el('label'),c=el('input');c.type='checkbox';c.onchange=ev=>{ev.stopPropagation();turn(id,c.checked);setTimeout(sync,80)};l.append(c,el('span','',name));
   const v=el('input');v.type='range';v.min=0;v.max=100;v.setAttribute('aria-label',name+' level');const o=el('output');
   v.oninput=ev=>{ev.stopPropagation();o.textContent=v.value};v.onchange=ev=>{ev.stopPropagation();write(id+'Vol',+v.value);setTimeout(sync,80)};
   r.append(l,v,o);grid.append(r)});
  m.append(grid);m.addEventListener('toggle',sync);return m
 }
 function place(){
  CARDS.forEach(id=>{const d=document.getElementById(id);if(!d||d.querySelector(':scope>.mrg-mix'))return;const at=d.querySelector(':scope>.mrg-jamx')||d.querySelector(':scope>summary');at.after(mixer())});
  const x=document.querySelector('#mbox .mrg-xport');if(x&&!x.querySelector('.mrg-mix')){x.querySelector('.mrg-xrow').before(mixer())}
  sync()
 }
 /* ---------- live video under the Jam Band while it plays ---------- */
 var box,cv,g,plan,tl,opt,sig='',raf=0,last=0,off=false;
 try{off=localStorage.getItem('mrg.livevideo')==='off'}catch(e){}
 function makeBox(){
  const d=document.getElementById('jamband');if(!d||d.querySelector(':scope>.mrg-live'))return;
  box=el('div','mrg-live');const bar=el('div','mrg-livebar');bar.append(el('b','','Jam Band video'));
  const hide=el('button','btn sm',off?'Show video':'Hide video');hide.type='button';hide.onclick=()=>{off=!off;hide.textContent=off?'Show video':'Hide video';box.classList.toggle('mrg-novideo',off);try{localStorage.setItem('mrg.livevideo',off?'off':'on')}catch(e){}};
  const full=el('button','btn sm','Full screen');full.type='button';full.onclick=()=>cv.requestFullscreen&&cv.requestFullscreen();
  bar.append(hide,full);cv=el('canvas');cv.setAttribute('role','img');cv.setAttribute('aria-label','Video of the jam that is playing: current chord, beat and chord strip');g=cv.getContext('2d');
  box.classList.toggle('mrg-novideo',off);box.append(bar,cv);d.append(box)
 }
 function prepare(){
  const x=window.__fretlab,s=J(),now=JSON.stringify(s)+JSON.stringify([x.X17S.vtheme,x.X17S.vres,x.X17S.vtitle,x.X17S.vbig,x.X17S.vdiag,x.X17S.vprog]);
  if(now===sig)return;sig=now;
  if(!x.X17S.fmt)x.x17Load();
  opt=Object.assign({},x.X17S,{src:'current',fmt:'mp4',mode:'reps',reps:1,count:'auto',lead:0,tail:0,fade:0});
  plan=x.x17Plan(opt);tl=x.x17Tl(opt,plan);
  const [W,H]=x.x17Size(opt),k=640/Math.max(W,H);cv.width=Math.round(W*k);cv.height=Math.round(H*k)
 }
 function frame(ts){
  const a=window.__mrgJam,j=a.JB;if(!j.on){stop();return}
  raf=requestAnimationFrame(frame);
  if(off||ts-last<40||!plan||!j.C)return;last=ts;
  const bd=60/j.C.J.bpm,total=j.C.total;let pos=j.beat-(j.next-a.now()+a.lat())/bd;
  if(pos>=0)pos%=total;
  const t=Math.max(0,plan.t0+(plan.count+pos)*bd);
  try{window.__fretlab.x17Draw(g,cv.width,cv.height,t,tl,opt);box.dataset.pos=pos.toFixed(2)}catch(e){console.warn('jam video',e)}
 }
 function stop(){cancelAnimationFrame(raf);raf=0;if(box)box.classList.remove('mrg-on')}
 function watch(){
  const a=window.__mrgJam;if(!a||!window.__fretlab||!window.__fretlab.x17Plan)return;
  makeBox();if(!box)return;
  if(a.JB.on){
   if(!raf){sig='';document.getElementById('jamband').open=true}
   try{prepare()}catch(e){console.warn('jam video',e)}
   box.classList.add('mrg-on');if(!raf)raf=requestAnimationFrame(frame)
  }else if(raf)stop()
 }
 function start(){
  if(!document.getElementById('jamband')||!window.__mrgJam)return setTimeout(start,700);
  place();setTimeout(place,2000);setTimeout(place,6000);
  setInterval(()=>{watch();if(document.querySelector('.mrg-mix[open]'))sync()},300);
  new MutationObserver(()=>{const x=document.querySelector('#mbox .mrg-xport');if(x&&!x.querySelector('.mrg-mix'))place()}).observe(document.getElementById('mbox')||document.body,{childList:true,subtree:true});
  document.addEventListener('change',()=>setTimeout(sync,120))
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
