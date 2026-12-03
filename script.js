// ====== CONFIRMED CONTACT — Signalisation Sécurité, Médéa ======
// Activity: صنع اللافتات الضوئية، لوحات إشهارية و ملصقات — CNRC 105513
var WHATSAPP_NUMBER = "213792406991"; // without + or 00
var CONTACT_EMAIL = "rguelloula@gmail.com";
// ===========================================================================

var I18N = {
 ar: {
  studyTitle:"طلب دراسة", fabTitle:"طلب صناعة لافتات",
  waStudy:"إرسال عبر واتساب — دراسة", waFab:"إرسال عبر واتساب — صناعة",
  mailStudy:"أو بالبريد", success:"تم تجهيز طلبك. احتفظ بمرجع الطلب لمتابعة حالته.",
  errReq:"املأ الاسم والهاتف على الأقل.",
  errPhone:"رقم الهاتف غير صحيح (8 أرقام على الأقل).",
  errFab:"اختر لافتة واحدة على الأقل للصناعة.",
  product:"المنتج", qty:"الكمية", material:"الخامة", version:"النسخة", dims:"المقاس المطلوب (مع الوحدة)"
 },
 fr: {
  studyTitle:"Demande d'étude", fabTitle:"Demande de fabrication",
  waStudy:"Envoyer via WhatsApp — Étude", waFab:"Envoyer via WhatsApp — Fabrication",
  mailStudy:"ou par e-mail", success:"Demande prête. Conservez votre référence pour suivre la commande.",
  errReq:"Remplissez nom et téléphone au minimum.",
  errPhone:"Numéro invalide (8 chiffres min.).",
  errFab:"Choisissez au moins un panneau.",
  product:"Produit", qty:"Qté", material:"Matière", version:"Version", dims:"Dimension demandée (avec unité)"
 }
};
var LANG="ar";
var placeFilter="all";
var PLACE_CATS={all:null,atelier:null,usine:null,entrepot:["evac","fire","ppe","prohibit"],bureau:["evac","prohibit"],chantier:null};
var PLACE_STUDY={atelier:0,usine:1,entrepot:2,bureau:3,chantier:4};
function catFor(code){var c=(code||"").charAt(0);var m={E:"evac",F:"fire",M:"ppe",P:"prohibit",W:"warnings"};return m[c]||"ppe";}
var PACKS={
 atelier:[{code:"E001",qty:2,mat:"PVC"},{code:"F001",qty:2,mat:"PVC"},{code:"M014",qty:4,mat:"PVC"},{code:"P002",qty:2,mat:"PVC"},{code:"W012",qty:2,mat:"PVC"}],
 usine:[{code:"E001",qty:4,mat:"PVC"},{code:"E005",qty:4,mat:"PVC"},{code:"F001",qty:4,mat:"PVC"},{code:"F005",qty:2,mat:"PVC"},{code:"M003",qty:6,mat:"PVC"},{code:"M014",qty:6,mat:"PVC"},{code:"P006",qty:2,mat:"PVC"},{code:"W014",qty:2,mat:"PVC"}],
 chantier:[{code:"E001",qty:2,mat:"PVC"},{code:"F001",qty:3,mat:"PVC"},{code:"M008",qty:6,mat:"PVC"},{code:"M015",qty:6,mat:"PVC"},{code:"P004",qty:3,mat:"PVC"},{code:"W011",qty:3,mat:"PVC"}],
 bureau:[{code:"E001",qty:2,mat:"PVC"},{code:"E003",qty:1,mat:"PVC"},{code:"F001",qty:2,mat:"PVC"},{code:"P002",qty:2,mat:"PVC"},{code:"M024",qty:2,mat:"PVC"}]
};
function dimsFor(cat,size){
 var M={evac:{s:"200\u00D7400 mm",m:"300\u00D7600 mm",l:"400\u00D7800 mm"},fire:{s:"150\u00D7150 mm",m:"200\u00D7200 mm",l:"300\u00D7300 mm"},ppe:{s:"\u00D8 200 mm",m:"\u00D8 300 mm",l:"\u00D8 400 mm"},prohibit:{s:"\u00D8 200 mm",m:"\u00D8 300 mm",l:"\u00D8 400 mm"},warnings:{s:"C\u00F4t\u00E9 200 mm",m:"C\u00F4t\u00E9 300 mm",l:"C\u00F4t\u00E9 400 mm"}};
 var c=M[cat]||M.ppe; return c[size]||c.m;
}
function updateBasket(){
 var bar=document.getElementById("basketBar"); if(!bar) return;
 var sel=0;
 document.querySelectorAll(".fab-row").forEach(function(r){var cb=r.querySelector(".pcode"); if(cb&&cb.checked) sel+=parseInt(r.querySelector(".qty").value||"1",10)||1;});
 bar.hidden = sel===0;
 document.body.classList.toggle("basket-on", sel>0);
 var txt=document.getElementById("basketText");
 if(txt) txt.textContent = sel===0 ? "" : (LANG==="ar" ? ("اخترت "+sel+" لافتة — راجع طلبك وأرسله") : (sel+" panneau(x) selectionn\u00E9(s) \u2014 v\u00E9rifier et envoyer"));
}
function t(k){return I18N[LANG][k]||k}
function currentLang(){return LANG}
var _atelierBaseSetLang=function(){}
function setLang(l){LANG=l;try{localStorage.setItem('lang',l)}catch(e){}document.documentElement.lang=l;document.documentElement.dir=(l==="ar"?"rtl":"ltr");document.querySelectorAll("[data-lang-btn]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-lang-btn")===l)});applyI18n()}

