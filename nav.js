/* EDSP-Sainte Bible : barre d'onglets en bas (5 entrées) + menu « Plus » */
(function(){
var FR={lire:"Lire",contenu:"Contenu",cours:"Cours",sermon:"Sermon",plus:"Plus",notes:"Mes notes et surlignages",taille:"Taille du texte",theme:"Changer le thème",lang:"English",out:"Se déconnecter",news:"Nouveautés",admin:"Espace super admin",close:"Fermer",priere:"Sujets de prière",plan:"Plans de lecture",ens:"Enseignements (écrire)",dict:"Dictionnaire biblique",gloss:"Glossaire (modifier)",contact:"Contacter l’équipe",msgs:"Messages reçus",ver:"Version",upd:"Une nouvelle version est disponible.",refresh:"Actualiser",dct:"Mots du dictionnaire",d_ul:"Soulignés",d_bg:"Surlignés",d_off:"Désactivé",offl:"Utiliser hors ligne",off_msg:"Vous êtes hors ligne. Le cours, les plans de lecture et la Bible téléchargée restent disponibles.",o_intro:"Téléchargez la Bible pour la lire sans internet. Chaque version pèse environ 4 Mo. Les chapitres que vous lisez sont aussi gardés automatiquement. Le cours et les plans de lecture fonctionnent hors ligne une fois l’application ouverte avec internet.",o_dl:"Télécharger",o_up:"Mettre à jour",o_rm:"Supprimer",o_conf:"Confirmer ?",o_none:"Non téléchargée (environ 4 Mo)",o_done:"Téléchargée le {d} · {n} versets",o_run:"Téléchargement…",o_fail:"Le téléchargement a échoué. Réessayez avec une meilleure connexion.",o_net:"Une connexion à internet est nécessaire pour télécharger.",o_ok:"Bible téléchargée : elle est disponible hors ligne.",u_run:"Mise à jour en cours…",u_sub:"L’application redémarre dans quelques secondes. Ne la fermez pas.",u_wait:"Mise à jour prête : elle s’installera dès que vous aurez fini d’écrire.",u_done:"L’application est à jour.",jes:"Paroles de Jésus",j_rouge:"Rouge foncé",j_bordeaux:"Bordeaux",j_bleu:"Bleu nuit",j_off:"Désactivé",pal:"Couleurs",p_logo:"Logo",p_ocean:"Océan",p_aurore:"Aurore",p_foret:"Forêt",p_classic:"Classique"};
var EN={lire:"Read",contenu:"Contents",cours:"Course",sermon:"Sermon",plus:"More",notes:"My notes and highlights",taille:"Text size",theme:"Switch theme",lang:"Français",out:"Log out",news:"What’s new",admin:"Super admin area",close:"Close",priere:"Prayer requests",plan:"Reading plans",ens:"Teachings (write)",dict:"Bible dictionary",gloss:"Dictionary editor",contact:"Contact the team",msgs:"Messages received",ver:"Version",upd:"A new version is available.",refresh:"Refresh",dct:"Dictionary words",d_ul:"Underlined",d_bg:"Tinted",d_off:"Off",offl:"Use offline",off_msg:"You are offline. The course, reading plans and the downloaded Bible are still available.",o_intro:"Download the Bible to read it without internet. Each version takes about 4 MB. The chapters you read are also kept automatically. The course and reading plans work offline once the app has been opened with internet.",o_dl:"Download",o_up:"Update",o_rm:"Delete",o_conf:"Confirm?",o_none:"Not downloaded (about 4 MB)",o_done:"Downloaded on {d} · {n} verses",o_run:"Downloading…",o_fail:"The download failed. Please try again with a better connection.",o_net:"An internet connection is needed to download.",o_ok:"Bible downloaded: it is available offline.",u_run:"Updating…",u_sub:"The app will restart in a few seconds. Please do not close it.",u_wait:"Update ready: it will install as soon as you stop typing.",u_done:"The app is up to date.",jes:"Words of Jesus",j_rouge:"Dark red",j_bordeaux:"Burgundy",j_bleu:"Navy",j_off:"Off",pal:"Colours",p_logo:"Logo",p_ocean:"Ocean",p_aurore:"Dawn",p_foret:"Forest",p_classic:"Classic"};
function svg(p){return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var IC={
lire:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/>',
contenu:'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
cours:'<path d="M12 4 2.5 9 12 14l9.5-5z"/><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5"/>',
sermon:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
plus:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>'};
var PALS=[["logo","linear-gradient(135deg,#1E3AE0,#B5179E)"],["ocean","linear-gradient(135deg,#0A2A8F,#077C94)"],["aurore","linear-gradient(135deg,#6D1B9A,#C2410C)"],["foret","linear-gradient(135deg,#05402F,#0E8A4A)"],["classic","linear-gradient(135deg,#2A190F,#0F2A1C)"]];
function curPal(){var p="logo";try{p=localStorage.getItem("edsp_palette")||"logo"}catch(e){}return PALS.some(function(x){return x[0]===p})?p:"logo"}
var JC=[["rouge","#B3001B"],["bordeaux","#6E0B2A"],["bleu","#1A3A9E"],["off",""]];
function curJ(){var j="rouge";try{j=localStorage.getItem("edsp_jesus")||"rouge"}catch(e){}return JC.some(function(x){return x[0]===j})?j:"rouge"}
function applyJ(j){var r=document.documentElement;if(j==="rouge")r.removeAttribute("data-jesus");else r.setAttribute("data-jesus",j)}
function setJ(j){try{localStorage.setItem("edsp_jesus",j)}catch(e){}applyJ(j);try{if(typeof render==="function")render()}catch(e){}}
function jesRow(L){var cur=curJ();return '<div class="r pr"><span>'+L.jes+'</span><span class="pz">'+JC.map(function(c){return '<button type="button" data-j="'+c[0]+'" aria-label="'+L["j_"+c[0]]+'" aria-pressed="'+(c[0]===cur)+'" style="background:'+(c[1]||"transparent")+'">'+(c[0]==="off"?"✕":"")+'</button>'}).join("")+'</span></div>'}
function curD(){var d="ul";try{d=localStorage.getItem("edsp_dict")||"ul"}catch(e){}return d==="bg"||d==="off"?d:"ul"}
function applyD(d){var r=document.documentElement;if(d==="ul")r.removeAttribute("data-dict");else r.setAttribute("data-dict",d)}
function setD(d){try{localStorage.setItem("edsp_dict",d)}catch(e){}applyD(d);try{if(typeof render==="function")render()}catch(e){}}
function dictRow(L){var cur=curD(),st={ul:"border-bottom:1.5px dotted currentColor",bg:"background:rgba(91,33,182,.3)",off:""};
return '<div class="r pr"><span>'+L.dct+'</span><span class="pz">'+["ul","bg","off"].map(function(k){return '<button type="button" data-d="'+k+'" aria-label="'+L["d_"+k]+'" aria-pressed="'+(k===cur)+'" style="width:auto;border-radius:999px;padding:0 .9rem;min-width:2.4rem;'+st[k]+'">'+(k==="off"?"✕":L["d_"+k])+'</button>'}).join("")+'</span></div>'}
function applyPal(p){var r=document.documentElement;if(p==="logo")r.removeAttribute("data-palette");else r.setAttribute("data-palette",p);
var m=document.querySelector('meta[name=theme-color]'),c=getComputedStyle(r).getPropertyValue("--htmlbg").trim();if(m&&c)m.setAttribute("content",c)}
function setPal(p){try{localStorage.setItem("edsp_palette",p)}catch(e){}applyPal(p)}
function palRow(L){var cur=curPal();return '<div class="r pr"><span>'+L.pal+'</span><span class="pz">'+PALS.map(function(p){return '<button type="button" data-p="'+p[0]+'" aria-label="'+L["p_"+p[0]]+'" aria-pressed="'+(p[0]===cur)+'" style="background:'+p[1]+'"></button>'}).join("")+'</span></div>'}
applyPal(curPal());applyJ(curJ());applyD(curD());
var css=document.createElement("style");
css.textContent=
"header.bar{justify-content:center}header.bar .tools{display:none!important}"+
"body.hasnav{padding-bottom:calc(4.6rem + env(safe-area-inset-bottom,0px))}"+
".ntab{position:fixed;left:0;right:0;bottom:0;z-index:6;display:flex;background:var(--bar);border-top:1px solid var(--line);padding:0 max(0px,calc((100% - 34rem)/2)) env(safe-area-inset-bottom,0px)}"+
".ntab button{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.2rem;min-height:3.6rem;padding:.4rem 0;border:0;border-radius:0;background:none;color:var(--mut);font:600 .72rem/1.1 system-ui,-apple-system,sans-serif}"+
".ntab button[aria-current=page]{color:var(--gold)}"+
".nsheet{position:fixed;z-index:7;right:max(.6rem,calc((100% - 34rem)/2 + .6rem));bottom:calc(4.2rem + env(safe-area-inset-bottom,0px));width:min(19rem,calc(100% - 1.2rem));background:var(--sheet);border:1px solid var(--line);border-radius:12px;padding:.3rem;box-shadow:0 6px 24px rgba(0,0,0,.5)}"+
".nsheet .r{display:flex;align-items:center;justify-content:space-between;gap:.5rem;width:100%;min-height:3rem;padding:0 .8rem;border:0;border-radius:8px;background:none;color:var(--fg);font:inherit;text-align:left}"+
".nsheet button.r:hover{background:rgba(255,255,255,.14)}"+
".nsheet .z{display:flex;gap:.4rem}.nsheet .z button{min-width:3rem;min-height:2.4rem;border:1px solid var(--line);border-radius:6px;background:none;color:var(--fg);font:inherit}"+
".ntab button{position:relative}"+
".ntab button.unread::after{content:\"\";position:absolute;top:.55rem;left:calc(50% + .45rem);width:.6rem;height:.6rem;border-radius:50%;background:#E5533D;border:2px solid var(--sheet)}"+
".nsheet .nb{background:#E5533D;color:#fff;border-radius:999px;min-width:1.4rem;height:1.4rem;line-height:1.4rem;text-align:center;font-size:.8rem;font-weight:700;padding:0 .35rem}"+
".nmodal{position:fixed;inset:0;z-index:9;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center}"+
".nmc{width:min(34rem,100%);max-height:80vh;overflow:auto;background:var(--cardbg);color:var(--cfg);border-radius:16px 16px 0 0;padding:1rem 1rem calc(1rem + env(safe-area-inset-bottom,0px));box-shadow:0 -4px 24px rgba(0,0,0,.5)}"+
".nmc h2{font:600 1.25rem Georgia,serif;margin:0 0 .5rem}"+
".nmc article{border-bottom:1px solid var(--cline);padding:.6rem 0}"+
".nmc small{display:block;opacity:.75}"+
".nmc p{white-space:pre-wrap;margin:.3rem 0;color:var(--cfg)}"+
".nmx{margin-top:.8rem;min-height:2.7rem;width:100%;border:0;border-radius:8px;background:var(--deep);color:var(--deept);font:600 1rem system-ui,sans-serif}"+
".nsheet .vf{padding:.45rem .8rem .5rem;font-size:.78rem;color:var(--mut)}"+
".nupd{position:fixed;z-index:10;left:.6rem;right:.6rem;top:calc(.6rem + env(safe-area-inset-top,0px));max-width:34rem;margin:0 auto;display:flex;align-items:center;gap:.6rem;background:var(--deep);color:var(--deept);border:1.5px solid var(--gold);border-radius:12px;padding:.6rem .8rem;box-shadow:0 4px 18px rgba(0,0,0,.5);font:600 .92rem system-ui,sans-serif}"+
".nupd span{flex:1}"+
".nupd button{min-height:2.4rem;border:0;border-radius:8px;padding:0 .9rem;font:600 .9rem system-ui,sans-serif;background:var(--btn);color:var(--on)}"+
".nupd button.x{background:none;color:var(--deept);padding:0 .4rem;font-size:1.1rem}"+
".nsheet hr{border:0;border-top:1px solid var(--line);margin:.2rem .4rem}";
css.textContent+=
/* Lecture : surlignage en bloc propre, au lieu de bandes cassées ligne par ligne */
".hx{padding:0}"+
".hx.hl1,.hx.hl2,.hx.hl3,.hx.hl4{display:block;padding:.2rem .45rem;margin:-.2rem -.45rem;border-radius:8px}"+
".v .t{hyphens:manual;overflow-wrap:break-word;min-width:0;text-align:left;text-wrap:pretty}"+
".v{padding:.4rem 0}.v .t{line-height:1.45}"+
/* Téléphone : plus de largeur pour le texte, numéro et étoile alignés sur la première ligne */
"@media (max-width:640px){"+
"main.wide{padding:1rem .7rem 2rem}"+
"#vs.card{padding:.1rem .75rem;border-radius:12px}"+
".v{gap:.55rem;padding:.4rem 0;align-items:flex-start}"+
".v .n{width:1.4rem;font-size:.75em;line-height:1.93;text-align:right}"+
".v .t{line-height:1.45}"+
".v .f{min-width:1.9rem;align-self:flex-start;padding:0;font-size:1.15em;line-height:1.26}"+
".ni{align-self:flex-start;font-size:.85em;line-height:1.7}"+
"}";
css.textContent+=".ntab[hidden],.nsheet[hidden]{display:none!important}";
css.textContent+="#splash{background:var(--splash)!important}#splash #nlogo{width:104px;height:104px;border-radius:24px;margin:0 0 1.2rem;box-shadow:0 6px 24px rgba(0,0,0,.45)}";
css.textContent+=".nsheet .pr{flex-direction:column;align-items:flex-start;justify-content:center;gap:.45rem;min-height:0;padding:.6rem .8rem}.nsheet .pz{display:flex;gap:.5rem}.nsheet .pz button{width:2.4rem;height:2.4rem;border-radius:50%;border:2px solid var(--line);padding:0;cursor:pointer}.nsheet .pz button{color:var(--fg);font-size:1rem}.nsheet .pz button[aria-pressed=true]{border-color:var(--fg);box-shadow:0 0 0 2px var(--gold)}";
css.textContent+=".nsheet .ns{display:block;font-size:.76rem;font-weight:400;color:var(--mut);margin-top:.1rem}.nupd.adm{top:calc(4.4rem + env(safe-area-inset-top,0px))}";
css.textContent+=".nsheet{max-height:calc(100vh - 6rem - env(safe-area-inset-bottom,0px) - env(safe-area-inset-top,0px));max-height:calc(100dvh - 6rem - env(safe-area-inset-bottom,0px) - env(safe-area-inset-top,0px));overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}";
css.textContent+=".nupd.auto{font-size:1rem;padding:.85rem 1rem;border-width:2px}.nupd .spin{flex:none;width:1.2rem;height:1.2rem;border:3px solid var(--deept);border-top-color:transparent;border-radius:50%;animation:nsp .9s linear infinite}@keyframes nsp{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.nupd .spin{animation:none}}.nupd.done{border-color:var(--gold)}";
css.textContent+=".om .orow{border-bottom:1px solid var(--cline);padding:.7rem 0}.om .orow:last-of-type{border-bottom:0}.om .pgb{height:.6rem;background:rgba(0,0,0,.18);border-radius:6px;overflow:hidden;margin:.4rem 0}.om .pgb i{display:block;height:100%;width:0;background:var(--btn)}.om .acts{margin-top:.4rem}.nupd.off{border-color:var(--gold)}";
document.head.appendChild(css);
var spl=document.getElementById("splash");
if(spl&&!document.getElementById("nlogo")){var lg=document.createElement("img");lg.id="nlogo";lg.src="icon-192.png";lg.alt="";lg.width=104;lg.height=104;spl.insertBefore(lg,spl.firstChild)}
var nav=document.createElement("nav");nav.className="ntab";nav.setAttribute("aria-label","Navigation");nav.hidden=true;
var sheet=document.createElement("div");sheet.className="nsheet";sheet.hidden=true;
document.body.appendChild(nav);document.body.appendChild(sheet);
var $=function(s){return document.querySelector(s)};
try{sessionStorage.removeItem("edsp_from")}catch(e){}
var updDone=null;try{updDone=sessionStorage.getItem("edsp_upd_done");if(updDone)sessionStorage.removeItem("edsp_upd_done")}catch(e){}
var pendPlus=location.hash==="#plus",pendBack=null,hmB=/^#back=(contenu|cours|notes|lire)(?:\.(\d+))?$/.exec(location.hash);if(hmB)pendBack={t:hmB[1],l:hmB[2]};
var notesFromPlus=false;
function curOrigin(){var a=active();if(a===1)return "contenu";if(a===2)return "cours"+((typeof S!=="undefined"&&S.lesson!=null)?"."+S.lesson:"");if(a===4)return "notes";return "lire"}
function goFrom(u,o){try{sessionStorage.setItem("edsp_from",o||"plus")}catch(e){}location.href=u}
var T=function(){return document.documentElement.lang==="en"?EN:FR};
var sig="";
function build(){
var L=T(),k=["lire","contenu","cours","sermon","plus"];
nav.innerHTML=k.map(function(x){return '<button type="button" data-t="'+x+'"'+(x==="plus"?' aria-haspopup="true" aria-expanded="false"':'')+'>'+svg(IC[x])+'<span>'+L[x]+'</span></button>'}).join("");
sheet.innerHTML='<div id="nx"></div><button type="button" class="r" data-a="plan">'+L.plan+'</button><button type="button" class="r" data-a="dict">'+L.dict+'</button><button type="button" class="r" data-a="off">'+L.offl+'</button><button type="button" class="r" data-a="priere">'+L.priere+'</button><button type="button" class="r" data-a="contact">'+L.contact+'</button><button type="button" class="r" data-a="notes">'+L.notes+'</button><div class="r"><span>'+L.taille+'</span><span class="z"><button type="button" data-a="sm" aria-label="A−">A−</button><button type="button" data-a="bg" aria-label="A+">A+</button></span></div><button type="button" class="r" data-a="th">'+L.theme+'</button>'+palRow(L)+jesRow(L)+dictRow(L)+'<button type="button" class="r" data-a="lg">'+L.lang+'</button><hr><button type="button" class="r" data-a="out">'+L.out+'</button><div class="vf" id="nv"></div>';
fillExtras();
}
function active(){return $("#tcb")?1:$("#crb")?2:$("#nvb")?4:0}
function sync(){
var on=!!$("header.bar");nav.hidden=!on;document.body.classList.toggle("hasnav",on);
if(!on){sheet.hidden=true}
if(pendBack&&on){var pbk=pendBack;pendBack=null;try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
if(pbk.t==="contenu")click("#tc");else if(pbk.t==="cours"){click("#cr");if(pbk.l!==undefined&&typeof S!=="undefined"&&typeof render==="function"){S.lesson=+pbk.l;try{render()}catch(e){}}}else if(pbk.t==="notes")click("#nt")}
if(pendPlus&&on){pendPlus=false;try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}sheet.hidden=false;var pb0=nav.querySelector("[data-t=plus]");if(pb0)pb0.setAttribute("aria-expanded","true")}
var s=document.documentElement.lang;if(s!==sig){sig=s;build()}
var a=active();nav.querySelectorAll("button").forEach(function(b,i){if(i===a)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
}
function closeSheet(){sheet.hidden=true;var p=nav.querySelector('[data-t=plus]');if(p)p.setAttribute("aria-expanded","false")}
function click(s){var e=$(s);if(e)e.click()}
nav.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;notesFromPlus=false;var t=b.dataset.t;
if(t==="plus"){var o=sheet.hidden;sheet.hidden=!o;b.setAttribute("aria-expanded",String(o));return}
closeSheet();
if(t==="lire"){var r=$("#tcb")||$("#crb")||$("#nvb")||$("#bk0");if(r)r.click();else scrollTo(0,0)}
else if(t==="contenu"){if(!$("#tcb"))click("#tc");else scrollTo(0,0)}
else if(t==="cours"){if(!$("#crb"))click("#cr");else if($("#crl"))click("#crl");else if($("#crg"))click("#crg");else scrollTo(0,0)}
else if(t==="sermon"){goFrom("sermon.html",curOrigin())}});
sheet.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.p){setPal(b.dataset.p);build();return}if(b.dataset.j){setJ(b.dataset.j);build();return}if(b.dataset.d){setD(b.dataset.d);build();return}var a=b.dataset.a;
if(a==="sm"||a==="bg"){click("#"+a);return}
closeSheet();
if(a==="notes"){notesFromPlus=true;if(!$("#nvb"))click("#nt")}
else if(a==="news")showNews();
else if(a==="admin"){markSeen();goFrom("admin.html")}
else if(a==="priere")goFrom("priere.html");
else if(a==="plan")goFrom("plan.html");
else if(a==="dict")goFrom("dictionnaire.html");
else if(a==="off")openOffline();
else if(a==="gloss")goFrom("admin-glossaire.html");
else if(a==="ens")goFrom("admin-enseignements.html");
else if(a==="contact")goFrom("contact.html");
else if(a==="amsg")goFrom("admin-messages.html");
else if(a==="th")click("#th");
else if(a==="lg")click("#lg");
else if(a==="out"){try{sb.auth.signOut()}catch(x){}}});
document.addEventListener("click",function(e){if(!sheet.hidden&&!e.target.closest(".nsheet")&&!e.target.closest(".ntab"))closeSheet()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeSheet()});
document.addEventListener("click",function(e){if(notesFromPlus&&e.target.closest&&e.target.closest("#nvb")){notesFromPlus=false;setTimeout(function(){sheet.hidden=false;var pb=nav.querySelector("[data-t=plus]");if(pb)pb.setAttribute("aria-expanded","true")},80)}},true);
var app=$("#app");if(app)new MutationObserver(sync).observe(app,{childList:true,subtree:true});

