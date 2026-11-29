/* EDSP-Sainte Bible : couleurs partagées par admin.html, priere.html et sermon.html.
   La palette est celle choisie dans l'application (Plus > Couleurs). */
(function(){
var P={
"logo": {
"page": "linear-gradient(160deg,#1E3AE0 0%,#5B21B6 55%,#A0148C 100%)",
"pagel": "linear-gradient(160deg,#2F48DD 0%,#6A2BCB 55%,#AE1D98 100%)",
"fg": "#FFF8DA",
"mut": "#F7EEFF",
"gold": "#FFE680",
"line": "rgba(255,221,85,.45)",
"bar": "rgba(30,12,90,.92)",
"barl": "rgba(60,25,150,.92)",
"ccard": "#FFFBEA",
"cfg": "#1A0840",
"cmut": "#3B2A6E",
"cgold": "#5B21B6",
"cline": "rgba(26,8,64,.28)",
"cbtn": "#4B1AA8",
"con": "#FFF8DA",
"cerr": "#A30F2D",
"cborder": "#FFC81E",
"cardbg": "linear-gradient(145deg,#FFF8DA,#FFE9A8)",
"htmlbg": "#5B21B6"
},
"ocean": {
"page": "linear-gradient(160deg,#0A2A8F 0%,#0A5FA8 55%,#066A80 100%)",
"pagel": "linear-gradient(160deg,#1A55C4 0%,#0A72A6 55%,#096A84 100%)",
"fg": "#F3FBFF",
"mut": "#EAF8FD",
"gold": "#FFE08A",
"line": "rgba(255,209,102,.45)",
"bar": "rgba(5,30,90,.92)",
"barl": "rgba(10,60,140,.92)",
"ccard": "#F8FDFF",
"cfg": "#06233D",
"cmut": "#1F4A68",
"cgold": "#0B5FA5",
"cline": "rgba(6,35,61,.28)",
"cbtn": "#0B4F8A",
"con": "#F2FBFF",
"cerr": "#A30F2D",
"cborder": "#FFD166",
"cardbg": "linear-gradient(145deg,#F2FBFF,#CFF0FA)",
"htmlbg": "#0A5FA8"
},
"aurore": {
"page": "linear-gradient(160deg,#6D1B9A 0%,#B01655 55%,#B03A0A 100%)",
"pagel": "linear-gradient(160deg,#7E27A8 0%,#C21A64 55%,#B8420B 100%)",
"fg": "#FFF6EA",
"mut": "#FFF0E0",
"gold": "#FFE070",
"line": "rgba(255,213,74,.45)",
"bar": "rgba(70,10,80,.92)",
"barl": "rgba(110,25,120,.92)",
"ccard": "#FFFAF2",
"cfg": "#3A0D2E",
"cmut": "#5E2447",
"cgold": "#A3134E",
"cline": "rgba(58,13,46,.28)",
"cbtn": "#8E1250",
"con": "#FFF4E5",
"cerr": "#A30F2D",
"cborder": "#FFD54A",
"cardbg": "linear-gradient(145deg,#FFF4E5,#FFDDB8)",
"htmlbg": "#C2185B"
},
"foret": {
"page": "linear-gradient(160deg,#05402F 0%,#0A6E44 55%,#0C7A42 100%)",
"pagel": "linear-gradient(160deg,#0B6E49 0%,#0C7447 55%,#0D7544 100%)",
"fg": "#F4FFEB",
"mut": "#EEFADF",
"gold": "#FFE070",
"line": "rgba(255,212,59,.45)",
"bar": "rgba(4,40,26,.92)",
"barl": "rgba(8,80,50,.92)",
"ccard": "#FAFFF2",
"cfg": "#0B2A14",
"cmut": "#25502F",
"cgold": "#0B6B35",
"cline": "rgba(11,42,20,.28)",
"cbtn": "#0B5A2E",
"con": "#F4FFE8",
"cerr": "#A30F2D",
"cborder": "#FFD43B",
"cardbg": "linear-gradient(145deg,#F4FFE8,#D8F5B8)",
"htmlbg": "#0B7A4B"
},
"classic": {
"page": "linear-gradient(160deg,#2A190F 0%,#1E2A18 55%,#0F2A1C 100%)",
"pagel": "linear-gradient(160deg,#6A4A34 0%,#5A5A3E 50%,#4C6B4A 100%)",
"fg": "#E6DDBF",
"mut": "#BDB394",
"gold": "#D6B75C",
"line": "rgba(214,183,92,.38)",
"bar": "rgba(20,13,8,.92)",
"barl": "rgba(58,40,26,.93)",
"ccard": "#C4BC8C",
"cfg": "#1E1A10",
"cmut": "#2A2514",
"cgold": "#2E1E02",
"cline": "rgba(30,26,16,.28)",
"cbtn": "#26331F",
"con": "#E6DDBF",
"cerr": "#7A1A10",
"cborder": "#D6B75C",
"cardbg": "linear-gradient(145deg,#B4AA79,#9D9461)",
"htmlbg": "#1E2A18"
}
};
var p="logo";try{p=localStorage.getItem("edsp_palette")||"logo"}catch(e){}
if(!P[p])p="logo";
var r=document.documentElement;r.setAttribute("data-palette",p);
var css="";
Object.keys(P).forEach(function(n){var d=P[n];
css+=':root[data-palette="'+n+'"]{--page:'+d.page+';--fg:'+d.fg+';--mut:'+d.mut+';--gold:'+d.gold+';--line:'+d.line+';--ink:'+d.cfg+';--cm:'+d.cmut+';--cl:'+d.cgold+';--btn:'+d.cbtn+';--on:'+d.con+';--cardbg:'+d.cardbg+';--err:'+d.cerr+';--card:'+d.ccard+'}\n';
css+=':root[data-palette="'+n+'"][data-theme="light"]{--page:'+d.pagel+'}\n'});
css+=':root[data-palette="classic"][data-theme="light"]{--fg:#F2EACF;--mut:#E8E0C2}\n';
Object.keys(P).forEach(function(n){var d=P[n];
css+=':root[data-palette="'+n+'"]{--bar2:'+d.bar+';--cborder:'+d.cborder+';--ccard:'+d.ccard+';--cline:'+d.cline+';--htmlbg:'+d.htmlbg+'}\n'});
css+='html{background:var(--htmlbg)}.card{border-color:var(--cborder)}'
+'input,textarea,select,.chip{background:var(--ccard);border-color:var(--cline)}'
+'button{background:var(--ccard);border-color:var(--cline)}'
+'.bn{background:var(--bar2)}.tabs button{background:var(--bar2);color:var(--fg)}';
var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);
var m=document.querySelector('meta[name=theme-color]'),c=getComputedStyle(r).getPropertyValue("--htmlbg").trim();
if(m&&c)m.setAttribute("content",c);
/* Page du sermon : grands cadres de saisie, qui s'agrandissent avec le texte */
if(/sermon/i.test(location.pathname)){
var sc=document.createElement("style");
sc.textContent="#f textarea{min-height:7rem;overflow-y:hidden}#f textarea#intro{min-height:14rem}#f textarea[id^=pd]{min-height:14rem}#f textarea[id^=pa]{min-height:9rem}#f textarea#illus,#f textarea#concl{min-height:11rem}";
document.head.appendChild(sc);
var grow=function(t){t.style.height="auto";t.style.height=(t.scrollHeight+2)+"px"};
document.addEventListener("input",function(e){var t=e.target;if(t&&t.tagName==="TEXTAREA"&&t.closest&&t.closest("#f"))grow(t)});
document.addEventListener("DOMContentLoaded",function(){var f=document.getElementById("f");if(!f)return;
var all=function(){f.querySelectorAll("textarea").forEach(grow)};
new MutationObserver(all).observe(f,{childList:true,subtree:true});all()});
}
/* Page du sermon : copier et partager le passage et les passages liés */
if(/sermon/i.test(location.pathname)){(function(){
var st=document.createElement("style");
st.textContent=".rac{margin:.2rem 0 .3rem}.rac button,.bulk button{min-height:2.2rem;padding:0 .7rem;margin:0 .4rem .2rem 0;border-radius:6px;border:1px solid rgba(30,26,16,.3);background:var(--card,#C4BC8C);color:var(--ink);font:inherit;font-size:.88rem;cursor:pointer}.bulk{margin:.5rem 0 .3rem}#cpToast{position:fixed;left:50%;bottom:5.2rem;transform:translateX(-50%);background:var(--btn);color:var(--on);padding:.55rem 1rem;border-radius:999px;font:600 .9rem system-ui,sans-serif;z-index:30;box-shadow:0 4px 18px rgba(0,0,0,.5);max-width:90vw;text-align:center}";
document.head.appendChild(st);
function toast(m){var t=document.getElementById("cpToast");if(!t){t=document.createElement("div");t.id="cpToast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=m;t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(function(){t.hidden=true},2400)}
function old(x){var a=document.createElement("textarea");a.value=x;a.setAttribute("readonly","");a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();return ok}
function copy(x){if(navigator.clipboard&&navigator.clipboard.writeText){return navigator.clipboard.writeText(x).then(function(){return true},function(){return old(x)})}return Promise.resolve(old(x))}
function share(x){if(navigator.share){return navigator.share({text:x}).then(function(){return "ok"},function(e){return e&&e.name==="AbortError"?"cancel":"fail"})}return copy(x).then(function(ok){return ok?"copied":"fail"})}
function ver(){var s=document.getElementById("pv");return s&&s.value?" ("+s.value+")":""}
function clean(el){var c=el.cloneNode(true);[].forEach.call(c.querySelectorAll(".vn,.rac,.bulk,.rr"),function(n){n.remove()});return c.textContent.replace(/\s+/g," ").trim()}
function refOf(ri){var g=ri.closest(".rg"),b=g&&g.querySelector("b"),r=ri.querySelector(".rr");return (b?b.textContent+" ":"")+(r?r.textContent:"")}
function itemText(ri){return refOf(ri)+ver()+"\n« "+clean(ri)+" »"}
function allText(sel){return [].map.call(document.querySelectorAll(sel),itemText).join("\n\n")}
function passText(){var box=document.querySelector("#ptx .ptx");if(!box)return "";var t=box.querySelector(".pth b"),ps=[].slice.call(box.querySelectorAll(".pvs p")),hi=ps.filter(function(p){return p.classList.contains("hi")});if(hi.length)ps=hi;return (t?t.textContent:"")+ver()+"\n« "+ps.map(clean).join(" ")+" »"}
function bulk(html){var d=document.createElement("div");d.className="bulk";d.innerHTML=html;return d}
function decorate(){
[].forEach.call(document.querySelectorAll("#f .ri:not([data-d])"),function(ri){ri.setAttribute("data-d","1");var d=document.createElement("div");d.className="rac";d.innerHTML='<button type="button" data-act="cp">Copier</button><button type="button" data-act="sh">Partager</button>';ri.appendChild(d)});
var pb=document.querySelector("#ptx .ptx");if(pb&&!pb.querySelector(".bulk"))pb.appendChild(bulk('<button type="button" data-act="pcp">Copier le passage</button><button type="button" data-act="psh">Partager le passage</button>'));
var rel=document.querySelector("#rel .rel");if(rel&&rel.querySelector(".ri")&&!rel.querySelector(".bulk")){var p=rel.querySelector(".pn"),b=bulk('<button type="button" data-act="rcp">Copier tous les passages liés</button><button type="button" data-act="rsh">Partager tous les passages liés</button>');if(p&&p.parentNode)p.parentNode.insertBefore(b,p.nextSibling);else rel.appendChild(b)}
var dr=document.getElementById("dres");if(dr&&dr.querySelector(".ri")&&!dr.querySelector(".bulk")){var q=dr.querySelector(".pn"),c=bulk('<button type="button" data-act="dcp">Copier tous ces versets</button><button type="button" data-act="dsh">Partager tous ces versets</button>');if(q&&q.parentNode)q.parentNode.insertBefore(c,q.nextSibling);else dr.insertBefore(c,dr.firstChild)}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-act]");if(!b)return;
var k=b.getAttribute("data-act"),ri=b.closest(".ri"),x="";
if(ri&&(k==="cp"||k==="sh"))x=itemText(ri);else if(k==="pcp"||k==="psh")x=passText();else if(k==="rcp"||k==="rsh")x=allText("#rel .ri");else if(k==="dcp"||k==="dsh")x=allText("#dres .ri");
if(!x)return;
if(/cp$/.test(k))copy(x).then(function(ok){toast(ok?"Copié.":"Copie impossible : sélectionnez le texte à la main.")});
else share(x).then(function(r){if(r==="copied")toast("Copié (le partage n’est pas disponible ici).");else if(r==="fail")toast("Le partage a échoué.")})});
document.addEventListener("DOMContentLoaded",function(){var f=document.getElementById("f");if(!f)return;var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(decorate,60)}).observe(f,{childList:true,subtree:true});decorate()});
})()}
/* Retour : revient à l'endroit d'où l'on vient (Plus, Contenu, Cours, notes) */
(function(){var from=null;try{from=sessionStorage.getItem("edsp_from")}catch(e){}
if(!from||from==="lire")return;
var k=from.split(".")[0],FR={plus:"Plus",contenu:"au Contenu",cours:"au Cours",notes:"à mes notes"},EN={plus:"More",contenu:"Contents",cours:"Course",notes:"my notes"};
if(!FR[k])return;
var href=k==="plus"?"index.html#plus":"index.html#back="+from;
function fix(){var en=document.documentElement.lang==="en",txt=en?"← Back to "+EN[k]:"← Retour "+(k==="plus"?"à ":"")+FR[k];
[].forEach.call(document.querySelectorAll("a.back"),function(a){var h=a.getAttribute("href");
if(/^index\.html(#(plus|back=.*))?$/.test(h||"")&&/^←/.test(a.textContent)){if(h!==href)a.setAttribute("href",href);if(a.textContent!==txt)a.textContent=txt}})}
document.addEventListener("DOMContentLoaded",function(){fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true,characterData:true})});
})();

})();
