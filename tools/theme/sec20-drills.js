/* Section 20: Drills & flashcards. Each step is one numbered improvement; controls drive the app's own drills. */
(()=>{
 function start(){
  const card=document.getElementById('drills');if(!card||!card.querySelector('[data-x=drTab]')||!card.querySelector('#drillsBody')){return setTimeout(start,300)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={open:{},classic:false,fav:[],recent:[],log:[],n:10,auto:false,sid:Date.now(),undo:null};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.drills')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.drills',JSON.stringify(o))}catch(e){}};
  let sid=o.sid;
  const CATS=[["Keys and scales", [["keysig", "Key signatures", "How many sharps or flats a key has."], ["relative", "Relative keys", "Match a major key with its minor."], ["degree", "Scale degrees", "Name the note at a given step of a scale."], ["modes", "Modes", "Dorian, Mixolydian and the rest."], ["fifths", "5ths & 4ths", "Move around the circle of fifths."], ["notinscale", "Odd one out", "Spot the note that is not in the scale."], ["diachord", "Chords in a key", "Which chords belong to a key."], ["roman", "Roman numerals", "I, IV, V and friends."]]], ["Intervals", [["interval", "Interval spelling", "Find the note an interval above another."], ["ivname", "Interval names", "Name the distance between two notes."], ["ivsemi", "Interval semitones", "Count the semitones in an interval."]]], ["Chords", [["chord", "Chord spelling", "Spell a chord note by note."], ["tones", "Chord tones", "Find the notes inside a chord."], ["chordid", "Name the chord", "Hear the notes, name the chord."]]], ["On the neck", [["fretnote", "Note at a fret", "Which note sits at a given fret."], ["findfret", "Find the fret", "Where a note lives on a string."]]], ["Ear training", [["ear", "Ear: note", "Hear a note and name it."], ["earIv", "Ear: interval", "Hear two notes and name the gap."], ["earChord", "Ear: chord", "Hear a chord and name its type."]]], ["Reading and timing", [["tabid", "Read a tab", "Read a short piece of tab."], ["tempoMs", "Tempo in ms", "Turn a tempo into milliseconds."], ["enharm", "Enharmonics", "Same note, two names."]]], ["Mixed and review", [["mix", "Mixed drill", "A random drill from every topic."], ["weak", "Weak spots", "The questions you miss most."], ["cards", "Flashcards", "Spaced review of cards in five boxes."], ["path", "Learning path", "48 milestones from beginner to advanced."], ["score", "Scoreboard", "Your totals for every drill."]]]];
  const ALL=CATS.flatMap(c=>c[1]);
  const info_=v=>ALL.find(x=>x[0]===v);
  const pA=el('div','mrg-dr mrg-dra'),pB=el('div','mrg-dr mrg-drb'),msg=el('p','mrg-msg'),G={},repeat=[];msg.setAttribute('role','status');
  let m,t,favb,prog,srch,favs,recs,none,wr,ul,tbl,auto,b_,sl,lastMsg='',shown=ALL.length,lastKey='',lastCur='';
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',8000)};
  const real=s=>[...card.querySelectorAll(s)].find(n=>!pA.contains(n)&&!pB.contains(n));
  const cur=()=>{const t=real('[data-x=drTab][aria-selected=true]');return t?t.dataset.v:''};
  const pane=()=>document.getElementById('drPane');
  let hot=false;document.addEventListener('pointerdown',ev=>{hot=card.contains(ev.target)},true);card.addEventListener('focusin',()=>hot=true);
  const kd=fn=>document.addEventListener('keydown',ev=>{if(card.open&&hot&&!ev.defaultPrevented)fn(ev)});
  function go(v){const t=real('[data-x=drTab][data-v="'+v+'"]');if(t){t.click();later()}else say('That drill is not available')}
  function step(d){const i=ALL.findIndex(x=>x[0]===cur());go(ALL[(i+d+ALL.length)%ALL.length][0])}
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,name,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+name)}
  const reviewText=()=>'Drill review\n'+o.log.map(x=>(x.ok?'right  ':'wrong  ')+((info_(x.d)||[0,x.d])[1])+': '+x.q).join('\n');
  function logAnswer(){const p=pane();if(!p)return;const a=p.querySelector('[data-x=drAns]');if(!a||!a.disabled)return;const q=(p.querySelector('.x7q')||{}).textContent;if(!q)return;const k=cur()+'|'+q+'|'+(p.querySelector('.msg')||{}).textContent;if(k===lastKey)return;lastKey=k;o.log.push({t:Date.now(),d:cur(),q,ok:!p.querySelector('.w'),s:sid});save()}
  function group(k,title,open,where){const host=where==='a'?pA:pB;if(where==='a'){const body=el('div','mrg-body');host.append(body);G[k]=body;return}const d=el('details'),body=el('div','mrg-body');d.open=open;d.append(el('summary','',title),body);host.append(d);G[k]=body}
  const info=g=>{const n=el('div','mrg-info');G[g].append(n);return n};
  const lines=[];function line(g,fn){const n=info(g);lines.push(()=>txt(n,fn()))}
  function btn(g,label,k,fn){const x=el('button','',label);x.type='button';x.dataset.m=k;x.onclick=ev=>{ev.stopPropagation();fn();later()};G[g].append(x);return x}
  const dbtns=[];
  function dbtn(host,v,n,h,cat){const x=el('button','mrg-pre');x.type='button';x.dataset.m='d-'+v;x.dataset.s=(n+' '+h+' '+(cat||'')).toLowerCase();x.append(el('b','',n),el('small','',h));x.onclick=ev=>{ev.stopPropagation();go(v)};host.append(x);return x}
  function sect(g,title,list){const h=el('h3','',title),d=el('div','mrg-cat');G[g].append(h,d);const bs=list.map(([v,n,hh])=>{const b=dbtn(d,v,n,hh,title);dbtns.push([b,v]);return b});dbtns.push([h,'sect',bs])}
  function filter(){const s=srch.value.trim().toLowerCase();shown=0;dbtns.forEach(([b,v,bs])=>{if(v==='sect')return;const ok=!s||b.dataset.s.includes(s);b.classList.toggle('mrg-gone',!ok);if(ok&&!b.dataset.fl)shown++});dbtns.forEach(([h,v,bs])=>{if(v!=='sect')return;const any=bs.some(b=>!b.classList.contains('mrg-gone'));h.classList.toggle('mrg-gone',!any);h.nextElementSibling.classList.toggle('mrg-gone',!any)});none.hidden=shown>0||false;shown=dbtns.filter(([b,v])=>v!=='sect'&&!b.classList.contains('mrg-gone')).length;none.hidden=shown>0}
  function fillList(div,vs,tag){const k=vs.join();if(div.dataset.k===k)return;div.dataset.k=k;div.replaceChildren(...(vs.length?vs.map(v=>{const d=info_(v);return d?dbtn(div,...d,''):null}).filter(Boolean):[el('p','mrg-hint',tag)]));div.querySelectorAll('.mrg-pre').forEach(b=>b.onclick=ev=>{ev.stopPropagation();go(b.dataset.m.slice(2))})}
  function run(){const c=cur();if(c&&c!==lastCur){lastCur=c;o.recent=[c,...o.recent.filter(x=>x!==c)].slice(0,6);save()}
   repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('drills',i,e)}});lines.forEach(fn=>{try{fn()}catch(e){}});
   if(favs)fillList(favs,o.fav,'No favourites yet. Press the star under “Now practising”.');if(recs)fillList(recs,o.recent,'Nothing yet.');
   [...pA.querySelectorAll('[data-m^=d-]'),...pB.querySelectorAll('[data-m^=d-]')].forEach(b=>set(b,'aria-pressed',String(b.dataset.m==='d-'+c)));
   if(wr&&document.activeElement!==srch&&!pB.querySelector('input:focus'))0}
  function later(){clearTimeout(t);t=setTimeout(run,80)}
  const steps=[
()=>{group("now","Now practising",true,"a")},
()=>{line("now",()=>{const d=info_(cur());return d?d[1]+": "+d[2]:"Pick a drill below"})},
()=>{btn("now","◀ Previous drill","prev",()=>step(-1))},
()=>{btn("now","Next drill ▶","nextd",()=>step(1))},
()=>{btn("now","🎲 Random drill","rand",()=>{const l=ALL.filter(x=>!["cards","path","score"].includes(x[0])&&x[0]!==cur());go(l[Math.floor(Math.random()*l.length)][0])})},
()=>{favb=btn("now","☆ Favourite","fav",()=>{const v=cur();o.fav=o.fav.includes(v)?o.fav.filter(x=>x!==v):[...o.fav,v];save();say(o.fav.includes(v)?"Added to favourites":"Removed from favourites")});repeat.push(()=>txt(favb,o.fav.includes(cur())?"★ Favourite":"☆ Favourite"))},
()=>{prog=el("progress");prog.max=100;G.now.append(prog);line("now",()=>{const b=real("#l55bar .mut");const m=b&&/(\d+)\s*\/\s*(\d+)/.exec(b.textContent);prog.value=m?Math.min(100,100*m[1]/m[2]):0;return b?b.textContent:""})},
()=>{btn("now","Practise my weak spots","weak",()=>go("weak"))},
()=>{group("choose","Choose a drill",true,"b")},
()=>{srch=el("input");srch.type="search";srch.placeholder="Search drills, e.g. chord or ear";srch.setAttribute("aria-label","Search drills");srch.oninput=ev=>{ev.stopPropagation();filter()};G.choose.append(srch)},
()=>{favs=el("div","mrg-cat");G.choose.append(el("h3","","Favourites"),favs)},
()=>{recs=el("div","mrg-cat");G.choose.append(el("h3","","Recent"),recs)},
()=>{sect("choose",'Keys and scales',[["keysig", "Key signatures", "How many sharps or flats a key has."], ["relative", "Relative keys", "Match a major key with its minor."], ["degree", "Scale degrees", "Name the note at a given step of a scale."], ["modes", "Modes", "Dorian, Mixolydian and the rest."], ["fifths", "5ths & 4ths", "Move around the circle of fifths."], ["notinscale", "Odd one out", "Spot the note that is not in the scale."], ["diachord", "Chords in a key", "Which chords belong to a key."], ["roman", "Roman numerals", "I, IV, V and friends."]])},
()=>{sect("choose",'Intervals',[["interval", "Interval spelling", "Find the note an interval above another."], ["ivname", "Interval names", "Name the distance between two notes."], ["ivsemi", "Interval semitones", "Count the semitones in an interval."]])},
()=>{sect("choose",'Chords',[["chord", "Chord spelling", "Spell a chord note by note."], ["tones", "Chord tones", "Find the notes inside a chord."], ["chordid", "Name the chord", "Hear the notes, name the chord."]])},
()=>{sect("choose",'On the neck',[["fretnote", "Note at a fret", "Which note sits at a given fret."], ["findfret", "Find the fret", "Where a note lives on a string."]])},
()=>{sect("choose",'Ear training',[["ear", "Ear: note", "Hear a note and name it."], ["earIv", "Ear: interval", "Hear two notes and name the gap."], ["earChord", "Ear: chord", "Hear a chord and name its type."]])},
()=>{sect("choose",'Reading and timing',[["tabid", "Read a tab", "Read a short piece of tab."], ["tempoMs", "Tempo in ms", "Turn a tempo into milliseconds."], ["enharm", "Enharmonics", "Same note, two names."]])},
()=>{sect("choose",'Mixed and review',[["mix", "Mixed drill", "A random drill from every topic."], ["weak", "Weak spots", "The questions you miss most."], ["cards", "Flashcards", "Spaced review of cards in five boxes."], ["path", "Learning path", "48 milestones from beginner to advanced."], ["score", "Scoreboard", "Your totals for every drill."]])},
()=>{none=el("p","mrg-hint","No drill matches. Try a shorter word, like “chord”.");none.hidden=true;G.choose.append(none)},
()=>{btn("choose","Clear search","clr",()=>{srch.value="";filter()})},
()=>{line("choose",()=>shown+" of "+ALL.length+" drills shown")},
()=>{group("sess","This session",true,"b")},
()=>{const sl=el("select");sl.setAttribute("aria-label","Session length");[[0,"Open-ended"],[5,"5 questions"],[10,"10 questions"],[20,"20 questions"]].forEach(([v,t])=>sl.append(new Option(t,v)));sl.value=o.n;sl.onchange=ev=>{ev.stopPropagation();o.n=+sl.value;save();later()};G.sess.append(sl)},
()=>{line("sess",()=>{const r=o.log.filter(x=>x.s===sid),ok=r.filter(x=>x.ok).length;return ok+" right · "+(r.length-ok)+" wrong"+(r.length?" · "+Math.round(100*ok/r.length)+"%":"")})},
()=>{line("sess",()=>{const h=real("#drPane .l55head");return h?h.textContent:""})},
()=>{btn("sess","New session","new",()=>{sid=Date.now();o.sid=sid;save();say("New session started")})},
()=>{line("sess",()=>{const r=o.log.filter(x=>x.s===sid);if(o.n&&r.length>=o.n){const ok=r.filter(x=>x.ok).length;return "Session complete: "+ok+" of "+r.length+" right. Start a new session to go again."}return o.n?(o.n-r.length)+" questions to go":""})},
()=>{tbl=el("p","mrg-hint");G.sess.append(tbl);repeat.push(()=>{const m={};o.log.filter(x=>x.s===sid).forEach(x=>{(m[x.d]=m[x.d]||[0,0])[x.ok?0:1]++});txt(tbl,Object.entries(m).map(([d,v])=>(info_(d)||[0,d])[1]+" "+v[0]+"/"+(v[0]+v[1])).join(" · ")||"No answers yet")})},
()=>{line("sess",()=>{const m={};o.log.filter(x=>x.s===sid&&!x.ok).forEach(x=>m[x.d]=(m[x.d]||0)+1);const e=Object.entries(m).sort((a,b)=>b[1]-a[1])[0];return e?"Most misses: "+(info_(e[0])||[0,e[0]])[1]+" ("+e[1]+")":""})},
()=>{line("sess",()=>{const d=new Date().toDateString();return "Answered today in this browser: "+o.log.filter(x=>new Date(x.t).toDateString()===d).length})},
()=>{group("rev","Review answers",false,"b")},
()=>{const ow=el("label","mrg-wide");wr=el("input");wr.type="checkbox";wr.onchange=ev=>{ev.stopPropagation();later()};ow.append(wr,document.createTextNode("Show only wrong answers"));G.rev.append(ow)},
()=>{ul=el("ul","mrg-dlog");G.rev.append(ul);repeat.push(()=>{const r=o.log.filter(x=>!wr.checked||!x.ok).slice(-30).reverse();const k=r.map(x=>x.t).join();if(ul.dataset.k===k)return;ul.dataset.k=k;ul.replaceChildren(...(r.length?r:[{q:"Nothing here yet",ok:null}]).map(x=>{const li=el("li",x.ok===false?"mrg-bad":"",(x.ok===null?"":x.ok?"✓ ":"✗ ")+(x.d?(info_(x.d)||[0,x.d])[1]+": ":"")+x.q);return li}))})},
()=>{btn("rev","Retry the last miss","retry",()=>{const m=[...o.log].reverse().find(x=>!x.ok);m?go(m.d):say("No misses yet")})},
()=>{btn("rev","Copy review","copy",()=>copy(reviewText()))},
()=>{btn("rev","Save as text","txt",()=>download(reviewText(),"drill-review.txt","text/plain"))},
()=>{btn("rev","Save as CSV","csv",()=>download("time,drill,question,correct\n"+o.log.map(x=>[new Date(x.t).toISOString(),x.d,x.q.replace(/"/g,"''"),x.ok?"yes":"no"].map(s=>'"'+s+'"').join(",")).join("\n"),"drill-review.csv","text/csv"))},
()=>{btn("rev","Clear review","clear",()=>{if(!o.log.length)return;if(!confirm("Clear the answer history kept by this panel? Your drill scores are not affected."))return;o.undo=o.log;o.log=[];save();say("History cleared. Undo is available.")});btn("rev","↶ Undo clear","unclear",()=>{if(o.undo){o.log=o.undo;o.undo=null;save();say("History restored")}})},
()=>{repeat.push(()=>{if(o.log.length>300){o.log=o.log.slice(-300);save()}})},
()=>{repeat.push(logAnswer)},
()=>{group("help","Settings and help",false,"b")},
()=>{btn("help","⚙ Drills lab","lab",()=>{const b=real("[data-l55t=lab]");if(b)b.click();else say("The lab is not available")})},
()=>{const aw=el("label","mrg-wide");auto=el("input");auto.type="checkbox";auto.checked=!!o.auto;auto.onchange=ev=>{ev.stopPropagation();o.auto=auto.checked;save()};aw.append(auto,document.createTextNode("Go to the next question after a right answer"));G.help.append(aw)},
()=>{kd(ev=>{if(ev.ctrlKey||ev.metaKey||ev.altKey||ev.target.matches("input,select,textarea"))return;const k=ev.key.toLowerCase(),map={s:"[data-x=l55skip]",h:"[data-x=l55hint]",n:"[data-x=drNext]"};if(map[k]){const b=real(map[k]);if(b&&!b.disabled){ev.preventDefault();ev.stopImmediatePropagation();b.click();later()}}},true)},
()=>{kd(ev=>{if(ev.target.matches("input,select,textarea"))return;if(ev.key==="["){step(-1)}if(ev.key==="]"){step(1)}})},
()=>{kd(ev=>{if(ev.key==="/"&&!ev.target.matches("input,select,textarea")){ev.preventDefault();srch.focus()}})},
()=>{const ks=el("ul");[["1–4","Choose an answer"],["S","Skip"],["H","50 : 50 hint"],["N","Next question"],["[ and ]","Previous and next drill"],["/","Search drills"]].forEach(([k,t])=>ks.append(el("li","",k+": "+t)));G.help.append(el("h3","","Keyboard shortcuts"),ks)},
()=>{G.help.append(el("p","","Each drill asks one question with four answers. A right answer adds to your streak. A wrong one shows the right answer, so you learn it."))},
()=>{G.help.append(el("p","","Ear drills play sound. Tap anywhere first, turn your volume up, and use the Replay button if you missed it."))},
()=>{G.help.append(el("p","","Flashcards move between five boxes. Cards you know move up and come back later. Cards you miss return sooner."))},
()=>{G.help.append(el("p","","The learning path has 48 milestones. Press Go to open the right tool, then tick the milestone when you can do it."))},
()=>{b_=btn("help","Show the classic controls","classic",()=>{o.classic=!o.classic;save()});repeat.push(()=>{card.classList.toggle("mrg-classic",!!o.classic);txt(b_,o.classic?"Hide the classic controls":"Show the classic controls")})},
()=>{btn("help","Reset panel settings","reset",()=>{o.fav=[];o.recent=[];o.n=10;o.auto=false;sl.value=10;auto.checked=false;save();say("Panel settings reset")})},
()=>{const bd=el("span","mrg-badge");card.querySelector(":scope>summary").append(bd);repeat.push(()=>txt(bd,(info_(cur())?" · "+info_(cur())[1]:"")))},
()=>{Object.entries(G).forEach(([k,g])=>{const d=g.parentElement;if(d.tagName!=="DETAILS")return;if(k in o.open)d.open=o.open[k];d.addEventListener("toggle",()=>{o.open[k]=d.open;save()})})},
()=>{repeat.push(()=>{const p=pane();if(!o.auto||!p||p.dataset.auto)return;const nx=real("[data-x=drNext]");if(nx&&p.querySelector(".c")&&!p.querySelector(".w")){p.dataset.auto=1;setTimeout(()=>{const n=real("[data-x=drNext]");if(n&&!n.disabled)n.click();later()},1400)}})},
()=>{repeat.push(()=>{const p=pane();if(!p||!card.contains(document.activeElement))return;const nx=real("[data-x=drNext]");if(nx&&document.activeElement!==nx&&document.activeElement.matches("[data-x=drAns]"))nx.focus();else if(!nx&&document.activeElement===document.body){const a=real("[data-x=drAns]");a&&a.focus()}})},
()=>{repeat.push(()=>{const m=real("#drPane .msg");if(m&&m.textContent!==lastMsg){lastMsg=m.textContent;say(lastMsg)}if(!m)lastMsg=""})},
()=>{btn("now","Next favourite","nfav",()=>{if(!o.fav.length)return say("Star a drill first");const i=o.fav.indexOf(cur());go(o.fav[(i+1)%o.fav.length])})},
()=>{btn("choose","Copy my favourites","cpfav",()=>copy(o.fav.map(v=>(info_(v)||[0,v])[1]).join("\n")||"No favourites yet"))},
()=>{repeat.push(()=>{const t=real("[data-x=drTab][aria-selected=true]");if(t&&!t.title)t.title=(info_(t.dataset.v)||[0,0,""])[2]})}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('drills step',i+1,e)}});
  pA.prepend(msg);const body=card.querySelector('#drillsBody');body.before(pA);body.after(pB);
  card.addEventListener('click',()=>later(),true);card.addEventListener('toggle',()=>setTimeout(run,300));run();setInterval(()=>{if(card.open)run()},700);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
