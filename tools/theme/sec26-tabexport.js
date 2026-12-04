/* Section 26: Tab export. Each step is one numbered improvement; the quick controls drive the app's own tab export tool. */
(()=>{
 function start(){
  const card=document.getElementById('tabx8');if(!card||!card.querySelector('#tabx8Body')||!card.querySelector('[data-x=tlAdd8]')){return setTimeout(start,400)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},sets:{},mark:null};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.tabx8')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.tabx8',JSON.stringify(o))}catch(e){}later()};
  const pn=el('div','mrg-tp'),msg=el('p','mrg-msg'),G={},repeat=[];msg.setAttribute('role','status');
  let m,t,adds,rm,ti,tb,nm,ls,lastN=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...card.querySelectorAll(s)].find(n=>!pn.contains(n));
  const q=k=>pn.querySelector('[data-m="'+k+'"]');
  const fire=(n,v)=>{n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))};
  const clickReal=s=>{const b=real(s);if(b)b.click();else say('That control is not available yet')};
  const opt=k=>real('[data-xi=tlOpt8][data-k='+k+']');
  const rows=()=>[...card.querySelectorAll('#tabx8Body .x8list li')].filter(l=>l.firstElementChild&&l.querySelector('[data-x=tlDel8]'));
  const names=()=>rows().map(l=>l.firstElementChild.textContent.trim());
  const moveUp=i=>{const b=card.querySelector('#tabx8Body [data-x=tlMove8][data-i="'+i+'"][data-d="-1"]');if(b)b.click()};
  const delRow=i=>{const b=card.querySelector('#tabx8Body [data-x=tlDel8][data-i="'+i+'"]');if(b)b.click()};
  const mark=()=>{o.mark=names().length;save()};
  const removeFrom=n=>{for(let i=names().length-1;i>=n;i--)delRow(i)};
  const selOf=k=>{const b=[...card.querySelectorAll('[data-x=tlPick8][data-k='+k+']')].find(x=>!pn.contains(x));let n=b&&b.previousElementSibling;while(n&&n.tagName!=='SELECT')n=n.previousElementSibling;if(!n&&b){const r=b.closest('div');n=r&&r.querySelector('select')}return n};
  function pick(k,label,ph){const w=el('div','mrg-pickrow'),s=el('input');s.type='search';s.placeholder=ph;s.setAttribute('aria-label',ph);const sel=el('select');sel.setAttribute('aria-label',label);const add=el('button','','＋ Add');add.type='button';w.append(el('b','',label),s,sel,add);G.add.append(w);
   const fill=()=>{const r=selOf(k);if(!r)return;r.dispatchEvent(new Event('pointerdown',{bubbles:true}));r.dispatchEvent(new Event('focus'));const f=s.value.trim().toLowerCase(),key=r.options.length+'|'+f;if(sel.dataset.k!==key){sel.dataset.k=key;sel.replaceChildren(...[...r.options].filter(x=>!f||x.text.toLowerCase().includes(f)).map(x=>new Option(x.text,x.value)))}};
   s.oninput=ev=>{ev.stopPropagation();fill()};repeat.push(fill);
   add.onclick=ev=>{ev.stopPropagation();const r=selOf(k);if(!r||!sel.value)return say('Nothing matches');mark();r.value=sel.value;r.dispatchEvent(new Event('change',{bubbles:true}));const b=[...card.querySelectorAll('[data-x=tlPick8][data-k='+k+']')].find(x=>!pn.contains(x)&&/Add$/.test(x.textContent.trim()));b&&b.click();later()}}
  function chips(g,k){const w=el('div','mrg-cat');w.dataset.g=k;G[g].append(w);repeat.push(()=>{const s=opt(k);if(!s)return;const key=[...s.options].map(x=>x.value+x.text).join('|');if(w.dataset.k!==key){w.dataset.k=key;w.replaceChildren(...[...s.options].map(x=>{const b=el('button','',x.text);b.type='button';b.dataset.v=x.value;b.onclick=ev=>{ev.stopPropagation();const r=opt(k);if(r)fire(r,x.value);later()};return b}))}})}
  const snap=()=>{const r={};['title','val','dir','bpm','sep','keys'].forEach(k=>{const e=opt(k);if(e)r[k]=e.value});return r};
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function group(k,title,open,where){if(where==='a'){const body=el('div','mrg-body');pn.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);pn.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const b=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(b,'aria-pressed',String(!!o[key])));return b}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('tabx8q',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,80)}
  const steps=[
()=>{group("add","Add to the list",true,"a")},
()=>{adds=el("div","mrg-cat");G.add.append(adds);repeat.push(()=>{const rs=[...card.querySelectorAll("#tabx8Body [data-x=tlAdd8]")].filter(b=>!pn.contains(b));const k=rs.map(b=>b.textContent).join("|");if(adds.dataset.k===k)return;adds.dataset.k=k;adds.replaceChildren(...rs.map((b,i)=>{const x=el("button","",b.textContent.trim());x.type="button";x.onclick=ev=>{ev.stopPropagation();mark();const r=[...card.querySelectorAll("#tabx8Body [data-x=tlAdd8]")].filter(z=>!pn.contains(z))[i];if(r)r.click();later()};return x}))})},
()=>{line("add",()=>{const n=names().length;return n?n+(n===1?" item":" items")+" in the list":"The list is empty. Add something above."})},
()=>{pick("scale","Scale","Search scales, e.g. dorian")},
()=>{pick("chord","Chord","Search chords, e.g. maj7")},
()=>{pick("interval","Interval","Search intervals")},
()=>{pick("pat","Pattern","Search patterns, e.g. thirds")},
()=>{[["scale","All scales"],["chord","All chords"],["interval","All intervals"],["pat","All patterns"]].forEach(([k,t])=>btn("add","＋ "+t,"all-"+k,()=>{if(!confirm("Add "+t.toLowerCase()+" to the list? This can be a long list."))return;mark();const b=[...card.querySelectorAll("[data-x=tlPick8][data-k="+k+"]")].find(x=>/all/.test(x.textContent));if(b)b.click()}))},
()=>{btn("add","Beginner set","beg",()=>{mark();const r=[...card.querySelectorAll("#tabx8Body [data-x=tlAdd8]")].filter(z=>!pn.contains(z));[0,2].forEach(i=>{const z=[...card.querySelectorAll("#tabx8Body [data-x=tlAdd8]")].filter(y=>!pn.contains(y))[i];z&&z.click()})})},
()=>{btn("add","Mode study set","modes",()=>{mark();const r=[...card.querySelectorAll("#tabx8Body [data-x=tlAdd8]")].filter(z=>!pn.contains(z));r[1]&&r[1].click()})},
()=>{btn("add","Every-key set","keys12",()=>{mark();const r=[...card.querySelectorAll("#tabx8Body [data-x=tlAdd8]")].filter(z=>!pn.contains(z));r[5]&&r[5].click()})},
()=>{btn("add","↶ Undo last add","undoadd",()=>{const t=o.mark;if(t==null)return say("Nothing to undo");removeFrom(t);o.mark=null;say("Last add undone")})},
()=>{group("list","Your list",true,"b")},
()=>{line("list",()=>names().map((n,i)=>(i+1)+". "+n).join("  ·  ")||"Nothing yet")},
()=>{btn("list","Reverse","rev",()=>{const n=names().length;for(let t=0;t<n-1;t++)for(let i=n-1;i>t;i--)moveUp(i)})},
()=>{btn("list","Sort A–Z","sort",()=>{const n=names().length;for(let t=0;t<n-1;t++){const l=names();let m_=t;for(let i=t+1;i<n;i++)if(l[i].localeCompare(l[m_])<0)m_=i;for(let i=m_;i>t;i--)moveUp(i)}})},
()=>{btn("list","Remove duplicates","dedupe",()=>{let n=0;for(;;){const l=names(),i=l.findIndex((x,k)=>l.indexOf(x)!==k);if(i<0)break;delRow(i);n++}say(n?n+" duplicates removed":"No duplicates")})},
()=>{rm=el("input");rm.type="text";rm.placeholder="Text to remove, e.g. dim";rm.setAttribute("aria-label","Remove items containing");G.list.append(rm);btn("list","Remove matching","rmm",()=>{const t=rm.value.trim().toLowerCase();if(!t)return say("Type some text first");let n=0;for(let i=names().length-1;i>=0;i--)if(names()[i].toLowerCase().includes(t)){delRow(i);n++}say(n+" removed")})},
()=>{btn("list","Keep only matching","keepm",()=>{const t=rm.value.trim().toLowerCase();if(!t)return say("Type some text first");let n=0;for(let i=names().length-1;i>=0;i--)if(!names()[i].toLowerCase().includes(t)){delRow(i);n++}say(n+" removed")})},
()=>{btn("list","Clear list","clear",()=>{if(names().length&&!confirm("Clear the whole list?"))return;clickReal("[data-x=tlClear8]")})},
()=>{btn("list","Copy names","cpn",()=>copy(names().join("\n")||"(empty)"))},
()=>{btn("list","Save names","svn",()=>download(names().join("\n"),"tab-list.txt","text/plain"))},
()=>{group("lay","Layout",false,"b")},
()=>{ti=el("input");ti.type="text";ti.placeholder="Title";ti.setAttribute("aria-label","Tab title");ti.oninput=ev=>{ev.stopPropagation();const r=opt("title");if(r)fire(r,ti.value)};G.lay.append(ti);repeat.push(()=>{const r=opt("title");if(r&&document.activeElement!==ti&&ti.value!==r.value)ti.value=r.value})},
()=>{chips("lay","val")},
()=>{chips("lay","dir")},
()=>{chips("lay","sep")},
()=>{chips("lay","keys")},
()=>{tb=el("input");tb.type="number";tb.min=30;tb.max=300;tb.setAttribute("aria-label","Tempo in BPM");tb.onchange=ev=>{ev.stopPropagation();const r=opt("bpm");if(r)fire(r,tb.value)};tb.oninput=ev=>ev.stopPropagation();G.lay.append(tb);[60,80,100,120].forEach(v=>btn("lay",v+" BPM","bp"+v,()=>{const r=opt("bpm");if(r)fire(r,String(v))}));repeat.push(()=>{const r=opt("bpm");if(r&&document.activeElement!==tb&&tb.value!==r.value)tb.value=r.value})},
()=>{group("exp","Export",true,"b")},
()=>{[["txt","ASCII tab (.txt)"],["gp5","Guitar Pro (.gp5)"],["ptb","Power Tab (.ptb)"],["mid","MIDI (.mid)"]].forEach(([f,t])=>btn("exp",t,"ex-"+f,()=>{if(!names().length)return say("Add something to the list first");clickReal("[data-x=tlEx8][data-f="+f+"],[data-x=tlEx8][data-k="+f+"]")}))},
()=>{btn("exp","📋 Copy the tab","cptab",()=>{const p=real(".x8pre");p&&p.textContent?copy(p.textContent):say("Add something to the list first")})},
()=>{btn("exp","Save preview as text","svp",()=>{const p=real(".x8pre");p&&p.textContent?download(p.textContent,"tab-preview.txt","text/plain"):say("Add something to the list first")})},
()=>{line("exp",()=>{const p=real(".x8pre");if(!p||!p.textContent)return "";const t=p.textContent;return t.split("\n").length+" lines, "+t.length+" characters"})},
()=>{btn("exp","Show the preview","pv",()=>{const p=real(".x8pre");p?p.scrollIntoView({block:"start",behavior:"smooth"}):say("Add something first")})},
()=>{group("mine","My layouts",false,"b")},
()=>{nm=el("input");nm.type="text";nm.placeholder="Name, e.g. Slow practice";nm.setAttribute("aria-label","Layout name");G.mine.append(nm);btn("mine","Save as…","savenm",()=>{const n=nm.value.trim();if(!n)return say("Type a name first");o.sets[n]=snap();save();nm.value="";say("Saved “"+n+"”")})},
()=>{ls=el("select");ls.setAttribute("aria-label","Saved layouts");G.mine.append(ls);btn("mine","Use","loadnm",()=>{const s=o.sets[ls.value];if(!s)return say("Pick a saved layout");Object.entries(s).forEach(([k,v])=>{const r=opt(k);if(r)fire(r,v)});say("Using “"+ls.value+"”")});btn("mine","Delete","delnm",()=>{if(ls.value&&confirm("Delete “"+ls.value+"”?")){delete o.sets[ls.value];save()}});repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(ls.dataset.k!==k){ls.dataset.k=k;ls.replaceChildren(...Object.keys(o.sets).map(n=>new Option(n,n)))}})},
()=>{btn("mine","Save to file","file",()=>download(JSON.stringify(o.sets,null,1),"tab-layouts.json","application/json"));const f=el("input","mrg-gone");f.type="file";f.accept=".json";G.mine.append(f);btn("mine","Load from file","loadf",()=>f.click());f.onchange=ev=>{ev.stopPropagation();const x=f.files[0];if(x)x.text().then(t=>{const d=JSON.parse(t);if(!d||typeof d!=="object")throw 0;Object.assign(o.sets,d);save();say("Layouts loaded")}).catch(()=>say("That file is not a layouts file"))}},
()=>{group("help","Help",false,"b")},
()=>{G.help.append(el("p","","Build a list of exercises: scales, chords, intervals and patterns. Each one becomes a short piece of tab. Then choose a file type to export."))},
()=>{G.help.append(el("p","","ASCII is plain text you can paste anywhere. Guitar Pro and Power Tab open in those programs. MIDI opens in any music software."))},
()=>{G.help.append(el("p","","Undo last add removes whatever your last tap added. Sort and Reverse reorder the list. Nothing is saved until you export."))},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey)return;const k=ev.key.toLowerCase();if(ev.key==="/"){ev.preventDefault();const s=pn.querySelector("input[type=search]");s&&s.focus()}if(k==="u")q("undoadd").click();if(k==="e")q("cptab").click()})},
()=>{const ks_=el("ul");[["/","Search scales"],["U","Undo the last add"],["E","Copy the tab"]].forEach(([k,t])=>ks_.append(el("li","",k+": "+t)));G.help.append(ks_)},
()=>{btn("help","Reset panel settings","reset",()=>{o.sets={};o.mark=null;save();say("Panel settings reset")})},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>{const n=names().length;txt(bd,n?" · "+n+" items":"")})},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{["val","dir","sep","keys"].forEach(k=>{const s=opt(k),w=pn.querySelector("[data-g="+k+"]");if(s&&w)[...w.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.v===s.value)))})})},
()=>{repeat.push(()=>{const n=names().length;if(lastN!==null&&n!==lastN)say(n+(n===1?" item":" items")+" in the list");lastN=n})},
()=>{line("exp",()=>{const p=real(".x8pre");if(!p||!p.textContent)return "";const l=p.textContent.split("\n").length;return "About "+Math.ceil(l/55)+" printed pages"})},
()=>{repeat.push(()=>{const e=!names().length;pn.querySelectorAll("[data-m^=ex-],[data-m=cptab],[data-m=svp]").forEach(b=>{if(b.disabled!==e)b.disabled=e})})},
()=>{btn("list","Shuffle","shuf",()=>{const n=names().length;for(let t=0;t<n-1;t++){const k=t+Math.floor(Math.random()*(n-t));for(let i=k;i>t;i--)moveUp(i)}})},
()=>{btn("lay","−5 BPM","bm5",()=>{const r=opt("bpm");if(r)fire(r,String(Math.max(30,(+r.value||100)-5)))});btn("lay","+5 BPM","bp5",()=>{const r=opt("bpm");if(r)fire(r,String(Math.min(300,(+r.value||100)+5)))})},
()=>{btn("lay","Default layout","deflay",()=>{const d={title:"",bpm:"100"};Object.entries(d).forEach(([k,v])=>{const r=opt(k);if(r)fire(r,v)});["val","dir","sep","keys"].forEach(k=>{const r=opt(k);if(r)fire(r,r.options[0].value)});say("Default layout restored")})},
()=>{btn("lay","Title from first item","tfirst",()=>{const r=opt("title"),n=names()[0];if(r&&n)fire(r,n);else say("Add something to the list first")})},
()=>{btn("lay","Add today’s date to the title","tdate",()=>{const r=opt("title");if(r)fire(r,((r.value||"Exercises")+" "+new Date().toISOString().slice(0,10)).trim())})},
()=>{btn("exp","Export all four","all4",()=>{if(!names().length)return say("Add something to the list first");["txt","gp5","ptb","mid"].forEach((f,i)=>setTimeout(()=>clickReal("[data-x=tlEx8][data-f="+f+"],[data-x=tlEx8][data-k="+f+"]"),i*700));say("Writing four files…")})},
()=>{btn("exp","Copy as code block","cpcb",()=>{const p=real(".x8pre");p&&p.textContent?copy("```\n"+p.textContent+"\n```"):say("Add something to the list first")})},
()=>{tog("exp","Wrap long lines","wrap","wrap")},
()=>{tog("exp","Larger preview","bigpre","bigpre")},
()=>{line("list",()=>{const l=names();if(!l.length)return "";const ch=l.filter(x=>/\(/.test(x)).length;return ch+" chords or shapes, "+(l.length-ch)+" scales and others"})},
()=>{btn("list","⇧ Top of the tool","totop",()=>card.scrollIntoView({block:"start",behavior:"smooth"}))},
()=>{repeat.push(()=>{const p=real(".x8pre");if(!p)return;p.classList.toggle("mrg-wrap",!!o.wrap);p.classList.toggle("mrg-bigpre",!!o.bigpre)})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('tabx8q step',i+1,e)}});
  pn.prepend(msg);card.querySelector('#tabx8Body').before(pn);
  card.addEventListener('click',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},700);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
