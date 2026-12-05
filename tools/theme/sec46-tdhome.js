/* Section 46: Theory Decks Home. Each step is one numbered improvement; the quick strip drives the page inside the card's frame. */
window.__mrgKit({id:'pg_tdhome',key:'pgtdhome',file:'theory-decks/index.html',ready:'main.home-shell a.home-path',
 def:{vis:[],pins:[],recent:[],start:'',art:null,hands:[],auto:false,tour:-1,t0:0,total:0,day:'',bigart:false,pbig:false,noart:false,nohead:false,nofoot:false,onecol:false,phc:false},
 parts:d=>[...d.querySelectorAll('main.home-shell > section, main.home-shell > .deck-art')],
 pname:p=>p.classList.contains('home-copy')?'Introduction':p.classList.contains('deck-art')?'Card art':'Paths',
 pid:p=>p.classList.contains('home-copy')?'intro':p.classList.contains('deck-art')?'art':'paths',
 phead:p=>p.querySelector('h1')||p,
 links:d=>{const seen=new Set();return [...d.querySelectorAll('main.home-shell a[href], header.site-header nav a[href], footer.site-footer a[href]')].filter(a=>{const h=a.getAttribute('href');if(seen.has(h))return false;seen.add(h);return true})},
 lname:a=>{const s=a.querySelector('strong,b,h2,h3');const t=(s||a).textContent.replace(/\s*→\s*$/,'');return t},
 css:'a.home-path.mrg-vis::after{content:"✓ visited";font-size:11px;opacity:.7;display:block}',
 steps:(K,F)=>{
  const {o,G,el,btn,tog,line,list,say,copy,download,save,keep,links,lname,lpath,lkey,lweb,flash,csv,openCard,repeat,fd,all,tidy,pq}=K;
  const pick=()=>{const L=links();return (K.ll&&K.ll.value!==''&&L[+K.ll.value])||null};
  const seen=a=>{const p=lpath(a);if(!p)return;if(!o.vis.includes(p))o.vis.push(p);o.recent=[lname(a)].concat(o.recent.filter(x=>x!==lname(a))).slice(0,5);keep()};
  const go=a=>{if(!a)return say('Choose a page first');seen(a);const k=lkey(a);if(k){openCard(k);say('Opened “'+lname(a)+'”')}else{window.open(lweb(a),'_blank','noopener');say('“'+lname(a)+'” has no card here – it opened in a new tab')}};
  const desc=a=>{const sp=[...a.querySelectorAll('span,small,p')].map(x=>tidy(x.textContent)).filter(x=>x&&x!=='→');return sp.join(' · ')};
  const TD=()=>K.meta().filter(m=>/^theory-decks\//.test(m.file));
  const open=()=>TD().filter(m=>{const c=document.getElementById('pg_'+m.key);return c&&c.open});
  /* Card of the moment: the three art cards on the page show a random interval, key and triad to play. */
  const IV=['1 - 2','1 - ♭3','1 - 3','1 - 4','1 - ♭5','1 - 5','1 - ♭6','1 - 6','1 - ♭7','1 - 7','1 - 8'],KEYS=['C','G','D','A','E','B','F♯','D♭','A♭','E♭','B♭','F'],TR=[['Major','1 - 3 - 5'],['Minor','1 - ♭3 - 5'],['Diminished','1 - ♭3 - ♭5'],['Augmented','1 - 3 - ♯5'],['Sus2','1 - 2 - 5'],['Sus4','1 - 4 - 5']];
  const rnd=a=>a[Math.floor(Math.random()*a.length)];
  const deal=()=>{const t=rnd(TR);o.art={iv:rnd(IV),key:rnd(KEYS)+' '+rnd(['major','minor']),tn:t[0],tf:t[1]};o.hands=[artText()].concat(o.hands||[]).slice(0,10);save()};
  const today=()=>new Date().toISOString().slice(0,10);
  const clock=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  const spent=()=>(o.day===today()?o.total:0)+(o.t0?(Date.now()-o.t0)/1000:0);
  const stopClock=()=>{if(!o.t0)return;if(o.day!==today()){o.day=today();o.total=0}o.total+=(Date.now()-o.t0)/1000;o.t0=0};
  const artText=()=>o.art?'Interval '+o.art.iv+' · Key of '+o.art.key+' · '+o.art.tn+' triad '+o.art.tf:'';
  function paintArt(){const d=fd();if(!d)return;const C=[...d.querySelectorAll('.deck-art .art-card b')];if(C.length<3)return;C.forEach(b=>{if(b.dataset.mrg0==null)b.dataset.mrg0=b.textContent});const want=o.art?[o.art.iv,o.art.key,o.art.tf]:C.map(b=>b.dataset.mrg0);C.forEach((b,i)=>{if(b.textContent!==want[i])b.textContent=want[i]})}
  return [
['A “Quick controls” strip sits above the Theory Decks Home page',()=>F.quick()],
['Reload, full screen and page lab buttons are repeated',()=>F.bar()],
['A line counts the pages the landing page leads to, how many have a card in this app and how many you have visited',()=>F.count(()=>{const L=links();return L.length+' pages linked · '+L.filter(lkey).length+' have a card in this app · '+L.filter(a=>o.vis.includes(lpath(a))).length+' visited'})],
['“▶ Start practising” opens the Practice Decks card in one tap',()=>btn('main','▶ Start practising','play',()=>{openCard('tdplay')?say('Practice Decks opened – deal a game'):say('That card is not available')})],
['Buttons open the DAW, the reference and the fretboard diagrams cards',()=>{[['tddaw','🎛 DAW'],['tdref','📖 Reference'],['tdfret','🎸 Fretboard']].forEach(([k,t])=>btn('main',t,'o'+k,()=>{openCard(k)?say(t.replace(/^\S+\s/,'')+' opened'):say('That card is not available')}))}],
['A list jumps to the introduction, the card art or the paths',()=>F.jump()],
['Find in the page, forwards and backwards',()=>F.find()],
['Zoom the page out, in and back to 100%',()=>F.zoom()],
['Frame height: short, medium, tall or fitted to the window, with the choice marked',()=>F.height()],
['The frame keeps its height and zoom after a reload',()=>F.frameKeep()],
['Jump to the top or bottom of the page',()=>F.ends()],
['Print the page',()=>F.print()],
['The card heading shows how many Theory Decks pages you have visited',()=>F.badge(()=>{const L=links();return L.filter(a=>o.vis.includes(lpath(a))).length+' of '+L.length+' visited'})],
['The page inside the card says ManicRulesGuitar instead of the old name',()=>F.brand()],
['A line repeats the page’s release line and introduction',()=>line('main',()=>{const a=pq('.home-copy .eyebrow'),b=pq('.home-copy .intro');return [a&&tidy(a.textContent),b&&tidy(b.textContent)].filter(Boolean).join(' – ')})],
['A “Theory Decks pages” area with a list of every page the landing page links to',()=>F.linkPick('Theory Decks pages','Page')],
['“Open” opens the chosen page: as a card in this app when it has one, otherwise on the web',()=>btn('links','Open','go',()=>go(pick()),1)],
['Open the chosen page on the web',()=>F.linkWeb()],
['Copy the chosen page’s web address',()=>F.linkCopy()],
['“Show it on the page” scrolls to the chosen link and outlines it',()=>F.linkShow()],
['A line gives the file and whether the page has a card in this app',()=>F.linkInfo()],
['A line repeats what the landing page says about the chosen page',()=>line('links',()=>{const a=pick();return a?desc(a):''})],
['One button for each Theory Decks page that has a card: tap to open it',()=>{const w=el('div','mrg-cat');w.setAttribute('role','group');w.setAttribute('aria-label','Theory Decks pages');G.links.append(w);repeat.push(()=>{const P=TD();const k=P.map(m=>m.key+(o.vis.includes(m.file)?'v':'')).join('|');if(w.dataset.k===k)return;w.dataset.k=k;w.replaceChildren(...P.map(m=>{const b=el('button','',(o.vis.includes(m.file)?'✓ ':'')+m.title.replace(/^Theory Decks /,''));b.type='button';b.onclick=ev=>{ev.stopPropagation();if(!o.vis.includes(m.file))o.vis.push(m.file);o.recent=[m.title].concat(o.recent.filter(x=>x!==m.title)).slice(0,5);keep();openCard(m.key);say('Opened “'+m.title+'”');K.later()};return b}))})}],
['Mark the chosen page as visited, and undo it',()=>{const b=btn('links','Mark as visited','vis',()=>{const a=pick();if(!a)return say('Choose a page first');const p=lpath(a);if(o.vis.includes(p))o.vis=o.vis.filter(x=>x!==p);else seen(a);save()},1);repeat.push(()=>{const a=pick();const v=!!a&&o.vis.includes(lpath(a));const t=v?'✓ Visited – undo':'Mark as visited';if(b.textContent!==t)b.textContent=t;b.setAttribute('aria-pressed',String(v))})}],
['Pages opened from the page or the strip are marked as visited by themselves, and visited paths show a tick',()=>repeat.push(()=>{const d=fd();if(!d)return;if(!d.__mrgSeen){d.__mrgSeen=1;d.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a[href]');if(a&&lpath(a)){seen(a);K.later()}},true)}d.querySelectorAll('a.home-path').forEach(a=>{const v=o.vis.includes(lpath(a));if(a.classList.contains('mrg-vis')!==v)a.classList.toggle('mrg-vis',v)})})],
['“Next page I have not visited” picks it',()=>btn('links','Next page I have not visited','nv',()=>{const L=links();const i=L.findIndex(a=>!o.vis.includes(lpath(a)));if(i<0)return say('You have visited every page');K.ll.value=String(i);say('Next: '+lname(L[i]));if(L[i].offsetParent)flash(L[i])},1)],
['Forget the visited marks, with a confirmation',()=>btn('links','Forget visited marks','fv',()=>{if(!o.vis.length)return say('No pages are marked as visited');if(confirm('Forget all '+o.vis.length+' visited marks?')){o.vis=[];save()}})],
['Pin a page to keep it one tap away',()=>{const b=btn('links','☆ Pin','pin',()=>{const a=pick();if(!a)return say('Choose a page first');const p=lpath(a);o.pins=o.pins.includes(p)?o.pins.filter(x=>x!==p):o.pins.concat(p);save()},1);repeat.push(()=>{const a=pick();const v=!!a&&o.pins.includes(lpath(a));const t=v?'★ Unpin':'☆ Pin';if(b.textContent!==t)b.textContent=t;b.setAttribute('aria-pressed',String(v))})}],
['Pinned pages appear as buttons that open them',()=>{const w=el('div','mrg-cat');G.links.append(w);repeat.push(()=>{const L=links();const k=o.pins.join('|')+'/'+L.length;if(w.dataset.k===k)return;w.dataset.k=k;w.replaceChildren(...o.pins.map(p=>L.find(a=>lpath(a)===p)).filter(Boolean).map(a=>{const b=el('button','','★ '+lname(a));b.type='button';b.onclick=ev=>{ev.stopPropagation();go(a);K.later()};return b}))})}],
['Clear all pins, with a confirmation',()=>btn('links','Clear pins','cp',()=>{if(!o.pins.length)return say('No pages are pinned');if(confirm('Remove all '+o.pins.length+' pins?')){o.pins=[];save()}})],
['A line lists the pages you opened most recently',()=>line('links',()=>o.recent.length?'Recently opened: '+o.recent.join(' · '):'')],
['“Open the last page again” reopens the most recent one',()=>btn('links','Open the last page again','again',()=>{const n=o.recent[0];if(!n)return say('Nothing opened yet');const a=links().find(x=>lname(x)===n);const m=TD().find(x=>x.title===n);if(a)go(a);else if(m){openCard(m.key);say('Opened “'+n+'”')}else say('That page is not on the list any more')})],
['A line counts the links that lead to a card in this app',()=>F.linkCount()],
['Copy every link with its web address',()=>F.linksCopy()],
['Save the links as CSV',()=>F.linksCsv('theory-decks-home-links.csv')],
['An “Open cards” area with a line that names the Theory Decks cards open right now',()=>{K.group('cards','Open cards',false);line('cards',()=>{const O=open();return O.length?O.length+' open: '+O.map(m=>m.title.replace(/^Theory Decks /,'')).join(' · '):'No other Theory Decks card is open'})}],
['Close every other Theory Decks card at once',()=>btn('cards','Close the other Theory Decks cards','closeall',()=>{const O=open().filter(m=>'pg_'+m.key!==K.cfg.id);if(!O.length)return say('No other Theory Decks card is open');O.forEach(m=>{document.getElementById('pg_'+m.key).open=false});say('Closed '+O.length+(O.length===1?' card':' cards'))})],
['Choose a start page, and open it with one button',()=>{list('cards','Start page',()=>TD().map(m=>[m.key,m.title.replace(/^Theory Decks /,'')]),'start','No pages');btn('cards','Open my start page','ostart',()=>{const k=o.start||'tdplay';openCard(k)?say('Start page opened'):say('That card is not available')})}],
['A line names the start page',()=>line('cards',()=>{const m=TD().find(x=>x.key===(o.start||'tdplay'));return m?'Start page: '+m.title:''})],
['Open Practice Decks, the DAW and the fretboard diagrams together',()=>btn('cards','Open Play, DAW and Fretboard together','trio',()=>{['tdfret','tddaw','tdplay'].forEach(k=>openCard(k));say('Three cards opened – Practice Decks is in view')})],
['A tour visits every Theory Decks page in turn: start it, and “Next stop” opens the next card',()=>{btn('cards','Start the tour','tour',()=>{o.tour=0;const m=TD()[0];if(!m)return say('No pages');openCard(m.key);save();say('Tour stop 1 of '+TD().length+': '+m.title)});btn('cards','Next stop ▶','tnext',()=>{const P=TD();if(o.tour<0)return say('Start the tour first');if(o.tour>=P.length-1){o.tour=-1;save();return say('That was the last stop – the tour is finished')}o.tour++;const m=P[o.tour];if(!o.vis.includes(m.file))o.vis.push(m.file);openCard(m.key);save();say('Tour stop '+(o.tour+1)+' of '+P.length+': '+m.title)})}],
['A line says which tour stop you are on, and the tour can be ended',()=>{line('cards',()=>{const P=TD();return o.tour>=0&&P[o.tour]?'Tour: stop '+(o.tour+1)+' of '+P.length+' – '+P[o.tour].title:''});btn('cards','End the tour','tend',()=>{if(o.tour<0)return say('No tour is running');o.tour=-1;save();say('Tour ended')})}],
['A practice clock: start it when you begin, stop it when you finish',()=>{const b=btn('cards','⏱ Start the practice clock','clk',()=>{if(o.t0){stopClock();say('Clock stopped – '+clock(spent())+' practised today')}else{if(o.day!==today()){o.day=today();o.total=0}o.t0=Date.now();say('Clock started')}save()});repeat.push(()=>{const t=o.t0?'■ Stop the practice clock':'⏱ Start the practice clock';if(b.textContent!==t)b.textContent=t;b.setAttribute('aria-pressed',String(!!o.t0))})}],
['A line shows the time practised today, and the clock can be set back to zero',()=>{line('cards',()=>{const s2=spent();return s2||o.t0?'Practised today: '+clock(s2)+(o.t0?' (running)':''):''});btn('cards','Clock to zero','clk0',()=>{o.t0=0;o.total=0;o.day=today();save();say('Practice clock at zero')})}],
['A “Card of the moment” area: deal a random interval, key and triad onto the page’s three art cards',()=>{K.group('art','Card of the moment',false);btn('art','🎲 Deal three cards','deal',()=>{deal();say(artText())},1);repeat.push(paintArt)}],
['A line spells out the dealt cards as something to play',()=>line('art',()=>o.art?'Play: '+artText():'Deal three cards for something to play')],
['Deal only a new interval, key or triad',()=>{btn('art','New interval','di',()=>{if(!o.art)deal();else{o.art.iv=rnd(IV);save()}},1);btn('art','New key','dk',()=>{if(!o.art)deal();else{o.art.key=rnd(KEYS)+' '+rnd(['major','minor']);save()}},1);btn('art','New triad','dt',()=>{if(!o.art)deal();else{const t=rnd(TR);o.art.tn=t[0];o.art.tf=t[1];save()}},1)}],
['A line lists the last hands dealt',()=>line('art',()=>o.hands&&o.hands.length>1?'Earlier: '+o.hands.slice(1,4).join('  |  '):'')],
['“Deal when the card opens” puts fresh cards on the page every time the page loads',()=>{tog('art','Deal when the card opens','auto','auto');repeat.push(()=>{const d=fd();if(!d||d.__mrgAuto)return;d.__mrgAuto=1;if(o.auto)deal()})}],
['Copy the dealt cards',()=>btn('art','Copy the dealt cards','ca3',()=>o.art?copy(artText()):say('Deal three cards first'))],
['Put the page’s own art cards back',()=>btn('art','Put the original art back','da0',()=>{o.art=null;save();say('The original art is back')})],
['“Show the cards on the page” scrolls to the art and outlines it',()=>btn('art','Show the cards on the page','sa',()=>{const n=pq('.deck-art');n&&n.offsetParent?flash(n):say('The card art is hidden – switch “Hide the card art” off')},1)],
['A “Copy and save” area',()=>F.out()],
['Copy the landing page’s text',()=>btn('out','Copy the page text','ct',()=>{const m=pq('main.home-shell');m?copy(tidy(m.innerText||m.textContent)):say('The page is not loaded yet')},1)],
['Copy the pinned pages with their web addresses',()=>btn('out','Copy pinned pages','cpin',()=>{const L=links().filter(a=>o.pins.includes(lpath(a)));L.length?copy(L.map(a=>lname(a)+' – '+lweb(a)).join('\n')):say('No pages are pinned yet')},1)],
['Save the page list as text with a tick on the visited ones',()=>btn('out','Save the page list as text','st',()=>download(links().map(a=>(o.vis.includes(lpath(a))?'[x] ':'[ ] ')+lname(a)+' – '+lweb(a)).join('\n')+'\n','theory-decks-home-pages.txt','text/plain'),1)],
['Copy a practice summary: time practised today, the dealt cards and the pages visited',()=>btn('out','Copy a practice summary','ps',()=>copy(['Theory Decks – '+new Date().toLocaleDateString(),'Practised today: '+clock(spent()),o.art?'Dealt: '+artText():'',o.vis.length?'Pages visited: '+links().filter(a=>o.vis.includes(lpath(a))).map(lname).join(', '):''].filter(Boolean).join('\n')))],
['A hint explains the difference between a card in this app and a page on the web',()=>F.hint('out','A page with a card opens inside this app and works offline. A page without one opens on the website in a new tab.')],
['A “Look” area with larger text in the page',()=>{F.looks();F.look('Larger text','pbig','body{font-size:125%}')}],
['Hide the card art',()=>F.look('Hide the card art','noart','.deck-art{display:none!important}')],
['Larger art cards',()=>F.look('Larger art cards','bigart','.deck-art{transform:scale(1.15);transform-origin:center}')],
['One path per row',()=>F.look('One path per row','onecol','.home-paths{display:grid!important;grid-template-columns:1fr!important}')],
['Hide both page headers',()=>F.look('Hide the headers','nohead','.site-header,.main-app-header{display:none!important}')],
['Hide the footer',()=>F.look('Hide the footer','nofoot','.site-footer{display:none!important}')],
['A high-contrast page; looks are re-applied after a reload',()=>{F.look('High contrast page','phc','body,main,main section,a.home-path{background:#000!important;color:#fff!important}main :is(p,h1,span,strong,b){color:#fff!important}a{color:#ff0!important}a.home-path{border:1px solid #fff!important}');F.styles()}],
['Large buttons, compact and high-contrast strip, with a reset for every look',()=>F.stripLooks()],
['Saved views: name, apply and delete a combination of looks; recent actions listed',()=>F.views()],
['Help text and four keys: p start practising, o open the chosen page, v mark it visited, d deal three cards',()=>F.help(['Theory Decks Home is the landing page of the card app. This strip opens any Theory Decks page as a card in this app, remembers what you visited and pinned, and names the cards that are open.','“Card of the moment” deals a random interval, key and triad onto the page’s three art cards – something to play right away.'],[['p','Start practising'],['o','Open the chosen page'],['v','Mark the chosen page as visited'],['d','Deal three cards']],(ev,K)=>{const m={p:'play',o:'go',v:'vis',d:'deal'}[ev.key];if(m)K.pn.querySelector('[data-m='+m+']').click()})],
['Open areas of the strip are remembered; buttons that need the page are disabled until it loads; the last app message is repeated',()=>F.remember()],
['Reset every strip setting, with a confirmation',()=>F.reset('the pins, visited marks, start page, dealt cards and looks')]
  ]}});
