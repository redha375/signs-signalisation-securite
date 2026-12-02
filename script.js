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
  product:"المنتج", qty:"الكمية", material:"الخامة", version:"النسخة", dims:"المقاس المطلوب (سم)"
 },
 fr: {
  studyTitle:"Demande d'étude", fabTitle:"Demande de fabrication",
  waStudy:"Envoyer via WhatsApp — Étude", waFab:"Envoyer via WhatsApp — Fabrication",
  mailStudy:"ou par e-mail", success:"Demande prête. Conservez votre référence pour suivre la commande.",
  errReq:"Remplissez nom et téléphone au minimum.",
  errPhone:"Numéro invalide (8 chiffres min.).",
  errFab:"Choisissez au moins un panneau.",
  product:"Produit", qty:"Qté", material:"Matière", version:"Version", dims:"Dimension demandée (cm)"
 }
};
var LANG="ar";
function t(k){return I18N[LANG][k]||k}
function currentLang(){return LANG}
function setLang(l){LANG=l;try{localStorage.setItem('lang',l)}catch(e){}document.documentElement.lang=l;document.documentElement.dir=(l==="ar"?"rtl":"ltr");document.querySelectorAll("[data-lang-btn]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-lang-btn")===l)});applyI18n()}
function applyI18n(){document.querySelectorAll("[data-ar-label], [data-fr-label]").forEach(function(el){var a=el.getAttribute("data-ar-label"),f=el.getAttribute("data-fr-label");if(a&&f){var v=LANG==="ar"?a:f;el.setAttribute("aria-label",v);if(el.placeholder!==undefined)el.placeholder=v}});document.querySelectorAll("[data-i18n], [data-ar][data-fr]").forEach(function(el){var k=el.getAttribute("data-i18n");var a=el.getAttribute("data-ar");var f=el.getAttribute("data-fr");if(a&&f) el.textContent=(LANG==="ar"?a:f);else if(I18N[LANG][k]) el.textContent=I18N[LANG][k]})}
function val(id){return document.getElementById(id).value.trim()}
function risksSummary(){var out=[];document.querySelectorAll("input[name=risk]:checked").forEach(function(c){out.push(c.value)});return out.join(", ")}
function fabLines(){var rows=[];document.querySelectorAll(".fab-row").forEach(function(r){var sel=r.querySelector(".product-select")||r.querySelector("select");var cb=r.querySelector(".pcode");if(sel&&cb){cb.value=sel.value;cb.checked=!!sel.value;}});document.querySelectorAll(".fab-row").forEach(function(r){var cb=r.querySelector(".pcode");if(!cb||!cb.checked)return;var q=r.querySelector(".qty").value||"1";var m=r.querySelector(".material").value;var v=r.querySelector(".version").value;var d=r.querySelector(".dims").value||"—";rows.push("- "+cb.value+" | "+t("qty")+": "+q+" | "+t("material")+": "+m+" | "+t("version")+": "+v+" | "+t("dims")+": "+d)});return rows}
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
 lines.push(LANG==="ar"?"تُؤكَّد الخامة والمقاس والسعر عند تأكيد الطلب.":"La matière, la dimension et le prix sont confirmés à la validation de la commande.");
 return lines.join("\n");
}
function validPhone(p){return p.replace(/\D/g,"").length>=8}
function updateFabSummary(){
 var box=document.getElementById("fabSummary");if(!box)return;
 var rows=fabLines();var total=0;
 document.querySelectorAll(".fab-row").forEach(function(r){var cb=r.querySelector(".pcode");if(!cb||!cb.checked)return;total+=parseInt(r.querySelector(".qty").value||"0",10)||0;});
 if(!rows.length){box.textContent=LANG==="ar"?"اختر لافتة واحدة على الأقل — ويمكنك إضافة المزيد.":"Choisissez au moins un panneau — vous pouvez en ajouter d'autres.";return;}
 box.innerHTML="";
 var h=document.createElement("strong");h.textContent=LANG==="ar"?"ملخص الطلب":"Résumé de la commande";box.append(h);
 rows.forEach(function(r){var d=document.createElement("div");d.textContent=r;box.append(d);});
 var foot=document.createElement("div");foot.textContent=(LANG==="ar"?"المجموع التقديري: ":"Total estimé : ")+total;box.append(foot);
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
  var show=okCat&&okQ;card.style.display=show?"":"none";if(show)visible++;
 });
 var count=document.getElementById("catalogCount");
 if(count)count.textContent=LANG==="ar" ? ("المعروض: "+visible+" / "+total+" نموذجًا") : ("Affichés : "+visible+" / "+total+" modèles");
 var empty=document.getElementById('catalogEmpty'); if(empty){empty.hidden=visible>0; var reset=document.getElementById('catalogReset'); if(reset){reset.setAttribute('data-ar','عرض الكل'); reset.setAttribute('data-fr','Afficher tout'); reset.textContent=LANG==='ar'?'عرض الكل':'Afficher tout'} var et=document.getElementById('catalogEmptyText'); if(et){et.textContent=LANG==='ar'?'لا توجد نتائج — جرّب رمزًا آخر (مثال P002)':'Aucun résultat — essayez un autre code (ex. P002)'} }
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

 // --- catalogue: choose buttons + sign detail (zoom) ---
 function chooseSign(code){
  var rows=document.querySelectorAll('.fab-row'); if(!rows.length) return;
  var done=false;
  for(var i=0;i<rows.length;i++){
   var sel=rows[i].querySelector('.product-select')||rows[i].querySelector('select');
   if(!sel) continue;
   var val='';
   for(var j=0;j<sel.options.length;j++){ if(sel.options[j].value.indexOf(code)===0){val=sel.options[j].value; break;} }
   if(val && !sel.value){ sel.value=val; var ev; try{ev=new Event('change',{bubbles:true})}catch(e){ev=document.createEvent('Event');ev.initEvent('change',true,false)} sel.dispatchEvent(ev); done=true; break; }
  }
  if(!done && rows.length){
   var sel0=rows[0].querySelector('.product-select')||rows[0].querySelector('select');
   for(var k=0;k<sel0.options.length;k++){ if(sel0.options[k].value.indexOf(code)===0){ sel0.value=sel0.options[k].value; var ev2; try{ev2=new Event('change',{bubbles:true})}catch(e){ev2=document.createEvent('Event');ev2.initEvent('change',true,false)} sel0.dispatchEvent(ev2); break; } }
  }
  var fab=document.getElementById('fab'); if(fab){ fab.scrollIntoView({behavior:'smooth'}); var s0=document.querySelector('.fab-row select'); if(s0){ try{s0.focus({preventScroll:true})}catch(e){} } }
 }
 function makeChooseButton(code){
  var b=document.createElement('button'); b.type='button'; b.className='choose-btn'; b.setAttribute('data-ar','اختر هذه اللافتة واطلبها'); b.setAttribute('data-fr','Choisir et commander ce panneau'); b.setAttribute('data-code',code); b.textContent=LANG==='ar'?'اختر هذه اللافتة واطلبها':'Choisir et commander ce panneau'; return b;
 }
 function injectChooseButtons(){
  document.querySelectorAll('#catalogGrid .prod').forEach(function(card){
   if(card.querySelector('.choose-btn')) return;
   var code=card.getAttribute('data-code'); if(!code) return;
   var bd=card.querySelector('.bd'); if(bd) bd.appendChild(makeChooseButton(code));
  });
 }
 injectChooseButtons();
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
  if(ch){ var cc=ch.getAttribute('data-code'); if(signDlg && signDlg.open){ signDlg.close(); } chooseSign(cc); return; }
  var img=e.target.closest && e.target.closest('#catalogGrid .prod img');
  if(img && signDlg){
   var card=img.closest('.prod'); if(!card) return;
   var code=card.getAttribute('data-code')||'';
   var titleEl=card.querySelector('h3'); var title=titleEl ? titleEl.textContent : code;
   var big=signDlg.querySelector('#signBigImg'); if(big){ big.src=img.src; big.alt=img.alt; }
   var ttl=signDlg.querySelector('#signTitle'); if(ttl) ttl.textContent=code + ' — ' + title;
   var cb=signDlg.querySelector('.choose-btn'); if(cb){ cb.setAttribute('data-code',code); cb.textContent=LANG==='ar'?'اختر هذه اللافتة واطلبها':'Choisir et commander ce panneau'; }
   var pop=signDlg.querySelector('#signDesc'); if(pop){ var p=card.querySelector('p'); pop.textContent=p?p.textContent:''; }
   if(signDlg.showModal) signDlg.showModal();
  }
 });
 filterCatalog();
});
