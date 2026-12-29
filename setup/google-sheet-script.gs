/*
 * Ruqyah Connect — Google Sheet স্ক্রিপ্ট
 * কাজ: (১) Netlify-র প্রতিটি ফর্ম (lead, result, followup, raqi) নিজে থেকেই শিটে লেখা
 *      (২) প্রতিদিন সকালে "আজকের খোঁজ" তালিকা বানানো — এক চাপে WhatsApp মেসেজের লিংকসহ
 *      (৩) OneSignal চালু থাকলে যাদের খোঁজের দিন এসেছে তাদের ফোনে নোটিফিকেশন পাঠানো
 *      (৪) "সারাংশ" — টেস্টের ফল আর রাকির মতামত কতটা মিলছে
 * বসানোর নিয়ম setup/README-sheet.txt ফাইলে।
 */

// ===== শুধু এই তিনটা বদলাবেন =====
const SECRET = 'এখানে-নিজের-গোপন-শব্দ';     // Netlify webhook লিংকের শেষে ?key= এর পরে এই শব্দটাই দেবেন
const SITE = 'https://ruqyah-fast-test.netlify.app';
const FOLLOW_DAYS = [7, 30];
// OneSignal (ঐচ্ছিক): Project Settings > Script properties-এ ONESIGNAL_APP_ID ও ONESIGNAL_KEY রাখুন

const HEAD = {
  lead:     ['name', 'phone', 'test'],
  result:   ['pid', 'test', 'only', 'top', 'scores', 'name', 'phone', 'prev', 'qa', 'notes', 'info'],
  followup: ['pid', 'test', 'day', 'feel', 'raqi', 'name', 'phone'],
  raqi:     ['pid', 'raqi', 'finding', 'findingText', 'level', 'note'],
  session:  ['date', 'name', 'phone', 'who', 'method', 'from', 'trx', 'code', 'fee', 'pid', 'test']
};
const TXT_COLS = ['phone', 'pid', 'prev', 'from'];   // শূন্য দিয়ে শুরু নম্বর যেন না হারায়

function doPost(e) {
  if (!e || !e.parameter || e.parameter.key !== SECRET) return out('forbidden');
  let b = {};
  try { b = JSON.parse(e.postData.contents); } catch (err) { return out('bad json'); }
  const d = b.data || b;
  const form = b.form_name || d['form-name'] || 'other';
  const cols = HEAD[form] || Object.keys(d).filter(k => k !== 'form-name' && k !== 'bot-field');
  const sh = tab(form, ['সময়'].concat(cols));
  const when = b.created_at ? new Date(b.created_at) : new Date();
  sh.appendRow([when].concat(cols.map(c => TXT_COLS.indexOf(c) > -1 && d[c] ? "'" + d[c] : (d[c] || ''))));
  return out('ok');
}

function tab(name, head) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); sh.getRange(1, 1, 1, head.length).setFontWeight('bold'); }
  return sh;
}
function out(t) { return ContentService.createTextOutput(t); }
function rows(name) {
  const sh = SpreadsheetApp.getActive().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  const v = sh.getDataRange().getValues(), h = v.shift();
  return v.map(r => { const o = {}; h.forEach((k, i) => o[k] = r[i]); return o; });
}
function phone(v) { let s = String(v || '').replace(/\D/g, ''); if (s.length === 10) s = '0' + s; return s; }
function uid(ph) {
  const b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, ph + ':ruqyah-connect', Utilities.Charset.UTF_8);
  return 'u' + b.map(x => ((x + 256) % 256).toString(16).padStart(2, '0')).join('').slice(0, 24);
}

