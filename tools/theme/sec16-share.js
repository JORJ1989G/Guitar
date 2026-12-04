/* Section 16: Share, export and backup. Each step is one numbered improvement; actions drive the app's own buttons. */
(()=>{
 function start(){
  const card=document.getElementById('tools');if(!card||!card.querySelector('#codeBox')){return setTimeout(start,300)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},classic:false,last:0};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.share')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.share',JSON.stringify(o))}catch(e){}};
  const panel=el('div','mrg-share'),quick=el('div','mrg-quick'),msg=el('p','mrg-msg'),search=el('input'),empty=el('p','mrg-hint mrg-gone'),G={},repeat=[],tiles=[];
  let today,file,drop,preview,describe,apply_,cancel,undoFull,bad,safe,box,favFile,wipe,pending=null,lastCode='',history_='',t,m;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v};
  const say=s=>{if(!s)return;msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',9000)};
  const q=k=>panel.querySelector('[data-m="'+k+'"]');
  const real=s=>[...card.querySelectorAll(s)].find(n=>!panel.contains(n))||[...document.querySelectorAll(s)].find(n=>!panel.contains(n));
  const press=(s,done)=>{const r=real(s);if(!r)return say('That action is not available here');r.click();say(done);later()};
  const keys=()=>Object.keys(localStorage).filter(k=>/^(fretlab|mrg)[.]/.test(k));
  const write=d=>{keys().forEach(k=>localStorage.removeItem(k));Object.entries(d).forEach(([k,v])=>localStorage.setItem(k,v))};
  const code=()=>{const r=real('#codeBox'),keep=r.value,copyWas=navigator.clipboard&&navigator.clipboard.writeText;let c='';
   if(copyWas)navigator.clipboard.writeText=()=>Promise.resolve();try{real('[data-act=copyCode]').click();c=r.value}finally{if(copyWas)navigator.clipboard.writeText=copyWas;r.value=keep}return c};
  const viewName=()=>{const h=document.querySelector('#fbSvg')&&document.querySelector('#fbSvg').getAttribute('aria-label');const s=real('#selTuning');const st=window.__fretlab&&window.__fretlab.state,K=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];const title=(st&&K[st.pc]?K[st.pc]+' ':'')+(document.title||'').split(' – ')[0].toLowerCase();return title+(s&&s.selectedOptions[0]?', '+s.selectedOptions[0].textContent:'')};
  const copy=(s,done)=>{const no=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say(done),no):no()};
  const download=(text,name)=>{const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
  function read(f){if(!f)return;f.text().then(s=>{const d=JSON.parse(s);
    if(d&&d.app==='ManicRulesGuitar full backup'&&d.data){const data=safe(d.data);if(!Object.keys(data).length)return bad();pending=()=>{if(!undoFull()&&!confirm('Undo will not be possible for this restore. Continue?'))return;write(data);location.reload()};show(describe({made:d.made,data}))}
    else if(d&&typeof d==='object'&&!Array.isArray(d)&&('root' in d||'scale' in d||'__library' in d)){pending=()=>{const r=real('#fileIn'),x=new DataTransfer();x.items.add(f);r.files=x.files;r.dispatchEvent(new Event('change',{bubbles:true}));preview.classList.add('mrg-gone');say('Settings backup loaded')};show('Settings backup'+(d.__library?' with your library':'')+'.')}
    else bad()}).catch(()=>bad())}
  function show(text){preview.replaceChildren(el('span','',text),apply_,cancel);apply_.onclick=ev=>{ev.stopPropagation();const p=pending;pending=null;if(p)p()};preview.classList.remove('mrg-gone');msg.textContent=''}
  function group(k,title,open){const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);panel.append(d);G[k]=body}
  function tile(g,label,hint,key,fn){const w=el('div','mrg-tile'),b=el('button','',label);b.type='button';b.dataset.m=key;b.onclick=ev=>{ev.stopPropagation();fn()};w.append(b,el('span','mrg-hint',hint));G[g].append(w);tiles.push({w,text:(label+' '+hint).toLowerCase()})}
  function filter(){const s=search.value.trim().toLowerCase();let n=0;tiles.forEach(x=>{const on=!s||x.text.includes(s);x.w.classList.toggle('mrg-off',!on);if(on)n++});
   panel.querySelectorAll('details').forEach(d=>{const any=d.querySelector('.mrg-tile:not(.mrg-off):not(.mrg-gone)');d.classList.toggle('mrg-gone',!!s&&!any);if(s&&any)d.open=true;else if(!s&&d.dataset.s){const k=Object.keys(G).find(k=>d.contains(G[k]));d.open=k in o.open?o.open[k]:d.dataset.s==='1'}if(!s)delete d.dataset.s;else if(!d.dataset.s)d.dataset.s=d.open?'1':'0'});
   empty.classList.toggle('mrg-gone',n>0);txt(empty,'Nothing matches “'+search.value.trim()+'”. Try a shorter word.')}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('share',i,e)}})}
  function later(){clearTimeout(t);t=setTimeout(run,120)}
  const steps=[
()=>{panel.append(quick);quick.setAttribute("aria-label","Common jobs");[["💾 Back up everything","full"],["🔗 Copy link to this view","link"],["🖼 Save a picture","png"]].forEach(([l,k])=>{const x=el("button","mrg-main",l);x.type="button";x.dataset.q=k;x.onclick=ev=>{ev.stopPropagation();q(k).click()};quick.append(x)})},
()=>{msg.setAttribute("role","status");panel.append(msg)},
()=>{panel.append(search);search.type="search";search.placeholder="Search, e.g. picture, link, log";search.setAttribute("aria-label","Search sharing and backup actions");search.oninput=ev=>{ev.stopPropagation();filter()}},
()=>{panel.append(empty)},
()=>{group("back",'Back up',true)},
()=>{{const n=el("div","mrg-info");G.back.append(n);repeat.push(()=>txt(n,o.last?"Last full backup: "+new Date(o.last).toLocaleString():"You have not made a full backup on this device yet."))}},
()=>{{const n=el("div","mrg-info");G.back.append(n);repeat.push(()=>txt(n,o.last&&Date.now()-o.last>12096e5?"It has been over two weeks. A new backup is a good idea.":""))}},
()=>{{const n=el("div","mrg-info");G.back.append(n);repeat.push(()=>txt(n,keys().length+" saved items, about "+Math.max(1,Math.round(keys().reduce((a,k)=>a+k.length+(localStorage.getItem(k)||"").length,0)/1024))+" KB"))}},
()=>{tile("back",'Back up everything','Settings, favourites, notes, logs, saved songs, patterns and profiles in one file.',"full",()=>{const d={app:"ManicRulesGuitar full backup",made:new Date().toISOString(),data:{}};keys().forEach(k=>d.data[k]=localStorage.getItem(k));download(JSON.stringify(d),"guitar-full-backup-"+today()+".json");o.last=Date.now();save();say("Full backup saved ("+Object.keys(d.data).length+" items)")})},
()=>{today=()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())}},
()=>{tile("back",'Settings and library only','The smaller backup file this app has always made.',"basic",()=>{press("[data-act=backup]","Backup saved")})},
()=>{G.back.append(el("p","mrg-hint",'Keep a copy somewhere other than this device, such as email or cloud storage. Clearing browser data removes what is saved here.'))},
()=>{group("rest",'Restore from a file',false)},
()=>{file=el("input","mrg-gone");file.type="file";file.accept=".json,application/json";G.rest.append(file);tile("rest","Choose a backup file…","Works with both kinds of backup.","choose",()=>file.click());file.onchange=ev=>{ev.stopPropagation();read(file.files[0]);file.value=""}},
()=>{drop=el("div","mrg-drop","…or drop a backup file here");G.rest.append(drop);["dragover","dragenter"].forEach(n=>drop.addEventListener(n,ev=>{ev.preventDefault();drop.classList.add("mrg-over")}));drop.addEventListener("dragleave",()=>drop.classList.remove("mrg-over"));drop.addEventListener("drop",ev=>{ev.preventDefault();drop.classList.remove("mrg-over");read(ev.dataTransfer.files[0])})},
()=>{preview=el("div","mrg-preview mrg-gone");preview.setAttribute("role","status");G.rest.append(preview)},
()=>{describe=d=>{const k=Object.keys(d.data);return"Full backup from "+(d.made?new Date(d.made).toLocaleString():"an unknown date")+": "+k.length+" items"+(k.includes("fretlab.v7")?", including your settings":"")+(k.includes("fretlab.lib")?" and your library":"")+"."}},
()=>{apply_=el("button","mrg-main","Restore this backup");apply_.type="button";cancel=el("button","","Cancel");cancel.type="button";cancel.onclick=ev=>{ev.stopPropagation();pending=null;preview.classList.add("mrg-gone")}},
()=>{undoFull=()=>{const d={};keys().forEach(k=>d[k]=localStorage.getItem(k));try{sessionStorage.setItem("mrg.undo",JSON.stringify(d))}catch(e){return false}return true}},
()=>{tile("rest","Undo the last restore","Puts back what was here before.","unrestore",()=>{const s=sessionStorage.getItem("mrg.undo");if(!s)return say("Nothing to undo");write(JSON.parse(s));sessionStorage.removeItem("mrg.undo");location.reload()});repeat.push(()=>q("unrestore").parentElement.classList.toggle("mrg-gone",!sessionStorage.getItem("mrg.undo")))},
()=>{bad=()=>{pending=null;preview.classList.add("mrg-gone");say("That file is not a backup from this app. Nothing was changed.")}},
()=>{safe=d=>Object.fromEntries(Object.entries(d).filter(([k,v])=>/^(fretlab|mrg)[.]/.test(k)&&typeof v==="string"))},
()=>{group("share",'Share this view',true)},
()=>{{const n=el("div","mrg-info");G.share.append(n);repeat.push(()=>txt(n,"Sharing: "+viewName()))}},
()=>{tile("share",'Copy link to this view','Paste it in a message; it opens with the same key, scale and tuning.',"link",()=>{press("[data-act=copyLink]","Link copied");later()})},
()=>{{const n=el("div","mrg-info");G.share.append(n);repeat.push(()=>txt(n,/^file:|localhost|127\.0\.0\.1/.test(location.href)?"This copy of the app runs from your device, so links will not open elsewhere. Send a code instead.":""))}},
()=>{tile("share",'Share…','Send the link with another app.',"native",()=>{const u=location.href.split("#")[0]+"#s="+code();if(navigator.share)navigator.share({title:"Guitar view: "+viewName(),url:u}).catch(()=>{});else copy(u,"Sharing is not available here, so the link was copied")})},
()=>{tile("share",'Email the link','Opens your mail app.',"mail",()=>{location.href="mailto:?subject="+encodeURIComponent("Guitar view: "+viewName())+"&body="+encodeURIComponent(location.href.split("#")[0]+"#s="+code())})},
()=>{tile("share",'Copy as Markdown','A text summary of the current view.',"md",()=>{press("[data-x=mdCopy]","Copied as Markdown")})},
()=>{tile("share",'Copy settings code','A code that restores this view on any copy of the app.',"copycode",()=>{press("[data-act=copyCode]","Code copied");later()})},
()=>{box=el("textarea");box.rows=3;box.spellcheck=false;box.placeholder="Paste a settings code or a shared link here";box.setAttribute("aria-label","Settings code");G.share.append(box)},
()=>{repeat.push(()=>{const r=real("#codeBox");if(r&&r.value!==lastCode){lastCode=r.value;box.value=r.value}})},
()=>{tile("share",'Paste','Fills the box from your clipboard.',"paste",()=>{if(!navigator.clipboard||!navigator.clipboard.readText)return say("Paste into the box with your keyboard");navigator.clipboard.readText().then(t=>{box.value=t.trim();say("Pasted. Press Load code.")},()=>say("Pasting was blocked. Paste into the box with your keyboard."))})},
()=>{tile("share",'Load code','Applies the code or link in the box.',"load",()=>{const v=box.value.trim(),r=real("#codeBox");if(!v)return say("Paste a code first");const c=v.replace(/^.*#s=/,"");try{const x=JSON.parse(decodeURIComponent(escape(atob(c))));if(!x||typeof x!=="object")throw 0}catch(e){return say("That code could not be read. Check you copied all of it.")}history_=code();r.value=c;press("[data-act=loadCode]","Loaded: "+viewName())})},
()=>{tile("share",'Back to my previous view','Undoes the last loaded code.',"back_",()=>{if(!history_)return say("No code has been loaded yet");const r=real("#codeBox");r.value=history_;history_="";press("[data-act=loadCode]","Back to your previous view")})},
()=>{tile("share",'Clear box','Removes the text.',"clearbox",()=>{box.value="";box.focus()})},
()=>{tile("share",'Copy name + code','Handy for pasting into a lesson or message.',"namecode",()=>{copy(viewName()+"\n"+code(),"Name and code copied")})},
()=>{tile("share",'Save code to a file','Keep favourite set-ups as files.',"codefile",()=>{download(code(),"guitar-view-code.txt");say("Code saved to a file")})},
()=>{const cf=el("input","mrg-gone");cf.type="file";cf.accept=".txt,text/plain";G.share.append(cf);tile("share","Open a code file…","Puts its code in the box, ready to load.","codeopen",()=>cf.click());cf.onchange=ev=>{ev.stopPropagation();const f=cf.files[0];if(f)f.text().then(v=>{box.value=v.trim();say("Code is in the box. Press Load code.")});cf.value=""}},
()=>{const n=el("div","mrg-info");G.share.append(n);const u=()=>txt(n,box.value.trim()?box.value.trim().length+" characters in the box":"");box.addEventListener("input",u);repeat.push(u)},
()=>{tile("share",'Copy app address','The link to the app itself.',"applink",()=>{copy(location.href.split("#")[0],"App address copied")})},
()=>{group("files",'Pictures and files',true)},
()=>{tile("files",'PNG picture','Best for messages and documents.',"png",()=>{press("[data-act=exPng]","Making the picture…")})},
()=>{tile("files",'SVG drawing','Stays sharp at any size.',"svg",()=>{press("[data-act=exSvg]","SVG saved")})},
()=>{tile("files",'MIDI file','Opens in music software.',"midi",()=>{press("[data-act=exMidi]","MIDI export started")})},
()=>{tile("files",'Print or save as PDF','Choose “Save as PDF” in the print window.',"print",()=>{press("[data-act=print]","Opening print")})},
()=>{tile("files",'Export Studio…','Layouts, sizes and more formats.',"studio",()=>{press("[data-act=exStudio]","")})},
()=>{tile("files",'Image settings…','Size, background and labels of pictures.',"imgset",()=>{press("[data-x=imgSet]","")})},
()=>{tile("files",'Export settings…','File names and other options.',"expset",()=>{press("[data-x=expSet]","")})},
()=>{tile("files",'Get the app…','Downloadable versions.',"getapp",()=>{press("[data-act=appOpen]","")})},
()=>{group("data",'Your lists and logs',false)},
()=>{tile("data",'Export favourites','A JSON file of saved views.',"favexp",()=>{press("[data-x=favExp]","Favourites exported")})},
()=>{favFile=el("input","mrg-gone");favFile.type="file";favFile.accept=".json";G.data.append(favFile);tile("data","Import favourites…","Adds views from a favourites file.","favimp",()=>favFile.click());favFile.onchange=ev=>{ev.stopPropagation();const r=real("input[data-xi=favImp]");if(r&&favFile.files[0]){const d=new DataTransfer();d.items.add(favFile.files[0]);r.files=d.files;r.dispatchEvent(new Event("change",{bubbles:true}));say("Favourites file sent for import")}favFile.value=""}},
()=>{tile("data",'Practice log (CSV)','Opens in any spreadsheet.',"logcsv",()=>{press("[data-x=logCsv]","Practice log saved")})},
()=>{tile("data",'Notes and journal','A plain text file.',"notes",()=>{press("[data-x=notesExp]","Notes saved")})},
()=>{group("erase",'Erase data',false)},
()=>{G.erase.append(el("p","mrg-hint",'Erasing cannot be undone. Make a full backup first.'))},
()=>{tile("erase",'Clear practice log','Time and streaks.',"rstlog",()=>{wipe("log",'Clear practice log')})},
()=>{tile("erase",'Clear favourites','Saved views.',"rstfavs",()=>{wipe("favs",'Clear favourites')})},
()=>{tile("erase",'Clear notes and journal','Your written notes.',"rstnotes",()=>{wipe("notes",'Clear notes and journal')})},
()=>{tile("erase",'Reset layout and look','How the app is arranged.',"rstlayout",()=>{wipe("layout",'Reset layout and look')})},
()=>{tile("erase",'Reset drills and cards','Learning progress.',"rstlearn",()=>{wipe("learn",'Reset drills and cards')})},
()=>{tile("erase",'Reset everything','Main settings, favourites, notes and logs. Your saved library stays.',"all",()=>{if(!confirm("Reset EVERYTHING? Make a full backup first if you are not sure."))return;const r=real("#btnReset");r.click();r.click();say("Everything was reset");later()})},
()=>{wipe=(k,name)=>{if(!confirm(name+"? This cannot be undone."))return;const r=real(`[data-x=rst][data-k=${k}]`);if(!r)return say("Not available");r.click();r.click();say(name+": done");later()}},
()=>{G.erase.querySelectorAll("button").forEach(x=>{x.classList.add("mrg-risk");x.setAttribute("aria-description","Cannot be undone")})},
()=>{tile("erase",'Back up first','Saves everything before you erase.',"backfirst",()=>{q("full").click()})},
()=>{group("what",'What is saved, and where',false)},
()=>{G.what.append(el("p","mrg-hint",'Your data is saved in this browser on this device. It is not uploaded by these buttons.'))},
()=>{G.what.append(el("p","mrg-hint",'A backup is a file with your data. A link or code only describes the view on screen, not your notes or logs.'))},
()=>{const ul=el("ul","mrg-keys");G.what.append(ul);repeat.push(()=>{const t=keys().sort().map(k=>k+" – "+(localStorage.getItem(k)||"").length+" characters");if(ul.dataset.k!==t.join()){ul.dataset.k=t.join();ul.replaceChildren(...t.map(x=>el("li","",x)))}})},
()=>{tile("what",'Copy this list','Useful when asking for help.',"copykeys",()=>{copy(keys().sort().join("\n"),"List copied")})},
()=>{tile("what",'Save a summary','Names and sizes only, not the contents.',"report",()=>{download(JSON.stringify(Object.fromEntries(keys().sort().map(k=>[k,(localStorage.getItem(k)||"").length+" characters"])),null,1),"guitar-saved-summary.json");say("Summary saved")})},
()=>{const badge=el("span","mrg-badge");card.querySelector(":scope>summary").append(badge);repeat.push(()=>{const d=o.last?Math.floor((Date.now()-o.last)/864e5):-1;txt(badge,d<0?"":d===0?" · backed up today":" · backed up "+d+" day"+(d===1?"":"s")+" ago")})},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.closest("details");if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{if(!search.value){o.open[k]=d.open;save()}})})},
()=>{card.addEventListener("keydown",ev=>{if(ev.key==="/"&&!ev.target.matches("input,textarea")){ev.preventDefault();search.focus()}else if(ev.key==="Escape"&&ev.target===search){search.value="";filter()}})},
()=>{box.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&(ev.ctrlKey||ev.metaKey)){ev.preventDefault();q("load").click()}})},
()=>{const sw=el("button","mrg-switch");sw.type="button";sw.dataset.m="classic";sw.onclick=ev=>{ev.stopPropagation();o.classic=!o.classic;save();later()};panel.append(sw);repeat.push(()=>{card.classList.toggle("mrg-classic",!!o.classic);txt(sw,o.classic?"Hide the classic controls":"Show the classic controls")})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('share step',i+1,e)}});
  card.querySelector(':scope>summary').after(panel);
  card.addEventListener('toggle',()=>setTimeout(run,200));run();setInterval(()=>{if(card.open)run()},1500);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
