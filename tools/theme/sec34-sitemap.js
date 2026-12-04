/* Section 34: Site Map. Each step is one numbered improvement; the quick strip drives the page inside the card's frame. */
(()=>{
 const card=()=>document.getElementById('pg_sitemap');
 const fr=()=>{const c=card();return c?c.querySelector('iframe.pgfr'):null};
 const fd=()=>{try{const f=fr();const d=f&&f.contentDocument;return d&&d.body&&d.querySelector('.map-section')?d:null}catch(e){return null}};
 const fw=()=>{try{const f=fr();return fd()?f.contentWindow:null}catch(e){return null}};
 const fq=s=>{const d=fd();return d?d.querySelector(s):null};
 const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 const DEF=()=>({open:{},q:'',sec:'',mode:'all',starOnly:false,pick:'',fav:[],seen:[],h:750,z:1,big:false,compact:false,hc:false,pbig:false,nodesc:false,cols:false,nohead:false,und:false,phc:false,sort:false,newtab:false,sets:{},hist:[]});
 let o=DEF();try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.sitemap')||'{}'))}catch(e){}
 const save=()=>{try{localStorage.setItem('mrg.sitemap',JSON.stringify(o))}catch(e){}if(cur)cur.later()};
 let cur=null,keyFn=null,lastMsg='';
 const tt=document.getElementById('x_toast');if(tt)new MutationObserver(()=>{const v=tt.textContent.trim();if(v)lastMsg=v}).observe(tt,{childList:true,characterData:true,subtree:true});
 const norm=h=>decodeURIComponent((h||'').replace(/^https?:\/\/[^\/]*jorj2026\.github\.io\/fretlab\//,'').replace(/^\.\//,'').split('#')[0]);
 const meta=()=>{const w=window.__fretlab;return (w&&w.PG18_META)||[]};
 const secs=()=>{const d=fd();return d?[...d.querySelectorAll('.map-section')]:[]};
 const links=()=>{const d=fd();return d?[...d.querySelectorAll('.map-group li a')]:[]};
 const secName=s=>{const h=s.querySelector('h2');return h?h.textContent.trim():s.id};
 const linkName=a=>{const s=a.querySelector('strong');return (s||a).textContent.trim()};
 const keyOf=a=>{const f=norm(a.getAttribute('href'));const m=meta().find(x=>x.file===f);return m?m.key:''};
 const absUrl=a=>{const h=a.getAttribute('href')||'';if(/^https?:/.test(h))return h;try{return new URL(h,/^https?:$/.test(location.protocol)?new URL('../',location.href).href:'https://jackrosejr.github.io/guitar/').href}catch(e){return ''}};
 const vis=a=>{const li=a.closest('li');return !!li&&li.style.display!=='none'};
 const asText=L=>L.map(a=>{const s=a.querySelector('span');const k=keyOf(a);return linkName(a)+' – '+(s?s.textContent+' – ':'')+(k?'app:'+norm(a.getAttribute('href')):absUrl(a))}).join('\n')||'No links';
 const asCsv=L=>'Name,Description,Address\n'+L.map(a=>{const s=a.querySelector('span');return [linkName(a),s?s.textContent:'',absUrl(a)].map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')}).join('\n');
 const asMd=()=>secs().map(s=>'## '+secName(s)+'\n\n'+[...s.querySelectorAll('.map-group a')].map(a=>{const sp=a.querySelector('span');return '- ['+linkName(a)+']('+absUrl(a)+')'+(sp?' – '+sp.textContent:'')}).join('\n')).join('\n\n');
 function openCard(k){const c=document.getElementById('pg_'+k);if(!c)return false;c.open=true;c.scrollIntoView({behavior:'smooth',block:'start'});return true}
 const snap=()=>({q:o.q,sec:o.sec,mode:o.mode,starOnly:o.starOnly,pbig:o.pbig,nodesc:o.nodesc,cols:o.cols,nohead:o.nohead,und:o.und,phc:o.phc,sort:o.sort,newtab:o.newtab});
 function build(){
  const c=card(),body=c.querySelector('.pgbody');
  const pn=el('div','mrg-es'),msg=el('p','mrg-msg'),G={},repeat=[],lines=[];msg.setAttribute('role','status');
  let m,t,fi,fb,sc,jl,ll,sb,stw,sl,vl,vn,keys=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const hist=l=>{if(!l)return;o.hist.unshift(l);o.hist=o.hist.slice(0,8);try{localStorage.setItem('mrg.sitemap',JSON.stringify(o))}catch(e){}};
  const clickCard=s=>{const x=c.querySelector(s);x?x.click():say('That button is not here')};
  const chosen=()=>links()[+ll.value]||null;
  function flash(a){if(!a)return say('Choose a link first');if(!vis(a)){o.q='';o.sec='';o.mode='all';o.starOnly=false;fi.value='';applyFilter()}a.scrollIntoView({behavior:'smooth',block:'center'});a.classList.add('mrg-hl');setTimeout(()=>a.classList.remove('mrg-hl'),2500)}
  function stepSec(d){const S=secs().filter(s=>s.style.display!=='none'),w=fw();if(!S.length||!w)return say('The page is not loaded yet');const y=w.scrollY+80,top=x=>x.getBoundingClientRect().top+w.scrollY;const t=d>0?S.find(x=>top(x)>y+4):[...S].reverse().find(x=>top(x)<y-4);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});else say(d>0?'That is the last section':'That is the first section')}
  function findIt(back){const w=fw();if(!w)return say('The page is not loaded yet');const q=fb.value.trim();if(!q)return say('Type what to find');if(!w.find(q,false,back,true))say('Not found: '+q)}
  function applyFrame(){const f=fr();if(!f)return;const h=o.h?o.h+'px':Math.max(360,innerHeight-140)+'px';if(f.style.height!==h)f.style.height=h;const d=fd();if(d){const z=String(o.z||1);if(d.body.style.zoom!==z)d.body.style.zoom=z}}
  function applyStyle(){const d=fd();if(!d)return;let s=d.getElementById('mrg-s34');if(!s){s=d.createElement('style');s.id='mrg-s34';d.head.append(s)}const r=[];if(o.pbig)r.push('body{font-size:125%}');if(o.nodesc)r.push('.map-group li a span{display:none!important}');if(o.cols)r.push('.map-group ul{columns:2;column-gap:24px}');if(o.nohead)r.push('.top-header{display:none!important}');if(o.und)r.push('.map-group a{text-decoration:underline!important}');if(o.phc)r.push('body{background:#000!important;color:#fff!important}.map-group a,.map-group a *{color:#ff0!important}.map-section,.map-group{background:#000!important}');r.push('.map-group a.mrg-seen strong::after{content:" ✓";opacity:.7}.mrg-hl{outline:3px solid #f90!important;outline-offset:3px}');const v=r.join('');if(s.textContent!==v)s.textContent=v;links().forEach(a=>{const w=o.newtab&&/^https?:/.test(a.getAttribute('href')||'');if(w){if(a.target!=='_blank')a.target='_blank';a.rel='noopener'}else if(a.dataset.mrgNt){a.removeAttribute('target');delete a.dataset.mrgNt}if(w)a.dataset.mrgNt='1'});sortGroups()}
  function sortGroups(){const d=fd();if(!d)return;d.querySelectorAll('.map-group ul').forEach(u=>{const L=[...u.children];if(!u.dataset.mrgOrder)u.dataset.mrgOrder=L.map((x,i)=>{x.dataset.mrgI=i;return i}).join();const want=o.sort?[...L].sort((a,b)=>a.textContent.localeCompare(b.textContent)):[...L].sort((a,b)=>a.dataset.mrgI-b.dataset.mrgI);if(want.some((x,i)=>x!==L[i]))u.append(...want)})}
  function applyFilter(){const d=fd();if(!d)return;const q=(o.q||'').trim().toLowerCase();links().forEach(a=>{const li=a.closest('li');const n=linkName(a);let ok=!q||li.textContent.toLowerCase().includes(q);const s=a.closest('.map-section');if(o.sec&&s&&s.id!==o.sec)ok=false;const k=keyOf(a);if(o.mode==='app'&&!k)ok=false;if(o.mode==='other'&&k)ok=false;if(o.starOnly&&!o.fav.includes(n))ok=false;const v=ok?'':'none';if(li.style.display!==v)li.style.display=v});d.querySelectorAll('.map-group').forEach(g=>{const any=[...g.querySelectorAll('li')].some(l=>l.style.display!=='none');const v=any?'':'none';if(g.style.display!==v)g.style.display=v});secs().forEach(s=>{const any=[...s.querySelectorAll('li')].some(l=>l.style.display!=='none');const v=any?'':'none';if(s.style.display!==v)s.style.display=v})}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  function group(k,title,open,where){if(where==='a'){const b=el('div','mrg-body');pn.append(b);G[k]=b;return}const d=el('details'),b=el('div','mrg-body');d.open=open;d.append(el('summary','',title),b);pn.append(d);G[k]=b}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn,need){const x=el('button','',label);x.type='button';x.dataset.m=k;if(need)x.dataset.need='1';x.onclick=ev=>{ev.stopPropagation();hist(label.replace(/^[^\w]+/,'').trim());fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const x=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(x,'aria-pressed',String(!!o[key])));return x}
  const togP=tog;
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('sitemap',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const steps=[
()=>{group("main","Quick controls",true,"a")},
()=>{btn("main","↻ Reload","rl",()=>clickCard("[data-x=pgReload]"));btn("main","⛶ Full screen","fs",()=>clickCard("[data-x=pgFull]"));btn("main","⚙ Page lab 2","lab",()=>{const x=[...card().querySelectorAll(".pgbar button")].find(n=>/Page lab/.test(n.textContent));x?x.click():say("Page lab is not available")})},
()=>{line("main",()=>{if(!fd())return "The page is not loaded yet – open this card and wait a moment";const L=links(),v=L.filter(a=>vis(a)).length;return L.length+" links in "+secs().length+" sections · "+(v===L.length?"all shown":v+" shown")})},
()=>{fi=el("input");fi.type="search";fi.placeholder="Filter the links";fi.setAttribute("aria-label","Filter the links");fi.value=o.q||"";fi.oninput=ev=>{ev.stopPropagation();o.q=fi.value;save()};fi.onkeydown=ev=>ev.stopPropagation();G.main.append(fi)},
()=>{btn("main","Clear filters","cf",()=>{o.q="";fi.value="";o.sec="";o.mode="all";o.starOnly=false;save()})},
()=>{sc=el("div","mrg-cat");sc.setAttribute("role","group");sc.setAttribute("aria-label","Section");G.main.append(sc);repeat.push(()=>{const S=secs();const k=S.map(s=>s.id).join("|");if(sc.dataset.k!==k){sc.dataset.k=k;sc.replaceChildren(...[["","All"]].concat(S.map(s=>[s.id,secName(s)])).map(([id,t])=>{const b=el("button","",t);b.type="button";b.dataset.id=id;b.onclick=ev=>{ev.stopPropagation();o.sec=id;save()};return b}))}[...sc.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.id===(o.sec||""))))})},
()=>{jl=el("select");jl.setAttribute("aria-label","Jump to a section");G.main.append(jl);jl.onchange=ev=>{ev.stopPropagation();const s=fq("#"+jl.value);if(s)s.scrollIntoView({behavior:"smooth",block:"start"})};repeat.push(()=>{const S=secs();const k=S.map(s=>s.id).join("|");if(jl.dataset.k!==k){jl.dataset.k=k;jl.replaceChildren(...[el("option","","Jump to…")].concat(S.map(s=>{const x=el("option","",secName(s));x.value=s.id;return x})));jl.firstChild.value=""}})},
()=>{btn("main","◀ Previous section","sp",()=>stepSec(-1),1);btn("main","Next section ▶","sn",()=>stepSec(1),1)},
()=>{btn("main","Only in this app","mapp",()=>{o.mode=o.mode==="app"?"all":"app";save()},1);repeat.push(()=>{const x=pn.querySelector("[data-m=mapp]");x&&set(x,"aria-pressed",String(o.mode==="app"))})},
()=>{btn("main","Only other links","moth",()=>{o.mode=o.mode==="other"?"all":"other";save()},1);repeat.push(()=>{const x=pn.querySelector("[data-m=moth]");x&&set(x,"aria-pressed",String(o.mode==="other"))})},
()=>{tog("main","Only my starred","staronly","starOnly")},
()=>{fb=el("input");fb.type="search";fb.placeholder="Find in the page";fb.setAttribute("aria-label","Find in the page");fb.onkeydown=ev=>{ev.stopPropagation();if(ev.key==="Enter"){ev.preventDefault();findIt(ev.shiftKey)}};G.main.append(fb);btn("main","Find next","fnx",()=>findIt(false),1);btn("main","Find previous","fpv",()=>findIt(true),1)},
()=>{btn("main","A−","zo",()=>{o.z=Math.max(.5,+((o.z||1)-.1).toFixed(2));save()},1);btn("main","A+","zi",()=>{o.z=Math.min(2,+((o.z||1)+.1).toFixed(2));save()},1);btn("main","Zoom 100%","zr",()=>{o.z=1;save()},1)},
()=>{[["Short",500],["Medium",750],["Tall",1000],["Fit window",0]].forEach(([t,h])=>btn("main","Height: "+t,"h"+h,()=>{o.h=h;save()}))},
()=>{repeat.push(applyFrame)},
()=>{btn("main","⇈ Page top","top",()=>{const w=fw();w&&w.scrollTo({top:0,behavior:"smooth"})},1);btn("main","⇊ Page bottom","bot",()=>{const w=fw(),d=fd();w&&d&&w.scrollTo({top:d.documentElement.scrollHeight,behavior:"smooth"})},1)},
()=>{btn("main","🖨 Print the page","print",()=>{const w=fw();w?w.print():say("Page not loaded")},1)},
()=>{repeat.push(()=>{const s=card().querySelector("summary");if(!s)return;let b=s.querySelector(".mrg-badge");if(!b){b=el("span","mrg-badge");s.append(b)}txt(b,fd()?" · "+links().length+" links":"")})},
()=>{group("pick","Pick a link",true,"b")},
()=>{ll=el("select");ll.setAttribute("aria-label","Choose a link");G.pick.append(ll);ll.onchange=ev=>{ev.stopPropagation();o.pick=ll.value;save()};repeat.push(()=>{const L=links();const k=L.map(linkName).join("|");if(ll.dataset.k!==k){ll.dataset.k=k;ll.replaceChildren(...L.map((a,i)=>{const x=el("option","",linkName(a));x.value=String(i);return x}));if(o.pick&&+o.pick<L.length)ll.value=o.pick}})},
()=>{btn("pick","Show me","show",()=>flash(chosen()),1)},
()=>{btn("pick","🎲 Surprise me","rnd",()=>{const L=links().filter(vis);if(!L.length)return say("No links are shown");const a=L[Math.floor(Math.random()*L.length)];ll.value=String(links().indexOf(a));o.pick=ll.value;flash(a)},1)},
()=>{btn("pick","Open in the app","oa",()=>{const a=chosen(),k=a&&keyOf(a);k?openCard(k):say(a?"That link is not a page of this app":"Choose a link first")},1)},
()=>{btn("pick","Open on the web","ow",()=>{const a=chosen();if(!a)return;const u=absUrl(a);u?window.open(u,"_blank","noopener"):say("No web address for that link")},1)},
()=>{btn("pick","Copy this link","cl",()=>{const a=chosen();a?copy(linkName(a)+" – "+(absUrl(a)||a.getAttribute("href"))):say("Choose a link first")},1)},
()=>{sb=btn("pick","☆ Star","star",()=>{const a=chosen();if(!a)return;const n=linkName(a);o.fav=o.fav.includes(n)?o.fav.filter(x=>x!==n):o.fav.concat(n);save()},1);repeat.push(()=>{const a=chosen();const on=!!a&&o.fav.includes(linkName(a));txt(sb,on?"★ Unstar":"☆ Star");set(sb,"aria-pressed",String(on))})},
()=>{line("pick",()=>{const a=chosen();if(!a)return "";const k=keyOf(a);return linkName(a)+" → "+(k?"a page in this app ("+k+")":(a.getAttribute("href")||"").replace(/^https?:\/\//,""))})},
()=>{line("pick",()=>{const a=chosen();const s=a&&a.querySelector("span");return s?s.textContent:""})},
()=>{stw=el("div","mrg-cat");G.pick.append(stw);repeat.push(()=>{const k=o.fav.join("|");if(stw.dataset.k===k)return;stw.dataset.k=k;stw.replaceChildren(...o.fav.map(n=>{const b=el("button","","★ "+n);b.type="button";b.onclick=ev=>{ev.stopPropagation();const L=links();const a=L.find(x=>linkName(x)===n);if(a){ll.value=String(L.indexOf(a));o.pick=ll.value;flash(a)}};return b}))})},
()=>{btn("pick","Clear stars","cs",()=>{if(!o.fav.length)return say("No starred links");if(confirm("Remove all "+o.fav.length+" starred links?")){o.fav=[];save()}})},
()=>{line("pick",()=>{const L=links();return L.length?L.filter(keyOf).length+" of "+L.length+" links are pages of this app":""})},
()=>{repeat.push(()=>{const d=fd();if(!d||d.__mrgSeen)return;d.__mrgSeen=1;d.addEventListener("click",ev=>{const a=ev.target.closest&&ev.target.closest(".map-group a");if(!a)return;const n=linkName(a);if(!o.seen.includes(n)){o.seen.push(n);try{localStorage.setItem("mrg.sitemap",JSON.stringify(o))}catch(e){}}},true)})},
()=>{repeat.push(()=>links().forEach(a=>{const s=o.seen.includes(linkName(a));if(a.classList.contains("mrg-seen")!==s)a.classList.toggle("mrg-seen",s)}))},
()=>{line("pick",()=>{const L=links();return L.length?"Visited "+L.filter(a=>o.seen.includes(linkName(a))).length+" of "+L.length:""})},
()=>{btn("pick","Forget visited","fv",()=>{o.seen=[];save()})},
()=>{btn("pick","Next unvisited","nu",()=>{const L=links().filter(a=>vis(a)&&!o.seen.includes(linkName(a)));if(!L.length)return say("You have visited every shown link");ll.value=String(links().indexOf(L[0]));o.pick=ll.value;flash(L[0])},1)},
()=>{group("out","Copy and save",false,"b")},
()=>{btn("out","Copy all links","ca",()=>copy(asText(links())),1)},
()=>{btn("out","Copy shown links","cv",()=>copy(asText(links().filter(vis))),1)},
()=>{sl=el("select");sl.setAttribute("aria-label","Section to copy");G.out.append(sl);repeat.push(()=>{const S=secs();const k=S.map(s=>s.id).join("|");if(sl.dataset.k!==k){sl.dataset.k=k;sl.replaceChildren(...S.map(s=>{const x=el("option","",secName(s));x.value=s.id;return x}))}});btn("out","Copy that section","cs2",()=>{const s=fq("#"+sl.value);s?copy(asText([...s.querySelectorAll(".map-group a")])):say("Choose a section first")},1)},
()=>{btn("out","Copy starred","cst",()=>o.fav.length?copy(asText(links().filter(a=>o.fav.includes(linkName(a))))):say("No starred links yet"),1)},
()=>{btn("out","Save as text","st",()=>download(asText(links()),"site-map.txt","text/plain"),1)},
()=>{btn("out","Save as CSV","sv",()=>download(asCsv(links()),"site-map.csv","text/csv"),1)},
()=>{btn("out","Save as Markdown","md",()=>download(asMd(),"site-map.md","text/markdown"),1)},
()=>{line("out",()=>secs().map(s=>secName(s)+" "+s.querySelectorAll(".map-group a").length).join(" · "))},
()=>{G.out.append(el("p","mrg-hint","Each line has the page name, its description and its address. Pages inside this app are written with their file name."))},
()=>{group("look","Look",false,"b")},
()=>{togP("look","Larger text","pbig","big")},
()=>{togP("look","Hide descriptions","pdesc","nodesc")},
()=>{togP("look","Two columns","pcols","cols")},
()=>{togP("look","Hide the header","phead","nohead")},
()=>{togP("look","Underline links","pund","und")},
()=>{togP("look","High contrast page","phc","phc")},
()=>{togP("look","Sort A–Z","psort","sort")},
()=>{togP("look","Web links in a new tab","pnew","newtab")},
()=>{repeat.push(applyStyle)},
()=>{tog("look","Large buttons","big","big");tog("look","Compact","compact","compact");tog("look","High contrast strip","hc","hc");btn("look","Reset the look","rlook",()=>{["big","compact","hc","pbig","nodesc","cols","nohead","und","phc","sort","newtab"].forEach(k=>o[k]=false);save()})},
()=>{repeat.push(()=>{["big","compact","hc"].forEach(k=>pn.classList.toggle("mrg-"+k,!!o[k]))})},
()=>{group("sets","Saved views",false,"b");vl=el("select");vl.setAttribute("aria-label","Saved views");G.sets.append(vl);repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(vl.dataset.k!==k){vl.dataset.k=k;vl.replaceChildren(...Object.keys(o.sets).map(n=>{const x=el("option","",n);x.value=n;return x}));if(!k){const x=el("option","","No saved views yet");x.value="";vl.append(x)}}})},
()=>{vn=el("input");vn.type="text";vn.placeholder="Name for this view";vn.setAttribute("aria-label","Name for this view");vn.onkeydown=ev=>ev.stopPropagation();G.sets.append(vn);btn("sets","Save view","vsv",()=>{const n=vn.value.trim()||"View "+(Object.keys(o.sets).length+1);o.sets[n]=snap();save();vn.value="";say("Saved “"+n+"”")})},
()=>{btn("sets","Apply view","vap",()=>{const r=o.sets[vl.value];if(!r)return say("Choose a saved view first");Object.assign(o,r);fi.value=o.q||"";save();say("View applied")});btn("sets","Delete view","vdl",()=>{const n=vl.value;if(n&&confirm("Delete “"+n+"”?")){delete o.sets[n];save()}})},
()=>{line("sets",()=>o.hist.length?"Recent: "+o.hist.slice(0,6).join(" · "):"")},
()=>{group("help","Help",false,"b");G.help.append(el("p","","The Site Map lists every way into the guitar site, in sections. This strip filters, sorts, copies and saves that list."));G.help.append(el("p","","Choose a link in the list, then open it inside this app, on the web, or star it to keep it handy."))},
()=>{keys=ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey||ev.altKey)return;if(ev.key==="/"){ev.preventDefault();fi.focus()}else if(ev.key==="r")pn.querySelector("[data-m=rnd]").click();else if(ev.key==="[")stepSec(-1);else if(ev.key==="]")stepSec(1)};const ul=el("ul");[["/","Filter the links"],["r","Pick a random link"],["[ and ]","Previous or next section"]].forEach(([k,t])=>ul.append(el("li","",k+": "+t)));G.help.append(ul)},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{const ok=!!fd();pn.querySelectorAll("button[data-need]").forEach(b=>{if(b.disabled===ok)b.disabled=!ok})})},
()=>{repeat.push(applyFilter)},
()=>{line("main",()=>lastMsg?"Last: "+lastMsg:"")},
()=>{btn("help","Reset strip settings","reset",()=>{if(confirm("Forget the filters, stars, visited links and looks?")){const keep={open:o.open};Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,DEF(),keep);fi.value="";save();say("Strip settings reset")}})},
()=>{line("pick",()=>{const a=chosen();const s=a&&a.closest(".map-section");const g=a&&a.closest(".map-group");return s?"In: "+secName(s)+(g&&g.querySelector("h3")?" › "+g.querySelector("h3").textContent:""):""})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('sitemap step',i+1,e)}});
  pn.prepend(msg);body.before(pn);
  keyFn=keys;cur={pn,run,later};run()
 }
 function check(){const c=card();if(!c||!c.querySelector('.pgbody')||c.querySelector('.mrg-es'))return;try{build()}catch(e){console.warn('sitemap build',e)}}
 function start(){setInterval(()=>{check();const c=card();if(c&&c.open&&cur&&cur.pn.isConnected)cur.run()},600);
  document.addEventListener('keydown',ev=>{const c=card();if(c&&c.open&&cur&&cur.pn.isConnected&&keyFn&&!ev.defaultPrevented&&fd())keyFn(ev)})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
