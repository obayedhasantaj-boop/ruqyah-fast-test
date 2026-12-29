(window.CFG_READY||Promise.resolve()).then(()=>{
const S=CONFIG.sections;
const T=Object.assign({name:'self',key:'ruqyah-test-v1',ask:'রুকইয়াহ সেলফ-টেস্ট'},CONFIG.test||{});
S.forEach(s=>{s.q=s.q.map(x=>typeof x==='string'?{q:x}:x);s.q.forEach(x=>{if(!x.cat)x.cat=s.k})});
// ---- শুধু একটি সমস্যা যাচাই (A._only) ----
const PARTS={sihr:'জাদু',jinn:'জিন',ayn:'বদনজর',hasad:'হাসাদ',was:'ওয়াসওয়াসা'};
const ONLY=()=>Array.isArray(A._only)&&A._only.length?A._only:null;
const scored=s=>!s.info&&!s.gate&&!s.side;
const qv=s=>s.q.map((q,j)=>j).filter(j=>!ONLY()||!scored(s)||ONLY().includes(s.q[j].cat));
const vis=s=>(!s.when||s.when(A))&&(!s.age||(Array.isArray(s.age)?s.age.includes(A._age):s.age===A._age))&&!(ONLY()&&s.side)&&!(ONLY()&&scored(s)&&!qv(s).length);
const V=()=>S.filter(vis);
const SCv=()=>S.filter(s=>scored(s)&&vis(s));
const RES=CONFIG.results||S.filter(s=>!s.info&&!s.gate&&!s.side).map(s=>({k:s.k,t:s.t,c:s.c}));
const RESv=()=>ONLY()?RES.filter(r=>ONLY().includes(r.k)):RES;
const partName=k=>(RES.find(r=>r.k===k)||{}).t||PARTS[k]||k;
const OF=[['একাধিকবার পেয়েছি',2],['একবার পেয়েছি',1],['কখনো পাইনি',0]];
const OTH=CONFIG.other||null;
const CH=(CONFIG.tests||[]).map(t=>({...t,own:t.name===T.name}));
const O=[['হ্যাঁ, প্রায়ই',2],['মাঝে মাঝে',1],['না',0]];
const OT=[['একাধিকবার',2],['একবার',1],['কখনো না',0]];
const optsOf=(s,q)=>s.opts||(q.o==='found'?OF:q.o==='times'?OT:O);
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const A={},D={};let step=0;
// ---- লগইন: WhatsApp নম্বর + ৪ সংখ্যার পিন (এই ডিভাইসেই যাচাই হয়) ----
const P={name:'',phone:'',ok:false,in:false,sent:false};
const COL=Object.assign({on:true},CONFIG.collect||{});
try{const pp=JSON.parse(localStorage.getItem('ruqyah-person')||'null');if(pp&&pp.phone){P.phone=pp.phone;P.name=pp.name||'';if(pp.in){P.in=true;P.ok=true}}}catch(e){}
if(!COL.on){P.in=true;P.ok=true}
const skey=()=>T.key+(P.phone?':'+P.phone:'');
function load(){for(const k in A)delete A[k];for(const k in D)delete D[k];step=0;P.sent=false;
  try{const o=JSON.parse(localStorage.getItem(skey())||'null');if(o){Object.assign(A,o.A||{});Object.assign(D,o.D||{});step=+o.step||0;P.sent=!!o.sent}}catch(e){}}
function save(){try{localStorage.setItem(skey(),JSON.stringify({A,D,step,sent:P.sent}));localStorage.setItem('ruqyah-person',JSON.stringify({name:P.name,phone:P.phone,in:P.in}))}catch(e){}}
if(P.in)load();
const HS=new URLSearchParams(location.hash.slice(1)),wantStart=HS.has('start'),wantOnly=HS.get('only');
if(HS.has('new')&&P.in){for(const k in A)delete A[k];for(const k in D)delete D[k];step=0;P.sent=false}
function applyOnly(){const nv=wantOnly&&RES.some(r=>r.k===wantOnly)?[wantOnly]:null;
  if(JSON.stringify(nv)!==JSON.stringify(ONLY())){if(nv)A._only=nv;else delete A._only;return true}return false}
if(wantStart&&P.in){if(applyOnly()||step===0)step=1}
if(!P.in)step=0;
if(location.hash)try{history.replaceState(null,'',location.pathname)}catch(e){}
const normPhone=v=>{let d=String(v).replace(/\D/g,'');if(d.startsWith('880'))d='0'+d.slice(3);else if(d.startsWith('88'))d=d.slice(2);return /^01[3-9]\d{8}$/.test(d)?d:''};
async function pinHash(ph,pin){const s=ph+':'+pin+':ruqyah-fast-test';
  try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  catch(e){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return 'f'+h.toString(16)}}
const accGet=()=>{try{return JSON.parse(localStorage.getItem('ruqyah-acc')||'{}')}catch(e){return {}}};
const accSet=a=>{try{localStorage.setItem('ruqyah-acc',JSON.stringify(a))}catch(e){}};
// ---- ফলো-আপ: এই ফোনে টেস্টের ইতিহাস; ৭ ও ৩০ দিন পর "কেমন আছেন?" ----
const SE=CONFIG.session||{},WD=['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
const FU=CONFIG.followup||{days:[7,30]},DAY=864e5,wantFU=HS.has('fu');
const hkey=()=>'ruqyah-hist:'+P.phone;
function histGet(){try{return JSON.parse(localStorage.getItem(hkey())||'[]')}catch(e){return []}}
function histSet(h){try{localStorage.setItem(hkey(),JSON.stringify(h.slice(-30)))}catch(e){}}
function fuDue(force){const now=Date.now(),days=[...FU.days].sort((a,b)=>b-a);
  for(const x of histGet().slice().reverse()){const age=now-x.d;
    for(const dd of days)if(!x.fu[dd]&&age>=dd*DAY&&age<dd*3*DAY)return {x,dd};
    if(force&&age>=3*DAY&&!Object.keys(x.fu).length)return {x,dd:Math.round(age/DAY)}}
  return null}
async function uid(ph){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ph+':ruqyah-connect'));return 'u'+[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,24)}catch(e){return ''}}
function send(form,data){if(window.toSheet)window.toSheet(form,data);try{fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({'form-name':form,...data}).toString()}).catch(()=>{})}catch(e){}}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null,recId=null;
function stopRec(){if(rec){try{rec.stop()}catch(e){}}}
function listen(id,btn){
  if(rec&&recId===id){stopRec();return}
  stopRec();
  const t=document.getElementById('d-'+id),st=document.getElementById('ms-'+id);
  let r;try{r=new SR()}catch(e){st.textContent='এই ব্রাউজারে ভয়েস চালু হয়নি — কিবোর্ডের মাইক 🎤 ব্যবহার করুন।';return}
  r.lang='bn-BD';r.interimResults=true;r.continuous=true;
  const base=t.value?t.value.replace(/\s*$/,' '):'';let fin='';
  r.onstart=()=>{rec=r;recId=id;btn.classList.add('rec');btn.setAttribute('aria-label','থামান');st.textContent='শুনছি… বাংলায় বলুন। শেষ হলে মাইকে আবার চাপুন।';};
  r.onresult=e=>{let tmp='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i][0].transcript;e.results[i].isFinal?fin+=x+' ':tmp+=x}
    t.value=base+fin+tmp;D[id]=t.value.trim();save()};
  r.onerror=e=>{st.textContent=e.error==='not-allowed'||e.error==='service-not-allowed'?'মাইকের অনুমতি দেওয়া হয়নি। ব্রাউজারে অনুমতি দিন, অথবা কিবোর্ডের মাইক 🎤 ব্যবহার করুন।':e.error==='no-speech'?'কোনো কথা শোনা যায়নি, আবার চেষ্টা করুন।':'ভয়েস কাজ করছে না — কিবোর্ডের মাইক 🎤 ব্যবহার করুন।'};
  r.onend=()=>{if(rec===r){rec=null;recId=null}btn.classList.remove('rec');btn.setAttribute('aria-label','বলে বিবরণ দিন');
    if(st.textContent.startsWith('শুনছি'))st.textContent='হয়ে গেছে। দরকার হলে লেখা ঠিক করে নিন।'};
  try{r.start()}catch(e){st.textContent='ভয়েস চালু করা যায়নি — কিবোর্ডের মাইক 🎤 ব্যবহার করুন।'}
}

