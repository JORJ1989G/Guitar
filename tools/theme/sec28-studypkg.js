/* Section 28: Study packages. Each step is one numbered improvement; the quick controls drive the app's own Study packages options. */
(()=>{
 function start(){
  const card=document.getElementById('pkg8');if(!card||!card.querySelector('#pkg8Body')){return setTimeout(start,400)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},sets:{},hist:[],big:false,compact:false,hc:false};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.pkg')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.pkg',JSON.stringify(o))}catch(e){}later()};
  const pn=el('div','mrg-pk'),msg=el('p','mrg-msg'),G={},repeat=[];msg.setAttribute('role','status');
  let m,t,db,bigc,nm,ls,hl,lastSel=null,lastN=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...document.querySelectorAll(s)].find(n=>!pn.contains(n));
  const q=k=>pn.querySelector('[data-m="'+k+'"]');
  const fire=(n,v)=>{if(typeof v==='boolean'){if(n.checked!==v)n.click();return}n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const clickReal=s=>{const b=real(s);if(b)b.click();else say('That control is not available yet')};
  const inc=k=>real('[data-xi=pkgOpt8][data-k="inc.'+k+'"]');
  const opt=k=>real('[data-xi=pkgOpt8][data-k="'+k+'"]');
  const incs=()=>{const r={};['tab','iv','ch','sc'].forEach(k=>{const e=inc(k);r[k]=e?e.checked:false});return r};
  function setInc(v){Object.keys(v).forEach(k=>{const e=inc(k);if(e&&e.checked!==!!v[k])e.click()})}
  function setOpt(k,v){const s=opt(k);if(s)fire(s,v)}
  const selLabel=()=>{const n=real('#pkg8Body .x8big');return n?n.textContent.trim():''};
  const counts=()=>{const n=real('#pkg8Body .x8card .mut');const r=n&&/(\d+) intervals · (\d+) chords · (\d+) scales/.exec(n.textContent);return r?{iv:+r[1],ch:+r[2],sc:+r[3]}:null};
  function parts(){const I=incs(),c=counts(),p=[];if(I.tab)p.push('one-octave tab');if(I.iv&&(!c||c.iv))p.push((c?c.iv+' ':'')+'intervals');if(I.ch&&(!c||c.ch))p.push((c?c.ch+' ':'')+'chords');if(I.sc&&(!c||c.sc))p.push((c?c.sc+' ':'')+'scales');return p}
  function estPages(){const I=incs(),c=counts()||{iv:0,ch:0,sc:0};let mm=80+(I.tab?30:0);['iv','ch','sc'].forEach(k=>{if(I[k]&&c[k])mm+=13+Math.ceil(c[k]/2)*30});return Math.max(1,Math.ceil(mm/255))}
  const fileName=()=>(selLabel().replace(/♯/g,'sharp').replace(/♭/g,'flat').replace(/[^A-Za-z0-9._-]+/g,'-').replace(/^-+|-+$/g,'')||'package')+'-package.pdf';
  const summary=()=>selLabel()+' study package\n'+'Includes: neck diagram'+(parts().length?', '+parts().join(', '):'')+'\nPaper: '+(opt('paper')?opt('paper').value:'A4')+'; dots show '+(opt('labels')?opt('labels').value:'note')+'s\nAbout '+estPages()+' page(s)';
  const snap=()=>({inc:incs(),paper:opt('paper')?opt('paper').value:'A4',labels:opt('labels')?opt('labels').value:'note'});
  function addHist(){const d=new Date(),h=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');o.hist.unshift({n:Date.now(),d:d.toDateString(),t:h,l:selLabel()||'package',p:(opt('paper')?opt('paper').value:'A4')+', '+estPages()+' page(s)'});o.hist=o.hist.slice(0,20);save()}
  function chipsSel(g,k){const w=el('div','mrg-cat');G[g].append(w);repeat.push(()=>{const s=opt(k);if(!s){if(w.dataset.k){w.dataset.k='';w.replaceChildren()}return}const key=[...s.options].map(x=>x.value+x.text).join('|');if(w.dataset.k!==key){w.dataset.k=key;w.replaceChildren(...[...s.options].map(x=>{const b=el('button','',x.text);b.type='button';b.dataset.v=x.value;b.onclick=ev=>{ev.stopPropagation();setOpt(k,x.value);later()};return b}))}[...w.children].forEach(b=>set(b,'aria-pressed',String(b.dataset.v===s.value)))})}
  function swInc(k,tx){const w=el('label','mrg-wide'),i=el('input');i.type='checkbox';i.onchange=ev=>{ev.stopPropagation();const r=inc(k);if(r&&r.checked!==i.checked)r.click()};w.append(i,document.createTextNode(tx));G.dl.append(w);repeat.push(()=>{const r=inc(k);if(r&&i.checked!==r.checked)i.checked=r.checked})}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function group(k,title,open,where){if(where==='a'){const body=el('div','mrg-body');pn.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);pn.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const b=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(b,'aria-pressed',String(!!o[key])));return b}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('pkg',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
()=>{group("dl","Quick controls",true,"a")},
()=>{db=btn("dl","⬇ Download PDF package","go",()=>{clickReal("[data-x=pkgGo8]");addHist()})},
()=>{bigc=el("div","mrg-bigchord");G.dl.append(bigc);repeat.push(()=>txt(bigc,selLabel()||"–"))},
()=>{line("dl",()=>{const n=real("#pkg8Body .x8card .mut");return n?n.textContent:""})},
()=>{line("dl",()=>{const n=counts();return n?"About "+estPages()+" page"+(estPages()>1?"s":"")+" on "+(opt("paper")?opt("paper").value:"A4"):""})},
()=>{line("dl",()=>{const p=parts();return "Contains: title page and neck diagram"+(p.length?", "+p.join(", "):"")})},
()=>{line("dl",()=>{const l=selLabel();return l?"File name: "+fileName():""})},
()=>{line("dl",()=>parts().length?"":"Nothing extra is switched on, so the PDF will have only the title page and neck diagram.")},
()=>{[["tab","One-octave tab"],["iv","Intervals"],["ch","Chords"],["sc","Scales"]].forEach(([k,t])=>swInc(k,t))},
()=>{btn("dl","Include everything","all",()=>setInc({tab:1,iv:1,ch:1,sc:1}))},
()=>{btn("dl","Include nothing extra","none",()=>setInc({tab:0,iv:0,ch:0,sc:0}))},
()=>{group("pre","Ready-made packages",true,"b")},
()=>{btn("pre","Full package","p-full",()=>setInc({tab:1,iv:1,ch:1,sc:1}))},
()=>{btn("pre","Neck and tab only","p-tab",()=>setInc({tab:1,iv:0,ch:0,sc:0}))},
()=>{btn("pre","Chords only","p-ch",()=>setInc({tab:0,iv:0,ch:1,sc:0}))},
()=>{btn("pre","Scales only","p-sc",()=>setInc({tab:0,iv:0,ch:0,sc:1}))},
()=>{btn("pre","Intervals only","p-iv",()=>setInc({tab:0,iv:1,ch:0,sc:0}))},
()=>{btn("pre","⬇ Download neck and tab only","d-tab",()=>{setInc({tab:1,iv:0,ch:0,sc:0});later();setTimeout(()=>{clickReal("[data-x=pkgGo8]");addHist()},200)})},
()=>{btn("pre","⬇ Download full package","d-full",()=>{setInc({tab:1,iv:1,ch:1,sc:1});later();setTimeout(()=>{clickReal("[data-x=pkgGo8]");addHist()},200)})},
()=>{group("pap","Paper and dots",true,"b")},
()=>{chipsSel("pap","paper")},
()=>{chipsSel("pap","labels")},
()=>{btn("pap","⬇ Download on A4","d-a4",()=>{setOpt("paper","A4");setTimeout(()=>{clickReal("[data-x=pkgGo8]");addHist()},200)})},
()=>{btn("pap","⬇ Download on Letter","d-let",()=>{setOpt("paper","Letter");setTimeout(()=>{clickReal("[data-x=pkgGo8]");addHist()},200)})},
()=>{btn("pap","Swap dots: notes ↔ intervals","swapdots",()=>{const s=opt("labels");if(s)setOpt("labels",s.value==="note"?"interval":"note")})},
()=>{group("sh","Copy and save",false,"b")},
()=>{btn("sh","Copy summary","cpsum",()=>copy(summary()))},
()=>{btn("sh","Copy contents list","cpc",()=>copy(parts().join(", ")||"Neck diagram only"))},
()=>{btn("sh","Copy file name","cpf",()=>copy(fileName()))},
()=>{btn("sh","Save summary as text","txt",()=>download(summary(),fileName().replace(/\.pdf$/,"")+"-summary.txt","text/plain"))},
()=>{btn("sh","↑ Choose a different scale or chord","top",()=>{const f=document.querySelector("#fretboard,#controls,#ctl,main");(f||document.body).scrollIntoView({behavior:"smooth",block:"start"})})},
()=>{group("mine","My packages",false,"b")},
()=>{nm=el("input");nm.type="text";nm.placeholder="Name, e.g. Student handout";nm.setAttribute("aria-label","Package name");G.mine.append(nm);btn("mine","Save as…","savenm",()=>{const n=nm.value.trim();if(!n)return say("Type a name first");o.sets[n]=snap();save();run();ls.value=n;nm.value="";say("Saved “"+n+"”")})},
()=>{ls=el("select");ls.setAttribute("aria-label","Saved package settings");G.mine.append(ls);btn("mine","Use","loadnm",()=>{const s=o.sets[ls.value];if(!s)return say("Pick a saved setting");setInc(s.inc);setOpt("paper",s.paper);setOpt("labels",s.labels);say("Using “"+ls.value+"”")});btn("mine","Delete","delnm",()=>{if(ls.value&&confirm("Delete “"+ls.value+"”?")){delete o.sets[ls.value];save()}});repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(ls.dataset.k!==k){ls.dataset.k=k;ls.replaceChildren(...Object.keys(o.sets).map(n=>new Option(n,n)))}})},
()=>{btn("mine","Save to file","file",()=>download(JSON.stringify(snap(),null,1),"study-package-settings.json","application/json"));const f=el("input","mrg-gone");f.type="file";f.accept=".json";G.mine.append(f);btn("mine","Load from file","loadf",()=>f.click());f.onchange=ev=>{ev.stopPropagation();const x=f.files[0];if(x)x.text().then(t=>{const d=JSON.parse(t);if(!d||!d.inc)throw 0;setInc(d.inc);setOpt("paper",d.paper);setOpt("labels",d.labels);say("Settings loaded")}).catch(()=>say("That file is not a Study package setting"))}},
()=>{group("hist","Downloads from this device",false,"b")},
()=>{hl=el("ul","mrg-hist");G.hist.append(hl);repeat.push(()=>{const k=o.hist.map(h=>h.t+h.l).join("|");if(hl.dataset.k===k)return;hl.dataset.k=k;hl.replaceChildren(...(o.hist.length?o.hist.map(h=>el("li","",h.t+" · "+h.l+" · "+h.p)):[el("li","","Nothing downloaded yet")]))})},
()=>{line("hist",()=>{const d=new Date().toDateString();const n=o.hist.filter(h=>h.d===d).length;return n+" download"+(n===1?"":"s")+" today"})},
()=>{btn("hist","Clear the list","clrh",()=>{if(confirm("Clear the list of downloads?")){o.hist=[];save()}})},
()=>{btn("hist","Copy the list","cph",()=>copy(o.hist.map(h=>h.t+" · "+h.l+" · "+h.p).join("\n")))},
()=>{group("view","Panel look",false,"b")},
()=>{tog("view","Large buttons","big","big")},
()=>{tog("view","Compact","compact","compact")},
()=>{tog("view","High contrast","hc","hc")},
()=>{btn("view","Reset the look","rlook",()=>{o.big=false;o.compact=false;o.hc=false;save()})},
()=>{group("help","Help",false,"b")},
()=>{G.help.append(el("p","","A study package is a printable PDF for the scale, chord or interval you have chosen above. It shows the neck, an optional tab, and related intervals, chords and scales.")) },
()=>{G.help.append(el("p","","Switch on only what you need. A short package prints on one page. Dots can show note names or intervals."))},
()=>{G.help.append(el("p","","The PDF is saved by your browser, usually in the Downloads folder. Nothing is sent over the internet."))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey||ev.altKey)return;const k=ev.key.toLowerCase(),M={"1":"tab","2":"iv","3":"ch","4":"sc"};if(k==="d")db.click();else if(M[k]){const e=inc(M[k]);if(e)e.click()}else if(k==="p"){const s=opt("paper");if(s)setOpt("paper",s.value==="A4"?"Letter":"A4")}else if(k==="l"){const s=opt("labels");if(s)setOpt("labels",s.value==="note"?"interval":"note")}})},
()=>{const ul=el("ul");[["D","Download the PDF"],["1 2 3 4","Switch tab, intervals, chords, scales"],["P","Switch paper size"],["L","Switch dots between notes and intervals"]].forEach(([k,t])=>ul.append(el("li","",k+": "+t)));G.help.append(ul)},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>txt(bd,selLabel()?" · "+selLabel()+" · "+(parts().length+1)+" parts":""))},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{card.classList.toggle("mrg-big",!!o.big);card.classList.toggle("mrg-compact",!!o.compact);card.classList.toggle("mrg-hc",!!o.hc)})},
()=>{repeat.push(()=>{const l=selLabel();if(lastSel!==null&&l&&l!==lastSel)say("Package now for "+l);if(l)lastSel=l})},
()=>{repeat.push(()=>{const I=incs();Object.entries({"p-full":{tab:1,iv:1,ch:1,sc:1},"p-tab":{tab:1,iv:0,ch:0,sc:0},"p-ch":{tab:0,iv:0,ch:1,sc:0},"p-sc":{tab:0,iv:0,ch:0,sc:1},"p-iv":{tab:0,iv:1,ch:0,sc:0}}).forEach(([k,v])=>{const b=q(k);if(b)set(b,"aria-pressed",String(Object.keys(v).every(x=>!!v[x]===!!I[x])))})})},
()=>{btn("help","Reset panel settings","reset",()=>{if(confirm("Forget saved settings and the download list?")){o.sets={};o.hist=[];save();say("Panel settings reset")}})},
()=>{repeat.push(()=>{const b=real("[data-x=pkgGo8]");db.disabled=!b||!selLabel()})},
()=>{repeat.push(()=>{const s=opt("paper");txt(db,"⬇ Download PDF package"+(s?" ("+s.value+")":""))})},
()=>{repeat.push(()=>{if(o.hist.length&&o.hist[0].n!==lastN){lastN=o.hist[0].n;say("PDF requested: "+o.hist[0].l)}})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('pkg step',i+1,e)}});
  pn.prepend(msg);card.querySelector('#pkg8Body').before(pn);
  card.addEventListener('click',()=>later(),true);card.addEventListener('change',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},500);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
