// Mínimo necesario para que el celular ofrezca "Instalar app".
// Guarda solo la "cáscara" (esta página, el ícono y la configuración) para que abra al instante;
// los datos siempre vienen en vivo de la app de Google.
var CACHE = "vistalba-v1";
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return; // lo de Google pasa directo
  e.respondWith(fetch(e.request).then(function (r) {
    var c = r.clone(); caches.open(CACHE).then(function (ca) { ca.put(e.request, c); });
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
