/* pmx-laser · service worker (même principe que le hub)
   Réseau d'abord, SANS cache HTTP (sinon GitHub Pages ressert l'ancienne page jusqu'à 10 min),
   cache en secours pour ouvrir l'appli hors ligne. Changer VERSION à chaque mise en ligne. */
var VERSION = 'l1';
var CACHE = 'pmx-laser-' + VERSION;
var BASE = ['./', 'index.html', 'manifest.json', 'img/icone-192.png', 'img/icone-512.png', 'img/apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BASE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (cles) {
    return Promise.all(cles.filter(function (k) { return k.indexOf('pmx-laser-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  var url = new URL(req.url);
  // Même domaine que les autres applis (github.io) : on ne touche qu'aux fichiers de la laser.
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.indexOf(new URL(self.registration.scope).pathname) !== 0) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(function (rep) {
      if (rep.ok) { var copie = rep.clone(); caches.open(CACHE).then(function (c) { c.put(req, copie); }); }
      return rep;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (r) {
        return r || (req.mode === 'navigate' ? caches.match('index.html') : undefined);
      });
    })
  );
});