// ---- আইকন (নিজস্ব আঁকা, ৪৮×৪৮) ----
const I={hijama:'<path d="M13 20h22l-2.5 17a5 5 0 0 1-5 4.3h-7a5 5 0 0 1-5-4.3Z"/><path d="M10 20h28"/><path d="M20 20v-6h8v6"/><path d="M24 14V8"/><path d="M21 8h6"/>',

self:'<circle cx="24" cy="16" r="7"/><path d="M10 41c1.5-8 7-12.5 14-12.5S36.5 33 38 41"/>',
child:'<circle cx="24" cy="26" r="13"/><path d="M24 13c-3.5-1.5-5 2-2.5 3.5"/><circle cx="19.5" cy="25" r="1.4" fill="currentColor"/><circle cx="28.5" cy="25" r="1.4" fill="currentColor"/><path d="M20 31c2.5 2.5 5.5 2.5 8 0"/>',
baby0:'<path d="M21 5h6l1.5 6h-9z"/><rect x="16" y="11" width="16" height="4.5" rx="1.5"/><rect x="17" y="15.5" width="14" height="27" rx="4.5"/><path d="M17 24h5M17 30h5M17 36h5"/>',
baby3:'<circle cx="24" cy="12" r="6"/><path d="M18 42V29a6 6 0 0 1 12 0v13M18 31l-6 5M30 31l6 5M24 42v-7"/>',
critical:'<path d="M5 13v28M5 33h38v8M43 33v-6a5 5 0 0 0-5-5H21v11"/><circle cx="13" cy="26" r="4"/><path d="M32 8v8M28 12h8"/>',
mind:'<path d="M29 42v-6h4a3 3 0 0 0 3-3v-5l3.5-1.5L36 20A13 13 0 1 0 15 34v8"/><path d="M24 28s-5-3-5-6.5a2.6 2.6 0 0 1 5-1.2 2.6 2.6 0 0 1 5 1.2c0 3.5-5 6.5-5 6.5z"/>',
proxy:'<circle cx="16" cy="17" r="5.5"/><path d="M5 39c1-6.5 5-10 11-10s10 3.5 11 10"/><g stroke-dasharray="3 3.5"><circle cx="33" cy="17" r="5.5"/><path d="M27 29.5c1.8-.4 3.8-.5 6-.5 6 0 10 3.5 11 10"/></g>',
marriage:'<circle cx="18" cy="29" r="10"/><circle cx="30" cy="29" r="10"/><path d="M30 19l-3.5-4 3.5-4 3.5 4z"/>',
career:'<rect x="6" y="15" width="36" height="25" rx="3.5"/><path d="M18 15v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M6 26h36M21 26v4h6v-4"/>',
home:'<path d="M6 23 24 8l18 15"/><path d="M11 19v22h26V19"/><path d="M20 41V30h8v11"/>',
biz:'<path d="M7 18l3.5-9h27l3.5 9"/><path d="M7 18a4.25 4.25 0 0 0 8.5 0 4.25 4.25 0 0 0 8.5 0 4.25 4.25 0 0 0 8.5 0 4.25 4.25 0 0 0 8.5 0"/><path d="M10 23v18h28V23M20 41v-9h8v9"/>',
sihr:'<path d="M10 24c0-5 3.5-8 7.5-8 7 0 9 16 15 16 3.5 0 5.5-3 5.5-8s-2-8-5.5-8c-6 0-8 16-15 16-4 0-7.5-3-7.5-8z"/><path d="M3 32l6-3.5M45 16l-6 3.5"/>',
jinn:'<path d="M24 5c2 7 11 11 11 22a11 11 0 0 1-22 0c0-5.5 3-8.5 5.5-10.5 0 4 2 6.5 4.5 6.5-1-6.5 1-12 1-18z"/>',
ayn:'<path d="M4 24s7.5-12 20-12 20 12 20 12-7.5 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="6.5"/><circle cx="24" cy="24" r="2.2" fill="currentColor"/>',
hasad:'<path d="M24 41S7 31 7 18.5a8.5 8.5 0 0 1 17-2 8.5 8.5 0 0 1 17 2C41 31 24 41 24 41z"/><path d="M24 16.5l-3.5 7 5.5 4-3 7.5"/>',
was:'<path d="M15 31a9 9 0 0 1 1.5-17.5 11 11 0 0 1 20.5 3A7.5 7.5 0 0 1 36 31z"/><circle cx="14" cy="37.5" r="2.5"/><circle cx="8.5" cy="42.5" r="1.5"/><path d="M18 22.5c2-2.2 4 2.2 6 0s4 2.2 6 0"/>',
grid:'<rect x="7" y="7" width="14" height="14" rx="3"/><rect x="27" y="7" width="14" height="14" rx="3"/><rect x="7" y="27" width="14" height="14" rx="3"/><rect x="27" y="27" width="14" height="14" rx="3"/>',
chart:'<path d="M7 41h34"/><rect x="10" y="25" width="6" height="12" rx="1.5"/><rect x="21" y="15" width="6" height="22" rx="1.5"/><rect x="32" y="8" width="6" height="29" rx="1.5"/>',
phone:'<rect x="14" y="4" width="20" height="40" rx="4.5"/><path d="M21 38h6"/>',
lock:'<rect x="10" y="21" width="28" height="21" rx="4.5"/><path d="M16 21v-6a8 8 0 0 1 16 0v6"/><circle cx="24" cy="31" r="2.5" fill="currentColor"/><path d="M24 33.5v3"/>',
info:'<circle cx="24" cy="24" r="18"/><path d="M24 22v11"/><circle cx="24" cy="15.5" r="1.8" fill="currentColor"/>',
tap:'<path d="M19 26V11a3 3 0 0 1 6 0v12l7.5 1.5a4 4 0 0 1 3.2 4.6L34 38a5 5 0 0 1-5 4h-6.5a6 6 0 0 1-4.6-2.2L12 32.5a2.8 2.8 0 0 1 4.2-3.7z"/><path d="M13 13a9 9 0 0 1 18 0"/>',
search:'<circle cx="21" cy="21" r="12"/><path d="m30 30 11 11"/>',
soon:'<circle cx="24" cy="24" r="17"/><path d="M24 14v10l7 5"/>'};
I.download='<path d="M24 6v24M14 21l10 10 10-10"/><path d="M8 36v4a3 3 0 0 0 3 3h26a3 3 0 0 0 3-3v-4"/>';
I.share='<circle cx="35" cy="11" r="5.5"/><circle cx="13" cy="24" r="5.5"/><circle cx="35" cy="37" r="5.5"/><path d="m18 21 12-7M18 27l12 7"/>';
I.copy='<rect x="16" y="16" width="24" height="26" rx="4"/><path d="M32 16v-6a3 3 0 0 0-3-3H11a3 3 0 0 0-3 3v20a3 3 0 0 0 3 3h5"/>';
I.child='<circle cx="28" cy="17" r="11"/><path d="M18 13h20M17.5 21h21M20 25 9 38"/><circle cx="7.5" cy="40" r="3.5"/>';
I.child0=I.baby0;I.child3=I.baby3;
const ICO=(k,cls)=>I[k]?`<svg class="ico ${cls||''}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`:'';
const onlyBadge=()=>ONLY()?`<p class="onlyb">${ICO(ONLY()[0])}শুধু ${esc(partName(ONLY()[0]))} যাচাই হচ্ছে</p>`:'';
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const card=document.getElementById('card'),tabs=document.getElementById('tabs'),prog=document.getElementById('prog');
function drawTabs(){document.body.classList.toggle('st0',step===0);
  const N=V().length+2;const names=['শুরু',...V().map(s=>s.t),'ফলাফল'];
  tabs.innerHTML=names.map((n,i)=>`<span class="tab ${i===step?'on':i<step?'done':''}">${bn(i)}. ${n}</span>`).join('');
  prog.style.width=(step/(V().length+1)*100)+'%';
  const on=tabs.querySelector('.on');if(on)on.scrollIntoView({block:'nearest',inline:'center'});
}
function drawFU(){const box=document.getElementById('fu');if(!box||!P.phone)return;
  let hid=false;try{hid=sessionStorage.getItem('fu-later')==='1'}catch(e){}
  const due=fuDue(wantFU);if(!due||(hid&&!wantFU)){box.innerHTML='';return}
  const {x,dd}=due,ago=Math.max(1,Math.round((Date.now()-x.d)/DAY)),pick={};
  const grp=(k,q,o)=>`<p class="fq">${q}</p><div class="fo" data-k="${k}">`+o.map(v=>`<button type="button" class="fb" data-v="${v}">${v}</button>`).join('')+'</div>';
  box.innerHTML=`<div class="fu">${ICO('chart')}<div class="fub"><h3>কেমন আছেন?</h3>
   <p>${bn(ago)} দিন আগে <b>${esc(x.ask)}</b> দিয়েছিলেন (আইডি ${esc(x.pid)})।${x.tp?` তখন সবচেয়ে বেশি ছিল ${esc(x.top)} ${bn(x.tp)}%।`:''}</p>
   ${grp('feel','এখন কেমন আছেন?',['ভালো','একটু ভালো','আগের মতো','খারাপ'])}
   ${grp('raqi','এর মধ্যে রুকইয়াহ করেছেন?',['রাকির কাছে','নিজে নিজে','করিনি'])}
   <p class="warn" id="fuw"></p><button type="button" class="btn p wide" id="fuGo">জানিয়ে দিন</button><button type="button" class="lnk" id="fuL">পরে জানাব</button></div></div>`;
  box.querySelectorAll('.fb').forEach(b=>b.onclick=()=>{const k=b.parentNode.dataset.k;pick[k]=b.dataset.v;b.parentNode.querySelectorAll('.fb').forEach(y=>y.classList.toggle('on',y===b))});
  document.getElementById('fuL').onclick=()=>{try{sessionStorage.setItem('fu-later','1')}catch(e){}box.innerHTML=''};
  document.getElementById('fuGo').onclick=()=>{if(!pick.feel||!pick.raqi){document.getElementById('fuw').textContent='দুটো প্রশ্নেরই উত্তর বাছুন।';return}
    send('followup',{pid:x.pid,test:x.t,day:String(dd),feel:pick.feel,raqi:pick.raqi,name:P.name,phone:P.phone});
    const h=histGet(),y=h.find(z=>z.pid===x.pid);if(y){FU.days.forEach(d=>{if(d<=dd&&!y.fu[d])y.fu[d]=d===dd?pick.feel:'-'});if(!y.fu[dd])y.fu[dd]=pick.feel;histSet(h)}
    box.innerHTML=`<div class="fu ok">${ICO('chart')}<div class="fub"><h3>জাযাকাল্লাহু খাইরান</h3><p>আপনার উত্তর রুকইয়াহ টিমের কাছে পৌঁছেছে। আবার টেস্ট দিলে আগের ফলাফলের সাথে মিলিয়ে দেখাবে কতটা বদলেছে।</p>
     <a class="btn p wide" href="${esc(x.href)}#start&new=1${x.only?'&only='+esc(x.only):''}">আবার টেস্ট দিয়ে মিলিয়ে দেখুন</a></div></div>`}}