// প্রতিদিন সকালে চলবে
function daily() {
  const now = new Date(), DAY = 864e5;
  const res = rows('result'), fu = rows('followup');
  const answered = {}; fu.forEach(f => answered[String(f.pid) + ':' + f.day] = 1);
  const due = [];
  res.forEach(r => {
    const age = Math.floor((now - new Date(r['সময়'])) / DAY), pid = String(r.pid);
    FOLLOW_DAYS.forEach(d => {
      if (age >= d && age <= d + 2 && !answered[pid + ':' + d]) due.push({ r, d, pid });
    });
  });
  const sh = tab('আজকের খোঁজ', []); sh.clear();
  sh.appendRow(['নাম', 'নম্বর', 'টেস্ট', 'রোগীর আইডি', 'কত দিন', 'WhatsApp-এ পাঠান (চাপুন)', 'পাঠানো হয়েছে?']);
  sh.getRange(1, 1, 1, 7).setFontWeight('bold'); sh.setFrozenRows(1);
  due.forEach(x => {
    const ph = phone(x.r.phone);
    const msg = 'আসসালামু আলাইকুম ' + (x.r.name || '') + ', Ruqyah Connect থেকে বলছি। ' + x.d +
      ' দিন আগে আপনি টেস্ট দিয়েছিলেন (রোগীর আইডি ' + x.pid + ')। এখন কেমন আছেন? এক মিনিটে জানাতে এখানে চাপুন: ' + SITE + '/#fu';
    const link = 'https://wa.me/88' + ph + '?text=' + encodeURIComponent(msg);
    sh.appendRow([x.r.name, "'" + ph, x.r.test, "'" + x.pid, x.d, '=HYPERLINK("' + link + '","মেসেজ খুলুন")', false]);
  });
  if (due.length) sh.getRange(2, 7, due.length, 1).insertCheckboxes();
  push(due);
  summary();
}

function push(due) {
  const p = PropertiesService.getScriptProperties(), app = p.getProperty('ONESIGNAL_APP_ID'), key = p.getProperty('ONESIGNAL_KEY');
  if (!app || !key || !due.length) return;
  const ids = [...new Set(due.map(x => uid(phone(x.r.phone))))];
  for (let i = 0; i < ids.length; i += 1000) {
    UrlFetchApp.fetch('https://api.onesignal.com/notifications', {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { Authorization: 'Key ' + key },
      payload: JSON.stringify({
        app_id: app, target_channel: 'push', include_aliases: { external_id: ids.slice(i, i + 1000) },
        headings: { en: 'কেমন আছেন?' }, contents: { en: 'রুকইয়াহর পর কেমন আছেন, এক মিনিটে জানান। আবার টেস্ট দিয়ে মিলিয়েও দেখতে পারেন।' },
        url: SITE + '/#fu'
      })
    });
  }
}

function summary() {
  const res = rows('result'), rq = rows('raqi'), fu = rows('followup');
  const byPid = {}; res.forEach(r => byPid[String(r.pid)] = r);
  const NAME = { ayn: 'বদনজর', hasad: 'হাসাদ', sihr: 'জাদু', jinn: 'জিন', was: 'ওয়াসওয়াসা' };
  const st = {};
  rq.forEach(q => {
    const r = byPid[String(q.pid)]; if (!r || !r.top) return;
    const tk = String(r.top).split(' ')[0], f = String(q.finding).split(',');
    st[tk] = st[tk] || { n: 0, m: 0 }; st[tk].n++; if (f.indexOf(tk) > -1) st[tk].m++;
  });
  const feel = {}; fu.forEach(f => { const k = f.day + ' দিন — ' + f.feel; feel[k] = (feel[k] || 0) + 1; });
  const sh = tab('সারাংশ', []); sh.clear();
  sh.appendRow(['হালনাগাদ', new Date()]);
  sh.appendRow(['মোট টেস্ট', res.length]); sh.appendRow(['রাকির মতামত', rq.length]); sh.appendRow(['ফলো-আপ উত্তর', fu.length]); sh.appendRow(['']);
  sh.appendRow(['টেস্টে সবচেয়ে বেশি এসেছে', 'রাকি দেখেছেন', 'রাকিও একই পেয়েছেন', 'মিলের হার']);
  Object.keys(st).forEach(k => sh.appendRow([NAME[k] || k, st[k].n, st[k].m, Math.round(st[k].m / st[k].n * 100) + '%']));
  sh.appendRow(['']); sh.appendRow(['ফলো-আপ', 'জন']);
  Object.keys(feel).sort().forEach(k => sh.appendRow([k, feel[k]]));
}

// প্রথমবার একবার চালাবেন: শিট তৈরি আর প্রতিদিন সকাল ৯টার ট্রিগার
function setup() {
  Object.keys(HEAD).forEach(k => tab(k, ['সময়'].concat(HEAD[k])));
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('daily').timeBased().everyDays(1).atHour(9).inTimezone('Asia/Dhaka').create();
  daily();
}
