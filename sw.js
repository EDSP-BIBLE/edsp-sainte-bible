/* EDSP-Sainte Bible : fichiers de l'application gardés sur l'appareil (service worker).
   Réseau d'abord (pour recevoir les mises à jour), puis copie gardée si internet est absent. */
var V="edsp-v1";
var CORE=["./","index.html","nav.js","palette.js","offline.js","plan.html","dictionnaire.html","contact.html","priere.html","sermon.html","admin.html","admin-messages.html","admin-glossaire.html","admin-enseignements.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return c.add(new Request(u,{cache:"reload"})).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
function netFirst(r,ms){return caches.open(V).then(function(c){
return Promise.race([fetch(r),new Promise(function(_,j){setTimeout(function(){j(new Error("timeout"))},ms)})]).then(function(res){if(res&&res.ok&&res.type!=="opaque")c.put(r,res.clone());return res}).catch(function(err){
return c.match(r,{ignoreSearch:true}).then(function(m){if(m)return m;if(r.mode==="navigate")return c.match("index.html").then(function(f){if(f)return f;throw err});throw err})})})}
function cacheFirst(r){return caches.open(V).then(function(c){return c.match(r).then(function(m){if(m)return m;return fetch(r).then(function(res){if(res&&(res.ok||res.type==="opaque"))c.put(r,res.clone());return res})})})}
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);
if(u.hostname.indexOf("supabase.co")>=0)return;
if(u.origin===location.origin){e.respondWith(netFirst(r,4000));return}
if(u.hostname==="cdn.jsdelivr.net"||u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com")e.respondWith(cacheFirst(r))});
