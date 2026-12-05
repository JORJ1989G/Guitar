/* Section 47: Andalusian Cadence. Each step is one numbered improvement; the quick strip drives the page inside the card's frame. */
window.__mrgKit({id:'pg_andalusian',key:'pgandalusian',file:'andalusian.html',ready:'main.cadence-shell #progression-select',
 def:{marks:[],recent:[],taps:[],auto:false,pbig:false,nointro:false,nodiag:false,noscale:false,nohead:false,onecol:false,phc:false},
 parts:d=>[...d.querySelectorAll('main.cadence-shell > section, main.cadence-shell section.fretboard-section')],
 pname:p=>p.classList.contains('cadence-intro')?'Introduction':p.classList.contains('fretboard-section')?'Fretboard views':p.classList.contains('scale-section')?'Scale colours':'The progression',
 pid:p=>p.classList.contains('cadence-intro')?'intro':p.classList.contains('fretboard-section')?'boards':p.classList.contains('scale-section')?'scales':'prog',
 phead:p=>p.querySelector('h2,h3,.diagram-heading')||p,
 steps:(K,F)=>{
  const {o,G,el,btn,tog,line,list,say,copy,download,save,keep,flash,csv,repeat,fd,all,tidy,pq,R,setVal}=K;
  const prog=()=>pq('#progression-select'),keyS=()=>pq('#key-select');
  const cur=()=>{const n=prog();return n&&n.selectedOptions[0]?tidy(n.selectedOptions[0].textContent):''};
  const keyName=()=>{const n=keyS();return n&&n.selectedOptions[0]?tidy(n.selectedOptions[0].textContent):''};
  const cards=()=>all('#chord-row button.chord-card');
  const leaf=b=>{const L=[...b.querySelectorAll('*')].filter(n=>!n.children.length).map(n=>tidy(n.textContent)).filter(Boolean);return L.length?L:[tidy(b.textContent)]};
  const cardText=b=>leaf(b).join(' · ');
  const scales=()=>all('#scale-list button.scale-choice');
  const scaleText=b=>leaf(b).join(' · ');
  const noted=()=>{const n=cur();if(n){o.recent=[keyName()+': '+n.split(' · ')[0]].concat(o.recent.filter(x=>x!==keyName()+': '+n.split(' · ')[0])).slice(0,6);keep()}};
  const pickProg=i=>{const n=prog();if(!n||!n.options.length)return say('The page is not loaded yet');setVal(n,n.options[(i+n.options.length)%n.options.length].value);noted();say(cur())};
  const tempo=v=>{const n=pq('#tempo-input');if(!n)return say('The page is not loaded yet');const lo=+n.min||30,hi=+n.max||300;setVal(n,String(Math.max(lo,Math.min(hi,Math.round(v)))));say('Tempo '+n.value+' BPM')};
  const sheet=()=>['Andalusian cadence – '+keyName(),cur(),'Tempo: '+((pq('#tempo-input')||{}).value||'')+' BPM','',...cards().map(cardText),'',(pq('#scale-name')?'Scale: '+tidy(pq('#scale-name').textContent)+' – '+all('#scale-notes .note-chip').map(x=>tidy(x.textContent)).join(' '):''),(pq('#progression-note')?tidy(pq('#progression-note').textContent):'')].filter((x,i,a)=>x!==''||a[i-1]!=='').join('\n');
  const figs=()=>all('figure.fretboard-card');
  const figName=f=>{const a=f.querySelector('figcaption strong'),b=f.querySelector('figcaption span');return tidy((a?a.textContent:'Diagram')+(b?' – '+b.textContent:''))};
  const fig=()=>figs()[+o.fig||0]||null;
  const svgOf=f=>{const s=f&&f.querySelector('svg');if(!s)return '';const c=s.cloneNode(true);c.setAttribute('xmlns','http://www.w3.org/2000/svg');return '<?xml version="1.0" encoding="UTF-8"?>\n'+c.outerHTML};
  return [
['A “Quick controls” strip sits above the Andalusian Cadence page',()=>F.quick()],
['Reload, full screen and page lab buttons are repeated',()=>F.bar()],
['A line names the key, the progression, the tempo and the chosen scale',()=>F.count(()=>keyName()+' · '+cur()+' · '+((pq('#tempo-input')||{}).value||'?')+' BPM'+(pq('#scale-name')?' · '+tidy(pq('#scale-name').textContent):''))],
['The page’s Play button, with its wording kept in step so it shows Stop while playing',()=>R.click('main','▶ Play progression','play','#play-progression',1)],
['The Loop switch, with its state marked',()=>R.check('main','Loop','loop','#loop-progression')],
['A tempo box that sets the page’s tempo',()=>R.num('main','Tempo (BPM)','#tempo-input')],
['Slower and faster buttons change the tempo by 5 BPM',()=>{btn('main','− 5 BPM','tm',()=>tempo(+(pq('#tempo-input')||{}).value-5),1);btn('main','+ 5 BPM','tp',()=>tempo(+(pq('#tempo-input')||{}).value+5),1)}],
['Tempo presets: 60, 80, 100, 120 and 140 BPM',()=>{[60,80,100,120,140].forEach(v=>btn('main',v+' BPM','t'+v,()=>tempo(v),1))}],
['Tap tempo: tap the button in time and the tempo follows',()=>btn('main','👆 Tap tempo','tap',()=>{const now=performance.now();o.taps=(o.taps||[]).filter(t=>now-t<2500).concat(now).slice(-6);if(o.taps.length<2)return say('Keep tapping…');const gaps=o.taps.slice(1).map((t,i)=>t-o.taps[i]);tempo(60000/(gaps.reduce((a,b)=>a+b,0)/gaps.length))},1)],
['The minor-key list',()=>R.list('main','Minor key','#key-select')],
['Down and up a semitone buttons',()=>R.step('main','♭ Key down','♯ Key up','key','#key-select')],
['Up a fourth and up a fifth buttons, for moving round the circle of fifths',()=>{const mv=n=>{const k=keyS();if(!k)return say('The page is not loaded yet');const i=(k.selectedIndex+n+k.options.length)%k.options.length;setVal(k,k.options[i].value);say(tidy(k.options[i].textContent))};btn('main','Up a fourth','k4',()=>mv(5),1);btn('main','Up a fifth','k5',()=>mv(7),1)}],
['“A random key” picks one of the 12 minor keys',()=>R.rand('main','🎲 A random key','kr','#key-select')],
['A list jumps to the introduction, the progression, the fretboard views or the scales',()=>F.jump()],
['Find in the page, forwards and backwards',()=>F.find()],
['Zoom the page out, in and back to 100%',()=>F.zoom()],
['Frame height: short, medium, tall or fitted to the window, with the choice marked',()=>F.height()],
['The frame keeps its height and zoom after a reload',()=>F.frameKeep()],
['Jump to the top or bottom of the page',()=>F.ends()],
['Print the page',()=>F.print()],
['The card heading shows the key and the progression',()=>F.badge(()=>keyName()+' · '+cur().split(' · ')[0])],
['The page heading inside the card says ManicRulesGuitar instead of the old name',()=>F.brand()],
['Menu links on the page that have a card in this app now open that card instead of the website in a new tab',()=>F.cardLinks()],
['A “Progression” area with the list of all 288 progression cards',()=>{K.group('pr','Progression',true);R.list('pr','Progression','#progression-select')}],
['Previous and next progression buttons',()=>{btn('pr','◀ Previous progression','pp',()=>{const n=prog();n?pickProg(n.selectedIndex-1):say('The page is not loaded yet')},1);btn('pr','Next progression ▶','pn',()=>{const n=prog();n?pickProg(n.selectedIndex+1):say('The page is not loaded yet')},1)}],
['“A random progression” picks one of the 288',()=>btn('pr','🎲 A random progression','prr',()=>{const n=prog();n?pickProg(Math.floor(Math.random()*n.options.length)):say('The page is not loaded yet')},1)],
['“Surprise me” picks a random key and a random progression together',()=>btn('pr','🎲 Random key and progression','both',()=>{const k=keyS(),n=prog();if(!k||!n)return say('The page is not loaded yet');setVal(k,k.options[Math.floor(Math.random()*k.options.length)].value);pickProg(Math.floor(Math.random()*n.options.length));say(keyName()+' · '+cur())},1)],
['A line repeats the page’s note on the progression',()=>R.line('pr','','#progression-note')],
['A line counts the progression cards and keys',()=>line('pr',()=>{const n=prog(),k=keyS();return n&&k?(n.selectedIndex+1)+' of '+n.options.length+' progressions · '+k.options.length+' minor keys':''})],
['Bookmark the current key and progression, and remove the bookmark',()=>{const id=()=>{const k=keyS(),n=prog();return k&&n?k.value+'|'+n.value+'|'+keyName()+': '+cur().split(' · ')[0]:''};const b=btn('pr','☆ Bookmark','bm',()=>{const v=id();if(!v)return say('The page is not loaded yet');o.marks=o.marks.includes(v)?o.marks.filter(x=>x!==v):o.marks.concat(v);save()},1);repeat.push(()=>{const v=o.marks.includes(id());const t=v?'★ Remove bookmark':'☆ Bookmark';if(b.textContent!==t)b.textContent=t;b.setAttribute('aria-pressed',String(v))})}],
['Bookmarks appear as buttons that bring the key and progression back',()=>{const w=el('div','mrg-cat');G.pr.append(w);repeat.push(()=>{const k=o.marks.join('\u0001');if(w.dataset.k===k)return;w.dataset.k=k;w.replaceChildren(...o.marks.map(v=>{const [kv,pv,name]=v.split('|');const b=el('button','','★ '+name);b.type='button';b.onclick=ev=>{ev.stopPropagation();const ks=keyS(),n=prog();if(!ks||!n)return;setVal(ks,kv);setVal(n,pv);noted();say(name);K.later()};return b}))})}],
['Clear the bookmarks, with a confirmation',()=>btn('pr','Clear bookmarks','bmc',()=>{if(!o.marks.length)return say('Nothing is bookmarked');if(confirm('Remove all '+o.marks.length+' bookmarks?')){o.marks=[];save()}})],
['A line lists the progressions chosen most recently',()=>line('pr',()=>o.recent.length?'Recent: '+o.recent.join(' · '):'')],
['A “Chords” area with one button for each chord of the progression; tap to select and hear it',()=>{K.group('ch','Chords',true);const w=el('div','mrg-cat');w.setAttribute('role','group');w.setAttribute('aria-label','Chords of the progression');G.ch.append(w);repeat.push(()=>{const C=cards();const k=C.map(b=>tidy(b.textContent)+(b.classList.contains('is-selected')?'*':'')).join('|');if(w.dataset.k===k)return;w.dataset.k=k;w.replaceChildren(...C.map((c,i)=>{const kids=leaf(c);const b=el('button','',(kids[1]||tidy(c.textContent))+(kids[0]?' ('+kids[0].replace(/^\d+\s*\/\s*/,'')+')':''));b.type='button';b.setAttribute('aria-pressed',String(c.classList.contains('is-selected')));b.onclick=ev=>{ev.stopPropagation();const x=cards()[i];x&&x.click();K.later()};return b}))})}],
['Previous and next chord buttons step through the progression',()=>{const go=dir=>{const C=cards();if(!C.length)return say('The page is not loaded yet');const i=C.findIndex(b=>b.classList.contains('is-selected'));C[(i+dir+C.length)%C.length].click()};btn('ch','◀ Chord','cp2',()=>go(-1),1);btn('ch','Chord ▶','cn2',()=>go(1),1)}],
['A line spells out the selected chord: its degree, name, notes and whether it fits the scale',()=>line('ch',()=>{const b=cards().find(x=>x.classList.contains('is-selected'));return b?cardText(b):''})],
['A line lists every chord of the progression with its notes',()=>line('ch',()=>cards().map(b=>{const k=leaf(b);return (k[1]||'')+(k[2]?' ('+k[2]+')':'')}).join('  →  '))],
['A line names the dominant chord, the one that pulls back to the start',()=>line('ch',()=>{const b=cards().find(x=>x.classList.contains('is-dominant'));if(!b)return '';const k=leaf(b);return 'Dominant: '+(k[1]||tidy(b.textContent))})],
['Copy the chords of the progression',()=>btn('ch','Copy the chords','cc',()=>{const C=cards();C.length?copy(keyName()+' – '+cur()+'\n'+C.map(cardText).join('\n')):say('The page is not loaded yet')},1)],
['“Auto-step” walks through the chords one by one, a bar apart at the current tempo',()=>{let tm=0;const b=tog('ch','Auto-step through the chords','auto','auto');repeat.push(()=>{if(o.auto&&!tm&&fd()){const t=+(pq('#tempo-input')||{}).value||100;tm=setInterval(()=>{if(!o.auto||!fd()||!K.card().open){clearInterval(tm);tm=0;if(o.auto){o.auto=false;K.keep()}return}const C=cards();if(!C.length)return;const i=C.findIndex(x=>x.classList.contains('is-selected'));C[(i+1)%C.length].click()},Math.max(600,4*60000/t))}else if(!o.auto&&tm){clearInterval(tm);tm=0}})}],
['A “Scale colours” area with one button for each scale that fits the cadence, the chosen one marked',()=>{K.group('sc','Scale colours',false);const w=el('div','mrg-cat');w.setAttribute('role','group');w.setAttribute('aria-label','Scales');G.sc.append(w);repeat.push(()=>{const S=scales();const k=S.map(b=>tidy(b.textContent)+(b.classList.contains('is-active')?'*':'')).join('|');if(w.dataset.k===k)return;w.dataset.k=k;w.replaceChildren(...S.map((c,i)=>{const b=el('button','',leaf(c)[0]);b.type='button';b.setAttribute('aria-pressed',String(c.classList.contains('is-active')));b.onclick=ev=>{ev.stopPropagation();const x=scales()[i];x&&x.click();K.later()};return b}))})}],
['A line gives the chosen scale’s notes and how many chords fit it',()=>line('sc',()=>{const a=pq('#scale-name'),b=pq('#scale-fit');return a?tidy(a.textContent)+': '+all('#scale-notes .note-chip').map(x=>tidy(x.textContent)).join(' ')+(b?' · '+tidy(b.textContent):''):''})],
['A line repeats the page’s explanation of the chosen scale',()=>R.line('sc','','#scale-explanation')],
['A line compares the scales: how many of the chords each one fits',()=>line('sc',()=>scales().map(b=>{const k=leaf(b);return k[0]+' '+(k[1]||'')}).join(' · '))],
['“Map the scale on the fretboard” opens it in the Neck Diagram Explorer card',()=>R.click('sc','Map the scale on the fretboard','map','#scale-fretboard-link')],
['Copy the chosen scale with its notes and explanation',()=>btn('sc','Copy the scale','csc',()=>{const a=pq('#scale-name');if(!a)return say('The page is not loaded yet');const e=pq('#scale-explanation');copy(tidy(a.textContent)+'\n'+all('#scale-notes .note-chip').map(x=>tidy(x.textContent)).join(' ')+(e?'\n'+tidy(e.textContent):''))},1)],
['A “Fretboard views” area with a list of the page’s diagrams',()=>{K.group('fb','Fretboard views',false);list('fb','Diagram',()=>figs().map((f,i)=>[String(i),figName(f)]),'fig','The diagrams are not on the page yet')}],
['“Show the diagram” scrolls to it and outlines it',()=>btn('fb','Show the diagram','fs2',()=>{const f=fig();f?flash(f):say('Choose a diagram first')},1)],
['Save the chosen diagram as an SVG picture',()=>btn('fb','Save the diagram as SVG','fsvg',()=>{const f=fig(),v=svgOf(f);v?download(v,'andalusian-'+K.slug(figName(f))+'.svg','image/svg+xml'):say('That diagram has no picture to save')},1)],
['Save every diagram as SVG pictures',()=>btn('fb','Save every diagram as SVG','fall',()=>{const Fg=figs().filter(f=>f.querySelector('svg'));if(!Fg.length)return say('The diagrams are not on the page yet');Fg.forEach((f,i)=>setTimeout(()=>download(svgOf(f),'andalusian-'+(i+1)+'-'+K.slug(figName(f))+'.svg','image/svg+xml'),i*350));say('Saving '+Fg.length+' pictures')},1)],
['A line repeats the captions of all the diagrams',()=>line('fb',()=>figs().map(figName).join('  |  '))],
['A line repeats the tuning the diagrams use',()=>R.line('fb','','.cadence-foot span')],
['A “Copy and save” area',()=>F.out()],
['Copy a study sheet: key, progression, tempo, every chord with its notes, the scale and the page’s note',()=>btn('out','Copy the study sheet','sheet',()=>cards().length?copy(sheet()):say('The page is not loaded yet'),1)],
['Save the study sheet as a text file',()=>btn('out','Save the study sheet as text','sheets',()=>cards().length?download(sheet()+'\n','andalusian-'+K.slug(keyName())+'-study-sheet.txt','text/plain'):say('The page is not loaded yet'),1)],
['Save the list of all 288 progressions as CSV',()=>F.saveCsv('Save the progression list as CSV','andalusian-progressions.csv',()=>{const n=prog();return 'Number,Progression\n'+(n?[...n.options].map((x,i)=>[i+1,tidy(x.textContent)].map(csv).join(',')).join('\n'):'')})],
['Save the bookmarks as text',()=>btn('out','Save my bookmarks as text','bms',()=>o.marks.length?download(o.marks.map(v=>v.split('|')[2]).join('\n')+'\n','andalusian-bookmarks.txt','text/plain'):say('Nothing is bookmarked'))],
['A hint explains the study sheet',()=>F.hint('out','The study sheet is plain text for a notebook or a message: the key, the progression, each chord with its notes, and the scale that is chosen.')],
['A “Look” area with larger text in the page',()=>{F.looks();F.look('Larger text','pbig','body{font-size:120%}')}],
['Hide the introduction',()=>F.look('Hide the introduction','nointro','section.cadence-intro{display:none!important}')],
['Hide the fretboard views',()=>F.look('Hide the fretboard views','nodiag','section.fretboard-section{display:none!important}')],
['One fretboard view per row, for a larger picture',()=>F.look('One diagram per row','onecol','.fretboard-grid{grid-template-columns:1fr!important}')],
['Hide the scale section',()=>F.look('Hide the scales','noscale','section.scale-section{display:none!important}')],
['Hide the page’s header',()=>F.look('Hide the header','nohead','.top-header{display:none!important}')],
['A high-contrast page; looks are re-applied after a reload',()=>{F.look('High contrast page','phc','body,main,main section,button.chord-card,button.scale-choice,figure.fretboard-card{background:#000!important;color:#fff!important}main :is(p,h2,h3,h4,span,strong,label){color:#fff!important}button.chord-card.is-selected,button.scale-choice.is-active{outline:3px solid #ff0!important}');F.styles()}],
['Large buttons, compact and high-contrast strip, with a reset for every look',()=>F.stripLooks()],
['Saved views: name, apply and delete a combination of looks; recent actions listed',()=>F.views()],
['Help text and six keys: p play or stop, n and b next and previous progression, . and , next and previous chord, t tap tempo',()=>F.help(['The Andalusian cadence is the falling minor-key progression heard in flamenco (in A minor: Am – G – F – E). This page has 288 variations in 12 minor keys, with fretboard views and the scales that fit.','This strip puts play, tempo, key and progression above the page, steps through the chords, bookmarks a key and progression, and copies a study sheet.'],[['p','Play or stop'],['n and b','Next or previous progression'],['. and ,','Next or previous chord'],['t','Tap tempo']],(ev,K)=>{const m={p:'play',n:'pn',b:'pp','.':'cn2',',':'cp2',t:'tap'}[ev.key];if(m){ev.preventDefault();K.pn.querySelector('[data-m='+m+']').click()}})],
['Open areas of the strip are remembered; buttons that need the page are disabled until it loads; the last app message is repeated',()=>F.remember()],
['Reset every strip setting, with a confirmation',()=>F.reset('the bookmarks, recent progressions and looks')]
  ]}});
