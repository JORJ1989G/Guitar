/* Section 15: Guitar tab. Each step is one numbered improvement; works from the app's own tab layout. */
(()=>{
 function start(){
  const F=window.__fretlab,card=document.getElementById('tabsec');if(!F||!F.TB22||!card){return setTimeout(start,300)}
  const $=id=>document.getElementById(id),el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={from:0,to:999,speed:100,reps:4,count:true,click:false,ramp:false,gap:false,silent:false,zoom:1,wrap:false,per:innerWidth<560?1:2,nostem:false,dark:false,wake:false,open:{}};
  try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.tab')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.tab',JSON.stringify(o))}catch(e){}};
  const panel=el('div','mrg-tab'),msg=el('p','mrg-msg'),G={},repeat=[],player={on:false,timers:[]};msg.setAttribute('role','status');
  let cur=-1,now,from,to,status,wrapBox,wrapLabel,follow=()=>{},sig='',lastSrc=null,m,t,lock=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const q=k=>panel.querySelector('[data-m="'+k+'"]'),say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',6000)};
  const lay=()=>F.TB22.lay,has=()=>!!($('tb22svg')&&$('tb22svg').querySelector('svg')&&lay()&&F.TB22.evs.length),L=()=>has()?lay().L:[];
  const need=()=>has()||(say('There is no tab to use yet'),false),appOn=()=>F.TB22.on;
  const bpm=()=>{const r=card.querySelector('[data-xi="tb22Bpm"]');return r?+r.value:90},eighth=()=>30000/bpm();
  const setBpm=v=>{const r=card.querySelector('[data-xi="tb22Bpm"]');if(!r)return;stop();r.value=Math.max(+r.min,Math.min(+r.max,v));r.dispatchEvent(new Event('input',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}));say('Tempo '+r.value+' BPM')};
  const bars=()=>L().length?Math.ceil(lay().total/8):0,frets=()=>L().flatMap(l=>l.notes.map(n=>n.f)),fretted=()=>frets().filter(f=>f>0);
  const pc=i=>['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'][i%12];
  const where=k=>{const l=L()[k];if(!l)return'';if(!l.notes.length)return'Rest';return l.notes.map(n=>'string '+(lay().tun.length-n.s)+', fret '+n.f).join(' + ').replace(/^s/,'S')};
  const names=k=>{const l=L()[k];return l?l.notes.map(n=>pc(lay().tun[n.s]+n.f)).join(' '):''};
  const mark=k=>{card.querySelectorAll('.x22ev').forEach(g=>g.classList.toggle('mrg-here',+g.dataset.i===k))};
  const sound=k=>{const l=L()[k];if(!l)return;F.getAC&&F.getAC();l.notes.forEach((n,i)=>setTimeout(()=>F.pluck(lay().tun[n.s]+n.f),i*18))};
  const go=k=>{if(!need())return;stop();if(appOn())F.tb22Stop();cur=Math.max(0,Math.min(L().length-1,k));mark(cur);follow(cur);sound(cur);later()};
  function stop(){if(!player.on)return;player.on=false;player.timers.forEach(clearTimeout);player.timers=[];mark(-1);if(status)status.textContent='Stopped';if(lock){lock.release().catch(()=>{});lock=null}later()}
  function click(strong){try{const a=F.getAC(),x=a.createOscillator(),g=a.createGain();x.frequency.value=strong?1600:1000;g.gain.setValueAtTime(.18,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.05);x.connect(g).connect(a.destination);x.start();x.stop(a.currentTime+.06)}catch(e){}}
  function practise(){if(!need())return;if(appOn())F.tb22Stop();player.on=true;F.getAC&&F.getAC();let rep=0;
   if(o.wake&&navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{if(player.on)lock=l;else l.release()}).catch(()=>{});
   const at=(ms,fn)=>player.timers.push(setTimeout(()=>{if(player.on)fn()},ms));
   const round=count=>{player.timers=[];const pct=Math.min(150,o.speed+(o.ramp?rep*5:0)),e=eighth()*100/pct,a=o.from*8,z=(o.to+1)*8;let t0=0;
    status.textContent='Repeat '+(rep+1)+(o.reps?' of '+o.reps:'')+' · '+Math.round(bpm()*pct/100)+' BPM';
    if(count){for(let i=0;i<4;i++)at(i*e*2,()=>{status.textContent='Count-in: '+(i+1);click(!i)});t0=e*8}
    if(o.click)for(let i=0;i<(z-a)/2;i++)at(t0+i*e*2,()=>click(i%4===0));
    L().forEach((l,k)=>{if(l.t>=a&&l.t<z)at(t0+(l.t-a)*e,()=>{cur=k;mark(k);follow(k);if(!o.silent)sound(k);later()})});
    const len=t0+(Math.min(z,lay().total)-a)*e+(o.gap?e*8:0);
    at(len,()=>{rep++;if(o.reps&&rep>=o.reps){stop();status.textContent='Done: '+rep+(rep===1?' time':' times')}else round(false)})};
   round(o.count);later()}
  function group(k,title,open){const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);panel.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  function btn(g,label,k,fn){const b=el('button','',label);b.type='button';b.dataset.m=k;b.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(b);return b}
  function sel(g,label,k,fn){const w=el('label','',label),s=el('select');s.dataset.m=k;s.onchange=ev=>{ev.stopPropagation();stop();fn(s.value);later()};w.append(s);G[g].append(w);return s}
  function pick(g,label,k,list){const s=sel(g,label,k,v=>{o[k]=+v});list.forEach(x=>s.add(new Option(x[1],x[0])));s.value=o[k]}
  function tick(g,label,k){const w=el('label'),c=el('input');c.type='checkbox';c.dataset.m=k;c.checked=!!o[k];c.onchange=ev=>{ev.stopPropagation();stop();o[k]=c.checked;later()};w.append(c,document.createTextNode(label));G[g].append(w)}
  const title=()=>{const s=F.TB22.lay&&$('tb22svg').querySelector('svg');return s?s.getAttribute('aria-label').replace('Guitar tablature: ',''):'Guitar tab'};
  const fullText=()=>(($('tb22msg')||{}).textContent||title())+'\nTempo: '+bpm()+' BPM\n\n'+F.tb22Ascii(lay())+'\n';
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(blob,ext){const a=el('a');a.href=URL.createObjectURL(blob);a.download=(title().replace(/[^\w]+/g,'-').replace(/^-|-$/g,'')||'guitar')+'-tab.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+a.download)}
  const svgText=()=>{const s=$('tb22svg').querySelector('svg').cloneNode(true);s.removeAttribute('style');s.querySelectorAll('.mrg-here').forEach(g=>g.classList.remove('mrg-here'));const r=document.createElementNS('http://www.w3.org/2000/svg','rect');r.setAttribute('width','100%');r.setAttribute('height','100%');r.setAttribute('fill','#fffdf8');s.prepend(r);return new XMLSerializer().serializeToString(s)};
  function png(){const img=new Image(),u=URL.createObjectURL(new Blob([svgText()],{type:'image/svg+xml'}));img.onload=()=>{const c=el('canvas');c.width=img.width*2;c.height=img.height*2;c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?download(b,'png'):say('Could not make the picture'))};img.onerror=()=>say('Could not make the picture');img.src=u}
  function printTab(){const w=window.open('','_blank');if(!w)return say('Allow pop-ups to print');const d=w.document;d.title=title();d.body.append(d.createElement('h2'),d.createElement('pre'));d.querySelector('h2').textContent=title();d.querySelector('pre').textContent=fullText();w.focus();w.print()}
  /* mark the rhythm drawing (everything below the lowest string) so it can be hidden */
  function stems(svg){if(svg.dataset.mrg)return;svg.dataset.mrg='1';const n=lay().tun.length,floor=50+(n-1)*24+8;svg.querySelectorAll('line,path,circle,ellipse,rect,polyline').forEach(x=>{try{const b=x.getBBox();if(b.y>floor)x.classList.add('mrg-stem')}catch(e){}})}
  function drawWrap(){const s=has()&&$('tb22svg').querySelector('svg'),on=!!(o.wrap&&s);if(s)stems(s);card.classList.toggle('mrg-wrapped',on);
   const k=on?[s.innerHTML.length,o.per,title(),o.nostem].join('|'):'';if(k===sig&&s===lastSrc)return;sig=k;lastSrc=s;wrapBox.replaceChildren();if(!on)return;
   const U=l=>Math.max(0,l.x-22),first=b=>L().find(l=>l.t>=b*8),W=+s.getAttribute('width'),H=+s.getAttribute('height');
   for(let a=0;a<bars();a+=o.per){const z=Math.min(bars(),a+o.per),x0=a?U(first(a)):0,nx=first(z),x1=z<bars()&&nx?U(nx):W,c=s.cloneNode(true);
    c.removeAttribute('style');c.setAttribute('viewBox',x0+' 24 '+(x1-x0)+' '+(H-34));c.removeAttribute('width');c.removeAttribute('height');c.setAttribute('class','mrg-line');c.setAttribute('preserveAspectRatio','xMinYMid meet');wrapBox.append(wrapLabel(a,z-1),c)}}
  let src=null;
  function run(){const s=$('tb22svg')&&$('tb22svg').querySelector('svg');if(s!==src){src=s;cur=-1;stop()}repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('tab',i,e)}})}
  function later(){clearTimeout(t);t=setTimeout(run,40)}
  const steps=[
()=>{group("glance","At a glance",true)},
()=>{{const n=info("glance");repeat.push(()=>txt(n,L().length?L().filter(l=>l.notes.length).length+" notes or chords":"No tab to describe yet"))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,bars()?bars()+(bars()===1?" bar":" bars")+" of 4/4":""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,L().length?"About "+Math.round(lay().total*eighth()/1000)+" seconds at "+bpm()+" BPM":""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,frets().length?"Frets "+Math.min(...frets())+" to "+Math.max(...frets()):""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,L().length?"Strings used: "+[...new Set(L().flatMap(l=>l.notes.map(n=>lay().tun.length-n.s)))].sort((a,b)=>a-b).join(", "):""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,fretted().length?"Start with your first finger near fret "+Math.min(...fretted()):""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,fretted().length?(Math.max(...fretted())-Math.min(...fretted())>4?"Spans more than 4 frets: expect to shift position":"Fits under one hand position"):""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,frets().length?frets().filter(f=>!f).length+" open-string notes":""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,(()=>{const n=L().filter(l=>!l.rest&&!l.notes.length).length;return n?n+" notes do not fit this instrument or fret range":""})()))}},
()=>{group("step","Step through",true)},
()=>{now=el("div","mrg-now");now.setAttribute("role","status");G.step.append(now);repeat.push(()=>txt(now,cur<0?"Press Next to start":where(cur)))},
()=>{const n=el("div","mrg-names");G.step.append(n);repeat.push(()=>txt(n,cur<0?"":names(cur)))},
()=>{const n=info("step");repeat.push(()=>txt(n,cur>=0&&cur+1<L().length?"Next: "+where(cur+1):""))},
()=>{const n=info("step");repeat.push(()=>txt(n,cur>=0?"Step "+(cur+1)+" of "+L().length+" · bar "+(Math.floor(L()[cur].t/8)+1):""))},
()=>{btn("step",'⏮ First',"first",()=>{go(0)})},
()=>{btn("step",'◀ Back',"prev",()=>{go(cur<=0?0:cur-1)})},
()=>{btn("step",'Next ▶',"next",()=>{go(cur+1)})},
()=>{btn("step",'Last ⏭',"last",()=>{go(L().length-1)})},
()=>{btn("step",'🔊 Hear again',"hear",()=>{sound(cur<0?0:cur)})},
()=>{repeat.push(()=>{if(!player.on&&!appOn())mark(cur)})},
()=>{follow=k=>{const box=$("tb22box"),g=box&&box.querySelector('#tb22svg .x22ev[data-i="'+k+'"]');if(!g)return;const r=g.getBoundingClientRect(),br=box.getBoundingClientRect();if(r.left<br.left+30||r.right>br.right-30)box.scrollLeft+=r.left-br.left-br.width/3}},
()=>{card.addEventListener("click",ev=>{const g=ev.target.closest&&ev.target.closest(".x22ev");if(g){stop();go(+g.dataset.i)}})},
()=>{card.addEventListener("keydown",ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey||ev.altKey)return;const k={ArrowRight:cur+1,ArrowLeft:Math.max(0,cur-1),Home:0,End:L().length-1}[ev.key];if(k!==undefined){ev.preventDefault();stop();go(k)}})},
()=>{group("prac","Practice a part",false)},
()=>{from=sel("prac","From bar","from",v=>{o.from=+v;if(o.to<o.from)o.to=o.from})},
()=>{to=sel("prac","To bar","to",v=>{o.to=+v;if(o.from>o.to)o.from=o.to});repeat.push(()=>{const n=Math.max(1,bars());o.from=Math.min(o.from,n-1);o.to=Math.min(Math.max(o.to,o.from),n-1);[from,to].forEach(s=>{if(s.options.length!==n)s.replaceChildren(...Array.from({length:n},(_,i)=>new Option(i+1,i)))});from.value=o.from;to.value=o.to})},
()=>{btn("prac",'All bars',"allbars",()=>{o.from=0;o.to=bars()-1})},
()=>{btn("prac",'This bar only',"onebar",()=>{if(cur<0)return say("Step to a note first");o.from=o.to=Math.floor(L()[cur].t/8)})},
()=>{btn("prac",'Next part ▶',"nextpart",()=>{const w=o.to-o.from+1,n=bars();if(!n)return;o.from=o.to+1<n?o.to+1:0;o.to=Math.min(n-1,o.from+w-1)})},
()=>{pick("prac","Speed","speed",[[40,"40%"],[50,"50%"],[60,"60%"],[75,"75%"],[90,"90%"],[100,"100%"],[110,"110%"]])},
()=>{pick("prac","Repeats","reps",[[1,"Once"],[2,"2 times"],[4,"4 times"],[8,"8 times"],[0,"Until stopped"]])},
()=>{tick("prac","Count-in","count")},
()=>{tick("prac","Click on the beat","click")},
()=>{tick("prac","Get faster each time","ramp")},
()=>{tick("prac","Rest a bar between repeats","gap")},
()=>{tick("prac","Silent: I will play it","silent")},
()=>{btn("prac",'▶ Practise',"run",()=>{player.on?stop():practise()})},
()=>{repeat.push(()=>{txt(q("run"),player.on?"■ Stop practice":"▶ Practise");set(q("run"),"aria-pressed",String(player.on))})},
()=>{status=info("prac");status.setAttribute("role","status")},
()=>{card.addEventListener("click",ev=>{if(ev.target.closest("#tb22play,[data-x=tb22Tab]")){stop();cur=-1}},true)},
()=>{card.addEventListener("toggle",()=>{if(!card.open)stop()});document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()})},
()=>{card.addEventListener("keydown",ev=>{if(ev.key==="Escape")stop()})},
()=>{group("tempo","Tempo",false)},
()=>{btn("tempo",'− 5 BPM',"down",()=>{setBpm(bpm()-5)})},
()=>{btn("tempo",'+ 5 BPM',"up",()=>{setBpm(bpm()+5)})},
()=>{[60,90,120,150].forEach(v=>btn("tempo",v+" BPM","t"+v,()=>setBpm(v)))},
()=>{btn("tempo",'Half',"half",()=>{setBpm(Math.round(bpm()/2))})},
()=>{let taps=[];btn("tempo","Tap tempo","tap",()=>{const t=performance.now();taps=taps.filter(x=>t-x<2500);taps.push(t);if(taps.length>1)setBpm(Math.round(60000/((t-taps[0])/(taps.length-1))))})},
()=>{group("view","View",false)},
()=>{pick("view","Size","zoom",[[0.8,"Small"],[1,"Normal"],[1.3,"Large"],[1.7,"Extra large"]]);repeat.push(()=>{const s=$("tb22svg")&&$("tb22svg").querySelector("svg");if(!s)return;const z=o.zoom,w=+s.getAttribute("width"),h=+s.getAttribute("height");s.style.width=w*z+"px";s.style.height=h*z+"px"})},
()=>{tick("view","Wrap onto lines","wrap")},
()=>{pick("view","Bars per line","per",[[1,"1"],[2,"2"],[4,"4"]])},
()=>{wrapBox=el("div","mrg-wrap");wrapBox.setAttribute("aria-label","Tab on several lines");panel.prepend(wrapBox);repeat.push(drawWrap)},
()=>{wrapLabel=(a,z)=>el("div","mrg-barno",a===z?"Bar "+(a+1):"Bars "+(a+1)+"–"+(z+1))},
()=>{tick("view","Hide rhythm stems","nostem");repeat.push(()=>card.classList.toggle("mrg-nostem",!!o.nostem))},
()=>{tick("view","Dark paper","dark");repeat.push(()=>card.classList.toggle("mrg-dark",!!o.dark))},
()=>{btn("view","⛶ Full screen","full",()=>{if(document.fullscreenElement)document.exitFullscreen();else if(card.requestFullscreen)card.requestFullscreen().catch(()=>say("Full screen was blocked"));else say("This browser has no full screen")})},
()=>{tick("view","Keep screen awake","wake")},
()=>{group("save","Save and share",false)},
()=>{btn("save",'Copy with title',"copyfull",()=>{if(need())copy(fullText())})},
()=>{btn("save",'Download .txt',"txt",()=>{if(need())download(new Blob([fullText()],{type:"text/plain"}),"txt")})},
()=>{btn("save",'Copy note names',"copynames",()=>{if(need())copy(L().map((l,i)=>l.notes.length?names(i):"rest").join(" | "))})},
()=>{btn("save",'Copy as steps',"copysteps",()=>{if(need())copy(L().map((l,i)=>(i+1)+". "+where(i)).join("\n"))})},
()=>{btn("save",'Download SVG',"svg",()=>{if(need())download(new Blob([svgText()],{type:"image/svg+xml"}),"svg")})},
()=>{btn("save",'Download PNG',"png",()=>{if(need())png()})},
()=>{btn("save",'Print',"print",()=>{if(need())printTab()})},
()=>{btn("save","Share","share",()=>{if(!need())return;if(navigator.share)navigator.share({title:title(),text:fullText()}).catch(()=>{});else{copy(fullText());}})},
()=>{group("help","How to read tab",false)},
()=>{const ul=el("ul");["Each line is a string. The lowest-sounding string is at the bottom.","A number is the fret to press. 0 means play the open string.","Numbers stacked together are played at the same time.","The stems underneath show how long each note lasts.","Read from left to right, like writing."].forEach(t=>ul.append(el("li","",t)));G.help.append(ul)},
()=>{G.help.append(el("p","","Keys while this card has focus: ← → step, Home and End jump, Escape stops."))},
()=>{let ans=null;const quizQ=el("p"),row=el("div","mrg-quiz");btn("help","Quiz me","quiz",()=>{const n=L().flatMap(l=>l.notes);if(!n.length)return say("No notes to ask about");const x=n[Math.floor(Math.random()*n.length)];ans=lay().tun[x.s]+x.f;quizQ.textContent="String "+(lay().tun.length-x.s)+", fret "+x.f+" – which note?";row.replaceChildren(...Array.from({length:12},(_,i)=>{const c=el("button","",pc(i));c.type="button";c.onclick=()=>{say(i===ans%12?"✓ Correct":"Not quite, try again");if(i===ans%12)F.pluck(ans)};return c}));F.getAC&&F.getAC()});G.help.append(quizQ,row)},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(save)}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('tab step',i+1,e)}});
  panel.prepend(msg);panel.prepend(wrapBox);card.append(panel);
  card.addEventListener('toggle',()=>setTimeout(run,300));
  run();setInterval(()=>{if(card.open&&!panel.querySelector('select:focus'))run()},500);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
