/* Page kit (2.43). Shared machinery for the quick strips of the page cards from section 38 on.
   A section file calls window.__mrgKit(cfg). cfg.steps(K,F) returns [description, function] pairs:
   every pair is one numbered improvement of that section (see SECTION-IMPROVEMENTS.md, made by tools/list-improvements.mjs).
   K = helpers and saved state, F = ready-made parts a section can place in its strip. */
window.__mrgKit=function(cfg){
 const card=()=>document.getElementById(cfg.id);
 const fr=()=>{const c=card();return c?c.querySelector('iframe.pgfr'):null};
 const fd=()=>{try{const f=fr(),d=f&&f.contentDocument;return d&&d.body&&d.querySelector(cfg.ready)?d:null}catch(e){return null}};
 const fw=()=>{try{const f=fr();return fd()?f.contentWindow:null}catch(e){return null}};
 const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 const BASE=()=>({open:{},q:'',only:false,starOnly:false,part:'',link:'',fav:[],read:[],pos:0,last:'',h:750,z:1,big:false,compact:false,hc:false,sets:{},hist:[]});
 const DEF=()=>Object.assign(BASE(),JSON.parse(JSON.stringify(cfg.def||{})));
 let o=DEF();try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.'+cfg.key)||'{}'))}catch(e){}
 const keep=()=>{try{localStorage.setItem('mrg.'+cfg.key,JSON.stringify(o))}catch(e){}};
 const save=()=>{keep();if(cur)cur.later()};
 let cur=null,keyFn=null,lastMsg='';
 const tt=document.getElementById('x_toast');if(tt)new MutationObserver(()=>{const v=tt.textContent.trim();if(v)lastMsg=v}).observe(tt,{childList:true,characterData:true,subtree:true});
 const tidy=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
 const slug=s=>tidy(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
 const all=s=>{const d=fd();return d?[...d.querySelectorAll(s)]:[]};
 const pq=s=>{const d=fd();if(!d)return null;try{return typeof s==='function'?s(d):d.querySelector(s)}catch(e){return null}};
 const vis=n=>n.style.display!=='none';
 const words=n=>{const t=tidy(n&&n.textContent);return t?t.split(' ').length:0};
 const csv=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
 const meta=()=>{const w=window.__fretlab;return (w&&w.PG18_META)||[]};
 const SITE='https://jackrosejr.github.io/guitar/';
 const site=()=>{try{if(/^https?:$/.test(location.protocol))return new URL('../',location.href).href}catch(e){}return SITE};
 /* Parts are the headed blocks of the page; items are the rows inside them that the filter works on. */
 const parts=()=>{const d=fd();try{return d&&cfg.parts?cfg.parts(d):[]}catch(e){return []}};
 const pname=p=>tidy(cfg.pname?cfg.pname(p):(p.querySelector('h2,h3,summary,legend')||p).textContent).replace(/\s*[✓★]+$/,'');
 const pid=p=>cfg.pid?cfg.pid(p):(p.id||slug(pname(p)));
 const phead=p=>(cfg.phead&&cfg.phead(p))||p.querySelector('h2,h3,summary,legend')||p;
 const items=()=>{const d=fd();try{return d?(cfg.items?cfg.items(d):parts()):[]}catch(e){return []}};
 const itext=i=>tidy(cfg.itext?cfg.itext(i):i.textContent);
 const pitems=p=>cfg.items?items().filter(i=>p.contains(i)):[p];
 const ptext=p=>cfg.ptext?cfg.ptext(p):pname(p)+'\n'+(cfg.items?pitems(p).map(i=>'- '+itext(i)).join('\n'):tidy(p.textContent));
 const pmd=p=>'## '+pname(p)+'\n\n'+(cfg.items?pitems(p).map(i=>'- '+itext(i)).join('\n'):tidy(p.textContent));
 const byId=id=>parts().find(p=>pid(p)===id)||null;
 /* Links: where a link on the page leads, and whether that page has a card in this app. */
 const links=()=>{const d=fd();try{return d?(cfg.links?cfg.links(d):[...d.querySelectorAll('main a[href]')]):[]}catch(e){return []}};
 const lname=a=>tidy(cfg.lname?cfg.lname(a):a.textContent).slice(0,90);
 function lpath(a){let h=a.getAttribute('href')||'';if(!h||/^(mailto:|tel:|javascript:|data:|blob:|#)/i.test(h))return '';
  let p,abs=false;const m=h.match(/^https?:\/\/([^/]+)\/(.*)$/);
  if(m){if(m[1]!=='jackrosejr.github.io'&&m[1]!==location.host)return h;p=m[2].replace(/^guitar\//,'').replace(/^original\//,'');abs=true}
  else p=(cfg.file.includes('/')?cfg.file.replace(/[^/]*$/,''):'')+h;
  p=p.split(/[?#]/)[0];try{p=decodeURIComponent(p)}catch(e){}
  const out=[];p.split('/').forEach(s=>{if(s==='..')out.pop();else if(s&&s!=='.')out.push(s)});p=out.join('/')||'index.html';
  return abs&&p==='index.html'?'home.html':p}
 const lext=a=>/^https?:/.test(lpath(a));
 const lkey=a=>{const p=lpath(a);const m=p&&meta().find(x=>x.file===p);return m?m.key:''};
 const lweb=a=>{const p=lpath(a);return !p?'':/^https?:/.test(p)?p:site()+'original/'+p.split('/').map(encodeURIComponent).join('/')};
 function openCard(k){try{const X=window.__pg18;if(X&&X.open){const m=meta().find(x=>x.key===k);if(m){X.open(m.file,'index.html');return true}}}catch(e){}
  const c=document.getElementById('pg_'+k);if(!c)return false;c.open=true;c.scrollIntoView({behavior:'smooth',block:'start'});return true}
 function build(){
  const c=card(),body=c.querySelector('.pgbody');
  const pn=el('div','mrg-es'),msg=el('p','mrg-msg'),G={},repeat=[],lines=[],looks=[],stripLooks=['big','compact','hc'];msg.setAttribute('role','status');
  let m,t,fi=null,fb=null,sl=null,ll=null,keys=null;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const hist=l=>{if(!l)return;o.hist.unshift(l);o.hist=o.hist.slice(0,8);keep()};
  const clickCard=s=>{const x=c.querySelector(s);x?x.click():say('That button is not here')};
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(String(s)).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type:type||'text/plain'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  const show=(n,ok)=>{const v=ok?'':'none';if(n&&n.style.display!==v)n.style.display=v};
  function reveal(n){let p=n.parentElement;while(p){if(p.tagName==='DETAILS'&&!p.open)p.open=true;p=p.parentElement}}
  function showAll(){o.q='';o.only=false;o.starOnly=false;if(cfg.clear)cfg.clear(o);if(fi)fi.value='';applyFilter()}
  function flash(n){if(!n)return say('Choose one first');if(!n.offsetParent){showAll();reveal(n)}n.scrollIntoView({behavior:'smooth',block:'center'});n.classList.add('mrg-hl');setTimeout(()=>n.classList.remove('mrg-hl'),2500)}
  const chosen=()=>(sl&&sl.value&&byId(sl.value))||parts()[0]||null;
  const choose=p=>{o.part=pid(p);if(sl)sl.value=o.part;keep()};
  const shownParts=()=>parts().filter(p=>p.offsetParent);
  function here(){const w=fw();if(!w)return null;let cur=null;parts().forEach(p=>{if(p.offsetParent&&p.getBoundingClientRect().top<=120)cur=p});return cur}
  function stepPart(dir){const S=shownParts();if(!S.length||!fw())return say('The page is not loaded yet');const n=dir>0?S.find(x=>x.getBoundingClientRect().top>84):[...S].reverse().find(x=>x.getBoundingClientRect().top<-4);
   if(n){choose(n);n.scrollIntoView({behavior:'smooth',block:'start'})}else say(dir>0?'That is the last part':'That is the first part')}
  function findIt(back){const w=fw();if(!w)return say('The page is not loaded yet');const q=fb.value.trim();if(!q)return say('Type what to find');if(!w.find(q,false,back,true))say('Not found: '+q)}
  function applyFrame(){const f=fr();if(!f)return;const h=o.h?o.h+'px':Math.max(360,innerHeight-140)+'px';if(f.style.height!==h)f.style.height=h;const d=fd();if(d){const z=String(o.z||1);if(d.body.style.zoom!==z)d.body.style.zoom=z}}
  function applyStyle(){const d=fd();if(!d)return;let s=d.getElementById('mrg-kit-style');if(!s){s=d.createElement('style');s.id='mrg-kit-style';d.head.append(s)}
   const v=looks.filter(l=>o[l[0]]).map(l=>l[1]).join('')+(cfg.css||'')+'.mrg-hl{outline:3px solid #f90!important;outline-offset:3px}.mrg-read-mark::after{content:" ✓";opacity:.75}.mrg-fav-mark::after{content:" ★"}.mrg-read-mark.mrg-fav-mark::after{content:" ✓ ★"}';
   if(s.textContent!==v)s.textContent=v}
  function fixBrand(){const d=fd();if(!d||d.__mrgBrand)return;d.__mrgBrand=1;const OLD=new RegExp(['Scales','Thesaurus'].join(' '),'g');const w=d.createTreeWalker(d.body,4);let n;
   while((n=w.nextNode())){if(n.parentElement&&/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName))continue;OLD.lastIndex=0;if(OLD.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(OLD,'ManicRulesGuitar')}}
  function applyFilter(){const d=fd();if(!d)return;const q=tidy(o.q).toLowerCase(),P=parts(),sep=!!cfg.items;let I=sep?items():[];
   const iok=new Map();I.forEach(i=>iok.set(i,!cfg.ifilter||cfg.ifilter(i,o)));
   P.forEach(p=>{const id=pid(p);let ok=true;if(o.only&&o.part&&id!==o.part)ok=false;if(o.starOnly&&!o.fav.includes(id))ok=false;if(ok&&cfg.pfilter&&!cfg.pfilter(p,o))ok=false;
    if(sep){const mine=I.filter(i=>p.contains(i));const nameHit=q&&pname(p).toLowerCase().includes(q);let any=false;
     mine.forEach(i=>{const s=iok.get(i)&&(!q||nameHit||itext(i).toLowerCase().includes(q));show(i,s);if(s)any=true});
     if(mine.length?!any:(!!q&&!nameHit))ok=false;if(ok&&q&&p.tagName==='DETAILS'&&!p.open)p.open=true}
    else if(q&&!tidy(p.textContent).toLowerCase().includes(q))ok=false;
    show(p,ok)});
   if(cfg.wraps)cfg.wraps(d).forEach(w=>show(w,P.some(p=>w.contains(p)&&vis(p))));
   if(cfg.afterFilter)cfg.afterFilter(d,o)}
  function marks(){parts().forEach(p=>{const h=phead(p),id=pid(p),r=o.read.includes(id),f=o.fav.includes(id);if(h.classList.contains('mrg-read-mark')!==r)h.classList.toggle('mrg-read-mark',r);if(h.classList.contains('mrg-fav-mark')!==f)h.classList.toggle('mrg-fav-mark',f)})}
  function track(){const w=fw(),d=fd();if(!w||!d||d.__mrgTrack)return;d.__mrgTrack=1;let tk=0;w.addEventListener('scroll',()=>{clearTimeout(tk);tk=setTimeout(()=>{o.pos=Math.round(w.scrollY);const s=here();if(s)o.last=pid(s);keep()},400)},{passive:true})}
  /* Absolute links to the site's own pages would open a new browser tab; where the page has a card here, open the card. */
  function cardLinks(){const d=fd();if(!d||d.__mrgLinks)return;d.__mrgLinks=1;d.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a[href]');if(!a||ev.defaultPrevented||a.hasAttribute('download'))return;
    if(!/^https?:\/\//.test(a.getAttribute('href')||''))return;const k=lkey(a);if(!k)return;ev.preventDefault();ev.stopPropagation();if('pg_'+k===cfg.id){const w=fw();w&&w.scrollTo({top:0,behavior:'smooth'});return say('You are on that page')}openCard(k);say('Opened “'+lname(a)+'” in the app')},true)}
  function group(k,title,open){if(!title){const b=el('div','mrg-body');pn.append(b);G[k]=b;return b}const d=el('details'),b=el('div','mrg-body');d.open=!!open;d.append(el('summary','',title),b);pn.append(d);G[k]=b;return b}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  function line(g,fn){const n=info(g);lines.push(()=>txt(n,String(fn()||'')));return n}
  function btn(g,label,k,fn,need){const x=el('button','',label);x.type='button';x.dataset.m=k;if(need)x.dataset.need='1';x.onclick=ev=>{ev.stopPropagation();hist(label.replace(/^[^\w]+/,'').trim());try{fn()}catch(e){console.warn(cfg.key,k,e);say('That did not work here')}later()};G[g].append(x);return x}
  function tog(g,label,k,key){const x=btn(g,label,k,()=>{o[key]=!o[key];save()});repeat.push(()=>set(x,'aria-pressed',String(!!o[key])));return x}
  function field(g,type,label,value){const x=el('input');x.type=type;x.placeholder=label;x.setAttribute('aria-label',label);if(value!=null)x.value=value;x.onkeydown=ev=>ev.stopPropagation();x.onclick=ev=>ev.stopPropagation();G[g].append(x);return x}
  /* A list whose choices are rebuilt when they change. optsFn returns [[value,label],…]. */
  function list(g,label,optsFn,key,empty){const s=el('select');s.setAttribute('aria-label',label);G[g].append(s);s.onclick=ev=>ev.stopPropagation();
   s.onchange=ev=>{ev.stopPropagation();if(key){o[key]=s.value;save()}else later()};
   repeat.push(()=>{const O=optsFn()||[];const k=O.map(x=>x[0]+'\u0001'+x[1]).join('\u0002');if(s.dataset.k===k){/* a choice made by a button (random, next) shows in the list too */if(key&&o[key]!=null&&document.activeElement!==s&&s.value!==String(o[key])&&O.some(x=>String(x[0])===String(o[key])))s.value=String(o[key]);return}s.dataset.k=k;const v=s.value||(key?o[key]:'');
    s.replaceChildren(...(O.length?O:[['',empty||'Nothing to choose yet']]).map(([val,lab])=>{const x=el('option','',lab);x.value=val;return x}));if(v&&O.some(x=>String(x[0])===String(v)))s.value=v});return s}
  function cat(g,label,choices,key){const w=el('div','mrg-cat');w.setAttribute('role','group');w.setAttribute('aria-label',label);choices.forEach(([id,t])=>{const b=el('button','',t);b.type='button';b.dataset.id=id;b.onclick=ev=>{ev.stopPropagation();o[key]=id;save()};w.append(b)});G[g].append(w);
   repeat.push(()=>[...w.children].forEach(b=>set(b,'aria-pressed',String(b.dataset.id===String(o[key]||'')))));return w}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn(cfg.key,'repeat',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}})}
  function later(){clearTimeout(t);t=setTimeout(run,60)}
  const stop=()=>{try{speechSynthesis.cancel()}catch(e){}};
  /* Driving the page's own controls from the strip. */
  const fire=(n,types)=>types.forEach(tp=>n.dispatchEvent(new (fw().Event)(tp,{bubbles:true})));
  const setVal=(n,v)=>{n.value=v;fire(n,['input','change'])};
  const R={
   click(g,label,k,sel,follow){const x=btn(g,label,k,()=>{const n=pq(sel);if(!n)return say('That control is not on the page right now');n.click()},1);
    /* follow: the strip button repeats the page button's own wording, so a "click again to confirm" step is visible here too */
    if(follow)repeat.push(()=>{const n=pq(sel);const v=n&&tidy([...n.childNodes].map(c=>c.textContent).join(' '));txt(x,v&&v.length<70?v:label)});return x},
   list(g,label,sel){const s=el('select');s.setAttribute('aria-label',label);s.title=label;G[g].append(s);s.onclick=ev=>ev.stopPropagation();
    s.onchange=ev=>{ev.stopPropagation();const n=pq(sel);if(n){setVal(n,s.value);hist(label)}later()};
    repeat.push(()=>{const n=pq(sel);if(!n){if(!s.disabled)s.disabled=true;return}if(s.disabled)s.disabled=false;const k=n.options.length+'|'+(n.options[0]?n.options[0].textContent:'')+'|'+(n.options[n.options.length-1]?n.options[n.options.length-1].textContent:'');
     if(s.dataset.k!==k){s.dataset.k=k;s.replaceChildren(...[...n.options].map(x=>{const y=el('option','',tidy(x.textContent));y.value=x.value;return y}))}if(s.value!==n.value)s.value=n.value});return s},
   step(g,prev,next,k,sel){const go=dir=>{const n=pq(sel);if(!n||!n.options.length)return say('That list is not on the page right now');const i=(n.selectedIndex+dir+n.options.length)%n.options.length;setVal(n,n.options[i].value);say(tidy(n.options[i].textContent))};
    btn(g,prev,k+'p',()=>go(-1),1);btn(g,next,k+'n',()=>go(1),1)},
   rand(g,label,k,sel){return btn(g,label,k,()=>{const n=pq(sel);if(!n||!n.options.length)return say('That list is not on the page right now');const i=Math.floor(Math.random()*n.options.length);setVal(n,n.options[i].value);say(tidy(n.options[i].textContent))},1)},
   num(g,label,sel){const x=field(g,'number',label);x.title=label;x.onchange=ev=>{ev.stopPropagation();const n=pq(sel);if(n&&x.value!==''){setVal(n,x.value);hist(label)}later()};
    repeat.push(()=>{const n=pq(sel);if(!n){if(!x.disabled)x.disabled=true;return}if(x.disabled)x.disabled=false;['min','max','step'].forEach(a=>{if(n.getAttribute(a)!=null)set(x,a,n.getAttribute(a))});if(document.activeElement!==x&&x.value!==n.value)x.value=n.value});return x},
   text(g,label,sel){const x=field(g,'search',label);x.oninput=ev=>{ev.stopPropagation();const n=pq(sel);if(n)setVal(n,x.value)};
    repeat.push(()=>{const n=pq(sel);if(x.disabled===!!n)x.disabled=!n;if(n&&document.activeElement!==x&&x.value!==n.value)x.value=n.value});return x},
   check(g,label,k,sel){const x=btn(g,label,k,()=>{const n=pq(sel);if(!n)return say('That control is not on the page right now');n.click()},1);repeat.push(()=>{const n=pq(sel);set(x,'aria-pressed',String(!!(n&&n.checked)))});return x},
   line(g,prefix,sel){return line(g,()=>{const n=pq(sel);const v=n?tidy(n.value!=null&&n.tagName!=='BUTTON'&&n.tagName!=='LI'?(n.tagName==='SELECT'?(n.selectedOptions[0]||{}).textContent:n.value):n.textContent):'';return v?prefix+v:''})}
  };
  const K={cfg,o,card,fr,fd,fw,el,all,pq,vis,words,csv,tidy,slug,meta,site,parts,pname,pid,phead,items,itext,pitems,ptext,pmd,byId,links,lname,lpath,lkey,lweb,lext,openCard,
   G,pn,repeat,keep,save,say,hist,copy,download,show,reveal,flash,chosen,choose,shownParts,here,group,info,line,btn,tog,field,list,cat,later,run,stop,setVal,fire,clickCard,showAll,R,
   get fi(){return fi},get sl(){return sl},get ll(){return ll}};
  const need=()=>say('The page is not loaded yet');
  const chosenLink=()=>{const L=links();return (ll&&ll.value!==''&&L[+ll.value])||null};
  const F={
   quick(){group('main','')},
   bar(){btn('main','↻ Reload','rl',()=>clickCard('[data-x=pgReload]'));btn('main','⛶ Full screen','fs',()=>clickCard('[data-x=pgFull]'));btn('main','⚙ Page lab 2','lab',()=>{const x=[...card().querySelectorAll('.pgbar button')].find(n=>/Page lab/.test(n.textContent));x?x.click():say('Page lab is not available')})},
   count(fn){line('main',()=>fd()?fn():'The page is not loaded yet – open this card and wait a moment')},
   filter(label){fi=field('main','search',label,o.q||'');fi.oninput=ev=>{ev.stopPropagation();o.q=fi.value;save()};repeat.push(applyFilter)},
   clear(){btn('main','Clear filters','cf',()=>{showAll();save()})},
   jump(){const jl=el('select');jl.setAttribute('aria-label','Jump to a part of the page');G.main.append(jl);jl.onclick=ev=>ev.stopPropagation();jl.onchange=ev=>{ev.stopPropagation();const p=jl.value&&byId(jl.value);if(p){choose(p);flash(phead(p))}jl.value='';later()};
    repeat.push(()=>{const P=parts();const k=P.map(pid).join('|');if(jl.dataset.k!==k){jl.dataset.k=k;const first=el('option','','Jump to…');first.value='';jl.replaceChildren(first,...P.map(p=>{const x=el('option','',pname(p));x.value=pid(p);return x}))}})},
   stepper(){btn('main','◀ Previous part','sp',()=>stepPart(-1),1);btn('main','Next part ▶','sn',()=>stepPart(1),1)},
   find(){fb=field('main','search','Find in the page');fb.onkeydown=ev=>{ev.stopPropagation();if(ev.key==='Enter'){ev.preventDefault();findIt(ev.shiftKey)}};btn('main','Find next','fnx',()=>findIt(false),1);btn('main','Find previous','fpv',()=>findIt(true),1)},
   zoom(){btn('main','A−','zo',()=>{o.z=Math.max(.5,+((o.z||1)-.1).toFixed(2));save()},1);btn('main','A+','zi',()=>{o.z=Math.min(2,+((o.z||1)+.1).toFixed(2));save()},1);btn('main','Zoom 100%','zr',()=>{o.z=1;save()},1)},
   height(){[['Short',500],['Medium',750],['Tall',1000],['Fit window',0]].forEach(([n,h])=>{const x=btn('main','Height: '+n,'h'+h,()=>{o.h=h;save()});repeat.push(()=>set(x,'aria-pressed',String(o.h===h)))})},
   frameKeep(){repeat.push(applyFrame)},
   ends(){btn('main','⇈ Page top','top',()=>{const w=fw();w&&w.scrollTo({top:0,behavior:'smooth'})},1);btn('main','⇊ Page bottom','bot',()=>{const w=fw(),d=fd();w&&d&&w.scrollTo({top:d.documentElement.scrollHeight,behavior:'smooth'})},1)},
   print(){btn('main','🖨 Print the page','print',()=>{const w=fw();w?w.print():need()},1)},
   badge(fn){repeat.push(()=>{const s=card().querySelector('summary');if(!s)return;let b=s.querySelector('.mrg-badge');if(!b){b=el('span','mrg-badge');s.append(b)}txt(b,fd()?' · '+fn():'')})},
   fold(sel){btn('main','Open every folded part','oa',()=>{all(sel||'main details').forEach(g=>g.open=true);say('Every folded part is open')},1);btn('main','Close every folded part','ca',()=>{all(sel||'main details').forEach(g=>g.open=false)},1)},
   brand(){repeat.push(fixBrand)},
   cardLinks(){repeat.push(cardLinks)},
   resume(){btn('main','Continue where I stopped','cont',()=>{const w=fw();if(!w)return;if(!o.pos)return say('No reading position saved yet – scroll the page and it is remembered');w.scrollTo({top:o.pos,behavior:'smooth'})},1);repeat.push(track)},
   where(){line('main',()=>{const w=fw(),d=fd();if(!w||!d)return '';const max=d.documentElement.scrollHeight-w.innerHeight;const s=here();return max>0?'You are '+Math.round(100*Math.min(1,w.scrollY/max))+'% down the page'+(s?' · in “'+pname(s)+'”':''):''})},
   mirror(g,prefix,sel){R.line(g,prefix,sel)},
   /* choosing one part */
   pick(title,open,label,optLabel){group('pick',title,open);sl=list('pick',label||'Part',()=>parts().map(p=>[pid(p),(o.read.includes(pid(p))?'✓ ':'')+(optLabel?optLabel(p):pname(p))]),'part')},
   showMe(){btn('pick','Show me','show',()=>{const p=chosen();flash(p&&phead(p))},1)},
   only(label){tog('pick',label||'Only this part','only','only')},
   partInfo(fn){line('pick',()=>{const p=chosen();return p?fn(p):''})},
   copyPart(label){btn('pick',label||'Copy this part','cps',()=>{const p=chosen();p?copy(ptext(p)):say('Choose one first')},1)},
   read(on,off){const rb=btn('pick',off,'read',()=>{const p=chosen();if(!p)return;const id=pid(p);o.read=o.read.includes(id)?o.read.filter(x=>x!==id):o.read.concat(id);save()},1);repeat.push(()=>{const p=chosen();const v=!!p&&o.read.includes(pid(p));txt(rb,v?on:off);set(rb,'aria-pressed',String(v))})},
   readLine(word){line('pick',()=>{const P=parts();return P.length?word+' '+P.filter(p=>o.read.includes(pid(p))).length+' of '+P.length:''})},
   nextUnread(label,done){btn('pick',label,'nu',()=>{const p=parts().find(x=>!o.read.includes(pid(x)));if(!p)return say(done);choose(p);flash(phead(p))},1)},
   forgetRead(label){btn('pick',label,'fr',()=>{if(!o.read.length)return say('Nothing is marked');if(confirm('Forget all '+o.read.length+' marks?')){o.read=[];save()}})},
   marks(){repeat.push(marks)},
   star(){const sb=btn('pick','☆ Star','star',()=>{const p=chosen();if(!p)return;const id=pid(p);o.fav=o.fav.includes(id)?o.fav.filter(x=>x!==id):o.fav.concat(id);save()},1);repeat.push(()=>{const p=chosen();const v=!!p&&o.fav.includes(pid(p));txt(sb,v?'★ Unstar':'☆ Star');set(sb,'aria-pressed',String(v))})},
   starBtns(){const w=el('div','mrg-cat');G.pick.append(w);repeat.push(()=>{const P=parts();const k=o.fav.join('|')+'/'+P.length;if(w.dataset.k===k)return;w.dataset.k=k;w.replaceChildren(...o.fav.map(byId).filter(Boolean).map(p=>{const b=el('button','','★ '+pname(p));b.type='button';b.onclick=ev=>{ev.stopPropagation();choose(p);flash(phead(p));later()};return b}))})},
   clearStars(){btn('pick','Clear stars','cs',()=>{if(!o.fav.length)return say('Nothing is starred');if(confirm('Remove all '+o.fav.length+' stars?')){o.fav=[];save()}})},
   starOnly(){tog('pick','Only my starred','staronly','starOnly')},
   random(label,pool){btn('pick',label,'rnd',()=>{const B=(pool?pool():items()).filter(i=>i.offsetParent);if(!B.length)return say('Nothing is shown');const i=B[Math.floor(Math.random()*B.length)];const p=parts().find(x=>x.contains(i));if(p)choose(p);flash(i)},1)},
   speak(){btn('pick','🔊 Read this part aloud','speak',()=>{const p=chosen();if(!p)return say('Choose one first');if(!('speechSynthesis' in window))return say('This browser cannot read aloud');stop();const u=new SpeechSynthesisUtterance(ptext(p));u.lang='en';u.onend=()=>say('Finished reading “'+pname(p)+'”');speechSynthesis.speak(u);say('Reading “'+pname(p)+'” aloud')},1);btn('pick','■ Stop reading','quiet',()=>{stop();say('Stopped')})},
   last(){line('pick',()=>{const p=o.last&&byId(o.last);return p?'Last part you were in: '+pname(p):''})},
   /* links on the page */
   linkPick(title,label){group('links',title,false);ll=list('links',label||'Link',()=>links().map((a,i)=>[String(i),lname(a)+(lkey(a)?'':lext(a)?' ↗':' (web)')]),null,'The page has no links')},
   linkApp(){btn('links','Open in the app','lo',()=>{const a=chosenLink();if(!a)return say('Choose a link first');const k=lkey(a);if(k){openCard(k);say('Opened “'+lname(a)+'”')}else say('That page has no card in this app – use Open on the web')},1)},
   linkWeb(){btn('links','Open on the web','lw',()=>{const a=chosenLink();const u=a&&lweb(a);u?window.open(u,'_blank','noopener'):say('Choose a link first')},1)},
   linkCopy(){btn('links','Copy the web address','lc',()=>{const a=chosenLink();const u=a&&lweb(a);u?copy(u):say('Choose a link first')},1)},
   linkInfo(){line('links',()=>{const a=chosenLink();if(!a)return '';const p=lpath(a),k=lkey(a);return (p||'no address')+' · '+(k?'has a card in this app':lext(a)?'another website':'web only')})},
   linkCount(){line('links',()=>{const L=links();return L.length?L.filter(lkey).length+' of '+L.length+' links lead to a card in this app':''})},
   linkShow(){btn('links','Show it on the page','ls',()=>{const a=chosenLink();a?flash(a):say('Choose a link first')},1)},
   linksCopy(){btn('links','Copy every link','lca',()=>{const L=links();L.length?copy(L.map(a=>lname(a)+' – '+lweb(a)).join('\n')):say('The page has no links')},1)},
   linksCsv(name){btn('links','Save the links as CSV','lcsv',()=>download('Link,Address,Card in this app\n'+links().map(a=>[lname(a),lweb(a),lkey(a)?'yes':'no'].map(csv).join(',')).join('\n'),name,'text/csv'),1)},
   /* copy and save */
   out(title){group('out',title||'Copy and save',false)},
   copyAll(label){btn('out',label,'ca2',()=>copy(parts().map(ptext).join('\n\n')),1)},
   copyShown(label){btn('out',label,'cv',()=>copy(shownParts().map(ptext).join('\n\n')||'Nothing is shown'),1)},
   copyStarred(label){btn('out',label,'cst',()=>o.fav.length?copy(parts().filter(p=>o.fav.includes(pid(p))).map(ptext).join('\n\n')):say('Nothing is starred yet'),1)},
   saveText(name){btn('out','Save as text','st',()=>download(parts().map(ptext).join('\n\n'),name,'text/plain'),1)},
   saveMd(name,title){btn('out','Save as Markdown','md',()=>download('# '+title+'\n\n'+parts().map(pmd).join('\n\n')+'\n',name,'text/markdown'),1)},
   saveHtml(name,title,sel){btn('out','Save as a web page','html',()=>{const src=pq(sel||'main');if(!src)return need();const mn=src.cloneNode(true);mn.querySelectorAll('script,style,button,input,select,textarea,canvas').forEach(x=>x.remove());mn.querySelectorAll('[style]').forEach(x=>x.removeAttribute('style'));mn.querySelectorAll('details').forEach(x=>x.open=true);
    download('<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>body{font:16px/1.55 system-ui,sans-serif;max-width:76ch;margin:2em auto;padding:0 1em;color:#14213d}h2,summary{font-weight:700;margin-top:1.4em}table{border-collapse:collapse}td,th{border:1px solid #c4cfdf;padding:.2em .5em;text-align:left}code{background:#e4eaf3;padding:0 .3em}</style><body>'+mn.innerHTML+'</body></html>',name,'text/html')},1)},
   saveCsv(label,name,fn){btn('out',label,'csv',()=>download(fn(),name,'text/csv'),1)},
   hint(g,text){G[g].append(el('p','mrg-hint',text))},
   /* looks */
   looks(title){group('look',title||'Look',false)},
   look(label,key,css){looks.push([key,css]);tog('look',label,'k'+key,key)},
   styles(){repeat.push(applyStyle)},
   stripLooks(){tog('look','Large buttons','big','big');tog('look','Compact','compact','compact');tog('look','High contrast strip','hc','hc');btn('look','Reset the look','rlook',()=>{stripLooks.concat(looks.map(l=>l[0])).forEach(k=>o[k]=false);save()});repeat.push(()=>stripLooks.forEach(k=>pn.classList.toggle('mrg-'+k,!!o[k])))},
   views(extra){group('sets','Saved views',false);const snapKeys=['q','only','starOnly','part'].concat(looks.map(l=>l[0]),extra||[]);
    const vl=list('sets','Saved views',()=>Object.keys(o.sets).map(n=>[n,n]),null,'No saved views yet');const vn=field('sets','text','Name for this view');
    btn('sets','Save view','vsv',()=>{const n=vn.value.trim()||'View '+(Object.keys(o.sets).length+1);const s={};snapKeys.forEach(k=>s[k]=o[k]);o.sets[n]=s;save();vn.value='';say('Saved “'+n+'”')});
    btn('sets','Apply view','vap',()=>{const r=o.sets[vl.value];if(!r)return say('Choose a saved view first');Object.assign(o,r);if(fi)fi.value=o.q||'';save();say('View applied')});
    btn('sets','Delete view','vdl',()=>{const n=vl.value;if(n&&o.sets[n]&&confirm('Delete “'+n+'”?')){delete o.sets[n];save()}});
    line('sets',()=>o.hist.length?'Recent: '+o.hist.slice(0,6).join(' · '):'')},
   help(paras,keyList,onKey){group('help','Help',false);paras.forEach(p=>G.help.append(el('p','',p)));if(keyList&&keyList.length){const ul=el('ul');keyList.forEach(([k,tx])=>ul.append(el('li','',k+': '+tx)));G.help.append(ul)}
    keys=ev=>{if(ev.target.matches('input,select,textarea')||ev.ctrlKey||ev.metaKey||ev.altKey)return;if(ev.key==='/'&&fi){ev.preventDefault();fi.focus()}else if(ev.key==='['&&cfg.parts)stepPart(-1);else if(ev.key===']'&&cfg.parts)stepPart(1);else if(onKey)onKey(ev,K)}},
   remember(){Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=='DETAILS')return;if(k in o.open)d.open=o.open[k];d.addEventListener('toggle',()=>{o.open[k]=d.open;save()})});
    repeat.push(()=>{const ok=!!fd();pn.querySelectorAll('[data-need]').forEach(b=>{if(b.disabled===ok)b.disabled=!ok})});line('main',()=>lastMsg?'Last: '+lastMsg:'')},
   reset(what){btn('help','Reset strip settings','reset',()=>{if(confirm('Forget '+what+'?')){const keepOpen={open:o.open};Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,DEF(),keepOpen);if(fi)fi.value='';stop();save();say('Strip settings reset')}})}
  };
  K.F=F;K.applyFilter=applyFilter;
  const steps=cfg.steps(K,F);
  steps.forEach((s,i)=>{try{s[1]()}catch(e){console.warn(cfg.key,'step',i+1,e)}});
  pn.prepend(msg);body.before(pn);
  keyFn=keys;cur={pn,run,later};run()
 }
 function check(){const c=card();if(!c||!c.querySelector('.pgbody')||c.querySelector('.mrg-es'))return;try{build()}catch(e){console.warn(cfg.key,'build',e)}}
 function start(){setInterval(()=>{check();const c=card();if(c&&c.open&&cur&&cur.pn.isConnected)cur.run()},600);
  document.addEventListener('keydown',ev=>{const c=card();if(c&&c.open&&cur&&cur.pn.isConnected&&keyFn&&!ev.defaultPrevented&&fd())keyFn(ev)})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
};
