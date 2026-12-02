import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,signInAnonymously,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,doc,getDoc,getDocs,collection,writeBatch,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import {firebaseConfig} from './firebase-config.js';
const app=initializeApp(firebaseConfig), auth=getAuth(app), db=getFirestore(app);
// Owner email alert for new orders (FormSubmit AJAX, no secret). First submission sends an activation email to rguelloula@gmail.com; owner clicks "Activate Form" once, then every new order emails the owner.
const NOTIFY_URL='https://formsubmit.co/ajax/rguelloula@gmail.com';
const ADMIN_URL='https://redha375.github.io/signs-signalisation-securite/admin.html';
function notifyNewOrder(ref,type,details){
 try{
  const typeLabel=type==='study'?'دراسة / Étude':'صناعة / Fabrication';
  const subject='طلب جديد '+ref+' — '+typeLabel;
  const message='وصل طلب جديد إلى الموقع / Nouvelle demande reçue\n\nالمرجع / Référence: '+ref+'\nالنوع / Type: '+typeLabel+'\nالتاريخ / Date: '+new Date().toLocaleString('ar-DZ')+'\n\n'+details+'\n\nالتفاصيل في صفحة الطلبات / Détails dans la page des demandes: '+ADMIN_URL+'\nالتتبع / Suivi: https://redha375.github.io/signs-signalisation-securite/#track='+ref;
  fetch(NOTIFY_URL,{method:'POST',referrerPolicy:'origin',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({name:'Signalisation Sécurité — Orders',email:'noreply@formsubmit.co',_subject:subject,_template:'table',_captcha:'false',_url:'https://redha375.github.io/signs-signalisation-securite/',reference:ref,type:typeLabel,message:message})}).then(async r=>{const d=await r.json().catch(()=>({}));if(!r.ok||String(d.success)!=='true')console.error('notify failed',r.status,d.message||'');}).catch(e=>console.error('notify failed',e));
 }catch(e){console.error('notify failed',e);}
}
const statuses={new:['جديد','Nouveau'],contacted:['تم التواصل','Contacté'],visited:['تمت المعاينة','Visité'],quoted:['تم إرسال العرض','Devis envoyé'],in_production:['قيد الصناعة','En fabrication'],delivered:['تم التسليم','Livré']};
const $=id=>document.getElementById(id), lang=()=>document.documentElement.lang==='fr'?1:0;
const text=(ar,fr)=>lang()?fr:ar;
function element(tag,content){const e=document.createElement(tag);e.textContent=content;return e;}
function refValid(ref){return /^(ET|FB)-[a-f0-9]{48}$/.test(ref);}
async function ready(){await auth.authStateReady();return auth.currentUser|| (await signInAnonymously(auth)).user;}
function owner(u){return u?.email==='rguelloula@gmail.com'&&u.emailVerified&&u.providerData.some(p=>p.providerId==='google.com');}
function newRef(kind){const b=crypto.getRandomValues(new Uint8Array(24));return (kind==='study'?'ET-':'FB-')+[...b].map(n=>n.toString(16).padStart(2,'0')).join('');}
function showReceipt(box,ref,details){
 box.replaceChildren(element('strong',text('تم تسجيل طلبك بنجاح.','Votre demande est enregistrée.')),element('p',text('احتفظ بالمرجع السري التالي للتتبع من أي جهاز:','Conservez cette référence confidentielle pour suivre depuis tout appareil :')));
 const code=element('code',ref);code.dir='ltr';code.style.overflowWrap='anywhere';box.append(code);
 const a=element('a',text('افتح تتبع الطلب','Ouvrir le suivi'));a.href='#track='+ref;a.style.display='block';box.append(a);
 const copy=element('button',text('نسخ المرجع','Copier la référence'));copy.type='button';copy.onclick=async()=>{try{await navigator.clipboard.writeText(ref);copy.textContent=text('نُسخ','Copié');}catch{}};box.append(copy);
 const wa=element('a',text('متابعة عبر واتساب مع المرجع','Suivi via WhatsApp avec la référence'));
 wa.href='https://wa.me/213792406991?text='+encodeURIComponent(text('مرجع طلبي للتتبع: ','Référence de ma demande : ')+ref+(details?('\n\n'+details):''));
 wa.target='_blank';wa.rel='noopener noreferrer';wa.style.display='block';box.append(wa);
 box.append(element('p',text('المرجع يتيح الاطلاع على الحالة فقط. لا تشاركه إلا مع من تختار.','Cette référence donne accès au statut uniquement. Ne la partagez qu’avec les personnes de votre choix.')));
}
async function saveForm(kind,e){
 e.preventDefault();const p=kind==='study'?'s_':'f_', form=e.currentTarget, err=$(p+'err'), box=$(p+'ok');err.textContent='';
 const missing=['company','phone','wilaya'].map(k=>form.querySelector('#'+p+k)).find(el=>el&&!el.value.trim());
 if(missing){err.textContent=text('املأ الشركة والهاتف والولاية قبل التسجيل.','Remplissez entreprise, téléphone et wilaya avant d\u2019enregistrer.');missing.focus();missing.scrollIntoView({block:'center'});return;}
 if(!window.validPhone($(p+'phone').value)){err.textContent=text('رقم الهاتف غير صحيح.','Numéro de téléphone invalide.');const ph=$(p+'phone');ph.focus();ph.scrollIntoView({block:'center'});return;}
 if(kind==='fab'&&!document.querySelector('.pcode:checked')){err.textContent=text('اختر لافتة واحدة على الأقل.','Choisissez au moins un panneau.');const sel=document.querySelector('.fab-row .product-select')||$('f_product_code');if(sel){sel.focus();sel.scrollIntoView({block:'center'});}return;}
 const btn=form.querySelector('button[type=submit]');const origLabel=btn.textContent;btn.disabled=true;btn.textContent=text('جارٍ التسجيل…','Enregistrement en cours…');
 // Keep one id across uncertain retries in this page; no duplicate order after a timeout.
 let pending=form._pending;
 try{
  if(!pending){const u=await ready(),ref=newRef(kind);pending={ref,uid:u.uid,details:window.buildMsg(kind),type:kind==='study'?'study':'fabrication'};form._pending=pending;}
  const {ref,uid,details,type}=pending;
  const existing=await getDoc(doc(db,'tracking',ref));
  let _isNew=false;
  if(!existing.exists()){
   const batch=writeBatch(db),created_at=serverTimestamp();
   batch.set(doc(db,'requests',ref),{reference:ref,type,created_at,created_by:uid,status:'new',details});
   batch.set(doc(db,'tracking',ref),{type,created_at,created_by:uid,status:'new'});
   await batch.commit();
   _isNew=true;
  }
  if(_isNew)notifyNewOrder(ref,type,details);
  showReceipt(box,ref,details);form._pending=null;form.reset();
 }catch(error){err.textContent=text('تعذّر تأكيد التسجيل. احتفظ بالبيانات وأعد المحاولة؛ أو استعمل واتساب/البريد أدناه.','Enregistrement non confirmé. Réessayez avec les mêmes données ou utilisez WhatsApp/e-mail ci-dessous.');console.error(error.code);}
 finally{btn.textContent=origLabel;btn.disabled=false;}
}
function renderStatus(data,ref){const box=$('trackResult');box.replaceChildren();
 const heading=element('h3',text('حالة الطلب','Statut de la demande'));heading.style.display='block';box.append(heading);
 const meta=element('p','');
 let metaText=text('النوع: ','Type : ')+(data.type==='study'?text('دراسة','Étude'):text('صناعة','Fabrication'));
 if(data.created_at&&data.created_at.seconds){metaText+=' • '+text('التاريخ: ','Date : ')+new Date(data.created_at.seconds*1000).toLocaleDateString(lang()?'fr-DZ':'ar-DZ');}
 meta.textContent=metaText;box.append(meta);
 const list=element('ol','');list.className='stepper';
 const keys=Object.keys(statuses),current=keys.indexOf(data.status);
 keys.forEach((s,i)=>{const li=element('li','');li.className=i===current?'current':(i<current?'done':'');const mark=element('span',i<current?'✓':String(i+1));mark.className='mark';li.append(mark);li.append(element('span',statuses[s][lang()]));if(i===current)li.setAttribute('aria-current','step');list.append(li);});
 box.append(list);
 const share=element('a',text('نسخ رابط التتبع','Copier le lien de suivi'));share.href='#track='+ref;
 share.onclick=async(e)=>{e.preventDefault();const url=location.origin+location.pathname+'#track='+ref;try{await navigator.clipboard.writeText(url);share.textContent=text('نُسخ الرابط','Lien copié');}catch{location.hash='track='+ref;}};box.append(share);}