function intro(){
  card.innerHTML=banner('intro',true)+`<div id="pA"><h2>আসসালামু আলাইকুম</h2>
  <ol class="steps"><li>${ICO('phone')}<span>নাম, নম্বর ও পাসওয়ার্ড</span></li><li>${ICO('grid')}<span>টেস্ট বাছুন</span></li><li>${ICO('chart')}<span>ফলাফল</span></li></ol>
  ${COL.on?`<div class="lf">
   <label class="fi">${ICO('self')}<input id="f-name" autocomplete="name" placeholder="Name" aria-label="Name" value="${esc(P.name)}"></label>
   <label class="fi">${ICO('phone')}<input id="f-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="WhatsApp Number" aria-label="WhatsApp Number" value="${esc(P.phone)}"></label>
   <label class="fi">${ICO('lock')}<input id="f-pin" type="password" inputmode="numeric" pattern="[0-9]*" autocomplete="current-password" maxlength="4" placeholder="Password" aria-label="Password"></label>
   <label class="ck"><input type="checkbox" id="f-ok" ${P.ok?'checked':''}><span>${esc(COL.notice||'আমি রাজি যে আমার উত্তর ও ফলাফল রুকইয়াহ টিম দেখতে পারবে এবং WhatsApp-এ আমার সাথে যোগাযোগ করতে পারবে।')}</span></label>
   <a class="pv" href="privacy.html" target="_blank" rel="noopener">প্রাইভেসি নোটিস</a>
  </div>`:''}
  <p class="warn" id="wn"></p><div id="rst"></div>
  <button type="button" class="btn p wide" id="go1">প্রবেশ করুন →</button>
  <p class="disc">${ICO('info')}<span>এটি প্রাথমিক ধারণা, নিশ্চিত রোগনির্ণয় নয়। ডাক্তারের চিকিৎসাও চালিয়ে যান।</span></p>
  </div><div id="pB" class="hide">
  ${COL.on?`<div class="who">${ICO('phone')}<span id="whoN"></span><button type="button" class="lnk" id="out">লগ আউট</button></div>`:''}
  <div id="fu"></div>
  <h2 class="chh">কোন টেস্ট করবেন?</h2>
  <div class="grid">${CH.map((c,i)=>c.soon?`<div class="tile soon" aria-disabled="true">${ICO('soon')}<b>${esc(c.label)}</b><small>শীঘ্রই</small></div>`:`<button type="button" class="tile" data-i="${i}" style="--tc:${c.c||'#0f5a46'}">${ICO(c.icon||c.name)}<b>${esc(c.label)}</b></button>`).join('')}<a class="tile" href="privacy.html" style="--tc:#5b6b65">${ICO('lock')}<b>প্রাইভেসি</b></a></div>
  </div><div id="sheet" class="sheet hide"></div>`;
  bindAds();
  const showB=()=>{const n=document.getElementById('whoN');if(n)n.textContent=(P.name?P.name+' · ':'')+P.phone;
    document.getElementById('pA').classList.add('hide');document.getElementById('pB').classList.remove('hide');window.scrollTo({top:0});drawFU()};
  const out=document.getElementById('out');if(out)out.onclick=()=>{P.in=false;P.ok=false;save();for(const k in A)delete A[k];for(const k in D)delete D[k];step=0;intro();drawTabs()};
  const w=document.getElementById('wn'),rst=document.getElementById('rst');
  const enter=async(force)=>{w.textContent='';
    const nm=document.getElementById('f-name').value.trim().replace(/\s+/g,' '),ph=normPhone(document.getElementById('f-phone').value),pin=document.getElementById('f-pin').value.trim();
    if(nm.length<2){w.textContent='আপনার নাম লিখুন।';document.getElementById('f-name').focus();return}
    if(!ph){w.textContent='সঠিক WhatsApp নম্বর লিখুন (যেমন 017XXXXXXXX)।';document.getElementById('f-phone').focus();return}
    if(!/^\d{4}$/.test(pin)){w.textContent='৪ সংখ্যার পাসওয়ার্ড দিন।';document.getElementById('f-pin').focus();return}
    if(!document.getElementById('f-ok').checked){w.textContent='শুরু করতে সম্মতির ঘরে টিক দিন।';return}
    const acc=accGet(),h=await pinHash(ph,pin);
    if(acc[ph]&&acc[ph]!==h&&!force){w.textContent='পাসওয়ার্ড মেলেনি। আবার চেষ্টা করুন।';
      rst.innerHTML=`<button type="button" class="lnk" id="fg">পাসওয়ার্ড ভুলে গেছেন?</button>`;
      document.getElementById('fg').onclick=()=>{rst.innerHTML=`<div class="note warnbox">এই ফোনে নতুন পাসওয়ার্ড বানালে এই নম্বরের আগের উত্তর ও ফলাফল এই ফোন থেকে মুছে যাবে।<button type="button" class="btn g wide" id="fgy">ঠিক আছে, নতুন পাসওয়ার্ড বানাই</button></div>`;
        document.getElementById('fgy').onclick=()=>{try{Object.keys(localStorage).filter(k=>k.endsWith(':'+ph)).forEach(k=>localStorage.removeItem(k))}catch(e){}enter(true)}};
      return}
    const isNew=!acc[ph];acc[ph]=h;accSet(acc);rst.innerHTML='';
    Object.assign(P,{name:nm,phone:ph,ok:true,in:true});load();save();
    if(isNew)send('lead',{name:nm,phone:ph,test:T.name});
    if(wantStart){applyOnly();go(1)}else showB()};
  document.getElementById('go1').onclick=()=>{if(COL.on)enter(false);else showB()};
  card.querySelectorAll('#f-pin').forEach(e=>{e.onkeydown=ev=>{if(ev.key==='Enter')enter(false)};e.oninput=()=>{const v=e.value.replace(/\D/g,'').slice(0,4);if(v!==e.value)e.value=v}});
  if(P.in)showB();
  const sheet=document.getElementById('sheet');
  const start=(name,href,k)=>{if(name===T.name){if(k)A._only=[k];else delete A._only;sheet.classList.add('hide');go(1)}
    else{save();location.href=href+'#start'+(k?'&only='+k:'')}};
  card.querySelectorAll('button.tile').forEach(btn=>btn.onclick=()=>{const c=CH[+btn.dataset.i],parts=c.parts||[];
    if(!parts.length&&!c.sub){start(c.name,c.href,null);return}
    let sel=null;
    const partTiles=parts.length?`<div class="ptiles" style="--n:${parts.length+1>4?3:parts.length+1}">${[['', 'পুরো টেস্ট','grid'],...parts.map(k=>[k,PARTS[k]||k,k])].map(([k,l,ic])=>`<button type="button" class="pt ${c.sub&&!k?'on':''}" data-k="${k}">${ICO(ic)}<span>${c.sub?'':(k?'শুধু ':'')}${esc(l)}</span></button>`).join('')}</div>`:'';
    sheet.innerHTML=`<div class="shbox" role="dialog" aria-modal="true" style="--tc:${c.c||'#0f5a46'}"><button type="button" class="x" aria-label="বন্ধ করুন">✕</button>
      <div class="shh">${ICO(c.icon||c.name)}<div><h3>${esc(c.label)}</h3><p>${esc(c.desc||'')}</p></div></div>
      ${c.sub?`${parts.length?`<h4>${ICO('search')}কী যাচাই করবেন?</h4>`+partTiles:''}<h4>${ICO('child')}বয়স বাছুন</h4><div class="ages">${c.sub.map((s,j)=>`<button type="button" class="age" data-j="${j}">${ICO(s.icon)}<b>${esc(s.label)}</b><span>শুরু করুন →</span></button>`).join('')}</div>`
      :`<h4>${ICO('search')}কী যাচাই করবেন?</h4>`+partTiles}</div>`;
    sheet.classList.remove('hide');
    sheet.querySelector('.x').onclick=()=>sheet.classList.add('hide');
    sheet.onclick=e=>{if(e.target===sheet)sheet.classList.add('hide')};
    sheet.querySelectorAll('.pt').forEach(b=>b.onclick=()=>{const k=b.dataset.k||null;
      if(c.sub){sel=k;sheet.querySelectorAll('.pt').forEach(x=>x.classList.toggle('on',x===b))}else start(c.name,c.href,k)});
    sheet.querySelectorAll('.age').forEach(b=>b.onclick=()=>{const s=c.sub[+b.dataset.j];start(s.name,s.href,sel)});
    const f=sheet.querySelector('.pt,.age');if(f)f.focus()});
}
const AD=CONFIG.banners,APP=CONFIG.app||{},CT=CONFIG.contact||{},CM=CONFIG.community||{};
const FB='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v2.9h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12z"/></svg>';
// ---- রোগীর আইডি: মাসের শুরু থেকে সেকেন্ড গুনে সিরিয়াল, তারপর মাস ও বছর (যেমন 0845213-1226) ----
function pid(){if(!A._id){const d=new Date(),m=new Date(d.getFullYear(),d.getMonth(),1);
  A._id=String(Math.floor((d-m)/1000)).padStart(7,'0')+'-'+String(d.getMonth()+1).padStart(2,'0')+String(d.getFullYear()).slice(-2);save()}return A._id}
