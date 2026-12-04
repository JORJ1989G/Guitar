/* Section 35: In-depth Testing. Each step is one numbered improvement; the quick strip drives the page inside the card's frame. */
(()=>{
 const KEY='st_page_testing_v1';
 const card=()=>document.getElementById('pg_testing');
 const fr=()=>{const c=card();return c?c.querySelector('iframe.pgfr'):null};
 const fd=()=>{try{const f=fr();const d=f&&f.contentDocument;return d&&d.body&&d.getElementById('testing-pages')&&d.getElementById('testing-pages').children.length?d:null}catch(e){return null}};
 const fw=()=>{try{const f=fr();return fd()?f.contentWindow:null}catch(e){return null}};
 const fq=s=>{const d=fd();return d?d.querySelector(s):null};
 const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 const DEF=()=>({open:{},q:'',prog:'all',src:'all',mp:'',h:750,z:1,sbig:false,scompact:false,shc:false,noexp:false,col:false,cmp:false,big:false,nohead:false,phc:false,nointro:false,sets:{},hist:[]});
 let o=DEF();try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.testing')||'{}'))}catch(e){}
 const save=()=>{try{localStorage.setItem('mrg.testing',JSON.stringify(o))}catch(e){}if(cur)cur.later()};
 let cur=null,keyFn=null,lastMsg='';
 const tt=document.getElementById('x_toast');if(tt)new MutationObserver(()=>{const v=tt.textContent.trim();if(v)lastMsg=v}).observe(tt,{childList:true,characterData:true,subtree:true});
 const pages=()=>{const d=fd();return d?[...d.querySelectorAll('#testing-pages>details.test-page')]:[]};
 const pname=d=>{const s=d.querySelector('.test-page-title strong');return s?s.textContent.trim():'?'};
 const pfile=d=>{const s=d.querySelector('.test-page-title small');return s?s.textContent.trim():''};
 const badge=d=>{const s=d.querySelector('.test-page-badge');return s?s.textContent:''};
 const prog=d=>{const m=/(\d+)\/(\d+) manual/.exec(badge(d));return m?[+m[1],+m[2]]:[0,0]};
 const vis=d=>!d.classList.contains('mrg-hide')&&!d.hidden;
 const stepsOf=d=>[...d.querySelectorAll('.test-step')];
 const openSteps=()=>pages().filter(d=>d.open).flatMap(stepsOf);
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 async function ensure(d){if(!d.querySelector('.test-page-content')){d.open=true;for(let i=0;i<20&&!d.querySelector('.test-page-content');i++)await sleep(40)}else if(!d.open)d.open=true}
 const ffire=(n,v)=>{const w=fw()||(fr()&&fr().contentWindow);if(!w)return;n.value=v;n.dispatchEvent(new w.Event('input',{bubbles:true}));n.dispatchEvent(new w.Event('change',{bubbles:true}))};
 function setStep(li,r){const s=li.querySelector('select');if(s&&s.value!==r)ffire(s,r)}
 const stepText=li=>{const p=li.querySelector('div>p');return p?p.textContent.trim():''};
 const stepExp=li=>{const p=li.querySelector('.test-expected');return p?p.textContent.replace(/^Expected:\s*/,'').trim():''};
 const stepNote=li=>{const t=li.querySelector('textarea');return t?t.value.trim():''};
 const snap=()=>({q:o.q,prog:o.prog,src:o.src,noexp:o.noexp,col:o.col,cmp:o.cmp,big:o.big,nohead:o.nohead,phc:o.phc,nointro:o.nointro});
 function build(){
  const c=card(),body=c.querySelector('.pgbody');
  const pn=el('div','mrg-es'),msg=el('p','mrg-msg'),G={},repeat=[],lines=[];msg.setAttribute('role','status');
  let m,t,fi,fb,pr,sr,jl,ml,im,vl,vn,keys=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const hist=l=>{if(!l)return;o.hist.unshift(l);o.hist=o.hist.slice(0,8);try{localStorage.setItem('mrg.testing',JSON.stringify(o))}catch(e){}};
  const clickCard=s=>{const x=c.querySelector(s);x?x.click():say('That button is not here')};
  const fclick=s=>{const x=fq(s);if(x)x.click();else say(fd()?'That control is not on the page':'The page is not loaded yet')};
  async function goPage(d){await ensure(d);d.scrollIntoView({behavior:'smooth',block:'start'})}
  function stepPage(k){const P=pages().filter(vis);if(!P.length)return say('The page is not loaded yet');const w=fw(),y=w.scrollY+80,top=x=>x.getBoundingClientRect().top+w.scrollY;const d=k>0?P.find(x=>top(x)>y+4):[...P].reverse().find(x=>top(x)<y-4);if(d)goPage(d);else say(k>0?'That is the last page':'That is the first page')}
  async function openAll(on){const P=pages().filter(vis);for(const d of P){if(on)await ensure(d);else d.open=false}say(on?'Opened '+P.length+' pages':'Closed all pages')}
  async function nextStep(r){const w=fw();if(!w)return say('The page is not loaded yet');let L=openSteps().filter(x=>(x.dataset.result||'untested')===r);if(!L.length&&r==='untested'){const d=pages().filter(vis).find(x=>{const p=prog(x);return p[0]<p[1]&&!x.open});if(d){await ensure(d);L=stepsOf(d).filter(x=>(x.dataset.result||'untested')===r)}}if(!L.length)return say('No '+(r==='untested'?'untested':r)+' step in the open pages');const y=w.scrollY+120;const x=L.find(s=>s.getBoundingClientRect().top+w.scrollY>y)||L[0];x.scrollIntoView({behavior:'smooth',block:'center'});x.classList.add('mrg-hl');setTimeout(()=>x.classList.remove('mrg-hl'),2500)}
  async function markPage(r){const d=pages()[+ml.value];if(!d)return say('Choose a page first');await ensure(d);const S=stepsOf(d);if(r!=='pass'&&r!=='untested'&&!confirm('Mark all '+S.length+' steps of '+pname(d)+' as '+r+'?'))return;S.forEach(x=>setStep(x,r));say(pname(d)+': '+S.length+' steps set to '+r)}
  async function collect(){const P=pages(),was=P.map(d=>d.open);for(const d of P)await ensure(d);const rows=[];P.forEach(d=>stepsOf(d).forEach((li,i)=>rows.push({page:pname(d),file:pfile(d),n:i+1,text:stepText(li),exp:stepExp(li),res:li.dataset.result||'untested',note:stepNote(li)})));P.forEach((d,i)=>{if(!was[i])d.open=false});return rows}
  async function report(kinds){const rows=(await collect()).filter(r=>kinds.includes(r.res));if(!rows.length)return 'Nothing to report';let last='';return rows.map(r=>{const h=r.page!==last?(last?'\n':'')+r.page+' ('+r.file+')\n':'';last=r.page;return h+'  Step '+r.n+' ['+r.res+']: '+r.text+(r.exp?'\n    Expected: '+r.exp:'')+(r.note?'\n    Note: '+r.note:'')}).join('\n')}
  async function reportCsv(){const q=v=>'"'+String(v).replace(/"/g,'""')+'"';return 'Page,File,Step,Result,Action,Expected,Note\n'+(await collect()).map(r=>[r.page,r.file,r.n,r.res,r.text,r.exp,r.note].map(q).join(',')).join('\n')}
  function findIt(back){const w=fw();if(!w)return say('The page is not loaded yet');const q=fb.value.trim();if(!q)return say('Type what to find');if(!w.find(q,false,back,true))say('Not found: '+q)}
  function applyFrame(){const f=fr();if(!f)return;const h=o.h?o.h+'px':Math.max(360,innerHeight-140)+'px';if(f.style.height!==h)f.style.height=h;const d=fd();if(d){const z=String(o.z||1);if(d.body.style.zoom!==z)d.body.style.zoom=z}}
  function applyStyle(){const d=fd();if(!d)return;let s=d.getElementById('mrg-s35');if(!s){s=d.createElement('style');s.id='mrg-s35';d.head.append(s)}const r=['.mrg-hide{display:none!important}.mrg-hl{outline:3px solid #f90!important;outline-offset:3px}'];if(o.noexp)r.push('.test-expected{display:none!important}');if(o.col)r.push('.test-step[data-result=pass]{background:rgba(40,160,70,.18)!important}.test-step[data-result=fail]{background:rgba(220,50,50,.22)!important}.test-step[data-result=blocked]{background:rgba(240,170,0,.22)!important}');if(o.cmp)r.push('.test-step{padding:4px 8px!important}.test-step p{margin:2px 0!important}');if(o.big)r.push('body{font-size:125%}');if(o.nohead)r.push('.top-header{display:none!important}');if(o.phc)r.push('body{background:#000!important;color:#fff!important}.test-page,.test-step{background:#000!important;color:#fff!important}a{color:#ff0!important}');if(o.nointro)r.push('.testing-intro,.testing-scope{display:none!important}');const v=r.join('');if(s.textContent!==v)s.textContent=v}
  function applyFilter(){const P=pages();P.forEach(d=>{const p=prog(d),b=badge(d);let ok=true;if(o.prog==='none')ok=p[0]===0;else if(o.prog==='part')ok=p[0]>0&&p[0]<p[1];else if(o.prog==='done')ok=p[1]>0&&p[0]>=p[1];if(o.src==='no')ok=ok&&/not checked/i.test(b);if(o.src==='yes')ok=ok&&!/not checked/i.test(b);if(d.classList.contains('mrg-hide')===ok)d.classList.toggle('mrg-hide',!ok)})}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  function group(k,title,open,where){if(where==='a'){const b=el('div','mrg-body');pn.append(b);G[k]=b;return}const d=el('details'),b=el('div','mrg-body');d.open=open;d.append(el('summary','',title),b);pn.append(d);G[k]=b}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn,need){const x=el('button','',label);x.type='button';x.dataset.m=k;if(need)x.dataset.need='1';x.onclick=ev=>{ev.stopPropagation();hist(label.replace(/^[^\w]+/,'').trim());fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const x=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(x,'aria-pressed',String(!!o[key])));return x}
  const togP=tog;
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('testing',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
()=>{group("main","Quick controls",true,"a")},
()=>{btn("main","↻ Reload","rl",()=>clickCard("[data-x=pgReload]"));btn("main","⛶ Full screen","fs",()=>clickCard("[data-x=pgFull]"));btn("main","⚙ Page lab 2","lab",()=>{const x=[...card().querySelectorAll(".pgbar button")].find(n=>/Page lab/.test(n.textContent));x?x.click():say("Page lab is not available")})},
()=>{line("main",()=>{const n=fq("#testing-overview");return fd()?(n&&n.textContent.trim())||"No progress yet":"The page is not loaded yet – open this card and wait a moment"})},
()=>{line("main",()=>{const P=pages();if(!P.length)return "";const v=P.filter(vis).length;return v+" of "+P.length+" pages shown · "+P.filter(d=>d.open).length+" open"})},
()=>{fi=el("input");fi.type="search";fi.placeholder="Find a page";fi.setAttribute("aria-label","Find a page");fi.value=o.q||"";fi.oninput=ev=>{ev.stopPropagation();o.q=fi.value;const s=fq("#test-search");if(s)ffire(s,fi.value);save()};fi.onkeydown=ev=>ev.stopPropagation();G.main.append(fi)},
()=>{btn("main","Clear filters","cf",()=>{o.q="";fi.value="";o.prog="all";o.src="all";const s=fq("#test-search");if(s)ffire(s,"");save()})},
()=>{pr=el("div","mrg-cat");pr.setAttribute("role","group");pr.setAttribute("aria-label","Progress");G.main.append(pr);[["all","All pages"],["none","Not started"],["part","Partly passed"],["done","All passed"]].forEach(([k,t])=>{const b=el("button","",t);b.type="button";b.dataset.k=k;b.onclick=ev=>{ev.stopPropagation();o.prog=k;save()};pr.append(b)});repeat.push(()=>[...pr.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.k===o.prog))))},
()=>{sr=el("div","mrg-cat");sr.setAttribute("role","group");sr.setAttribute("aria-label","Source check");G.main.append(sr);[["all","Any source status"],["no","Source not checked"],["yes","Source checked"]].forEach(([k,t])=>{const b=el("button","",t);b.type="button";b.dataset.k=k;b.onclick=ev=>{ev.stopPropagation();o.src=k;save()};sr.append(b)});repeat.push(()=>[...sr.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.k===o.src))))},
()=>{jl=el("select");jl.setAttribute("aria-label","Jump to a page");G.main.append(jl);jl.onchange=ev=>{ev.stopPropagation();const d=pages()[+jl.value];if(d)goPage(d);jl.value=""};repeat.push(()=>{const P=pages();const k=P.map(pname).join("|");if(jl.dataset.k!==k){jl.dataset.k=k;jl.replaceChildren(...[el("option","","Jump to a page…")].concat(P.map((d,i)=>{const x=el("option","",pname(d));x.value=String(i);return x})));jl.firstChild.value=""}})},
()=>{btn("main","◀ Previous page","pp",()=>stepPage(-1),1);btn("main","Next page ▶","np",()=>stepPage(1),1)},
()=>{btn("main","Open all shown","oa",()=>openAll(true),1);btn("main","Close all","ca",()=>openAll(false),1)},
()=>{btn("main","▶ Run source checks","src",()=>fclick("#run-source-checks"),1)},
()=>{btn("main","Next untested step","nu",()=>nextStep("untested"),1)},
()=>{btn("main","Next failed step","nf",()=>nextStep("fail"),1)},
()=>{btn("main","Next blocked step","nb",()=>nextStep("blocked"),1)},
()=>{line("main",()=>{const S=openSteps();if(!S.length)return "Open a page to count its steps";const c={};S.forEach(x=>{const r=x.dataset.result||"untested";c[r]=(c[r]||0)+1});return "Open pages: "+["pass","fail","blocked","untested"].map(k=>(c[k]||0)+" "+k).join(" · ")})},
()=>{fb=el("input");fb.type="search";fb.placeholder="Find text in the page";fb.setAttribute("aria-label","Find text in the page");fb.onkeydown=ev=>{ev.stopPropagation();if(ev.key==="Enter"){ev.preventDefault();findIt(ev.shiftKey)}};G.main.append(fb);btn("main","Find next","fnx",()=>findIt(false),1);btn("main","Find previous","fpv",()=>findIt(true),1)},
()=>{btn("main","A−","zo",()=>{o.z=Math.max(.5,+((o.z||1)-.1).toFixed(2));save()},1);btn("main","A+","zi",()=>{o.z=Math.min(2,+((o.z||1)+.1).toFixed(2));save()},1);btn("main","Zoom 100%","zr",()=>{o.z=1;save()},1)},
()=>{[["Short",500],["Medium",750],["Tall",1000],["Fit window",0]].forEach(([t,h])=>btn("main","Height: "+t,"h"+h,()=>{o.h=h;save()}))},
()=>{repeat.push(applyFrame)},
()=>{btn("main","⇈ Page top","top",()=>{const w=fw();w&&w.scrollTo({top:0,behavior:"smooth"})},1);btn("main","⇊ Page bottom","bot",()=>{const w=fw(),d=fd();w&&d&&w.scrollTo({top:d.documentElement.scrollHeight,behavior:"smooth"})},1)},
()=>{btn("main","🖨 Print the page","print",()=>{const w=fw();w?w.print():say("Page not loaded")},1)},
()=>{repeat.push(()=>{const s=card().querySelector("summary");if(!s)return;let b=s.querySelector(".mrg-badge");if(!b){b=el("span","mrg-badge");s.append(b)}const P=pages();let a=0,t=0;P.forEach(d=>{const p=prog(d);a+=p[0];t+=p[1]});txt(b,P.length?" · "+a+"/"+t+" passed":"")})},
()=>{group("mark","Mark steps",true,"b")},
()=>{ml=el("select");ml.setAttribute("aria-label","Page to mark");G.mark.append(ml);repeat.push(()=>{const P=pages();const k=P.map(pname).join("|");if(ml.dataset.k!==k){ml.dataset.k=k;ml.replaceChildren(...P.map((d,i)=>{const x=el("option","",pname(d));x.value=String(i);return x}));if(o.mp&&+o.mp<P.length)ml.value=o.mp}});ml.onchange=ev=>{ev.stopPropagation();o.mp=ml.value;save()}},
()=>{btn("mark","All pass","mpass",()=>markPage("pass"),1)},
()=>{btn("mark","All fail","mfail",()=>markPage("fail"),1)},
()=>{btn("mark","All blocked","mblock",()=>markPage("blocked"),1)},
()=>{btn("mark","Reset page","mreset",()=>markPage("untested"),1)},
()=>{[["pass","Open pages: all pass"],["untested","Open pages: reset"]].forEach(([r,t])=>btn("mark",t,"mo"+r,()=>{const S=openSteps();if(!S.length)return say("Open a page first");if(confirm("Set "+S.length+" steps to “"+r+"”?")){S.forEach(x=>setStep(x,r));say("Done")}},1))},
()=>{btn("mark","Open that page","op",()=>{const d=pages()[+ml.value];const a=d&&d.querySelector(".test-page-link");a?window.open(a.href,"_blank","noopener"):say("Open the page first, then try again")},1)},
()=>{btn("mark","Check that page’s source","chp",async()=>{const d=pages()[+ml.value];if(!d)return;await ensure(d);const b=d.querySelector(".test-page-actions button");b?b.click():say("No source check button")},1)},
()=>{btn("mark","Copy that page’s prompt","cpp",async()=>{const d=pages()[+ml.value];if(!d)return;await ensure(d);const b=[...d.querySelectorAll("button")].find(x=>/Copy feedback prompt/.test(x.textContent));b?b.click():say("No prompt button")},1)},
()=>{line("mark",()=>{const d=pages()[+ml.value];if(!d)return "";const p=prog(d);return pname(d)+" – "+p[0]+" of "+p[1]+" steps passed"})},
()=>{group("rep","Report",false,"b")},
()=>{btn("rep","Copy problems","cpr",async()=>{const t=await report(["fail","blocked"]);copy(t)},1)},
()=>{btn("rep","Copy full report","cfr",async()=>{copy(await report(["pass","fail","blocked","untested"]))},1)},
()=>{btn("rep","Save problems","spr",async()=>download(await report(["fail","blocked"]),"test-problems.txt","text/plain"),1)},
()=>{btn("rep","Save as CSV","scv",async()=>download(await reportCsv(),"test-results.csv","text/csv"),1)},
()=>{btn("rep","Back up results","bk",()=>{const v=localStorage.getItem(KEY);v?download(v,"test-results-backup.json","application/json"):say("No results saved yet")})},
()=>{im=el("input");im.type="file";im.accept=".json,application/json";im.className="mrg-gone";im.onchange=async()=>{const f=im.files[0];im.value="";if(!f)return;try{const t=await f.text();JSON.parse(t);if(!confirm("Replace your test results with this file?"))return;localStorage.setItem(KEY,t);clickCard("[data-x=pgReload]");say("Results restored")}catch(e){say("That file is not a results backup")}};G.rep.append(im);btn("rep","Restore backup…","rs",()=>im.click())},
()=>{btn("rep","Erase all results","er",()=>{if(!localStorage.getItem(KEY))return say("No results saved yet");if(confirm("Erase ALL test results and notes on this device?")){localStorage.removeItem(KEY);clickCard("[data-x=pgReload]");say("Results erased")}})},
()=>{G.rep.append(el("p","mrg-hint","Results and notes stay in this browser. Back them up before clearing browser data. Reports open every page to read its steps, so they take a moment."))},
()=>{group("look","Look",false,"b")},
()=>{togP("look","Hide expected text","pexp","noexp")},
()=>{togP("look","Colour the steps","pcol","col")},
()=>{togP("look","Compact steps","pcmp","cmp")},
()=>{togP("look","Larger text","pbig","big")},
()=>{togP("look","Hide the header","phead","nohead")},
()=>{togP("look","High contrast page","phc","phc")},
()=>{togP("look","Hide intro notes","pintro","nointro")},
()=>{repeat.push(applyStyle)},
()=>{tog("look","Large buttons","sbig","sbig");tog("look","Compact strip","scompact","scompact");tog("look","High contrast strip","shc","shc");btn("look","Reset the look","rlook",()=>{["sbig","scompact","shc","noexp","col","cmp","big","nohead","phc","nointro"].forEach(k=>o[k]=false);save()})},
()=>{repeat.push(()=>{[["sbig","big"],["scompact","compact"],["shc","hc"]].forEach(([k,c])=>pn.classList.toggle("mrg-"+c,!!o[k]))})},
()=>{group("sets","Saved views",false,"b");vl=el("select");vl.setAttribute("aria-label","Saved views");G.sets.append(vl);repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(vl.dataset.k!==k){vl.dataset.k=k;vl.replaceChildren(...Object.keys(o.sets).map(n=>{const x=el("option","",n);x.value=n;return x}));if(!k){const x=el("option","","No saved views yet");x.value="";vl.append(x)}}})},
()=>{vn=el("input");vn.type="text";vn.placeholder="Name for this view";vn.setAttribute("aria-label","Name for this view");vn.onkeydown=ev=>ev.stopPropagation();G.sets.append(vn);btn("sets","Save view","vsv",()=>{const n=vn.value.trim()||"View "+(Object.keys(o.sets).length+1);o.sets[n]=snap();save();vn.value="";say("Saved “"+n+"”")})},
()=>{btn("sets","Apply view","vap",()=>{const r=o.sets[vl.value];if(!r)return say("Choose a saved view first");Object.assign(o,r);fi.value=o.q||"";const s=fq("#test-search");if(s)ffire(s,o.q||"");save();say("View applied")});btn("sets","Delete view","vdl",()=>{const n=vl.value;if(n&&confirm("Delete “"+n+"”?")){delete o.sets[n];save()}})},
()=>{line("sets",()=>o.hist.length?"Recent: "+o.hist.slice(0,6).join(" · "):"")},
()=>{group("help","Help",false,"b");G.help.append(el("p","","In-depth Testing lists a manual test script for each page of the site. Open a page, follow its steps and set each result."));G.help.append(el("p","","This strip filters the pages, jumps to the next step that needs attention and copies a report of what failed."))},
()=>{keys=ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey||ev.altKey)return;if(ev.key==="/"){ev.preventDefault();fi.focus()}else if(ev.key==="n")nextStep("untested");else if(ev.key==="f")nextStep("fail");else if(ev.key==="[")stepPage(-1);else if(ev.key==="]")stepPage(1)};const ul=el("ul");[["/","Find a page"],["n","Next untested step"],["f","Next failed step"],["[ and ]","Previous or next page"]].forEach(([k,t])=>ul.append(el("li","",k+": "+t)));G.help.append(ul)},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{const ok=!!fd();pn.querySelectorAll("button[data-need]").forEach(b=>{if(b.disabled===ok)b.disabled=!ok})})},
()=>{repeat.push(applyFilter)},
()=>{line("main",()=>lastMsg?"Last: "+lastMsg:"")},
()=>{btn("help","Reset strip settings","reset",()=>{if(confirm("Forget the filters, saved views and looks of this strip? Your test results are not touched.")){const keep={open:o.open};Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,DEF(),keep);fi.value="";save();say("Strip settings reset")}})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('testing step',i+1,e)}});
  pn.prepend(msg);body.before(pn);
  keyFn=keys;cur={pn,run,later};run()
 }
 function check(){const c=card();if(!c||!c.querySelector('.pgbody')||c.querySelector('.mrg-es'))return;try{build()}catch(e){console.warn('testing build',e)}}
 function start(){setInterval(()=>{check();const c=card();if(c&&c.open&&cur&&cur.pn.isConnected)cur.run()},600);
  document.addEventListener('keydown',ev=>{const c=card();if(c&&c.open&&cur&&cur.pn.isConnected&&keyFn&&!ev.defaultPrevented&&fd())keyFn(ev)})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
