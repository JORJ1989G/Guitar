/* Section 42: Theory Decks Author. Each step is one numbered improvement; the quick strip drives the page inside the card's frame. */
window.__mrgKit({id:'pg_tdauth',key:'pgtdauth',file:'theory-decks/author.html',ready:'main.reference-shell .reference-intro',
 def:{note:'',head:'',changed:'',lead:false,frame:false,ital:false,sign:true,dated:false,when:'',align:'left',size:'m',drafts:{},undo:[],pbig:false,narrow:false,nohead:false,serif:false,phc:false},
 links:d=>[...d.querySelectorAll('header.site-header a[href]')],
 steps:(K,F)=>{
  const {o,G,el,btn,tog,line,list,cat,say,copy,download,save,keep,tidy,pq,fd,repeat,field,links,lname,lkey,openCard}=K;
  const AUTHOR='Jack Orville Rose Jr.';
  const DEFAULT='Theory Decks and ManicRulesGuitar were produced by '+AUTHOR;
  const text=()=>(o.note&&o.note.trim())||DEFAULT;
  const count=s=>{const t=tidy(s);return t?t.split(' ').length:0};
  const stamp=()=>o.when||new Date().toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'});
  let ta=null;
  const push=()=>{o.undo=[o.note||''].concat(o.undo||[]).slice(0,20)};
  const now=()=>new Date().toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'});
  const setNote=v=>{push();o.note=v;o.changed=now();if(ta)ta.value=v;save()};
  /* The page showed the placeholder words “UPDATE LATER”. It now shows the author note: the credit by default, or what is written here. */
  function paint(){const d=fd();if(!d)return;const box=d.querySelector('main .reference-intro');if(!box)return;let n=d.getElementById('mrg-note');
   if(!n){const ph=[...box.querySelectorAll('p')].find(p=>!p.classList.contains('eyebrow'));n=d.createElement('div');n.id='mrg-note';if(ph)ph.replaceWith(n);else box.append(n)}
   const h1=box.querySelector('h1');if(h1){if(h1.dataset.mrg0==null)h1.dataset.mrg0=h1.textContent;const want=(o.head&&o.head.trim())||h1.dataset.mrg0;if(h1.textContent!==want)h1.textContent=want}
   const paras=text().split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);const sig=[paras.join('\u0001'),o.sign,o.dated&&stamp(),o.align,o.size].join('\u0002');if(n.dataset.k===sig)return;n.dataset.k=sig;
   n.replaceChildren(...paras.map(t=>{const p=d.createElement('p');p.textContent=t;return p}));
   if(o.sign&&o.note&&o.note.trim()){const p=d.createElement('p');p.className='mrg-sign';p.textContent='— '+AUTHOR;n.append(p)}
   if(o.dated){const p=d.createElement('p');p.className='mrg-date';p.textContent=stamp();n.append(p)}
   n.style.textAlign=o.align;n.style.fontSize={s:'90%',m:'100%',l:'125%'}[o.size]||'100%'}
  const full=()=>text()+(o.sign&&o.note&&o.note.trim()?'\n\n— '+AUTHOR:'')+(o.dated?'\n'+stamp():'');
  const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const pages=()=>links().filter(a=>lkey(a));
  return [
['A “Quick controls” strip sits above the Theory Decks Author page',()=>F.quick()],
['Reload, full screen and page lab buttons are repeated',()=>F.bar()],
['The page showed the placeholder words “UPDATE LATER”; it now shows the author credit until a note is written',()=>repeat.push(paint)],
['A line says whether the page shows the credit or your own note, with its word count',()=>F.count(()=>o.note&&o.note.trim()?'Showing your note · '+count(o.note)+' words · '+o.note.length+' characters':'Showing the credit – write a note below to replace it')],
['Find in the page, forwards and backwards',()=>F.find()],
['Zoom the page out, in and back to 100%',()=>F.zoom()],
['Frame height: short, medium, tall or fitted to the window, with the choice marked',()=>F.height()],
['The frame keeps its height and zoom after a reload',()=>F.frameKeep()],
['Jump to the top or bottom of the page',()=>F.ends()],
['Print the page',()=>F.print()],
['The card heading shows whether a note is written',()=>F.badge(()=>o.note&&o.note.trim()?count(o.note)+' words':'credit only')],
['An “Author note” area with a box to write the note; the page updates as you type',()=>{K.group('note','Author note',true);ta=el('textarea');ta.rows=7;ta.placeholder='Write the note that the Author page shows. Leave it empty to show the credit.';ta.setAttribute('aria-label','Author note');ta.value=o.note||'';ta.onkeydown=ev=>ev.stopPropagation();ta.onclick=ev=>ev.stopPropagation();let first=true;ta.oninput=ev=>{ev.stopPropagation();if(first){push();first=false}o.note=ta.value;o.changed=now();save()};ta.onblur=()=>{first=true};G.note.append(ta)}],
['The note is saved on this device as you type and is still there after a reload',()=>repeat.push(()=>{if(ta&&document.activeElement!==ta&&ta.value!==(o.note||''))ta.value=o.note||''})],
['A line counts the note’s words, paragraphs and reading time',()=>line('note',()=>{const t=o.note||'';if(!t.trim())return 'No note yet';const w=count(t);return w+' words · '+t.split(/\n\s*\n/).filter(x=>x.trim()).length+' paragraphs · about '+Math.max(1,Math.round(w/200))+' min to read'})],
['A line says when the note was last changed',()=>line('note',()=>o.changed&&o.note?'Last changed '+o.changed:'')],
['“Start from the credit” puts the credit line in the box to build on',()=>btn('note','Start from the credit','cred',()=>{if(o.note&&o.note.trim()&&!confirm('Replace the note with the credit line?'))return;setNote(DEFAULT)})],
['Three starting outlines: a welcome, how the app came about, and thanks',()=>{[['Welcome','wel','Welcome to Theory Decks.\n\nI built these cards to turn theory into something you can practise with a guitar in your hands.\n\nStart with the Play page, deal a game, and play what the cards say.'],['How it came about','how','Why I made this.\n\n(Write what you wanted to be able to practise, and what was missing.)\n\nWhat it does now.\n\n(Write the parts you use most.)'],['Thanks','thx','Thank you for using Theory Decks.\n\n(Name the people, teachers or players you want to thank.)']].forEach(([t,k,v])=>btn('note','Outline: '+t,'o'+k,()=>{if(o.note&&o.note.trim()&&!confirm('Replace the note with the “'+t+'” outline?'))return;setNote(v);say('Outline inserted – edit the words in brackets')}))}],
['Insert today’s date at the end of the note',()=>btn('note','Insert today’s date','idate',()=>setNote((o.note?o.note.replace(/\s+$/,'')+'\n\n':'')+new Date().toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})))],
['Insert the app version at the end of the note',()=>btn('note','Insert the app version','iver',()=>{const v=(window.__fretlab&&window.__fretlab.version)||'';setNote((o.note?o.note.replace(/\s+$/,'')+'\n\n':'')+'ManicRulesGuitar'+(v?' '+v:'')+' · Theory Decks Final Release')})],
['Undo the last change to the note, up to 20 steps',()=>btn('note','↶ Undo','undo',()=>{if(!o.undo||!o.undo.length)return say('Nothing to undo');o.note=o.undo.shift();if(ta)ta.value=o.note;save()})],
['Clear the note, with a confirmation; the credit shows again',()=>btn('note','Clear the note','clr',()=>{if(!o.note)return say('The note is already empty');if(confirm('Clear the note? The page will show the credit again. Undo brings it back.'))setNote('')})],
['Tidy the note: trim spaces and collapse extra blank lines',()=>btn('note','Tidy spacing','tidy',()=>{if(!o.note)return say('No note yet');setNote(o.note.split('\n').map(l=>l.replace(/[ \t]+/g,' ').trim()).join('\n').replace(/\n{3,}/g,'\n\n').trim());say('Spacing tidied')})],
['Find and replace words in the note',()=>{const a=field('note','text','Find in the note'),b=field('note','text','Replace with');btn('note','Replace all','repl',()=>{const q=a.value;if(!q)return say('Type the words to find');if(!o.note||!o.note.includes(q))return say('“'+q+'” is not in the note');const n=o.note.split(q).length-1;setNote(o.note.split(q).join(b.value));say('Replaced '+n+(n===1?' place':' places'))})}],
['“Show the note on the page” scrolls to it and outlines it',()=>btn('note','Show the note on the page','shown',()=>{const n=pq('#mrg-note');n?K.flash(n):say('The page is not loaded yet')},1)],
['Read the note aloud, and stop',()=>{btn('note','🔊 Read the note aloud','speak',()=>{if(!('speechSynthesis' in window))return say('This browser cannot read aloud');K.stop();const u=new SpeechSynthesisUtterance(full());u.lang='en';u.onend=()=>say('Finished reading');speechSynthesis.speak(u);say('Reading the note aloud')});btn('note','■ Stop reading','quiet',()=>{K.stop();say('Stopped')})}],
['A “Signature and layout” area: sign the note with the author’s name',()=>{K.group('lay','Signature and layout',false);tog('lay','Sign with “— '+AUTHOR+'”','sign','sign')}],
['Change the page heading, or leave the box empty for “From the author.”',()=>{const x=field('lay','text','Page heading (empty = From the author.)',o.head||'');x.oninput=ev=>{ev.stopPropagation();o.head=x.value;save()}}],
['Show a date under the note',()=>tog('lay','Show a date','dated','dated')],
['Choose the date shown, or leave it empty for today',()=>{const x=field('lay','text','Date to show (empty = today)',o.when||'');x.oninput=ev=>{ev.stopPropagation();o.when=x.value.trim();save()}}],
['Align the note left, centred or right',()=>cat('lay','Alignment',[['left','Left'],['center','Centred'],['right','Right']],'align')],
['Note text size: small, medium or large',()=>cat('lay','Note text size',[['s','Small'],['m','Medium'],['l','Large']],'size')],
['A line shows the signature and date as they will appear',()=>line('lay',()=>[o.sign?(o.note&&o.note.trim()?'— '+AUTHOR:'Signature appears once a note is written'):'No signature',o.dated?stamp():'No date'].join(' · '))],
['A “Drafts” area: keep the current note as a named draft',()=>{K.group('dr','Drafts',false);const nm=field('dr','text','Name for this draft');btn('dr','Keep as draft','dsv',()=>{if(!o.note||!o.note.trim())return say('Write a note first');const n=nm.value.trim()||'Draft '+(Object.keys(o.drafts).length+1);o.drafts[n]=o.note;nm.value='';save();say('Kept “'+n+'”')})}],
['A list of the drafts with their word counts',()=>list('dr','Drafts',()=>Object.keys(o.drafts).map(n=>[n,n+' ('+count(o.drafts[n])+' words)']),'draft','No drafts yet')],
['Load a draft into the note, with undo',()=>btn('dr','Load draft','dld',()=>{const v=o.drafts[o.draft];if(v==null)return say('Choose a draft first');setNote(v);say('Loaded “'+o.draft+'”')})],
['Delete a draft, with a confirmation',()=>btn('dr','Delete draft','ddl',()=>{const n=o.draft;if(n&&o.drafts[n]!=null&&confirm('Delete the draft “'+n+'”?')){delete o.drafts[n];o.draft='';save()}else if(!n)say('Choose a draft first')})],
['A line shows the start of the chosen draft',()=>line('dr',()=>{const v=o.drafts[o.draft];return v?'“'+tidy(v).slice(0,140)+(tidy(v).length>140?'…':'')+'”':''})],
['A line counts the drafts',()=>line('dr',()=>{const n=Object.keys(o.drafts).length;return n?n+(n===1?' draft kept':' drafts kept')+' on this device':''})],
['A “Theory Decks pages” area with a list of the pages in the page’s menu',()=>F.linkPick('Theory Decks pages','Page')],
['Open the chosen page as a card in this app',()=>F.linkApp()],
['Open the chosen page on the web',()=>F.linkWeb()],
['Copy the chosen page’s web address',()=>F.linkCopy()],
['A line gives the file and whether the page has a card in this app',()=>F.linkInfo()],
['One button for each Theory Decks page that has a card: tap to open it',()=>{const w=el('div','mrg-cat');w.setAttribute('role','group');w.setAttribute('aria-label','Theory Decks pages');G.links.append(w);repeat.push(()=>{const P=pages();const k=P.map(lname).join('|');if(w.dataset.k===k)return;w.dataset.k=k;w.replaceChildren(...P.map(a=>{const b=el('button','',lname(a));b.type='button';b.onclick=ev=>{ev.stopPropagation();openCard(lkey(a));say('Opened “'+lname(a)+'”')};return b}))})}],
['A line counts the menu links that lead to a card in this app',()=>F.linkCount()],
['Open Theory Decks About, where the app is described in detail',()=>btn('links','Open Theory Decks About','oab',()=>{openCard('tdabout')?say('Theory Decks About opened'):say('That card is not available')})],
['Open the Theory Decks release notes',()=>btn('links','Open the release notes','orn',()=>{openCard('tdrel')?say('The release notes opened'):say('That card is not available')})],
['A “Copy and save” area',()=>F.out()],
['Copy the note with its signature and date',()=>btn('out','Copy the note','cn',()=>copy(full()))],
['Copy the credit line',()=>btn('out','Copy the credit','cc',()=>copy(DEFAULT))],
['Copy the note as HTML paragraphs for pasting into the page file',()=>btn('out','Copy as HTML','ch',()=>copy(text().split(/\n\s*\n/).map(p=>'<p>'+esc(p.trim()).replace(/\n/g,'<br>')+'</p>').join('\n')+(o.sign&&o.note&&o.note.trim()?'\n<p>— '+AUTHOR+'</p>':'')))],
['Save the note as a text file',()=>btn('out','Save as text','st',()=>download(full()+'\n','theory-decks-author-note.txt','text/plain'))],
['Save the note as Markdown',()=>btn('out','Save as Markdown','md',()=>download('# From the author\n\n'+text()+(o.sign&&o.note&&o.note.trim()?'\n\n— '+AUTHOR:'')+(o.dated?'\n\n*'+stamp()+'*':'')+'\n','theory-decks-author-note.md','text/markdown'))],
['Save the note as a web page that opens without the app',()=>btn('out','Save as a web page','html',()=>download('<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>From the author – Theory Decks</title><style>body{font:18px/1.6 Georgia,serif;max-width:64ch;margin:3em auto;padding:0 1em;color:#14213d;text-align:'+o.align+'}h1{font-size:1.6em}</style><body><h1>From the author</h1>'+text().split(/\n\s*\n/).map(p=>'<p>'+esc(p.trim()).replace(/\n/g,'<br>')+'</p>').join('')+(o.sign&&o.note&&o.note.trim()?'<p>— '+AUTHOR+'</p>':'')+(o.dated?'<p><small>'+esc(stamp())+'</small></p>':'')+'</body></html>','theory-decks-author-note.html','text/html'))],
['Save the note and every draft as one backup file',()=>btn('out','Save a backup of note and drafts','bk',()=>download(JSON.stringify({app:'ManicRulesGuitar',what:'Theory Decks author note',note:o.note||'',drafts:o.drafts,sign:o.sign,dated:o.dated,when:o.when,align:o.align,size:o.size},null,1),'theory-decks-author-note-backup.json','application/json'))],
['Restore the note and drafts from a backup file',()=>{const f=el('input');f.type='file';f.accept='.json,application/json';f.hidden=true;f.setAttribute('aria-label','Backup file');f.onclick=ev=>ev.stopPropagation();f.onchange=()=>{const x=f.files[0];if(!x)return;x.text().then(t=>{const j=JSON.parse(t);if(typeof j.note!=='string')throw 0;push();o.note=j.note;if(j.drafts&&typeof j.drafts==='object')Object.keys(j.drafts).forEach(k=>{if(typeof j.drafts[k]==='string')o.drafts[k]=j.drafts[k]});['sign','dated'].forEach(k=>{if(typeof j[k]==='boolean')o[k]=j[k]});if(ta)ta.value=o.note;save();say('Backup restored')}).catch(()=>say('That file is not an author-note backup'));f.value=''};G.out.append(f);btn('out','Restore from a backup…','rs',()=>f.click())}],
['A hint says the note stays on this device and how to publish it for everyone',()=>F.hint('out','The note is saved in this browser only, so other visitors still see the credit. To publish it for everyone, save it as text and put the words into original/theory-decks/author.html in the repository.')],
['A “Look” area with larger text in the page',()=>{F.looks();F.look('Larger text','pbig','body{font-size:125%}')}],
['Narrow reading column',()=>F.look('Narrow reading column','narrow','main.reference-shell{max-width:60ch!important;margin-left:auto!important;margin-right:auto!important}')],
['A serif typeface for the note',()=>F.look('Serif note','serif','#mrg-note,#mrg-note *{font-family:Georgia,"Times New Roman",serif!important}')],
['A larger first paragraph',()=>F.look('Larger first paragraph','lead','#mrg-note p:first-child{font-size:130%!important;line-height:1.4!important}')],
['A frame around the note',()=>F.look('Frame the note','frame','#mrg-note{border:2px solid currentColor!important;padding:16px 20px!important;margin-top:16px!important}')],
['An italic note',()=>F.look('Italic note','ital','#mrg-note p{font-style:italic!important}')],
['Hide the page header',()=>F.look('Hide the header','nohead','.site-header{display:none!important}')],
['A high-contrast page; looks are re-applied after a reload',()=>{F.look('High contrast page','phc','body,main{background:#000!important;color:#fff!important}main :is(p,h1){color:#fff!important}a{color:#ff0!important}');F.styles()}],
['Large buttons, compact and high-contrast strip, with a reset for every look',()=>F.stripLooks()],
['Saved views: name, apply and delete a combination of looks; recent actions listed',()=>F.views(['align','size','sign','dated'])],
['Help text and two keys: e edit the note, c copy it',()=>F.help(['The Author page used to say only “UPDATE LATER”. It now shows the credit, and you can write your own note here: it appears on the page as you type and is saved on this device.','Drafts keep earlier versions. Save a backup before clearing the browser’s data.'],[['e','Edit the note'],['c','Copy the note']],(ev,K)=>{if(ev.key==='e'){ev.preventDefault();const d=ta.closest('details');if(d)d.open=true;ta.focus()}else if(ev.key==='c')K.pn.querySelector('[data-m=cn]').click()})],
['Open areas of the strip are remembered; buttons that need the page are disabled until it loads; the last app message is repeated',()=>F.remember()],
['Reset the strip’s looks and layout without touching the note or drafts, with a confirmation',()=>btn('help','Reset strip settings','reset',()=>{if(confirm('Reset the looks, alignment and signature settings? The note and drafts are kept.')){const keepIt={note:o.note,drafts:o.drafts,undo:o.undo,open:o.open,changed:o.changed};['sign','dated','when','align','size','head','pbig','narrow','nohead','serif','lead','frame','ital','phc','big','compact','hc','h','z'].forEach(k=>delete o[k]);Object.assign(o,{sign:true,dated:false,when:'',align:'left',size:'m',head:'',h:750,z:1},keepIt);save();say('Strip settings reset – the note is unchanged')}})]
  ]}});