const waLocal=()=>{const d=String(CT.whatsapp||'').replace(/\D/g,'');const l=d.startsWith('880')?'0'+d.slice(3):d;return l.length===11?l.slice(0,5)+'-'+l.slice(5):l};
const wa=t=>'https://wa.me/'+String(CT.whatsapp).replace(/\D/g,'')+'?text='+encodeURIComponent((A._id?'রোগীর আইডি: '+A._id+'\n':'')+t);
const WA='<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/></svg>';
const BI={
quran:'<path d="M12 7c-2.6-1.8-5.5-2.2-8-1.6v12c2.5-.6 5.4-.2 8 1.6 2.6-1.8 5.5-2.2 8-1.6v-12c-2.5-.6-5.4-.2-8 1.6Z"/><path d="M12 7v12"/><path d="m5 21 7-3 7 3"/>',
cal30:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><text x="12" y="18.3" text-anchor="middle" font-size="7.2" font-weight="700" fill="currentColor" stroke="none" font-family="Hind Siliguri,sans-serif">৩০</text>',
shield:'<path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
noeye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/><path d="M4 20 20 4"/>',
moon:'<path d="M15 3.5a8.5 8.5 0 1 0 5.5 14.6A9.5 9.5 0 1 1 15 3.5Z"/><path d="m17 7 .8 1.7 1.8.2-1.4 1.2.4 1.9-1.6-1-1.6 1 .4-1.9-1.4-1.2 1.8-.2Z"/>',
chain:'<path d="M9.5 14.5 8 16a3.5 3.5 0 0 1-5-5l3-3a3.5 3.5 0 0 1 5 0"/><path d="m14.5 9.5 1.5-1.5a3.5 3.5 0 0 1 5 5l-3 3a3.5 3.5 0 0 1-5 0"/><path d="M10 4V2M14 22v-2M4 10H2M22 14h-2"/>',
sunmoon:'<circle cx="8" cy="9" r="3.2"/><path d="M8 2.8v1.3M8 13.9v1.3M1.8 9h1.3M12.9 9h1.3M3.6 4.6l.9.9M11.5 12.5l.9.9M3.6 13.4l.9-.9M11.5 5.5l.9-.9"/><path d="M19.5 13.5a4.5 4.5 0 1 1-4.7-5 3.6 3.6 0 0 0 4.7 5Z"/>',
brain:'<path d="M9 4.5A3 3 0 0 0 4.5 7a3 3 0 0 0-1 5.2A3.2 3.2 0 0 0 6 17.5a3 3 0 0 0 6 .5V6a2.5 2.5 0 0 0-3-1.5Z"/><path d="M15 4.5A3 3 0 0 1 19.5 7a3 3 0 0 1 1 5.2 3.2 3.2 0 0 1-2.5 5.3 3 3 0 0 1-6 .5"/>',
home:'<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z"/>',
hands:'<path d="M11 21v-6.5L7.8 9.6a1.4 1.4 0 0 0-2.5 1.2l1.3 3.4"/><path d="M5.3 10.8 4 6.5a1.3 1.3 0 0 0-2.5.6L3 13.5c.5 2.2 2 4 4 5l1.5.8V21"/><path d="M13 21v-6.5l3.2-4.9a1.4 1.4 0 0 1 2.5 1.2l-1.3 3.4"/><path d="M18.7 10.8 20 6.5a1.3 1.3 0 0 1 2.5.6L21 13.5c-.5 2.2-2 4-4 5l-1.5.8V21"/>',
cross:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
cup:'<path d="M6.5 9h11l-1.3 9a2.6 2.6 0 0 1-2.6 2.2h-3.2A2.6 2.6 0 0 1 7.8 18Z"/><path d="M5 9h14"/><path d="M10 9V6h4v3"/><path d="M12 6V3"/>',
raqi:'<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20.5c.6-4 3.4-6.5 7-6.5s6.4 2.5 7 6.5"/><path d="M8.5 5.2C9 3.5 10.4 2.6 12 2.6s3 .9 3.5 2.6"/>',
family:'<circle cx="8" cy="7" r="2.6"/><circle cx="16.5" cy="8" r="2.2"/><path d="M3.5 19c.4-3.4 2.2-5.4 4.5-5.4s4.1 2 4.5 5.4"/><path d="M12.8 19c.4-2.8 1.8-4.4 3.7-4.4s3.3 1.6 3.7 4.4"/>',
rings:'<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="m13.5 4 1.5 2.5L16.5 4"/>',
baby:'<circle cx="12" cy="12" r="8.5"/><path d="M9 10.5h.01M15 10.5h.01"/><path d="M9.5 14.5a3.5 3.5 0 0 0 5 0"/><path d="M12 3.5c-1 1-1 2.3 0 3"/>',
bag:'<rect x="3.5" y="7.5" width="17" height="12.5" rx="2"/><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2"/><path d="M3.5 12.5h17"/>',
shop:'<path d="M4 9.5 5.5 4h13L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.5 11.5V20h13v-8.5"/><path d="M10 20v-4.5h4V20"/>',
coin:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.5 9.8c0-1.2 1.1-1.8 2.5-1.8s2.5.6 2.5 1.7c0 2.6-5 1.4-5 4.3 0 1 1.1 1.8 2.5 1.8s2.5-.6 2.5-1.8"/>',
bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.6"/><path d="M14.5 4.5h3l-3 3h3"/>',
plane:'<path d="M21 3 3 10.5l7 2.5 2.5 7Z"/><path d="m10 13 4.5-4.5"/>',
book:'<path d="M5 4.5h11.5a2 2 0 0 1 2 2V20H7a2 2 0 0 1-2-2Z"/><path d="M5 18a2 2 0 0 1 2-2h11.5"/><path d="M9 8.5h6"/>',
leaf:'<path d="M5 19C4 11 9 5 19.5 4.5 19.5 14 14 19 5 19Z"/><path d="M5 19 13 11"/>',
},bico=n=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BI[n]||''}</svg>`;
function banner(k,big,stick){const a=AD[k];if(!a)return '';const tag=a.link?'a':'div';
  const href=a.link==='wa'?wa((a.wa||'আসসালামু আলাইকুম। '+a.t+' সম্পর্কে জানতে চাই।')+'\n(ব্যানার: '+(T.ask||'')+' · '+k+')'):a.link;
  const ic=(a.ic||'').split(',').map(x=>x.trim()).filter(x=>BI[x]);
  return `<${tag} class="ad ${big?'adbig':''} ${stick?'stick':''} ${ic.length?'hasic':''} ${a.cls||''}" ${a.link?`href="${esc(href)}" target="_blank" rel="noopener"`:''} style="--ac:${a.c}${a.g?';--ag:'+a.g:''}">
  ${ic.length?`<div class="adic">${ic.map((n,i)=>`<span class="i${i}">${bico(n)}</span>`).join('')}</div>`:''}
  <div class="adph">${a.k?`<small>${esc(a.k)}</small>`:''}<strong>${esc(a.t)}</strong><span>${esc(a.s)}</span>${a.btn?`<b class="adbtn">${esc(a.btn)}</b>`:''}</div>
  ${a.img?`<img src="${esc(a.img)}" alt="${esc(a.t)}">`:''}</${tag}>`}
function pdfBox(R){
  const M=CONFIG.pdf||{self:{all:'self-all',parts:{ayn:'nazar',hasad:'hasad',jinn:'jinn',sihr:'sihr',was:'was'}},child0:'baby',child3:'baby',critical:'critical',proxy:'absent',home:'home',career:'career',marriage:'marriage',biz:'business'};
  const NM={nazar:'বদনজরের',hasad:'হাসাদের',jinn:'জিনের',sihr:'জাদুর',was:'ওয়াসওয়াসার','self-all':'সম্পূর্ণ',baby:'শিশুর',critical:'রোগীর',absent:'প্রিয়জনের',home:'ঘরের',career:'ক্যারিয়ারের',marriage:'বিয়ের',business:'ব্যবসার'};
  const m=M[T.name];if(!m)return '';
  const ic='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>';
  const a=(f,label,sub,main)=>`<a class="pdfb ${main?'main':''}" href="ruqyah/${f}.pdf" download="${NM[f]}-রুকইয়াহ.pdf" target="_blank" rel="noopener">${ic}<span>${esc(label)}${sub?`<small>${esc(sub)}</small>`:''}</span></a>`;
  let body='';
  if(typeof m==='string')body=a(m,'রুকইয়াহ পিডিএফ ডাউনলোড','আয়াত, হাদিস ও দোয়া — শুধু আরবি',true);
  else{const parts=R.filter(r=>m.parts[r.k]).sort((x,y)=>y.p-x.p);
    body=parts.map((r,i)=>a(m.parts[r.k],NM[m.parts[r.k]]+' রুকইয়াহ','আপনার ফলাফল '+bn(r.p)+'%',i===0&&r.p>0)).join('')+a(m.all,'সবগুলো একসাথে','বদনজর → হাসাদ → জিন → জাদু → ওয়াসওয়াসা',false);}
  return `<div class="pdfx"><h3>আপনার জন্য রুকইয়াহ</h3><p>প্রতিদিন একবার পড়ুন · আয়াত, হাদিস ও দোয়া · শুধু আরবি</p><div class="pdfl">${body}</div></div>`}
function sponsor(){const P=CONFIG.sponsor||{};if(!P.show||!P.t)return '';
  const tel=P.phone?String(P.phone).replace(/[^\d+]/g,''):'';
  AD._sp={k:'বিজ্ঞাপন',t:P.t,s:(P.s||'')+(P.phone?(P.s?' · ':'')+P.phone:''),link:P.link||(tel?'tel:'+tel:''),img:P.img||'',c:P.c||'#34495e',ic:P.ic||'',btn:tel&&!P.link?'কল করুন':(P.link?'বিস্তারিত':'')};
  return banner('_sp')}
function bindAds(){card.querySelectorAll('.ad img').forEach(i=>{i.onerror=()=>i.remove();if(i.complete&&!i.naturalWidth)i.remove()})}
const IC={ok:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',pen:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
mic:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3" fill="currentColor"/><path d="M5 10v1a7 7 0 0 0 14 0v-1"/><path d="M12 18v4"/><path d="M8 22h8"/></svg>'};
let rev=null;
function openDet(id){const t=document.getElementById('d-'+id);t.classList.remove('hide');document.getElementById('ms-'+id).classList.remove('hide');
  const sv=document.getElementById('sv-'+id);if(sv)sv.classList.remove('hide');const sd=document.getElementById('sd-'+id);if(sd)sd.classList.add('hide');return t}
function closeDet(id){if(recId===id)stopRec();const t=document.getElementById('d-'+id);D[id]=t.value.trim();save();
  ['d-','ms-','sv-'].forEach(p=>{const e=document.getElementById(p+id);if(e)e.classList.add('hide')});
  const sd=document.getElementById('sd-'+id);if(sd)sd.classList.toggle('hide',!D[id])}
function detOpen(id){return !document.getElementById('d-'+id).classList.contains('hide')}
function state(s){
  const ids=qv(s).map(j=>s.k+j);
  const cur=rev??ids.find(id=>A[id]===undefined)??null;
  ids.forEach(id=>{const el=document.getElementById('q-'+id);el.classList.remove('fly');
    const c=id===cur,g=!c&&A[id]!==undefined,lk=!c&&!g;
    el.classList.toggle('cur',c);el.classList.toggle('gone',g);el.classList.toggle('lock',lk);el.inert=lk||g;
    document.getElementById('nq-'+id).classList.toggle('hide',!(c&&A[id]!==undefined&&!detOpen(id)))});
  const n=ids.filter(id=>A[id]!==undefined).length;
  document.getElementById('cnt').textContent=`উত্তর দেওয়া হয়েছে ${bn(n)} / ${bn(ids.length)}`;
  const ub=document.getElementById('undo');ub.disabled=!ids.some(id=>A[id]!==undefined&&id!==cur);
  document.getElementById('alldone').classList.toggle('hide',cur!==null);
  return cur}
function fly(s,id){if(recId===id)stopRec();const el=document.getElementById('q-'+id);el.classList.add('fly');
  setTimeout(()=>{rev=null;const c=state(s);const tgt=c?document.getElementById('q-'+c):document.getElementById('alldone');
    tgt.scrollIntoView({behavior:'smooth',block:'center'})},reduce?0:380)}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---- একটা একটা করে প্রশ্ন (জরুরি ও প্রেক্ষাপট ভাগের জন্য) ----
let srev=null;
function stk(items){
  const cur=srev??(items.find(it=>!it.done())||{}).id??null;
  items.forEach(it=>{const el=document.getElementById('q-'+it.id);el.classList.remove('fly');
    const c=it.id===cur,g=!c&&it.done(),lk=!c&&!g;
    el.classList.toggle('cur',c);el.classList.toggle('gone',g);el.classList.toggle('lock',lk);el.inert=lk||g});
  const n=items.filter(it=>it.done()).length;
  document.getElementById('cnt').textContent=`উত্তর দেওয়া হয়েছে ${bn(n)} / ${bn(items.length)}`;
  document.getElementById('undo').disabled=!items.some(it=>it.done()&&it.id!==cur);
  document.getElementById('alldone').classList.toggle('hide',cur!==null);
  return cur}
function sfly(items,id){const el=document.getElementById('q-'+id);el.classList.add('fly');
  setTimeout(()=>{srev=null;const c=stk(items);const t=c?document.getElementById('q-'+c):document.getElementById('alldone');
    t.scrollIntoView({behavior:'smooth',block:'center'})},reduce?0:380)}
function bindStk(items){
  document.getElementById('undo').onclick=()=>{const cur=srev??(items.find(it=>!it.done())||{}).id;
    const ci=cur!=null?items.findIndex(it=>it.id===cur):items.length;
    const prev=items.slice(0,ci).reverse().find(it=>it.done());
    if(prev){srev=prev.id;stk(items);document.getElementById('q-'+prev.id).scrollIntoView({behavior:'smooth',block:'center'})}}}
const STKHEAD=`<div class="qstat"><span id="cnt"></span><button type="button" class="undo" id="undo">↶ আগের প্রশ্ন</button></div>`;
function infoSection(i){
  const s=V()[i];srev=null;
  const items=s.q.map((q,j)=>({id:s.k+j,done:()=>A[s.k+j]!==undefined}));
  card.innerHTML=banner(s.k,false,true)+`<h2>${bn(i+1)}. ${s.t}</h2><p class="lead">${esc(s.lead||'')}</p>`+STKHEAD+
  s.q.map((q,j)=>{const id=s.k+j,v=A[id]??'';
    const ch=q.type==='text'?`<textarea class="det" id="i-${id}" rows="2" placeholder="এখানে লিখুন">${esc(String(v))}</textarea>
      <button type="button" class="btn p nq2" data-id="${id}">পরের প্রশ্ন →</button>`:
     `<div class="opts">`+(Array.isArray(q.o)?q.o:q.type==='ynd'?['হ্যাঁ','না','জানি না']:['হ্যাঁ','না']).map(o=>`<label><input type="radio" name="${id}" value="${o}" ${v===o?'checked':''}><span>${o}</span></label>`).join('')+`</div>
      <button type="button" class="lnk skp" data-id="${id}">এড়িয়ে যান →</button>`;
    return `<div class="q iq" id="q-${id}">${q.h?`<h3 class="ih">${esc(q.h)}</h3>`:''}<p class="qt"><b>${bn(j+1)}.</b>${esc(q.q)}</p>${ch}</div>`}).join('')+
  `<div class="done hide" id="alldone">✓ এই ভাগের সব প্রশ্ন শেষ</div>
  <div class="nav"><button class="btn g" id="pv">← আগের ধাপ</button><button class="btn ${i===V().length-1?'a':'p'}" id="nx">${i===V().length-1?'সাবমিট করুন ✓':'পরের ধাপ →'}</button></div>`;
  bindAds();stk(items);bindStk(items);
  card.querySelectorAll('.iq input').forEach(r=>r.onchange=()=>{A[r.name]=r.value;save();sfly(items,r.name)});
  card.querySelectorAll('.iq textarea').forEach(t=>t.oninput=()=>{A[t.id.slice(2)]=t.value.trim();save()});
  card.querySelectorAll('.nq2,.skp').forEach(b=>b.onclick=()=>{const id=b.dataset.id;
    if(A[id]===undefined){const t=document.getElementById('i-'+id);A[id]=t?t.value.trim():''}save();sfly(items,id)});
  document.getElementById('pv').onclick=()=>go(step-1);
  document.getElementById('nx').onclick=()=>go(step+1);
}
function gateSection(i){
  const s=V()[i],G=s.gate||{};
  const yes=()=>s.q.some((q,j)=>A[s.k+j]==='হ্যাঁ');
  const items=(s.ages?[{id:'_age',done:()=>A._age!==undefined}]:[]).concat(s.q.map((q,j)=>({id:s.k+j,done:()=>A[s.k+j]!==undefined})));
  const draw=()=>{srev=null;
  card.innerHTML=banner(s.k,false,true)+`<h2>${bn(i+1)}. ${s.t}</h2><p class="lead">${esc(s.lead||'')}</p>`+STKHEAD+
   (s.ages?`<div class="q iq agebox" id="q-_age"><p class="qt"><b>★</b>${esc(s.ages.q)}</p><div class="opts">`+s.ages.o.map(([l,v])=>`<label><input type="radio" name="_age" value="${v}" ${A._age===v?'checked':''}><span>${esc(l)}</span></label>`).join('')+`</div></div>`:'')+
   s.q.map((q,j)=>{const id=s.k+j,v=A[id]||'';return `<div class="q iq" id="q-${id}"><p class="qt"><b>${bn(j+1)}.</b>${esc(q.q)}</p><div class="opts">`+['হ্যাঁ','না'].map(o=>`<label><input type="radio" name="${id}" value="${o}" ${v===o?'checked':''}><span>${o}</span></label>`).join('')+`</div></div>`}).join('')+
   `<div class="done hide" id="alldone">✓ এই ভাগের সব প্রশ্নের উত্তর দেওয়া হয়েছে</div>
   <div class="nav"><button class="btn g" id="pv">← আগের ধাপ</button><button class="btn p" id="nx">পরের ধাপ →</button><p class="warn" id="wn"></p></div>`;
  bindAds();stk(items);bindStk(items);
  card.querySelectorAll('.iq input').forEach(r=>r.onchange=()=>{A[r.name]=r.value;save();
    document.getElementById('q-'+r.name).classList.remove('miss');sfly(items,r.name)});
  document.getElementById('pv').onclick=()=>go(step-1);
  document.getElementById('nx').onclick=()=>{const w=document.getElementById('wn');
    const miss=items.filter(it=>!it.done());
    if(miss.length){srev=null;stk(items);const el=document.getElementById('q-'+miss[0].id);el.classList.add('miss');
      w.textContent=`আরও ${bn(miss.length)}টি প্রশ্নের উত্তর বাকি আছে।`;el.scrollIntoView({behavior:'smooth',block:'center'});return}
    A._danger=yes();save();if(A._danger)alarm();else go(step+1)};
  };
  const alarm=()=>{
   const list=s.q.filter((q,j)=>A[s.k+j]==='হ্যাঁ').map(q=>`<li>${esc(q.q)}</li>`).join('');
   card.innerHTML=`<div class="danger"><h2>${esc(G.title||'')}</h2><p>${esc(G.text||'')}</p><ul>${list}</ul><p>${esc(G.ruqyah||'')}</p></div>
   ${CT.whatsapp?`<a class="wa" target="_blank" rel="noopener" href="${wa(G.wa||'আসসালামু আলাইকুম। আমার শিশুর জরুরি লক্ষণ দেখা দিয়েছে, পরামর্শ চাই।')}">${WA}<span>রাকির সাথে কথা বলুন</span></a>`:''}
   ${G.stop?'':`<button class="btn g wide" id="cont">${esc(G.cont||'তারপরও টেস্ট চালিয়ে যেতে চাই')}</button>`}
   <button class="btn g wide" id="back">← উত্তর বদলাতে চাই</button>`;
   window.scrollTo({top:0});
   const cb=document.getElementById('cont');if(cb)cb.onclick=()=>go(step+1);
   document.getElementById('back').onclick=draw;
  };
  draw();
}
function section(i){
  const s=V()[i];rev=null;if(s.info)return infoSection(i);if(s.gate)return gateSection(i);
  card.innerHTML=banner(s.k,false,true)+`<h2 class="sh">${I[s.k]?ICO(s.k):''}<span>${bn(i+1)}. ${s.t}</span></h2>${s.lead?`<p class="lead"><b>${esc(s.lead)}</b></p>`:''}
  ${onlyBadge()}<div class="hintrow"><span>${ICO('tap')}উত্তর বাছুন</span><span>${IC.pen}${IC.mic}বিবরণ <small>(ঐচ্ছিক)</small></span></div>
  <div id="qalert"></div><div class="qstat"><span id="cnt"></span><button type="button" class="undo" id="undo">↶ আগের প্রশ্ন</button></div>`+
  qv(s).map((j,n)=>{const q=s.q[j],id=s.k+j;return `<div class="q" id="q-${id}"><p class="qt"><b>${bn(n+1)}.</b>${q.q}</p><div class="arow"><div class="opts" role="radiogroup">`+
   optsOf(s,q).map(([l,v])=>`<label><input type="radio" name="${id}" value="${v}" ${A[id]===v?'checked':''}><span>${l}</span></label>`).join('')+`</div><div class="ic"><button type="button" class="icb pen" data-for="${id}" aria-label="লিখে বিবরণ দিন" title="লিখে বিবরণ দিন">${IC.pen}</button><button type="button" class="icb micb" data-for="${id}" aria-label="বলে বিবরণ দিন" title="বলে বিবরণ দিন">${IC.mic}</button></div></div>
   <textarea class="det hide" id="d-${id}" placeholder="কবে থেকে, কেমন হয়, কত ঘন ঘন…">${esc(D[id]||'')}</textarea>
   <p class="mic hide" id="ms-${id}"></p>
   <button type="button" class="sv hide" id="sv-${id}">${IC.ok}<span>সেভ করুন</span></button>
   <p class="saved ${D[id]?'':'hide'}" id="sd-${id}">✓ বিবরণ সেভ হয়েছে — বদলাতে কলমে চাপুন</p>
   <button type="button" class="btn p nq hide" id="nq-${id}">পরের প্রশ্ন →</button></div>`}).join('')+
  `<div class="done hide" id="alldone">✓ এই ভাগের সব প্রশ্নের উত্তর দেওয়া হয়েছে</div>
  <div class="nav"><button class="btn g" id="pv">← আগের ধাপ</button><button class="btn ${i===V().length-1?'a':'p'}" id="nx">${i===V().length-1?'সাবমিট করুন ✓':'পরের ধাপ →'}</button><p class="warn" id="wn"></p></div>`;
  bindAds();state(s);
  const showAlert=()=>{const qa=document.getElementById('qalert');const h=qv(s).map(j=>s.q[j].alert&&A[s.k+j]>0?s.q[j].alert:'').filter(Boolean).join('');qa.innerHTML=h};showAlert();
  card.querySelectorAll('input').forEach(r=>r.onchange=()=>{const id=r.name;A[id]=+r.value;save();showAlert();
    document.getElementById('q-'+id).classList.remove('miss');
    if(detOpen(id)){rev=id;state(s)}else fly(s,id)});
  card.querySelectorAll('.nq').forEach(b=>b.onclick=()=>{const id=b.id.slice(3);if(detOpen(id))closeDet(id);fly(s,id)});
  card.querySelectorAll('.sv').forEach(b=>b.onclick=()=>{const id=b.id.slice(3);closeDet(id);
    if(A[id]!==undefined){rev=null;fly(s,id)}});
  card.querySelectorAll('.pen').forEach(b=>b.onclick=()=>openDet(b.dataset.for).focus());
  card.querySelectorAll('.det').forEach(t=>t.oninput=()=>{D[t.id.slice(2)]=t.value.trim();save()});
  card.querySelectorAll('.micb').forEach(b=>b.onclick=()=>{const id=b.dataset.for,t=openDet(id);
    if(SR)listen(id,b);else{document.getElementById('ms-'+id).textContent='এই ব্রাউজারে সরাসরি ভয়েস চালু হয় না। ফর্মটি Chrome-এ খুলুন, অথবা লেখার ঘরে চাপ দিয়ে ফোনের কিবোর্ডের মাইক ব্যবহার করুন।';t.focus()}});
  document.getElementById('undo').onclick=()=>{const ids=qv(s).map(j=>s.k+j);const cur=rev??ids.find(id=>A[id]===undefined);
    const ci=cur?ids.indexOf(cur):ids.length;const prev=ids.slice(0,ci).reverse().find(id=>A[id]!==undefined);
    if(prev){if(recId)stopRec();rev=prev;state(s);document.getElementById('q-'+prev).scrollIntoView({behavior:'smooth',block:'center'})}};
  document.getElementById('pv').onclick=()=>go(step-1);
  document.getElementById('nx').onclick=()=>{
    const miss=qv(s).map(j=>s.k+j).filter(id=>A[id]===undefined);
    if(miss.length){rev=null;state(s);document.getElementById('q-'+miss[0]).classList.add('miss');
      document.getElementById('wn').textContent=`আরও ${bn(miss.length)}টি প্রশ্নের উত্তর বাকি আছে।`;
      document.getElementById('q-'+miss[0]).scrollIntoView({behavior:'smooth',block:'center'});return}
    go(step+1)};
}
function level(p){return p>=75?'খুব বেশি':p>=50?'বেশি':p>=25?'মাঝারি':'কম'}
function result(){
  const R=RESv().map(r=>{let sum=0,n=0;SCv().forEach(s=>s.q.forEach((q,j)=>{if(q.cat===r.k){const w=q.w||1,mx=s.opts?Math.max(...s.opts.map(o=>o[1])):2;n+=w*mx;sum+=(A[s.k+j]||0)*w}}));return {...r,p:n?Math.round(sum/n*100):0,sum,n}});
  LASTR=R;
  const IS=S.filter(s=>s.info&&vis(s));const info=IS.flatMap(s=>s.q.map((q,j)=>A[s.k+j]?`• ${q.q} — ${A[s.k+j]}`:'').filter(Boolean));
  const unchk=IS.flatMap(s=>s.q.filter((q,j)=>q.check&&A[s.k+j]==='না').map(q=>q.short||q.q));
  const top=[...R].sort((a,b)=>b.p-a.p)[0];
  let txt=R.map(r=>`${r.t}: ${bn(r.p)}% (${level(r.p)})`).join('\n');
  const notes=SCv().flatMap(s=>s.q.map((q,j)=>D[s.k+j]?`• ${q.q}\n  — ${D[s.k+j]}`:'').filter(Boolean));
  if(notes.length)txt+='\n\nবিবরণ:\n'+notes.join('\n');
  if(info.length)txt+='\n\nঅন্যান্য তথ্য:\n'+info.join('\n');
  const GS=S.find(s=>s.gate);
  const prev=histGet().filter(x=>x.t===T.name&&x.pid!==pid()).pop();
  const cmpHTML=prev&&!CONFIG.hideBars?`<div class="note cmp"><b>আগের টেস্টের সাথে তুলনা</b> (${bn(new Date(prev.d).getDate())}/${bn(new Date(prev.d).getMonth()+1)}, আইডি ${esc(prev.pid)})`+R.filter(r=>prev.s[r.k]!==undefined).map(r=>{const a=prev.s[r.k],d=r.p-a;return `<div class="cr"><span>${r.t}</span><em>${bn(a)}% → ${bn(r.p)}% <i class="${d<0?'dn':d>0?'up':''}">${d<0?'▼ কমেছে':d>0?'▲ বেড়েছে':'একই'}</i></em></div>`}).join('')+'</div>':'';
  const planHTML=typeof CONFIG.plan==='function'?CONFIG.plan({R,top,A,danger:!!A._danger,bn,esc,docq:SCv().flatMap(s=>qv(s).filter(x=>s.q[x].doc&&A[s.k+x]>0).map(x=>s.q[x].q))}):'';
  card.innerHTML=`<div class="rhead" style="--tc:${(CH.find(c=>c.name===T.name||(c.sub||[]).some(x=>x.name===T.name))||{}).c||'#0f5a46'}">${ICO(T.icon||T.name)}<div><small>ফলাফল</small><h2>${esc(T.ask)}</h2>${ONLY()?`<span class="onlyb">${ICO(ONLY()[0])}শুধু ${esc(partName(ONLY()[0]))} যাচাই</span>`:''}</div></div>`+(A._danger?'':banner('result',false,true))+cmpHTML+(A._danger&&GS?`<div class="danger"><h2>${esc(GS.gate.title||'')}</h2><p>${esc(GS.gate.text||'')}</p></div>`:'')+(typeof CONFIG.top==='function'?CONFIG.top({A}):'')+`<p class="pid">রোগীর আইডি: <b>${esc(pid())}</b><span>রাকির সাথে কথা বলার সময় এই নম্বরটি বলুন</span></p>
  <div class="big"><strong>${bn(top.p)}%</strong><div>${typeof CONFIG.bigText==='function'?CONFIG.bigText(top):top.p===0?'কোনো লক্ষণ মেলেনি':ONLY()?`<b>${top.t}</b>-এর লক্ষণ মিলেছে`:`সবচেয়ে বেশি লক্ষণ মিলেছে <b>${top.t}</b>-এর সাথে`}<br><span class="lv">মাত্রা: ${level(top.p)}</span></div></div>
  <div class="res">`+R.map(r=>`<div class="row"><div class="h"><span>${r.t}</span><em>${bn(r.p)}% · ${level(r.p)}</em></div><div class="meter"><i style="background:${r.c}" data-w="${r.p}"></i></div></div>`).join('')+`</div>
  ${SE.show&&!CONFIG.noSession&&!A._danger&&T.name!=='critical'&&top.p>0?`<a class="sesc" href="session.html#pid=${encodeURIComponent(pid())}&test=${encodeURIComponent(T.ask)}"><div class="sest">${ICO('mind')}<div><b>${esc(SE.title)}</b><span>${esc(SE.button)}</span></div></div><div class="sech"><i>${ICO('info')}${(()=>{const n=window.sessionDates&&window.sessionDates(1)[0];if(!n)return 'প্রতি '+esc(WD[SE.day]||'')+' '+esc(SE.time||'');const l=window.sessionLabel(n);return 'পরের সেশন: '+l.date+' · '+l.time})()}</i><i>${ICO('phone')}অনলাইনে, ${esc(SE.platform||'')}</i><i>৳ এন্ট্রি ফি ${bn(SE.fee)} টাকা</i></div><em>সিট বুক করুন →</em></a>`:''}
  ${A._danger?'':pdfBox(R)}
  ${typeof CONFIG.refer==='function'?CONFIG.refer({R,A,bn,esc,danger:!!A._danger}):''}${A._danger?'':sponsor()}
  <div class="acts"><button type="button" class="act" id="dl">${ICO('download')}<span>ফলাফলের ছবি<small>ডাউনলোড করুন</small></span></button><button type="button" class="act" id="sh">${ICO('share')}<span>প্রশ্ন ও উত্তর<small>শেয়ার বা কপি করুন</small></span></button></div><p class="warn" id="wn" style="color:var(--grn)"></p>
  ${planHTML}
  ${S.filter(s=>s.side&&s.note&&vis(s)).map(s=>s.note({A,s,bn,esc,tests:CONFIG.tests||[]})).join('')}
  ${CT.whatsapp&&CT.cta!==false?`<div class="cta"><h3>${esc(CT.title||'')}</h3>
   <a class="wa" target="_blank" rel="noopener" href="${wa(`আসসালামু আলাইকুম।${P.name?' আমি '+P.name+'।':''} আমি ${T.ask} দিয়েছি${ONLY()?', শুধু '+partName(ONLY()[0])+' যাচাই করেছি':''}। আমার ফলাফল:\n${R.map(r=>`${r.t}: ${bn(r.p)}%`).join('\n')}\n\nআমি এ বিষয়ে পরামর্শ চাই।`)}">${WA}<span>${esc(CT.talk||'')}</span></a>
   ${CT.webinar?`<a class="wa alt" target="_blank" rel="noopener" href="${wa(`আসসালামু আলাইকুম।${P.name?' আমি '+P.name+'।':''} আমি ফ্রি রুকইয়াহ ওয়েবিনারে যোগ দিতে চাই। অনুগ্রহ করে লিংকটি পাঠান।`)}">${WA}<span>${esc(CT.webinar)}</span></a>
   <p>${esc(CT.webinarNote||'')}</p>`:''}</div>`:''}
  ${CM.label?`<div class="comm">${[['facebook','fb',FB],['whatsapp','wc',WA]].map(([k,c,ic])=>CM[k]?`<a class="cm ${c}" target="_blank" rel="noopener" href="${esc(CM[k])}">${ic}<span>${esc(CM.label)}<small>${k==='facebook'?'Facebook গ্রুপ':'WhatsApp কমিউনিটি'}</small></span></a>`:`<span class="cm ${c} off">${ic}<span>${esc(CM.label)}<small>${k==='facebook'?'Facebook গ্রুপ':'WhatsApp কমিউনিটি'} · শীঘ্রই আসছে</small></span></span>`).join('')}</div>`:''}
  ${unchk.length?`<div class="note warnbox"><b>আগে এগুলো যাচাই করে নিন:</b> ${unchk.map(esc).join('; ')}। সাধারণ কারণ বাদ দিলে ফলাফল বেশি নির্ভরযোগ্য হবে।</div>`:''}
  ${CONFIG.hideBars?'':`<div class="note"><b>কীভাবে বুঝবেন:</b> ০–২৪% কম, ২৫–৪৯% মাঝারি, ৫০–৭৪% বেশি, ৭৫%+ খুব বেশি।${ONLY()?'':' কয়েকটি ভাগে একসাথে বেশি এলে তা সাধারণ ব্যাপার — একাধিক সমস্যা একসাথে থাকতে পারে।'}</div>`}
  ${!CONFIG.hideBars&&!CONFIG.noBlame&&!planHTML.includes('দোষী')?'<div class="note"><b>কাউকে সন্দেহ করবেন না:</b> কে করেছে বা কার নজর লেগেছে, তা এই টেস্ট বলে না। আন্দাজে কাউকে দোষারোপ করা গুনাহ — আল্লাহ বলেছেন, "তোমরা অধিক অনুমান থেকে বেঁচে থাকো" (সূরা হুজুরাত ১২)।</div>':''}
  ${R.find(r=>r.k==='was')?.p>=50?'<div class="note"><b>ওয়াসওয়াসা বেশি এসেছে:</b> রুকইয়াহর পাশাপাশি একজন মানসিক স্বাস্থ্য বিশেষজ্ঞের পরামর্শ নেওয়া ভালো — এর চিকিৎসা আছে এবং তা কার্যকর।</div>':''}
  <div class="note"><b>মনে রাখবেন:</b> এটি প্রাথমিক ধারণা মাত্র, নিশ্চিত রোগনির্ণয় নয়। শারীরিক লক্ষণের জন্য ডাক্তার দেখান, আর সঠিক রুকইয়াহ পরামর্শের জন্য অভিজ্ঞ রাকির সাথে কথা বলুন।</div>
  <h3 class="oth">${ICO('grid')}অন্য টেস্ট</h3><div class="grid sm">${CH.filter(c=>!c.own&&!c.soon).map(c=>`<a class="tile" style="--tc:${c.c||'#0f5a46'}" href="${esc(c.href)}${c.sub?'':'#start'}">${ICO(c.icon||c.name)}<b>${esc(c.label)}</b></a>`).join('')}</div>
  <div id="pushbox"></div><div class="nav"><button class="btn g wide" id="rs">↺ আবার শুরু করুন</button></div><div id="ov" class="sheet hide"></div>`;
  bindAds();if(CONFIG.hideBars)card.querySelectorAll('.big,.res').forEach(e=>e.remove());requestAnimationFrame(()=>card.querySelectorAll('.meter i').forEach(m=>m.style.width=m.dataset.w+'%'));
  if(P.phone){const h=histGet();if(!h.some(x=>x.pid===pid())){h.push({pid:pid(),t:T.name,ask:T.ask,href:location.pathname.split('/').pop()||'index.html',only:ONLY()?ONLY().join(','):'',d:Date.now(),s:Object.fromEntries(R.map(r=>[r.k,r.p])),top:top.p?top.t:'',tk:top.p?top.k:'',tp:top.p,fu:{}});histSet(h)}}
  pushOffer();
  if(COL.on&&P.phone&&!P.sent){send('result',{pid:pid(),prev:prev?prev.pid:'',top:top.p?top.k+' '+top.p:'',name:P.name,phone:P.phone,only:ONLY()?ONLY().join(','):'all',scores:R.map(r=>`${r.t}: ${r.p}%`).join(' | '),notes:notes.join('\n'),info:info.join('\n'),qa:qaText(R),test:T.name});P.sent=true;save()}
  document.getElementById('rs').onclick=()=>{for(const k in A)delete A[k];for(const k in D)delete D[k];P.sent=false;save();go(0)};
  const ov=document.getElementById('ov'),wn=document.getElementById('wn');
  const closeOv=()=>ov.classList.add('hide');ov.onclick=e=>{if(e.target===ov)closeOv()};
  document.getElementById('dl').onclick=async()=>{wn.textContent='ছবি তৈরি হচ্ছে…';
    let blob;try{blob=await resultImage(R,top)}catch(e){wn.textContent='ছবি তৈরি করা যায়নি — স্ক্রিনশট নিন।';return}
    wn.textContent='';const fname='ruqyah-result-'+pid()+'.png',url=URL.createObjectURL(blob);
    try{const a=document.createElement('a');a.href=url;a.download=fname;document.body.appendChild(a);a.click();a.remove()}catch(e){}
    const file=new File([blob],fname,{type:'image/png'}),canFile=!!(navigator.canShare&&navigator.canShare({files:[file]}));
    ov.innerHTML=`<div class="shbox imgbox"><button type="button" class="x" aria-label="বন্ধ করুন">✕</button><h3>${ICO('download')}ফলাফলের ছবি</h3>
      <img src="${url}" alt="ফলাফলের ছবি"><p class="hint">${ICO('info')}<span>ডাউনলোড না হলে ছবির ওপর চেপে ধরে রাখুন, তারপর "Download image" বা "ছবি সেভ করুন" চাপুন।</span></p>
      <div class="acts"><a class="act" href="${url}" download="${fname}">${ICO('download')}<span>আবার ডাউনলোড</span></a>${canFile?`<button type="button" class="act" id="shimg">${ICO('share')}<span>ছবি শেয়ার</span></button>`:''}</div></div>`;
    ov.classList.remove('hide');ov.querySelector('.x').onclick=closeOv;
    const si=document.getElementById('shimg');if(si)si.onclick=()=>navigator.share({files:[file],title:T.ask+' — ফলাফল'}).catch(()=>{})};
  document.getElementById('sh').onclick=async()=>{const text=qaText(R);
    if(navigator.share){try{await navigator.share({title:T.ask+' — ফলাফল',text});return}catch(e){if(e&&e.name==='AbortError')return}}
    ov.innerHTML=`<div class="shbox"><button type="button" class="x" aria-label="বন্ধ করুন">✕</button><h3>${ICO('share')}প্রশ্ন ও উত্তর</h3>
      <textarea class="det qa" readonly rows="10">${esc(text)}</textarea>
      <div class="acts"><button type="button" class="act" id="cpy">${ICO('copy')}<span>কপি করুন</span></button><a class="act" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(text)}">${WA}<span>WhatsApp-এ পাঠান</span></a></div><p class="warn" id="cpm" style="color:var(--grn)"></p></div>`;
    ov.classList.remove('hide');ov.querySelector('.x').onclick=closeOv;
    document.getElementById('cpy').onclick=async()=>{const m=document.getElementById('cpm');
      try{await navigator.clipboard.writeText(text);m.textContent='কপি হয়েছে ✓'}catch(e){const t=ov.querySelector('.qa');t.focus();t.select();m.textContent='লেখাটি বাছাই করা হয়েছে — চেপে ধরে "Copy" চাপুন।'}}};
}
// ---- প্রশ্ন ও উত্তরের লেখা (শেয়ার/কপির জন্য) ----
function ansLabel(s,q,v){if(v===undefined||v==='')return null;if(s.info||s.gate)return String(v);const o=optsOf(s,q).find(x=>x[1]===v);return o?o[0]:String(v)}
function qaText(R){const d=new Date(),L=[];
  L.push(T.ask+' — ফলাফল');if(ONLY())L.push('যাচাই করা হয়েছে: শুধু '+partName(ONLY()[0]));
  if(P.name)L.push('নাম: '+P.name);if(P.phone)L.push('WhatsApp: '+P.phone);
  L.push('রোগীর আইডি: '+pid()+' · তারিখ: '+bn(d.getDate())+'/'+bn(d.getMonth()+1)+'/'+bn(d.getFullYear()));L.push('');
  if(CONFIG.hideBars)R.forEach(r=>L.push(`${r.t}: ${bn(r.sum)}/${bn(r.n)}`));else R.forEach(r=>L.push(`${r.t}: ${bn(r.p)}% (${level(r.p)})`));
  L.push('','—— প্রশ্ন ও উত্তর ——');
  V().forEach(s=>{const rows=[];if(s.ages&&A._age!==undefined){const o=s.ages.o.find(x=>x[1]===A._age);if(o)rows.push(`• ${s.ages.q} — ${o[0]}`)}
    let n=0;(scored(s)?qv(s):s.q.map((q,j)=>j)).forEach(j=>{const q=s.q[j],id=s.k+j,a=ansLabel(s,q,A[id]);n++;
      if(a===null&&!D[id])return;rows.push(`${bn(n)}. ${q.q} — ${a===null?'উত্তর দেওয়া হয়নি':a}`+(D[id]?`\n   বিবরণ: ${D[id]}`:''))});
    if(rows.length){L.push('','【'+s.t+'】');L.push(...rows)}});
  L.push('','—— সাপোর্ট দরকার হলে ——');if(CT.whatsapp)L.push('WhatsApp: '+waLocal()+' (wa.me/'+String(CT.whatsapp).replace(/\D/g,'')+')');L.push('কথা বলার সময় রোগীর আইডি বলুন: '+pid());L.push('ruqyah-fast-test.netlify.app');return L.join('\n')}
