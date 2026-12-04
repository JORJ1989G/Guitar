/* Section 18: Theory toolkit. Each step is one numbered improvement; opens the app's own tools. */
(()=>{
 function start(){
  const card=document.getElementById('toolkit'),body=document.getElementById('toolkitBody');if(!card||!body){return setTimeout(start,300)}
  const el=(t,cls,text)=>{const n=document.createElement(t);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  let o={cat:'all',fav:[],recent:[],last:'',fold:false,notes:[],big:false,classic:false};try{Object.assign(o,JSON.parse(localStorage.getItem('mrg.toolkit')||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem('mrg.toolkit',JSON.stringify(o))}catch(e){}};
  const CATS=[["int", "Notes and intervals"], ["chord", "Chords"], ["key", "Keys and scales"], ["neck", "On the neck"], ["prog", "Progressions"], ["ref", "Sound and reference"]];
  const nav=el('div','mrg-tk mrg-nav'),foot=el('div','mrg-tk mrg-foot'),top=el('div','mrg-top'),tabs=el('div','mrg-tabs'),list=el('div','mrg-list'),bar=el('div','mrg-bar'),keys=el('div','mrg-keys'),acts=el('div','mrg-acts'),notes=el('details','mrg-notes'),msg=el('p','mrg-msg'),here=el('p','mrg-here'),count=el('span'),empty=el('p','mrg-gone'),search=el('input');
  search.type='search';search.placeholder='Search tools, e.g. capo, chord, tempo';search.setAttribute('aria-label','Search theory tools');msg.setAttribute('role','status');
  nav.append(top,tabs,list,bar);foot.append(keys,acts,msg);
  const tools=[],repeat=[];let box=null,drawNotes=()=>{},m,t;
  const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v},set=(n,a,v)=>{if(n.getAttribute(a)!==v)n.setAttribute(a,v)};
  const q=k=>card.querySelector('.mrg-tk [data-m="'+k+'"]'),say=s=>{msg.textContent=s;clearTimeout(m);m=setTimeout(()=>msg.textContent='',6000)};
  const pill=id=>body.querySelector('[data-x=tkTab][data-v="'+id+'"]');
  const cur=()=>{const b=body.querySelector('[data-x=tkTab].on');return b?b.dataset.v:'interval'};
  const info=id=>tools.find(x=>x.id===id),name=()=>(info(cur())||{name:'Theory toolkit'}).name;
  function add(id,cat,nm,desc){tools.push({id,cat,name:nm,desc})}
  function open(id,quiet){const p=pill(id);if(!p)return;p.click();o.last=id;if(!quiet)o.recent=[id,...o.recent.filter(x=>x!==id)].slice(0,8);box=null;setTimeout(draw,80)}
  function step(d){const i=tools.findIndex(x=>x.id===cur());open(tools[(i+d+tools.length)%tools.length].id)}
  function shown(){const s=search.value.trim().toLowerCase();if(s)return tools.filter(x=>(x.name+' '+x.desc).toLowerCase().includes(s));
   if(o.cat==='fav')return tools.filter(x=>o.fav.includes(x.id));if(o.cat==='recent')return o.recent.map(info).filter(Boolean);return tools.filter(x=>o.cat==='all'||x.cat===o.cat)}
  function draw(){const l=shown(),c=cur();list.replaceChildren(...l.map(x=>{const b=el('button','mrg-tool');b.type='button';b.dataset.tool=x.id;b.append(el('b','',(o.fav.includes(x.id)?'★ ':'')+x.name),el('small','',x.desc));if(x.id===c)b.setAttribute('aria-current','true');b.onclick=ev=>{ev.stopPropagation();open(x.id)};return b}));
   txt(count,l.length+(l.length===1?' tool':' tools'));empty.classList.toggle('mrg-gone',l.length>0);txt(empty,search.value?'No tool matches. Try a shorter word.':o.cat==='fav'?'No favourites yet. Open a tool and press ☆ Favourite.':'Nothing used yet. Open any tool.');
   tabs.querySelectorAll('button').forEach(b=>set(b,'aria-pressed',String(!search.value&&b.dataset.cat===o.cat)));
   const i=info(c);txt(here,i?'Open now: '+i.name+' – '+i.desc:'');
   if(q('fav'))txt(q('fav'),o.fav.includes(c)?'★ Unfavourite':'☆ Favourite');
   list.classList.toggle('mrg-gone',!!o.fold);tabs.classList.toggle('mrg-gone',!!o.fold);if(q('fold'))txt(q('fold'),o.fold?'Show tool list':'Hide tool list');save()}
  const target=()=>box&&body.contains(box)?box:body.querySelector('#tkPane input[type=text],#tkPane textarea');
  function put(x,v){x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}));later()}
  function type(s){const x=target();if(!x)return say('This tool has nothing to type in');const many=x.tagName==='TEXTAREA'||/\s|,/.test(x.value.trim());put(x,many&&x.value.trim()?x.value.replace(/\s*$/,'')+' '+s:s);box=x}
  function nudge(d){const x=box&&box.type==='number'&&body.contains(box)?box:body.querySelector('#tkPane input[type=number]');if(!x)return;let v=(+x.value||0)+d;if(x.min!=='')v=Math.max(+x.min,v);if(x.max!=='')v=Math.min(+x.max,v);put(x,v)}
  const out=()=>document.getElementById('tk_out'),answer=()=>out()?out().innerText.trim():'';
  const need=()=>!!answer()||(say('There is no answer yet'),false);
  const inputs=()=>[...body.querySelectorAll('#tkPane [data-xi=tkin]')].map(x=>(x.getAttribute('aria-label')||x.dataset.k)+': '+(x.tagName==='SELECT'?(x.selectedOptions[0]||{}).text:x.value)).join('\n');
  const report=()=>name()+'\n'+inputs()+'\n\n'+answer();
  const copy=s=>{const bad=()=>say('Copying was blocked by the browser');navigator.clipboard?navigator.clipboard.writeText(s).then(()=>say('Copied'),bad):bad()};
  function download(text,ext,type){const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name().replace(/[^\w]+/g,'-')+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);say('Saved '+a.download)}
  function btn(w,label,k,fn){const b=el('button','',label);b.type='button';b.dataset.m=k;b.onclick=ev=>{ev.stopPropagation();fn();later()};w.append(b);return b}
  function run(){repeat.forEach((fn,i)=>{try{fn()}catch(e){console.warn('toolkit',i,e)}})}
  function later(){clearTimeout(t);t=setTimeout(()=>{run();draw()},80)}
  const steps=[
()=>{add("interval","int","Interval calculator","Name the gap between two notes")},
()=>{add("n53_ivinv","int","Interval inversion","What an interval becomes upside down")},
()=>{add("n53_enh","int","Enharmonic spellings","Other names for the same pitch")},
()=>{add("ratios","int","Interval ratios","The pure frequency ratios behind intervals")},
()=>{add("n53_ivvec","int","Interval vector","Count the intervals inside a set of notes")},
()=>{add("chordid","chord","Chord identifier","Name a chord from a tab or notes")},
()=>{add("n53_inv","chord","Chord inversions","The same chord with a different bottom note")},
()=>{add("n53_ext","chord","Chord extensions","7ths, 9ths and beyond")},
()=>{add("n53_common","chord","Common tones","Notes two chords share")},
()=>{add("n53_cscales","chord","Scales for a chord","What to play over a chord")},
()=>{add("sheet","chord","Chord sheet","Lay chords out as a sheet")},
()=>{add("n53_tritone","chord","Tritone substitution","The jazz swap for a dominant chord")},
()=>{add("n53_secdom","chord","Secondary dominants","Chords that lead to other chords")},
()=>{add("scalefind","key","Scale finder","Which scales contain your notes")},
()=>{add("keyfind","key","Key finder","Which key a set of chords belongs to")},
()=>{add("keysigs","key","Key signatures","Sharps and flats in every key")},
()=>{add("degrees","key","Scale degrees","Number the notes of a scale")},
()=>{add("n53_modes","key","Modes of a scale","The modes built from one scale")},
()=>{add("n53_keys","key","Related keys","Relative, parallel and neighbouring keys")},
()=>{add("n53_diat","key","Diatonic chords","The chords that belong to a key")},
()=>{add("n53_pent","key","Pentatonic and blues","The five-note and blues versions")},
()=>{add("n53_cmp","key","Compare two scales","See what differs between them")},
()=>{add("n53_fifths","key","Circle of fifths path","Steps between two keys")},
()=>{add("openstr","neck","Open strings","The notes of your tuning")},
()=>{add("capo","neck","Capo finder","Easier shapes with a capo")},
()=>{add("fretcalc","neck","Fret positions","Where frets sit for a scale length")},
()=>{add("n53_locate","neck","Where is a note","Every place a note appears")},
()=>{add("n53_atfret","neck","Note at a fret","Which note you are playing")},
()=>{add("transpose","prog","Transposer","Move chords to another key")},
()=>{add("roman","prog","Roman numerals","Turn numerals into chords and back")},
()=>{add("gen","prog","Progression generator","New progressions to try")},
()=>{add("n53_pivot","prog","Pivot chords","Chords that help change key")},
()=>{add("n53_nash","prog","Nashville numbers","Chart chords by number")},
()=>{add("n53_negh","prog","Negative harmony","Mirror chords around the key")},
()=>{add("freq","ref","Note frequencies","Pitch of every note in hertz")},
()=>{add("n53_cents","ref","Cents and frequency","How far apart two pitches are")},
()=>{add("n53_delay","ref","Tempo and delay times","Milliseconds for each note value")},
()=>{add("convert","ref","Converters","Handy unit conversions")},
()=>{add("gloss","ref","Glossary","Music words explained")},
()=>{top.append(search);search.oninput=ev=>{ev.stopPropagation();draw()}},
()=>{search.onkeydown=ev=>{if(ev.key==="Enter"){const b=list.querySelector(".mrg-tool");if(b)b.click()}else if(ev.key==="Escape"){search.value="";draw()}}},
()=>{[["all","All"],...CATS].forEach(([k,n])=>{const b=el("button","",n);b.type="button";b.dataset.cat=k;b.onclick=ev=>{ev.stopPropagation();o.cat=k;search.value="";draw()};tabs.append(b)})},
()=>{const b=el("button","","★ Favourites");b.type="button";b.dataset.cat="fav";b.onclick=ev=>{ev.stopPropagation();o.cat="fav";search.value="";draw()};tabs.append(b)},
()=>{const r=el("button","","Recent");r.type="button";r.dataset.cat="recent";r.onclick=ev=>{ev.stopPropagation();o.cat="recent";search.value="";draw()};tabs.append(r)},
()=>{top.append(count)},
()=>{nav.append(empty)},
()=>{nav.before(here)},
()=>{btn(bar,"◀ Previous tool","prev",()=>step(-1));btn(bar,"Next tool ▶","next",()=>step(1))},
()=>{btn(bar,"☆ Favourite","fav",()=>{const i=o.fav.indexOf(cur());i<0?o.fav.push(cur()):o.fav.splice(i,1);draw()})},
()=>{btn(bar,"🎲 Surprise me","rand",()=>{const l=tools.filter(t=>t.id!==cur());open(l[Math.floor(Math.random()*l.length)].id)})},
()=>{btn(bar,"Hide tool list","fold",()=>{o.fold=!o.fold;draw()})},
()=>{if(o.last&&tools.some(t=>t.id===o.last))setTimeout(()=>open(o.last,true),600)},
()=>{"C C# D Eb E F F# G Ab A Bb B".split(" ").forEach(n=>btn(keys,n.replace("#","♯").replace(/(.)b/,"$1♭"),"n"+n,()=>type(n.replace("#","♯").replace(/(.)b/,"$1♭"))))},
()=>{body.addEventListener("focusin",ev=>{if(ev.target.matches("input[type=text],textarea"))box=ev.target})},
()=>{btn(keys,"Clear box","clear",()=>{const x=target();if(x){put(x,"");x.focus()}})},
()=>{btn(keys,"Reset example","reset",()=>{body.querySelectorAll("#tkPane [data-xi=tkin]").forEach(x=>{if(x.tagName==="SELECT"){const d=[...x.options].find(p=>p.defaultSelected)||x.options[0];put(x,d.value)}else put(x,x.defaultValue)});say("Example values restored")})},
()=>{btn(keys,"− 1","minus",()=>nudge(-1));btn(keys,"+ 1","plus",()=>nudge(1))},
()=>{repeat.push(()=>{const t=!!body.querySelector("#tkPane input[type=text],#tkPane textarea");keys.querySelectorAll("[data-m^=n],[data-m=clear]").forEach(x=>x.classList.toggle("mrg-gone",!t&&x.dataset.m!=="next"));q("minus")&&["minus","plus"].forEach(k=>q(k).classList.toggle("mrg-gone",!body.querySelector("#tkPane input[type=number]")))})},
()=>{repeat.push(()=>body.querySelectorAll("#tkPane [data-xi=tkin]").forEach(x=>{if(!x.hasAttribute("aria-label")){const l=x.closest("label");x.setAttribute("aria-label",l?[...l.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join("").trim()||x.dataset.k:x.dataset.k)}}))},
()=>{card.addEventListener("keydown",ev=>{if(ev.altKey&&(ev.key==="ArrowLeft"||ev.key==="ArrowRight")){ev.preventDefault();step(ev.key==="ArrowLeft"?-1:1)}})},
()=>{btn(acts,"⎘ Copy answer","copy",()=>{if(need())copy(answer())})},
()=>{btn(acts,"Copy with inputs","copyin",()=>{if(need())copy(report())})},
()=>{btn(acts,"Download .txt","txt",()=>{if(need())download(report(),"txt","text/plain")})},
()=>{btn(acts,"Download table .csv","csv",()=>{const t=out()&&out().querySelector("table");if(!t)return say("This answer has no table");download([...t.rows].map(r=>[...r.cells].map(c=>'"'+c.innerText.trim().replace(/"/g,'""')+'"').join()).join("\n"),"csv","text/csv")})},
()=>{repeat.push(()=>q("csv")&&q("csv").classList.toggle("mrg-gone",!(out()&&out().querySelector("table"))))},
()=>{btn(acts,"Print answer","print",()=>{if(!need())return;const w=window.open("","_blank");if(!w)return say("Allow pop-ups to print");const d=w.document;d.title=name();const h=d.createElement("h2"),p=d.createElement("pre");h.textContent=name();p.textContent=report();d.body.append(h,p);w.focus();w.print()})},
()=>{btn(acts,"Share","share",()=>{if(!need())return;if(navigator.share)navigator.share({title:name(),text:report()}).catch(()=>{});else copy(report())})},
()=>{btn(acts,"📌 Keep this answer","keep",()=>{if(!need())return;o.notes.unshift({t:name(),a:answer()});o.notes=o.notes.slice(0,20);drawNotes();say("Kept")})},
()=>{acts.after(notes);drawNotes=()=>{notes.replaceChildren();notes.classList.toggle("mrg-gone",!o.notes.length);if(!o.notes.length){save();return}notes.append(el("summary","","Kept answers ("+o.notes.length+")"));o.notes.forEach((n,i)=>{const d=el("div","mrg-note");d.append(el("b","",n.t),el("pre","",n.a));const x=el("button","","Remove");x.type="button";x.onclick=ev=>{ev.stopPropagation();o.notes.splice(i,1);drawNotes();save()};d.append(x);notes.append(d)});save()};drawNotes()},
()=>{btn(acts,"Copy kept answers","copyall",()=>{if(!o.notes.length)return say("Nothing kept yet");copy(o.notes.map(n=>n.t+"\n"+n.a).join("\n\n"))})},
()=>{btn(acts,"Clear kept","clearall",()=>{if(o.notes.length&&confirm("Remove all kept answers?")){o.notes=[];drawNotes();save()}})},
()=>{btn(acts,"Larger answer text","big",()=>{o.big=!o.big;later()});repeat.push(()=>{card.classList.toggle("mrg-big",!!o.big);set(q("big"),"aria-pressed",String(!!o.big))})},
()=>{btn(acts,"Show the classic buttons","classic",()=>{o.classic=!o.classic;later()});repeat.push(()=>{card.classList.toggle("mrg-classic",!!o.classic);txt(q("classic"),o.classic?"Hide the classic buttons":"Show the classic buttons")})},
()=>{repeat.push(save)},
()=>{btn(keys,"⌫ Last note","del",()=>{const x=target();if(x)put(x,x.value.trim().split(/\s+/).slice(0,-1).join(" "))})},
()=>{btn(keys,"| Bar line","barline",()=>{const x=target();if(x&&x.tagName==="TEXTAREA")put(x,x.value.replace(/\s*$/,"")+" | ");else say("Bar lines are for chord chart boxes")});repeat.push(()=>q("barline").classList.toggle("mrg-gone",!body.querySelector("#tkPane textarea")))},
()=>{btn(bar,"↓ Answer","jump",()=>{const x=out();if(x)x.scrollIntoView({behavior:"smooth",block:"center"})})},
()=>{btn(acts,"↑ Tools","up",()=>{o.fold=false;nav.scrollIntoView({behavior:"smooth"});search.focus()})},
()=>{btn(bar,"Clear recent","norecent",()=>{o.recent=[];say("Recent list cleared")});repeat.push(()=>q("norecent").classList.toggle("mrg-gone",o.cat!=="recent"))},
()=>{btn(acts,"Download kept","keptfile",()=>{if(!o.notes.length)return say("Nothing kept yet");download(o.notes.map(n=>n.t+"\n"+n.a).join("\n\n"),"txt","text/plain")})},
()=>{const badge=el("span","mrg-badge");card.querySelector(":scope>summary").append(badge);repeat.push(()=>txt(badge," · "+name()))}
  ];
  steps.forEach((fn,i)=>{try{fn()}catch(e){console.warn('toolkit step',i+1,e)}});
  card.querySelector(':scope>summary').after(nav);nav.prepend(here);card.append(foot);
  card.addEventListener('click',ev=>{if(ev.target.closest('[data-x=tkTab]'))later()});
  card.addEventListener('toggle',()=>setTimeout(later,300));run();draw();setInterval(()=>{if(card.open)run()},800);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
