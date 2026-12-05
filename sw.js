/* ManicRulesGuitar site service worker: saves the core files up front; everything else (including the original/ pages) is saved the first time it is opened, so it works offline after you have visited it once. */
const CACHE='mrg-guitar-v18-core';
// Large song and MIDI libraries: not saved up front. Saved when first opened, refreshed in the background, kept across updates.
const LIB_CACHE='manicrulesguitar-libraries';
const LIBS=["/beta/classical-midi.js", "/beta/jbpat.js", "/beta/pg18.js", "/beta/chopin8.js", "/beta/bhcc.js"];
const FILES=["./", ".github/workflows/pages.yml", "404.html", "LICENSE", "Roboto-OFL.txt", "THIRD-PARTY-NOTICES.txt", "about.html", "admin.html", "andalusian-standalone.html", "andalusian.html", "beta/index.html", "buckethead.html", "cadence-map/index.html", "carcassi.html", "chord-explorer-standalone.html", "chord-progressions-standalone.html", "chords.html", "courses-standalone.html", "courses.html", "coursesexams.html", "coursesideas.html", "coursesquizzes.html", "coursestests.html", "data.html", "daw.html", "downloads.html", "dummy.html", "ebooks-standalone.html", "ebooks.html", "engines/abcjs.js", "engines/pizzicato.js", "engines/riff.js", "engines/sfxr.js", "engines/tone.js", "engines/tuna.js", "engines/wad.js", "exams-standalone.html", "favicon.ico", "favorites.html", "feature-reference.html", "features.html", "fretboard-standalone.html", "fretboard.html", "home.html", "icon-192.png", "icon-512.png", "index.html", "interval-explorer-standalone.html", "intervals.html", "jamband-standalone.html", "jamband.html", "lessons-standalone.html", "lessons.html", "licenses/Apache-2.0.txt", "licenses/MIT.txt", "manifest.webmanifest", "maskable-192.png", "maskable-512.png", "pattern-studio-standalone.html", "practice.html", "primer.html", "privacy.html", "progress.html", "quizzes-standalone.html", "release-notes.html", "roboto-var.woff", "robots.txt", "scale-explorer-standalone.html", "scales.html", "settings.html", "site-map.html", "sitemap.xml", "testing.html", "tests-standalone.html", "theory-cards/index.html", "theta/gen/gen_scales.py", "theta/gen/lib.json", "theta/index.html", "theta/vendor/three/addons/controls/OrbitControls.js", "theta/vendor/three/addons/environments/RoomEnvironment.js", "theta/vendor/three/build/three.module.min.js"];
// Install: save every file. A file that fails is tried once more; what still fails is listed in __offline-report__
// and the "ready" marker is only written when nothing is missing.
async function saveAll(c){let failed=[];
 const add=f=>c.add(new Request(f,{cache:'reload'})).then(()=>true,()=>{failed.push(f);return false});
 for(let i=0;i<FILES.length;i+=20)await Promise.all(FILES.slice(i,i+20).map(add));
 if(failed.length){const again=failed;failed=[];for(const f of again)await add(f)}
 await c.put('__offline-report__',new Response(JSON.stringify({total:FILES.length,failed,when:Date.now()}),{headers:{'Content-Type':'application/json'}}));
 if(!failed.length)await c.put('__offline-ready__',new Response('ok'));
 return failed}
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await saveAll(c);await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const k=await caches.keys();await Promise.all(k.filter(x=>x.startsWith('mrg-guitar-')&&x!==CACHE).map(x=>caches.delete(x)));await self.clients.claim()})())});
// A page can ask for the missing files to be fetched again ("Save again" on the start page).
self.addEventListener('message',e=>{if(e.data==='mrg-resave')e.waitUntil((async()=>{const c=await caches.open(CACHE);const failed=await saveAll(c);(await self.clients.matchAll()).forEach(cl=>cl.postMessage({mrgResave:true,failed:failed.length}))})())});
const OFFLINE=()=>new Response('Offline and not saved yet.',{status:503,headers:{'Content-Type':'text/plain'}});
// Refresh a saved page in the background so fixes arrive without waiting for the next version.
async function refresh(url){try{const res=await fetch(url,{cache:'no-cache'});if(res.ok&&!res.redirected){const c=await caches.open(CACHE);await c.put(url,res.clone())}}catch(err){}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(LIBS.some(p=>u.pathname.endsWith(p))){e.respondWith((async()=>{const c=await caches.open(LIB_CACHE),hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(r,{cache:'no-cache'}).then(async res=>{if(res.ok)await c.put(r,res.clone());return res});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net.catch(OFFLINE)})());return}
 e.respondWith((async()=>{const own=await caches.open(CACHE);const hit=(await own.match(r,{ignoreSearch:true}))||(await caches.match(r,{ignoreSearch:true}));
  if(hit){if(r.mode==='navigate'&&!u.search)e.waitUntil(refresh(u.href));return hit}
  try{const res=await fetch(r);if(res.ok&&!u.pathname.includes('/downloads/'))own.put(r,res.clone());return res}
  catch(err){if(r.mode==='navigate'){const f=await own.match('index.html');if(f)return f}return OFFLINE()}})())});