// ---- ফলাফলের ছবি: প্রতিবার একই নকশায় ক্যানভাসে আঁকা ----
async function resultImage(R,top){
  try{await Promise.all(['700 48px "Hind Siliguri"','500 30px "Hind Siliguri"','700 52px "Noto Serif Bengali"'].map(f=>document.fonts.load(f)))}catch(e){}
  const W=1080,pad=64,rowH=CONFIG.hideBars?120:132,col=(CH.find(c=>c.name===T.name||(c.sub||[]).some(x=>x.name===T.name))||{}).c||'#0f5a46';
  const hh=ONLY()?250:200,H=hh+210+R.length*rowH+330;const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  const F=(w,sz,fam)=>`${w} ${sz}px "${fam||'Hind Siliguri'}", sans-serif`;
  const rr=(X,Y,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,r):x.rect(X,Y,w,h)};
  const fit=(t,max,w,sz,fam)=>{let z=sz;x.font=F(w,z,fam);while(x.measureText(t).width>max&&z>20){z-=2;x.font=F(w,z,fam)}};
  x.fillStyle='#f4f7f5';x.fillRect(0,0,W,H);
  x.fillStyle=col;x.fillRect(0,0,W,hh);
  x.fillStyle='rgba(255,255,255,.85)';x.font=F(600,30);x.textBaseline='alphabetic';x.fillText('ফলাফল',pad,82);
  x.fillStyle='#fff';fit(T.ask,W-pad*2,700,56,'Noto Serif Bengali');x.fillText(T.ask,pad,152);
  if(ONLY()){x.font=F(600,30);const t='শুধু '+partName(ONLY()[0])+' যাচাই';const tw=x.measureText(t).width;x.fillStyle='rgba(255,255,255,.22)';rr(pad,180,tw+40,48,24);x.fill();x.fillStyle='#fff';x.fillText(t,pad+20,214)}
  let y=hh+60;x.fillStyle='#14211d';x.font=F(700,34);const d=new Date();
  x.fillText(P.name||'',pad,y);x.font=F(500,28);x.fillStyle='#5b6b65';x.textAlign='right';x.fillText('তারিখ: '+bn(d.getDate())+'/'+bn(d.getMonth()+1)+'/'+bn(d.getFullYear()),W-pad,y);x.textAlign='left';
  y+=50;x.fillText('রোগীর আইডি: ',pad,y);const iw=x.measureText('রোগীর আইডি: ').width;x.font='700 30px ui-monospace, Menlo, monospace';x.fillStyle=col;x.fillText(pid(),pad+iw,y);
  y+=50;x.strokeStyle='#dfe7e3';x.lineWidth=2;x.beginPath();x.moveTo(pad,y);x.lineTo(W-pad,y);x.stroke();y+=40;
  R.forEach(r=>{x.fillStyle='#14211d';x.font=F(700,34);x.fillText(r.t,pad,y+34);
    x.textAlign='right';x.font=F(700,34);x.fillStyle=r.c;x.fillText(CONFIG.hideBars?`${bn(r.sum)}/${bn(r.n)}`:`${bn(r.p)}% · ${level(r.p)}`,W-pad,y+34);x.textAlign='left';
    const p=CONFIG.hideBars?(r.n?r.sum/r.n:0):r.p/100;x.fillStyle='#e3ebe7';rr(pad,y+56,W-pad*2,26,13);x.fill();if(p>0){x.fillStyle=r.c;rr(pad,y+56,Math.max(26,(W-pad*2)*p),26,13);x.fill()}
    y+=rowH});
  y+=10;x.fillStyle='#5b6b65';x.font=F(500,26);
  ['এটি প্রাথমিক ধারণা, নিশ্চিত রোগনির্ণয় নয়।','ডাক্তারের চিকিৎসাও চালিয়ে যান।'].forEach(t=>{x.fillText(t,pad,y);y+=40});
  x.fillStyle=col;x.fillRect(0,H-180,W,180);x.fillStyle='#fff';x.font=F(600,28);x.fillText('সাপোর্ট দরকার হলে যেকোনো সময় WhatsApp করুন',pad,H-128);
  x.font=F(700,46);x.fillText(CT.whatsapp?'☎ '+waLocal():'',pad,H-70);
  x.textAlign='right';x.font=F(700,28);x.fillText('রুকইয়াহ ফাস্ট টেস্ট',W-pad,H-74);x.font=F(500,24);x.fillText('ruqyah-fast-test.netlify.app',W-pad,H-36);x.textAlign='left';
  x.font=F(500,24);x.fillStyle='rgba(255,255,255,.85)';x.fillText('কথা বলার সময় রোগীর আইডি বলুন',pad,H-30);
  return await new Promise((res,rej)=>cv.toBlob(b=>b?res(b):rej(new Error('blob')),'image/png'))}
