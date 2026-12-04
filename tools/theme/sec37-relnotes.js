/* Section 37: Release Notes. Each step is one numbered improvement; the quick strip drives the page inside the card's frame. */
(()=>{
 const card=()=>document.getElementById('pg_relnotes');
 const fr=()=>{const c=card();return c?c.querySelector('iframe.pgfr'):null};
 const fd=()=>{try{const f=fr();const d=f&&f.contentDocument;return d&&d.body&&d.querySelector('main.rn section[id]')?d:null}catch(e){return null}};
 const fw=()=>{try{const f=fr();return fd()?f.contentWindow:null}catch(e){return null}};
 const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 const TOPICS=[['','Everything',null],['changes','What changed',['new','fixes','history']],['features','Features',['pages','capabilities','daw','learning','exports']],['data','Data and offline',['application','offline','how-to','assets']],['help','Help',['faq','troubleshooting','cheat-sheet','limitations','mobile','design']]];
 const DEF=()=>({open:{},q:'',topic:'',only:false,starOnly:false,sec:'',fq:'',tip:'',fav:[],read:[],pos:0,last:'',h:750,z:1,big:false,compact:false,hc:false,pbig:false,narrow:false,nohead:false,phc:false,nolists:false,nums:false,airy:false,sets:{},hist:[]});
 let o=DEF();try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.relnotes')||'{}'))}catch(e){}
 const keep=()=>{try{localStorage.setItem('mrg.relnotes',JSON.stringify(o))}catch(e){}};
 const save=()=>{keep();if(cur)cur.later()};
 let cur=null,keyFn=null,lastMsg='';
 const tt=document.getElementById('x_toast');if(tt)new MutationObserver(()=>{const v=tt.textContent.trim();if(v)lastMsg=v}).observe(tt,{childList:true,characterData:true,subtree:true});
 const all=s=>{const d=fd();return d?[...d.querySelectorAll(s)]:[]};
 const secs=()=>all('main.rn > section[id]');
 const secName=s=>{const h=s.querySelector('h2');return h?h.textContent.replace(/\s*✓$/,'').trim():s.id};
 const clean=n=>{const c=n.cloneNode(true);c.querySelectorAll('script,style,button,.mrg-x').forEach(x=>x.remove());return c};
 const words=n=>{const t=(n.textContent||'').trim();return t?t.split(/\s+/).length:0};
 const vis=n=>n.style.display!=='none';
 /* A section is cut into blocks: each list item, each page or file record, each question with its answer, each paragraph. */
 function blocks(s){const n=s.querySelectorAll('*').length;if(s.__mrgB&&s.__mrgB.n===n)return s.__mrgB.b;const b=[],lists=[];let q=null;
  [...s.children].forEach(ch=>{const t=ch.tagName;if(t==='H2')return;
   if(t==='H3'){q={els:[ch]};b.push(q);return}
   if(t==='UL'||t==='OL'){if(q){q.els.push(ch);return}lists.push(ch);[...ch.children].forEach(li=>{if(li.tagName==='LI')b.push({els:[li]})});return}
   const recs=ch.querySelectorAll?[...ch.querySelectorAll('article.catalog-record')]:[];
   if(recs.length){q=null;recs.forEach(r=>b.push({els:[r],rec:true}));return}
   if(q)q.els.push(ch);else b.push({els:[ch]})});
  s.__mrgB={n,b,lists};return b}
 const blockText=b=>b.els.map(e=>e.textContent.replace(/\s+/g,' ').trim()).join(' ');
 const points=s=>blocks(s).length;
 const secText=s=>{const B=blocks(s);return secName(s)+'\n'+B.map(b=>{const t=blockText(b);return b.els[0].tagName==='H3'?'\n'+b.els[0].textContent.trim()+'\n'+b.els.slice(1).map(e=>e.textContent.replace(/\s+/g,' ').trim()).join('\n'):'- '+t}).join('\n')};
 const secMd=s=>{const B=blocks(s);return '## '+secName(s)+'\n\n'+B.map(b=>b.els[0].tagName==='H3'?'### '+b.els[0].textContent.trim()+'\n\n'+b.els.slice(1).map(e=>e.textContent.replace(/\s+/g,' ').trim()).join('\n\n')+'\n':'- '+blockText(b)).join('\n')};
 const faqs=()=>all('main.rn #faq h3');
 const answer=h=>{const out=[];let n=h.nextElementSibling;while(n&&!/^H[23]$/.test(n.tagName)){out.push(n.textContent.replace(/\s+/g,' ').trim());n=n.nextElementSibling}return out.join('\n')};
 const tips=()=>all('main.rn #troubleshooting li');
 const csv=v=>'"'+String(v).replace(/"/g,'""')+'"';
 const snap=()=>({q:o.q,topic:o.topic,only:o.only,starOnly:o.starOnly,pbig:o.pbig,narrow:o.narrow,nohead:o.nohead,phc:o.phc,nolists:o.nolists,nums:o.nums,airy:o.airy});
 function build(){
  const c=card(),body=c.querySelector('.pgbody');
  const pn=el('div','mrg-es'),msg=el('p','mrg-msg'),G={},repeat=[],lines=[];msg.setAttribute('role','status');
  let m,t,fi,fb,tc,jl,sl,ql,tl,sb,rb,stw,vl,vn,keys=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const hist=l=>{if(!l)return;o.hist.unshift(l);o.hist=o.hist.slice(0,8);keep()};
  const clickCard=s=>{const x=c.querySelector(s);x?x.click():say('That button is not here')};
  const chosen=()=>{const d=fd();return d&&sl.value?d.getElementById(sl.value):secs()[0]||null};
  const choose=s=>{sl.value=s.id;o.sec=s.id;keep()};
  function reveal(n){let p=n.parentElement;while(p){if(p.tagName==='DETAILS'&&!p.open)p.open=true;p=p.parentElement}}
  function showAll(){o.q='';o.topic='';o.only=false;o.starOnly=false;fi.value='';applyFilter()}
  function flash(n){if(!n)return say('Choose one first');if(!n.offsetParent)showAll();reveal(n);n.scrollIntoView({behavior:'smooth',block:n.tagName==='SECTION'?'start':'center'});const mark=n.tagName==='SECTION'?(n.querySelector('h2')||n):n;mark.classList.add('mrg-hl');setTimeout(()=>mark.classList.remove('mrg-hl'),2500)}
  function stepSec(dir){const S=secs().filter(s=>s.offsetParent),w=fw();if(!S.length||!w)return say('The page is not loaded yet');const y=w.scrollY+80,top=x=>x.getBoundingClientRect().top+w.scrollY;const n=dir>0?S.find(x=>top(x)>y+4):[...S].reverse().find(x=>top(x)<y-4);if(n){choose(n);n.scrollIntoView({behavior:'smooth',block:'start'})}else say(dir>0?'That is the last section':'That is the first section')}
  function here(){const w=fw();if(!w)return null;const y=w.scrollY+120;let cur=null;secs().forEach(s=>{if(s.offsetParent&&s.getBoundingClientRect().top+w.scrollY<=y)cur=s});return cur}
  function findIt(back){const w=fw();if(!w)return say('The page is not loaded yet');const q=fb.value.trim();if(!q)return say('Type what to find');if(!w.find(q,false,back,true))say('Not found: '+q)}
  function applyFrame(){const f=fr();if(!f)return;const h=o.h?o.h+'px':Math.max(360,innerHeight-140)+'px';if(f.style.height!==h)f.style.height=h;const d=fd();if(d){const z=String(o.z||1);if(d.body.style.zoom!==z)d.body.style.zoom=z}}
  function applyStyle(){const d=fd();if(!d)return;let s=d.getElementById('mrg-s37');if(!s){s=d.createElement('style');s.id='mrg-s37';d.head.append(s)}const r=[];if(o.pbig)r.push('body{font-size:125%}');if(o.narrow)r.push('main.rn{max-width:70ch!important;margin-left:auto!important;margin-right:auto!important}');if(o.nohead)r.push('.top-header{display:none!important}');if(o.nolists)r.push('#pages,#assets{display:none!important}');if(o.airy)r.push('main.rn li,main.rn p{line-height:1.9!important;margin-bottom:.7em!important}');if(o.nums)r.push('main.rn{counter-reset:mrgsec}main.rn>section[id]>h2::before{counter-increment:mrgsec;content:counter(mrgsec) ". "}');if(o.phc)r.push('body,main.rn,main.rn section,.catalog-record,.catalog-group{background:#000!important;color:#fff!important}a,a *,summary,code,b{color:#ff0!important}');r.push('main.rn>section.mrg-read>h2::after{content:" ✓";opacity:.75}main.rn>section.mrg-fav>h2::after{content:" ★"}main.rn>section.mrg-read.mrg-fav>h2::after{content:" ✓ ★"}.mrg-hl{outline:3px solid #f90!important;outline-offset:3px}');const v=r.join('');if(s.textContent!==v)s.textContent=v}
  function fixBrand(){const d=fd();if(!d||d.__mrgBrand)return;d.__mrgBrand=1;const OLD=new RegExp(['Scales','Thesaurus'].join(' '),'g'),NEW='ManicRulesGuitar';const w=d.createTreeWalker(d.body,4);let n;while((n=w.nextNode())){if(n.parentElement&&/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName))continue;OLD.lastIndex=0;if(OLD.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(OLD,NEW)}}
  /* The page's own Offline ZIP button cannot build its package inside the card's frame; it now opens the full page, where it can. */
  const fullPage=()=>{try{if(/^https?:$/.test(location.protocol))return new URL("../original/release-notes.html",location.href).href}catch(e){}return "https://jackrosejr.github.io/guitar/original/release-notes.html"};
  function fixZip(){const d=fd();if(!d||d.__mrgZip)return;const b=d.querySelector(".offline-package-button");if(!b)return;d.__mrgZip=1;b.addEventListener("click",ev=>{ev.preventDefault();ev.stopImmediatePropagation();window.open(fullPage(),"_blank","noopener")},true);b.textContent="Download Offline ZIP (opens the full page)";const st=d.querySelector(".offline-package-status");if(st)st.textContent="The package is built on the full Release Notes page; this button opens it in a new tab."}
  function show(n,ok){const v=ok?'':'none';if(n&&n.style.display!==v)n.style.display=v}
  function applyFilter(){const d=fd();if(!d)return;const q=(o.q||'').trim().toLowerCase();const tp=TOPICS.find(x=>x[0]===(o.topic||''));const ids=tp&&tp[2];
   secs().forEach(s=>{let any=false;blocks(s).forEach(b=>{const ok=!q||blockText(b).toLowerCase().includes(q);b.els.forEach(e=>show(e,ok));if(ok)any=true});
    s.querySelectorAll('.catalog-group').forEach(g=>show(g,[...g.querySelectorAll('article.catalog-record')].some(vis)));
    (s.__mrgB.lists||[]).forEach(u=>show(u,[...u.children].some(vis)));
    let ok=!q||any||secName(s).toLowerCase().includes(q);if(ids&&!ids.includes(s.id))ok=false;if(o.only&&o.sec&&s.id!==o.sec)ok=false;if(o.starOnly&&!o.fav.includes(s.id))ok=false;show(s,ok)});
   d.querySelectorAll('main.rn > details').forEach(x=>show(x,!q&&!o.topic&&!o.only&&!o.starOnly))}
  function marks(){secs().forEach(s=>{const r=o.read.includes(s.id),f=o.fav.includes(s.id);if(s.classList.contains('mrg-read')!==r)s.classList.toggle('mrg-read',r);if(s.classList.contains('mrg-fav')!==f)s.classList.toggle('mrg-fav',f)})}
  function track(){const w=fw(),d=fd();if(!w||!d||d.__mrgTrack)return;d.__mrgTrack=1;let tk=0;w.addEventListener('scroll',()=>{clearTimeout(tk);tk=setTimeout(()=>{o.pos=Math.round(w.scrollY);const s=here();if(s)o.last=s.id;keep()},400)},{passive:true})}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  function group(k,title,open,where){if(where==='a'){const b=el('div','mrg-body');pn.append(b);G[k]=b;return}const d=el('details'),b=el('div','mrg-body');d.open=open;d.append(el('summary','',title),b);pn.append(d);G[k]=b}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn,need){const x=el('button','',label);x.type='button';x.dataset.m=k;if(need)x.dataset.need='1';x.onclick=ev=>{ev.stopPropagation();hist(label.replace(/^[^\w]+/,'').trim());fn();later()};G[g].append(x);return x}
  function tog(g,label,k,key){const x=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(x,'aria-pressed',String(!!o[key])));return x}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('relnotes',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const stop=()=>{try{speechSynthesis.cancel()}catch(e){}};
  const steps=[
/* 1 */()=>{group("main","Quick controls",true,"a")},
/* 2 */()=>{btn("main","↻ Reload","rl",()=>clickCard("[data-x=pgReload]"));btn("main","⛶ Full screen","fs",()=>clickCard("[data-x=pgFull]"));btn("main","⚙ Page lab 2","lab",()=>{const x=[...card().querySelectorAll(".pgbar button")].find(n=>/Page lab/.test(n.textContent));x?x.click():say("Page lab is not available")})},
/* 3 */()=>{line("main",()=>{if(!fd())return "The page is not loaded yet – open this card and wait a moment";const S=secs(),v=S.filter(vis).length;const d=fd();return S.length+" sections · "+S.reduce((a,s)=>a+points(s),0)+" points · "+words(d.querySelector("main.rn")).toLocaleString()+" words"+(v===S.length?"":" · "+v+" sections shown")})},
/* 4 */()=>{fi=el("input");fi.type="search";fi.placeholder="Filter the notes";fi.setAttribute("aria-label","Filter the notes");fi.value=o.q||"";fi.oninput=ev=>{ev.stopPropagation();o.q=fi.value;save()};fi.onkeydown=ev=>ev.stopPropagation();G.main.append(fi)},
/* 5 */()=>{btn("main","Clear filters","cf",()=>{o.q="";fi.value="";o.topic="";o.only=false;o.starOnly=false;save()})},
/* 6 */()=>{tc=el("div","mrg-cat");tc.setAttribute("role","group");tc.setAttribute("aria-label","Topic");TOPICS.forEach(([id,t])=>{const b=el("button","",t);b.type="button";b.dataset.id=id;b.onclick=ev=>{ev.stopPropagation();o.topic=id;save()};tc.append(b)});G.main.append(tc);repeat.push(()=>[...tc.children].forEach(b=>set(b,"aria-pressed",String(b.dataset.id===(o.topic||"")))))},
/* 7 */()=>{jl=el("select");jl.setAttribute("aria-label","Jump to a section");G.main.append(jl);jl.onchange=ev=>{ev.stopPropagation();const d=fd();const s=d&&jl.value&&d.getElementById(jl.value);if(s){choose(s);flash(s)}jl.value=""};repeat.push(()=>{const S=secs();const k=S.map(s=>s.id).join("|");if(jl.dataset.k!==k){jl.dataset.k=k;const first=el("option","","Jump to…");first.value="";jl.replaceChildren(first,...S.map(s=>{const x=el("option","",secName(s));x.value=s.id;return x}))}})},
/* 8 */()=>{btn("main","◀ Previous section","sp",()=>stepSec(-1),1);btn("main","Next section ▶","sn",()=>stepSec(1),1)},
/* 9 */()=>{fb=el("input");fb.type="search";fb.placeholder="Find in the page";fb.setAttribute("aria-label","Find in the page");fb.onkeydown=ev=>{ev.stopPropagation();if(ev.key==="Enter"){ev.preventDefault();findIt(ev.shiftKey)}};G.main.append(fb);btn("main","Find next","fnx",()=>findIt(false),1);btn("main","Find previous","fpv",()=>findIt(true),1)},
/* 10 */()=>{btn("main","A−","zo",()=>{o.z=Math.max(.5,+((o.z||1)-.1).toFixed(2));save()},1);btn("main","A+","zi",()=>{o.z=Math.min(2,+((o.z||1)+.1).toFixed(2));save()},1);btn("main","Zoom 100%","zr",()=>{o.z=1;save()},1)},
/* 11 */()=>{[["Short",500],["Medium",750],["Tall",1000],["Fit window",0]].forEach(([t,h])=>{const x=btn("main","Height: "+t,"h"+h,()=>{o.h=h;save()});repeat.push(()=>set(x,"aria-pressed",String(o.h===h)))})},
/* 12 */()=>{repeat.push(applyFrame)},
/* 13 */()=>{btn("main","⇈ Page top","top",()=>{const w=fw();w&&w.scrollTo({top:0,behavior:"smooth"})},1);btn("main","⇊ Page bottom","bot",()=>{const w=fw(),d=fd();w&&d&&w.scrollTo({top:d.documentElement.scrollHeight,behavior:"smooth"})},1)},
/* 14 */()=>{btn("main","🖨 Print the page","print",()=>{const w=fw();w?w.print():say("Page not loaded")},1)},
/* 15 */()=>{repeat.push(()=>{const s=card().querySelector("summary");if(!s)return;let b=s.querySelector(".mrg-badge");if(!b){b=el("span","mrg-badge");s.append(b)}const S=secs();txt(b,fd()?" · "+o.read.filter(id=>S.some(x=>x.id===id)).length+" of "+S.length+" read":"")})},
/* 16 */()=>{btn("main","Open every folded part","oa",()=>{all("main.rn details").forEach(g=>g.open=true);say("Every folded part is open")},1);btn("main","Close every folded part","ca",()=>{all("main.rn details").forEach(g=>g.open=false)},1)},
/* 17 */()=>{line("main",()=>{const d=fd();const n=d&&d.querySelector(".rn-meta");const h=d&&d.querySelector("main.rn h1");return n?(h?h.textContent.trim()+" · ":"")+n.textContent.replace(/\s+/g," ").trim():""})},
/* 18 */()=>{repeat.push(fixBrand)},
/* 19 */()=>{btn("main","⬇ Offline ZIP – open the full page","zip",()=>{window.open(fullPage(),"_blank","noopener");say("The full Release Notes page opened in a new tab – its Download Offline ZIP button works there")});repeat.push(fixZip)},
/* 20 */()=>{btn("main","Continue where I stopped","cont",()=>{const w=fw();if(!w)return;if(!o.pos)return say("No reading position saved yet – scroll the page and it is remembered");w.scrollTo({top:o.pos,behavior:"smooth"})},1);repeat.push(track)},
/* 21 */()=>{line("main",()=>{const w=fw(),d=fd();if(!w||!d)return "";const max=d.documentElement.scrollHeight-w.innerHeight;const s=here();return max>0?"You are "+Math.round(100*Math.min(1,w.scrollY/max))+"% down the page"+(s?" · in “"+secName(s)+"”":""):""})},
/* 22 */()=>{group("pick","Read a section",true,"b")},
/* 23 */()=>{sl=el("select");sl.setAttribute("aria-label","Section");G.pick.append(sl);sl.onchange=ev=>{ev.stopPropagation();o.sec=sl.value;save()};repeat.push(()=>{const S=secs();const k=S.map(s=>s.id+points(s)+(o.read.includes(s.id)?"r":"")).join("|");if(sl.dataset.k!==k){sl.dataset.k=k;const v=sl.value||o.sec;sl.replaceChildren(...S.map(s=>{const x=el("option","",(o.read.includes(s.id)?"✓ ":"")+secName(s)+" ("+points(s)+")");x.value=s.id;return x}));if(v&&S.some(s=>s.id===v))sl.value=v}})},
/* 24 */()=>{btn("pick","Show me","show",()=>flash(chosen()),1)},
/* 25 */()=>{tog("pick","Only this section","only","only")},
/* 26 */()=>{line("pick",()=>{const s=chosen();if(!s)return "";const w=words(s);return points(s)+" points · "+w.toLocaleString()+" words · about "+Math.max(1,Math.round(w/200))+" min to read"})},
/* 27 */()=>{btn("pick","Copy this section","cps",()=>{const s=chosen();s?copy(secText(s)):say("Choose a section first")},1)},
/* 28 */()=>{rb=btn("pick","Mark as read","read",()=>{const s=chosen();if(!s)return;o.read=o.read.includes(s.id)?o.read.filter(x=>x!==s.id):o.read.concat(s.id);save()},1);repeat.push(()=>{const s=chosen();const on=!!s&&o.read.includes(s.id);txt(rb,on?"✓ Read – undo":"Mark as read");set(rb,"aria-pressed",String(on))})},
/* 29 */()=>{line("pick",()=>{const S=secs();return S.length?"Read "+S.filter(s=>o.read.includes(s.id)).length+" of "+S.length+" sections":""})},
/* 30 */()=>{btn("pick","Next unread section","nu",()=>{const s=secs().find(x=>!o.read.includes(x.id));if(!s)return say("You have read every section");choose(s);flash(s)},1)},
/* 31 */()=>{btn("pick","Forget read marks","fr",()=>{if(!o.read.length)return say("Nothing is marked as read");if(confirm("Forget all "+o.read.length+" read marks?")){o.read=[];save()}})},
/* 32 */()=>{repeat.push(marks)},
/* 33 */()=>{sb=btn("pick","☆ Star","star",()=>{const s=chosen();if(!s)return;o.fav=o.fav.includes(s.id)?o.fav.filter(x=>x!==s.id):o.fav.concat(s.id);save()},1);repeat.push(()=>{const s=chosen();const on=!!s&&o.fav.includes(s.id);txt(sb,on?"★ Unstar":"☆ Star");set(sb,"aria-pressed",String(on))})},
/* 34 */()=>{stw=el("div","mrg-cat");G.pick.append(stw);repeat.push(()=>{const S=secs();const k=o.fav.join("|")+"/"+S.length;if(stw.dataset.k===k)return;stw.dataset.k=k;stw.replaceChildren(...o.fav.map(id=>S.find(s=>s.id===id)).filter(Boolean).map(s=>{const b=el("button","","★ "+secName(s));b.type="button";b.onclick=ev=>{ev.stopPropagation();choose(s);flash(s);later()};return b}))})},
/* 35 */()=>{btn("pick","Clear stars","cs",()=>{if(!o.fav.length)return say("No starred sections");if(confirm("Remove all "+o.fav.length+" stars?")){o.fav=[];save()}})},
/* 36 */()=>{tog("pick","Only my starred","staronly","starOnly")},
/* 37 */()=>{btn("pick","🎲 A random point","rnd",()=>{const B=[];secs().forEach(s=>{if(s.offsetParent)blocks(s).forEach(b=>{if(vis(b.els[0])&&!b.rec)B.push([s,b])})});if(!B.length)return say("Nothing is shown");const [s,b]=B[Math.floor(Math.random()*B.length)];choose(s);flash(b.els[0])},1)},
/* 38 */()=>{btn("pick","🔊 Read this section aloud","speak",()=>{const s=chosen();if(!s)return say("Choose a section first");if(!("speechSynthesis" in window))return say("This browser cannot read aloud");stop();const u=new SpeechSynthesisUtterance(secText(s));u.lang="en";u.onend=()=>say("Finished reading “"+secName(s)+"”");speechSynthesis.speak(u);say("Reading “"+secName(s)+"” aloud")},1);btn("pick","■ Stop reading","quiet",()=>{stop();say("Stopped")})},
/* 39 */()=>{line("pick",()=>{const d=fd();const s=o.last&&d?d.getElementById(o.last):null;return s?"Last section you were in: "+secName(s):""})},
/* 40 */()=>{group("qa","Questions and fixes",false,"b")},
/* 41 */()=>{ql=el("select");ql.setAttribute("aria-label","Question");G.qa.append(ql);ql.onchange=ev=>{ev.stopPropagation();o.fq=ql.value;save()};repeat.push(()=>{const Q=faqs();const k=Q.map(h=>h.textContent).join("|");if(ql.dataset.k!==k){ql.dataset.k=k;ql.replaceChildren(...Q.map((h,i)=>{const x=el("option","",h.textContent.trim());x.value=String(i);return x}));if(o.fq&&+o.fq<Q.length)ql.value=o.fq}})},
/* 42 */()=>{btn("qa","Show the answer","qs",()=>{const h=faqs()[+ql.value||0];if(!h)return say("The page has no questions");flash(h)},1)},
/* 43 */()=>{line("qa",()=>{const h=faqs()[+ql.value||0];return h?answer(h):""})},
/* 44 */()=>{btn("qa","Copy question and answer","qc",()=>{const h=faqs()[+ql.value||0];h?copy(h.textContent.trim()+"\n"+answer(h)):say("Choose a question first")},1)},
/* 45 */()=>{btn("qa","Copy every question and answer","qca",()=>{const Q=faqs();Q.length?copy(Q.map(h=>h.textContent.trim()+"\n"+answer(h)).join("\n\n")):say("The page has no questions")},1)},
/* 46 */()=>{tl=el("select");tl.setAttribute("aria-label","Troubleshooting tip");G.qa.append(tl);tl.onchange=ev=>{ev.stopPropagation();o.tip=tl.value;save()};repeat.push(()=>{const T=tips();const k=T.length+"|"+(T[0]?T[0].textContent.slice(0,30):"");if(tl.dataset.k!==k){tl.dataset.k=k;tl.replaceChildren(...T.map((li,i)=>{const b=li.querySelector("b,strong");const x=el("option","",(b?b.textContent:li.textContent).replace(/[:\s]+$/,"").trim().slice(0,70));x.value=String(i);return x}));if(o.tip&&+o.tip<T.length)tl.value=o.tip}})},
/* 47 */()=>{btn("qa","Show the tip","ts",()=>{const li=tips()[+tl.value||0];li?flash(li):say("The page has no troubleshooting tips")},1);btn("qa","Copy the tip","tcp",()=>{const li=tips()[+tl.value||0];li?copy(li.textContent.replace(/\s+/g," ").trim()):say("Choose a tip first")},1)},
/* 48 */()=>{line("qa",()=>{const Q=faqs().length,T=tips().length;return fd()?Q+" questions answered · "+T+" troubleshooting tips":""})},
/* 49 */()=>{group("out","Copy and save",false,"b")},
/* 50 */()=>{btn("out","Copy all the notes","ca2",()=>copy(secs().map(secText).join("\n\n")),1)},
/* 51 */()=>{btn("out","Copy shown sections","cv",()=>copy(secs().filter(s=>s.offsetParent).map(secText).join("\n\n")||"Nothing is shown"),1)},
/* 52 */()=>{btn("out","Copy “Current Changes”","cc",()=>{const d=fd();const s=d&&d.getElementById("new");s?copy(secText(s)):say("That section is not on the page")},1)},
/* 53 */()=>{btn("out","Copy starred sections","cst",()=>o.fav.length?copy(secs().filter(s=>o.fav.includes(s.id)).map(secText).join("\n\n")):say("No starred sections yet"),1)},
/* 54 */()=>{btn("out","Save as text","st",()=>download(secs().map(secText).join("\n\n"),"manicrulesguitar-release-notes.txt","text/plain"),1)},
/* 55 */()=>{btn("out","Save as Markdown","md",()=>download("# ManicRulesGuitar – release notes\n\n"+secs().map(secMd).join("\n\n"),"manicrulesguitar-release-notes.md","text/markdown"),1)},
/* 56 */()=>{btn("out","Save as a web page","html",()=>{const d=fd();const mn=clean(d.querySelector("main.rn"));mn.querySelectorAll("[style]").forEach(x=>x.removeAttribute("style"));mn.querySelectorAll(".rn-package-action,.rn-toc").forEach(x=>x.remove());download("<!DOCTYPE html><html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>ManicRulesGuitar – release notes</title><style>body{font:16px/1.55 system-ui,sans-serif;max-width:76ch;margin:2em auto;padding:0 1em;color:#14213d}h2{border-bottom:1px solid #c4cfdf;padding-bottom:.2em;margin-top:2em}code{background:#e4eaf3;padding:0 .3em}details{margin:.4em 0}</style><body>"+mn.innerHTML+"</body></html>","manicrulesguitar-release-notes.html","text/html")},1)},
/* 57 */()=>{btn("out","Save the section list as CSV","csv",()=>download("Section,Points,Words,Read\n"+secs().map(s=>[secName(s),points(s),words(s),o.read.includes(s.id)?"yes":"no"].map(csv).join(",")).join("\n"),"manicrulesguitar-release-notes-sections.csv","text/csv"),1)},
/* 58 */()=>{line("out",()=>secs().map(s=>secName(s).split(/\s+/).slice(0,2).join(" ")+": "+points(s)).join(" · "))},
/* 59 */()=>{G.out.append(el("p","mrg-hint","Text and Markdown keep the section headings and one line per point. The web page opens in any browser without the app."))},
/* 60 */()=>{group("look","Look",false,"b");tog("look","Larger text","pbig","pbig")},
/* 61 */()=>{tog("look","Narrow reading column","pnar","narrow")},
/* 62 */()=>{tog("look","More space between lines","pairy","airy")},
/* 63 */()=>{tog("look","Number the sections","pnum","nums")},
/* 64 */()=>{tog("look","Hide the page and file lists","plists","nolists")},
/* 65 */()=>{tog("look","Hide the header","phead","nohead");tog("look","High contrast page","phc","phc");repeat.push(applyStyle)},
/* 66 */()=>{tog("look","Large buttons","big","big");tog("look","Compact","compact","compact");tog("look","High contrast strip","hc","hc");btn("look","Reset the look","rlook",()=>{["big","compact","hc","pbig","narrow","airy","nums","nolists","nohead","phc"].forEach(k=>o[k]=false);save()});repeat.push(()=>{["big","compact","hc"].forEach(k=>pn.classList.toggle("mrg-"+k,!!o[k]))})},
/* 67 */()=>{group("sets","Saved views",false,"b");vl=el("select");vl.setAttribute("aria-label","Saved views");G.sets.append(vl);repeat.push(()=>{const k=Object.keys(o.sets).join("|");if(vl.dataset.k!==k){vl.dataset.k=k;vl.replaceChildren(...Object.keys(o.sets).map(n=>{const x=el("option","",n);x.value=n;return x}));if(!k){const x=el("option","","No saved views yet");x.value="";vl.append(x)}}});vn=el("input");vn.type="text";vn.placeholder="Name for this view";vn.setAttribute("aria-label","Name for this view");vn.onkeydown=ev=>ev.stopPropagation();G.sets.append(vn);btn("sets","Save view","vsv",()=>{const n=vn.value.trim()||"View "+(Object.keys(o.sets).length+1);o.sets[n]=snap();save();vn.value="";say("Saved “"+n+"”")});btn("sets","Apply view","vap",()=>{const r=o.sets[vl.value];if(!r)return say("Choose a saved view first");Object.assign(o,r);fi.value=o.q||"";save();say("View applied")});btn("sets","Delete view","vdl",()=>{const n=vl.value;if(n&&confirm("Delete “"+n+"”?")){delete o.sets[n];save()}});line("sets",()=>o.hist.length?"Recent: "+o.hist.slice(0,6).join(" · "):"")},
/* 68 */()=>{group("help","Help",false,"b");G.help.append(el("p","","Release Notes describes the Original site’s release in 18 sections: what changed, every page and tool, saved data, offline use, questions, fixes and limits. This strip filters, reads, copies and saves them."));G.help.append(el("p","","Mark sections as read to keep your place; the card heading shows how many are done. Your reading position is remembered for “Continue where I stopped”."));keys=ev=>{if(ev.target.matches("input,select,textarea")||ev.ctrlKey||ev.metaKey||ev.altKey)return;if(ev.key==="/"){ev.preventDefault();fi.focus()}else if(ev.key==="[")stepSec(-1);else if(ev.key==="]")stepSec(1);else if(ev.key==="m")pn.querySelector("[data-m=read]").click();else if(ev.key==="n")pn.querySelector("[data-m=nu]").click()};const ul=el("ul");[["/","Filter the notes"],["[ and ]","Previous or next section"],["m","Mark the chosen section as read"],["n","Next unread section"]].forEach(([k,t])=>ul.append(el("li","",k+": "+t)));G.help.append(ul)},
/* 69 */()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})});repeat.push(()=>{const ok=!!fd();pn.querySelectorAll("button[data-need]").forEach(b=>{if(b.disabled===ok)b.disabled=!ok})});repeat.push(applyFilter);line("main",()=>lastMsg?"Last: "+lastMsg:"")},
/* 70 */()=>{btn("help","Reset strip settings","reset",()=>{if(confirm("Forget the filters, stars, read marks, reading position and looks?")){const keepOpen={open:o.open};Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,DEF(),keepOpen);fi.value="";stop();save();say("Strip settings reset")}})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('relnotes step',i+1,e)}});
  pn.prepend(msg);body.before(pn);
  keyFn=keys;cur={pn,run,later};run()
 }
 function check(){const c=card();if(!c||!c.querySelector('.pgbody')||c.querySelector('.mrg-es'))return;try{build()}catch(e){console.warn('relnotes build',e)}}
 function start(){setInterval(()=>{check();const c=card();if(c&&c.open&&cur&&cur.pn.isConnected)cur.run()},600);
  document.addEventListener('keydown',ev=>{const c=card();if(c&&c.open&&cur&&cur.pn.isConnected&&keyFn&&!ev.defaultPrevented&&fd())keyFn(ev)})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
