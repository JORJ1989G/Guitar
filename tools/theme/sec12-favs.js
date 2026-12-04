/* Section 12: Favourites. Search, sort, safe delete with undo, practice tour and backup. */
(function(){
 function start(){
  var sec=document.getElementById('sec_favs'),box=document.getElementById('favs');
  if(!sec||!box||!box.querySelector('.row'))return setTimeout(start,500);
  if(sec.querySelector('.mrg-nav'))return;
  var repeat=[],f={q:'',type:'',sort:'',edit:false,list:false,large:false},trash=[],tour=0,secs=10,current='',sorted=false,quiet=false;
  var el=(t,cls,text)=>{const e=document.createElement(t);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  var set=(e,k,v)=>{if(e&&e.getAttribute(k)!==v)e.setAttribute(k,v)};
  var txt=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v};
  var wraps=()=>[...box.querySelectorAll('.chips>span')].filter(w=>w.querySelector('[data-act=favGo]'));
  var shown=()=>wraps().filter(w=>!w.classList.contains('mrg-off')).sort((a,b)=>(+a.style.order||0)-(+b.style.order||0));
  function info(w){const go=w.querySelector('[data-act=favGo]');return {go,del:w.querySelector('[data-act=favDel]'),i:+go.dataset.i,label:go.querySelector('b').textContent,mode:go.querySelector('small').textContent}}
  var norm=s=>s.toLowerCase().replace(/♯/g,'#').replace(/♭/g,'b');
  var stored=()=>{try{return JSON.parse(localStorage.getItem('fretlab.v7')).favs||[]}catch(e){return []}};
  var same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  var listText=()=>'My favourites\n'+shown().map(w=>{const x=info(w);return x.label+' ('+x.mode+')'}).join('\n');
  function say(m){txt(msg,m);clearTimeout(say.t);say.t=setTimeout(()=>txt(msg,''),3500)}
  function proxy(attrs){const b=el('button');b.type='button';b.hidden=true;Object.assign(b.dataset,attrs);document.body.append(b);b.click();b.remove()}
  function remove(i,silent){quiet=silent;const n=wraps().length,hit=()=>wraps().find(w=>info(w).i===i),w=hit();if(w){info(w).del.click();if(wraps().length===n&&hit())info(hit()).del.click()}quiet=false}
  function addView(){proxy({act:'fav'});setTimeout(()=>{main.dispatchEvent(new Event('mrg-added'));later()},250)}
  function importList(list){const i=el('input');i.type='file';i.dataset.xi='favImp';i.hidden=true;const d=new DataTransfer();d.items.add(new File([JSON.stringify({favs:list})],'undo.json',{type:'application/json'}));i.files=d.files;document.body.append(i);i.dispatchEvent(new Event('change',{bubbles:true}));setTimeout(()=>{i.remove();later()},600)}
  function open(w){if(w)info(w).go.click()}
  function step(d){const l=shown();if(!l.length){stop();return}let i=l.findIndex(w=>info(w).label===current);open(l[i<0?(d>0?0:l.length-1):(i+d+l.length)%l.length])}
  function stop(){clearInterval(tour);tour=0;later()}
  function copy(t,ok){const old=()=>{const a=el('textarea');a.value=t;document.body.append(a);a.select();let d=false;try{d=document.execCommand('copy')}catch(e){}a.remove();say(d?ok:'Copying is blocked in this browser')};navigator.clipboard?navigator.clipboard.writeText(t).then(()=>say(ok),old):old()}
  function download(name,text){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
  var nav=el('div','mrg-nav'),filters=el('div','mrg-filters'),status=el('div','mrg-status'),count=el('span'),msg=el('span','mrg-msg'),empty=el('div','mrg-empty'),nomatch=el('div','mrg-nomatch','Nothing matches. Press “Clear” to see everything.'),main=nav;
  status.append(count,msg);nomatch.classList.toggle('mrg-gone',true);box.before(nav,filters,status,empty,nomatch);
  function button(t,id,fn,cls){const b=el('button',cls||'',t);b.type='button';b.dataset.do=id;b.onclick=()=>{fn();later()};nav.append(b)}
  function pick(label,opts,key){const w=el('label','',label),s=el('select');s.dataset.k=key;opts.forEach(o=>s.add(new Option(o[1],o[0])));s.onchange=()=>{f[key]=s.value;later()};w.append(s);filters.append(w)}
  var press=(id,on)=>set(nav.querySelector('[data-do='+id+']'),'aria-pressed',String(!!on));
  var mo=new MutationObserver(()=>later());
  function run(){mo.disconnect();repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('favs',i,e)}});mo.observe(box,{childList:true,subtree:true})}
  var t;function later(){clearTimeout(t);t=setTimeout(run,80)}
  var steps=[
  // 1. A big “Save this view” button on the card
  ()=>{button('★ Save this view','add',addView,'main')},
  // 2. Saving the same view twice is prevented
  ()=>{main.addEventListener('mrg-added',()=>{const l=stored();if(l.length>1&&l.slice(1).some(x=>same(x,l[0]))){remove(0,true);say('That view is already saved')}else say('Saved '+(l[0]?.label||''))})},
  // 3. The button names what will be saved
  ()=>{repeat.push(()=>{const t=(document.querySelector('#info .big')?.textContent||'').trim();set(nav.querySelector('[data-do=add]'),'title',t?'Save '+t:'Save the current view')})},
  // 4. A counter shows how full the list is
  ()=>{repeat.push(()=>{const n=wraps().length;txt(count,n?n+' of 40 saved':'Nothing saved yet')})},
  // 5. A warning appears when the list is almost full
  ()=>{repeat.push(()=>{const n=wraps().length;if(n>=36)txt(count,n+' of 40 saved – the oldest drop off after 40')})},
  // 6. A helpful empty message explains how to start
  ()=>{empty.append(el('b','','No favourites yet'),el('p','','Set up a scale or chord you like, then press “Save this view”.'))},
  // 7. The empty message only shows when the list is empty
  ()=>{repeat.push(()=>{empty.classList.toggle('mrg-gone',!!wraps().length)})},
  // 8. List tools stay hidden until something is saved
  ()=>{repeat.push(()=>{const has=!!wraps().length;sec.classList.toggle('mrg-none-saved',!has)})},
  // 9. Search saved favourites by name
  ()=>{const i=el('input');i.type='search';i.placeholder='Search favourites';i.setAttribute('aria-label','Search favourites');i.dataset.k='q';i.oninput=()=>{f.q=i.value;later()};filters.append(i)},
  // 10. Filter by type
  ()=>{pick('Type',[['','All types'],['scales','Scales'],['chords','Chords'],['intervals','Intervals'],['progress','Progressions']],'type')},
  // 11. Sort newest, oldest, by name or by type
  ()=>{pick('Order',[['','As saved'],['old','Oldest first'],['name','Name A–Z'],['mode','Type']],'sort')},
  // 12. Clear search and filters in one tap
  ()=>{const b=el('button','','Clear');b.type='button';b.dataset.do='clearf';b.onclick=()=>{f.q='';f.type='';f.sort='';filters.querySelectorAll('input,select').forEach(x=>x.value='');later()};filters.append(b)},
  // 13. Matching favourites stay and others hide
  ()=>{repeat.push(()=>{wraps().forEach(w=>{const x=info(w);w.classList.toggle('mrg-off',!((!f.type||x.mode===f.type)&&(!f.q||norm(x.label+' '+x.mode).includes(norm(f.q)))))})})},
  // 14. Sorting reorders the list on screen
  ()=>{repeat.push(()=>{if(f.sort||sorted){sorted=!!f.sort;const key={old:x=>String(1000-x.i).padStart(5,'0'),name:x=>x.label,mode:x=>x.mode+x.label}[f.sort];const l=wraps().map(w=>({w,...info(w)}));if(key)l.sort((a,b)=>key(a).localeCompare(key(b),undefined,{numeric:true}));else l.sort((a,b)=>a.i-b.i);l.forEach((x,n)=>{if(x.w.style.order!==String(n))x.w.style.order=n})}})},
  // 15. A message appears when the search finds nothing
  ()=>{repeat.push(()=>{nomatch.classList.toggle('mrg-gone',!(wraps().length&&!shown().length))})},
  // 16. The count includes how many are showing
  ()=>{repeat.push(()=>{const n=wraps().length,s=shown().length;if(n&&s!==n)txt(count,'Showing '+s+' of '+n)})},
  // 17. Each card spells out its type in words
  ()=>{repeat.push(()=>{wraps().forEach(w=>{const x=info(w),s=w.querySelector('small');if(s)set(s,'data-nice',({scales:'Scale',chords:'Chord',intervals:'Intervals',progress:'Progression',explore:'Explore',quiz:'Quiz'})[x.mode]||x.mode)})})},
  // 18. Each type has its own colour stripe
  ()=>{repeat.push(()=>{wraps().forEach(w=>set(w,'data-mode',info(w).mode))})},
  // 19. Cards are numbered for quick reference
  ()=>{repeat.push(()=>{wraps().forEach(w=>set(w,'data-n',String(info(w).i+1)))})},
  // 20. Each card says what tapping it does
  ()=>{repeat.push(()=>{wraps().forEach(w=>{const x=info(w);set(x.go,'aria-label','Open favourite '+x.label+' ('+x.mode+')')})})},
  // 21. Delete buttons name the favourite they remove
  ()=>{repeat.push(()=>{wraps().forEach(w=>{const x=info(w);set(x.del,'aria-label','Delete '+x.label);set(x.del,'title','Delete '+x.label)})})},
  // 22. The last opened favourite is highlighted
  ()=>{repeat.push(()=>{wraps().forEach(w=>w.classList.toggle('mrg-cur',info(w).label===current))})},
  // 23. Opening a card is confirmed in words
  ()=>{box.addEventListener('click',ev=>{const b=ev.target.closest('[data-act=favGo]');if(!b)return;current=info(b.closest('span')).label;say('Opened '+current);later()},true)},
  // 24. Newest card is brought into view after saving
  ()=>{main.addEventListener('mrg-added',()=>setTimeout(()=>wraps().find(w=>info(w).i===0)?.scrollIntoView({block:'nearest'}),150))},
  // 25. Delete buttons stay hidden until you choose Edit
  ()=>{button('✎ Edit list','edit',()=>{f.edit=!f.edit})},
  // 26. The Edit button shows when editing
  ()=>{repeat.push(()=>{press('edit',f.edit);sec.classList.toggle('mrg-edit',!!f.edit);txt(nav.querySelector('[data-do=edit]'),f.edit?'Done editing':'✎ Edit list')})},
  // 27. Every deletion is remembered for undo
  ()=>{box.addEventListener('click',ev=>{const b=ev.target.closest('[data-act=favDel]');if(!b)return;const x=stored()[+b.dataset.i];if(x&&!quiet){trash.push([x]);say('Deleted '+x.label+' – Undo brings it back')}},true)},
  // 28. Undo the last deletion
  ()=>{button('↶ Undo delete','undo',()=>{const l=trash.pop();if(l){importList(l);say('Restored')}})},
  // 29. Undo is only offered when there is something to restore
  ()=>{repeat.push(()=>{const b=nav.querySelector('[data-do=undo]');b.hidden=!trash.length})},
  // 30. Delete everything needs a second press to confirm
  ()=>{button('Delete all','wipe',()=>{const b=nav.querySelector('[data-do=wipe]');if(!b.dataset.arm){b.dataset.arm=1;txt(b,'Press again to delete all');setTimeout(()=>{delete b.dataset.arm;txt(b,'Delete all')},3500);return}delete b.dataset.arm;txt(b,'Delete all');const all=stored().slice();for(let n=wraps().length;n>0;n--)remove(0,true);trash.push(all);say('All deleted – Undo brings them back')})},
  // 31. Delete all only appears while editing
  ()=>{repeat.push(()=>{nav.querySelector('[data-do=wipe]').hidden=!f.edit})},
  // 32. Delete key removes the focused favourite
  ()=>{box.addEventListener('keydown',ev=>{const b=ev.target.closest('[data-act=favGo]');if(!b||ev.key!=='Delete')return;ev.preventDefault();ev.stopPropagation();const w=b.closest('span');info(w).del.click();setTimeout(()=>shown()[0]?.querySelector('[data-act=favGo]').focus(),150)},true)},
  // 33. Arrow keys move between favourites
  ()=>{box.addEventListener('keydown',ev=>{const b=ev.target.closest('[data-act=favGo]'),d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[ev.key];if(!b||!d)return;ev.preventDefault();ev.stopPropagation();const l=shown(),i=l.indexOf(b.closest('span'));l[(i+d+l.length)%l.length]?.querySelector('[data-act=favGo]').focus()},true)},
  // 34. Open the previous favourite
  ()=>{button('‹ Previous','prev',()=>step(-1))},
  // 35. Open the next favourite
  ()=>{button('Next ›','next',()=>step(1))},
  // 36. Open a random favourite
  ()=>{button('🎲 Random','rand',()=>{const l=shown().filter(w=>info(w).label!==current);open(l[Math.random()*l.length|0]||shown()[0])})},
  // 37. Play through favourites as a practice tour
  ()=>{button('▶ Practice tour','tour',()=>{if(tour){stop();return}step(1);tour=setInterval(()=>step(1),secs*1000)})},
  // 38. Choose how long each tour stop lasts
  ()=>{const w=el('label','','Tour pace'),s=el('select');s.dataset.k='pace';[[5,'5 seconds'],[10,'10 seconds'],[30,'30 seconds'],[60,'1 minute']].forEach(o=>s.add(new Option(o[1],o[0])));s.value='10';s.onchange=()=>{secs=+s.value;if(tour){stop();nav.querySelector('[data-do=tour]').click()}};w.append(s);nav.append(w)},
  // 39. The tour button turns into a stop button
  ()=>{repeat.push(()=>{press('tour',!!tour);txt(nav.querySelector('[data-do=tour]'),tour?'■ Stop tour':'▶ Practice tour')})},
  // 40. Closing the card ends the tour
  ()=>{sec.addEventListener('toggle',()=>{if(!sec.open)stop()})},
  // 41. Escape ends the tour
  ()=>{sec.addEventListener('keydown',ev=>{if(ev.key==='Escape')stop()})},
  // 42. Switching away from the page ends the tour
  ()=>{document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})},
  // 43. Moving buttons are disabled when nothing shows
  ()=>{repeat.push(()=>{const n=!shown().length;['prev','next','rand','tour','copy','save'].forEach(k=>{const b=nav.querySelector('[data-do='+k+']');if(b.disabled!==n)b.disabled=n})})},
  // 44. Copy the list as text
  ()=>{button('Copy list','copy',()=>copy(listText(),'List copied'))},
  // 45. Save the list as a text file
  ()=>{button('Save as text','save',()=>download('favourites.txt',listText()))},
  // 46. Back up favourites to a file
  ()=>{button('⬇ Back up','backup',()=>{if(!stored().length){say('Nothing to back up yet');return}download('manicrulesguitar-favourites.json',JSON.stringify({app:'ManicRulesGuitar',favs:stored()},null,1));say('Backup saved')})},
  // 47. Restore favourites from a backup file
  ()=>{const l=el('label','mrg-file','⬆ Restore'),i=el('input');i.type='file';i.accept='.json,application/json';i.dataset.xi='favImp';i.setAttribute('aria-label','Restore favourites from a backup file');l.append(i);l.tabIndex=0;l.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();i.click()}};nav.append(l)},
  // 48. Jump to the neck to see the opened view
  ()=>{button('Show the neck ↑','neck',()=>{const p=document.getElementById('sec_fretboard')||document.querySelector('details.sec');p.open=true;p.scrollIntoView({block:'start'})})},
  // 49. Switch between tiles and a one-per-line list
  ()=>{button('List view','list',()=>{f.list=!f.list})},
  // 50. The list-view button shows its state
  ()=>{repeat.push(()=>{press('list',f.list);sec.classList.toggle('mrg-list',!!f.list)})},
  // 51. Larger cards for easy tapping
  ()=>{button('Large cards','large',()=>{f.large=!f.large})},
  // 52. The large-cards button shows its state
  ()=>{repeat.push(()=>{press('large',f.large);sec.classList.toggle('mrg-large',!!f.large)})},
  // 53. View choices are remembered
  ()=>{try{const o=JSON.parse(localStorage.getItem('mrg.favs'))||{};f.list=!!o.list;f.large=!!o.large}catch(e){}},
  // 54. View choices are saved when changed
  ()=>{repeat.push(()=>{try{localStorage.setItem('mrg.favs',JSON.stringify({list:f.list,large:f.large}))}catch(e){}})},
  // 55. Messages are announced politely
  ()=>{set(msg,'role','status')},
  // 56. Tool bar is named for screen readers
  ()=>{set(nav,'role','group');set(nav,'aria-label','Favourites tools')},
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('favs step',i,e)}});
  run();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
