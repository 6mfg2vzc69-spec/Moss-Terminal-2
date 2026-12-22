// =====================================================================
// SW.JS  -  service worker: lets the app open with no signal
// =====================================================================
// You normally never edit this file.
// STRATEGY: "network first". When online, every file is fetched fresh from
//   GitHub Pages (so your edits show up after a reload) and a copy is saved.
//   When offline, the saved copy is used. No version number to bump.
// IF AN UPDATE DOES NOT APPEAR: wait a minute for GitHub Pages to rebuild,
//   then fully close the app and reopen it (sometimes twice).
// IF YOU ADD A NEW FILE to the repo that the app needs, add it to FILES below
//   so it is saved for offline use on the first load.
const C = 'gt-cache';
const FILES = ['./', './index.html', './program.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

// Install: save the core files, and activate straight away.
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Every page request: try the network (skipping the browser's own cache), keep
// a copy, and fall back to the saved copy if the network fails.
// Google Fonts requests are cached the same way after the first online load.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