// ---- ফোনে নোটিফিকেশন (OneSignal) — config.js-এ push.appId দিলে চালু হবে ----
const PU=CONFIG.push||{};let osLoaded=false;
function osLoad(){if(!PU.appId||osLoaded)return;osLoaded=true;window.OneSignalDeferred=window.OneSignalDeferred||[];
  const sc=document.createElement('script');sc.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';sc.defer=true;document.head.appendChild(sc);
  OneSignalDeferred.push(async OS=>{await OS.init({appId:PU.appId,serviceWorkerPath:'OneSignalSDKWorker.js',notifyButton:{enable:false},promptOptions:{autoPrompt:false}})})}
function pushOffer(){const box=document.getElementById('pushbox');if(!box||!PU.appId||!('Notification' in window)||!P.phone)return;
  osLoad();const done=Notification.permission==='granted';
  box.innerHTML=`<div class="fu">${ICO('phone')}<div class="fub"><h3>${done?'মনে করিয়ে দেওয়া চালু আছে':'৭ দিন পর মনে করিয়ে দেব?'}</h3><p>${done?'৭ দিন পর এই ফোনে একটা নোটিফিকেশন আসবে — কেমন আছেন জানাতে।':'রুকইয়াহ শুরুর ৭ দিন পর এই ফোনে ছোট একটা নোটিফিকেশন যাবে, যাতে জানাতে পারেন কেমন আছেন।'}</p>${done?'':'<button type="button" class="btn p wide" id="puGo">হ্যাঁ, মনে করিয়ে দিন</button>'}</div></div>`;
  const reg=async()=>{const u=await uid(P.phone);OneSignalDeferred.push(async OS=>{try{if(u)await OS.login(u);await OS.Notifications.requestPermission();OS.User.addTags({last_pid:pid(),last_test:T.name})}catch(e){}})};
  if(done)reg();const b=document.getElementById('puGo');if(b)b.onclick=()=>{reg();box.innerHTML=''}}
