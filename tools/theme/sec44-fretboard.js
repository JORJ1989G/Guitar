/* Section 44: Neck Diagram Explorer (original). Each step is one numbered improvement; the quick strip drives the page inside the card's frame. */
window.__mrgKit({id:'pg_fretboard',key:'pgfretboard',file:'fretboard.html',ready:'.fretboard-container .diagram-pattern-controls select',
 def:{marks:[],recent:[],grp:'',side:'',walk:'',secs:'8',pbig:false,nohead:false,noside:false,nosel:false,bigneck:false,phc:false},
 steps:(K,F)=>{
  const {o,G,el,btn,tog,line,list,cat,say,copy,download,save,keep,flash,csv,repeat,fd,all,tidy,pq,R,setVal}=K;
  const S=n=>'.fretboard-container .diagram-pattern-controls label:nth-of-type('+n+') select';
  const KEY=S(1),TYPE=S(2),SEL=S(3);
  const val=s=>{const n=pq(s);return n&&n.selectedOptions[0]?tidy(n.selectedOptions[0].textContent):''};
  const now=()=>val(KEY)+' '+val(SEL)+(val(TYPE)?' ('+val(TYPE)+')':'');
  const id=()=>{const a=pq(KEY),b=pq(TYPE),c=pq(SEL);return a&&b&&c?[a.value,b.value,c.value,now()].join('\u0001'):''};
  const apply=v=>{const [k,t,s]=v.split('\u0001');const a=pq(KEY),b=pq(TYPE);if(!a||!b)return false;setVal(a,k);setVal(b,t);const c=pq(SEL);if(c&&[...c.options].some(x=>x.value===s))setVal(c,s);return true};
  const note=()=>{const v=id();if(v){o.recent=[v].concat(o.recent.filter(x=>x!==v)).slice(0,6);keep()}};
  const move=(sel,n)=>{const k=pq(sel);if(!k||!k.options.length)return say('The page is not loaded yet');const i=((k.selectedIndex+n)%k.options.length+k.options.length)%k.options.length;setVal(k,k.options[i].value);note();say(now())};
  const info=()=>all('#theory-info-panel .theory-info-item').map(x=>tidy(x.textContent).replace(/:\s*/,': ')).filter(Boolean);
  const about=()=>{const p=pq('#theory-info-panel .scale-description');return p?[...p.children].map(x=>tidy(x.textContent)).filter(Boolean).join(' — ')||tidy(p.textContent):''};
  const svg=()=>pq('#fretboard svg');
  const svgText=()=>{const s=svg();if(!s)return '';const c=s.cloneNode(true);c.setAttribute('xmlns','http://www.w3.org/2000/svg');return '<?xml version="1.0" encoding="UTF-8"?>\n'+c.outerHTML};
  const dock=()=>pq('#fretboard-controls-dock');
  const dockOpen=()=>{const d=dock();return !!d&&!d.hidden&&!!d.offsetParent};
  const TABS=[['board','Board & Playback'],['instrument','Instrument'],['appearance','Appearance'],['export','Export'],['new-ui','New UI']];
  const openTab=k=>{if(!dockOpen()){const b=pq('#toggle-bottom');b&&b.click()}const t=pq('#fretboard-tab-'+k);if(!t)return false;t.click();return true};
  const groups=()=>all('#fretboard-controls-dock fieldset').filter(f=>f.querySelector(':scope > legend'));
  const gname=f=>tidy(f.querySelector(':scope > legend').textContent);
  const gtab=f=>{const p=f.closest('[data-control-panel]');if(!p)return '';const t=fd().querySelector('.fretboard-control-tabs button[aria-controls="'+p.id+'"]');return t?t.id.replace('fretboard-tab-',''):''};
  const grp=()=>groups()[+o.grp||0]||null;
  const goGroup=f=>{if(!f)return say('Choose a group first');const t=gtab(f);if(t)openTab(t);setTimeout(()=>{f.scrollIntoView({behavior:'smooth',block:'center'});f.classList.add('mrg-hl');setTimeout(()=>f.classList.remove('mrg-hl'),2500)},350);say(gname(f))};
  const sides=()=>all('aside.sidebar section').filter(s=>s.querySelector('h2'));
  const sideOpen=()=>{const a=pq('aside.sidebar');return !!a&&!!a.offsetParent&&a.getBoundingClientRect().width>40};
  let wt=0;
  const sheet=()=>[now(),...info(),about(),(svg()&&svg().querySelector('desc')?tidy(svg().querySelector('desc').textContent):'')].filter(Boolean).join('\n');
  return [
['A “Quick controls” strip sits above the Neck Diagram Explorer page',()=>F.quick()],
['Reload, full screen and page lab buttons are repeated',()=>F.bar()],
['A line names what the neck shows: key, selection and type',()=>F.count(()=>'Showing '+now())],
['Play and Stop buttons for the selected pattern',()=>{R.click('main','▶ Play','play','#header-play-pattern');R.click('main','■ Stop','stop','#header-stop-pattern')}],
['The key list',()=>R.list('main','Key',KEY)],
['Previous and next key buttons',()=>{btn('main','◀ Key','kp',()=>move(KEY,-1),1);btn('main','Key ▶','kn',()=>move(KEY,1),1)}],
['“A random key” picks one',()=>btn('main','🎲 A random key','kr',()=>{const k=pq(KEY);k?move(KEY,1+Math.floor(Math.random()*(k.options.length-1))):say('The page is not loaded yet')},1)],
['The type list: scale, chord, interval and the other 85 pattern types',()=>R.list('main','Type',TYPE)],
['Scale, Chord and Interval buttons switch the type in one tap',()=>{['Scale','Chord','Interval'].forEach(t=>btn('main',t,'ty'+t,()=>{const n=pq(TYPE);const x=n&&[...n.options].find(y=>tidy(y.textContent)===t);if(!x)return say('That type is not in the list');setVal(n,x.value);note();say(now())},1))}],
['The selection list for the chosen type',()=>R.list('main','Selection',SEL)],
['Previous and next selection buttons',()=>{btn('main','◀ Selection','sp',()=>move(SEL,-1),1);btn('main','Selection ▶','sn',()=>move(SEL,1),1)}],
['“A random selection” picks one from the list',()=>btn('main','🎲 A random selection','sr',()=>{const k=pq(SEL);k&&k.options.length>1?move(SEL,1+Math.floor(Math.random()*(k.options.length-1))):say('That list has nothing else to choose')},1)],
['“Surprise me” picks a random key and a random selection together',()=>btn('main','🎲 Random key and selection','both',()=>{const a=pq(KEY),c=pq(SEL);if(!a||!c)return say('The page is not loaded yet');setVal(a,a.options[Math.floor(Math.random()*a.options.length)].value);const c2=pq(SEL);setVal(c2,c2.options[Math.floor(Math.random()*c2.options.length)].value);note();say(now())},1)],
['The page’s favourite star, with its state marked',()=>{const b=R.click('main','☆ Favourite this diagram','fav','.current-pattern-favorite');repeat.push(()=>{const n=pq('.current-pattern-favorite');const v=!!n&&n.getAttribute('aria-pressed')==='true';b.setAttribute('aria-pressed',String(v));const t=v?'★ In Favorites':'☆ Favourite this diagram';if(b.textContent!==t)b.textContent=t})}],
['Sidebar and Controls switches from the strip, with the Controls state marked',()=>{R.click('main','Sidebar','side','#sidebar-toggle');const b=R.click('main','Controls','ctl','#toggle-bottom');repeat.push(()=>b.setAttribute('aria-pressed',String(dockOpen())))}],
['Find in the page, forwards and backwards',()=>F.find()],
['Zoom the page out, in and back to 100%',()=>F.zoom()],
['Frame height: short, medium, tall or fitted to the window, with the choice marked',()=>F.height()],
['The frame keeps its height and zoom after a reload',()=>F.frameKeep()],
['Jump to the top or bottom of the page',()=>F.ends()],
['Print the page',()=>F.print()],
['The card heading shows what the neck shows',()=>F.badge(()=>val(KEY)+' '+val(SEL))],
['A “Theory” area with a line of the facts the page gives: root, spelling, semitones, quality',()=>{K.group('th','Theory',true);line('th',()=>info().join(' · '))}],
['A line repeats the page’s description of the selection',()=>line('th',()=>about())],
['A line describes the diagram in words: strings, frets and marked notes',()=>line('th',()=>{const s=svg(),d=s&&s.querySelector('desc');return d?tidy(d.textContent):''})],
['Copy the theory facts and description',()=>btn('th','Copy the theory','cth',()=>{const t=[now(),...info(),about()].filter(Boolean).join('\n');t?copy(t):say('The page is not loaded yet')},1)],
['Read the description aloud, and stop',()=>{btn('th','🔊 Read the description aloud','speak',()=>{const t=[now(),about()].filter(Boolean).join('. ');if(!t)return say('Nothing to read yet');if(!('speechSynthesis' in window))return say('This browser cannot read aloud');K.stop();const u=new SpeechSynthesisUtterance(t);u.lang='en';speechSynthesis.speak(u);say('Reading aloud')},1);btn('th','■ Stop reading','quiet',()=>{K.stop();say('Stopped')})}],
['A “Bookmarks” area: bookmark what the neck shows, and remove the bookmark',()=>{K.group('bm','Bookmarks',false);const b=btn('bm','☆ Bookmark','bm',()=>{const v=id();if(!v)return say('The page is not loaded yet');o.marks=o.marks.includes(v)?o.marks.filter(x=>x!==v):o.marks.concat(v);save()},1);repeat.push(()=>{const v=o.marks.includes(id());const t=v?'★ Remove bookmark':'☆ Bookmark';if(b.textContent!==t)b.textContent=t;b.setAttribute('aria-pressed',String(v))})}],
['Bookmarks appear as buttons that bring the key, type and selection back',()=>{const w=el('div','mrg-cat');G.bm.append(w);repeat.push(()=>{const k=o.marks.join('\u0002');if(w.dataset.k===k)return;w.dataset.k=k;w.replaceChildren(...o.marks.map(v=>{const b=el('button','','★ '+v.split('\u0001')[3]);b.type='button';b.onclick=ev=>{ev.stopPropagation();apply(v)?say(v.split('\u0001')[3]):say('The page is not loaded yet');K.later()};return b}))})}],
['Clear the bookmarks, with a confirmation',()=>btn('bm','Clear bookmarks','bmc',()=>{if(!o.marks.length)return say('Nothing is bookmarked');if(confirm('Remove all '+o.marks.length+' bookmarks?')){o.marks=[];save()}})],
['A line lists what you looked at most recently',()=>line('bm',()=>o.recent.length?'Recent: '+o.recent.map(v=>v.split('\u0001')[3]).join(' · '):'')],
['“Back to the one before” returns to the previous key and selection',()=>btn('bm','Back to the one before','back',()=>{const v=o.recent.find(x=>x!==id());if(!v)return say('Nothing earlier yet');apply(v);say(v.split('\u0001')[3])},1)],
['Copy the bookmarks as a list, or save them as a text file',()=>{btn('bm','Copy the bookmarks','bmcp',()=>o.marks.length?copy(o.marks.map(v=>v.split('\u0001')[3]).join('\n')):say('Nothing is bookmarked'));btn('bm','Save the bookmarks as text','bms',()=>o.marks.length?download(o.marks.map(v=>v.split('\u0001')[3]).join('\n')+'\n','neck-bookmarks.txt','text/plain'):say('Nothing is bookmarked'))}],
['A “Practice walk” area: the neck moves to the next key by itself every few seconds',()=>{K.group('wk','Practice walk',false);cat('wk','Walk',[['','Off'],['keys','Walk the keys'],['fifths','Walk in fifths'],['sel','Walk the selections']],'walk')}],
['Choose how long the walk stays on each one: 4, 8, 15 or 30 seconds',()=>cat('wk','Seconds on each',[['4','4 s'],['8','8 s'],['15','15 s'],['30','30 s']],'secs')],
['The walk stops by itself when the card is closed, and a line says what it is doing',()=>{let cfgSig='';repeat.push(()=>{const sig=o.walk+'|'+o.secs;if(sig!==cfgSig){cfgSig=sig;clearInterval(wt);wt=0;if(o.walk)wt=setInterval(()=>{if(!fd()||!K.card().open){clearInterval(wt);wt=0;o.walk='';cfgSig='|'+o.secs;keep();return}if(o.walk==='keys')move(KEY,1);else if(o.walk==='fifths'){const k=pq(KEY);const names=[...k.options].map(x=>tidy(x.textContent));const order=['C','G','D','A','E','B','F#','C#','G#','D#','A#','F'];const curN=names[k.selectedIndex];const ni=order.indexOf(curN);const want=order[(ni+1)%order.length];const j=names.indexOf(ni<0?'C':want);setVal(k,k.options[j<0?0:j].value);note();say(now())}else move(SEL,1)},Math.max(2,+o.secs||8)*1000)}});line('wk',()=>o.walk?'Walking '+({keys:'through the keys',fifths:'round the circle of fifths',sel:'through the selections'}[o.walk])+' – '+o.secs+' seconds each · now '+now():'The walk is off')}],
['A “Diagram” area: save the neck diagram as an SVG picture',()=>{K.group('dg','Diagram',false);btn('dg','Save the diagram as SVG','svg',()=>{const t=svgText();t?download(t,'neck-'+K.slug(now())+'.svg','image/svg+xml'):say('The diagram is not on the page yet')},1)}],
['Save the neck diagram as a PNG picture',()=>btn('dg','Save the diagram as PNG','png',()=>{const s=svg();if(!s)return say('The diagram is not on the page yet');const vb=s.viewBox.baseVal;const w=(vb&&vb.width)||s.clientWidth||1090,h=(vb&&vb.height)||s.clientHeight||250;const c=s.cloneNode(true);c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.setAttribute('width',w);c.setAttribute('height',h);const css=[...fd().styleSheets].map(sh=>{try{return [...sh.cssRules].map(r=>r.cssText).filter(t=>/fretboard|fret|string|note|marker|svg/i.test(t)).join('')}catch(e){return ''}}).join('');const st=fd().createElementNS('http://www.w3.org/2000/svg','style');st.textContent=css;c.insertBefore(st,c.firstChild);const img=new Image();img.onload=()=>{const cv=document.createElement('canvas');cv.width=w*2;cv.height=h*2;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(img,0,0,cv.width,cv.height);cv.toBlob(b=>{if(!b)return say('The picture could not be made here');const a=el('a');a.href=URL.createObjectURL(b);a.download='neck-'+K.slug(now())+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+a.download)},'image/png')};img.onerror=()=>say('The picture could not be made here – use SVG instead');img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(c.outerHTML)},1)],
['Copy the diagram’s SVG code',()=>btn('dg','Copy the SVG code','svgc',()=>{const t=svgText();t?copy(t):say('The diagram is not on the page yet')},1)],
['“Show the diagram” scrolls to the neck and outlines it',()=>btn('dg','Show the diagram','dshow',()=>{const n=pq('#fretboard');n?flash(n):say('The page is not loaded yet')},1)],
['A line gives the diagram’s name and size',()=>line('dg',()=>{const s=svg();if(!s)return '';const vb=s.viewBox.baseVal;return (s.getAttribute('aria-label')||'Diagram')+(vb&&vb.width?' · '+Math.round(vb.width)+' × '+Math.round(vb.height):'')+' · '+s.querySelectorAll('circle').length+' markers'})],
['A “Settings groups” area with one button for each of the page’s five control tabs; a tap opens the controls on that tab',()=>{K.group('st','Settings groups',false);const w=el('div','mrg-cat');w.setAttribute('role','group');w.setAttribute('aria-label','Control tabs');TABS.forEach(([k,t])=>{const b=el('button','',t);b.type='button';b.dataset.tab=k;b.onclick=ev=>{ev.stopPropagation();openTab(k)?say(t+' controls are open'):say('That tab is not on the page');K.later()};w.append(b)});G.st.append(w);repeat.push(()=>[...w.children].forEach(b=>{const t=pq('#fretboard-tab-'+b.dataset.tab);b.setAttribute('aria-pressed',String(dockOpen()&&!!t&&t.getAttribute('aria-selected')==='true'))}))}],
['A list of all 24 settings groups, each with the tab it is on',()=>list('st','Settings group',()=>groups().map((f,i)=>{const t=TABS.find(x=>x[0]===gtab(f));return [String(i),(t?t[1]+' › ':'')+gname(f)]}),'grp','The page is not loaded yet')],
['“Go to the group” opens the controls on the right tab, scrolls to the group and outlines it',()=>btn('st','Go to the group','gg',()=>goGroup(grp()),1)],
['Previous and next group buttons',()=>{const go=dir=>{const Gs=groups();if(!Gs.length)return say('The page is not loaded yet');o.grp=String(((+o.grp||0)+dir+Gs.length)%Gs.length);const s=K.pn.querySelector('select[aria-label="Settings group"]');if(s)s.value=o.grp;save();goGroup(grp())};btn('st','◀ Group','gp',()=>go(-1),1);btn('st','Group ▶','gn',()=>go(1),1)}],
['A line repeats the page’s own help text for the chosen group',()=>line('st',()=>{const f=grp();const p=f&&f.querySelector('p[class*=help]');return p?tidy(p.textContent):''})],
['A line counts the controls in the chosen group',()=>line('st',()=>{const f=grp();if(!f)return '';const n=f.querySelectorAll('input,select,button,textarea').length;return gname(f)+': '+n+(n===1?' control':' controls')})],
['“Hide the controls” closes the page’s control dock',()=>btn('st','Hide the controls','hc2',()=>{if(!dockOpen())return say('The controls are already hidden');const b=pq('#toggle-bottom');b&&b.click()},1)],
['The page’s “Reset settings” button, behind a confirmation',()=>btn('st','Reset the page’s settings…','rst',()=>{const b=pq('#reset-settings');if(!b)return say('That button is not on the page');if(confirm('Reset every setting of the Neck Diagram Explorer page to its defaults?'))b.click()},1)],
['A “Sidebar” area with a list of the sidebar’s sections',()=>{K.group('sb','Sidebar',false);list('sb','Sidebar section',()=>sides().map((s,i)=>[String(i),tidy(s.querySelector('h2').textContent)]),'side','The page is not loaded yet')}],
['“Go to the section” opens the sidebar if it is closed, scrolls to the section and outlines it',()=>btn('sb','Go to the section','sg',()=>{const s=sides()[+o.side||0];if(!s)return say('Choose a section first');if(!sideOpen()){const b=pq('#sidebar-toggle');b&&b.click()}setTimeout(()=>{s.scrollIntoView({behavior:'smooth',block:'center'});s.classList.add('mrg-hl');setTimeout(()=>s.classList.remove('mrg-hl'),2500)},350)},1)],
['The melodic-pattern box and its random button from the sidebar',()=>{R.text('sb','Melodic pattern (degrees)','#custom-pattern');R.click('sb','🎲 Random melodic pattern','rmp','#random-custom-pattern-btn')}],
['“+ Slideshow” adds what the neck shows to the slideshow',()=>R.click('sb','+ Slideshow','ss','#sidebar-add-slideshow-btn')],
['“Run app checks” starts the page’s own diagnostics',()=>R.click('sb','Run app checks','diag','#run-diagnostics')],
['A “Copy and save” area',()=>F.out()],
['Copy a study note: what the neck shows, the theory facts, the description and the diagram in words',()=>btn('out','Copy the study note','sheet',()=>{const t=sheet();t?copy(t):say('The page is not loaded yet')},1)],
['Save the study note as a text file',()=>btn('out','Save the study note as text','sheets',()=>{const t=sheet();t?download(t+'\n','neck-'+K.slug(now())+'-study-note.txt','text/plain'):say('The page is not loaded yet')},1)],
['Save the selection list of the current type as CSV',()=>F.saveCsv('Save the selection list as CSV','neck-selections.csv',()=>{const n=pq(SEL);return 'Type,Selection\n'+(n?[...n.options].map(x=>[val(TYPE),tidy(x.textContent)].map(csv).join(',')).join('\n'):'')})],
['A hint says where the page’s own exports are',()=>F.hint('out','For images of many diagrams, MIDI and packages use the page’s own Export tab: open “Settings groups” and tap Export.')],
['A “Look” area with larger text in the page',()=>{F.looks();F.look('Larger text','pbig','body{font-size:118%}')}],
['Hide the page’s header bar',()=>F.look('Hide the header','nohead','.top-header{display:none!important}')],
['Hide the sidebar',()=>F.look('Hide the sidebar','noside','aside.sidebar{display:none!important}')],
['Hide the page’s own key, type and selection row when the strip’s lists are enough',()=>F.look('Hide the selector row','nosel','.fretboard-container .diagram-pattern-controls,#current-pattern-display{display:none!important}')],
['A taller neck',()=>F.look('Taller neck','bigneck','#fretboard svg{min-height:340px!important;height:auto!important}')],
['A high-contrast page; looks are re-applied after a reload',()=>{F.look('High contrast page','phc','body,.app-container,main,aside,section,fieldset{background:#000!important;color:#fff!important}:is(p,h2,h3,label,legend,span){color:#fff!important}');F.styles()}],
['Large buttons, compact and high-contrast strip, with a reset for every look',()=>F.stripLooks()],
['Saved views: name, apply and delete a combination of looks; recent actions listed',()=>F.views()],
['Help text and seven keys: p play, s stop, k and j next and previous key, n and b next and previous selection, r random',()=>F.help(['The original Neck Diagram Explorer draws any scale, chord or interval on the neck, with 24 groups of settings behind its Controls button.','This strip puts key, type, selection and playback above the page, bookmarks what you look at, walks through keys for practice, saves the diagram as a picture and takes you straight to any settings group.'],[['p','Play'],['s','Stop'],['k and j','Next or previous key'],['n and b','Next or previous selection'],['r','Random key and selection']],(ev,K)=>{const m={p:'play',s:'stop',k:'kn',j:'kp',n:'sn',b:'sp',r:'both'}[ev.key];if(m){ev.preventDefault();K.pn.querySelector('[data-m='+m+']').click()}})],
['Open areas of the strip are remembered; buttons that need the page are disabled until it loads; the last app message is repeated',()=>F.remember()],
['Reset every strip setting, with a confirmation',()=>F.reset('the bookmarks, recent list, walk and looks')]
  ]}});
