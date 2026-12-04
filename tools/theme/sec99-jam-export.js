/* Jam Band export: video (MP4), animated GIF and MP3 of the jam, using the Jam Band's own settings. */
(function(){
 var CARDS=['jamband','jamstrip','jamdaw','jamband5'],busy=false,cancel=false;
 var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
 var F=()=>window.__fretlab||{};
 var wait=ms=>new Promise(r=>setTimeout(r,ms));
 var opts={w:480,fps:5,max:30};
 try{Object.assign(opts,JSON.parse(localStorage.getItem('mrg.gif'))||{})}catch(e){}
 function download(name,blob){const a=el('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
 function say(m){const s=document.querySelector('#mbox .mrg-xmsg');if(s)s.textContent=m}
 window.__mrgXport={open:k=>open(k)};
 function open(kind){
  const x=F();if(!x.x17Open){return}
  x.x17Load();const S=x.X17S;S.src='current';if(kind==='mp3')S.fmt='mp3';else S.fmt='mp4';x.x17Save();x.x17Open();
  setTimeout(()=>{document.querySelector('#mbox [data-x17a="fmt"][data-v="'+(kind==='mp3'?'mp3':'mp4')+'"]')?.click();setTimeout(()=>{inject();const b=document.querySelector('#mbox [data-mrgx="'+kind+'"]');if(b){b.scrollIntoView({block:'nearest'});b.focus()}},200)},150)
 }
 /* the same picture as the video, drawn frame by frame; GIF files cannot carry sound */
 async function gif(){
  const x=F();x.x17Load();const o=Object.assign({},x.X17S,{fmt:'mp4'});
  const plan=x.x17Plan(o),tl=x.x17Tl(o,plan),[VW,VH]=x.x17Size(o);
  const k=opts.w/Math.max(VW,VH),W=Math.max(2,Math.round(VW*k)),H=Math.max(2,Math.round(VH*k));
  const secs=Math.min(opts.max||tl.dur,tl.dur),n=Math.max(1,Math.ceil(secs*opts.fps));
  const cv=el('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d',{willReadFrequently:true});
  const samples=[],shot=i=>{x.x17Draw(g,W,H,i/opts.fps,tl,o);return g.getImageData(0,0,W,H).data};
  for(let i=0;i<n;i+=Math.max(1,Math.floor(n/12))){const d=shot(i);for(let p=0;p<d.length;p+=4*41)samples.push(d[p]<<16|d[p+1]<<8|d[p+2])}
  const pal=x.gifPalette(samples),cache=new Map();
  const near=rgb=>{let c=cache.get(rgb);if(c!==undefined)return c;const r=rgb>>16,gr=rgb>>8&255,b=rgb&255;let best=0,bd=1e9;for(let i=0;i<256;i++){const p=pal[i],d=(p[0]-r)**2+(p[1]-gr)**2+(p[2]-b)**2;if(d<bd){bd=d;best=i}}cache.set(rgb,best);return best};
  const frames=[];
  for(let i=0;i<n;i++){if(cancel)throw new Error('Cancelled');const d=shot(i),a=new Uint8Array(W*H);for(let p=0,j=0;p<d.length;p+=4,j++)a[j]=near(((d[p]&0xF8)<<16)|((d[p+1]&0xF8)<<8)|(d[p+2]&0xF8));frames.push(a);if(i%4===0){say('Drawing GIF… '+Math.round(i/n*100)+'%');await wait(0)}}
  say('Writing the GIF file…');await wait(30);
  const blob=new Blob([x.gifEncode(frames,W,H,pal,Math.round(100/opts.fps))],{type:'image/gif'}),name=x.x17Name(o,plan)+'.gif';
  download(name,blob);window.__mrgGif={name,blob,W,H,frames:n,secs};
  return 'Saved '+name+' – '+W+'×'+H+', '+Math.round(secs)+' s, '+(blob.size/1048576).toFixed(1)+' MB, no sound'+(secs<tl.dur?' (first part only)':'')
 }
 /* MP4 and MP3 go through the app's own exporter, so every option in this window applies */
 async function standard(fmt){
  const tab=document.querySelector('#mbox [data-x17a="fmt"][data-v="'+fmt+'"]');if(!tab)throw new Error('Open the export window first');
  tab.click();await wait(250);window.__x17Last=null;document.getElementById('x17go').click();
  while(!window.__x17Last){if(!document.getElementById('x17go'))throw new Error('Cancelled');await wait(200)}
  if(window.__x17Last.err)throw new Error(window.__x17Last.err);
  return 'Saved '+window.__x17Last.name
 }
 async function run(kind){
  if(busy||(F().X17R||{}).busy)return;busy=true;cancel=false;state();
  const done=[];
  for(const k of kind==='all'?['mp4','gif','mp3']:[kind]){
   if(cancel)break;
   try{done.push(k==='gif'?await gif():await standard(k))}catch(e){done.push(k.toUpperCase()+' not saved: '+(e&&e.message||e))}
   say(done.join(' · '))
  }
  busy=false;state();say(done.join(' · '))
 }
 function state(){const b=document.querySelector('#mbox .mrg-xport');if(!b)return;b.querySelectorAll('[data-mrgx],select').forEach(e=>e.disabled=busy);b.querySelector('[data-mrgstop]').style.display=busy?'':'none'}
 function pick(label,key,list){const w=el('label','x17f',label+' '),s=el('select');list.forEach(o=>s.add(new Option(o[1],o[0])));s.value=opts[key];s.onchange=ev=>{ev.stopPropagation();opts[key]=+s.value;try{localStorage.setItem('mrg.gif',JSON.stringify(opts))}catch(e){}};w.append(s);return w}
 var kept=null;
 function build(){
  const f=el('fieldset','mrg-xport');f.append(el('legend','','Video, GIF and MP3'));
  f.append(el('p','mut','All three use the Jam Band settings, length and video options in this window. The video and MP3 have sound; a GIF is picture only.'));
  const row=el('div','mrg-xrow');
  [['mp4','🎬 Export video (MP4)'],['gif','🖼 Export GIF'],['mp3','🎵 Export MP3'],['all','Export all three']].forEach(([k,t])=>{const b=el('button','btn',t);b.type='button';b.dataset.mrgx=k;b.onclick=()=>run(k);row.append(b)});
  const stop=el('button','btn','Cancel');stop.type='button';stop.dataset.mrgstop='1';stop.onclick=()=>{cancel=true;document.getElementById('x17cancel')?.click()};row.append(stop);
  const set=el('div','x17g');set.append(pick('GIF size','w',[[320,'Small (320)'],[480,'Medium (480)'],[720,'Large (720)']]),pick('GIF smoothness','fps',[[5,'5 frames a second'],[10,'10 frames a second']]),pick('GIF length','max',[[10,'First 10 seconds'],[30,'First 30 seconds'],[60,'First 60 seconds'],[0,'Whole jam (large file)']]));
  const m=el('p','mrg-xmsg');m.setAttribute('role','status');
  f.append(row,set,m);return f
 }
 /* the app redraws its window when the file type changes, so the same box is put back */
 function inject(){
  const body=document.querySelector('#mbox .x17body');if(!body||body.querySelector('.mrg-xport'))return;
  kept=kept||build();body.prepend(kept);state()
 }
 function cards(){
  CARDS.forEach(id=>{const d=document.getElementById(id);if(!d||d.querySelector(':scope>.mrg-jamx'))return;
   const bar=el('div','mrg-jamx');bar.setAttribute('role','group');bar.setAttribute('aria-label','Export this jam');bar.append(el('span','','Export this jam:'));
   [['mp4','🎬 Video'],['gif','🖼 GIF'],['mp3','🎵 MP3']].forEach(([k,t])=>{const b=el('button','btn sm',t);b.type='button';b.dataset.mrgopen=k;b.onclick=()=>{if(!busy){kept=null;open(k)}};bar.append(b)});
   d.querySelector(':scope>summary').after(bar)})
 }
 function start(){
  if(!document.getElementById('jamband')||!F().x17Open)return setTimeout(start,700);
  cards();setTimeout(cards,2000);setTimeout(cards,6000);
  new MutationObserver(()=>inject()).observe(document.getElementById('mbox')||document.body,{childList:true,subtree:true})
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