function go(n){stopRec();step=Math.max(0,Math.min(V().length+1,n));if(step>0)pid();save();drawTabs();
  if(step===0)intro();else if(step<=V().length)section(step-1);else result();
  window.scrollTo({top:0,behavior:'smooth'})}
function appBar(){const el=document.getElementById('appbar');if(!APP.show)return;
  const tag=APP.link?'a':'div';
  el.innerHTML=`<${tag} class="appin" ${APP.link?`href="${esc(APP.link)}" target="_blank" rel="noopener"`:''}>
  <span class="appic"><span class="appdef" aria-hidden="true" ${APP.c?`style="background:${APP.c}"`:''}>${APP.svg&&BI[APP.svg]?`<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="${APP.g||'#fff'}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${BI[APP.svg]}</svg>`:`<svg viewBox="0 0 48 48" width="30" height="30"><path d="M30 10a14 14 0 1 0 8 25.5A16 16 0 1 1 30 10Z" fill="#fff"/><path d="m33 15 1.6 3.4 3.7.4-2.8 2.5.8 3.7-3.3-1.9-3.3 1.9.8-3.7-2.8-2.5 3.7-.4Z" fill="#f2c062"/></svg>`}</span>
  ${APP.icon?`<img src="${esc(APP.icon)}" alt="">`:''}
  ${APP.btn?'':`<span class="dl" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12"/><path d="m6 11 6 6 6-6"/><path d="M5 21h14"/></svg></span>`}</span>
  <span class="apt"><strong>${esc(APP.name||'')}</strong><small>${esc(APP.text||'')}</small></span>
  <span class="appbtn" ${APP.c&&APP.link?`style="background:${APP.c}"`:''}>${APP.link?(APP.btn||'ডাউনলোড'):'শীঘ্রই আসছে'}</span></${tag}>`;
  el.classList.remove('hide');document.body.classList.add('hasapp');
  const im=el.querySelector('img');if(im){im.onerror=()=>im.remove();if(im.complete&&!im.naturalWidth)im.remove()}}
appBar();
// ---- নিচে বাঁদিকে WhatsApp বোতাম: প্রথম চাপে খোলে, দ্বিতীয় চাপে WhatsApp ----
let LASTR=null;
function fab(){if(!CT.whatsapp||CT.fab===false)return;const b=document.createElement('a');b.className='fab';b.target='_blank';b.rel='noopener';b.href='#';
  b.setAttribute('aria-label','WhatsApp-এ যোগাযোগ করুন');b.innerHTML=`${WA}<span class="fabt"><b>WhatsApp-এ কথা বলুন</b><small>${waLocal()}</small></span>`;
  document.body.appendChild(b);
  b.onclick=e=>{if(!b.classList.contains('open')){e.preventDefault();b.classList.add('open');return}
    const onRes=step>V().length&&LASTR,R=onRes?LASTR:[];
    b.href=wa(`আসসালামু আলাইকুম।${P.name?' আমি '+P.name+'।':''}${onRes?` আমি ${T.ask} দিয়েছি। আমার ফলাফল:\n${R.map(r=>r.t+': '+bn(r.p)+'%').join('\n')}\n\n`:' '}আমি আপনাদের সাথে কথা বলতে চাই।`)};
  document.addEventListener('click',e=>{if(!b.contains(e.target))b.classList.remove('open')})}
fab();
go(step);
});