// ===== Atelier gallery (77 photos: 72 workshop examples + 5 custom concepts) =====
var ATELIER=[{"n": 1, "c": "boards", "ar": "نموذج ورشة (01) — لوحات تعليمات", "fr": "Exemple atelier (01) — Consignes"},{"n": 2, "c": "mand", "ar": "نموذج ورشة (02) — إلزامي ومرور", "fr": "Exemple atelier (02) — Obligation et circulation"},{"n": 3, "c": "evac", "ar": "نموذج ورشة (03) — نجدة وإخلاء", "fr": "Exemple atelier (03) — Secours et évacuation"},{"n": 4, "c": "boards", "ar": "نموذج ورشة (04) — لوحات تعليمات", "fr": "Exemple atelier (04) — Consignes"},{"n": 5, "c": "boards", "ar": "نموذج ورشة (05) — لوحات تعليمات", "fr": "Exemple atelier (05) — Consignes"},{"n": 6, "c": "evac", "ar": "نموذج ورشة (06) — نجدة وإخلاء", "fr": "Exemple atelier (06) — Secours et évacuation"},{"n": 7, "c": "boards", "ar": "نموذج ورشة (07) — لوحات تعليمات", "fr": "Exemple atelier (07) — Consignes"},{"n": 8, "c": "boards", "ar": "نموذج ورشة (08) — لوحات تعليمات", "fr": "Exemple atelier (08) — Consignes"},{"n": 9, "c": "warn", "ar": "نموذج ورشة (09) — تحذير", "fr": "Exemple atelier (09) — Avertissement"},{"n": 10, "c": "fire", "ar": "نموذج ورشة (10) — إطفاء وحرائق", "fr": "Exemple atelier (10) — Incendie"},{"n": 11, "c": "warn", "ar": "نموذج ورشة (11) — تحذير", "fr": "Exemple atelier (11) — Avertissement"},{"n": 12, "c": "mand", "ar": "نموذج ورشة (12) — إلزامي ومرور", "fr": "Exemple atelier (12) — Obligation et circulation"},{"n": 13, "c": "fire", "ar": "نموذج ورشة (13) — إطفاء وحرائق", "fr": "Exemple atelier (13) — Incendie"},{"n": 14, "c": "fire", "ar": "نموذج ورشة (14) — إطفاء وحرائق", "fr": "Exemple atelier (14) — Incendie"},{"n": 15, "c": "warn", "ar": "نموذج ورشة (15) — تحذير", "fr": "Exemple atelier (15) — Avertissement"},{"n": 16, "c": "fire", "ar": "نموذج ورشة (16) — إطفاء وحرائق", "fr": "Exemple atelier (16) — Incendie"},{"n": 17, "c": "evac", "ar": "نموذج ورشة (17) — نجدة وإخلاء", "fr": "Exemple atelier (17) — Secours et évacuation"},{"n": 18, "c": "warn", "ar": "نموذج ورشة (18) — تحذير", "fr": "Exemple atelier (18) — Avertissement"},{"n": 19, "c": "prohib", "ar": "نموذج ورشة (19) — منع", "fr": "Exemple atelier (19) — Interdiction"},{"n": 20, "c": "fire", "ar": "نموذج ورشة (20) — إطفاء وحرائق", "fr": "Exemple atelier (20) — Incendie"},{"n": 21, "c": "prohib", "ar": "نموذج ورشة (21) — منع", "fr": "Exemple atelier (21) — Interdiction"},{"n": 22, "c": "prohib", "ar": "نموذج ورشة (22) — منع", "fr": "Exemple atelier (22) — Interdiction"},{"n": 23, "c": "prohib", "ar": "نموذج ورشة (23) — منع", "fr": "Exemple atelier (23) — Interdiction"},{"n": 24, "c": "prohib", "ar": "نموذج ورشة (24) — منع", "fr": "Exemple atelier (24) — Interdiction"},{"n": 25, "c": "prohib", "ar": "نموذج ورشة (25) — منع", "fr": "Exemple atelier (25) — Interdiction"},{"n": 26, "c": "prohib", "ar": "نموذج ورشة (26) — منع", "fr": "Exemple atelier (26) — Interdiction"},{"n": 27, "c": "prohib", "ar": "نموذج ورشة (27) — منع", "fr": "Exemple atelier (27) — Interdiction"},{"n": 28, "c": "prohib", "ar": "نموذج ورشة (28) — منع", "fr": "Exemple atelier (28) — Interdiction"},{"n": 29, "c": "warn", "ar": "نموذج ورشة (29) — تحذير", "fr": "Exemple atelier (29) — Avertissement"},{"n": 30, "c": "warn", "ar": "نموذج ورشة (30) — تحذير", "fr": "Exemple atelier (30) — Avertissement"},{"n": 31, "c": "mand", "ar": "نموذج ورشة (31) — إلزامي ومرور", "fr": "Exemple atelier (31) — Obligation et circulation"},{"n": 32, "c": "warn", "ar": "نموذج ورشة (32) — تحذير", "fr": "Exemple atelier (32) — Avertissement"},{"n": 33, "c": "warn", "ar": "نموذج ورشة (33) — تحذير", "fr": "Exemple atelier (33) — Avertissement"},{"n": 34, "c": "mand", "ar": "نموذج ورشة (34) — إلزامي ومرور", "fr": "Exemple atelier (34) — Obligation et circulation"},{"n": 35, "c": "warn", "ar": "نموذج ورشة (35) — تحذير", "fr": "Exemple atelier (35) — Avertissement"},{"n": 36, "c": "warn", "ar": "نموذج ورشة (36) — تحذير", "fr": "Exemple atelier (36) — Avertissement"},{"n": 37, "c": "prohib", "ar": "نموذج ورشة (37) — منع", "fr": "Exemple atelier (37) — Interdiction"},{"n": 38, "c": "mand", "ar": "نموذج ورشة (38) — إلزامي ومرور", "fr": "Exemple atelier (38) — Obligation et circulation"},{"n": 39, "c": "prohib", "ar": "نموذج ورشة (39) — منع", "fr": "Exemple atelier (39) — Interdiction"},{"n": 40, "c": "mand", "ar": "نموذج ورشة (40) — إلزامي ومرور", "fr": "Exemple atelier (40) — Obligation et circulation"},{"n": 41, "c": "mand", "ar": "نموذج ورشة (41) — إلزامي ومرور", "fr": "Exemple atelier (41) — Obligation et circulation"},{"n": 42, "c": "warn", "ar": "نموذج ورشة (42) — تحذير", "fr": "Exemple atelier (42) — Avertissement"},{"n": 43, "c": "warn", "ar": "نموذج ورشة (43) — تحذير", "fr": "Exemple atelier (43) — Avertissement"},{"n": 44, "c": "mand", "ar": "نموذج ورشة (44) — إلزامي ومرور", "fr": "Exemple atelier (44) — Obligation et circulation"},{"n": 45, "c": "warn", "ar": "نموذج ورشة (45) — تحذير", "fr": "Exemple atelier (45) — Avertissement"},{"n": 46, "c": "mand", "ar": "نموذج ورشة (46) — إلزامي ومرور", "fr": "Exemple atelier (46) — Obligation et circulation"},{"n": 47, "c": "mand", "ar": "نموذج ورشة (47) — إلزامي ومرور", "fr": "Exemple atelier (47) — Obligation et circulation"},{"n": 48, "c": "warn", "ar": "نموذج ورشة (48) — تحذير", "fr": "Exemple atelier (48) — Avertissement"},{"n": 49, "c": "mand", "ar": "نموذج ورشة (49) — إلزامي ومرور", "fr": "Exemple atelier (49) — Obligation et circulation"},{"n": 50, "c": "mand", "ar": "نموذج ورشة (50) — إلزامي ومرور", "fr": "Exemple atelier (50) — Obligation et circulation"},{"n": 51, "c": "mand", "ar": "نموذج ورشة (51) — إلزامي ومرور", "fr": "Exemple atelier (51) — Obligation et circulation"},{"n": 52, "c": "prohib", "ar": "نموذج ورشة (52) — منع", "fr": "Exemple atelier (52) — Interdiction"},{"n": 53, "c": "warn", "ar": "نموذج ورشة (53) — تحذير", "fr": "Exemple atelier (53) — Avertissement"},{"n": 54, "c": "mand", "ar": "نموذج ورشة (54) — إلزامي ومرور", "fr": "Exemple atelier (54) — Obligation et circulation"},{"n": 55, "c": "warn", "ar": "نموذج ورشة (55) — تحذير", "fr": "Exemple atelier (55) — Avertissement"},{"n": 56, "c": "warn", "ar": "نموذج ورشة (56) — تحذير", "fr": "Exemple atelier (56) — Avertissement"},{"n": 57, "c": "fire", "ar": "نموذج ورشة (57) — إطفاء وحرائق", "fr": "Exemple atelier (57) — Incendie"},{"n": 58, "c": "mand", "ar": "نموذج ورشة (58) — إلزامي ومرور", "fr": "Exemple atelier (58) — Obligation et circulation"},{"n": 59, "c": "evac", "ar": "نموذج ورشة (59) — نجدة وإخلاء", "fr": "Exemple atelier (59) — Secours et évacuation"},{"n": 60, "c": "fire", "ar": "نموذج ورشة (60) — إطفاء وحرائق", "fr": "Exemple atelier (60) — Incendie"},{"n": 61, "c": "warn", "ar": "نموذج ورشة (61) — تحذير", "fr": "Exemple atelier (61) — Avertissement"},{"n": 62, "c": "prohib", "ar": "نموذج ورشة (62) — منع", "fr": "Exemple atelier (62) — Interdiction"},{"n": 63, "c": "prohib", "ar": "نموذج ورشة (63) — منع", "fr": "Exemple atelier (63) — Interdiction"},{"n": 64, "c": "fire", "ar": "نموذج ورشة (64) — إطفاء وحرائق", "fr": "Exemple atelier (64) — Incendie"},{"n": 65, "c": "mand", "ar": "نموذج ورشة (65) — إلزامي ومرور", "fr": "Exemple atelier (65) — Obligation et circulation"},{"n": 66, "c": "prohib", "ar": "نموذج ورشة (66) — منع", "fr": "Exemple atelier (66) — Interdiction"},{"n": 67, "c": "warn", "ar": "نموذج ورشة (67) — تحذير", "fr": "Exemple atelier (67) — Avertissement"},{"n": 68, "c": "warn", "ar": "نموذج ورشة (68) — تحذير", "fr": "Exemple atelier (68) — Avertissement"},{"n": 69, "c": "prohib", "ar": "نموذج ورشة (69) — منع", "fr": "Exemple atelier (69) — Interdiction"},{"n": 70, "c": "warn", "ar": "نموذج ورشة (70) — تحذير", "fr": "Exemple atelier (70) — Avertissement"},{"n": 71, "c": "prohib", "ar": "نموذج ورشة (71) — منع", "fr": "Exemple atelier (71) — Interdiction"},{"n": 72, "c": "warn", "ar": "نموذج ورشة (72) — تحذير", "fr": "Exemple atelier (72) — Avertissement"},{"n": 73, "c": "custom", "ar": "مخرج نجدة درج — معاينة تصميم", "fr": "Sortie escalier — aperçu design"},{"n": 74, "c": "custom", "ar": "محطة غسل العيون Ctpsmart — معاينة", "fr": "Lavage oculaire Ctpsmart — aperçu"},{"n": 75, "c": "custom", "ar": "باب نجدة أحمر — معاينة تصميم", "fr": "Porte de secours rouge — aperçu"},{"n": 76, "c": "custom", "ar": "أسهم اتجاه — معاينة ممر", "fr": "Flèches de direction — aperçu couloir"},{"n": 77, "c": "custom", "ar": "لوحة CTP الشاملة v2.0", "fr": "Panneau CTP complet v2.0"}];

