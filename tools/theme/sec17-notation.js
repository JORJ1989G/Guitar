/* Section 17: Standard notation. Each step is one numbered improvement; works from the app's own notation events. */
(()=>{
 function start(){
  const F=window.__fretlab,card=document.getElementById('notation');if(!F||!F.NT21||!card){return setTimeout(start,300)}
  const $=id=>document.getElementById(id),el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={from:0,to:999,speed:100,reps:4,count:true,click:false,ramp:false,silent:false,gap:false,wake:false,zoom:1,cover:false,colour:false,root:false,dark:false,open:{}};
  try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.notation')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.notation',JSON.stringify(o))}catch(e){}};
  const panel=el('div','mrg-nt'),msg=el('p','mrg-msg'),G={},repeat=[],player={on:false,timers:[]};msg.setAttribute('role','status');
  let cur=-1,now,from,to,status,follow=()=>{},m_,t_,quizzing=false,quizTarget=-1,score=0,first=null,lock=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const q=k=>panel.querySelector('[data-m="'+k+'"]'),say=s=>{msg.textContent=s;clearTimeout(m_);m_=setTimeout(()=>msg.textContent='',7000)};
  const has=()=>!!($('nt21abc')&&$('nt21abc').querySelector('svg')&&F.NT21.evs.length),E=()=>has()?F.NT21.evs:[];
  const need=()=>has()||(say('There is no music on the staff yet'),false);
  const pitches=e=>!e?[]:e.ch&&e.ch.length?e.ch:Number.isFinite(e.m)?[e.m]:[],all=()=>E().flatMap(pitches);
  const at=k=>E().slice(0,k).reduce((a,e)=>a+(e.len||1),0),total=()=>at(E().length),bars=()=>Math.ceil(total()/8);
  const pc=i=>['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'][i%12],full=m=>pc(m)+(Math.floor(m/12)-1);
  const lenName=n=>({1:'eighth',2:'quarter',3:'dotted quarter',4:'half',6:'dotted half',8:'whole'}[n]||n+' eighths');
  const onNeck=m=>{const open=F.state.tun.map(x=>x+(F.state.capo||0));const out=[];open.forEach((x,i)=>{const f=m-x;if(f>=0&&f<=12)out.push('string '+(open.length-i)+' fret '+f)});return out.length?out.reverse().slice(0,2).join(' or '):'above fret 12'};
  const abcText=()=>F.nt21Abc(E(),{clef:F.NT21.clef,names:true,bpm:bpm(),title:title(),diatonic:/key signature/.test($('nt21msg').textContent)}).abc;
  const title=()=>(($('nt21msg')||{}).textContent||'Music').split(' · ')[0];
  const keyText=()=>{const k=(($('nt21msg')||{}).textContent.match(/key signature (\S+)/)||[])[1];if(!k)return'No key signature: accidentals are written beside notes';const n={C:0,G:1,D:2,A:3,E:4,B:5,'F#':6,'C#':7,F:-1,Bb:-2,Eb:-3,Ab:-4,Db:-5,Gb:-6,Cb:-7}[k.replace('♯','#').replace('♭','b')];return n===undefined?'Key signature '+k:'Key signature '+k+': '+(n?Math.abs(n)+(n>0?' sharp':' flat')+(Math.abs(n)>1?'s':''):'no sharps or flats')};
  const bpm=()=>{const r=card.querySelector('[data-xi="nt21Bpm"]');return r?+r.value:90},eighth=()=>30000/bpm();
  const setBpm=v=>{const r=card.querySelector('[data-xi="nt21Bpm"]');if(!r)return;stop();r.value=Math.max(+r.min,Math.min(+r.max,v));r.dispatchEvent(new Event('input',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}));say('Tempo '+r.value+' BPM')};
  const mark=k=>F.NT21.els.forEach((x,i)=>x.classList.toggle('mrg-here',i===k));
  const sound=k=>{const l=pitches(E()[k]);F.getAC&&F.getAC();l.forEach((m,i)=>setTimeout(()=>F.pluck(m),i*18))};
  const go=k=>{if(!need())return;stop();if(F.NT21.on)F.nt21Stop();quizzing=false;card.classList.remove('mrg-quizzing');cur=Math.max(0,Math.min(E().length-1,k));mark(cur);follow(cur);sound(cur);later()};
  const HUE=[0,30,50,75,105,150,185,210,235,265,295,330];
  function paint(){F.NT21.els.forEach((x,k)=>{const p=pitches(E()[k]),v=o.colour&&p.length?'hsl('+HUE[p[0]%12]+' 70% 36%)':'';x.classList.toggle('mrg-hued',!!v);if(x.style.getPropertyValue('--mrg-h')!==v)x.style.setProperty('--mrg-h',v)})}
  function stop(){if(!player.on)return;player.on=false;player.timers.forEach(clearTimeout);player.timers=[];mark(-1);if(status)status.textContent='Stopped';if(lock){lock.release().catch(()=>{});lock=null}later()}
  function click(strong){try{const a=F.getAC(),x=a.createOscillator(),g=a.createGain();x.frequency.value=strong?1600:1000;g.gain.setValueAtTime(.18,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.05);x.connect(g).connect(a.destination);x.start();x.stop(a.currentTime+.06)}catch(e){}}
  function practise(){if(!need())return;if(F.NT21.on)F.nt21Stop();player.on=true;F.getAC&&F.getAC();let rep=0;
   if(o.wake&&navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{if(player.on)lock=l;else l.release()}).catch(()=>{});
   const when=(ms,fn)=>player.timers.push(setTimeout(()=>{if(player.on)fn()},ms));
   const round=count=>{player.timers=[];const pct=Math.min(150,o.speed+(o.ramp?rep*5:0)),e=eighth()*100/pct,a=o.from*8,z=(o.to+1)*8;let t0=0;
    status.textContent='Repeat '+(rep+1)+(o.reps?' of '+o.reps:'')+' · '+Math.round(bpm()*pct/100)+' BPM';
    if(count){for(let i=0;i<4;i++)when(i*e*2,()=>{status.textContent='Count-in: '+(i+1);click(!i)});t0=e*8}
    if(o.click)for(let i=0;i<(z-a)/2;i++)when(t0+i*e*2,()=>click(i%4===0));
    E().forEach((ev,k)=>{const s=at(k);if(s>=a&&s<z)when(t0+(s-a)*e,()=>{cur=k;mark(k);follow(k);if(!o.silent)sound(k);later()})});
    when(t0+(Math.min(z,total())-a)*e+(o.gap?e*8:0),()=>{rep++;if(o.reps&&rep>=o.reps){stop();status.textContent='Done: '+rep+(rep===1?' time':' times')}else round(false)})};
   round(o.count);later()}
  function group(k,title,open){const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);panel.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  function btn(g,label,k,fn){const b=el('button','',label);b.type='button';b.dataset.m=k;b.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(b);return b}
  function sel(g,label,k,fn){const w=el('label','',label),s=el('select');s.dataset.m=k;s.onchange=ev=>{ev.stopPropagation();stop();fn(s.value);later()};w.append(s);G[g].append(w);return s}
  function pick(g,label,k,list){const s=sel(g,label,k,v=>{o[k]=+v});list.forEach(x=>s.add(new Option(x[1],x[0])));s.value=o[k]}
  function tick(g,label,k){const w=el('label'),c=el('input');c.type='checkbox';c.dataset.m=k;c.checked=!!o[k];c.onchange=ev=>{ev.stopPropagation();stop();o[k]=c.checked;later()};w.append(c,document.createTextNode(label));G[g].append(w)}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(blob,ext){const a=el('a');a.href=URL.createObjectURL(blob);a.download=(title().replace(/[^\w]+/g,'-').replace(/^-|-$/g,'')||'music')+'-notation.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+a.download)}
  function svgEl(){const s=$('nt21abc').querySelector('svg'),r=s.getBoundingClientRect(),c=s.cloneNode(true),w=+s.getAttribute('width')||r.width/o.zoom,h=+s.getAttribute('height')||r.height/o.zoom;
   c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.setAttribute('width',w);c.setAttribute('height',h);if(!c.getAttribute('viewBox'))c.setAttribute('viewBox','0 0 '+w+' '+h);c.setAttribute('color','#000');c.style.color='#000';c.querySelectorAll('.mrg-here').forEach(x=>x.classList.remove('mrg-here'));
   const bg=document.createElementNS('http://www.w3.org/2000/svg','rect');bg.setAttribute('width','100%');bg.setAttribute('height','100%');bg.setAttribute('fill','#fffdf8');c.prepend(bg);return c}
  const svgText=()=>new XMLSerializer().serializeToString(svgEl());
  function png(){const img=new Image(),u=URL.createObjectURL(new Blob([svgText()],{type:'image/svg+xml'}));img.onload=()=>{const c=el('canvas');c.width=img.width*2;c.height=img.height*2;c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?download(b,'png'):say('Could not make the picture'))};img.onerror=()=>say('Could not make the picture');img.src=u}
  function midi(){const TPQ=480,var_=n=>{const b=[n&127];while((n>>=7))b.unshift(128|(n&127));return b};const us=Math.round(60000000/bpm()),tr=[0,255,81,3,(us>>16)&255,(us>>8)&255,us&255];let wait=0;
   E().forEach(e=>{const p=pitches(e),d=(e.len||1)*TPQ/2;if(!p.length){wait+=d;return}p.forEach((m,i)=>tr.push(...var_(i?0:wait),144,m,90));p.forEach((m,i)=>tr.push(...var_(i?0:d),128,m,0));wait=0});tr.push(0,255,47,0);
   const n=tr.length;return new Blob([new Uint8Array([77,84,104,100,0,0,0,6,0,0,0,1,TPQ>>8,TPQ&255,77,84,114,107,(n>>>24)&255,(n>>16)&255,(n>>8)&255,n&255,...tr])],{type:'audio/midi'})}
  function printIt(){const w=window.open('','_blank');if(!w)return say('Allow pop-ups to print');const d=w.document;d.title=title();const c=svgEl();c.style.maxWidth='100%';c.style.height='auto';d.body.append(d.importNode(c,true));w.focus();w.print()}
  function run(){const x=F.NT21.els[0]||null;if(x!==first){first=x;cur=-1;quizzing=false;card.classList.remove('mrg-quizzing');stop()}repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('notation',i,e)}})}
  function later(){clearTimeout(t_);t_=setTimeout(run,40)}
  const steps=[
()=>{group("glance","About this music",true)},
()=>{{const n=info("glance");repeat.push(()=>txt(n,has()?title():"Nothing on the staff yet"))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,has()?E().filter(e=>pitches(e).length).length+" notes or chords":""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,has()?bars()+(bars()===1?" bar":" bars")+" of 4/4":""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,has()?"About "+Math.round(total()*eighth()/1000)+" seconds at "+bpm()+" BPM":""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,all().length?"Range "+full(Math.min(...all()))+" to "+full(Math.max(...all())):""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,has()?keyText():""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,F.NT21.clef==="guitar"?"Guitar clef: written an octave higher than it sounds":F.NT21.clef==="bass"?"Bass clef: the F line is marked by the two dots":"Treble clef, written as it sounds"))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,all().length?"Notes used: "+[...new Set(all().map(m=>m%12))].map(pc).join(" "):""))}},
()=>{{const n=info("glance");repeat.push(()=>txt(n,has()?"Lengths: "+[...new Set(E().map(e=>lenName(e.len||1)))].join(", "):""))}},
()=>{group("step","Step through",true)},
()=>{now=el("div","mrg-now");now.setAttribute("role","status");G.step.append(now);repeat.push(()=>txt(now,cur<0?"Press Next to start":pitches(E()[cur]).length?pitches(E()[cur]).map(full).join(" + "):"Rest"))},
()=>{{const n=info("step");repeat.push(()=>txt(n,cur>=0?"Length: "+lenName(E()[cur].len||1):""))}},
()=>{{const n=info("step");repeat.push(()=>txt(n,cur>=0&&pitches(E()[cur]).length?"On the neck: "+pitches(E()[cur]).map(onNeck).join("; "):""))}},
()=>{{const n=info("step");repeat.push(()=>txt(n,cur>=0&&cur+1<E().length?"Next: "+pitches(E()[cur+1]).map(full).join(" + "):""))}},
()=>{{const n=info("step");repeat.push(()=>txt(n,cur>=0?"Step "+(cur+1)+" of "+E().length+" · bar "+(Math.floor(at(cur)/8)+1):""))}},
()=>{btn("step",'⏮ First',"first",()=>{go(0)})},
()=>{btn("step",'◀ Back',"prev",()=>{go(cur<=0?0:cur-1)})},
()=>{btn("step",'Next ▶',"next",()=>{go(cur+1)})},
()=>{btn("step",'Last ⏭',"last",()=>{go(E().length-1)})},
()=>{btn("step",'🔊 Hear again',"hear",()=>{sound(cur<0?0:cur)})},
()=>{repeat.push(()=>{if(!player.on&&!F.NT21.on)mark(cur)})},
()=>{follow=k=>{const x=F.NT21.els[k],box=$("nt21box");if(!x||!box)return;const r=x.getBoundingClientRect(),v=box.getBoundingClientRect();if(r.left<v.left+20||r.right>v.right-20)box.scrollLeft+=r.left-v.left-v.width/3}},
()=>{card.addEventListener("click",ev=>{const k=F.NT21.els.findIndex(x=>x.contains(ev.target));if(k>=0){stop();go(k)}})},
()=>{card.addEventListener("keydown",ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey||ev.altKey)return;const k={ArrowRight:cur+1,ArrowLeft:Math.max(0,cur-1),Home:0,End:E().length-1}[ev.key];if(k!==undefined){ev.preventDefault();go(k)}})},
()=>{group("prac","Practice a part",false)},
()=>{from=sel("prac","From bar","from",v=>{o.from=+v;if(o.to<o.from)o.to=o.from})},
()=>{to=sel("prac","To bar","to",v=>{o.to=+v;if(o.from>o.to)o.from=o.to});repeat.push(()=>{const n=Math.max(1,bars());o.from=Math.min(o.from,n-1);o.to=Math.min(Math.max(o.to,o.from),n-1);[from,to].forEach(s=>{if(s.options.length!==n)s.replaceChildren(...Array.from({length:n},(_,i)=>new Option(i+1,i)))});from.value=o.from;to.value=o.to})},
()=>{btn("prac",'All bars',"allbars",()=>{o.from=0;o.to=bars()-1})},
()=>{btn("prac",'This bar only',"onebar",()=>{if(cur<0)return say("Step to a note first");o.from=o.to=Math.floor(at(cur)/8)})},
()=>{pick("prac","Speed","speed",[[40,"40%"],[50,"50%"],[60,"60%"],[75,"75%"],[90,"90%"],[100,"100%"],[110,"110%"]])},
()=>{btn("prac",'Next part ▶',"nextpart",()=>{const w=o.to-o.from+1,n=bars();if(!n)return;o.from=o.to+1<n?o.to+1:0;o.to=Math.min(n-1,o.from+w-1)})},
()=>{pick("prac","Repeats","reps",[[1,"Once"],[2,"2 times"],[4,"4 times"],[8,"8 times"],[0,"Until stopped"]])},
()=>{tick("prac","Count-in","count")},
()=>{tick("prac","Click on the beat","click")},
()=>{tick("prac","Get faster each time","ramp")},
()=>{tick("prac","Silent: I will play it","silent")},
()=>{tick("prac","Rest a bar between repeats","gap")},
()=>{tick("prac","Keep screen awake","wake")},
()=>{btn("prac",'▶ Practise',"run",()=>{player.on?stop():practise()})},
()=>{repeat.push(()=>{txt(q("run"),player.on?"■ Stop practice":"▶ Practise");set(q("run"),"aria-pressed",String(player.on))})},
()=>{status=info("prac");status.setAttribute("role","status")},
()=>{card.addEventListener("click",ev=>{if(ev.target.closest("#nt21play,[data-x=nt21Tab]")){stop();cur=-1}},true)},
()=>{card.addEventListener("toggle",()=>{if(!card.open)stop()});document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()})},
()=>{card.addEventListener("keydown",ev=>{if(ev.key==="Escape")stop()})},
()=>{group("tempo","Tempo",false)},
()=>{btn("tempo",'− 5 BPM',"down",()=>{setBpm(bpm()-5)})},
()=>{btn("tempo",'+ 5 BPM',"up",()=>{setBpm(bpm()+5)})},
()=>{[60,90,120,150].forEach(v=>btn("tempo",v+" BPM","t"+v,()=>setBpm(v)))},
()=>{btn("tempo",'Half',"half",()=>{setBpm(Math.round(bpm()/2))})},
()=>{let taps=[];btn("tempo","Tap tempo","tap",()=>{const t=performance.now();taps=taps.filter(x=>t-x<2500);taps.push(t);if(taps.length>1)setBpm(Math.round(60000/((t-taps[0])/(taps.length-1))))})},
()=>{group("view","View",false)},
()=>{pick("view","Size","zoom",[[0.8,"Small"],[1,"Normal"],[1.3,"Large"],[1.7,"Extra large"]]);repeat.push(()=>{const a=$("nt21abc");if(a&&a.style.zoom!==String(o.zoom))a.style.zoom=o.zoom})},
()=>{tick("view","Cover the note names","cover");repeat.push(()=>card.classList.toggle("mrg-cover",!!o.cover))},
()=>{tick("view","Colour by note","colour");repeat.push(paint)},
()=>{tick("view","Outline the key note","root");repeat.push(()=>F.NT21.els.forEach((x,k)=>x.classList.toggle("mrg-root",!!o.root&&pitches(E()[k]||{}).some(m=>m%12===F.state.pc))))},
()=>{tick("view","Dark paper","dark");repeat.push(()=>card.classList.toggle("mrg-dark",!!o.dark))},
()=>{btn("view","⛶ Full screen","full",()=>{if(document.fullscreenElement)document.exitFullscreen();else if(card.requestFullscreen)card.requestFullscreen().catch(()=>say("Full screen was blocked"));else say("This browser has no full screen")})},
()=>{group("save","Save and share",false)},
()=>{btn("save",'Copy note names',"names",()=>{if(need())copy(E().map(e=>pitches(e).map(full).join("+")||"rest").join(" "))})},
()=>{btn("save",'Copy summary',"summary",()=>{if(need())copy([...G.glance.querySelectorAll(".mrg-info")].map(x=>x.textContent).filter(Boolean).join("\n"))})},
()=>{btn("save",'Download .csv',"csv",()=>{if(need())download(new Blob(["step,bar,notes,length in eighths\n"+E().map((e,k)=>[k+1,Math.floor(at(k)/8)+1,pitches(e).map(full).join(" ")||"rest",e.len||1].join()).join("\n")],{type:"text/csv"}),"csv")})},
()=>{btn("save",'Copy ABC',"abc",()=>{if(need())copy(abcText())})},
()=>{btn("save",'Download .abc',"abcfile",()=>{if(need())download(new Blob([abcText()],{type:"text/vnd.abc"}),"abc")})},
()=>{btn("save",'Download SVG',"svg",()=>{if(need())download(new Blob([svgText()],{type:"image/svg+xml"}),"svg")})},
()=>{btn("save",'Download PNG',"png",()=>{if(need())png()})},
()=>{btn("save",'Download MIDI',"midi",()=>{if(need())download(midi(),"mid")})},
()=>{btn("save",'Print music',"print",()=>{if(need())printIt()})},
()=>{btn("save",'Share',"share",()=>{if(!need())return;if(navigator.share)navigator.share({title:title(),text:abcText()}).catch(()=>{});else copy(abcText())})},
()=>{group("help","Read the staff",false)},
()=>{const ul=el("ul");["The staff has five lines. Higher on the staff means higher pitch.","Treble clef lines, bottom to top: E G B D F. Spaces spell FACE.","Bass clef lines, bottom to top: G B D F A.","A sharp raises a note by one fret; a flat lowers it by one.","Notes between bar lines add up to four beats."].forEach(t=>ul.append(el("li","",t)));G.help.append(ul)},
()=>{const ask=el("p"),row=el("div","mrg-quiz");btn("help","Quiz me","quiz",()=>{const l=E().map((e,k)=>k).filter(k=>pitches(E()[k]).length===1);if(!l.length)return say("No single notes to ask about");stop();const k=l[Math.floor(Math.random()*l.length)],m=pitches(E()[k])[0];quizzing=true;cur=-1;card.classList.add("mrg-quizzing");mark(k);follow(k);ask.textContent="Which note is highlighted on the staff?";row.replaceChildren(...Array.from({length:12},(_,i)=>{const x=el("button","",pc(i));x.type="button";x.onclick=()=>{if(i===m%12){score++;say("✓ Correct: "+full(m)+" · score "+score);F.pluck(m);quizzing=false;card.classList.remove("mrg-quizzing");row.replaceChildren();ask.textContent="";mark(-1)}else say("Not quite, try again")};return x}));F.getAC&&F.getAC();quizTarget=k});G.help.append(ask,row);repeat.push(()=>{if(quizzing)mark(quizTarget)})},
()=>{{const n=info("help");repeat.push(()=>txt(n,score?"Correct answers this visit: "+score:""))}},
()=>{G.help.append(el("p","","Keys while this card has focus: ← → step, Home and End jump, Escape stops."))},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(save)}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('notation step',i+1,e)}});
  panel.prepend(msg);card.append(panel);
  card.addEventListener('toggle',()=>setTimeout(run,400));
  run();setInterval(()=>{if(card.open&&!panel.querySelector('select:focus'))run()},500);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
