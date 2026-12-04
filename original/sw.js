/* Network-first service worker for the Original site. The live copy is used whenever the network answers;
   every answer is also saved, and saved copies are served when the device is offline. */
importScripts('offline-assets.js');
const VERSION_BASE = self.ST_OFFLINE.version + '-network-first-2';
const SCOPE_SUFFIX = '-' + encodeURIComponent(new URL(self.registration.scope).pathname);
const VERSION = VERSION_BASE + SCOPE_SUFFIX;

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('st-') && key.endsWith(SCOPE_SUFFIX) && key !== VERSION)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

function bypass(url) {
  return url.origin !== self.location.origin || url.pathname.startsWith('/api/') ||
    url.pathname.includes('/_embedded_host') || url.pathname.includes('/_websim') ||
    url.searchParams.has('__td_offline_refresh');
}

// Saved copies: this worker's own cache first, then any cache on this origin for the same address
// (the site worker in the folder above saves every Original file up front).
async function savedCopy(request) {
  const own = await caches.open(VERSION);
  return (await own.match(request, { ignoreSearch: true })) ||
    (await caches.match(request, { ignoreSearch: true })) || null;
}

async function keepCopy(request, response) {
  if (!response || !response.ok || response.redirected || response.type === 'opaque') return;
  try { const cache = await caches.open(VERSION); await cache.put(request, response.clone()); } catch (error) { /* storage full: stay online-only */ }
}

function offlineResponse(request) {
  const page = request.mode === 'navigate';
  const body = page
    ? '<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline – ManicRulesGuitar</title>' +
      '<body style="font:16px system-ui,sans-serif;margin:0;background:#edf1f6;color:#14213d"><div style="max-width:520px;margin:12vh auto;padding:24px;background:#fff;border:1px solid #c4cfdf">' +
      '<h1 style="font-size:22px;margin:0 0 8px">This page is not saved for offline use yet</h1><p>Reconnect once and open it, and it will work offline from then on.</p>' +
      '<p><a href="./index.html">Open the start page</a> · <a href="javascript:location.reload()">Try again</a></p></div></body></html>'
    : 'This file is not saved for offline use yet. Reconnect to load it.';
  return new Response(body, { status: 503, headers: { 'Content-Type': (page ? 'text/html' : 'text/plain') + '; charset=utf-8' } });
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (bypass(url)) return;
  // Network first, so the live revision always wins while online; a saved copy is used only when the network fails.
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      event.waitUntil(keepCopy(request, response));
      return response;
    } catch (error) {
      return (await savedCopy(request)) || offlineResponse(request);
    }
  })());
});
