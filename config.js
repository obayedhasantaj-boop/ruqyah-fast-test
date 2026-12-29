// =====================================================================
//  রুকইয়াহ সেলফ-টেস্ট — সেটিংস ফাইল
//  ওয়েবসাইটের সব লেখা, প্রশ্ন, ব্যানার আর অ্যাপের বিজ্ঞাপন এখান থেকে বদলান।
//  শুধু ' ' চিহ্নের ভেতরের লেখা বদলাবেন। কমা (,) আর বন্ধনী মুছবেন না।
//  বদলানোর পর এই ফাইলসহ পুরো ফোল্ডার আবার Netlify-তে আপলোড করুন।
// =====================================================================
window.CONFIG={

// ---------- অ্যাপ ডাউনলোডের বিজ্ঞাপন (পেজের নিচে স্থায়ী বার) ----------
// show: true দেখাবে, false লুকাবে
// icon: অ্যাপের ছবি (images ফোল্ডারে রাখুন, বর্গাকার, যেমন ৫১২×৫১২)। ছবি না থাকলে ডিফল্ট আইকন দেখাবে।
// link: Play Store-এর লিংক। খালি ('') থাকলে "শীঘ্রই আসছে" দেখাবে।
app:{show:true,name:'Quran Shikkha With Raqi',text:'৩০ দিনে শুদ্ধ করে কোরআন পড়া শিখুন',icon:'images/quran-icon.png',svg:'quran',c:'#7a1f2b',g:'#f3d58a',btn:'শুরু করুন',link:'https://quran-shikkha.obayedhasantaj.workers.dev/'},

// ---------- লগইন ----------
// on: true হলে শুরুতে WhatsApp নম্বর আর ৪ সংখ্যার পিন চাইবে
// notice: সম্মতির ঘরের লেখা
// খেয়াল রাখুন: পিন শুধু এই ফোন/ব্রাউজারেই যাচাই হয়। অন্য ফোন থেকে একই নম্বরে ঢুকলে নতুন করে পিন বানাতে হবে।
collect:{on:true,notice:'আমি রাজি যে আমার উত্তর ও ফলাফল রুকইয়াহ টিম দেখতে পারবে, এবং খোঁজ নিতে (যেমন ৭ ও ৩০ দিন পর) WhatsApp-এ আমার সাথে যোগাযোগ করতে পারবে।'},

// ---------- লাইভ রুকইয়াহ গ্রুপ সেশন (এন্ট্রি ফি দিয়ে) ----------
// show: false করলে ফলাফলের বাটন ও session.html দুটোই বন্ধ। day: 0=রবি … 5=শুক্র, 6=শনি।
// bkash / nagad: টাকা পাঠানোর নম্বর। খালি থাকলে পাতায় "WhatsApp-এ নম্বর জেনে নিন" দেখাবে।
session:{show:true,button:'স্বল্প খরচে অনলাইনে রুকইয়াহ সেশনে যুক্ত হন',title:'লাইভ রুকইয়াহ গ্রুপ সেশন',
  fee:320,day:5,time:'বাদ মাগরিব',platform:'Google Meet',seats:40,
  bkash:'01903554172',bkashType:'পার্সোনাল',
  // এখন চালু নেই, ধূসর দেখাবে: নিচের তালিকা থেকে কোনোটা চালু করতে চাইলে soon থেকে সরিয়ে আলাদা নম্বর যোগ করতে হবে
  soon:['Nagad','Rocket','ব্যাংক ট্রান্সফার','কার্ড (Visa/Mastercard)'],
  about:'প্রতি সপ্তাহে একদিন অনলাইনে রাকির সাথে লাইভ সেশন: রুকইয়াহর আয়াত একসাথে পড়া, সঠিক পদ্ধতি শেখা, আর প্রশ্নোত্তর। এন্ট্রি ফি দিয়ে যে দিনের সেশনে যোগ দিতে চান সেটি বেছে নিন।'},

// ---------- ফলো-আপ ----------
// টেস্টের কত দিন পর সাইটে "কেমন আছেন?" কার্ড দেখাবে
followup:{days:[7,30]},

// ---------- ফোনে নোটিফিকেশন (OneSignal) ----------
// appId: OneSignal-এর App ID। খালি ('') থাকলে বন্ধ থাকবে।
push:{appId:''},

// ---------- ফলাফল পেজের WhatsApp বাটন ----------
// whatsapp: দেশের কোডসহ নম্বর (৮৮০...)। talk: প্রথম বাটনের লেখা।
// webinar: দ্বিতীয় বাটনের লেখা ('' রাখলে বাটন লুকাবে)। webinarNote: বাটনের নিচের ছোট লেখা।
contact:{whatsapp:'8801903554172',cta:false,fab:true,title:'পরবর্তী পদক্ষেপ',talk:'জরুরি ভিত্তিতে রাকির পরামর্শ নিন',webinar:'ফ্রি ওয়েবিনারে যোগ দিন',webinarNote:'বাটনে চাপলে WhatsApp খুলবে। ওয়েবিনারের লিংক সেখানেই পাঠানো হবে।'},

// ---------- রুকইয়াহ কমিউনিটি (ফলাফল পেজে) ----------
// লিংক খালি থাকলে বাটন দেখাবে, তবে "শীঘ্রই আসছে" লেখা থাকবে
community:{label:'রুকইয়াহ কমিউনিটিতে যুক্ত হন',facebook:'https://www.facebook.com/share/g/1P86ZuRkD9/',whatsapp:'https://chat.whatsapp.com/HWRiEzMuEIc6I9BSJOFCP5'},

// ---------- অন্য টেস্টের লিংক ----------
// ---------- এই টেস্ট ----------
test:{name:'self',key:'ruqyah-test-v1',ask:'রুকইয়াহ সেলফ টেস্ট'},

// ---------- শুরুর পেজের টেস্টের ঘর (আইকনসহ) ----------
// label: ঘরের ছোট নাম, desc: ঘরে চাপলে উপরে যে বর্ণনা আসবে, c: ঘরের রঙ
// parts: কোন কোন সমস্যা আলাদা করে যাচাই করা যাবে (sihr জাদু, jinn জিন, ayn বদনজর, hasad হাসাদ, was ওয়াসওয়াসা)
// sub: বয়সভিত্তিক আলাদা পাতা (বেবি টেস্ট)
// soon:true দিলে "শীঘ্রই" দেখাবে
tests:[
 {name:'self',label:'সেলফ টেস্ট',c:'#0f5a46',desc:'নিজের শরীর ও মনের লক্ষণ',parts:['sihr','jinn','ayn','hasad','was'],link:'নিজের সমস্যা যাচাই করুন',href:'./'},
 {name:'hijama',label:'হিজামা টেস্ট',c:'#a0522d',desc:'ব্যথা ও হিজামার উপযোগিতা · প্রসবের পর মায়েদের কোমর ব্যথা',href:'hijama.html'},
 {name:'mind',label:'মেন্টাল হেলথ',c:'#5b6b8c',desc:'বিষণ্ণতা ও উদ্বেগ যাচাই (PHQ-9, GAD-7)',href:'mon.html'},
 {name:'child',label:'বেবি টেস্ট',c:'#d35400',desc:'শিশুর লক্ষণ · অভিভাবক উত্তর দেবেন',parts:['ayn','jinn','sihr'],href:'shishu.html',
  sub:[{name:'child0',label:'০–৩ বছর',icon:'baby0',href:'shishu-0.html'},{name:'child3',label:'৩–১০ বছর',icon:'baby3',href:'shishu-3.html'}]},
 {name:'critical',label:'ক্রিটিক্যাল পেশেন্ট',c:'#c0392b',desc:'রোগী নিজে উত্তর দিতে পারেন না · পরিবার উত্তর দেবেন',parts:['jinn','sihr','ayn'],href:'critical.html'},
 {name:'proxy',label:'অনুপস্থিত ব্যক্তি',c:'#2c3e8f',desc:'পরিবারের যিনি জানেন না বা মানতে রাজি নন · আপনি উত্তর দেবেন',parts:['sihr','jinn','ayn'],href:'poribar.html'},
 {name:'marriage',label:'ম্যারেজ টেস্ট',c:'#8e44ad',desc:'বিয়েতে বারবার বাধা বা দেরি',parts:['sihr','ayn','jinn'],href:'biye.html'},
 {name:'career',label:'ক্যারিয়ার টেস্ট',c:'#1f5f8b',desc:'চাকরি, পড়াশোনা বা বিদেশ যাওয়ায় বাধা',parts:['ayn','sihr','jinn'],href:'career.html'},
 {name:'home',label:'হোম টেস্ট',c:'#16a085',desc:'ঘরে অস্বাভাবিক শব্দ, উপস্থিতি, তাবিজ বা বারবার বিপদ',parts:['jinn','sihr','ayn'],href:'ghor.html'},
 {name:'biz',label:'বিজনেস টেস্ট',c:'#b8862b',desc:'দোকান বা ব্যবসায় বাধা ও ক্ষতি',parts:['sihr','ayn','jinn'],href:'babsa.html'}
],

// ---------- বিজ্ঞাপন ব্যানার ----------
// img: banners ফোল্ডারের ছবি (শুরুর পেজ ১২০০×৫০০, বাকিগুলো ১২০০×৩০০)। ছবি না থাকলে নিচের লেখাসহ ডিজাইন দেখাবে।
// link: ব্যানারে চাপলে যে লিংকে যাবে ('' রাখলে কোথাও যাবে না)
// t: বড় লেখা, s: ছোট লেখা, c: রঙ
banners:{
 intro:{link:'https://quran-shikkha.obayedhasantaj.workers.dev/',k:'Quran Shikkha With Raqi',t:'৩০ দিনে কোরআন শিখুন',s:'শুদ্ধ উচ্চারণে, উস্তাদের তত্ত্বাবধানে',btn:'ভর্তি হোন →',c:'#7a1f2b',g:'#f3d58a',cls:'quranad',ic:'quran,cal30'},
 sihr:{img:'banners/sihr.jpg',link:'',t:'জাদুর সমস্যায় সঠিক রুকইয়াহ',s:'অভিজ্ঞ রাকির তত্ত্বাবধানে চিকিৎসা',c:'#8e44ad',ic:'chain,shield'},
 jinn:{img:'banners/jinn.jpg',link:'',t:'জিনের ক্ষতি থেকে হেফাজত',s:'প্রতিদিনের মাসনুন আমল শিখুন',c:'#2c3e8f',ic:'moon,shield'},
 ayn:{img:'banners/ayn.jpg',link:'',t:'বদনজর থেকে বাঁচার উপায়',s:'সকাল-সন্ধ্যার জিকির নিয়মিত করুন',c:'#c0392b',ic:'eye,shield'},
 hasad:{img:'banners/hasad.jpg',link:'',t:'হাসাদ থেকে নিরাপদ থাকুন',s:'সূরা ফালাক ও নাস — সুরক্ষার ঢাল',c:'#d35400',ic:'noeye,heart'},
 was:{img:'banners/was.jpg',link:'',t:'ওয়াসওয়াসা থেকে মুক্তি',s:'সঠিক জ্ঞান ও আমলে প্রশান্তি',c:'#16a085',ic:'brain,leaf'},
 // link:'wa' দিলে চাপলে WhatsApp খুলবে (wa: মেসেজের লেখা)
 result:{img:'banners/homeservice.jpg',link:'wa',wa:'আসসালামু আলাইকুম। রুকইয়াহ হোম সার্ভিস সম্পর্কে জানতে চাই।',t:'রুকইয়াহ হোম সার্ভিস',s:'আপনার বাসায় অভিজ্ঞ রাকি · বুক করতে চাপুন',c:'#0f5a46',ic:'home,hands'}
},

// ---------- প্রশ্ন ----------
// k: ভাগের কোড (বদলাবেন না), t: ভাগের নাম, c: ফলাফলের বারের রঙ
// q: প্রশ্নের তালিকা — নতুন প্রশ্ন যোগ করতে একটা লাইন কপি করে লেখা বদলান
// ---------- ফলাফল অনুযায়ী হিজামার পরামর্শ (শুধু সেলফ টেস্ট) ----------
// ক: জাদু ৭৫%+ → হিজামা রুকইয়াহ · খ: ব্যথা ৫০%+ আর বাকি সব ৪০%-এর নিচে → সুন্নাহ হিজামা · গ: ব্যথা ৫০%+ আর অন্য সমস্যাও বেশি → রাকির পরামর্শে
refer:function(x){
 if(x.danger)return '';
 const p=k=>(x.R.find(r=>r.k===k)||{}).p||0, sihr=p('sihr'), mx=Math.max(0,...x.R.map(r=>r.p));
 const pa=[x.A.sihr2,x.A.sihr5].filter(v=>v!==undefined), pain=pa.length?Math.round(pa.reduce((a,b)=>a+(b||0),0)/(pa.length*2)*100):0;
 let h='',t='';
 if(sihr>=75){h='হিজামা রুকইয়াহ';t='আপনার ফলাফলে জাদুর লক্ষণ অনেক বেশি। জাদুর গাঢ় সমস্যায় রুকইয়াহর সাথে হিজামা নেওয়ার পরামর্শ দেওয়া হয়।'}
 else if(pain>=50&&mx<40){h='সুন্নাহ হিজামা';t='আপনার ব্যথার লক্ষণ বেশি, অন্য সমস্যার লক্ষণ কম। ব্যথার জন্য সুন্নাহ হিজামা নিতে পারেন — আগে ডাক্তার দেখিয়ে ব্যথার কারণ জেনে নিন।'}
 else if(pain>=50){h='রুকইয়াহ আগে, তারপর হিজামা';t='আপনার ব্যথাও আছে, অন্য সমস্যার লক্ষণও আছে। আগে নিয়মিত রুকইয়াহ শুরু করুন; রাকির পরামর্শে সাথে হিজামা নিন।'}
 if(!h)return '';
 return `<a class="refc" href="hijama.html#start"><div class="sest"><span class="refic"><svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M13 20h22l-2.5 17a5 5 0 0 1-5 4.3h-7a5 5 0 0 1-5-4.3Z"/><path d="M10 20h28"/><path d="M20 20v-6h8v6"/><path d="M24 14V8"/><path d="M21 8h6"/></svg></span><div><b>${h}</b><span>${t}</span></div></div><em>হিজামা টেস্ট →</em></a>`;
},

sections:[
{k:'sihr',t:'জাদু (সিহর)',c:'#8e44ad',q:[
'পরিবারে বা স্বামী-স্ত্রীর মধ্যে কারণ ছাড়াই হঠাৎ তীব্র ঘৃণা বা অশান্তি তৈরি হয়েছে?',
'প্রায়ই ভয়ের স্বপ্ন দেখেন — উঁচু থেকে পড়ে যাওয়া, কবরস্থান, কেউ তাড়া করছে ইত্যাদি?',
'দীর্ঘদিন শরীরের কোনো অংশে ব্যথা বা অসুস্থতা, অথচ ডাক্তারি পরীক্ষায় কিছু ধরা পড়ে না?',
'বিয়ে, চাকরি বা গুরুত্বপূর্ণ কাজ শেষ মুহূর্তে বারবার অকারণে ভেঙে যায়?',
'ঘরে, বিছানায় বা কাপড়ে অদ্ভুত জিনিস (চুল, গিঁট দেওয়া সুতা, তাবিজ) পেয়েছেন?',
'পেটে অস্বাভাবিক ব্যথা বা মোচড়, যা চিকিৎসায় ভালো হয় না?',
'নিজের ঘর বা কর্মস্থলে হঠাৎ থাকতে অসহ্য লাগে, বাইরে গেলে ভালো লাগে?',
'মাথা সবসময় ভারী থাকে, ভুলে যান, কোনো কাজে মন বসাতে পারেন না?',
'সূরা বাকারা বা রুকইয়াহ শুনলে পেটে অস্বস্তি, বমি ভাব বা মাথাব্যথা হয়?',
'স্বপ্নে নিজেকে কিছু খেতে বা পান করতে দেখেন?',
'স্বপ্নে পানি, রক্ত, কবর, শ্মশান বা অন্ধকার জায়গা দেখেন?',
'স্বপ্নে কাউকে মারা যেতে বা মৃত ব্যক্তিকে দেখেন?',
'(নারীদের জন্য) মাসিক, সাদাস্রাব বা প্রজনন সংক্রান্ত কোনো সমস্যা আছে, যা চিকিৎসায় ঠিক হচ্ছে না?',
'পরিবার, দাম্পত্য সম্পর্ক বা কাছের মানুষদের নিয়ে অতিরিক্ত দুশ্চিন্তা বা অবিশ্বাস কাজ করে?',
'(বিবাহিতদের জন্য) সন্তান ধারণ, গর্ভপাত বা সন্তান সংক্রান্ত জটিলতা আছে?']},
{k:'jinn',t:'জিন',c:'#2c3e8f',q:[
'ঘুমের মধ্যে মনে হয় কেউ চেপে ধরেছে, নড়তে বা কথা বলতে পারেন না?',
'স্বপ্নে কুকুর, বিড়াল, সাপ বা কালো ছায়া দেখেন?',
'একা থাকলে মনে হয় কেউ পাশে আছে, বা অদৃশ্য কিছু দেখেন বা শোনেন?',
'আজান বা কুরআন তিলাওয়াত শুনলে বিরক্তি, রাগ বা সরে যেতে ইচ্ছা হয়?',
'হঠাৎ নিজের ওপর নিয়ন্ত্রণ হারান, পরে কী হয়েছিল মনে থাকে না?',
'অস্বাভাবিক তীব্র রাগ ওঠে, যা পরে নিজেরই অবাক লাগে?',
'নামাজে বা ইবাদতে দাঁড়ালেই প্রচণ্ড অলসতা, ঘুম বা শরীর ভারী লাগে?',
'শরীরের ভেতরে কিছু নড়াচড়া করছে বা পিঁপড়া হাঁটছে এমন অনুভূতি হয়?',
'ঘুমের মধ্যে কথা বলা, চিৎকার করা, দাঁত কাটা বা হাঁটার অভ্যাস আছে?',
'অন্ধকার বা নির্জন জায়গায় থাকতে ইচ্ছা করে, মানুষকে এড়িয়ে চলেন?',
'ঘুম আসতে চায় না, হঠাৎ ঘুম ভেঙে যায় বা ঘুমের মধ্যে চমকে ওঠেন?',
'অশ্লীল বা অস্বস্তিকর স্বপ্ন দেখেন?',
'ঘুম থেকে ওঠার পর স্বপ্ন মনে থাকে না, বেশিরভাগ সময় ভুলে যান?',
'নামাজ বা তিলাওয়াতের সময় শরীরে জ্বালাপোড়া, অস্বস্তি বা ব্যথা হয়?',
'আচরণ, ব্যক্তিত্ব বা অভ্যাসে হঠাৎ বড় পরিবর্তন এসেছে?']},
{k:'ayn',t:'বদনজর (আইন)',c:'#c0392b',q:[
'কেউ প্রশংসা করার পর হঠাৎ অসুস্থ হয়েছেন বা কাজে ক্ষতি হয়েছে?',
'চেহারা ফ্যাকাশে বা মলিন হয়ে গেছে, ত্বকে র‍্যাশ বা অতিরিক্ত চুল পড়া?',
'রুকইয়াহ শুনলে চোখে পানি আসে, ঘন ঘন হাই বা হাঁচি ওঠে?',
'যে কাজে (পড়াশোনা, ব্যবসা) ভালো ছিলেন, হঠাৎ সেখানে আগ্রহ বা সাফল্য কমে গেছে?',
'শরীর সবসময় ক্লান্ত, ভারী, ঘুমঘুম লাগে?',
'ঘর থেকে বের হতে বা মানুষের সাথে মিশতে অনীহা লাগে?',
'কারণ ছাড়া বুক ধড়ফড় করে বা শ্বাস নিতে কষ্ট হয়?',
'শরীরে হঠাৎ গরম, আবার হঠাৎ ঠান্ডা অনুভূতি হয়?',
'নতুন কিছু কেনা বা ছবি পোস্ট করার পর সেটি নষ্ট হয়েছে বা সমস্যা হয়েছে?',
'স্বপ্নে কাউকে আপনার প্রশংসা করতে দেখেন বা শোনেন?',
'বারবার বা দীর্ঘদিন ধরে অসুস্থ বোধ করেন?']},
{k:'hasad',t:'হাসাদ',c:'#d35400',q:[
'আপনার উন্নতিতে কাছের কেউ ঈর্ষান্বিত — এমন বুঝতে পারেন?',
'কোনো সুসংবাদ বা অর্জনের কথা জানানোর পরপরই সমস্যা শুরু হয়?',
'আয়ে বরকত নেই — আয় হলেও টিকে থাকে না?',
'হঠাৎ মন খারাপ বা অস্থিরতা আসে, কারণ বোঝা যায় না?',
'পরিবারে বারবার দুর্ঘটনা বা অপ্রত্যাশিত ক্ষতি হচ্ছে?',
'নির্দিষ্ট কোনো মানুষের আসা-যাওয়ার পর অসুস্থতা বা ঝামেলা হয়?',
'স্বপ্নে দেখেন কেউ আপনার দিকে তাকিয়ে আছে, বা শুধু চোখ দেখেন?']},
{k:'was',t:'ওয়াসওয়াসা',c:'#16a085',q:[
'অজু, গোসল বা পবিত্রতা নিয়ে বারবার সন্দেহ হয়, বারবার করতে হয়?',
'নামাজে রাকাত বা সূরা পড়া নিয়ে বারবার সন্দেহ হয়?',
'আল্লাহ বা দ্বীন নিয়ে খারাপ চিন্তা মাথায় আসে, যা আপনি একদম চান না?',
'নিয়ত করতে গিয়ে আটকে যান, বারবার নিয়ত করেন?',
'দরজা, চুলা, তালা ইত্যাদি বারবার চেক না করে শান্তি পান না?',
'"আমি কি কুফরি করে ফেললাম" বা "তালাক হয়ে গেল কি না" — এমন ভয় হয়?',
'অবাঞ্ছিত চিন্তা একটার পর একটা আসে, থামানো যায় না?']},
// ---------- মনের অবস্থা (PHQ-2 ও GAD-2) — জাদু/জিনের স্কোরে যোগ হয় না ----------
{k:'mh',t:'মনের অবস্থা',c:'#5b6b8c',side:true,lead:'গত ২ সপ্তাহে কত দিন এগুলোতে ভুগেছেন?',
 opts:[['একদম না',0],['কয়েক দিন',1],['অর্ধেকের বেশি দিন',2],['প্রায় প্রতিদিন',3]],
 q:['কোনো কাজে আগ্রহ বা আনন্দ কম পাওয়া','মন খারাপ, বিষণ্ণ বা নিরাশ লাগা','অস্থির, দুশ্চিন্তাগ্রস্ত বা অস্বস্তিতে থাকা','দুশ্চিন্তা থামাতে বা নিয়ন্ত্রণ করতে না পারা'],
 note:function(x){const d=(x.A.mh0||0)+(x.A.mh1||0),g=(x.A.mh2||0)+(x.A.mh3||0);if(d<3&&g<3)return '';
  const t=x.tests.find(t=>t.name==='mind');
  return `<div class="plan"><h3>মনের অবস্থা</h3><p>আপনার উত্তরে ${d>=3?'বিষণ্ণতা':''}${d>=3&&g>=3?' ও ':''}${g>=3?'উদ্বেগ':''}-এর লক্ষণ আছে। রুকইয়াহ চালিয়ে যান, আর সুন্নাহ হিসেবে চিকিৎসাও নিন — বিস্তারিত যাচাইয়ের জন্য মেন্টাল হেলথ টেস্ট দিন।</p>${t?`<a class="other" href="${x.esc(t.href)}#start">মেন্টাল হেলথ টেস্ট দিন →</a>`:''}</div>`}}
]
};

