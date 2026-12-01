// ====== CONFIRMED CONTACT — Guelloula Redha, Médéa (see README.md) ======
// Activity: صنع اللافتات الضوئية، لوحات إشهارية و ملصقات — CNRC 105513
var WHATSAPP_NUMBER = "213792406991"; // without + or 00
var CONTACT_EMAIL = "rguelloula@gmail.com";
// ===========================================================================

var I18N = {
 ar: {
  studyTitle:"طلب دراسة", fabTitle:"طلب صناعة لافتات",
  waStudy:"إرسال عبر واتساب — دراسة", waFab:"إرسال عبر واتساب — صناعة",
  mailStudy:"أو بالبريد", success:"تم تجهيز طلبك. نُسخ الملخص وسيُفتح واتساب/البريد للإرسال. لا التزام سعري قبل المعاينة.",
  errReq:"املأ الاسم والهاتف على الأقل.",
  errPhone:"رقم الهاتف غير صحيح (8 أرقام على الأقل).",
  errFab:"اختر منتجًا واحدًا على الأقل للصناعة.",
  product:"المنتج", qty:"الكمية", material:"الخامة", version:"النسخة", dims:"المقاس المقترح (يُؤكد بعد المعاينة)"
 },
 fr: {
  studyTitle:"Demande d'étude", fabTitle:"Demande de fabrication",
  waStudy:"Envoyer via WhatsApp — Étude", waFab:"Envoyer via WhatsApp — Fabrication",
  mailStudy:"ou par e-mail", success:"Demande prête. Résumé copié, WhatsApp/e-mail va s'ouvrir. Aucun prix avant visite.",
  errReq:"Remplissez nom et téléphone au minimum.",
  errPhone:"Numéro invalide (8 chiffres min.).",
  errFab:"Choisissez au moins un produit.",
  product:"Produit", qty:"Qté", material:"Matière", version:"Version", dims:"Dimension proposée (confirmée après visite)"
 }
};
var LANG="ar";
function t(k){return I18N[LANG][k]||k}
function currentLang(){return LANG}
function setLang(l){LANG=l;document.documentElement.lang=l;document.documentElement.dir=(l==="ar"?"rtl":"ltr");document.querySelectorAll("[data-lang-btn]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-lang-btn")===l)});applyI18n()}
function applyI18n(){document.querySelectorAll("[data-i18n]").forEach(function(el){var k=el.getAttribute("data-i18n");var a=el.getAttribute("data-ar");var f=el.getAttribute("data-fr");if(a&&f) el.textContent=(LANG==="ar"?a:f);else if(I18N[LANG][k]) el.textContent=I18N[LANG][k]})}
function val(id){return document.getElementById(id).value.trim()}
function risksSummary(){var out=[];document.querySelectorAll("input[name=risk]:checked").forEach(function(c){out.push(c.value)});return out.join(", ")}
function fabLines(){var rows=[];document.querySelectorAll(".fab-row").forEach(function(r){var cb=r.querySelector(".pcode");if(!cb.checked)return;var q=r.querySelector(".qty").value||"1";var m=r.querySelector(".material").value;var v=r.querySelector(".version").value;var d=r.querySelector(".dims").value||"—";rows.push("- "+cb.value+" | "+t("qty")+": "+q+" | "+t("material")+": "+m+" | "+t("version")+": "+v+" | "+t("dims")+": "+d)});return rows}
function buildMsg(kind){
 var lines=[];
 if(kind==="study"){
  lines.push("🟢 "+t("studyTitle")+" / Demande d'étude");
  lines.push((t("product")==="المنتج"?"الشركة/الاسم":"Entreprise/Nom")+": "+val("s_company"));
  lines.push("المسؤول / Contact: "+val("s_contact"));
  lines.push("الهاتف / Tél: "+val("s_phone"));
  lines.push("البريد / Email: "+val("s_email"));
  lines.push("الولاية / Wilaya: "+val("s_wilaya")+" — البلدية / Commune: "+val("s_commune"));
  lines.push("نوع الموقع / Type de site: "+val("s_sitetype"));
  lines.push("المخاطر / Risques: "+(risksSummary()||"—"));
  lines.push("العدد التقديري / Nombre estimé: "+(val("s_count")||"—"));
  lines.push("تاريخ المعاينة / Date de visite: "+(val("s_date")||"—"));
  lines.push("ملاحظات / Notes: "+(val("s_notes")||"—"));
 } else {
  lines.push("🟡 "+t("fabTitle")+" / Demande de fabrication");
  lines.push("الشركة/الاسم / Entreprise/Nom: "+val("f_company"));
  lines.push("المسؤول / Contact: "+val("f_contact"));
  lines.push("الهاتف / Tél: "+val("f_phone"));
  lines.push("البريد / Email: "+val("f_email"));
  lines.push("الولاية / Wilaya: "+val("f_wilaya")+" — البلدية / Commune: "+val("f_commune"));
  lines.push("المنتجات / Produits:");lines=lines.concat(fabLines());
  lines.push("تركيب مطلوب / Pose demandée: "+(document.getElementById("f_install").checked?"نعم / Oui":"لا / Non"));
  lines.push("ملاحظات / Notes: "+(val("f_notes")||"—"));
 }
 lines.push("—");
 lines.push(LANG==="ar"?"الصور توضيحية. المقاس والخامة والتغذية تثبت بعد معاينة الموقع. لا سعر قبل المعاينة.":"Photos illustratives. Dimension/matière/alimentation fixées après visite. Aucun prix avant visite.");
 return lines.join("\n");
}
function validPhone(p){return p.replace(/\D/g,"").length>=8}
function submitForm(kind,e){
 e.preventDefault();
 var pfx=kind==="study"?"s_":"f_";
 var name=val(pfx+"company"), phone=val(pfx+"phone");
 var box=document.getElementById(pfx+"err");box.textContent="";
 if(!name||!phone){box.textContent=t("errReq");return false}
 if(!validPhone(phone)){box.textContent=t("errPhone");return false}
 if(kind==="fab"&&fabLines().length===0){box.textContent=t("errFab");return false}
 var msg=buildMsg(kind);
 try{navigator.clipboard.writeText(msg)}catch(_){}
 var ok=document.getElementById(pfx+"ok");ok.textContent=t("success");
 var waUrl="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg);
 window.open(waUrl,"_blank");
 var mail="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent(kind==="study"?"Demande d'étude / طلب دراسة":"Demande de fabrication / طلب صناعة")+"&body="+encodeURIComponent(msg);
 var mailEl=document.getElementById(pfx+"mail"); if(mailEl) mailEl.href=mail;
 return false;
}
document.addEventListener("DOMContentLoaded",function(){
 document.querySelectorAll("[data-lang-btn]").forEach(function(b){b.addEventListener("click",function(){setLang(b.getAttribute("data-lang-btn"))})});
 var s=document.getElementById("formStudy");if(s)s.addEventListener("submit",function(e){submitForm("study",e)});
 var f=document.getElementById("formFab");if(f)f.addEventListener("submit",function(e){submitForm("fab",e)});
 setLang("ar");
});