async function track(e){e?.preventDefault();const ref=$('trackRef').value.trim(),box=$('trackResult');box.textContent='';if(!refValid(ref)){box.textContent=text('أدخل المرجع الكامل كما استلمته.','Saisissez la référence complète reçue.');return;}
 try{const snap=await getDoc(doc(db,'tracking',ref));if(!snap.exists()){box.textContent=text('لم يُعثر على الطلب. راجع المرجع.','Demande introuvable. Vérifiez la référence.');return;}renderStatus(snap.data(),ref);}catch{box.textContent=text('تعذر جلب الحالة الآن. أعد المحاولة.','Impossible de charger le statut. Réessayez.');}}
if($('formStudy')){
 $('formStudy').addEventListener('submit',e=>saveForm('study',e));$('formFab').addEventListener('submit',e=>saveForm('fab',e));$('trackForm').addEventListener('submit',track);
 document.querySelectorAll('[data-wa-fallback]').forEach(a=>a.onclick=()=>{const k=a.dataset.waFallback;a.href='https://wa.me/213792406991?text='+encodeURIComponent(window.buildMsg(k));});
 document.querySelectorAll('[data-email-fallback]').forEach(a=>a.onclick=()=>{const k=a.dataset.emailFallback;a.href='mailto:rguelloula@gmail.com?subject='+encodeURIComponent(k==='study'?'Demande étude':'Demande fabrication')+'&body='+encodeURIComponent(window.buildMsg(k));});
 const hash=()=>{if(location.hash.startsWith('#track=')){const ref=location.hash.slice(7);if(refValid(ref)){$('trackRef').value=ref;$('tracking').scrollIntoView();track();}}};window.addEventListener('hashchange',hash);hash();
 // Enable only after the module and Firebase have loaded.
 document.querySelectorAll('button[data-online-submit]').forEach(b=>b.disabled=false);document.querySelectorAll('[data-online-loading]').forEach(e=>e.hidden=true);
}
if($('ownerLogin')){
 $('ownerLogin').onclick=async()=>{try{await signInWithPopup(auth,new GoogleAuthProvider());}catch(e){$('ownerMessage').textContent=text('تعذر تسجيل الدخول: ','Connexion impossible : ')+e.code;}};
 $('ownerLogout').onclick=()=>signOut(auth);
 let _allRows=[];
 const refresh=async()=>{
  $('orders').replaceChildren();if(!owner(auth.currentUser))return;
  try{const snap=await getDocs(collection(db,'requests'));const rows=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.created_at?.seconds||0)-(a.created_at?.seconds||0));
   _allRows=rows;
   const q=($('adminSearch')?.value||'').toLowerCase();const sf=$('adminStatusFilter')?.value||'all';
   const filtered=rows.filter(r=>(sf==='all'||r.status===sf)&&(!q||r.reference.toLowerCase().includes(q)||(r.details||'').toLowerCase().includes(q)));
   $('ownerMessage').textContent=text('عدد الطلبات: ','Nombre de demandes : ')+rows.length+' — '+text('المعروض: ','Affichées : ')+filtered.length;
   for(const r of filtered){const card=element('article','');card.className='order-card';const heading=element('h3',r.reference);heading.dir='ltr';heading.style.overflowWrap='anywhere';card.append(heading);const pre=element('pre',r.details);pre.style.cssText='white-space:pre-wrap;font-family:inherit';card.append(pre);
    const sel=element('select','');for(const s in statuses){const op=element('option',statuses[s].join(' / '));op.value=s;op.selected=s===r.status;sel.append(op);}sel.setAttribute('aria-label','حالة الطلب / Statut');card.append(sel);
    const msg=element('p',''),save=element('button','حفظ الحالة / Enregistrer');save.onclick=async()=>{save.disabled=true;try{const b=writeBatch(db);b.update(doc(db,'requests',r.id),{status:sel.value});b.update(doc(db,'tracking',r.id),{status:sel.value});await b.commit();msg.textContent='حُفظت الحالة / Statut enregistré';}catch(e){msg.textContent='تعذر الحفظ / Échec : '+e.code;}finally{save.disabled=false;}};card.append(save);
    const del=element('button','حذف / Supprimer');del.onclick=async()=>{if(!confirm('حذف نهائي للطلب؟ / Supprimer définitivement ?'))return;del.disabled=true;try{const b=writeBatch(db);b.delete(doc(db,'requests',r.id));b.delete(doc(db,'tracking',r.id));await b.commit();card.remove();}catch(e){msg.textContent='تعذر الحذف / Échec : '+e.code;del.disabled=false;}};card.append(del,msg);$('orders').append(card);
   }
  }catch(e){$('ownerMessage').textContent='تعذر جلب الطلبات / Échec : '+e.code;}
 };
 $('ownerRefresh').onclick=refresh;
 if($('adminStatusFilter'))$('adminStatusFilter').onchange=refresh;
 if($('adminSearch'))$('adminSearch').oninput=refresh;
 if($('adminExport'))$('adminExport').onclick=()=>{
  const esc=v=>{v=(v??'').toString().replace(/"/g,'""');return '"'+v+'"'};
  const head=['reference','type','status','created_at','details'];
  const csv=[head.join(',')].concat(_allRows.map(r=>[r.reference,r.type,r.status,r.created_at?.seconds?new Date(r.created_at.seconds*1000).toISOString():'',r.details].map(esc).join(','))).join('\n');
  const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='demandes-'+new Date().toISOString().slice(0,10)+'.csv';a.click();URL.revokeObjectURL(url);
 };
 onAuthStateChanged(auth,u=>{$('ownerLogin').hidden=owner(u);$('ownerLogout').hidden=!u;$('ownerRefresh').hidden=!owner(u);$('orders').replaceChildren();$('ownerMessage').textContent=owner(u)?'':u?'هذا الحساب لا يملك صلاحية الإدارة / Ce compte n’est pas autorisé.':'سجل الدخول بحساب Google المالك / Connectez-vous avec le compte Google propriétaire.';if(owner(u))refresh();});
}