// ---------- Google Sheet-এ পাঠানো (Make webhook) ----------
// সাইটের প্রতিটি ফর্ম Netlify-র পাশাপাশি এই লিংকে যায়; Make সেটা Google Sheet-এ লেখে। খালি রাখলে বন্ধ।
window.SHEET_HOOK='https://hook.eu1.make.com/9197tbalnpwkkixcnzawpyvoe7ekrfqp';
window.toSheet=function(form,data){try{if(!window.SHEET_HOOK)return;
 const F=['pid','name','phone','test','only','top','scores','qa','notes','info','prev','day','feel','raqi','finding','findingText','level','note','date','who','method','from','trx','code','fee'];
 const o={form:form,time:new Date().toISOString()};F.forEach(k=>{const v=data&&data[k];o[k]=v==null?'':String(v)});
 fetch(window.SHEET_HOOK,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(o).toString(),keepalive:true}).catch(()=>{})}catch(e){}};

// ---------- গ্রুপ সেশনের তারিখ: সামনের n টি সেশন, ঢাকার আনুমানিক মাগরিবের সময়সহ ----------
// সেশনের দিনে মাগরিবের ১ ঘণ্টা পর পর্যন্ত সেই দিনের সেশন দেখায়, তারপর পরের সপ্তাহেরটা।
window.sessionDates=function(n){const S=(window.CONFIG||{}).session||{},day=S.day==null?5:S.day,rad=Math.PI/180;
 const sunset=d=>{const N=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5),lat=23.8103,lng=90.4125,lh=lng/15,t=N+(18-lh)/24,M=0.9856*t-3.289;
  let L=(M+1.916*Math.sin(M*rad)+0.020*Math.sin(2*M*rad)+282.634+360)%360,RA=(Math.atan(0.91764*Math.tan(L*rad))/rad+360)%360;
  RA=(RA+Math.floor(L/90)*90-Math.floor(RA/90)*90)/15;const sd=0.39782*Math.sin(L*rad),cd=Math.cos(Math.asin(sd));
  const H=Math.acos((Math.cos(90.833*rad)-sd*Math.sin(lat*rad))/(cd*Math.cos(lat*rad)))/rad/15,UT=(H+RA-0.06571*t-6.622-lh+48)%24;return (UT+6)%24};
 const now=new Date(),out=[];let d=new Date(now.getFullYear(),now.getMonth(),now.getDate());d.setDate(d.getDate()+(day-d.getDay()+7)%7);
 for(let i=0;out.length<n&&i<n+2;i++){const h=sunset(d)+3/60,hh=Math.floor(h),mm=Math.round((h-hh)*60);
  const end=new Date(d);end.setHours(hh+1,mm,0,0);if(end>now)out.push({d:new Date(d),h:hh,m:mm});d.setDate(d.getDate()+7)}
 return out};