var ATELIER_CAT={boards:["لوحات تعليمات","Consignes"],evac:["نجدة وإخلاء","Secours et évacuation"],fire:["إطفاء وحرائق","Incendie"],warn:["تحذير","Avertissement"],prohib:["منع","Interdiction"],mand:["إلزامي ومرور","Obligation et circulation"],custom:["تصاميم خاصة","Concepts personnalisés"]};
var atelierFilter="all";
function atelierLabel(it){return LANG==="ar"?it.ar:it.fr;}
function renderAtelier(){
 var g=document.getElementById("atelierGrid"); if(!g) return;
 g.innerHTML="";
 var shown=0;
 ATELIER.forEach(function(it){
  var show=atelierFilter==="all"||it.c===atelierFilter; if(show) shown++;
  var d=document.createElement("div"); d.className="atelier-item"; d.style.display=show?"":"none"; d.setAttribute("tabindex","0"); d.setAttribute("role","button");
  var img=document.createElement("img"); img.loading="lazy"; img.src="realisations/real-"+String(it.n).padStart(2,"0")+".jpg"; img.alt=atelierLabel(it);
  var h=document.createElement("h3"); h.textContent=atelierLabel(it);
  var tag=document.createElement("span"); tag.className="tag"; tag.textContent=(LANG==="ar"?ATELIER_CAT[it.c][0]:ATELIER_CAT[it.c][1])+(it.c==="custom"?" — "+(LANG==="ar"?"تصميم خاص":"Design"):(LANG==="ar"?" — ورشة":" — atelier"));
  d.appendChild(img); d.appendChild(h); d.appendChild(tag);
  function open(){ openAtelierLightbox(it); }
  d.addEventListener("click",open);
  d.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
  g.appendChild(d);
 });
 var cnt=document.getElementById("atelierCount");
 if(cnt) cnt.textContent=LANG==="ar"?("المعروض: "+shown+" / 77 صورة"):("Affichés : "+shown+" / 77 photos");
}
function openAtelierLightbox(it){
 var dlg=document.getElementById("atelierDialog"); if(!dlg) return;
 var img=document.getElementById("atelierImg"), t=document.getElementById("atelierTitle"), m=document.getElementById("atelierMeta");
 if(img){img.src="realisations/real-"+String(it.n).padStart(2,"0")+".jpg"; img.alt=atelierLabel(it);}
 if(t) t.textContent=atelierLabel(it);
 if(m) m.textContent=(LANG==="ar"?"صورة مرجعية — نصنع حسب طلبك. للطلب واتساب 0792 40 69 91":"Image de référence — fabrication sur demande. WhatsApp : 0792 40 69 91");
 if(dlg.showModal) dlg.showModal(); else dlg.setAttribute("open","");
}
if(typeof document!=="undefined"){
 document.addEventListener("DOMContentLoaded",function(){
  renderAtelier();
  var f=document.getElementById("atelierFilters");
  if(f) f.addEventListener("click",function(e){
   var b=e.target.closest&&e.target.closest("button[data-a-filter]"); if(!b) return;
   f.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b);});
   atelierFilter=b.getAttribute("data-a-filter"); renderAtelier();
  });
  var dlg=document.getElementById("atelierDialog");
  if(dlg) dlg.addEventListener("click",function(e){
   if((e.target.closest&&e.target.closest("[data-close-atelier]"))||e.target===dlg){ dlg.close?dlg.close():dlg.removeAttribute("open"); }
  });
 });
}

