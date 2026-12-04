/* Section 36: About. Each step is one numbered improvement; the quick strip drives the page inside the card's frame. */
(()=>{
 const card=()=>document.getElementById('pg_about');
 const fr=()=>{const c=card();return c?c.querySelector('iframe.pgfr'):null};
 const fd=()=>{try{const f=fr();const d=f&&f.contentDocument;return d&&d.body&&d.querySelector('.feature-category')?d:null}catch(e){return null}};
 const fw=()=>{try{const f=fr();return fd()?f.contentWindow:null}catch(e){return null}};
 const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 const DEF=()=>({open:{},q:'',part:'all',starOnly:false,area:0,pick:'',page:'',fav:[],tried:[],h:750,z:1,big:false,compact:false,hc:false,pbig:false,nopath:false,cols:false,nohead:false,phc:false,noassets:false,sort:false,sets:{},hist:[]});
 let o=DEF();try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.about')||'{}'))}catch(e){}
 const keep=()=>{try{localStorage.setItem('mrg.about',JSON.stringify(o))}catch(e){}};
 const save=()=>{keep();if(cur)cur.later()};
 let cur=null,keyFn=null,lastMsg='';
 const tt=document.getElementById('x_toast');if(tt)new MutationObserver(()=>{const v=tt.textContent.trim();if(v)lastMsg=v}).observe(tt,{childList:true,characterData:true,subtree:true});
 const all=s=>{const d=fd();return d?[...d.querySelectorAll(s)]:[]};
 const meta=()=>{const w=window.__fretlab;return (w&&w.PG18_META)||[]};
 const areas=()=>all('.feature-category');
 const feats=()=>all('.feature-category .feature-list li');
 const pages=()=>all('#page-catalog article.catalog-record');
 const assets=()=>all('#asset-catalog article.catalog-record');
 const areaName=a=>{const h=a.querySelector('h2');return h?h.textContent.trim():''};
 const featName=li=>{const s=li.querySelector('strong');return (s||li).textContent.replace(/\s*✓$/,'').trim()};
 const featPath=li=>{const s=li.querySelector('.path');return s?s.textContent.trim():''};
 const pageName=r=>{const a=r.querySelector('.catalog-identity a');return a?a.textContent.trim():''};
 const pageFile=r=>{const c=r.querySelector('.catalog-identity code');return c?c.textContent.trim():''};
 const pageCaps=r=>[...r.querySelectorAll('.catalog-capabilities li')].map(x=>x.textContent.trim());
 const pageUrl=r=>{const a=r.querySelector('.catalog-identity a');return a?a.href:''};
 const keyOf=r=>{const f=pageFile(r);const m=meta().find(x=>x.file===f);return m?m.key:''};
 const vis=n=>n.style.display!=='none';
 const featLine=li=>{const p=featPath(li);return featName(li)+(p?' – '+p:'')};
 const asText=L=>L.map(featLine).join('\n')||'No features';
 const csv=v=>'"'+String(v).replace(/"/g,'""')+'"';
 const asCsv=()=>'Area,Feature,Where to find it\n'+feats().map(li=>[areaName(li.closest('.feature-category')),featName(li),featPath(li)].map(csv).join(',')).join('\n');
 const asMd=()=>areas().map(a=>'## '+areaName(a)+'\n\n'+[...a.querySelectorAll('.feature-list li')].map(li=>'- **'+featName(li)+'**'+(featPath(li)?' – '+featPath(li):'')).join('\n')).join('\n\n');
 const pagesCsv=()=>'Group,Page,File,Capabilities\n'+pages().map(r=>{const g=r.closest('.catalog-group');const s=g&&g.querySelector('summary');return [s?s.textContent.replace(/\s*\(\d+\)\s*$/,'').trim():'',pageName(r),pageFile(r),pageCaps(r).join(' | ')].map(csv).join(',')}).join('\n');
 const assetsText=()=>all('#asset-catalog .catalog-group').map(g=>{const s=g.querySelector('summary');return (s?s.textContent.trim():'Files')+'\n'+[...g.querySelectorAll('.catalog-identity a')].map(a=>'  '+a.textContent.trim()).join('\n')}).join('\n\n')||'No files';
 function openCard(k){const c=document.getElementById('pg_'+k);if(!c)return false;c.open=true;c.scrollIntoView({behavior:'smooth',block:'start'});return true}
 const snap=()=>({q:o.q,part:o.part,starOnly:o.starOnly,pbig:o.pbig,nopath:o.nopath,cols:o.cols,nohead:o.nohead,phc:o.phc,noassets:o.noassets,sort:o.sort});
 function build(){
  const c=card(),body=c.querySelector('.pgbody');
  const pn=el('div','mrg-es'),msg=el('p','mrg-msg'),G={},repeat=[],lines=[];msg.setAttribute('role','status');
  let m,t,fi,fb,pc,jl,al,fl,pl,sb,tb,stw,vl,vn,keys=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const hist=l=>{if(!l)return;o.hist.unshift(l);o.hist=o.hist.slice(0,8);keep()};
  const clickCard=s=>{const x=c.querySelector(s);x?x.click():say('That button is not here')};
  const areaFeats=()=>{const a=areas()[+al.value||0];return a?[...a.querySelectorAll('.feature-list li')]:[]};
  const chosen=()=>areaFeats()[+fl.value||0]||null;
  const chosenPage=()=>pages()[+pl.value||0]||null;
  function reveal(n){let p=n.parentElement;while(p){if(p.tagName==='DETAILS'&&!p.open)p.open=true;p=p.parentElement}}
  function flash(n){if(!n)return say('Choose one first');if(!vis(n)||(n.closest('.feature-category,.catalog-group,section')&&!n.offsetParent)){o.q='';o.part='all';o.starOnly=false;fi.value='';applyFilter()}reveal(n);n.scrollIntoView({behavior:'smooth',block:'center'});n.classList.add('mrg-hl');setTimeout(()=>n.classList.remove('mrg-hl'),2500)}
  function pick(li){const A=areas(),a=li.closest('.feature-category');al.value=String(A.indexOf(a));o.area=+al.value;fillFeats(true);fl.value=String([...a.querySelectorAll('.feature-list li')].indexOf(li));o.pick=fl.value;keep()}
  function stops(){const d=fd();if(!d)return [];return [d.getElementById('page-catalog'),...areas(),d.getElementById('asset-catalog')].filter(x=>x&&x.offsetParent)}
  function stepArea(dir){const S=stops(),w=fw();if(!S.length||!w)return say('The page is not loaded yet');const y=w.scrollY+80,top=x=>x.getBoundingClientRect().top+w.scrollY;const n=dir>0?S.find(x=>top(x)>y+4):[...S].reverse().find(x=>top(x)<y-4);if(n)n.scrollIntoView({behavior:'smooth',block:'start'});else say(dir>0?'That is the last part':'That is the first part')}
  function stepFeat(dir){const L=areaFeats();if(!L.length)return say('The page is not loaded yet');let i=(+fl.value||0)+dir;if(i<0||i>=L.length){const A=areas();let a=(+al.value||0)+dir;if(a<0||a>=A.length)return say(dir>0?'That is the last feature':'That is the first feature');al.value=String(a);o.area=a;fillFeats(true);i=dir>0?0:areaFeats().length-1}fl.value=String(i);o.pick=fl.value;keep();flash(chosen())}
  function findIt(back){const w=fw();if(!w)return say('The page is not loaded yet');const q=fb.value.trim();if(!q)return say('Type what to find');if(!w.find(q,false,back,true))say('Not found: '+q)}
  function applyFrame(){const f=fr();if(!f)return;const h=o.h?o.h+'px':Math.max(360,innerHeight-140)+'px';if(f.style.height!==h)f.style.height=h;const d=fd();if(d){const z=String(o.z||1);if(d.body.style.zoom!==z)d.body.style.zoom=z}}
  function applyStyle(){const d=fd();if(!d)return;let s=d.getElementById('mrg-s36');if(!s){s=d.createElement('style');s.id='mrg-s36';d.head.append(s)}const r=[];if(o.pbig)r.push('body{font-size:125%}');if(o.nopath)r.push('.feature-list .path{display:none!important}');if(o.cols)r.push('.feature-list{columns:2;column-gap:28px}.feature-list li{break-inside:avoid}');if(o.nohead)r.push('.top-header{display:none!important}');if(o.noassets)r.push('#asset-catalog{display:none!important}');if(o.phc)r.push('body,.about-container,.feature-category,.catalog-record,.catalog-group{background:#000!important;color:#fff!important}a,a *,summary,code{color:#ff0!important}.path{color:#ddd!important}');r.push('.feature-list li.mrg-tried strong::after{content:" ✓";opacity:.75}.feature-list li.mrg-fav strong::before{content:"★ "}.mrg-hl{outline:3px solid #f90!important;outline-offset:3px}');const v=r.join('');if(s.textContent!==v)s.textContent=v}
  function fixBrand(){const d=fd();if(!d||d.__mrgBrand)return;d.__mrgBrand=1;const OLD=new RegExp(['Scales','Thesaurus'].join(' '),'g'),NEW='ManicRulesGuitar';d.querySelectorAll('h1,.site-brand,.main-title').forEach(h=>{OLD.lastIndex=0;if(OLD.test(h.textContent)&&!h.children.length)h.textContent=h.textContent.replace(OLD,NEW)});const w=d.createTreeWalker(d.querySelector('.about-container')||d.body,4);let n;while((n=w.nextNode())){OLD.lastIndex=0;if(OLD.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(OLD,NEW)}}
  function sortFeats(){areas().forEach(a=>{const u=a.querySelector('.feature-list');if(!u)return;const L=[...u.children];if(!u.dataset.mrgOrder){u.dataset.mrgOrder='1';L.forEach((x,i)=>x.dataset.mrgI=i)}const name=x=>featName(x).replace(/^\d+\.\s*/,'');const want=o.sort?[...L].sort((x,y)=>name(x).localeCompare(name(y))):[...L].sort((x,y)=>x.dataset.mrgI-y.dataset.mrgI);if(want.some((x,i)=>x!==L[i]))u.append(...want)})}
  function show(n,ok){const v=ok?'':'none';if(n&&n.style.display!==v)n.style.display=v}
  function applyFilter(){const d=fd();if(!d)return;const q=(o.q||'').trim().toLowerCase(),hit=n=>!q||n.textContent.toLowerCase().includes(q);
   feats().forEach(li=>show(li,hit(li)&&(!o.starOnly||o.fav.includes(featName(li)))));
   areas().forEach(a=>show(a,[...a.querySelectorAll('.feature-list li')].some(vis)));
   pages().concat(assets()).forEach(r=>show(r,hit(r)&&!o.starOnly));
   all('.catalog-group').forEach(g=>show(g,[...g.querySelectorAll('article.catalog-record')].some(vis)));
   const pcat=d.getElementById('page-catalog'),grid=d.getElementById('features-grid'),acat=d.getElementById('asset-catalog');
   show(pcat,o.part==='all'||o.part==='pages');show(acat,o.part==='all'||o.part==='assets');
   const fOn=o.part==='all'||o.part==='features';show(grid,fOn);if(grid){let p=grid.previousElementSibling,i=0;while(p&&i<2&&/^(H2|P)$/.test(p.tagName)){show(p,fOn);p=p.previousElementSibling;i++}}}
  function marks(){feats().forEach(li=>{const n=featName(li),tr=o.tried.includes(n),fv=o.fav.includes(n);if(li.classList.contains('mrg-tried')!==tr)li.classList.toggle('mrg-tried',tr);if(li.classList.contains('mrg-fav')!==fv)li.classList.toggle('mrg-fav',fv)})}
  function fillFeats(force){const L=areaFeats();const k=(al.value||'0')+':'+L.map(featName).join('|');if(!force&&fl.dataset.k===k)return;fl.dataset.k=k;fl.replaceChildren(...L.map((li,i)=>{const x=el('option','',featName(li));x.value=String(i);return x}))}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  function group(k,title,open,where){if(where==='a'){const b=el('div','mrg-body');pn.append(b);G[k]=b;return}const d=el('details'),b=el('div','mrg-body');d.open=open;d.append(el('summary','',title),b);pn.append(d);G[k]=b}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn,need){const x=el('button','',label);x.type='button';x.dataset.m=k;if(need)x.dataset.need='1';x.onclick=ev=>{ev.stopPropagation();hist(label.replace(/^[^\w]+/,'').trim());fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const x=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(x,'aria-pressed',String(!!o[key])));return x}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('about',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
/* 1 */()=>{group("main","Quick controls",true,"a")},
/* 2 */()=>{btn("main","↻ Reload","rl",()=>clickCard("[data-x=pgReload]"));btn("main","⛶ Full screen","fs",()=>clickCard("[data-x=pgFull]"));btn("main","⚙ Page lab 2","lab",()=>{const x=[...card().querySelectorAll(".pgbar button")].find(n=>/Page lab/.test(n.textContent));x?x.click():say("Page lab is not available")})},
/* 3 */()=>{line("main",()=>{if(!fd())return "The page is not loaded yet – open this card and wait a moment";const F=feats(),v=F.filter(vis).length;return F.length+" features in "+areas().length+" areas · "+pages().length+" pages · "+assets().length+" files"+(v===F.length?"":" · "+v+" features shown")})},
/* 4 */()=>{fi=el("input");fi.type="search";fi.placeholder="Filter features, pages and files";fi.setAttribute("aria-label","Filter features, pages and files");fi.value=o.q||"";fi.oninput=ev=>{ev.stopPropagation();o.q=fi.value;save()};fi.onkeydown=ev=>ev.stopPropagation();G.main.append(fi)},
/* 5 */()=>{btn("main","Clear filters","cf",()=>{o.q="";fi.value="";o.part="all";o.starOnly=false;save()})},
/* 6 */()=>{pc=el("div","mrg-cat");pc.setAttribute("role","group");pc.setAttribute("aria-label","Part of the page");[["all","Everything"],["pages","Pages"],["features","Features"],["assets","Files"]].forEach(([id,t])=>{const b=el("button","",t);b.type="button";b.dataset.id=id;b.onclick=ev=>{ev.stopPropagation();o.part=id;save()};pc.append(b)});G.main.append(pc);repeat.push(()=>[...pc.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.id===(o.part||"all")))))},
/* 7 */()=>{jl=el("select");jl.setAttribute("aria-label","Jump to a part of the page");G.main.append(jl);jl.onchange=ev=>{ev.stopPropagation();const d=fd();if(!d||!jl.value)return;const n=jl.value==="p"?d.getElementById("page-catalog"):jl.value==="f"?d.getElementById("asset-catalog"):areas()[+jl.value];if(n){if(!n.offsetParent){o.part="all";o.q="";fi.value="";applyFilter()}n.scrollIntoView({behavior:"smooth",block:"start"})}jl.value=""};repeat.push(()=>{const A=areas();const k=A.map(areaName).join("|");if(jl.dataset.k!==k){jl.dataset.k=k;const first=el("option","","Jump to…");first.value="";const p=el("option","","Page-by-page capabilities");p.value="p";const f=el("option","","Complete file inventory");f.value="f";jl.replaceChildren(first,p,...A.map((a,i)=>{const x=el("option","",areaName(a));x.value=String(i);return x}),f)}})},
/* 8 */()=>{btn("main","◀ Previous part","sp",()=>stepArea(-1),1);btn("main","Next part ▶","sn",()=>stepArea(1),1)},
/* 9 */()=>{fb=el("input");fb.type="search";fb.placeholder="Find in the page";fb.setAttribute("aria-label","Find in the page");fb.onkeydown=ev=>{ev.stopPropagation();if(ev.key==="Enter"){ev.preventDefault();findIt(ev.shiftKey)}};G.main.append(fb);btn("main","Find next","fnx",()=>findIt(false),1);btn("main","Find previous","fpv",()=>findIt(true),1)},
/* 10 */()=>{btn("main","A−","zo",()=>{o.z=Math.max(.5,+((o.z||1)-.1).toFixed(2));save()},1);btn("main","A+","zi",()=>{o.z=Math.min(2,+((o.z||1)+.1).toFixed(2));save()},1);btn("main","Zoom 100%","zr",()=>{o.z=1;save()},1)},
/* 11 */()=>{[["Short",500],["Medium",750],["Tall",1000],["Fit window",0]].forEach(([t,h])=>{const x=btn("main","Height: "+t,"h"+h,()=>{o.h=h;save()});repeat.push(()=>set(x,"aria-pressed",String(o.h===h)))})},
/* 12 */()=>{repeat.push(applyFrame)},
/* 13 */()=>{btn("main","⇈ Page top","top",()=>{const w=fw();w&&w.scrollTo({top:0,behavior:"smooth"})},1);btn("main","⇊ Page bottom","bot",()=>{const w=fw(),d=fd();w&&d&&w.scrollTo({top:d.documentElement.scrollHeight,behavior:"smooth"})},1)},
/* 14 */()=>{btn("main","🖨 Print the page","print",()=>{const w=fw();w?w.print():say("Page not loaded")},1)},
/* 15 */()=>{repeat.push(()=>{const s=card().querySelector("summary");if(!s)return;let b=s.querySelector(".mrg-badge");if(!b){b=el("span","mrg-badge");s.append(b)}txt(b,fd()?" · "+feats().length+" features":"")})},
/* 16 */()=>{btn("main","Open every group","oa",()=>{all(".catalog-group").forEach(g=>g.open=true);say("Every page and file group is open")},1);btn("main","Close every group","ca",()=>{all(".catalog-group").forEach(g=>g.open=false);say("Every group is closed")},1)},
/* 17 */()=>{btn("main","Show all capabilities","oc",()=>{all(".catalog-capabilities").forEach(g=>g.open=true);all("#page-catalog .catalog-group").forEach(g=>g.open=true);say("Capabilities are shown for every page")},1);btn("main","Hide capabilities","cc",()=>{all(".catalog-capabilities").forEach(g=>g.open=false)},1)},
/* 18 */()=>{repeat.push(fixBrand)},
/* 19 */()=>{line("main",()=>{const d=fd();const n=d&&d.getElementById("catalog-summary");return n?"The page says: "+n.textContent.trim():""})},
/* 20 */()=>{group("pick","Pick a feature",true,"b")},
/* 21 */()=>{al=el("select");al.setAttribute("aria-label","Feature area");G.pick.append(al);al.onchange=ev=>{ev.stopPropagation();o.area=+al.value;o.pick="0";fillFeats(true);save()};repeat.push(()=>{const A=areas();const k=A.map(areaName).join("|");if(al.dataset.k!==k){al.dataset.k=k;al.replaceChildren(...A.map((a,i)=>{const x=el("option","",areaName(a)+" ("+a.querySelectorAll(".feature-list li").length+")");x.value=String(i);return x}));if(o.area<A.length)al.value=String(o.area)}})},
/* 22 */()=>{fl=el("select");fl.setAttribute("aria-label","Feature");G.pick.append(fl);fl.onchange=ev=>{ev.stopPropagation();o.pick=fl.value;save()};repeat.push(()=>{const before=fl.dataset.k;fillFeats(false);if(before!==fl.dataset.k&&o.pick&&+o.pick<fl.options.length)fl.value=o.pick})},
/* 23 */()=>{btn("pick","Show me","show",()=>flash(chosen()),1)},
/* 24 */()=>{btn("pick","🎲 Surprise me","rnd",()=>{const L=feats().filter(vis);if(!L.length)return say("No features are shown");const li=L[Math.floor(Math.random()*L.length)];pick(li);flash(li)},1)},
/* 25 */()=>{line("pick",()=>{const li=chosen();if(!li)return "";const p=featPath(li);return p?"Where to find it: "+p:"This one has no menu path listed"})},
/* 26 */()=>{btn("pick","Copy this feature","cl",()=>{const li=chosen();li?copy(featLine(li)):say("Choose a feature first")},1)},
/* 27 */()=>{sb=btn("pick","☆ Star","star",()=>{const li=chosen();if(!li)return;const n=featName(li);o.fav=o.fav.includes(n)?o.fav.filter(x=>x!==n):o.fav.concat(n);save()},1);repeat.push(()=>{const li=chosen();const on=!!li&&o.fav.includes(featName(li));txt(sb,on?"★ Unstar":"☆ Star");set(sb,"aria-pressed",String(on))})},
/* 28 */()=>{stw=el("div","mrg-cat");G.pick.append(stw);repeat.push(()=>{const k=o.fav.join("|");if(stw.dataset.k===k)return;stw.dataset.k=k;stw.replaceChildren(...o.fav.map(n=>{const b=el("button","","★ "+n);b.type="button";b.onclick=ev=>{ev.stopPropagation();const li=feats().find(x=>featName(x)===n);if(li){pick(li);flash(li);later()}};return b}))})},
/* 29 */()=>{btn("pick","Clear stars","cs",()=>{if(!o.fav.length)return say("No starred features");if(confirm("Remove all "+o.fav.length+" starred features?")){o.fav=[];save()}})},
/* 30 */()=>{tog("pick","Only my starred","staronly","starOnly")},
/* 31 */()=>{tb=btn("pick","Mark as tried","tried",()=>{const li=chosen();if(!li)return;const n=featName(li);o.tried=o.tried.includes(n)?o.tried.filter(x=>x!==n):o.tried.concat(n);save()},1);repeat.push(()=>{const li=chosen();const on=!!li&&o.tried.includes(featName(li));txt(tb,on?"✓ Tried – undo":"Mark as tried");set(tb,"aria-pressed",String(on))})},
/* 32 */()=>{line("pick",()=>{const F=feats();return F.length?"Tried "+F.filter(li=>o.tried.includes(featName(li))).length+" of "+F.length+" features":""})},
/* 33 */()=>{btn("pick","Next one I have not tried","nu",()=>{const L=feats().filter(li=>vis(li)&&!o.tried.includes(featName(li)));if(!L.length)return say("You have tried every feature that is shown");pick(L[0]);flash(L[0])},1)},
/* 34 */()=>{btn("pick","Forget tried","ft",()=>{if(!o.tried.length)return say("Nothing is marked as tried");if(confirm("Forget all "+o.tried.length+" tried marks?")){o.tried=[];save()}})},
/* 35 */()=>{repeat.push(marks)},
/* 36 */()=>{line("pick",()=>{const li=chosen();if(!li)return "";const F=feats(),a=li.closest(".feature-category");return "Feature "+(F.indexOf(li)+1)+" of "+F.length+" · in "+areaName(a)})},
/* 37 */()=>{btn("pick","◀ Previous feature","pf",()=>stepFeat(-1),1);btn("pick","Next feature ▶","nf",()=>stepFeat(1),1)},
/* 38 */()=>{group("pages","Pages of the site",false,"b")},
/* 39 */()=>{pl=el("select");pl.setAttribute("aria-label","Page");G.pages.append(pl);pl.onchange=ev=>{ev.stopPropagation();o.page=pl.value;save()};repeat.push(()=>{const P=pages();const k=P.map(pageFile).join("|");if(pl.dataset.k!==k){pl.dataset.k=k;pl.replaceChildren(...P.map((r,i)=>{const x=el("option","",pageName(r)+" – "+pageFile(r));x.value=String(i);return x}));if(o.page&&+o.page<P.length)pl.value=o.page}})},
/* 40 */()=>{btn("pages","Show its entry","ps",()=>{const r=chosenPage();if(!r)return say("Choose a page first");const cap=r.querySelector(".catalog-capabilities");if(cap)cap.open=true;flash(r)},1)},
/* 41 */()=>{btn("pages","Open in the app","po",()=>{const r=chosenPage(),k=r&&keyOf(r);k?openCard(k):say(r?"That page has no card in this app – use Open on the web":"Choose a page first")},1)},
/* 42 */()=>{btn("pages","Open on the web","pw",()=>{const r=chosenPage();const u=r&&pageUrl(r);u?window.open(u,"_blank","noopener"):say("Choose a page first")},1)},
/* 43 */()=>{btn("pages","Copy this page’s entry","pcp",()=>{const r=chosenPage();if(!r)return say("Choose a page first");copy(pageName(r)+" ("+pageFile(r)+")\n"+pageCaps(r).map(x=>"- "+x).join("\n"))},1)},
/* 44 */()=>{line("pages",()=>{const r=chosenPage();if(!r)return "";const n=pageCaps(r).length,k=keyOf(r);return pageFile(r)+" · "+n+(n===1?" capability":" capabilities")+" listed · "+(k?"has a card in this app":"web only")})},
/* 45 */()=>{line("pages",()=>{const P=pages();return P.length?P.filter(keyOf).length+" of "+P.length+" pages have a card in this app":""})},
/* 46 */()=>{group("out","Copy and save",false,"b")},
/* 47 */()=>{btn("out","Copy all features","cfa",()=>copy(asText(feats())),1)},
/* 48 */()=>{btn("out","Copy shown features","cfv",()=>copy(asText(feats().filter(vis))),1)},
/* 49 */()=>{btn("out","Copy the chosen area","cfa2",()=>{const a=areas()[+al.value||0];a?copy(areaName(a)+"\n"+asText([...a.querySelectorAll(".feature-list li")])):say("Choose an area first")},1)},
/* 50 */()=>{btn("out","Copy starred","cst",()=>o.fav.length?copy(asText(feats().filter(li=>o.fav.includes(featName(li))))):say("No starred features yet"),1)},
/* 51 */()=>{btn("out","Save features as text","st",()=>download(areas().map(a=>areaName(a)+"\n"+asText([...a.querySelectorAll(".feature-list li")])).join("\n\n"),"manicrulesguitar-features.txt","text/plain"),1)},
/* 52 */()=>{btn("out","Save features as CSV","sv",()=>download(asCsv(),"manicrulesguitar-features.csv","text/csv"),1)},
/* 53 */()=>{btn("out","Save features as Markdown","md",()=>download("# ManicRulesGuitar – feature list\n\n"+asMd(),"manicrulesguitar-features.md","text/markdown"),1)},
/* 54 */()=>{btn("out","Save the page list as CSV","pcsv",()=>download(pagesCsv(),"manicrulesguitar-pages.csv","text/csv"),1)},
/* 55 */()=>{btn("out","Save the file list as text","atx",()=>download(assetsText(),"manicrulesguitar-files.txt","text/plain"),1)},
/* 56 */()=>{line("out",()=>areas().map(a=>areaName(a).replace(/^(\d+)\.\s*/,"$1 ").split(/\s+/).slice(0,3).join(" ")+": "+a.querySelectorAll(".feature-list li").length).join(" · "))},
/* 57 */()=>{G.out.append(el("p","mrg-hint","Feature lines hold the name and where to find it in the app. The CSV files open in any spreadsheet."))},
/* 58 */()=>{group("look","Look",false,"b");tog("look","Larger text","pbig","pbig")},
/* 59 */()=>{tog("look","Hide “where to find it”","ppath","nopath")},
/* 60 */()=>{tog("look","Two columns","pcols","cols")},
/* 61 */()=>{tog("look","Hide the header","phead","nohead")},
/* 62 */()=>{tog("look","High contrast page","phc","phc")},
/* 63 */()=>{tog("look","Hide the file inventory","pass","noassets")},
/* 64 */()=>{tog("look","Sort features A–Z","psort","sort");repeat.push(sortFeats)},
/* 65 */()=>{repeat.push(applyStyle)},
/* 66 */()=>{tog("look","Large buttons","big","big");tog("look","Compact","compact","compact");tog("look","High contrast strip","hc","hc");btn("look","Reset the look","rlook",()=>{["big","compact","hc","pbig","nopath","cols","nohead","phc","noassets","sort"].forEach(k=>o[k]=false);save()});repeat.push(()=>{["big","compact","hc"].forEach(k=>pn.classList.toggle("mrg-"+k,!!o[k]))})},
/* 67 */()=>{group("sets","Saved views",false,"b");vl=el("select");vl.setAttribute("aria-label","Saved views");G.sets.append(vl);repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(vl.dataset.k!==k){vl.dataset.k=k;vl.replaceChildren(...Object.keys(o.sets).map(n=>{const x=el("option","",n);x.value=n;return x}));if(!k){const x=el("option","","No saved views yet");x.value="";vl.append(x)}}});vn=el("input");vn.type="text";vn.placeholder="Name for this view";vn.setAttribute("aria-label","Name for this view");vn.onkeydown=ev=>ev.stopPropagation();G.sets.append(vn);btn("sets","Save view","vsv",()=>{const n=vn.value.trim()||"View "+(Object.keys(o.sets).length+1);o.sets[n]=snap();save();vn.value="";say("Saved “"+n+"”")});btn("sets","Apply view","vap",()=>{const r=o.sets[vl.value];if(!r)return say("Choose a saved view first");Object.assign(o,r);fi.value=o.q||"";save();say("View applied")});btn("sets","Delete view","vdl",()=>{const n=vl.value;if(n&&confirm("Delete “"+n+"”?")){delete o.sets[n];save()}});line("sets",()=>o.hist.length?"Recent: "+o.hist.slice(0,6).join(" · "):"")},
/* 68 */()=>{group("help","Help",false,"b");G.help.append(el("p","","About lists every feature of the Original site in 16 areas, every page with what it can do, and every file. This strip filters, picks, copies and saves those lists."));G.help.append(el("p","","Choose a feature to see where it lives in the app, star the ones you want to remember and mark the ones you have tried."));keys=ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey||ev.altKey)return;if(ev.key==="/"){ev.preventDefault();fi.focus()}else if(ev.key==="r")pn.querySelector("[data-m=rnd]").click();else if(ev.key==="[")stepArea(-1);else if(ev.key==="]")stepArea(1);else if(ev.key==="n")pn.querySelector("[data-m=nu]").click()};const ul=el("ul");[["/","Filter the lists"],["r","Pick a random feature"],["[ and ]","Previous or next part of the page"],["n","Next feature you have not tried"]].forEach(([k,t])=>ul.append(el("li","",k+": "+t)));G.help.append(ul)},
/* 69 */()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})});repeat.push(()=>{const ok=!!fd();pn.querySelectorAll("button[data-need]").forEach(b=>{if(b.disabled===ok)b.disabled=!ok})});repeat.push(applyFilter);line("main",()=>lastMsg?"Last: "+lastMsg:"")},
/* 70 */()=>{btn("help","Reset strip settings","reset",()=>{if(confirm("Forget the filters, stars, tried marks and looks?")){const keepOpen={open:o.open};Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,DEF(),keepOpen);fi.value="";save();say("Strip settings reset")}})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('about step',i+1,e)}});
  pn.prepend(msg);body.before(pn);
  keyFn=keys;cur={pn,run,later};run()
 }
 function check(){const c=card();if(!c||!c.querySelector('.pgbody')||c.querySelector('.mrg-es'))return;try{build()}catch(e){console.warn('about build',e)}}
 function start(){setInterval(()=>{check();const c=card();if(c&&c.open&&cur&&cur.pn.isConnected)cur.run()},600);
  document.addEventListener('keydown',ev=>{const c=card();if(c&&c.open&&cur&&cur.pn.isConnected&&keyFn&&!ev.defaultPrevented&&fd())keyFn(ev)})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