/* ---- Nouveautés, espace super admin et contenus modifiables (lus depuis Supabase) ---- */
var EX={admin:false,ann:[],ver:null},exKey="",applied=false,autoShown=false;
function esc2(x){return String(x==null?"":x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function seenId(){try{return +localStorage.getItem("edsp_ann_seen")||0}catch(e){return 0}}
function unread(){var s=seenId();return EX.ann.filter(function(a){return a.id>s}).length}
function fillExtras(){
var box=sheet.querySelector("#nx");if(!box)return;
var L=T(),n=unread(),h="";
if(EX.ann.length)h+='<button type="button" class="r" data-a="news">'+L.news+(n?'<span class="nb">'+n+'</span>':'')+'</button>';
if(EX.admin){var an=(EX.nu||0)+(EX.pray||0);h+='<button type="button" class="r" data-a="admin"><span>'+L.admin+(an?'<small class="ns">'+esc2(adminLine(true))+'</small>':'')+'</span>'+(an?'<span class="nb">'+an+'</span>':'')+'</button><button type="button" class="r" data-a="amsg"><span>'+L.msgs+'</span>'+(EX.msg?'<span class="nb">'+EX.msg+'</span>':'')+'</button><button type="button" class="r" data-a="gloss">'+L.gloss+'</button><button type="button" class="r" data-a="ens">'+L.ens+'</button>'}
if(h)h+='<hr>';
box.innerHTML=h;
var vf=sheet.querySelector("#nv");if(vf)vf.textContent=EX.ver?L.ver+" "+EX.ver.version+" · "+new Date(EX.ver.updated_at).toLocaleDateString(document.documentElement.lang==="en"?"en-GB":"fr-FR",{day:"numeric",month:"short",year:"numeric"}):"";
var pb=nav.querySelector("[data-t=plus]");if(pb)pb.classList.toggle("unread",n>0||(EX.admin&&admTotal()>0));
}
function showNews(){
if($(".nmodal"))return;
var L=T(),m=document.createElement("div"),loc=document.documentElement.lang==="en"?"en-GB":"fr-FR";
m.className="nmodal";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-label",L.news);
m.innerHTML='<div class="nmc"><h2>'+L.news+'</h2>'+EX.ann.map(function(a){return '<article><b>'+esc2(a.titre)+'</b><small>'+new Date(a.created_at).toLocaleDateString(loc,{day:"numeric",month:"long",year:"numeric"})+'</small><p>'+esc2(a.contenu)+'</p></article>'}).join("")+'<button type="button" class="nmx">'+L.close+'</button></div>';
document.body.appendChild(m);
function key(e){if(e.key==="Escape")close()}
function close(){m.remove();document.removeEventListener("keydown",key);try{localStorage.setItem("edsp_ann_seen",String(Math.max.apply(null,EX.ann.map(function(a){return a.id}).concat([0]))))}catch(e){}fillExtras()}
m.addEventListener("click",function(e){if(e.target===m||e.target.classList.contains("nmx"))close()});
document.addEventListener("keydown",key);
m.querySelector(".nmx").focus();
}
function mergeC(base,d){var o=Object.assign({},base||{},d||{});Object.keys(d||{}).forEach(function(k){if(Array.isArray(d[k])&&!d[k].length)delete o[k]});return o}
function applyContent(rows){
if(typeof INTRO==="undefined"||typeof COURS==="undefined")return false;
var ch=false;
rows.slice().sort(function(a,b){return a.cle<b.cle?-1:1}).forEach(function(r){var m;
if(m=/^intro:([A-Z0-9]{3})$/.exec(r.cle)){INTRO[m[1]]=mergeC(INTRO[m[1]],r.donnees);ch=true}
else if(m=/^cours:(\d{1,2})$/.exec(r.cle)){var i=+m[1],o=mergeC(COURS[i],r.donnees);if(i<COURS.length)COURS[i]=o;else COURS.push(o);ch=true}
});
return ch}
function initExtras(){
if(typeof sb==="undefined"||!sb||!sb.auth||typeof sb.auth.getSession!=="function")return;
sb.auth.getSession().then(function(r){var ses=r&&r.data&&r.data.session;
if(!ses){EX={admin:false,ann:[],ver:null};exKey="";fillExtras();if(navigator.onLine===false&&window.edspOff)Promise.all([edspOff.kvGet("ens"),edspOff.kvGet("rub")]).then(function(z){if(z[0])applyEns(z[0],z[1]||[])});if(navigator.onLine===false&&!applied&&window.edspOff)edspOff.kvGet("contenus").then(function(rows){if(rows&&!applied){applied=true;if(applyContent(rows)&&typeof render==="function"){try{render()}catch(e){}}}});return}
if(exKey===ses.user.id)return;exKey=ses.user.id;
Promise.all([sb.rpc("est_admin"),sb.from("annonces").select("id,titre,contenu,created_at").eq("publie",true).order("created_at",{ascending:false}).limit(20),sb.from("contenus").select("cle,donnees"),sb.from("app_info").select("version,updated_at").eq("id",1).limit(1)]).then(function(a){
EX.admin=!!(a[0]&&a[0].data===true);EX.ann=(a[1]&&a[1].data)||[];EX.ver=(a[3]&&a[3].data&&a[3].data[0])||null;
var changed=false;if(a[2]&&a[2].data&&a[2].data.length&&window.edspOff)edspOff.kvSet("contenus",a[2].data);if(!applied){applied=true;changed=applyContent((a[2]&&a[2].data)||[])}
fillExtras();adminCounts();loadEns();
if(changed&&typeof render==="function"){try{render()}catch(e){}}
if(unread()>0&&!autoShown){autoShown=true;setTimeout(showNews,600)}
}).catch(function(){})
}).catch(function(){})
}
if(typeof sb!=="undefined"&&sb&&sb.auth&&sb.auth.onAuthStateChange)sb.auth.onAuthStateChange(function(){setTimeout(initExtras,50)});
setTimeout(initExtras,300);
function admTotal(){return (EX.nu||0)+(EX.pray||0)+(EX.msg||0)}
function markSeen(){try{if(EX.tot!=null)localStorage.setItem("edsp_adm_seen",String(EX.tot))}catch(e){}}
function adminLine(noMsg){var en=document.documentElement.lang==="en",p=[];
if(EX.nu)p.push(EX.nu+(en?(EX.nu>1?" new sign-ups":" new sign-up"):(EX.nu>1?" nouveaux inscrits":" nouvel inscrit")));
if(EX.pray)p.push(EX.pray+(en?(EX.pray>1?" prayer requests to review":" prayer request to review"):(EX.pray>1?" sujets de prière à traiter":" sujet de prière à traiter")));
if(!noMsg&&EX.msg)p.push(EX.msg+(en?(EX.msg>1?" new messages":" new message"):(EX.msg>1?" nouveaux messages":" nouveau message")));
return p.join(" · ")}
function adminToast(){var an=admTotal();if(!EX.admin||!an||$(".nupd.adm"))return;
var sig=EX.nu+"|"+EX.pray+"|"+EX.msg;try{if(sessionStorage.getItem("edsp_adm_toast")===sig)return;sessionStorage.setItem("edsp_adm_toast",sig)}catch(e){}
var L=T(),en=document.documentElement.lang==="en",d=document.createElement("div");d.className="nupd adm";d.setAttribute("role","status");
d.innerHTML='<span>'+esc2(adminLine())+'</span><button type="button" class="go">'+(en?"Open":"Ouvrir")+'</button><button type="button" class="x" aria-label="'+L.close+'">✕</button>';
d.querySelector(".go").onclick=function(){markSeen();goFrom("admin.html",curOrigin())};
d.querySelector(".x").onclick=function(){d.remove()};
document.body.appendChild(d)}
function adminCounts(){if(!EX.admin||typeof sb==="undefined"||!sb)return;
Promise.all([sb.rpc("admin_stats"),sb.rpc("admin_prieres",{p_statut:"recu",p_limit:1,p_offset:0}),sb.rpc("admin_messages",{p_statut:"nouveau",p_limit:1,p_offset:0})]).then(function(r){
var st=r[0]&&r[0].data,pr=r[1]&&r[1].data,ms=r[2]&&r[2].data;
EX.msg=ms&&ms.length?+ms[0].total:0;
EX.tot=st&&typeof st.total==="number"?st.total:null;
EX.pray=pr&&pr.length?+pr[0].total:0;
var seen=null;try{var s=localStorage.getItem("edsp_adm_seen");seen=s===null?null:+s}catch(e){}
if(EX.tot!==null&&seen===null){try{localStorage.setItem("edsp_adm_seen",String(EX.tot))}catch(e){}seen=EX.tot}
EX.nu=EX.tot!==null&&seen!==null?Math.max(0,EX.tot-seen):0;
fillExtras();adminToast()}).catch(function(){})}
/* ---- Mise à jour automatique : l'application se met à jour toute seule et le montre à l'écran ---- */
var UPD={base:null,lm:null,busy:false},ASSETS=["index.html","nav.js","palette.js"];
function knob(k,d){return typeof window[k]==="number"?window[k]:d}
function sigOf(){return Promise.all(ASSETS.map(function(u){return fetch(u,{method:"HEAD",cache:"no-store"}).then(function(r){if(!r.ok)return "";if(u==="index.html")UPD.lm=r.headers.get("last-modified");return r.headers.get("etag")||r.headers.get("last-modified")||r.headers.get("content-length")||""}).catch(function(){return ""})})).then(function(a){return a.every(Boolean)?a.join("|"):null})}
function newer(s){var st=UPD.lm&&(Date.parse(UPD.lm)-Date.parse(document.lastModified)>2000);return !!(s&&(st||(UPD.base&&s!==UPD.base)))}
sigOf().then(function(s){UPD.base=s});
function checkCode(){if(UPD.busy)return;sigOf().then(function(s){if(!newer(s))return;
setTimeout(function(){sigOf().then(function(s2){if(s2===s&&newer(s2))autoUpdate("")})},knob("__edspConfirmMs",15000))})}
function typing(){var e=document.activeElement;return !!(e&&e.value&&(e.tagName==="TEXTAREA"||(e.tagName==="INPUT"&&/^(text|search|email|password|tel|url)$/i.test(e.type||"text"))))}
function autoUpdate(v){if(UPD.busy)return;
var last=0;try{last=+sessionStorage.getItem("edsp_upd")||0}catch(e){}
if(Date.now()-last<knob("__edspMinGapMs",300000)){if(v)showUpdate(v);return}
UPD.busy=true;var L=T(),d=document.createElement("div");d.className="nupd auto";d.setAttribute("role","status");d.setAttribute("aria-live","polite");
d.innerHTML='<i class="spin" aria-hidden="true"></i><span></span>';document.body.appendChild(d);var sp=d.querySelector("span");
function go(){sp.textContent=L.u_run+(v?" ("+v+")":"")+" "+L.u_sub;
setTimeout(function(){
try{sessionStorage.setItem("edsp_upd",String(Date.now()));sessionStorage.setItem("edsp_upd_done",v||"1")}catch(e){}
try{var o=curOrigin();history.replaceState(null,"",location.pathname+location.search+(!sheet.hidden?"#plus":(o!=="lire"?"#back="+o:"")))}catch(e){}
var done=false,fin=function(){if(!done){done=true;location.reload()}};
Promise.all(ASSETS.map(function(u){return fetch(u,{cache:"reload"}).catch(function(){})})).then(fin);setTimeout(fin,6000)},knob("__edspBannerMs",3000))}
function tryGo(){if(typing()){sp.textContent=L.u_wait;setTimeout(tryGo,4000)}else go()}
tryGo()}
function showDone(v){var L=T(),d=document.createElement("div");d.className="nupd done";d.setAttribute("role","status");
d.innerHTML='<span></span><button type="button" class="x" aria-label="'+L.close+'">✕</button>';d.querySelector("span").textContent="✓ "+L.u_done+(v&&v!=="1"?" ("+v+")":"");
d.querySelector(".x").onclick=function(){d.remove()};document.body.appendChild(d);setTimeout(function(){d.remove()},5000)}
/* ---- Utilisation hors ligne : téléchargement de la Bible et bandeau « hors ligne » ---- */
function openOffline(){if($(".nmodal.om")||!window.edspOff)return;var L=T(),en=document.documentElement.lang==="en",loc=en?"en-GB":"fr-FR";
var m=document.createElement("div");m.className="nmodal om";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-label",L.offl);
m.innerHTML='<div class="nmc"><h2></h2><p class="fine oi"></p><div class="ol"></div><button type="button" class="nmx"></button></div>';
m.querySelector("h2").textContent=L.offl;m.querySelector(".oi").textContent=L.o_intro;m.querySelector(".nmx").textContent=L.close;
function close(){m.remove();document.removeEventListener("keydown",key)}function key(e){if(e.key==="Escape")close()}
document.addEventListener("keydown",key);m.addEventListener("click",function(e){if(e.target===m||e.target.classList.contains("nmx"))close()});
var vs=(typeof S!=="undefined"&&S.versions&&S.versions.length)?S.versions:[{code:"LSG",nom:"Louis Segond 1910",langue:"fr"},{code:"WEB",nom:"World English Bible",langue:"en"}];
var list=m.querySelector(".ol");
vs.forEach(function(v){var row=document.createElement("div");row.className="orow";
row.innerHTML='<b></b><div class="fine st"></div><div class="pgb" hidden><i></i></div><div class="acts"><button type="button" class="go sm dl"></button><button type="button" class="lnk rm"></button></div>';
row.querySelector("b").textContent=v.code+" · "+(v.nom||"");var st=row.querySelector(".st"),bar=row.querySelector(".pgb"),fill=bar.firstChild,dl=row.querySelector(".dl"),rm=row.querySelector(".rm");rm.textContent=L.o_rm;
function refresh(){edspOff.status(v.code).then(function(s){if(s){st.textContent=L.o_done.replace("{d}",new Date(s.date).toLocaleDateString(loc,{day:"numeric",month:"long",year:"numeric"})).replace("{n}",Number(s.verses).toLocaleString(loc));dl.textContent=L.o_up;rm.hidden=false}else{st.textContent=L.o_none;dl.textContent=L.o_dl;rm.hidden=true}})}
refresh();
dl.onclick=function(){if(navigator.onLine===false){st.textContent=L.o_net;return}dl.disabled=true;rm.hidden=true;bar.hidden=false;fill.style.width="0%";st.textContent=L.o_run+" 0 %";
edspOff.download(v.code,function(p){var x=Math.round(p*100);fill.style.width=x+"%";st.textContent=L.o_run+" "+x+" %"}).then(function(){bar.hidden=true;dl.disabled=false;refresh();try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}var o=document.createElement("p");o.className="fine";o.textContent=L.o_ok;row.appendChild(o);setTimeout(function(){o.remove()},4000)}).catch(function(){bar.hidden=true;dl.disabled=false;refresh();var o=document.createElement("p");o.className="fine";o.textContent=L.o_fail;row.appendChild(o);setTimeout(function(){o.remove()},6000)})};
rm.onclick=function(){if(!rm.dataset.s){rm.dataset.s="1";rm.textContent=L.o_conf;setTimeout(function(){if(rm.isConnected){delete rm.dataset.s;rm.textContent=L.o_rm}},3500);return}
edspOff.remove(v.code).then(function(){delete rm.dataset.s;rm.textContent=L.o_rm;refresh()})};
list.appendChild(row)});
document.body.appendChild(m);m.querySelector(".nmx").focus()}
function offBanner(){var off=navigator.onLine===false,ex=document.querySelector(".nupd.off");
if(off&&!ex){var L=T(),d=document.createElement("div");d.className="nupd off";d.setAttribute("role","status");d.innerHTML='<span></span><button type="button" class="x" aria-label="'+L.close+'">✕</button>';d.querySelector("span").textContent=L.off_msg;d.querySelector(".x").onclick=function(){d.remove()};document.body.appendChild(d)}
else if(!off&&ex)ex.remove()}
window.addEventListener("offline",offBanner);window.addEventListener("online",function(){offBanner();try{checkCode()}catch(e){}});offBanner();
/* ---- Enseignements écrits par l'admin : ils s'ajoutent au cours, dans la rubrique choisie ---- */
var lastEns=0;
function applyEns(rows,rubs){if(typeof COURS==="undefined"||typeof CGR==="undefined"||!rows)return false;
for(var i=COURS.length-1;i>=0;i--)if(COURS[i]._ens)COURS.splice(i,1);
var rank={};(rubs||[]).forEach(function(r,k){CGR[r.cle]={t:r.titre,ic:r.icone||"📚"};rank[r.cle]=k+1});
rows.slice().sort(function(a,b){return ((rank[a.rubrique]||0)-(rank[b.rubrique]||0))||(a.ordre-b.ordre)||(a.id-b.id)}).forEach(function(e){var c=e.contenu||{},x={t:e.titre,ic:e.icone||"",_ens:1,_id:e.id};
["p","u","p2","d","l"].forEach(function(k){if(Array.isArray(c[k])&&c[k].length)x[k]=c[k]});if(e.rubrique&&CGR[e.rubrique])x.g=e.rubrique;COURS.push(x)});
if(typeof S!=="undefined"){if(S.lesson!==null&&S.lesson>=COURS.length)S.lesson=null;if(S.cr&&typeof render==="function"){try{render()}catch(e){}}}
return true}
function loadEns(){if(typeof sb==="undefined"||!sb||!exKey)return;lastEns=Date.now();
Promise.all([sb.from("enseignements").select("id,titre,icone,rubrique,contenu,ordre").eq("publie",true).order("ordre"),sb.from("rubriques_cours").select("cle,titre,icone,ordre").order("ordre")]).then(function(r){
var rows=r[0]&&r[0].data,rubs=(r[1]&&r[1].data)||[];if(!rows)return;
if(window.edspOff){edspOff.kvSet("ens",rows);edspOff.kvSet("rub",rubs)}applyEns(rows,rubs)}).catch(function(){})}
function showUpdate(v){
if($(".nupd"))return;
var L=T(),d=document.createElement("div");d.className="nupd";d.setAttribute("role","status");
d.innerHTML='<span>'+L.upd+' ('+esc2(v)+')</span><button type="button" class="go">'+L.refresh+'</button><button type="button" class="x" aria-label="'+L.close+'">✕</button>';
d.querySelector(".go").onclick=function(){location.reload()};
d.querySelector(".x").onclick=function(){d.remove()};
document.body.appendChild(d);
}
function checkVersion(){
if(!exKey||typeof sb==="undefined"||!sb)return;
sb.from("app_info").select("version,updated_at").eq("id",1).limit(1).then(function(r){
var v=r&&r.data&&r.data[0];if(!v||!EX.ver)return;
if(v.version!==EX.ver.version){EX.ver=v;fillExtras();autoUpdate(v.version)}
}).catch(function(){})
}
document.addEventListener("visibilitychange",function(){if(!document.hidden){checkVersion();checkCode();adminCounts();if(Date.now()-lastEns>120000)loadEns()}});
setInterval(function(){checkVersion();checkCode();adminCounts()},120000);
setTimeout(checkCode,20000);

if(updDone)showDone(updDone);
sync();
})();