var _atelierWrap=(function(prev){return function(l){prev(l); if(typeof renderAtelier==='function') renderAtelier();}})(setLang);
setLang=_atelierWrap;
function applyI18n(){document.querySelectorAll("[data-ar-label], [data-fr-label]").forEach(function(el){var a=el.getAttribute("data-ar-label"),f=el.getAttribute("data-fr-label");if(a&&f){var v=LANG==="ar"?a:f;el.setAttribute("aria-label",v);if(el.placeholder!==undefined)el.placeholder=v}});document.querySelectorAll("[data-i18n], [data-ar][data-fr]").forEach(function(el){var k=el.getAttribute("data-i18n");var a=el.getAttribute("data-ar");var f=el.getAttribute("data-fr");if(a&&f) el.textContent=(LANG==="ar"?a:f);else if(I18N[LANG][k]) el.textContent=I18N[LANG][k]})}
function val(id){return document.getElementById(id).value.trim()}
function risksSummary(){var out=[];document.querySelectorAll("input[name=risk]:checked").forEach(function(c){out.push(c.value)});return out.join(", ")}
function fabLines(){var rows=[];document.querySelectorAll(".fab-row").forEach(function(r){var sel=r.querySelector(".product-select")||r.querySelector("select");var cb=r.querySelector(".pcode");if(sel&&cb){cb.value=sel.value;cb.checked=!!sel.value;}});document.querySelectorAll(".fab-row").forEach(function(r){var cb=r.querySelector(".pcode");if(!cb||!cb.checked)return;var q=r.querySelector(".qty").value||"1";var m=r.querySelector(".material").value;var v=r.querySelector(".version").value;var d=r.querySelector(".dims").value||"—";rows.push("- "+cb.value+" | "+t("qty")+": "+q+" | "+t("material")+": "+m+" | "+t("version")+": "+v+" | "+t("dims")+": "+d)});return rows}
function buildMsg(kind){
 var lines=[];
 function rv(id){var el=document.getElementById(id);return el?el.value.trim():""}
 if(kind==="study"){
  lines.push("🟢 "+t("studyTitle")+" / Demande d'étude");
  lines.push("الاسم / Nom: "+rv("s_company"));
  lines.push("الهاتف / واتساب / Tél / WhatsApp: "+rv("s_phone"));
  lines.push("الولاية / Wilaya: "+rv("s_wilaya"));
  lines.push("نوع المؤسسة / Type d’établissement: "+rv("s_sitetype"));
  lines.push("عنوان الموقع / Adresse du site: "+(rv("s_address")||"—"));
  lines.push("التاريخ المفضل للزيارة / Date préférée de visite: "+(rv("s_date")||"—"));
 } else {
  lines.push("🟡 "+t("fabTitle")+" / Demande de fabrication");
  lines.push("الاسم / Nom: "+rv("f_company"));
  lines.push("الهاتف / واتساب / Tél / WhatsApp: "+rv("f_phone"));
  lines.push("الولاية / Wilaya: "+rv("f_wilaya"));
  lines.push("نوع المؤسسة / Type d’établissement: "+rv("f_sitetype"));
  lines.push("المنتجات / Produits:");lines=lines.concat(fabLines());
  lines.push("تركيب مطلوب / Pose demandée: "+(document.getElementById("f_install")&&document.getElementById("f_install").checked?"نعم / Oui":"لا / Non"));
  var cbar=rv("f_companyBar"); if(cbar){ lines.push("شريط اسم المؤسسة / Bandeau entreprise: "+cbar+" — "+rv("f_companyPos")); }
  var opts=[]; ["f_customName","f_customLogo","f_customZone","f_customPlan"].forEach(function(id){var el=document.getElementById(id); if(el&&el.checked) opts.push(el.closest("label")?el.closest("label").textContent.trim():id);});
  if(opts.length) lines.push("تخصيص إضافي / Personnalisation: "+opts.join("، "));
  var notes=rv("f_notes"); if(notes) lines.push("ملاحظات التخصيص / Notes: "+notes);
 }
 lines.push("—");
 lines.push(LANG==="ar"?"نتصل بك للتأكيد.":"Nous vous appelons pour confirmer.");
 return lines.join("\n");
}
function validPhone(p){return p.replace(/\D/g,"").length>=8}
function updateFabSummary(){
 var box=document.getElementById("fabSummary");if(!box)return;
 var rows=fabLines();var total=0;
 document.querySelectorAll(".fab-row").forEach(function(r){var cb=r.querySelector(".pcode");if(!cb||!cb.checked)return;total+=parseInt(r.querySelector(".qty").value||"0",10)||0;});
 if(!rows.length){box.textContent=LANG==="ar"?"اختر لافتة واحدة على الأقل — ويمكنك إضافة المزيد.":"Choisissez au moins un panneau — vous pouvez en ajouter d'autres.";if(typeof updateFabPreview==="function")updateFabPreview();return;}
 box.innerHTML="";
 var h=document.createElement("strong");h.textContent=LANG==="ar"?"ملخص الطلب":"Résumé de la commande";box.append(h);
 rows.forEach(function(r){var d=document.createElement("div");d.textContent=r;box.append(d);});
 var foot=document.createElement("div");foot.textContent=(LANG==="ar"?"المجموع التقديري: ":"Total estimé : ")+total;box.append(foot);
 if(typeof updateBasket==="function") updateBasket();
 if(typeof updateFabPreview==="function") updateFabPreview();
}
function filterCatalog(){
 var q=(document.getElementById("catalogSearch")||{}).value||"";q=q.trim().toLowerCase();
 var cat=document.querySelector(".catalog-filters button.on");
 var active=cat?cat.getAttribute("data-filter"):"all";
 var visible=0,total=0;
 document.querySelectorAll("#catalogGrid .prod").forEach(function(card){
  total++;
  var c=card.getAttribute("data-cat")||"";var search=(card.getAttribute("data-search")||"")+" "+card.textContent.toLowerCase();
  var okCat=active==="all"||c===active;
  var okQ=!q||search.indexOf(q)!==-1;
  var pc=PLACE_CATS[placeFilter]; var okPlace=!pc||pc.indexOf(c)!==-1;
  var show=okCat&&okPlace&&okQ;card.style.display=show?"":"none";if(show)visible++;
 });
 var note=document.getElementById("placeNote");
 if(note){ note.textContent = placeFilter==="all" ? "" : (LANG==="ar" ? "تصفية مقترحة: نعرض الفئات الأكثر شيوعًا لهذا النوع — اختر «الكل» لعرض كل اللافتات الـ 69." : "Filtre indicatif : cat\u00E9gories les plus courantes pour ce type \u2014 choisissez \u00AB Tous \u00BB pour afficher les 69 panneaux."); }
 var count=document.getElementById("catalogCount");
 if(count)count.textContent=LANG==="ar" ? ("المعروض: "+visible+" / "+total+" نموذجًا") : ("Affichés : "+visible+" / "+total+" modèles");
 var empty=document.getElementById('catalogEmpty'); if(empty){empty.hidden=visible>0; var reset=document.getElementById('catalogReset'); if(reset){reset.setAttribute('data-ar','عرض الكل'); reset.setAttribute('data-fr','Afficher tout'); reset.textContent=LANG==='ar'?'عرض الكل':'Afficher tout'} var et=document.getElementById('catalogEmptyText'); if(et){et.textContent=LANG==='ar'?'لا توجد نتائج — جرّب رمزًا آخر (مثال P002)':'Aucun résultat — essayez un autre code (ex. P002)'} }
}
function applyPack(key){
 var pack=PACKS[key]; if(!pack) return;
 var wrap=document.getElementById("fabLines"); if(!wrap) return;
 function resetRow(row){row.querySelectorAll("[id]").forEach(function(el){el.removeAttribute("id")});row.querySelectorAll("label[for]").forEach(function(l){l.removeAttribute("for")});var cb=row.querySelector(".pcode");if(cb){cb.value="";cb.checked=false;}}
 pack.forEach(function(item){
  var row=Array.prototype.find.call(wrap.querySelectorAll(".fab-row"),function(r){return !r.querySelector(".pcode").checked;});
  if(!row){row=wrap.querySelector(".fab-row").cloneNode(true);resetRow(row);wrap.appendChild(row);}

  var sel=row.querySelector(".product-select")||row.querySelector("select");
  var found="";
  for(var j=0;j<sel.options.length;j++){ if(sel.options[j].value.indexOf(item.code)===0){found=sel.options[j].value; break;} }
  if(found) sel.value=found;
  var q=row.querySelector(".qty"); if(q) q.value=String(item.qty);
  var m=row.querySelector(".material");
  if(m){ for(var a=0;a<m.options.length;a++){ if(m.options[a].value===item.mat){ m.selectedIndex=a; break; } } }
  var v=row.querySelector(".version"); if(v) v.selectedIndex=0;
  var d=row.querySelector(".dims"); if(d) d.value=dimsFor(catFor(item.code),"m");
  [sel,q,m,v,d].forEach(function(el){ if(!el) return; var ev; try{ev=new Event("change",{bubbles:true})}catch(e){ev=document.createEvent("Event");ev.initEvent("change",true,false)} el.dispatchEvent(ev); });
 });
 wrap.querySelectorAll(".fab-remove").forEach(function(b){b.disabled=wrap.querySelectorAll(".fab-row").length<=1;});
 if(typeof updateFabSummary==="function") updateFabSummary();
 if(typeof updateBasket==="function") updateBasket();
 var fab=document.getElementById("fab"); if(fab) fab.scrollIntoView({behavior:"smooth"});
 var sum=document.getElementById("fabSummary"); if(sum) sum.scrollIntoView({behavior:"smooth",block:"center"});
}
var currentSignCode="";
function companyInputs(){return ["catalogCompanyBar","f_companyBar","customCompanySign"].map(function(id){return document.getElementById(id)}).filter(Boolean)}
function companyNameValue(){var list=companyInputs();for(var i=0;i<list.length;i++){var v=(list[i].value||"").trim();if(v)return v} return ""}
function companyIsLeft(){
 var sel=document.querySelector('input[name="customPosSign"]:checked');
 if(sel)return sel.value.indexOf("يسار")===0;
 var f=document.getElementById("f_companyPos");
 if(f&&f.value.indexOf("يسار")===0)return true;
 if(f&&(f.value.indexOf("يمين")===0))return false;
 var c=document.getElementById("catalogCompanyPos");
 if(c)return c.value.indexOf("يسار")===0;
 return false;
}
function syncCompanyUI(val,isLeft){
 companyInputs().forEach(function(el){if(el.value!==val)el.value=val});
 var f=document.getElementById("f_companyPos");
 if(f){var want=isLeft?"يسار / Gauche":"يمين / Droite";for(var i=0;i<f.options.length;i++){if(f.options[i].value===want){f.selectedIndex=i;break}}}
 var c=document.getElementById("catalogCompanyPos");
 if(c){var want2=isLeft?"يسار / Gauche":"يمين / Droite";for(var j=0;j<c.options.length;j++){if(c.options[j].value===want2){c.selectedIndex=j;break}}}
 document.querySelectorAll('input[name="customPosSign"]').forEach(function(r){r.checked=(r.value.indexOf("يسار")===0)===isLeft});
}
function setCompanyBar(dir){
 var val=(dir||"").trim();
 var isLeft=companyIsLeft();
 syncCompanyUI(val,isLeft);
 applyCompanyBars(val,isLeft);
}
function applyCompanyBars(val,isLeft){
 var bar=document.getElementById("signCompanyBar");
 var txt=document.getElementById("signCompanyText");
 if(bar&&txt){txt.textContent=val;bar.style.display=val?"block":"none";bar.classList.toggle("left",isLeft);bar.classList.toggle("right",!isLeft);bar.setAttribute("dir","auto")}
 document.querySelectorAll(".cat-bar").forEach(function(b){
  var sp=b.querySelector("span")||b;
  sp.textContent=val;
  b.style.display=val?"block":"none";
  b.classList.toggle("left",isLeft);
  b.classList.toggle("right",!isLeft);
  b.setAttribute("dir","auto");
 });
 if(typeof updateFabPreview==="function") updateFabPreview();
}
function updateSignPreview(){var val=companyNameValue();applyCompanyBars(val,companyIsLeft())}
function codeToImg(code){if(!code)return "";return "catalogue-images/"+String(code).replace("+","plus")+".jpg"}
function updateFabPreview(){
 var grid=document.getElementById("fabPreviewGrid");
 var empty=document.getElementById("fabPreviewEmpty");
 var dl=document.getElementById("fabPreviewDownload");
 if(!grid||!empty) return;
 var val=companyNameValue();
 var isLeft=companyIsLeft();
 var items=[];
 document.querySelectorAll(".fab-row").forEach(function(r){
  var sel=r.querySelector(".product-select")||r.querySelector("select");
  var cb=r.querySelector(".pcode");
  if(sel&&cb){cb.value=sel.value;cb.checked=!!sel.value}
  if(!cb||!cb.checked)return;
  var full=cb.value||"";
  var code=full.split(" ")[0]||"";
  if(!code)return;
  var q=r.querySelector(".qty")?r.querySelector(".qty").value||"1":"1";
  var m=r.querySelector(".material")?r.querySelector(".material").value:"";
  items.push({code:code,img:codeToImg(code),qty:q,mat:m,full:full});
 });
 grid.textContent="";
 empty.style.display=items.length?"none":"block";
 if(dl) dl.disabled=!items.length;
 items.forEach(function(it){
  var card=document.createElement("div");card.className="fab-prev-item";
  var media=document.createElement("div");media.className="fab-prev-media";
  var bar=document.createElement("div");bar.className="company-bar fab-bar "+(isLeft?"left":"right");bar.setAttribute("dir","auto");bar.style.display=val?"block":"none";
  var sp=document.createElement("span");sp.textContent=val;bar.appendChild(sp);
  media.appendChild(bar);
  var img=document.createElement("img");img.src=it.img;img.alt=it.code;img.loading="lazy";
  media.appendChild(img);
  card.appendChild(media);
  var cap=document.createElement("p");cap.textContent=it.code+" x "+it.qty+(it.mat?" - "+it.mat:"");
  card.appendChild(cap);
  grid.appendChild(card);
 });
 if(items.length&&currentSignCode===""){currentSignCode=items[0].code}
}
function downloadSignPreview(code,imgSrc){
 var name=companyNameValue();
 var isLeft=companyIsLeft();
 var img=new Image();
 img.crossOrigin="anonymous";
 img.onload=function(){
  var W=1200,barH=140,H=barH+W;
  var cv=document.createElement("canvas");cv.width=W;cv.height=H;
  var ctx=cv.getContext("2d");
  ctx.fillStyle="#ffffff";ctx.fillRect(0,0,W,H);
  if(name){
   ctx.fillStyle="#0b6b3a";ctx.fillRect(0,0,W,barH);
   ctx.fillStyle="#ffffff";ctx.font="700 52px Cairo, Inter, Tahoma, sans-serif";
   ctx.textBaseline="middle";
   try{ctx.direction="auto"}catch(e){}
   ctx.save();
   if(isLeft){ctx.textAlign="left";ctx.fillText(name,36,barH/2)}
   else{ctx.textAlign="right";ctx.fillText(name,W-36,barH/2)}
   ctx.restore();
  }
  ctx.drawImage(img,0,barH,W,W);
  cv.toBlob(function(blob){
   if(!blob)return;
   var url=URL.createObjectURL(blob);
   var a=document.createElement("a");a.href=url;a.download=(code||"apercu")+"_apercu.png";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},2000);
  },"image/png");
 };
 img.onerror=function(){alert(LANG==="ar"?"تعذّر تحميل المعاينة. جرب مرة أخرى.":"Aperçu impossible à charger. Réessayez.")};
 img.src=imgSrc;
}
function initCatalogBars(){
 document.querySelectorAll("#catalogGrid .prod").forEach(function(card){
  if(card.querySelector(".cat-bar"))return;
  var img=card.querySelector("img");
  if(!img)return;
  var wrap=document.createElement("div");wrap.className="prod-media";
  var bar=document.createElement("div");bar.className="company-bar cat-bar right";bar.setAttribute("dir","auto");
  var sp=document.createElement("span");sp.className="cat-bar-text";bar.appendChild(sp);
  wrap.appendChild(bar);
  card.insertBefore(wrap,img);
  wrap.appendChild(img);
 });
}
document.addEventListener("DOMContentLoaded",function(){
 document.querySelectorAll("[data-lang-btn]").forEach(function(b){b.addEventListener("click",function(){setLang(b.getAttribute("data-lang-btn"));updateFabSummary();filterCatalog();})});setLang((function(){try{return localStorage.getItem('lang')||'ar'}catch(e){return 'ar'}})());
 var fabLinesEl=document.getElementById("fabLines");
 function resetFabRow(row){if(!row)return;row.querySelectorAll("[id]").forEach(function(el){el.removeAttribute("id")});row.querySelectorAll("label[for]").forEach(function(l){l.removeAttribute("for")});var sel=row.querySelector(".product-select")||row.querySelector("select"),q=row.querySelector(".qty"),m=row.querySelector(".material"),v=row.querySelector(".version"),d=row.querySelector(".dims"),cb=row.querySelector(".pcode");if(sel)sel.selectedIndex=0;if(q)q.value="1";if(m)m.selectedIndex=0;if(v)v.selectedIndex=0;if(d)d.value="";if(cb){cb.value="";cb.checked=false}}
 function refreshFabButtons(){var rows=document.querySelectorAll(".fab-row");rows.forEach(function(r){var b=r.querySelector(".fab-remove");if(b)b.disabled=rows.length<=1})}
 if(fabLinesEl){fabLinesEl.addEventListener("change",updateFabSummary);fabLinesEl.addEventListener("input",updateFabSummary);fabLinesEl.addEventListener("click",function(ev){var rem=ev.target.closest?ev.target.closest(".fab-remove"):null;if(rem){var rows=fabLinesEl.querySelectorAll(".fab-row");if(rows.length>1){rem.closest(".fab-row").remove();refreshFabButtons();updateFabSummary()}return}});var addBtn=document.getElementById("fabAdd");if(addBtn){addBtn.addEventListener("click",function(){var first=fabLinesEl.querySelector(".fab-row");if(!first)return;var clone=first.cloneNode(true);resetFabRow(clone);fabLinesEl.appendChild(clone);refreshFabButtons();updateFabSummary();var sel=clone.querySelector(".product-select")||clone.querySelector("select");if(sel)sel.focus()})}refreshFabButtons();updateFabSummary();}
 var search=document.getElementById("catalogSearch");
 if(search){search.addEventListener("input",filterCatalog);}
 document.querySelectorAll(".catalog-filters button").forEach(function(b){b.addEventListener("click",function(){document.querySelectorAll(".catalog-filters button").forEach(function(x){x.classList.toggle("on",x===b)});filterCatalog();});});
 document.querySelectorAll(".place-chip").forEach(function(b){b.addEventListener("click",function(){
   document.querySelectorAll(".place-chip").forEach(function(x){x.classList.toggle("on",x===b)});
   placeFilter=b.getAttribute("data-place")||"all";
   var st=document.getElementById("s_sitetype"); if(st&&typeof PLACE_STUDY[placeFilter]!=="undefined"&&st.options[PLACE_STUDY[placeFilter]]) st.selectedIndex=PLACE_STUDY[placeFilter];
   filterCatalog();
 });});

 // --- catalogue: choose buttons + sign detail (zoom) ---
 function chooseSign(code, opts){
  var wrap=document.getElementById('fabLines'); if(!wrap) return;
  var row=Array.prototype.find.call(wrap.querySelectorAll('.fab-row'),function(r){return !r.querySelector('.pcode').checked;});
  if(!row){row=wrap.querySelector('.fab-row').cloneNode(true);resetFabRow(row);wrap.appendChild(row);}
  var sel=row.querySelector('.product-select')||row.querySelector('select');
  var op=Array.prototype.find.call(sel.options,function(o){return o.value.indexOf(code)===0;}); if(!op)return;
  sel.value=op.value;
  opts=opts||{material:'PVC',qty:1,size:'m',cat:catFor(code)};
  row.querySelector('.qty').value=String(Math.max(1,Math.min(999,opts.qty||1)));
  row.querySelector('.material').value=opts.material||'PVC';
  row.querySelector('.version').selectedIndex=opts.material==='Plexig + LED'?1:0;
  row.querySelector('.dims').value=dimsFor(opts.cat||catFor(code),opts.size||'m');
  sel.dispatchEvent(new Event('change',{bubbles:true}));
  refreshFabButtons();updateFabSummary();updateBasket();
  var fab=document.getElementById('fab'); if(fab){ fab.scrollIntoView({behavior:'smooth'}); var s0=document.querySelector('.fab-row select'); if(s0){ try{s0.focus({preventScroll:true})}catch(e){} } }
 }
 function makeMiniControls(card){
  var wrap=document.createElement("div"); wrap.className="order-mini";
  function spanLbl(ar,fr){var s=document.createElement("span"); s.setAttribute("data-ar",ar); s.setAttribute("data-fr",fr); s.textContent=LANG==="ar"?ar:fr; return s;}
  function opt(v,ar,fr){var o=document.createElement("option"); o.value=v; o.setAttribute("data-ar",ar); o.setAttribute("data-fr",fr); o.textContent=LANG==="ar"?ar:fr; return o;}
  var d1=document.createElement("div"); var l1=document.createElement("label"); l1.appendChild(spanLbl("المقاس","Dimension"));
  var sz=document.createElement("select"); sz.className="mini-size";
  sz.appendChild(opt("s","صغير","Petit")); sz.appendChild(opt("m","متوسط","Moyen")); sz.appendChild(opt("l","كبير","Grand")); sz.value="m";
  l1.appendChild(sz); d1.appendChild(l1); wrap.appendChild(d1);
  var d2=document.createElement("div"); var l2=document.createElement("label"); l2.appendChild(spanLbl("الخامة","Mati\u00E8re"));
  var mt=document.createElement("select"); mt.className="mini-material";
  ["PVC","Alu Dibond","Plexig + LED"].forEach(function(v){var o=document.createElement("option"); o.value=v; o.textContent=v; mt.appendChild(o);});
  l2.appendChild(mt); d2.appendChild(l2); wrap.appendChild(d2);
  var d3=document.createElement("div"); var l3=document.createElement("label"); l3.appendChild(spanLbl("الكمية","Quantit\u00E9"));
  var row=document.createElement("div"); row.className="mini-qty";
  var minus=document.createElement("button"); minus.type="button"; minus.textContent="\u2212"; minus.setAttribute("aria-label","-");
  var val=document.createElement("span"); val.className="mini-qty-val"; val.textContent="1";
  var plus=document.createElement("button"); plus.type="button"; plus.textContent="+"; plus.setAttribute("aria-label","+");
  minus.addEventListener("click",function(){var n=parseInt(val.textContent,10)||1; val.textContent=String(Math.max(1,n-1));});
  plus.addEventListener("click",function(){var n=parseInt(val.textContent,10)||1; val.textContent=String(Math.min(999,n+1));});
  row.appendChild(minus); row.appendChild(val); row.appendChild(plus); d3.appendChild(l3); d3.appendChild(row); wrap.appendChild(d3);
  return wrap;
 }
 function makeChooseButton(code){
  var b=document.createElement('button'); b.type='button'; b.className='choose-btn'; b.setAttribute('data-ar','اختر هذه اللافتة واطلبها'); b.setAttribute('data-fr','Choisir et commander ce panneau'); b.setAttribute('data-code',code); b.textContent=LANG==='ar'?'اختر هذه اللافتة واطلبها':'Choisir et commander ce panneau'; return b;
 }
 function injectChooseButtons(){
  document.querySelectorAll('#catalogGrid .prod').forEach(function(card){
   if(card.querySelector('.choose-btn')) return;
   var code=card.getAttribute('data-code'); if(!code) return;
   var bd=card.querySelector('.bd'); if(bd){ if(!bd.querySelector('.order-mini')) bd.appendChild(makeMiniControls(card)); bd.appendChild(makeChooseButton(code)); }
  });
 }
 initCatalogBars();
 injectChooseButtons();
 updateSignPreview();
 document.querySelectorAll("[data-pack]").forEach(function(b){b.addEventListener("click",function(){applyPack(b.getAttribute("data-pack"));});});
 function bindCompanyField(el){ if(!el) return; el.addEventListener("input",function(){ setCompanyBar(el.value); }); }
 bindCompanyField(document.getElementById("catalogCompanyBar"));
 bindCompanyField(document.getElementById("f_companyBar"));
 bindCompanyField(document.getElementById("customCompanySign"));
 var catPos=document.getElementById("catalogCompanyPos");
 if(catPos) catPos.addEventListener("change",function(){ syncCompanyUI(companyNameValue(), catPos.value.indexOf("يسار")===0); applyCompanyBars(companyNameValue(), catPos.value.indexOf("يسار")===0); });
 document.querySelectorAll('input[name="customPosSign"]').forEach(function(r){r.addEventListener("change",updateSignPreview);});
 var fPos=document.getElementById("f_companyPos");
 if(fPos) fPos.addEventListener("change",function(){ syncCompanyUI(companyNameValue(), fPos.value.indexOf("يسار")===0); applyCompanyBars(companyNameValue(), fPos.value.indexOf("يسار")===0); });
 var dlBtn=document.getElementById("signPreviewDownload");
 if(dlBtn) dlBtn.addEventListener("click",function(){ var big=document.getElementById("signBigImg"); var code=currentSignCode||""; downloadSignPreview(code, big?big.src:codeToImg(code)); });
 var fabDl=document.getElementById("fabPreviewDownload");
 if(fabDl) fabDl.addEventListener("click",function(){ var items=document.querySelectorAll("#fabPreviewGrid .fab-prev-item img"); if(items.length) downloadSignPreview(currentSignCode, items[0].src); });
 updateSignPreview();
 // reset button
 var resetBtn=document.getElementById('catalogReset');
 if(resetBtn){ resetBtn.addEventListener('click', function(){
   var s=document.getElementById('catalogSearch'); if(s) s.value='';
   document.querySelectorAll('.catalog-filters button').forEach(function(x){ x.classList.toggle('on', x.getAttribute('data-filter')==='all'); });
   filterCatalog();
 }); }
 // sign detail dialog
 var signDlg=document.getElementById('signDialog');
 document.addEventListener('click', function(e){
  var ch=e.target.closest && e.target.closest('.choose-btn');
  if(ch){ var cc=ch.getAttribute('data-code'); if(cc) currentSignCode=cc; syncCompanyUI(companyNameValue(), companyIsLeft()); if(signDlg && signDlg.open){ signDlg.close(); }
   var card4=ch.closest?ch.closest('.prod'):null; var opts=null;
   if(card4){ var sz2=card4.querySelector('.mini-size'), mt2=card4.querySelector('.mini-material'), qv2=card4.querySelector('.mini-qty-val');
     opts={size:sz2?sz2.value:'m', material:mt2?mt2.value:'PVC', qty:qv2?parseInt(qv2.textContent,10)||1:1, cat:card4.getAttribute('data-cat')||''}; }
   chooseSign(cc, opts); return; }
  var img=e.target.closest && e.target.closest('#catalogGrid .prod img');
  if(img && signDlg){
   var card=img.closest('.prod'); if(!card) return;
   var code=card.getAttribute('data-code')||'';
   currentSignCode=code;
   var titleEl=card.querySelector('h3'); var title=titleEl ? titleEl.textContent : code;
   var big=signDlg.querySelector('#signBigImg'); if(big){ big.src=img.src; big.alt=img.alt; }
   var ttl=signDlg.querySelector('#signTitle'); if(ttl) ttl.textContent=code + ' — ' + title;
   var cb=signDlg.querySelector('.choose-btn'); if(cb){ cb.setAttribute('data-code',code); cb.textContent=LANG==='ar'?'اختر هذه اللافتة واطلبها':'Choisir et commander ce panneau'; }
   var pop=signDlg.querySelector('#signDesc'); if(pop){ var p=card.querySelector('p'); pop.textContent=p?p.textContent:''; }
   syncCompanyUI(companyNameValue(), companyIsLeft()); updateSignPreview();
   if(signDlg.showModal) signDlg.showModal();
  }
 });
 // --- basket + unified order dialog (direct / visit) ---
 var orderMode="direct";
 function setOrderMode(m){
  orderMode=m;
  document.querySelectorAll(".order-tab").forEach(function(x){x.classList.toggle("active",x.getAttribute("data-order-mode")===m);});
  var goFab=document.getElementById("orderGoFab"), goStudy=document.getElementById("orderGoStudy"), sum=document.getElementById("orderSummary");
  if(goFab) goFab.hidden = m!=="direct";
  if(goStudy) goStudy.hidden = m!=="visit";
  if(sum){
   if(m==="visit"){ sum.textContent = LANG==="ar" ? "طلب زيارة ودراسة: نعاين موقعك ونعطيك قائمة اللافتات ومواضعها. الدراسة اختيارية — يمكنك أيضًا الطلب مباشرة." : "Visite et \u00E9tude : visite du site, liste des panneaux et plan de pose. \u00C9tude optionnelle \u2014 commande directe possible \u00E9galement."; }
   else{
     var lines = typeof fabLines==="function" ? fabLines() : [];
     sum.textContent = lines.length ? ((LANG==="ar"?"ملخص اختيارك:":"Votre s\u00E9lection :")+"\n"+lines.join("\n")) : (LANG==="ar"?"لم تختر لافتات بعد — يمكنك طلب زيارة ودراسة أولًا.":"Aucun panneau choisi \u2014 vous pouvez d'abord demander une visite.");
   }
  }
 }
 var orderDlg=document.getElementById("orderDialog");
 function openOrderDlg(){ setOrderMode(orderMode||"direct"); if(orderDlg){ if(orderDlg.showModal) orderDlg.showModal(); else orderDlg.setAttribute("open",""); } }
 var rev=document.getElementById("basketReview"); if(rev) rev.addEventListener("click", openOrderDlg);
 document.querySelectorAll(".order-tab").forEach(function(b){b.addEventListener("click",function(){setOrderMode(b.getAttribute("data-order-mode"));});});
 if(orderDlg){
  orderDlg.addEventListener("click",function(e){
   if(e.target.closest&&e.target.closest("[data-close-order]")){ orderDlg.close?orderDlg.close():orderDlg.removeAttribute("open"); return; }
   if(e.target===orderDlg){ orderDlg.close?orderDlg.close():orderDlg.removeAttribute("open"); return; }
   var a=e.target.closest&&e.target.closest("#orderGoFab,#orderGoStudy");
   if(a){ orderDlg.close?orderDlg.close():orderDlg.removeAttribute("open"); }
  });
 }
 if(typeof updateBasket==="function") updateBasket();
 filterCatalog();
});