window.sessionLabel=function(x){const bn=n=>String(n).replace(/\d/g,c=>'০১২৩৪৫৬৭৮৯'[c]),D=['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'],M=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
 const h12=x.h>12?x.h-12:x.h;return {date:`${D[x.d.getDay()]}, ${bn(x.d.getDate())} ${M[x.d.getMonth()]}`,time:`বাদ মাগরিব (সন্ধ্যা আনুমানিক ${bn(h12)}:${bn(String(x.m).padStart(2,'0'))})`}};

// ---------- Supabase (অ্যাডমিন প্যানেল ও রাকি সিস্টেম) ----------
// publishable key ব্রাউজারে রাখা নিরাপদ; secret key কখনো এখানে রাখবেন না
window.SUPABASE={url:'https://vishfzjfwecldqahygzg.supabase.co',key:'sb_publishable_VinhMUSWZ_wpq7i4kw5mCQ_LBBl0iGl'};

// অ্যাডমিন প্যানেল থেকে বদলানো সেটিংস (Supabase) — আগে ক্যাশ, তারপর সর্বশেষ কপি
(function(){
  const SB=window.SUPABASE||{},LK='rc-site-settings';
  const po=o=>o&&typeof o==='object'&&!Array.isArray(o);
  const mg=(t,s)=>{for(const k in s){const v=s[k];if(v===''||v==null)continue;if(po(v)&&po(t[k]))mg(t[k],v);else if(po(v))t[k]=mg({},v);else t[k]=v}return t};
  const apply=d=>{if(!po(d))return;const C=window.CONFIG;if(!C)return;
    ['app','session','contact','community','sponsor'].forEach(k=>{if(po(d[k]))C[k]=mg(C[k]||{},d[k])});
    if(po(d.banners)&&C.banners)for(const k in d.banners)if(C.banners[k])mg(C.banners[k],d.banners[k]);
    if(po(d.site))C.site=mg(C.site||{},d.site)};
  const head=()=>{const S=(window.CONFIG||{}).site||{},h=document.querySelector('.top h1');if(!h)return;
    const home=/(^|\/)(index\.html)?$/.test(location.pathname);
    if(home&&S.title)h.textContent=S.title;
    if(home&&S.sub){const p=document.querySelector('.top p');if(p)p.textContent=S.sub}
    if(S.logo&&!document.querySelector('.top .sitelogo')){const i=new Image();i.className='sitelogo';i.alt='';i.src=S.logo;i.onerror=()=>i.remove();h.prepend(i)}};
  let cached=null;try{cached=JSON.parse(localStorage.getItem(LK)||'null')}catch(e){}
  const fresh=SB.url?fetch(SB.url+'/rest/v1/site_settings?id=eq.1&select=data',{headers:{apikey:SB.key,Authorization:'Bearer '+SB.key}})
    .then(r=>r.ok?r.json():null).then(j=>{const d=j&&j[0]&&j[0].data;if(d){try{localStorage.setItem(LK,JSON.stringify(d))}catch(e){}}return d}).catch(()=>null):Promise.resolve(null);
  const wait=ms=>new Promise(r=>setTimeout(()=>r(undefined),ms));
  window.CFG_READY=Promise.race([fresh,wait(cached?700:2000)]).then(d=>{apply(d===undefined||d===null?cached:d);head()});
})();
