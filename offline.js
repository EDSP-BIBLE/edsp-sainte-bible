/* EDSP-Sainte Bible : utilisation hors ligne.
   Le texte biblique (et quelques données) est gardé sur l'appareil, dans IndexedDB. */
(function(){
var DBN="edsp-offline",dbp=null;
function nk(s){return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
function open(){if(dbp)return dbp;dbp=new Promise(function(res,rej){if(!window.indexedDB){rej(new Error("indexedDB indisponible"));return}
var r=indexedDB.open(DBN,1);
r.onupgradeneeded=function(){var d=r.result;if(!d.objectStoreNames.contains("chap"))d.createObjectStore("chap");if(!d.objectStoreNames.contains("kv"))d.createObjectStore("kv")};
r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}});return dbp}
function run(store,mode,fn){return open().then(function(d){return new Promise(function(res,rej){var t=d.transaction(store,mode),s=t.objectStore(store),out=fn(s);
t.oncomplete=function(){res(out&&"result" in out?out.result:undefined)};t.onerror=function(){rej(t.error)};t.onabort=function(){rej(t.error)}})})}
var E={};
E.chapter=function(ver,b,c){return run("chap","readonly",function(s){return s.get(ver+"|"+b+"|"+c)}).catch(function(){return undefined})};
E.saveChapter=function(ver,b,c,rows){var v=rows.map(function(x){return {verset:x.verset,texte:x.texte}});return run("chap","readwrite",function(s){s.put(v,ver+"|"+b+"|"+c)}).catch(function(){})};
E.range=async function(ver,b,c1,c2){var out=[];for(var c=c1;c<=c2;c++){var r=await E.chapter(ver,b,c);if(!r)return undefined;r.forEach(function(x){out.push({chapitre:c,verset:x.verset,texte:x.texte})})}return out};
E.kvGet=function(k){return run("kv","readonly",function(s){return s.get(k)}).catch(function(){return undefined})};
E.kvSet=function(k,v){return run("kv","readwrite",function(s){s.put(v,k)}).catch(function(){})};
E.pjChapter=async function(b,c){var all=await E.kvGet("pj");if(!all)return undefined;return all[b+"."+c]||{}};
E.status=function(ver){return E.kvGet("dl:"+ver).then(function(x){return x||null})};
/* Télécharge toute une version de la Bible (environ 4 Mo), ainsi que les paroles de Jésus et le dictionnaire */
E.download=async function(ver,cb){
var from=0,size=1000,rows=[],page=0;
for(;;){var r=await sb.from("versets").select("livre,chapitre,verset,texte").eq("version",ver).order("livre").order("chapitre").order("verset").range(from,from+size-1);
if(r.error)throw r.error;var d=r.data||[];rows=rows.concat(d);page++;if(cb)cb(Math.min(0.9,page/33));if(d.length<size)break;from+=size}
if(rows.length<1000)throw new Error("téléchargement incomplet");
var m={};rows.forEach(function(x){var k=ver+"|"+x.livre+"|"+x.chapitre;(m[k]=m[k]||[]).push({verset:x.verset,texte:x.texte})});
var keys=Object.keys(m),db=await open();
await new Promise(function(res,rej){var t=db.transaction("chap","readwrite"),s=t.objectStore("chap");keys.forEach(function(k){s.put(m[k],k)});t.oncomplete=res;t.onerror=function(){rej(t.error)};t.onabort=function(){rej(t.error)}});
if(cb)cb(0.95);
try{var p=await sb.from("paroles_jesus").select("livre,chapitre,verset,partiel");if(!p.error&&p.data){var o={};p.data.forEach(function(x){var k=x.livre+"."+x.chapitre;(o[k]=o[k]||{})[x.verset]=x.partiel});await E.kvSet("pj",o)}}catch(e){}
try{var g=await sb.from("glossaire").select("mot,variantes,definition,refs");if(!g.error&&g.data)await E.kvSet("gl",g.data)}catch(e){}
await E.kvSet("dl:"+ver,{date:Date.now(),verses:rows.length,chapters:keys.length});
if(cb)cb(1);return {verses:rows.length,chapters:keys.length}};
E.remove=function(ver){return open().then(function(d){return new Promise(function(res,rej){var t=d.transaction(["chap","kv"],"readwrite"),s=t.objectStore("chap"),rq=s.openCursor(IDBKeyRange.bound(ver+"|",ver+"|\uffff"));
rq.onsuccess=function(){var c=rq.result;if(c){c.delete();c.continue()}};t.objectStore("kv").delete("dl:"+ver);
t.oncomplete=function(){res()};t.onerror=function(){rej(t.error)};t.onabort=function(){rej(t.error)}})})};
/* Recherche dans le texte téléchargé : tous les mots doivent apparaître dans le verset */
E.search=function(ver,q,limit,order){return open().then(function(d){return new Promise(function(res,rej){
var toks=nk(q).split(/[^a-z0-9]+/).filter(function(x){return x.length>1});if(!toks.length){res([]);return}
var t=d.transaction("chap","readonly"),s=t.objectStore("chap"),out=[],rq=s.openCursor(IDBKeyRange.bound(ver+"|",ver+"|\uffff"));
rq.onsuccess=function(){var c=rq.result;
if(!c){out.sort(function(a,b){return ((order&&order[a.livre])||99)-((order&&order[b.livre])||99)||a.chapitre-b.chapitre||a.verset-b.verset});res(out.slice(0,limit||50));return}
var p=c.key.split("|"),b=p[1],ch=+p[2];
c.value.forEach(function(v){var n=nk(v.texte);if(toks.every(function(w){return n.indexOf(w)>=0}))out.push({livre:b,chapitre:ch,verset:v.verset,texte:v.texte})});c.continue()};
rq.onerror=function(){rej(rq.error)}})})};
/* Utilisateur déjà connecté : permet d'ouvrir l'application sans internet */
E.storedUser=function(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
if(/^sb-.+-auth-token$/.test(k)){var o=JSON.parse(localStorage.getItem(k)),u=o&&(o.user||(o.currentSession&&o.currentSession.user));if(u&&u.id)return u}}}catch(e){}return null};
E.session=async function(sb){try{var r=await sb.auth.getSession();if(r&&r.data&&r.data.session)return r.data.session}catch(e){}
if(navigator.onLine===false){var u=E.storedUser();if(u)return {user:u,offline:true}}return null};
window.edspOff=E;
})();
