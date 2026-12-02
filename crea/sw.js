// Fa funzionare l'app "Crea link" anche con poca rete.
// Prima prova sempre la versione online, così gli aggiornamenti arrivano subito.
var CACHE = "wg-link-2";
var FILE = [
  "./", "manifest.webmanifest", "../stile.css", "../img/logo.png", "../img/rana.svg",
  "../img/app-192.png", "../fonts/basement.otf", "../fonts/dmsans.ttf"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (nomi) {
    return Promise.all(nomi.filter(function (n) { return n.indexOf("wg-link-") === 0 && n !== CACHE; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  var pagina = r.mode === "navigate";
  // Le pagine fuori dall'app (per esempio il video) passano normalmente.
  if (pagina && new URL(r.url).pathname.indexOf(new URL("./", location.href).pathname) !== 0) return;
  e.respondWith(fetch(r).then(function (risposta) {
    if (risposta.ok && !new URL(r.url).search) {
      var copia = risposta.clone();
      caches.open(CACHE).then(function (c) { c.put(r, copia); });
    }
    return risposta;
  }).catch(function () {
    return caches.match(r, { ignoreSearch: pagina }).then(function (c) { return c || Response.error(); });
  }));
});
