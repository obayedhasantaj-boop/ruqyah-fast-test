Google Sheet-এ সব তথ্য নিজে থেকে আনার নিয়ম (একবারই করতে হবে, ১০–১৫ মিনিট)
=====================================================================

১. sheets.new খুলে একটা নতুন Google Sheet বানান। নাম দিন: Ruqyah Connect — ডেটা
২. ওপরের মেনু: Extensions > Apps Script
৩. যা লেখা আছে মুছে, setup/google-sheet-script.gs ফাইলের পুরো লেখা পেস্ট করুন।
৪. ওপরে SECRET-এর জায়গায় নিজের একটা গোপন শব্দ দিন (ইংরেজিতে, ফাঁকা ছাড়া), যেমন rc7x92kd
৫. Save চাপুন। ওপরের ফাংশনের তালিকা থেকে setup বেছে Run চাপুন।
   অনুমতি চাইলে আপনার Google অ্যাকাউন্ট বেছে Allow দিন
   ("Google hasn't verified this app" এলে Advanced > Go to … চাপুন — স্ক্রিপ্টটা আপনার নিজের)।
৬. ডানে ওপরে Deploy > New deployment > টাইপ: Web app
   Execute as: Me · Who has access: Anyone → Deploy
   যে লিংক দেবে (…/exec) কপি করুন।
৭. Netlify: সাইট > Project configuration > Notifications > Emails and webhooks >
   Form submission notifications > Add notification > HTTP POST request
   URL: কপি করা লিংক + ?key=আপনার-গোপন-শব্দ
   (যেমন https://script.google.com/macros/s/XXXX/exec?key=rc7x92kd)
   Form: Any form → Save

এরপর:
- প্রতিটা টেস্ট, "কেমন আছেন?" উত্তর আর রাকির মতামত আলাদা আলাদা ট্যাবে সাথে সাথে জমা হবে।
- প্রতিদিন সকাল ৯টায় "আজকের খোঁজ" ট্যাবে যাদের ৭ বা ৩০ দিন হয়েছে তাদের তালিকা আসবে।
  "মেসেজ খুলুন" চাপলে WhatsApp-এ লেখা তৈরি থাকবে, শুধু Send চাপবেন।
- "সারাংশ" ট্যাবে দেখা যাবে টেস্টের ফল আর রাকির মতামত কতটা মিলছে।

OneSignal চালু হলে: Apps Script-এ বাঁদিকে ⚙ Project Settings > Script properties >
ONESIGNAL_APP_ID ও ONESIGNAL_KEY যোগ করুন। তাহলে তালিকার মানুষদের ফোনে নোটিফিকেশনও নিজে থেকে যাবে।

রাকিদের মতামতের পাতা: https://ruqyah-fast-test.netlify.app/raqi.html
(সাইটে কোথাও এর লিংক নেই, শুধু টিমের রাকিদের দেবেন।)
