/* ============================================================
   custom-footer.js - מעלה המשלוחים
   Loaded via jsDelivr CDN into Hyperzod HTML Footer field.
   Source URL: https://cdn.jsdelivr.net/gh/davidebug10/maale-css@main/custom-footer.js

   Each script wrapped in IIFE to prevent variable conflicts.
   Edit this file directly - changes go live within 1-5 minutes via CDN.
   For instant updates: https://www.jsdelivr.com/tools/purge
   ============================================================ */

/* טעינה כפולה (17.10): ה-cache של Hyperzod מגיש לפעמים את הדף עם תג ה-<script> הזה פעמיים (14–17.10, שורש
   האפליקציה). ריצה שנייה של כל הקובץ הרסה בלוקים בלי שומר (רבעי הפיצה עושה destroy לעצמו ועולה מחדש — באייפון
   העלייה מחדש נכשלה). שומר אחד לכל הקובץ: הריצה השנייה לא עושה כלום. הסוגר — בסוף הקובץ. */
if (!window.__MH_FOOTER__) { window.__MH_FOOTER__ = true;

/* ============================================================
   הכתובת של הלקוח בראש האתר + שחזור בכל כניסה — MH Loc  |  v1.2.0 | 2026-12-28 (v1.1.0: 23.12)
   v1.2.0: לקוח חדש שנכנס לכתובת הראשית (/ או /he) נתקע במסך "ברוך הבא / הזן מספר טלפון" של Hyperzod במקום להגיע לדף הבית.
   Hyperzod מעבירה הביתה רק אם המסך הזה כבר נטען כשהמיקום מתקבל (b6: t.name === "welcome"), ומאז שהוא קובץ נפרד
   (kk7MM4jG, 22.12) הוא מגיע לפעמים אחרי המיקום — טלפון איטי ואינטרנט איטי: 3 מתוך 3. עכשיו, כשהמסך נטען ויש כבר מיקום →
   דף הבית, כמו שהיא עצמה עושה בשומר הניווט — בלי השאילתה (סימון המעקב: MH Consent v1.3.1). בדיקה: capture/welcome-28.12/welcome.mjs
   v1.1.0 (בילד Bw8LDuUK): Hyperzod מורידה את נתוני ה-boot כבר בראש הדף גם ללקוח עם מיקום ובאפליקציה, ולכן הבדיקה שלה קורית
   לפעמים לפני שהקובץ הזה רץ — הסימון המוקדם מפסיד, דף הבית נטען לנקודת ברירת המחדל ואז שוב לכתובת. ומאותו בילד בקשת מיקום
   חדשה מבטלת את הקודמת (reverseGeocode מחזיר 0). לכן: (א) הפסדנו → מיד reverseGeocode לנקודה שזכרנו, והדריסה מתבטלת לפני
   שהיא נוחתת; (ב) ניסיון אחד בכל רגע (קודם השני ביטל את הראשון); (ג) 0 כבר לא מוחק את הזיכרון — רק 6 כישלונות (כ-3 כניסות).
   הבעיה (B-44, דוד 15.11): ההגדרה Default Client User Location (דלוקה — בשביל רשימת עסקים מלאה ו-SEO) דורסת בכל
   סשן חדש את המיקום של כל מבקר ל"הנחלים 61". לכן הצ'ק-אאוט כמעט אף פעם לא בוחר לבד את הכתובת השמורה (Hyperzod
   בוחרת כתובת שמורה עד 100 מ' מהמיקום), וכפתור הכתובת נראה כאילו זו הכתובת של הלקוח. ובנוסף splitAddress של
   Hyperzod מוחק את המילה הראשונה של כל כתובת בעברית ("הנחלים 61, מעלה אדומים" → "61 מעלה / אדומים").
   מה עושה (אושר: דוד 15.11 — א: "בחרו כתובת למשלוח", ב: לקוח חדש נשאר על ברירת המחדל, ג: סדר הכתובת):
     1. זוכר במכשיר (localStorage 'mh-loc', גם לאורח) את המיקום האחרון שהלקוח בחר — בחירה בראש האתר / "אתר אותי"
        (setLocation שאינו נקודת ברירת המחדל) או כתובת משלוח שנבחרה בצ'ק-אאוט (setDeliveryAddress). האחרון קובע.
     2. סשן חדש: אם localStorage.location הוא כבר המיקום שזכרנו — מסמנים appInitialized לפני ש-Hyperzod בודקת
        (הקובץ הזה רץ אחרי הבאנדל ולפני הבדיקה, שמגיעה רק אחרי בקשת ה-boot: נמדד 4/4 בכרום, 3/3 ב-WebKit), ואז היא
        לא דורסת. אחרת — כשהמיקום נחת על נקודת ברירת המחדל: reverseGeocode לנקודה שזכרנו, אותו מסלול כמו בחירה
        בראש האתר (מיקום, localStorage, רשימת העסקים). עד 2 ניסיונות לטעינה (מירוץ עם הדריסה של Hyperzod).
     3. כפתור הכתובת (#CurrentLocationBtn): על נקודת ברירת המחדל או בלי מיקום → "בחרו כתובת למשלוח" (בלי שורה שנייה);
        אחרת רחוב ומספר למעלה ועיר מתחת. כתובת שמורה שהמיקום עליה בדיוק — כמו של Hyperzod ("בית" + הכתובת).
        הטקסט ב-data-mh-loc + CSS (חלק 2+3 §5, ::after) — לא נוגעים בטקסט ש-Vue מנהלת.
   לקוח חדש בלי מיקום שמור: כמו היום (נקודת ברירת המחדל, רשימה מלאה), רק הטקסט בכפתור. גוגל (בלי localStorage): אותו דבר.
   לא נוגע בצ'ק-אאוט, בתשלום או ברשימת העסקים. נכשל-פתוח. בדיקה: window.MH_LOC.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_LOC__) { return; }
  window.__MH_LOC__ = true;
  var VERSION = '1.2.0', KEY = 'mh-loc', SEEN = 'mh-loc-s', RADIUS = 60, PICK = 'בחרו כתובת למשלוח';
  var stats = { version: VERSION, early: false, remembered: 0, restores: 0, restoreResult: null, pill: '', welcome: 0, errors: 0 };
  var started = Date.now(), lastLocCommit = 0, attempts = 0, hooked = false, busy = false, first = false;
  function num(v) { v = parseFloat(v); return isFinite(v) ? v : null; }
  function mem() { try { var m = JSON.parse(localStorage.getItem(KEY)); return m && num(m.lat) !== null && num(m.lng) !== null ? m : null; } catch (e) { return null; } }
  function meters(p, q) {   /* ponytail: עותק של MH AddrWarn — כל בלוק עומד לבד (נכשל-פתוח) */
    var R = 6371000, r = Math.PI / 180, dLa = (q[0] - p[0]) * r, dLn = (q[1] - p[1]) * r;
    var h = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(p[0] * r) * Math.cos(q[0] * r) * Math.sin(dLn / 2) * Math.sin(dLn / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function near(p, q) { return !!(p && q && p[0] !== null && p[1] !== null && q[0] !== null && q[1] !== null && meters(p, q) <= RADIUS); }
  function pt(loc) { return loc && loc.location ? [num(loc.location.latitude), num(loc.location.longitude)] : null; }
  /* 2. הסימון המוקדם — מיד, לפני כל דבר אחר בקובץ. המיקום ש-Vuex תעלה איתו: העותק השמור ב-'vuex' (Utils.selectedLocation —
     הוא גובר על localStorage.location בעליית ה-store; נמדד 15.11), ובלעדיו localStorage.location */
  try {
    first = !sessionStorage.getItem(SEEN); sessionStorage.setItem(SEEN, '1');
    var m0 = mem(), vx = JSON.parse(localStorage.getItem('vuex') || 'null'), cur = vx && vx.Utils && 'selectedLocation' in vx.Utils ? vx.Utils.selectedLocation : JSON.parse(localStorage.getItem('location') || 'null');
    if (m0 && !sessionStorage.getItem('appInitialized') && near(pt(cur), [num(m0.lat), num(m0.lng)])) {
      sessionStorage.setItem('appInitialized', 'true'); stats.early = true;
    }
  } catch (e) { stats.errors++; }
  function app(k) { try { return document.getElementById('app').__vue_app__.config.globalProperties[k]; } catch (e) { return null; } }
  function store() { return app('$store'); }
  function defPt(S) {
    try { var d = S.getters.getDefaultLocation, l = d && d.enabled !== false && d.default_location; return l ? [num(l.lat), num(l.lng)] : null; } catch (e) { return null; }
  }
  function remember(S, p, src) {   /* ponytail: מי שגר באמת עד 60 מ' מהנקודה לא נזכר — מקבל ממילא את ברירת המחדל */
    if (!p || p[0] === null || p[1] === null || near(p, defPt(S)) || !defPt(S)) { return; }
    try { localStorage.setItem(KEY, JSON.stringify({ lat: p[0], lng: p[1], src: src, t: Date.now() })); stats.remembered++; } catch (e) {}
  }
  function miss(m) {   /* כישלון זמני (רשת, 429, בקשה חדשה יותר) לא מוחק; כתובת שכבר לא בשירות נשכחת אחרי 6 */
    var c = mem(); if (!c || c.t !== m.t) { return; }
    c.f = (c.f || 0) + 1;
    try { if (c.f >= 6) { localStorage.removeItem(KEY); } else { localStorage.setItem(KEY, JSON.stringify(c)); } } catch (e) {}
  }
  /* now = הטעינה הראשונה בסשן והסימון המוקדם הפסיד: הדריסה של Hyperzod באוויר (המיקום עוד שלנו) או שכבר נחתה */
  function restore(S, now) {
    var m = mem(), d = defPt(S), p = pt(S.getters.getSelectedLocation);
    if (!m || !d || !p || busy || attempts >= 2 || !(near(p, d) || (now && near(p, [num(m.lat), num(m.lng)])))) { return; }
    attempts++; stats.restores++; busy = true;
    var groups = []; try { groups = JSON.parse(localStorage.getItem('selectedGroups')) || []; } catch (e) {}
    Promise.resolve(S.dispatch('reverseGeocode', { group_ids: groups, coordinates: [num(m.lat), num(m.lng)], locale: (S.getters.getLocale || {}).locale || 'he' }))
      .then(function (r) { busy = false; stats.restoreResult = r; if (r !== 1) { miss(m); } schedule(); })
      .catch(function () { busy = false; stats.errors++; });
  }
  /* 3. כפתור הכתובת */
  function setAttr(el, v) { if (!el) { return; } if (v === null) { if (el.hasAttribute('data-mh-loc')) { el.removeAttribute('data-mh-loc'); } } else if (el.getAttribute('data-mh-loc') !== v) { el.setAttribute('data-mh-loc', v); } }
  function pill() {
    var btn = document.getElementById('CurrentLocationBtn'), S = btn && store();
    if (!S) { return; }
    var sel = S.getters.getSelectedLocation, a = sel && sel.address ? String(sel.address).trim() : '', p = pt(sel), l1 = null, l2 = null;
    var saved = null;
    try { if (p && S.getters.isLoggedIn) { saved = (S.getters.getAddresses || []).find(function (x) { return x.location_lat_lon && x.location_lat_lon[0] === sel.location.latitude && x.location_lat_lon[1] === sel.location.longitude; }); } } catch (e) {}
    if (!a || near(p, defPt(S))) { l1 = PICK; l2 = ''; }
    else if (!saved) { var i = a.indexOf(','); l1 = i > 0 ? a.slice(0, i).trim() : a; l2 = i > 0 ? a.slice(i + 1).trim() : ''; }
    setAttr(btn.querySelector('span.text'), l1);
    setAttr(btn.querySelector(':scope > div.tw-whitespace-nowrap'), l2);
    stats.pill = l1 === null ? 'hyperzod' : l1 === PICK ? 'pick' : 'street';
  }
  var pend = false;
  function schedule() { if (!pend) { pend = true; requestAnimationFrame(function () { pend = false; try { pill(); } catch (e) { stats.errors++; } }); } }
  /* v1.2.0: המסך "ברוך הבא" נטען אחרי המיקום — אף אחד כבר לא יעביר משם. ההשהיה: אם Hyperzod בדיוק מעבירה, היא קודמת */
  function leave(S) {
    var R = app('$router');
    R.isReady().then(function () {
      setTimeout(function () {
        var r = R.currentRoute.value;
        if (r.name !== 'welcome' || r.query.via === 'admin' || !pt(S.getters.getSelectedLocation)) { return; }
        stats.welcome++;
        R.replace({ name: 'home', params: { lang: r.params.lang } }).catch(function () { stats.errors++; });
      }, 60);
    }).catch(function () { stats.errors++; });
  }
  function hook(S) {
    if (hooked || typeof S.subscribe !== 'function') { return; }
    hooked = true;
    S.subscribe(function (mu) {
      try {
        if (mu.type === 'setLocation') { lastLocCommit = Date.now(); remember(S, pt(mu.payload), 'header'); schedule(); }
        else if (mu.type === 'setDeliveryAddress' && mu.payload && mu.payload.location_lat_lon) { remember(S, [num(mu.payload.location_lat_lon[0]), num(mu.payload.location_lat_lon[1])], 'checkout'); }
        else if (/address|login|logged/i.test(mu.type || '')) { schedule(); }
      } catch (e) { stats.errors++; }
    });
    leave(S);
  }
  try {
    var tick = setInterval(run, 400);
    run();
    function run() {
      try {
        var S = store(), now = first && !stats.early && !attempts;
        if (!S || !S.getters.getBootSettings || !sessionStorage.getItem('appInitialized')) { return; }   /* הסימון של Hyperzod = הדריסה שלה כבר יצאה, ובקשה שלנו עכשיו מבטלת אותה */
        hook(S); schedule();
        /* ניסיון שני: מחכים שמה שבאוויר ינחת */
        if (now || (Date.now() - lastLocCommit > 1500 && (stats.early || Date.now() - started > 2500))) { restore(S, now); }
        if (Date.now() - started > 12000) { clearInterval(tick); }
      } catch (e) { stats.errors++; }
    }
    new MutationObserver(function () { if (document.getElementById('CurrentLocationBtn')) { schedule(); } })
      .observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) { stats.errors++; }
  window.MH_LOC = { version: VERSION, sync: schedule, remembered: mem, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-loc-v1 */
})();

/* ============================================================
   כתובת מחוץ לאזור המשלוחים — MH Area v1.0.0 | 2026-12-28
   מהבילד DnPSev43 (28.12, 11:26) Hyperzod מקבלת גם כתובת שהאתר לא מגיע אליה, בלי הודעה. הלקוח (גם תושב שלחץ "המיקום שלי" מירושלים)
   ראה את כל העסקים וכל אחד מהם סירב ("לא מבצעת משלוחים לכתובת זו"), ו-MH Loc זכר את הכתובת גם לביקור הבא.
   מחזירים את מה שהיה: הכתובת הקודמת נשארת, וההודעה היא הנוסח שדוד אישר 27.12 — generalMessages.tenantNotServiceableInYourArea, מהאדמין.
   איך: בתשובה השלילית של isStoreServiceable רושמים status_code 500 → Hyperzod מסרבת בעצמה ומציגה "משהו השתבש" → מחליפים את הטקסט.
   כשהאתר ייפתח לכל הארץ (החלטה של דוד) השרת יענה "כן" והבלוק לא יעשה דבר. נכשל-פתוח: תשובה במבנה אחר = ההתנהגות של Hyperzod.
   בדיקה: window.MH_AREA.stats(), capture/area-28.12/sticky.mjs
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_AREA__) { return; }
  window.__MH_AREA__ = true;
  var stats = { version: '1.0.0', refused: 0, told: 0, errors: 0 }, at = 0, n = 0, t, XP = XMLHttpRequest.prototype, _o = XP.open;
  XP.open = function (m, u) {
    if (/\/isStoreServiceable(\?|$)/.test(String(u))) {
      this.addEventListener('load', function () {   /* לפני loadend — שם axios קורא את התשובה */
        try {
          var d = JSON.parse(this.responseText);
          if (this.status !== 200 || d.success !== false || (d.status_code || 200) >= 500) { return; }   /* 500 = תקלה אמיתית, לא "מחוץ לאזור" */
          d.status_code = 500;
          Object.defineProperty(this, 'responseText', { configurable: true, value: JSON.stringify(d) });
          at = Date.now(); stats.refused++;
        } catch (e) { stats.errors++; }
      });
    }
    return _o.apply(this, arguments);
  };
  function hook() {
    var S = null; try { S = document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) {}
    if (!S) { return false; }
    S.subscribe(function (mu) {   /* כמו MH Words: אחרי ש-Hyperzod שמרה את ההודעה ולפני שהיא מצוירת */
      try {
        if (mu.type !== 'setToast' || !mu.payload || Date.now() - at > 1000) { return; }   /* ההודעה הראשונה אחרי הסירוב היא ההודעה עליו */
        var g = ((S.getters.getBootSettings || {}).language_client || {}).generalMessages || {};
        at = 0; if (g.tenantNotServiceableInYourArea) { mu.payload.message = g.tenantNotServiceableInYourArea; stats.told++; }
      } catch (e) { stats.errors++; }
    });
    return true;
  }
  try { if (!hook()) { t = setInterval(function () { if (hook() || ++n > 1200) { clearInterval(t); } }, 25); } } catch (e) { stats.errors++; }
  window.MH_AREA = { stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-area-v1 */
})();

/* ============================================================
   הקישור שיוצא משיתוף באפליקציה — MH Share v1.0.0 | 2026-12-28
   כפתור שיתוף המוצר של Hyperzod (בילד B5696ZW3) בונה את הקישור מהכתובת שבה הדף רץ. האפליקציה רצה מ-tenant.native_domain_ordering
   (xcfqtqgd.hyperzod.me), אז יצא קישור כזה, והוא נפתח בדפדפן ולא באפליקציה (דוד 28.12). מחליפים אותו לדומיין של החנות (tenant.domain),
   בתוך אותה קריאה של Hyperzod ובאותו מבנה; לא שולחים לאפליקציה שום הודעה משלנו. כש-Hyperzod תתקן אצלה, אין מה להחליף.
   בדיקה: window.MH_SHARE.stats(), capture/share-28.12/app-link.mjs
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_SHARE__) { return; }
  window.__MH_SHARE__ = true;
  var stats = { version: '1.0.0', fixed: 0, errors: 0 };
  document.addEventListener('click', function () {   /* בלחיצה ולא בטעינה: Hyperzod מחליפה את הפונקציה כשקוד האפליקציה מגיע */
    var f = window.requestAppToOpenShare;
    if (typeof f !== 'function' || f.mhShare) { return; }
    var w = window.requestAppToOpenShare = function (d) {
      try {
        var dom = document.getElementById('app').__vue_app__.config.globalProperties.$store.getters.getTenantByDomain.domain;
        if (dom && dom !== location.host) { d = JSON.parse(JSON.stringify(d).split('//' + location.host + '/').join('//' + dom + '/')); stats.fixed++; }
      } catch (e) { stats.errors++; }
      return f.call(window, d);
    };
    w.mhShare = true;
  }, true);
  window.MH_SHARE = { stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-share-v1 */
})();

/* ============================================================
   Custom Global Scripts - מעלה המשלוחים
   ============================================================ */

/* ============================================================
   שמירת כתובת שהגיעה מהסיכה — MH AddrSave v1.0.0 | 2026-12-28 (במקום "סקריפט #1: בחירת ישראל אוטומטית", 27.4)
   לקוח תיקן את הסיכה של כתובת שמורה, ראה בקופה את הכתובת הנכונה ועדיין קיבל "המשלוח אינו ניתן לשירות". שתי תקלות של Hyperzod:
   1. בכל אזור המשלוחים שלנו המפה מחזירה כתובת בלי מדינה. אחרי "אתר אותי" (או סיכה בלי עיגול) נוסף לטופס שדה חובה "Country",
      ומהבילד kk7MM4jG (22.12) הבחירה בו לא נקלטת, גם ביד (הרכיב לא כותב ל-selectedCountry). השדה מוסתר אצלנו, ולכן "שמור כתובת"
      לא עשה כלום. כשהשדה מופיע כותבים לרכיב את ישראל, ורק אז הוא מוסתר (data-mh-il, חלק 44): אם נכשל, הלקוח רואה אותו.
   2. עריכה של כתובת שמורה מעדכנת את הרשימה ולא את העותק שהקופה שולחת לשרת (deliveryAddress, נשמר גם אחרי סגירת האפליקציה):
      הקופה מציגה את הכתובת החדשה ושואלת על המיקום הישן. מרעננים את העותק מהרשימה כשהמיקום שלהם שונה.
   בדיקה: window.MH_ADDRSAVE.stats(), capture/build-check/addr.mjs
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_ADDRSAVE__) { return; }
  window.__MH_ADDRSAVE__ = true;
  var stats = { version: '1.0.0', filled: 0, refreshed: 0, errors: 0 }, n = 0, t;
  function form() {   /* ב-production מגיעים לרכיב רק מ-#app._vnode */
    var found = null;
    (function node(v, d) {
      if (!v || found || d > 300) { return; }
      if (v.component) {
        var p = v.component.proxy;
        if (p && typeof p.setCountry === 'function' && 'selectedCountry' in p) { found = p; return; }
        node(v.component.subTree, d + 1);
      }
      if (v.suspense) { node(v.suspense.activeBranch, d + 1); }
      if (Array.isArray(v.children)) { for (var i = 0; i < v.children.length && !found; i++) { node(v.children[i], d + 1); } }
    })(document.getElementById('app')._vnode, 0);
    return found;
  }
  function country() {
    var input = document.getElementById('country'), box = input && input.closest('#AddressInputCountry');
    if (!box || box.hasAttribute('data-mh-il')) { return; }
    try {
      var f = form(), il = f && f.countries.find(function (c) { return c.code === 'IL'; });
      if (!il) { return; }
      if (!f.selectedCountry) { f.selectedCountry = il; f.setCountry(il); stats.filled++; }
      box.setAttribute('data-mh-il', '');
    } catch (e) { stats.errors++; }
  }
  function refresh(S) {
    try {
      var d = S.getters.getDeliveryAddress, a = d && (S.getters.getAddresses || []).find(function (x) { return x._id === d._id; });
      if (a && String(a.location_lat_lon) !== String(d.location_lat_lon)) { S.commit('setDeliveryAddress', a); stats.refreshed++; }
    } catch (e) { stats.errors++; }
  }
  function hook() {
    var S = null; try { S = document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) {}
    if (!S) { return false; }
    S.subscribe(function (mu) { if (mu.type === 'updateAddress' || mu.type === 'setAddresses') { refresh(S); } });
    refresh(S);   /* מי שכבר נתקע עם העותק הישן */
    return true;
  }
  try {
    new MutationObserver(country).observe(document.body, { childList: true, subtree: true });
    if (!hook()) { t = setInterval(function () { if (hook() || ++n > 1200) { clearInterval(t); } }, 25); }
  } catch (e) { stats.errors++; }
  window.MH_ADDRSAVE = { form: form, stats: function () { return JSON.parse(JSON.stringify(stats)); } };   /* form: גם MH AddrWarn (ו) משתמש; אם מוחקים את הבלוק, להעביר לשם */
  /* mh-addrsave-v1 */
})();


/* ✅ סקריפט #2: כפתור "דברו איתנו" בתפריט החשבון */
(function() {
    function injectContactLink() {
        var navList = document.querySelector('#ProfileSideBar .navigation-list');
        if (!navList) return false;
        if (document.getElementById('mh-contact-link')) return true;

        var link = document.createElement('a');
        link.id = 'mh-contact-link';
        link.href = '/he/page/contact-us';
        link.className = 'v-list-item v-list-item--link rounded-lg navigation-item tw-my-4';
        link.setAttribute('role', 'link');
        link.style.cssText = 'display:flex;align-items:center;padding:14px 16px;text-decoration:none;color:inherit;border:1px solid rgba(227,30,36,0.2);border-radius:16px;background:rgba(255,255,255,0.5);backdrop-filter:blur(15px);-webkit-backdrop-filter:blur(15px);box-shadow:0 4px 15px rgba(227,30,36,0.08);margin-top:16px;margin-bottom:16px;transition:all 0.3s ease;position:relative;overflow:hidden;cursor:pointer;';

        link.innerHTML =
            '<div class="v-list-item__prepend">' +
                '<div class="tw-me-3" style="display:flex;align-items:center;justify-content:center;font-size:22px;width:24px;height:24px;">📬</div>' +
            '</div>' +
            '<div class="v-list-item__content">' +
                '<div class="v-list-item-title nav-text" style="font-weight:800;font-size:14px;color:#1a1a1a;">דברו איתנו</div>' +
            '</div>' +
            '<div style="margin-right:auto;font-size:20px;color:#e31e24;font-weight:900;">‹</div>';

        navList.insertBefore(link, navList.firstChild);
        return true;
    }

    function tryInject() {
        if (injectContactLink()) return;
        var attempts = 0;
        var iv = setInterval(function() {
            attempts++;
            if (injectContactLink() || attempts > 60) clearInterval(iv);
        }, 250);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tryInject);
    } else {
        tryInject();
    }

    new MutationObserver(function() {
        if (document.querySelector('#ProfileSideBar .navigation-list') &&
            !document.getElementById('mh-contact-link')) {
            injectContactLink();
        }
    }).observe(document.body, { childList: true, subtree: true });
})();

/* =========================================================
   Header Scroll State Manager
   תאריך: 2026-05-01
   מטרה: מוסיף/מסיר class "mh-scrolled" על body כשהמשתמש גולל
   חשוב: הגלילה ב-Hyperzod קורית על #MultiVendorHome (Vue SPA),
          לא על window - לכן ה-listener חייב להיות על האלמנט הזה
   ========================================================= */
(function() {
    'use strict';

    var SCROLL_THRESHOLD = 30;
    var ticking = false;
    var currentContainer = null;

    function updateScrollState() {
        if (!currentContainer) {
            ticking = false;
            return;
        }
        var scrolled = currentContainer.scrollTop > SCROLL_THRESHOLD;
        document.body.classList.toggle('mh-scrolled', scrolled);
        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(updateScrollState);
            ticking = true;
        }
    }

    function attachToContainer() {
        var container = document.getElementById('MultiVendorHome');

        // אם הcontainer לא השתנה - אל תעשה כלום
        if (container === currentContainer) return;

        // נתק listener ישן אם היה
        if (currentContainer) {
            currentContainer.removeEventListener('scroll', onScroll);
        }

        currentContainer = container;

        if (container) {
            container.addEventListener('scroll', onScroll, { passive: true });
            updateScrollState();
        } else {
            // לא בדף הבית - הסר את הclass
            document.body.classList.remove('mh-scrolled');
        }
    }

    // בדיקה ראשונית
    attachToContainer();

    // Vue SPA - האזנה לשינויי DOM כדי לתפוס מעבר בין דפים
    var observer = new MutationObserver(function() {
        attachToContainer();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();

/* "SVG Gradient Defs Injector" (#mh-svg-grads / #mh-grad-red-pink, 1.5.2026) — הוסר 23.10: הצרכן היחיד שלו, הכלל
   fill: url(#mh-grad-red-pink) בחלק 2+3 ב-global-cdn.css, מעולם לא חל (חלק 36 גובר עליו באותו סלקטור) — והוסר גם הוא.
   ה-<svg> היה 0×0 ומוחלט — לא נראה. ההיסטוריה ב-git. */

/* =========================================================
   Bottom Nav - Selective Anti-Vibrate
   תאריך: 2026-05-01
   מטרה: ביטול הרטט רק בלחיצה על הסרגל התחתון
   הגישה: שמירת הפונקציות המקוריות, החלפה ל-noop ל-200ms בלחיצה,
          ואז החזרה למקור - כך ששאר האפליקציה (עגלה, הזמנה) ימשיך לרטוט רגיל
   ========================================================= */
(function() {
  // פונקציה ריקה
  function noop() { return false; }

  // המתנה ב-DOMContentLoaded כדי שהפונקציות הנייטיב יהיו זמינות
  function init() {
    // שמירת הפונקציות המקוריות (Hyperzod native bridges)
    if (typeof window.nativeVibrateShort === 'function' && !window.__mhOriginalVibrateShort) {
      window.__mhOriginalVibrateShort = window.nativeVibrateShort;
    }
    if (typeof window.nativeVibrateLong === 'function' && !window.__mhOriginalVibrateLong) {
      window.__mhOriginalVibrateLong = window.nativeVibrateLong;
    }

    function suppressVibration() {
      // דריסה זמנית
      if (window.__mhOriginalVibrateShort) {
        window.nativeVibrateShort = noop;
      }
      if (window.__mhOriginalVibrateLong) {
        window.nativeVibrateLong = noop;
      }

      // החזרה למקור אחרי 200ms
      setTimeout(function() {
        if (window.__mhOriginalVibrateShort) {
          window.nativeVibrateShort = window.__mhOriginalVibrateShort;
        }
        if (window.__mhOriginalVibrateLong) {
          window.nativeVibrateLong = window.__mhOriginalVibrateLong;
        }
      }, 200);
    }

    function handler(e) {
      var btn = e.target.closest('#MultiVendorBottomNav .floating-frosted-btn');
      if (btn) {
        suppressVibration();
      }
    }

    // האזנה בשלב capture - לפני ש-Vuetify יקרא ל-vibrate
    document.addEventListener('pointerdown', handler, true);
    document.addEventListener('touchstart', handler, { capture: true, passive: true });
    document.addEventListener('mousedown', handler, true);
  }

  // הרצה כשה-DOM מוכן
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // ניסיון נוסף אחרי שנייה - אם הפונקציות הנייטיב עוד לא היו זמינות
  setTimeout(init, 1000);
})();

/* Bottom Nav - Sliding Active Indicator + Material Ripple (1.5.2026) — הוחלפו ע"י הבלוק "MH NavGlass" בסוף הקובץ (28.9.2026). */

/* === Maale: merchant hero video autoplay fix (.mhh-video) | 2026-06-20 === */
(function () {
  // 1) hide the iOS native center play-button overlay on our hero video only
  var st = document.createElement('style');
  st.textContent = '.mhh-video::-webkit-media-controls-start-playback-button{display:none !important;-webkit-appearance:none !important}.mhh-video::-webkit-media-controls{display:none !important}';
  document.head.appendChild(st);

  // 2) force autoplay (iOS needs the muted PROPERTY + play() retried when data is ready)
  function play(v) {
    if (!v) return;
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
  }
  function setup(v) {
    if (!v || v.dataset.mhhKick) return;
    v.dataset.mhhKick = '1';
    play(v);
    ['loadedmetadata', 'loadeddata', 'canplay'].forEach(function (e) {
      v.addEventListener(e, function () { play(v); });
    });
  }
  function scan() { var v = document.querySelector('.mhh-video'); if (v) setup(v); }
  scan();
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  ['touchstart', 'pointerdown', 'click'].forEach(function (ev) {
    document.addEventListener(ev, function () {
      var v = document.querySelector('.mhh-video'); if (v && v.paused) play(v);
    }, { passive: true });
  });
})();

/* =========================================================
   Platform Detection - תיוג פלטפורמה על תגית <html>
   תאריך: 2026-06-27
   מטרה: מוסיף class לתגית <html> לפי סביבת ההרצה:
         mh-android-app  = אפליקציית אנדרואיד (WebView)
         mh-ios-app      = אפליקציית אייפון (WKWebView)
         mh-android      = כל אנדרואיד — אפליקציה, כרום, סמסונג (1.11: חלק 67 בעיצוב)
         כך ניתן לכוון CSS לפלטפורמה אחת בלבד.
   הערה: nativeVibrateShort אינו אמין לזיהוי (מוזרק גם בדפדפן iOS).
   ========================================================= */
(function() {
  'use strict';
  var html = document.documentElement;
  var ua = navigator.userAgent || '';

  // אפליקציית אייפון - WKWebView חושף את window.webkit.messageHandlers
  var isIOSApp = !!(window.webkit && window.webkit.messageHandlers);

  // אפליקציית אנדרואיד - ה-User Agent של WebView מכיל "wv"
  var isAndroidApp = /wv/i.test(ua);

  if (isAndroidApp) { html.classList.add('mh-android-app'); }
  if (isIOSApp) { html.classList.add('mh-ios-app'); }
  if (/Android/i.test(ua)) { html.classList.add('mh-android'); }
})();


/* =========================================================
   עוגיות + Google Analytics + Meta — MH Consent v1.3.2 | 2026-12-30 (v1.3.2: הפס לא נכנס לתקציר בגוגל; v1.3.1: סימון המעקב של כתובת הכניסה; v1.3.0: אירועי האבחון mh_payret_* של MH PayReturn דרך ev(); v1.2.1: app_shell גם כפרמטר של page_view ו-purchase; v1.2.0: Meta גם באפליקציית Android; v1.1.0: Meta באתר בלבד — SEC-032; v1.0.1: נוסח האדמין כטקסט בלבד — SEC-029)
   (B-55 של maale-seo + SEC-029 של אבטחת המידע; דוד 3.12: מאשר אנליטיקס, אחרי מדיניות פרטיות ו"אני מאשר עוגיות")
   - שום דבר מ-Google לפני "מאשר": gtag.js (G-MGSBQ5DSS3, ישירות — לא מכולת GTM, שמריצה כל קוד בלי commit כאן)
     נטען רק אחרי "מאשר" או כשהבחירה השמורה היא granted.
   - הבחירה רק בדפדפן: localStorage mh_consent = granted | denied. בלי שרת ובלי סקריפט הסכמה חיצוני.
   - פס קטן בתחתית, position:fixed (בלי תזוזת תוכן), מעל מה שקבוע שם — סרגל הניווט, כפתור העגלה, בועת הווטסאפ:
     נמדד ב-elementsFromPoint, בלי רשימת סלקטורים. לא בצ'ק-אאוט ובדפי התשלום וההזמנה (HIDE). שני כפתורים שווים.
     עד הבחירה בועת הווטסאפ מוסתרת (חוזרת מיד אחריה) — אחרת הפס נערם מעליה וגבוה מדי.
   - "הגדרות עוגיות" פותח אותו שוב: כל קישור עם href="#cookie-settings" — בפוטר של האתר (מוזרק כאן), בתפריט החשבון
     (סקריפט #3), ובכל מקום אחר שיוסיפו (למשל דף מדיניות הפרטיות). גם כתובת שמסתיימת ב-#cookie-settings.
   - ל-Google יוצאת כתובת בלי פרטי הזמנה ותשלום (clean): בכל נתיב חוץ מעסקים/מוצרים/עמודי תוכן, קטע עם ספרה או
     ארוך (מספר הזמנה, טוקן של קישור תשלום, מזהה תשלום) → ":id"; מהשאילתה נשארים רק utm_*, gclid/gbraid/wbraid ו-q.
     הכתובת הנקייה מתעדכנת לפני ש-Google סופרת מעבר דף: העטיפה שלנו ל-pushState נוצרת לפני gtag.js (שעוטף אותה).
   - app_shell = ios / android / web (shell): אפליקציה = הגשר window.ReactNativeWebView (ה-isNative של Hyperzod) או
     devicePlatform שהאפליקציה שומרת (getDeviceInfo) — כל אחד מהשניים מספיק. לא mh-ios-app ולא תבנית WebView כללית —
     webkit/wv קיימים גם בדפדפנים שבתוך אינסטגרם/פייסבוק, ושם נפתחים קישורי המודעות.
   - Meta (פיקסל 1788008865625574 — B-13 של השיווק, SEC-032 של האבטחה): רק app_shell = web או android, נבדק בכל שליחה
     (נכשל-סגור). לא ב-iOS: אין שם ATT, ובחנות של Apple מוצהר "No tracking". android — רק אחרי המדיניות (maale-ops 4.12) והצהרת
     Data safety ב-Google Play. רק אחרי "מאשר" על פס שהנוסח שלו מזכיר את Meta (mh_consent_m — מי שאישר לפני כן רק את Google נשאל שוב, באתר/Android,
     וגם זה רק כשהנוסח החדש כבר באדמין); לא בצ'ק-אאוט ובדפי התשלום (NOPX). בלי fbevents.js — שולחים בעצמנו את תג
     התמונה של Meta (facebook.com/tr): id, ev, dl/rl נקיים (clean, מהשאילתה רק utm_*), ts, fbp/fbc, ובקנייה גם
     cd[value] ו-cd[currency]. בלי Referer ובלי שום פרט משתמש. אין קוד של Meta בדף, ולכן אין לחיצות אוטומטיות
     (inferredEvents שבהגדרות הפיקסל), אין מעברי דף אוטומטיים ואין advanced matching — רק מה שכתוב כאן.
   - קנייה (Meta Purchase + Google purchase, דוד 4.12): בדף /order/success/<מספר>, כשההזמנה שב-getViewOrder מאושרת (סטטוס 1–5),
     פעם אחת לכל הזמנה בדפדפן (mh_buy_sent). value = cart.total_amount ("סה״כ לתשלום"), ILS. ל-Meta רק אלה (SEC-032: בלי מספר הזמנה);
     ל-Google גם affiliation = שם העסק ו-transaction_id = מספר ההזמנה של Hyperzod, נקי (SEC-029, 4.12) — ולא שום דבר אחר.
     purchase של Google — בכל app_shell, כמו שאר Google (SEC-030, 4.12).
   - הנוסח מהאדמין גם בפתיחה מ"הגדרות עוגיות" (לא רק בביקור ראשון) — maale-ops 4.12.
   - "רק הכרחיות" אחרי "מאשר": ga-disable + מחיקת עוגיות _ga, _fbp, _fbc; Meta נעצרת מיד.
   - v1.2.1 (6.12, maale-seo — app_shell "(not set)" ב-18% מהמשתמשים ב-5.12): gtag.js שולח user property רק כשהערך השתנה מאז
     טעינת הדף (המטמון מתאפס רק בטעינה / שחזור bfcache), ולכן סשן שמתחיל בלי טעינה — אפליקציה שחוזרת מהרקע אחרי 30+ דק', לשונית
     פתוחה — יוצא בלי app_shell. set/config חוזרים לא עוזרים (gtag מסנן ערך זהה). לכן app_shell: shell() גם כפרמטר בכל page_view
     ו-purchase שלנו (ep.app_shell — המימד "app_shell event" ב-GA). אותו ערך שכבר נשלח, בלי מידע חדש; ה-user property נשאר.
   - v1.3.0 (19.12, B-64 של seo/geo — רכישות מאפליקציית האייפון חסרות ב-GA, והנפילה בקטע שבין הקופה לדף האישור, שאותו GA לא רואה):
     MH_CONSENT.ev(name) — הדרך היחידה של בלוק אחר לשלוח ל-Google. רק שם מהרשימה EV, רק אחרי "מאשר", ורק app_shell כפרמטר:
     בלי מספר הזמנה, בלי סכום ובלי שום פרט משתמש (SEC-029). התוצאה בשם האירוע — לא צריך לרשום מימד חדש ב-GA.
   - v1.3.1 (28.12, מנהל השיווק — קישור עם utm ל-/he נרשם "ישיר"): Hyperzod מעבירה מ-/ ומ-/he ל-/he/home בלי השאילתה, לפני
     "מאשר". לכן הדף הראשון שנמדד (Google ו-Meta) מקבל בחזרה את הסימון מכתובת הכניסה (ENTRY) — רק אם הוא כבר לא בכתובת, רק
     utm_* / gclid / gbraid / wbraid (ל-Meta רק utm_*) ורק דרך clean(). בזיכרון בלבד, פעם אחת לכל טעינה.
   נכשל-פתוח: בלי הבלוק אין פס ואין מדידה, האתר עובד. בדיקה: window.MH_CONSENT.stats() / .open() / .clean(url) / .ev(name)
   ========================================================= */
(function () {
  'use strict';
  if (window.__MH_CONSENT__ || window.self !== window.top) { return; }   /* בתוך iframe (חלון התקנון/המדיניות שמציג דף של האתר) — לא פס ולא מדידה */
  window.__MH_CONSENT__ = true;
  var GA = 'G-MGSBQ5DSS3', PX = '1788008865625574', KEY = 'mh_consent', MKEY = 'mh_consent_m', BOUGHT = 'mh_buy_sent', LINK = '#cookie-settings';
  var TXT = {
    msg: 'אנחנו משתמשים בעוגיות כדי שהאתר יעבוד, ובאישורך גם כדי למדוד את השימוש בו (Google Analytics) ואת המודעות שלנו (Meta).',
    policy: 'מדיניות הפרטיות', yes: 'מאשר', no: 'רק הכרחיות', link: 'הגדרות עוגיות'
  };
  var HIDE = /\/(checkout|pay|pg|order\/success|profile\/order)(\/|$)/, NOPX = /\/(checkout|pay|pg)(\/|$)/, UTM = /^utm_\w+$/, META = /meta|מטא|פייסבוק|facebook/i;
  var stats = { version: '1.3.2', choice: null, ga: false, px: 0, buy: 0, ev: 0, shown: 0, lift: 0, text: 'default', errors: 0 };
  var bar = null, timer = 0, pxPrev = '', pxHref = '';
  var ENTRY = (function () { try { var n = performance.getEntriesByType('navigation')[0]; return n ? n.name : location.href; } catch (e) { return ''; } })();   /* כתובת הכניסה המקורית */
  /* fbclid של כניסה ממודעה — מכתובת הכניסה המקורית (Hyperzod מחליפה כתובת בניווט); בזיכרון בלבד, עוגייה רק אחרי "מאשר".
     כל אחד יכול לשלוח קישור עם כל ערך: רק תווים בטוחים לעוגייה ועד 500 (SEC-032) — אחרת ריק */
  var FBCLID = (function () { try { var v = new URL(ENTRY).searchParams.get('fbclid') || ''; return /^[A-Za-z0-9_-]{1,500}$/.test(v) ? v : ''; } catch (e) { return ''; } })();

  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function get() { return ls(KEY); }
  function put(v) { stats.choice = v; try { localStorage.setItem(KEY, v); } catch (e) {} }
  function shell() {
    var dp = (ls('devicePlatform') || '').toLowerCase();
    return !window.ReactNativeWebView && !dp ? 'web' : /android/.test(dp) || !dp && /Android/i.test(navigator.userAgent) ? 'android' : 'ios';
  }

  function clean(u, keep) {
    if (!u) { return ''; }
    try {
      var x = new URL(u, location.href), q = [];
      if (x.origin !== location.origin) { return x.origin + '/'; }
      var p = /^(\/[a-z]{2})?\/(m|m-category|page)\//.test(x.pathname) ? x.pathname : x.pathname.replace(/\/[^/]*(\d|[^/]{16})[^/]*/g, '/:id');
      x.searchParams.forEach(function (v, k) { if ((keep || /^(utm_\w+|gclid|gbraid|wbraid|q)$/).test(k)) { q.push(encodeURIComponent(k) + '=' + encodeURIComponent(v)); } });
      return x.origin + p + (q.length ? '?' + q.join('&') : '');
    } catch (e) { return location.origin + '/'; }
  }

  /* הדף הראשון שנמדד: u (כבר נקי) + סימון המעקב של כתובת הכניסה, אם הוא כבר לא שם */
  var TAG = /^(utm_\w+|gclid|gbraid|wbraid)$/;
  function tagged(u, keep) {
    var q = /[?&](utm_\w+|gclid|gbraid|wbraid)=/.test(u) ? '' : clean(ENTRY, keep || TAG).split('?')[1];
    return q ? u + (u.indexOf('?') === -1 ? '?' : '&') + q : u;
  }

  /* ---------- Meta: רק כאן נבנית כל שליחה ---------- */
  function pxOn() { var s = shell(); return (s === 'web' || s === 'android') && get() === 'granted' && ls(MKEY) === '1' && !NOPX.test(location.pathname); }
  function cookieOf(n) { var m = document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)')); return m ? m[1] : ''; }
  function cookie(n, v) { document.cookie = n + '=' + v + '; Max-Age=7776000; path=/; domain=.' + location.hostname.replace(/^www\./, '') + '; SameSite=Lax; Secure'; }   /* 90 יום, כמו של Meta */
  function px(ev, rl, cd) {
    if (!pxOn()) { return false; }
    var fbp = cookieOf('_fbp') || 'fb.1.' + Date.now() + '.' + Math.floor(Math.random() * 2147483647), fbc = cookieOf('_fbc'), q = [], k, img;
    if (FBCLID && fbc.split('.').slice(3).join('.') !== FBCLID) { fbc = 'fb.1.' + Date.now() + '.' + FBCLID; }
    cookie('_fbp', fbp);
    if (fbc) { cookie('_fbc', fbc); }
    var dl = clean(location.href, UTM), p = { id: PX, ev: ev, dl: stats.px ? dl : tagged(dl, UTM), rl: rl, ts: Date.now(), fbp: fbp, fbc: fbc };
    for (k in cd || {}) { p['cd[' + k + ']'] = cd[k]; }
    for (k in p) { if (p[k]) { q.push(encodeURIComponent(k) + '=' + encodeURIComponent(p[k])); } }
    img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = 'https://www.facebook.com/tr/?' + q.join('&');
    stats.px++;
    return true;
  }
  /* PageView — רק מכאן: בטעינה ובכל מעבר דף (pv של load) ואחרי "מאשר"; פעם אחת לכל כניסה לדף (גם חזרה אחרי דף תשלום נספרת).
     rl = הדף הקודם שנשלח, לכן אף פעם לא דף תשלום */
  function mpv() {
    var dl = clean(location.href, UTM);
    if (NOPX.test(location.pathname)) { pxHref = location.href; return; }
    if (location.href !== pxHref && px('PageView', pxPrev || clean(document.referrer, UTM))) { pxHref = location.href; pxPrev = dl; }
  }
  /* קנייה — בדף ההזמנה שאחרי הזמנה/תשלום (/order/success/<מספר>), כש-Hyperzod כבר משכה את ההזמנה (getViewOrder) והיא מאושרת:
     סטטוס 1–5 (0 = ממתינה לתשלום, 6 = בוטלה). פעם אחת לכל הזמנה בדפדפן; בלי זיכרון (localStorage חסום) — לא שולחים.
     מספר ההזמנה יוצא רק ל-Google (transaction_id), לא ל-Meta */
  function buy() {
    var m = location.pathname.match(/\/order\/success\/(\d+)\/?$/), a, s, o, st, v, done, ga, mt, name;
    if (!m) { return; }
    ga = get() === 'granted' && stats.ga && typeof window.gtag === 'function'; mt = pxOn();
    if (!ga && !mt) { return; }
    a = document.getElementById('app'); s = a && a.__vue_app__ && a.__vue_app__.config.globalProperties.$store; o = s && s.getters.getViewOrder;
    st = Number(o && o.order_status); v = Number(o && o.cart && o.cart.total_amount);
    if (!o || String(o.order_id) !== m[1] || !(st >= 1 && st <= 5) || !(v > 0)) { return; }
    try { done = JSON.parse(localStorage.getItem(BOUGHT) || '[]'); if (done.indexOf(m[1]) !== -1) { return; } done.push(m[1]); localStorage.setItem(BOUGHT, JSON.stringify(done.slice(-30))); } catch (e) { return; }
    if (mt) { px('Purchase', pxPrev || clean(document.referrer, UTM), { value: v.toFixed(2), currency: 'ILS' }); }
    if (ga) { name = o.merchant && o.merchant.name; window.gtag('event', 'purchase', name ? { transaction_id: m[1], value: v, currency: 'ILS', affiliation: name, app_shell: shell() } : { transaction_id: m[1], value: v, currency: 'ILS', app_shell: shell() }); }
    stats.buy++;
  }

  /* אירוע אבחון של בלוק אחר (MH PayReturn) — רק מהרשימה, רק אחרי "מאשר" (ו-gtag כבר נטען), רק app_shell */
  var EV = ['mh_payret_auto', 'mh_payret_autofail', 'mh_payret_nointent', 'mh_payret_rescued', 'mh_payret_notpaid', 'mh_payret_error'];
  function ev(name) {
    if (EV.indexOf(name) === -1 || get() !== 'granted' || !stats.ga || typeof window.gtag !== 'function') { return false; }
    window.gtag('event', name, { app_shell: shell() });
    stats.ev++;
    return true;
  }

  function load() {
    if (stats.ga) { return; }
    stats.ga = true;
    var w = window, last = clean(location.href), first = tagged(last);
    w.dataLayer = w.dataLayer || [];
    /* SEC-029: ה-gtag.js של G-MGSBQ5DSS3 נשען על המכולה GTM-WHGHCLHM — רק תגים של Google רצים (לא קוד שיפורסם שם בלי commit כאן) */
    w.dataLayer.push({ 'gtm.allowlist': ['google'] });
    w.gtag = w.gtag || function () { w.dataLayer.push(arguments); };
    w.gtag('js', new Date());
    w.gtag('set', 'user_properties', { app_shell: shell() });
    w.gtag('set', document.referrer ? { page_location: first, page_referrer: clean(document.referrer) } : { page_location: first });
    w.gtag('config', GA, { send_page_view: false });
    function pv(ref, u) { w.gtag('event', 'page_view', ref ? { page_location: u || last, page_referrer: ref, page_title: document.title, app_shell: shell() } : { page_location: u || last, page_title: document.title, app_shell: shell() }); mpv(); }
    pv(document.referrer ? clean(document.referrer) : '', first);
    /* כותרת הדף מתעדכנת אחרי הניווט — מחכים רגע לפני שסופרים */
    function upd() { var now = clean(location.href), ref = last; if (now !== last) { last = now; w.gtag('set', { page_location: now, page_referrer: ref }); setTimeout(function () { pv(ref); }, 400); } }
    ['pushState', 'replaceState'].forEach(function (m) {
      var orig = history[m];
      history[m] = function () { var r = orig.apply(this, arguments); try { upd(); } catch (e) { stats.errors++; } return r; };
    });
    w.addEventListener('popstate', upd);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
  }

  function revoke() {
    window['ga-disable-' + GA] = true;
    try { localStorage.removeItem(MKEY); localStorage.removeItem(BOUGHT); } catch (e) {}
    var dom = location.hostname.replace(/^www\./, '');
    document.cookie.split(/;\s*/).forEach(function (c) {
      var n = c.split('=')[0];
      if (/^(_ga|_fbp$|_fbc$)/.test(n)) { ['', '; domain=.' + dom, '; domain=' + location.hostname].forEach(function (d) { document.cookie = n + '=; Max-Age=0; path=/' + d; }); }
    });
  }

  function choose(v) {
    put(v);
    if (v === 'granted') {
      try { if (META.test(bar.firstChild.textContent)) { localStorage.setItem(MKEY, '1'); } } catch (e) {}   /* Meta נספרת רק כשהנוסח שהוצג מזכיר אותה */
      window['ga-disable-' + GA] = false; load(); mpv();
    } else { revoke(); }
    clearInterval(timer);
    bar.hidden = true;
    document.documentElement.classList.remove('mh-consent-open');
  }

  /* מה שקבוע בתחתית מתחת לפס (סרגל הניווט, כפתור העגלה, בועת הווטסאפ) — הפס עולה מעליו, שכבה אחרי שכבה.
     דוגמים רצועה של 60px מתחת לפס (3 נקודות לרוחב × 3 גבהים): האלמנט העליון שאינו הפס, ואב fixed/sticky שלו.
     לא לפי פגיעה במיכל עצמו — המיכל של סרגל הניווט שקוף ללחיצות (pointer-events:none), רק הגלולה נתפסת.
     מיכל גבוה מ-40% מהמסך (חלון, רקע של פופאפ) — לא נחשב. */
  function fixedTop(x, y) {
    var st = document.elementsFromPoint(x, y);
    for (var j = 0; j < st.length; j++) {
      if (bar.contains(st[j]) || st[j].closest('.v-overlay')) { continue; }   /* פופאפ פתוח (Vuetify) — מסתכלים מה מתחתיו */
      for (var e = st[j]; e && e !== document.body; e = e.parentElement) {
        if (/fixed|sticky/.test(getComputedStyle(e).position)) { var r = e.getBoundingClientRect(); return r.height < innerHeight * 0.4 ? r.top : null; }
      }
      return null;
    }
    return null;
  }
  function place() {
    try {
      bar.style.visibility = HIDE.test(location.pathname) ? 'hidden' : '';
      var r = bar.getBoundingClientRect(), H = innerHeight, lift = 0, xs = [r.left + 16, (r.left + r.right) / 2, r.right - 16];
      for (var k = 0; k < 5; k++) {
        var top = null;
        for (var dy = 2; dy <= 62; dy += 30) {
          for (var i = 0; i < 3; i++) { var t = fixedTop(xs[i], H - lift - dy); if (t !== null && (top === null || t < top)) { top = t; } }
        }
        if (top === null || H - top <= lift) { break; }
        lift = H - top;
      }
      if (lift !== stats.lift) { stats.lift = lift; bar.style.setProperty('--mhc-lift', lift + 'px'); }
    } catch (e) { stats.errors++; }
  }

  function show() {
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'mh-consent';
      bar.setAttribute('role', 'region');
      bar.setAttribute('data-nosnippet', '');   /* v1.3.2 (B-73, maale-seo): גוגל הציג את נוסח הפס במקום תיאור הדף. חייב להיות על div / span / section ולפני ההכנסה ל-DOM */
      bar.setAttribute('aria-label', TXT.link);
      bar.setAttribute('dir', 'rtl');
      bar.innerHTML = '<p><a href="/he/page/privacy-policy"></a></p>' +
        '<div class="mhc-b"><button type="button" data-v="granted">' + TXT.yes + '</button><button type="button" data-v="denied">' + TXT.no + '</button></div>';
      /* v1.0.1 (SEC-029): הנוסח מהאדמין נכנס כטקסט בלבד. textContent של העמוד מפענח &lt;img…&gt; לתג אמיתי — בתוך innerHTML הוא היה רץ */
      var p = bar.firstChild;
      p.insertBefore(document.createTextNode(TXT.msg + ' '), p.firstChild);
      p.lastChild.textContent = TXT.policy;
      bar.addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (b) { choose(b.getAttribute('data-v')); } });
      document.body.appendChild(bar);
    }
    bar.firstChild.firstChild.nodeValue = TXT.msg + ' ';   /* הנוסח העדכני גם כשהפס כבר נבנה קודם (טקסט בלבד) */
    bar.hidden = false;
    document.documentElement.classList.add('mh-consent-open');   /* בועת הווטסאפ מוסתרת עד הבחירה — הפס יושב ישר מעל הסרגל */
    stats.shown++;
    place();
    clearInterval(timer);
    timer = setInterval(place, 800);
  }

  /* הנוסח מהאדמין (דוד 3.12 דרך maale-ops: מילים באתר = תוכן באדמין, לא בקוד) — עמוד תוכן cookie-banner, נקרא רק כשהפס
     עומד להופיע (אין עדיין בחירה). טקסט בלבד: DOMParser לא מריץ סקריפטים ולא טוען תמונות; עד 400 תווים, עד 1.5 שנ'.
     אין עמוד / שגיאה / איטי → TXT.msg. הכפתורים והקישור — כאן. */
  function withText(done) {
    var fin = false;
    function end(m) { if (fin) { return; } fin = true; if (m) { TXT.msg = m; stats.text = 'page'; } done(); }
    setTimeout(end, 1500);
    try {
      var x = new XMLHttpRequest();
      x.open('GET', 'https://api.hyperzod.app/store/v1/page?slug=cookie-banner&locale=he');
      x.setRequestHeader('X-Tenant', location.hostname);
      x.onload = function () {
        try {
          var j = JSON.parse(x.responseText), b = j && j.success && j.data && j.data.body;
          if (!b) { end(); return; }
          var d = new DOMParser().parseFromString(b, 'text/html'), rm = d.querySelectorAll('script,style,template,noscript'), ps, t = '';
          for (var i = 0; i < rm.length; i++) { rm[i].remove(); }
          ps = d.querySelectorAll('p');   /* הנוסח = הפסקאות בעמוד (כותרת העמוד לא נכנסת); בלי פסקאות — כל הטקסט */
          for (var k = 0; k < ps.length; k++) { t += ' ' + ps[k].textContent; }
          end((ps.length ? t : d.body.textContent).replace(/\s+/g, ' ').trim().slice(0, 400));
        } catch (e) { end(); }
      };
      x.onerror = function () { end(); };
      x.send();
    } catch (e) { end(); }
  }

  function footerLink() {
    var f = document.getElementById('MainFooter');
    if (!f || f.querySelector('.mhc-link')) { return; }
    var a = document.createElement('a');
    a.className = 'mhc-link';
    a.href = LINK;
    a.textContent = TXT.link;
    (f.querySelector('.v-container') || f).appendChild(a);   /* הפוטר עצמו flex בשורה — בתוך המכל הקישור מקבל שורה מלאה */
  }

  window.MH_CONSENT = { version: stats.version, stats: function () { return stats; }, open: show, clean: clean, ev: ev };
  try {
    var st = document.createElement('style');
    st.textContent =
      'html body #mh-consent{position:fixed!important;z-index:1600!important;left:12px!important;right:12px!important;max-width:560px;margin:0 auto!important;' +
      'bottom:max(calc(var(--mhc-lift,0px) + 10px),calc(12px + env(safe-area-inset-bottom)))!important;box-sizing:border-box!important;padding:12px 14px!important;' +
      'background:rgba(255,255,255,.94)!important;-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);border:1px solid rgba(0,0,0,.08)!important;' +
      'border-radius:18px!important;box-shadow:0 10px 30px rgba(0,0,0,.16)!important;font-family:Heebo,Inter,-apple-system,sans-serif!important;color:#1a1a1a!important;text-align:right!important}' +
      'html body #mh-consent[hidden]{display:none!important}html.mh-consent-open body #mh-wa{visibility:hidden!important}' +
      'html body #mh-consent p{margin:0 0 10px!important;font-size:13px!important;line-height:1.45!important;font-weight:500!important;color:#1a1a1a!important}' +
      'html body #mh-consent p a{color:inherit!important;text-decoration:underline!important;font-weight:700!important}' +
      'html body #mh-consent .mhc-b{display:flex!important;gap:8px!important}' +
      'html body #mh-consent .mhc-b button{flex:1 1 0!important;height:44px!important;margin:0!important;padding:0 12px!important;border-radius:999px!important;border:1.5px solid #1a1a1a!important;' +
      'background:#fff!important;color:#1a1a1a!important;font:800 14px/1 Heebo,Inter,-apple-system,sans-serif!important;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
      'html body #mh-consent .mhc-b button:focus-visible{outline:3px solid #c8151b!important;outline-offset:2px!important}' +
      '@media (min-width:900px){html body #mh-consent{left:auto!important;right:24px!important;width:400px!important;margin:0!important;bottom:calc(var(--mhc-lift,0px) + 24px)!important}}' +
      'html body #MainFooter .mhc-link{display:block!important;text-align:center!important;font-size:12px!important;color:#6b7280!important;text-decoration:underline!important;padding:8px 0 14px!important}';
    document.head.appendChild(st);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href$="' + LINK + '"]');
      if (a) { e.preventDefault(); e.stopPropagation(); if (stats.text === 'page') { show(); } else { withText(show); } }
    }, true);
    stats.choice = get();
    if (stats.choice === 'granted') { load(); }
    if (stats.choice !== 'granted' && stats.choice !== 'denied' || location.hash === LINK) { withText(show); }
    /* אישר רק את Google (לפני Meta) — באתר שואלים שוב, ורק כשהנוסח באדמין כבר מזכיר את Meta (לא נדנוד על אותו נוסח) */
    else if (stats.choice === 'granted' && shell() !== 'ios' && ls(MKEY) !== '1') { withText(function () { if (META.test(TXT.msg)) { show(); } }); }
    setInterval(function () { try { buy(); } catch (e) { stats.errors++; } }, 1000);
    footerLink();
    new MutationObserver(function () { try { footerLink(); } catch (e) { stats.errors++; } }).observe(document.body, { childList: true, subtree: true });
  } catch (e) { stats.errors++; }
  /* mh-consent-v1 */
})();
/* =========================================================
   Welcome Page - Terms acceptance sentence + Terms popup
   Date: 2026-06-27 (14.11: + מדיניות הפרטיות באותו פופאפ, בלי "שקראת"; 6.12: מעל הודעת reCAPTCHA)
   מזריק משפט אישור תקנון מתחת לכפתורים בדף ההתחברות,
   ופותח את דף התקנון החי כפופאפ (iframe).
   מסתיר את .back-btn רק בתוך ה-iframe הזה (לא דולף החוצה).
   MutationObserver לתמיכת SPA. ה-CSS מוגדר ב-global-cdn.css.
   ========================================================= */
(function(){
  function injectTerms(){
    const form = document.getElementById('Phone');
    if(!form) return;
    let row = document.getElementById('mh-terms-row');
    if(!row){
      const buttons = [...form.querySelectorAll('button')];
      const skipBtn = buttons.find(b=>b.textContent.trim()==='דלג');
      const anchor = skipBtn || buttons.find(b=>b.classList.contains('login-btn'));
      if(!anchor) return;

      row = document.createElement('div');
      row.id = 'mh-terms-row';
      /* 14.11 (דוד, דרך היועץ העסקי): בלי "שקראת" (חוק החוזים האחידים 4(12)) + קישור למדיניות הפרטיות */
      row.innerHTML = 'בלחיצה על "המשך" את/ה מסכים/ה ל<span id="mh-terms-link">תקנון האתר</span> ול<span id="mh-privacy-link">מדיניות הפרטיות</span>';
      anchor.parentElement.appendChild(row);

      row.querySelector('#mh-terms-link').addEventListener('click', function(){ openDoc('תקנון השימוש', 'takanon'); });
      row.querySelector('#mh-privacy-link').addEventListener('click', function(){ openDoc('מדיניות הפרטיות', 'privacy-policy'); });
    }
    /* 6.12 (דוד: "שהרקפצ'ה יהיה הכי למטה ובלחיצה על המשך יהיה מעליו"): הודעת reCAPTCHA של Hyperzod מופיעה אחרי "המשך"
       הראשון, ו-Vue מכניס אותה במקום שלה — מעל המשפט שלנו. המשפט שלנו (רק הוא — לא צמתים של Vue) עובר מעליה. */
    const rc = form.querySelector('.recaptcha-branding');
    if(rc && form.contains(row) && row.nextElementSibling !== rc) rc.before(row);
  }

  function openDoc(title, slug){
    document.getElementById('mh-terms-modal')?.remove();
    const m = document.createElement('div');
    m.id = 'mh-terms-modal';
    m.innerHTML =
      '<div id="mh-terms-box">'+
        '<div id="mh-terms-head"><h3>'+title+'</h3><button id="mh-terms-x" aria-label="close">&times;</button></div>'+
        '<div id="mh-terms-frame-wrap">'+
          '<iframe id="mh-terms-frame" src="https://www.maalehamishlohim.co.il/he/page/'+slug+'"></iframe>'+
          '<div id="mh-terms-cover" aria-hidden="true"></div>'+
        '</div>'+
        '<button id="mh-terms-accept">סגור</button>'+
      '</div>';
    document.body.appendChild(m);
    requestAnimationFrame(()=>m.classList.add('show'));

    const close = ()=>{ m.classList.remove('show'); setTimeout(()=>m.remove(),300); };
    m.querySelector('#mh-terms-x').onclick = close;
    m.querySelector('#mh-terms-accept').onclick = close;
    m.onclick = e=>{ if(e.target===m) close(); };
  }

  const mo = new MutationObserver(function(){
    requestAnimationFrame(injectTerms);
  });
  mo.observe(document.body, {childList:true, subtree:true});
  injectTerms();
})();


/* =========================================================
   Login OTP - Numeric keyboard + iOS autofill attributes
   Date: 2026-06-27
   מוסיף לשדה #loginOTP את התכונות:
   - inputmode="numeric"  -> מקלדת ספרות בלבד (iOS + Android)
   - autocomplete="one-time-code" -> הצעת מילוי אוטומטי באייפון
   - pattern="[0-9]*" -> חיזוק ל-iOS ישנים (הטופס novalidate, בטוח)
   MutationObserver כי שדה ה-OTP נוצר דינמית אחרי "המשך".
   ========================================================= */
(function(){
  function enhanceOTP(){
    const otp = document.getElementById('loginOTP');
    if(!otp) return;
    if(otp.getAttribute('inputmode') === 'numeric') return;
    otp.setAttribute('type','tel');
    otp.setAttribute('inputmode','numeric');
    otp.setAttribute('autocomplete','one-time-code');
    otp.setAttribute('pattern','[0-9]*');
  }
  const mo = new MutationObserver(function(){ requestAnimationFrame(enhanceOTP); });
  mo.observe(document.body, {childList:true, subtree:true});
  enhanceOTP();
})();

/* =========================================================
   Login OTP - Smart auto-fill detector + auto-submit
   Date: 2026-06-27  (מחליף את גרסת Web OTP הקודמת)
   מזהה מילוי אוטומטי של #loginOTP בכל סביבה:
   - iOS: נגיעה על ההצעה מעל המקלדת (QuickType)
   - Android-דפדפן: Web OTP API ממלא תכנותית
   - הדבקה / כל מילוי "בקפיצה"
   מבדיל ממילוי ידני (ספרה-ספרה) כדי לא לשלוח קוד חלקי.
   לוחץ "התחברות" אוטומטית אחרי 0.8 שנייה. בלי תנאי אורך.
   ========================================================= */
(function(){
  var prevLen = 0, attachedNode = null, submitScheduled = false, webOtpStarted = false;

  function autoSubmit(form){
    if(submitScheduled) return;
    submitScheduled = true;
    var btn = form ? Array.prototype.slice.call(form.querySelectorAll('button')).filter(function(b){ return b.classList.contains('login-btn'); })[0] : null;
    setTimeout(function(){
      if(btn && !btn.disabled && !btn.classList.contains('v-btn--disabled')){
        btn.classList.add('mh-auto-press');
        btn.click();
        setTimeout(function(){ btn.classList.remove('mh-auto-press'); }, 600);
      }
      setTimeout(function(){ submitScheduled = false; }, 2500);
    }, 800);
  }

  function onInput(e){
    var otp = e.target;
    var len = (otp.value || '').length, delta = len - prevLen;
    prevLen = len;
    if(delta >= 2){ autoSubmit(otp.closest('form')); }
  }

  function startWebOtp(otp){
    if(webOtpStarted || !('OTPCredential' in window)) return;
    webOtpStarted = true;
    var ac = new AbortController();
    var form = otp.closest('form');
    if(form){ form.addEventListener('submit', function(){ try{ ac.abort(); }catch(_){} }, { once:true }); }
    navigator.credentials.get({ otp:{ transport:['sms'] }, signal: ac.signal })
      .then(function(c){
        if(c && c.code){
          otp.value = c.code;
          otp.dispatchEvent(new Event('input', { bubbles:true }));
          otp.dispatchEvent(new Event('change', { bubbles:true }));
        }
        webOtpStarted = false;
      })
      .catch(function(){ webOtpStarted = false; });
  }

  function check(){
    var otp = document.getElementById('loginOTP');
    if(otp){
      if(attachedNode !== otp){
        attachedNode = otp;
        prevLen = (otp.value || '').length;
        otp.addEventListener('input', onInput);
      }
      startWebOtp(otp);
    } else {
      attachedNode = null; prevLen = 0; webOtpStarted = false; submitScheduled = false;
    }
  }

  var mo = new MutationObserver(function(){ requestAnimationFrame(check); });
  mo.observe(document.body, { childList:true, subtree:true });
  check();
})();

/* =========================================================
   ✅ סקריפט #3: קישורי עמודים משפטיים בתפריט החשבון
   תאריך: 2026-06-27 | Scope: #ProfileSideBar .navigation-list
   מטרה: הוספת תקנון / מדיניות פרטיות / הצהרת נגישות
          מעל "יציאה מהמערכת". מזוהה לפי טקסט (יציב),
          לא לפי קלאס-האש של Vue. כולל MutationObserver
          להזרקה מחדש אחרי ניווט SPA של Vue.
   ========================================================= */
(function() {
    var PAGES = [
        { id:'mh-link-takanon',  icon:'📜', text:'תקנון האתר',      href:'/he/page/takanon' },
        { id:'mh-link-privacy',  icon:'🔒', text:'מדיניות הפרטיות', href:'/he/page/privacy-policy' },
        { id:'mh-link-negishut', icon:'♿', text:'הצהרת נגישות',     href:'/he/page/negishut' },
        { id:'mh-link-cancel',   icon:'↩️', text:'ביטול עסקה',       href:'/he/page/cancel-order' },   // 26.12 (דוד): סעיף 14ט לחוק הגנת הצרכן; הדף באדמין (maale-ops)
        { id:'mh-link-cookies',  icon:'🍪', text:'הגדרות עוגיות',   href:'#cookie-settings' }   // 3.12: פותח את פס העוגיות (MH Consent)
    ];

    function buildLink(p) {
        var link = document.createElement('a');
        link.id = p.id;
        link.href = p.href;
        link.className = 'v-list-item v-list-item--link rounded-lg navigation-item tw-my-4';
        link.setAttribute('role', 'link');
        link.style.cssText = 'display:flex;align-items:center;padding:14px 16px;text-decoration:none;color:inherit;border:1px solid rgba(227,30,36,0.2);border-radius:16px;background:rgba(255,255,255,0.5);backdrop-filter:blur(15px);-webkit-backdrop-filter:blur(15px);box-shadow:0 4px 15px rgba(227,30,36,0.08);margin-top:16px;margin-bottom:16px;transition:all 0.3s ease;position:relative;overflow:hidden;cursor:pointer;';
        link.innerHTML =
            '<div class="v-list-item__prepend">' +
                '<div class="tw-me-3" style="display:flex;align-items:center;justify-content:center;font-size:22px;width:24px;height:24px;">' + p.icon + '</div>' +
            '</div>' +
            '<div class="v-list-item__content">' +
                '<div class="v-list-item-title nav-text" style="font-weight:800;font-size:14px;color:#1a1a1a;">' + p.text + '</div>' +
            '</div>' +
            '<div style="margin-right:auto;font-size:22px;color:#c4c4c4;font-weight:400;">‹</div>';
        return link;
    }

    function injectLegalLinks() {
        var navList = document.querySelector('#ProfileSideBar .navigation-list');
        if (!navList) return false;
        if (document.getElementById('mh-link-takanon')) return true;

        // מציאת "יציאה מהמערכת" לפי טקסט (לא לפי קלאס-האש שמשתנה)
        var logoutItem = null;
        var items = navList.children;
        for (var i = 0; i < items.length; i++) {
            if ((items[i].textContent || '').indexOf('יציאה מהמערכת') !== -1) {
                logoutItem = items[i];
                break;
            }
        }

        PAGES.forEach(function(p) {
            if (document.getElementById(p.id)) return;
            var link = buildLink(p);
            if (logoutItem) {
                navList.insertBefore(link, logoutItem);
            } else {
                navList.appendChild(link);
            }
        });
        return true;
    }

    function tryInject() {
        if (injectLegalLinks()) return;
        var attempts = 0;
        var iv = setInterval(function() {
            attempts++;
            if (injectLegalLinks() || attempts > 60) clearInterval(iv);
        }, 250);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tryInject);
    } else {
        tryInject();
    }

    new MutationObserver(function() {
        if (document.querySelector('#ProfileSideBar .navigation-list') &&
            !document.getElementById('mh-link-takanon')) {
            injectLegalLinks();
        }
    }).observe(document.body, { childList: true, subtree: true });
})();

/* =========================================================
   עברות ותיקוני טקסט לדף "ההזמנות שלי" | 2026-07-01
   - המרת שעה מפורמט 12ש עברי ל-24 שעות (order-status)
   - תרגום "Delivery" ל-"משלוח לבית" (order-type)
   - תרגום "Rating:" ל-"הדירוג שלי:" (span.review)
   - "להזמין מחדש" מלא (Hyperzod קוצצת ל-10 תווים: "להזמין מחד..."). 23.10: היה לפי button.track-btn.tw-bg-black —
     מת מאז שהבילד השתנה (היום bg-button_normal); עכשיו לפי הטקסט המקוצר עצמו. העיצוב שתלוי בו — חלק 37.
   - 26.11 (דוד: "תתרגם יותר הגיוני"): דירוג ההזמנה. מה שבחבילת השפה (review.title / input.feedback / button.submit) — עודכן באדמין
     (שיחת maale-ops, 26.11 16:45). כאן רק מה שקשיח באנגלית בקוד של Hyperzod (דירוג השליח, רק במשלוח AutoZod) — החלפה מדויקת:
     הכותרת "Rate your delivery" (#RateOrder [data-rate-section] > label), "Delivery:" (span.review), הטוסט "Review submitted".
   ========================================================= */
(function () {
    'use strict';

    var REORDER_FULL = 'להזמין מחדש';
    var RATE = { 'Rate your delivery': 'איך היה השליח?' };   // דוד 26.11: על השליח עצמו, לא "המשלוח"
    var TOAST = { 'Review submitted': 'תודה! הדירוג נשלח' };

    /* nodeValue של צומת הטקסט הקיים (לא textContent) — Vue ממשיך להחזיק את אותו צומת */
    function swapText(el, map) {
        for (var c = el.firstChild; c; c = c.nextSibling) {
            if (c.nodeType === 3) {
                var k = c.nodeValue.trim();
                if (Object.prototype.hasOwnProperty.call(map, k)) { c.nodeValue = map[k]; }
            }
        }
    }

    function to24(text) {
        return text.replace(
            /(\d{1,2}):(\d{2})[\s‎‏⁦-⁩]*(אחר הצהריים|אחה["״']?צ|צהריים|בוקר|ערב|לילה)/g,
            function (m, h, mm, p) {
                h = parseInt(h, 10);
                var isPM = /ערב|צהריים|אחה|אחר/.test(p);
                if (isPM) { if (h < 12) { h += 12; } }
                else { if (h === 12) { h = 0; } }
                return (h < 10 ? '0' : '') + h + ':' + mm;
            }
        );
    }

    function applyFixes() {
        // 23.10: היה 'button.track-btn.tw-bg-black' — המחלקה נעלמה מהבילד (היום bg-button_normal), והטקסט נשאר "להזמין מחד...".
        // מזהים לפי הטקסט המקוצר עצמו, לא לפי מחלקת צבע.
        document.querySelectorAll('button.track-btn .tw-truncate').forEach(function (label) {
            var t = label.textContent.trim();
            if (t !== REORDER_FULL && t.indexOf('להזמין מח') === 0) {
                label.textContent = REORDER_FULL;
            }
        });
        document.querySelectorAll('.order-status').forEach(function (el) {
            var t = el.textContent, n = to24(t);
            if (n !== t) { el.textContent = n; }
        });
        document.querySelectorAll('.order-type').forEach(function (el) {
            if (/Delivery/i.test(el.textContent)) {
                el.textContent = el.textContent.replace(/Delivery/gi, 'משלוח לבית');
            }
        });
        document.querySelectorAll('span.review').forEach(function (el) {
            el.childNodes.forEach(function (node) {
                if (node.nodeType === 3 && /Rating\s*:/i.test(node.textContent)) {
                    node.textContent = node.textContent.replace(/Rating\s*:/i, 'הדירוג שלי:');
                }
                if (node.nodeType === 3 && /Delivery\s*:/i.test(node.textContent)) {
                    node.textContent = node.textContent.replace(/Delivery\s*:/i, 'השליח:');
                }
            });
        });
        document.querySelectorAll('#RateOrder [data-rate-section] > label').forEach(function (el) {
            swapText(el, RATE);
        });
        document.querySelectorAll('.v-snackbar').forEach(function (bar) {
            var w = document.createTreeWalker(bar, NodeFilter.SHOW_TEXT, null), n;
            while ((n = w.nextNode())) {
                var k = n.nodeValue.trim();
                if (Object.prototype.hasOwnProperty.call(TOAST, k)) { n.nodeValue = TOAST[k]; }
            }
        });
    }

    function init() {
        applyFixes();
        var raf;
        var obs = new MutationObserver(function () {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(applyFixes);
        });
        obs.observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

/* =========================================================
   אישור גיל 18+ בהוספה לעגלה — MH AgeGate v1.3.3 | 2026-07-25, עדכון 2026-09-09, 2026-10-07 (v1.2.1: "מארזים עם אלכוהול" של פרחי דליה), 2026-11-28 (v1.3.0: לפי כל הקטגוריות של המוצר), 2026-12-31 (v1.3.1: גם בהמלצות; v1.3.2: גם בחיפוש הכללי ובדף המלא של מוצר; v1.3.3: גם ב"להזמין מחדש")
   - תופס לחיצה על button.add-btn בשלב ה-capture (לפני Vue)
   - מזהה קטגוריה: .product-category-name בפופאפ מוצר; ברשימה — כותרת הסקשן
     (.special-listing-inner / .cat-item): ה-h3 הראשון שאינו בתוך כרטיס מוצר.
     (v1.1.0, דוד 9.9: Hyperzod הסירה את h3.category-name מכותרת הסקשן — נשאר רק בסרגל
     הקטגוריות — ולכן "הוספה" מהכרטיס ברשת/בקרוסלה עקפה את השער. אומת חי במחניודה.)
   - שתי דרכים לחסום, שתיהן מצומצמות בכוונה:
     (א) שם קטגוריה מדויק מתוך RESTRICTED (התאמה מלאה, לא הכלה) — עובד בכל דף,
         כולל דף החיפוש שבו אין מזהה חנות ב-URL.
     (ב) חנות שכל המלאי בה 18+ — לפי מזהה החנות ב-URL בלבד (AGE_MERCHANTS).
         זה שורד שינוי שמות קטגוריות אצל המסעדן, ואינו יכול לדלוף לחנות אחרת
         כי הוא נעול על מזהה מפורש.
   - v1.2.0 (9.9, אישור דוד): גואה נפתחה עם 15 קטגוריות עישון/אידוי ורק "סיגריות"
     נחסמה — 14 עקפו את השער. נוספו שמות הקטגוריות של גואה, ובנוסף גואה סומנה
     כחנות 18+ שלמה. נבדק שאף שם חדש אינו קיים באף אחת מ-11 החנויות האחרות.
   - v1.3.0 (דוד 28.11 דרך maale-ops, מילק): מבצעי אלכוהול/סיגריות מוצגים גם בקטגוריה "מבצעים" — הכותרת
     שעל המסך ("מבצעים", וגם .product-category-name בפופאפ = הקטגוריה שממנה נפתח) לא ברשימה, והשער דולג.
     (ג) כל הקטגוריות של המוצר בנתונים: product_category (מזהים) — בפופאפ/בדף מוצר state.Product.addItem,
         בכרטיס לפי ה-id של .v-card (= מזהה המוצר) ב-state.Merchant.categoryProducts; השמות מאותה רשימה
         (name + התרגומים). נמדד 28.11 במילק: "מבצע זוג חלב" = [מבצעים, מוצרי חלב וביצים].
         בדף החיפוש (אין קטגוריות בזיכרון, ובפופאפ אין שם קטגוריה — חור גם לפני 28.11): שמות הסקשנים מהאינדקס של MH Search.
   - v1.3.1 (31.12): מוצר שלא נמצא בזיכרון מזוהה באינדקס לפי ה-id של הכרטיס. דף העסק טוען 20 ראשונים בכל קטגוריה,
     ו"ייתכן שתאהבו גם" (לפני התשלום, ובקופה) והחיפוש בחנות מביאים מוצרים בקריאה נפרדת.
   - v1.3.2 (31.12): אין id ואין addItem (אריח בחיפוש הכללי, הדף המלא של מוצר) — המוצר נלקח מהרכיב שמצייר את הכפתור (itemOf).
   - v1.3.3 (31.12): "להזמין מחדש" (דף ההזמנות ודף של הזמנה) ממלאת עגלה שלמה בלי button.add-btn — אותה שאלה, לפי כל מוצרי ההזמנה.
     MH AgeDoor / MH OrderTrack בודקים את כל product_categories של מוצרי העגלה (עם שמות, מהשרת) — לא צריכים שינוי.
   - אחרי אישור: נשמר ב-sessionStorage ומופעל click חוזר על הכפתור
   - בדיקה: window.MH_AGEGATE.categoryOf(button) / .dataCategories(button) / .stats()
   ========================================================= */
(function () {
    'use strict';

    if (window.__mhAgeGateInit) { return; }
    window.__mhAgeGateInit = true;

    /* שמות קטגוריה מדויקים (===, לא indexOf על הטקסט). נבדק 9.9.2026 מול כל 11 החנויות
       בפלטפורמה: אף אחד מהשמות האלה לא קיים בחנות אחרת, ולכן אין סיכון לחסימה מיותרת. */
    var RESTRICTED = [
        'אלכוהול', 'סיגריות',
        /* גואה (כיכר יהלום 5) — נוספו 9.9.2026 */
        'סיגריות חד פעמיות', 'מכשירי אידוי', 'נוזלים לאידוי', 'פודים וסלילים',
        'טבק לגלגול', 'נלווים לעישון', 'ניירות גלגול ופילטרים',
        'פאקטים - סיגריות', 'פאקטים - טבק',
        'תערובות לנרגילה', 'נרגילות', 'גחלים לנרגילה', 'אביזרים לנרגילה',
        'הפינה הירוקה',
        /* פרחי דליה — 7.10.2026 (ה"אלכוהול" שלהם כבר למעלה). נבדק מול 21 החנויות: קיים רק אצלם */
        'מארזים עם אלכוהול'
    ];
    /* חנויות שכל המלאי בהן 18+. חסימה לפי מזהה החנות ב-URL בלבד — סקופ נעול,
       לא נוגע בשום חנות אחרת גם אם שמות הקטגוריות ישתנו. */
    var AGE_MERCHANTS = ['6aa076d67a4248e3ff053582']; /* גואה */
    var REORDER = '[data-test-id="test-abA450cxXh30"]';   /* כפתור "להזמין מחדש" של Hyperzod (repeat-order) */
    var KEY = 'mhAgeOK';
    var STYLE_ID = 'mh-age-style';
    var GATE_ID = 'mh-age-gate';

    function injectStyle() {
        if (document.getElementById(STYLE_ID)) { return; }
        var st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = '#mh-age-gate{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(0,0,0,.5);direction:rtl;opacity:0;transition:opacity .28s ease}#mh-age-gate.on{opacity:1}#mh-age-gate .card{width:100%;max-width:390px;background:#fff;border-radius:28px;box-shadow:0 25px 60px rgba(0,0,0,.3);padding:30px 22px 22px;text-align:center;font-family:"Heebo","Inter",-apple-system,sans-serif;transform:scale(.9);transition:transform .32s cubic-bezier(.34,1.56,.64,1)}#mh-age-gate.on .card{transform:scale(1)}#mh-age-gate .badge{width:62px;height:62px;margin:0 auto 16px;border-radius:50%;background:linear-gradient(135deg,#e31e24,#b3161b);color:#fff;font-weight:900;font-size:19px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(227,30,36,.35)}#mh-age-gate h2{font-size:20px;font-weight:900;color:#1a1a1a;margin:0 0 10px;line-height:1.4}#mh-age-gate p{font-size:14.5px;font-weight:500;color:#4a5568;line-height:1.6;margin:0 0 22px}#mh-age-gate .ok{display:block;width:100%;height:52px;border:none;border-radius:16px;background:linear-gradient(135deg,#e31e24,#b3161b);color:#fff;font-family:inherit;font-size:16px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(227,30,36,.3);transition:transform .2s ease}#mh-age-gate .ok:active{transform:scale(.97)}#mh-age-gate .no{display:block;margin:14px auto 0;background:none;border:none;font-family:inherit;font-size:14px;font-weight:700;color:#4a5568;cursor:pointer;text-decoration:underline}';
        document.head.appendChild(st);
    }

    var stats = { version: '1.3.3', checked: 0, gated: 0, byMerchant: 0, byCategory: 0, byData: 0 };
    /* /he/m/<slug>/<merchantId> — מחזיר true רק אם המזהה נמצא ברשימה המפורשת */
    function onAgeMerchant() {
        var m = String(location.pathname).match(/\/m\/[^/]+\/([0-9a-fA-F]{16,})/);
        return !!(m && AGE_MERCHANTS.indexOf(m[1]) !== -1);
    }
    // עמוד מוצר עצמאי (/product/ ב-URL, בלי .product-popup): השורש הוא #app — אותה לוגיקה כמו
    // pizzaRoot בבלוק רבעי הפיצה. v1.1.1 (9.9): הבלוק קרא ל-pizzaRoot שמוגדרת בסגור אחר → ReferenceError
    // בכל לחיצה מהכרטיס מאז 1.9 — זה מה ששבר את השער ברשימה (הפופאפ עבד כי ה-|| לא הגיע לקריאה).
    function productPageRoot() {
        if (!/\/product\//.test(location.pathname)) { return null; }
        return document.querySelector('#app') || document.querySelector('.v-application');
    }
    function categoryOf(target) {
        var popup = target.closest('.product-popup') || productPageRoot();
        if (popup) {
            var c = popup.querySelector('.product-category-name');
            return c ? c.textContent.trim() : null;
        }
        var section = target.closest('.special-listing-inner, .cat-item, [id^="cat_"]');
        if (!section) { return null; }
        var legacy = section.querySelector('h3.category-name');
        if (legacy) { return legacy.textContent.trim(); }
        // כותרת הסקשן = ה-h3/h2 הראשון שאינו שם מוצר בתוך כרטיס
        var hs = section.querySelectorAll('h3, h2');
        for (var i = 0; i < hs.length; i++) {
            var h = hs[i];
            if (h.closest('.v-card') || h.classList.contains('product-name')) { continue; }
            var t = h.textContent.trim();
            if (t) { return t; }
        }
        return null;
    }
    /* בדף החיפוש אין קטגוריות של העסק בזיכרון (והפופאפ בלי שם קטגוריה) — שם: האינדקס של MH Search (כל התפריטים,
       נבנה ב-GitHub Actions; מוצר חדש נכנס בבנייה הבאה). נטען ממילא 2.5 ש' אחרי הטעינה; כאן רק שומרים הפניה */
    var IDX = null;
    function idx() {
        if (!IDX && window.MH_SEARCH && typeof window.MH_SEARCH.index === 'function') {
            try { window.MH_SEARCH.index().then(function (j) { IDX = j || null; }, function () {}); } catch (err) {}
        }
        return IDX;
    }
    /* המוצר של הרכיב שמצייר את הכפתור: item באריח (add-product), product בדף המלא (ProductDetailCore), data = ההזמנה ב"להזמין מחדש".
       ב-production מגיעים לרכיב רק מ-#app._vnode; יורדים רק בענף שמכיל את הכפתור */
    function itemOf(target) {
        var hit = null;
        (function node(v, d) {
            var el = v && v.el && v.el.nodeType === 1 ? v.el : null, c = v && v.component, q;
            if (!v || d > 300 || (el && !el.contains(target))) { return; }
            if (c) {
                q = el && (c.props.item || c.props.product || c.props.data);
                if (q && q._id) { hit = q; }
                node(c.subTree, d + 1);
            }
            if (v.suspense) { node(v.suspense.activeBranch, d + 1); }
            if (Array.isArray(v.children)) { v.children.forEach(function (x) { node(x, d + 1); }); }
        })(document.getElementById('app')._vnode, 0);
        return hit;
    }
    /* (ג) שמות כל הקטגוריות של המוצר שעליו לחצו, מהנתונים. לא נמצא → [] (נשארות א/ב) */
    function dataCategories(target) {
        var st, names = [];
        try { st = document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (err) { return names; }
        var cats = (st && st.state.Merchant && st.state.Merchant.categoryProducts) || [], p = null, pid;
        if (target.closest('.product-popup') || productPageRoot()) {
            p = st.state.Product && st.state.Product.addItem;
        } else {
            var card = target.closest('.v-card[id]'), id = pid = card && card.id;
            for (var i = 0; id && !p && i < cats.length; i++) {
                var list = (cats[i] && cats[i].category_products) || [];
                for (var j = 0; j < list.length; j++) { if (list[j] && list[j]._id === id) { p = list[j]; break; } }
            }
        }
        if (!p || !p._id) { p = itemOf(target); }
        var ids = (p && p.product_category) || [];
        cats.forEach(function (c) {
            if (!c || ids.indexOf(c._id) === -1) { return; }
            names.push(String(c.name || '').trim());
            (c.language_translation || []).forEach(function (l) { if (l && l.key === 'name' && l.value) { names.push(String(l.value).trim()); } });
        });
        pid = (p && p._id) || pid;   /* v1.3.1: גם בלי p. כרטיס בחלונית (המלצות) מזוהה לפי ה-id שלו */
        var I = pid && idx(), all = p && p.cart ? (p.cart.cart_items || []).map(function (x) { return x.product_id; }) : [pid];
        ((I && I.stores) || []).forEach(function (s) {
            if (p && p.merchant_id && s.id !== p.merchant_id) { return; }
            (s.secs || []).forEach(function (x) {
                if ((x[1] || []).some(function (q) { return all.indexOf(q[0]) !== -1; })) { names.push(String(x[0] || '').trim()); }
            });
        });
        return names;
    }
    /* MH Search מוגדר בהמשך הקובץ ומוריד את האינדקס בעצמו אחרי 2.5 ש' — כאן רק לוקחים את אותה הבטחה.
       בכניסה ישירה למוצר, לחיפוש או להזמנות אין מקור אחר לקטגוריות, לכן מיד */
    setTimeout(idx, /\/(product|search|profile)(\/|$)/.test(location.pathname) ? 0 : 3000);

    function showGate(btn) {
        if (document.getElementById(GATE_ID)) { return; }
        injectStyle();
        var ov = document.createElement('div');
        ov.id = GATE_ID;
        ov.innerHTML = '<div class="card"><div class="badge">18+</div>' +
            '<h2>מוצר לגילאי 18 ומעלה</h2>' +
            '<p>בלחיצה על ״אני מאשר/ת״ הנך מצהיר/ה כי מלאו לך 18 שנים, וכי ברשותך תעודה מזהה להציג לשליח בעת מסירת ההזמנה.</p>' +
            '<button type="button" class="ok">אני מאשר/ת שאני מעל גיל 18</button>' +
            '<button type="button" class="no">ביטול</button></div>';
        document.body.appendChild(ov);
        requestAnimationFrame(function () { ov.classList.add('on'); });

        ov.querySelector('.ok').addEventListener('click', function () {
            try { sessionStorage.setItem(KEY, '1'); } catch (err) {}
            ov.classList.remove('on');
            setTimeout(function () {
                ov.remove();
                if (document.contains(btn)) { btn.click(); }
            }, 260);
        });

        ov.querySelector('.no').addEventListener('click', function () {
            ov.classList.remove('on');
            setTimeout(function () { ov.remove(); }, 260);
        });
    }

    document.addEventListener('click', function (e) {
        var approved = false;
        try { approved = sessionStorage.getItem(KEY) === '1'; } catch (err) {}
        if (approved) { return; }
        if (!e.target || !e.target.closest) { return; }
        var btn = e.target.closest('button.add-btn, ' + REORDER);
        if (!btn) { return; }
        var cat = categoryOf(e.target);
        stats.checked++;
        var byMerchant = onAgeMerchant();
        var byCategory = !!cat && RESTRICTED.indexOf(cat) !== -1;
        var byData = false;
        if (!byMerchant && !byCategory) {
            try { byData = dataCategories(e.target).some(function (n) { return RESTRICTED.indexOf(n) !== -1; }); } catch (err) {}
        }
        if (!byMerchant && !byCategory && !byData) { return; }
        stats.gated++;
        if (byMerchant) { stats.byMerchant++; }
        if (byCategory) { stats.byCategory++; }
        if (byData) { stats.byData++; }
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        showGate(btn);
    }, true);
    window.MH_AGEGATE = {
        version: stats.version,
        categoryOf: categoryOf,
        dataCategories: dataCategories,
        onAgeMerchant: onAgeMerchant,
        restricted: RESTRICTED.slice(),
        ageMerchants: AGE_MERCHANTS.slice(),
        stats: function () { return { version: stats.version, checked: stats.checked, gated: stats.gated, byMerchant: stats.byMerchant, byCategory: stats.byCategory, byData: stats.byData }; }
    };
    /* mh-agegate-v1.3.3 */
})();

/* ============================================================================
   MH Pizza Quarters — Production v1.5.1
   ----------------------------------------------------------------------------
   v1.5.1 (18.10.2026): תוספת שכל האפשרויות שלה ₪0 (מגש "ללא הגבלה" בבנ'ס — דוד) → "כלול" בכרטיס.
   ----------------------------------------------------------------------------
   שינויים מ-v1.4 (17.10.2026, דוד: "למה ה-JS של הפיצה נפל? כל פעם זה קורה"):
     [FIX] הגלגל נעלם לסירוגין באייפון (באפליקציה). סיבת שורש: שער הכניסה בדק פעם
           אחת, בטעינה, אם global-cdn.css כבר נטען (cssLoaded) — ואם לא, הבלוק יצא
           לתמיד. ב-WebKit הקוד רץ לפעמים לפני שקובץ העיצוב (395KB, דרך @import) סיים
           לרדת → אין גלגל עד סגירת האפליקציה. בכרום זה לא קורה (מחכה לעיצוב) — לכן
           הבדיקות בכרום לא תפסו. עכשיו הבדיקה בכל סריקה, עד שהעיצוב נטען; עד אז
           הרשימה המקורית (כמו קודם). + טעינה כפולה של הקובץ — שומר בראש הקובץ.
   ----------------------------------------------------------------------------
   שינויים מ-v1.3 (22.9.2026, mhq-halves-v1):
     [NEW] מסעדה שמוכרת חצאים בלבד (שיבולת השרון: "(הכל)/(חצי ימין)/(חצי שמאל)",
           בלי רבע בודד בתפריט) — הגלגל מצייר שני חצאים ימין/שמאל במקום
           ארבעה רבעים שאי אפשר לקנות. התווית "₪4 לחצי" במקום "₪2 לרבע"
           המומצא, הכותרת "איזה חצי?", וצ'יפ אחד לחצי בתצוגת הפיצה.
           ההחלטה לכל תוספת בנפרד: יש אפשרות של רבע בודד -> ארבעה רבעים,
           בדיוק כמו קודם (בנ'ס לא זז — נבדק במוק מול הגרסה הקודמת).
           הנתיבים של החצאים קיימים תמיד ב-SVG אך מוסתרים ב-CSS, ונחשפים
           רק תחת .mhq-halves.
   ----------------------------------------------------------------------------
   שינויים מ-v1.1:
     [NEW] בורר הצירוף הקצר ביותר. הבון אצל המסעדן היה ארוך ומבלבל — שורה
           נפרדת לכל רבע. עכשיו הסקריפט בוחר את קבוצת האפשרויות שמכסה
           בדיוק את בחירת הלקוח עם הכי מעט שורות. 7 שורות -> 5 בהזמנה
           אמיתית שנמדדה.
     [NEW] שמות מיקום מילוליים: (חצי ימין) (חצי שמאל) (רבע שמאל עליון)...
           מודל מחשבה אחד לאורך כל הבון, בלי מפת רבעים שהטבח צריך לזכור.
     [CHG] מודל נתונים אחיד: כל אפשרות = קבוצת רבעים. במקום whole/half/
           quarter נפרדים. זה מה שמאפשר את הבורר.
     [OK]  תאימות לאחור מלאה — "רבע 1", "על הכל", "על חצי" ממשיכים לעבוד,
           כך שאפשר לעדכן שמות בתפריט בהדרגה בלי לשבור כלום באמצע.

   שינויים מ-v1.0:
     [FIX] ה-MutationObserver חובר רק בתוך scanInner(), אחרי הבדיקה "יש
           פופאפ?". בטעינת דף רגילה אין פופאפ, ולכן החיישן מעולם לא חובר.
           בקונסולה זה תמיד עבד כי הפופאפ היה פתוח בזמן ההדבקה.
   ----------------------------------------------------------------------------
   שינויים מ-v0.5:
     [FIX] הפתיחה האוטומטית לא עבדה. סיבת שורש: השוויתי לטקסט "הראה עוד",
           אבל הכפתור בפלטפורמה כתוב "להראות יותר". ההנחה הגיעה מקריאת
           צילום מסך ולא ממדידה. עכשיו ההתאמה מבוססת ביטוי רגולרי גמיש,
           מנקה תווי כיווניות נסתרים, ומוצאת גם כשהטקסט יושב ב-span פנימי.
     [CHG] תנאי העצירה מבוסס חתימת מצב (תיבות + כפתורים) במקום ספירת
           תיבות בלבד — כך קבוצה שנפתחת בלי להוסיף תיבות לא עוצרת אותנו
           לפני שהגענו לקבוצות הבאות.

   שינויים מ-v0.4:
     [FIX] רשימות מקופלות. HyperZod מכניס ל-DOM רק חלק מהאופציות ומסתיר את
           השאר מאחורי "הראה עוד" (נמדד: 16 תיבות לפני, 26 אחרי). הכרטיס
           הציג רבעים חסרים. פתרון: פתיחה אוטומטית לפני הרינדור, עם תקרה
           של 10 לחיצות ועצירה מיידית כשהמספר מפסיק לעלות.
     [FIX] מגן קבוצת החובה האזין לכל הוספה לעגלה בפלטפורמה כולה. עכשיו
           פעיל אך ורק בפופאפ שבו קיימים הכרטיסים שלנו — כלומר רק אצל
           מסעדן שהגדיר את קונבנציית הרבעים.

   שינויים מ-v0.3:
     [FIX] תמונות תוספות לא הופיעו בכרטיסים.
           סיבה: MutationObserver אינו צובר אירועים בזמן שהוא מנותק, וב-v0.2
           ניתקנו אותו בזמן הסריקה כדי למנוע לולאה. Vuetify מכניס את תגיות
           <img> בדיוק בחלון הזה, וההודעה אבדה — אז שום דבר לא העיר את
           הסקריפט לצייר אותן.
           פתרון: סריקות מעקב מתוזמנות (settle) ב-0.35/0.9/2/3.5 שניות אחרי
           כל סריקה ואחרי כל שינוי בחירה. מוגבל וצפוי בכוונה.
     [CHG] שיטת הסתרה בטוחה יותר לטעינה עצלה: השורה שומרת על מידותיה
           האמיתיות אבל יוצאת מהזרימה עם z-index שלילי.

   ארכיטקטורה (ללא שינוי):
     הכרטיס הוא בובה. לא זוכר ולא מחשב — קורא את מצב הצ'קבוקסים המקוריים
     ומצייר את עצמו. כל לחיצה מתורגמת ל-click() על ה-input המקורי,
     ו-HyperZod מחשב מחיר, עגלה ובון.

   קונבנציית שמות (החוזה עם המסעדן):
     "בצל ( על הכל )" / "בצל (רבע 1)".."בצל (רבע 4)" / "בצל ( על חצי )"
     4 רבעים נבחרים -> מסומנת "על הכל" בלבד, כדי שהבון יישאר שורה אחת.
     תמונה מספיק להעלות פעם אחת, על וריאנט כלשהו של התוספת.

   מפת הרבעים (כפי שהלקוח רואה, RTL):
     1 = ימין למעלה   2 = שמאל למעלה   3 = שמאל למטה   4 = ימין למטה

   Dependencies: אין. וניל JS.
   הפעלה מאפס: פתח פופאפ מוצר -> הדבק את כל הקובץ בקונסולה.
   בדיקה: __mhq.stats()   |   ביטול: __mhq.destroy()
   ============================================================================ */
(function () {
  'use strict';

  if (window.__mhq && window.__mhq.destroy) {
    try { window.__mhq.destroy(); } catch (e) { }
  }

  var BUSY = false, RAF = null, OBSERVER = null, LAST_LOG = '';
  var SETTLE = [];                       /* טיימרים של סריקות מעקב */
  var SETTLE_MS = [350, 900, 2000, 3500];
  var EXPAND_N = 0;                      /* [v0.5] כמה פעמים נלחץ "הראה עוד" */
  var MAX_EXPAND = 10;                   /* תקרה קשיחה נגד לולאה */
  var LAST_POPUP = null;                 /* לזיהוי מעבר בין מוצרים */
  var PENDING_EXPAND = false;

  /* סריקות מעקב — תופסות שינויים שקרו בזמן שה-Observer היה מנותק */
  function settle() {
    SETTLE.forEach(clearTimeout);
    SETTLE = SETTLE_MS.map(function (ms) { return setTimeout(scan, ms); });
  }

  /* ==========================================================================
     1. פענוח שמות
     ========================================================================== */
  function splitLabel(txt) {
    var m = String(txt).replace(/\s+/g, ' ').trim().match(/^(.+?)\s*[\(\[]\s*(.+?)\s*[\)\]]\s*$/);
    return m ? { name: m[1].trim(), inner: m[2].trim() } : null;
  }

  /* ------------------------------------------------------------------------
     כל אפשרות מתורגמת לקבוצת הרבעים שהיא מכסה.
     מפת הרבעים (RTL, כפי שהלקוח והטבח רואים את הקופסה פתוחה):
       1 = ימין עליון   2 = שמאל עליון   3 = שמאל תחתון   4 = ימין תחתון

     ההתאמה סלחנית בכוונה: אותה משמעות מזוהה בכמה ניסוחים, כדי שהמסעדן
     יוכל לקצר או להאריך שמות בלי שנצטרך לגעת בקוד. כל השמות הישנים
     ("רבע 1", "על הכל", "על חצי") ממשיכים לעבוד — אפס שבירה במעבר.
     ------------------------------------------------------------------------ */
  var VARIANTS = [
    /* פיצה שלמה */
    [/^(על\s*)?(כל\s*ה?(מגש|פיצה)|הכל|שלם|שלמה|מלא)$/, [1, 2, 3, 4]],
    /* חצאים */
    [/^(על\s*)?(חצי\s*)?ימין$|^(על\s*)?ימין\s*חצי$/, [1, 4]],
    [/^(על\s*)?(חצי\s*)?שמאל$|^(על\s*)?שמאל\s*חצי$/, [2, 3]],
    [/^(על\s*)?(חצי\s*)?עליון$/, [1, 2]],
    [/^(על\s*)?(חצי\s*)?תחתון$/, [3, 4]],
    /* רבעים מילוליים — שני סדרי מילים */
    [/^(רבע\s*)?ימין\s*עליון$|^(רבע\s*)?עליון\s*ימין$/, [1]],
    [/^(רבע\s*)?שמאל\s*עליון$|^(רבע\s*)?עליון\s*שמאל$/, [2]],
    [/^(רבע\s*)?שמאל\s*תחתון$|^(רבע\s*)?תחתון\s*שמאל$/, [3]],
    [/^(רבע\s*)?ימין\s*תחתון$|^(רבע\s*)?תחתון\s*ימין$/, [4]]
  ];

  /* "חצי" סתמי בלי כיוון — נשמר לתאימות לאחור בלבד. */
  var HALF_PLAIN = /^(על\s*)?חצי(\s*פיצה)?$/;

  function parseVariant(s) {
    var t = String(s)
      .replace(/["\'״׳]/g, '')
      .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
      .replace(/[-–—]/g, ' ')
      .replace(/\s+/g, ' ').trim();

    for (var i = 0; i < VARIANTS.length; i++) {
      if (VARIANTS[i][0].test(t)) return { quarters: VARIANTS[i][1].slice(), legacy: false };
    }
    var m = t.match(/^(?:על\s*)?רבע\s*([1-4])$/);          /* "רבע 1" הישן */
    if (m) return { quarters: [parseInt(m[1], 10)], legacy: false };
    if (HALF_PLAIN.test(t)) return { quarters: [1, 4], legacy: true };
    return null;
  }

  /* ==========================================================================
     2. סריקת DOM -> מודל נתונים
     ========================================================================== */
  function collect(popup) {
    var map = new Map();
    var inputs = popup.querySelectorAll('input[type="checkbox"]');

    for (var i = 0; i < inputs.length; i++) {
      var input = inputs[i];
      var row = input.closest('.v-list-item');
      if (!row || row.closest('.mhq-card')) continue;

      var content = row.querySelector('.v-list-item__content') || row;
      var titleEl = content.querySelector('.v-list-item-title');
      if (!titleEl) continue;

      var label = titleEl.innerText.replace(/\s+/g, ' ').trim();
      var parts = splitLabel(label);
      if (!parts) continue;
      var variant = parseVariant(parts.inner);
      if (!variant) continue;

      /* מחיר = טקסט השורה פחות התווית. הסדר קריטי: בתווית יש ספרה ("רבע 1") */
      var allTxt = content.innerText.replace(/\s+/g, ' ').trim();
      var rest = allTxt.indexOf(label) === 0 ? allTxt.slice(label.length) : allTxt;
      var pm = rest.match(/\d+(?:[.,]\d+)?/);
      var price = pm ? parseFloat(pm[0].replace(',', '.')) : 0;

      var t = map.get(parts.name);
      if (!t) {
        t = { opts: [], rows: [], img: null, anchor: row, all: [] };
        map.set(parts.name, t);
      }

      /* כל אפשרות = קבוצת רבעים + מחיר. אין יותר "whole/half/quarter"
         נפרדים — הכל מיוצג אחיד, וזה מה שמאפשר את בורר הצירופים. */
      t.opts.push({
        input: input,
        price: price,
        quarters: variant.quarters,
        mask: variant.quarters.reduce(function (a, q) { return a | (1 << (q - 1)); }, 0),
        label: parts.inner,
        legacy: variant.legacy
      });

      t.rows.push(row);
      t.all.push(input);
      /* התמונה נאספת מכל וריאנט — מספיק שהמסעדן העלה אותה על אחד מהם */
      if (!t.img) {
        var im = row.querySelector('img');
        if (im && (im.currentSrc || im.getAttribute('src'))) t.img = im.currentSrc || im.src;
      }
    }

    map.forEach(function (t, name) {
      if (t.opts.length < 2) { map.delete(name); return; }
      /* המחיר המלא = האפשרות שמכסה את כל 4 הרבעים, אם קיימת */
      var whole = t.opts.filter(function (o) { return o.mask === 15; })[0];
      t.wholePrice = whole ? whole.price : null;
      /* המחיר לרבע = האפשרות שמכסה רבע בודד (mask של ביט אחד: 1/2/4/8).
         זה מה שהכרטיס מציג לפני שנבחרו רבעים — הצגת המחיר למגש שלם נקראה
         כאילו התוספת עצמה עולה ₪10 (דוד, 1.9). נפילה ל-¼ מהמלא אם אין רבע. */
      var quarter = t.opts.filter(function (o) {
        return o.mask === 1 || o.mask === 2 || o.mask === 4 || o.mask === 8;
      })[0];
      t.quarterPrice = quarter ? quarter.price
        : (t.wholePrice != null ? Math.round(t.wholePrice * 25) / 100 : null);
      t.coverage = t.opts.reduce(function (a, o) { return a | o.mask; }, 0);
      /* [v1.4] אין רבע בודד בתפריט אבל יש חצי ימין/שמאל -> גלגל של שני חצאים.
         ponytail: רק ימין/שמאל (mask 9/6); עליון/תחתון נשארים בגלגל הרבעים. */
      var half = t.opts.filter(function (o) { return o.mask === 9 || o.mask === 6; })[0];
      t.halfOnly = !quarter && !!half;
      t.halfPrice = half ? half.price : null;
    });

    return map;
  }

  function findHeroImg(popup) {
    var best = null, bestArea = 0;
    popup.querySelectorAll('img').forEach(function (im) {
      if (im.closest('.mhq-card') || im.closest('.mhq-preview')) return;
      if (im.closest('.v-list-item')) return;
      var a = im.offsetWidth * im.offsetHeight;
      if (a > bestArea) { bestArea = a; best = im; }
    });
    return bestArea > 4000 && best ? (best.currentSrc || best.src) : null;
  }

  /* ==========================================================================
     3. תרגום בחירה -> צ'קבוקסים
     ========================================================================== */
  /* ------------------------------------------------------------------------
     בורר הצירוף הקצר ביותר.
     בהינתן הרבעים שהלקוח סימן, מוצא את קבוצת האפשרויות שמכסה אותם
     בדיוק — בלי חפיפה (חפיפה = חיוב כפול על אותו רבע) — עם הכי מעט
     שורות. שוויון בשורות מוכרע לפי המחיר הנמוך לטובת הלקוח.

     למה כוח גס: עד 8 אפשרויות לתוספת = 256 צירופים, שנבדקים בפחות
     ממילישנייה. אלגוריתם חכם יותר יהיה קשה יותר לתחזוקה בלי שום רווח.

     זה מה שמקצר את הבון: 3 רבעים הופכים ל"חצי ימין" + "רבע שמאל עליון"
     במקום שלוש שורות רבע נפרדות.
     ------------------------------------------------------------------------ */
  function computePlan(t, sel) {
    var checks = new Map();
    t.opts.forEach(function (o) { checks.set(o.input, false); });

    var want = 0;
    sel.forEach(function (q) { want |= (1 << (q - 1)); });
    if (!want) return { ok: true, checks: checks, price: 0, lines: 0 };

    var opts = t.opts, n = Math.min(opts.length, 12), best = null;

    for (var combo = 1; combo < (1 << n); combo++) {
      var mask = 0, price = 0, lines = 0, clash = false;
      for (var i = 0; i < n; i++) {
        if (!(combo & (1 << i))) continue;
        if (mask & opts[i].mask) { clash = true; break; }   /* חפיפה — פסול */
        mask |= opts[i].mask;
        price += opts[i].price;
        lines++;
      }
      if (clash || mask !== want) continue;
      if (!best || lines < best.lines || (lines === best.lines && price < best.price)) {
        best = { combo: combo, lines: lines, price: price };
      }
    }

    if (!best) {
      return { ok: false, reason: 'הצירוף הזה לא מוגדר בתפריט של המסעדה' };
    }

    for (var k = 0; k < n; k++) {
      if (best.combo & (1 << k)) checks.set(opts[k].input, true);
    }
    return { ok: true, checks: checks, price: best.price, lines: best.lines };
  }

  /* מצב נוכחי = איחוד הרבעים של כל האפשרויות המסומנות.
     ה-DOM נשאר מקור האמת: המיקום מקודד בשם האפשרות עצמה,
     ולכן עריכה מהעגלה משחזרת את הבחירה במדויק. */
  function readSel(t) {
    var s = new Set();
    t.opts.forEach(function (o) {
      if (o.input.checked) o.quarters.forEach(function (q) { s.add(q); });
    });
    return s;
  }

  function applyPlan(plan) {
    BUSY = true;
    plan.checks.forEach(function (want, el) {
      if (el.checked !== want) el.click();   /* click ולא checked=true — אחרת Vue לא קולט */
    });
    setTimeout(function () { BUSY = false; scan(); }, 80);
  }

  /* ==========================================================================
     4. גיאומטריה
     ========================================================================== */
  var QPATH = {
    1: 'M50,50 L50,4 A46,46 0 0,1 96,50 Z',
    2: 'M50,50 L4,50 A46,46 0 0,1 50,4 Z',
    3: 'M50,50 L50,96 A46,46 0 0,1 4,50 Z',
    4: 'M50,50 L96,50 A46,46 0 0,1 50,96 Z'
  };
  var QNUM = { 1: [71, 36], 2: [29, 36], 3: [29, 70], 4: [71, 70] };
  /* [v1.4] חצי ימין = רבעים 1+4, חצי שמאל = 2+3 (כמו VARIANTS) */
  var HALF_Q = { R: [1, 4], L: [2, 3] };
  var HPATH = { R: 'M50,4 A46,46 0 0,1 50,96 Z', L: 'M50,96 A46,46 0 0,1 50,4 Z' };

  function circleSvg(big) {
    var s = '<svg class="mhq-circle" viewBox="0 0 100 100">';
    for (var i = 1; i <= 4; i++) {
      s += '<path class="mhq-q" data-q="' + i + '" d="' + QPATH[i] + '"></path>';
      if (big) s += '<text class="mhq-num" x="' + QNUM[i][0] + '" y="' + QNUM[i][1] + '">' + i + '</text>';
    }
    s += '<path class="mhq-h" data-h="R" d="' + HPATH.R + '"></path><path class="mhq-h" data-h="L" d="' + HPATH.L + '"></path>';
    return s + '</svg>';
  }

  /* ==========================================================================
     5. תצוגת הפיצה החיה
     ========================================================================== */
  function buildPreview() {
    var p = document.createElement('div');
    p.className = 'mhq-preview';
    var veil = '<svg class="mhq-veil" viewBox="0 0 100 100">';
    for (var i = 1; i <= 4; i++) {
      veil += '<path class="mhq-vq" data-q="' + i + '" d="' + QPATH[i] + '"></path>';
      veil += '<text class="mhq-vnum" x="' + QNUM[i][0] + '" y="' + QNUM[i][1] + '">' + i + '</text>';
    }
    veil += '<path class="mhq-vh" data-h="R" d="' + HPATH.R + '"></path><path class="mhq-vh" data-h="L" d="' + HPATH.L + '"></path>';
    veil += '</svg>';
    p.innerHTML =
      '<div class="mhq-pizza"><img class="mhq-pizza-img" alt="">' + veil +
      '<div class="mhq-chips" data-q="1"></div><div class="mhq-chips" data-q="2"></div>' +
      '<div class="mhq-chips" data-q="3"></div><div class="mhq-chips" data-q="4"></div></div>' +
      '<div class="mhq-cap">בחרו תוספת ואז את הרבעים שעליהם היא תופיע</div>';
    return p;
  }

  function paintPreview(prev, map, heroSrc) {
    var img = prev.querySelector('.mhq-pizza-img');
    if (heroSrc && img.getAttribute('src') !== heroSrc) img.src = heroSrc;
    prev.classList.toggle('mhq-noimg', !heroSrc);

    var perQ = { 1: [], 2: [], 3: [], 4: [] }, any = false;
    map.forEach(function (t, name) {
      readSel(t).forEach(function (i) { perQ[i].push({ name: name, img: t.img }); any = true; });
    });

    prev.classList.toggle('mhq-lit', any);
    prev.querySelectorAll('.mhq-vq').forEach(function (p) {
      p.classList.toggle('mhq-on', perQ[p.getAttribute('data-q')].length > 0);
    });
    /* [v1.4] כל התוספות חצאים-בלבד -> הצללה לפי חצי, בלי מספרים, צ'יפ אחד לחצי
       (ה-CSS מסתיר את תיבות 3/4 וממרכז את 1/2 — בחירת חצי מסמנת את שני רבעיו) */
    var halves = map.size > 0;
    map.forEach(function (t) { if (!t.halfOnly) halves = false; });
    prev.classList.toggle('mhq-halves', halves);
    prev.querySelectorAll('.mhq-vh').forEach(function (p) {
      var qs = HALF_Q[p.getAttribute('data-h')];
      p.classList.toggle('mhq-on', perQ[qs[0]].length > 0 || perQ[qs[1]].length > 0);
    });
    var cap = prev.querySelector('.mhq-cap');
    var capTxt = halves ? 'בחרו תוספת ואז את החצי שעליו היא תופיע' : 'בחרו תוספת ואז את הרבעים שעליהם היא תופיע';
    if (cap.textContent !== capTxt) cap.textContent = capTxt;

    /* בונים צ'יפים מחדש רק כשההרכב באמת השתנה — אחרת האנימציה תרוץ בלולאה.
       החתימה כוללת גם את התמונה, כדי שצ'יפ יתעדכן כשתמונה נטענת מאוחר. */
    prev.querySelectorAll('.mhq-chips').forEach(function (box) {
      var list = perQ[box.getAttribute('data-q')];
      var sig = list.map(function (x) { return x.name + ':' + (x.img || '-'); }).join('|');
      if (box.dataset.sig === sig) return;
      box.dataset.sig = sig;
      box.innerHTML = list.slice(0, 3).map(function (x) {
        return x.img
          ? '<img class="mhq-chip" src="' + x.img + '" alt="' + x.name + '">'
          : '<span class="mhq-chip mhq-chip-txt">' + x.name.charAt(0) + '</span>';
      }).join('') + (list.length > 3 ? '<span class="mhq-chip mhq-chip-txt">+' + (list.length - 3) + '</span>' : '');
    });
  }

  /* ==========================================================================
     6. כרטיס תוספת
     ========================================================================== */
  function buildCard(name) {
    var card = document.createElement('div');
    card.className = 'mhq-card';
    card.setAttribute('data-mhq', name);
    card.innerHTML =
      '<button type="button" class="mhq-tile">' +
      '<span class="mhq-thumbwrap"><span class="mhq-thumb mhq-thumb-txt">' + name.charAt(0) + '</span>' +
      '<span class="mhq-mini">' + circleSvg(false) + '</span></span>' +
      '<span class="mhq-name">' + name + '</span>' +
      '<span class="mhq-price"></span>' +
      '</button>' +
      '<div class="mhq-panel">' + circleSvg(true) +
      '<div class="mhq-side"><div class="mhq-hint">אילו רבעים?</div>' +
      '<div class="mhq-actions">' +
      '<button type="button" class="mhq-btn" data-act="all">כל הפיצה</button>' +
      '<button type="button" class="mhq-btn mhq-ghost" data-act="clear">הסרה</button>' +
      '</div><div class="mhq-msg"></div></div></div>';

    card.querySelector('.mhq-tile').addEventListener('click', function () {
      var open = card.classList.contains('mhq-open');
      var root = card.closest('.product-popup') || document;
      root.querySelectorAll('.mhq-card.mhq-open').forEach(function (c) { c.classList.remove('mhq-open'); });
      if (!open) card.classList.add('mhq-open');
    });

    card.querySelectorAll('.mhq-panel .mhq-q').forEach(function (p) {
      p.addEventListener('click', function (e) {
        e.stopPropagation();
        var t = card.__t; if (!t) return;
        var i = parseInt(p.getAttribute('data-q'), 10);
        var cur = readSel(t);
        cur.has(i) ? cur.delete(i) : cur.add(i);
        var pl = computePlan(t, cur);
        if (!pl.ok) { flash(card, pl.reason); return; }
        applyPlan(pl); settle();
      });
    });

    /* [v1.4] לחיצה על חצי = שני הרבעים שלו יחד (נבחר "(חצי ימין)" בשורה אחת) */
    card.querySelectorAll('.mhq-panel .mhq-h').forEach(function (p) {
      p.addEventListener('click', function (e) {
        e.stopPropagation();
        var t = card.__t; if (!t) return;
        var qs = HALF_Q[p.getAttribute('data-h')], cur = readSel(t);
        var on = cur.has(qs[0]) && cur.has(qs[1]);
        qs.forEach(function (q) { on ? cur.delete(q) : cur.add(q); });
        var pl = computePlan(t, cur);
        if (!pl.ok) { flash(card, pl.reason); return; }
        applyPlan(pl); settle();
      });
    });

    card.querySelectorAll('.mhq-btn').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var t = card.__t; if (!t) return;
        var pl = computePlan(t, b.getAttribute('data-act') === 'all' ? new Set([1, 2, 3, 4]) : new Set());
        if (!pl.ok) { flash(card, pl.reason); return; }
        applyPlan(pl); settle();
      });
    });

    return card;
  }

  function paint(card, t) {
    var sel = readSel(t), plan = computePlan(t, sel);

    card.querySelectorAll('.mhq-q').forEach(function (p) {
      p.classList.toggle('mhq-on', sel.has(parseInt(p.getAttribute('data-q'), 10)));
    });
    /* [v1.4] מצב חצאים: המחלקה חושפת את נתיבי החצאים ומסתירה את הרבעים */
    card.classList.toggle('mhq-halves', !!t.halfOnly);
    card.querySelectorAll('.mhq-h').forEach(function (p) {
      var qs = HALF_Q[p.getAttribute('data-h')];
      p.classList.toggle('mhq-on', sel.has(qs[0]) && sel.has(qs[1]));
    });
    var hint = card.querySelector('.mhq-hint'), hintTxt = t.halfOnly ? 'איזה חצי?' : 'אילו רבעים?';
    if (hint.textContent !== hintTxt) hint.textContent = hintTxt;

    /* לפני בחירה מציגים "₪2.5 לרבע" ולא את מחיר המגש השלם — אחרת הלקוח
       קורא ₪10 וחושב שזה מחיר התוספת. אחרי בחירה: המחיר בפועל.
       [v1.5.1] תוספת בלי תוספת מחיר (מגש "ללא הגבלה" — כל האפשרויות ₪0) → "כלול", לא "₪0 לרבע". */
    var free = t.opts.every(function (o) { return !o.price; });
    var txt = free ? 'כלול' : sel.size ? '₪' + (plan.ok ? plan.price : 0)
      : (t.halfOnly ? '₪' + t.halfPrice + ' לחצי'
        : t.quarterPrice != null ? '₪' + t.quarterPrice + ' לרבע'
        : (t.wholePrice != null ? '₪' + t.wholePrice : ''));
    var pe = card.querySelector('.mhq-price');
    if (pe.textContent !== txt) pe.textContent = txt;

    card.classList.toggle('mhq-active', sel.size > 0);

    /* החלפת אות בתמונה — גם אם התמונה נטענה הרבה אחרי הסריקה הראשונה */
    var th = card.querySelector('.mhq-thumb');
    if (t.img && th.tagName !== 'IMG') {
      var img = document.createElement('img');
      img.className = 'mhq-thumb';
      img.src = t.img;
      img.alt = '';
      th.replaceWith(img);
    }
  }

  function flash(card, msg) {
    var el = card.querySelector('.mhq-msg');
    el.textContent = msg;
    el.classList.add('mhq-show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('mhq-show'); }, 2800);
  }

  /* ==========================================================================
     7. מגן קבוצת חובה
     ========================================================================== */
  function requiredGroups(popup) {
    var out = [];
    popup.querySelectorAll('span,small,b,strong,em,div,p').forEach(function (n) {
      if (n.children.length) return;
      if ((n.textContent || '').trim() !== 'נדרש') return;
      var c = n;
      for (var k = 0; k < 8 && c.parentElement; k++) {
        c = c.parentElement;
        var boxes = c.querySelectorAll('input[type="checkbox"],input[type="radio"]');
        if (boxes.length) { out.push({ el: c, inputs: [].slice.call(boxes) }); return; }
      }
    });
    return out;
  }

  function warnGroup(g) {
    var a = g.el.querySelector(':scope > .mhq-alert');
    if (!a) {
      a = document.createElement('div');
      a.className = 'mhq-alert';
      g.el.insertBefore(a, g.el.firstChild);
    }
    a.textContent = 'בחרו לפחות אפשרות אחת כדי להמשיך';
    a.classList.add('mhq-show');
    try { a.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { }
    clearTimeout(a._t);
    a._t = setTimeout(function () { a.classList.remove('mhq-show'); }, 4000);
  }

  function onAddClick(e) {
    var popup = pizzaRoot();
    if (!popup || !e.target || !e.target.closest) return;
    /* [v0.5] המגן פעיל אך ורק בפופאפ שבו הכרטיסים שלנו קיימים.
       בלי זה היינו מאזינים לכל הוספה לעגלה בכל הפלטפורמה — ומסעדן
       אחר עם מבנה שונה היה עלול להיחסם בגלל זיהוי שגוי אצלנו. */
    if (!popup.querySelector('.mhq-card')) return;
    var btn = e.target.closest('.add-btn');
    if (!btn || !popup.contains(btn)) return;
    var bad = requiredGroups(popup).filter(function (g) {
      return !g.inputs.some(function (i) { return i.checked; });
    });
    if (!bad.length) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    warnGroup(bad[0]);
  }

  /* ==========================================================================
     7ב. פתיחת רשימות מקופלות  [v0.5]
     --------------------------------------------------------------------------
     HyperZod מכניס ל-DOM רק חלק מהאופציות ומסתיר את השאר מאחורי "הראה עוד".
     נמדד בפועל: 16 תיבות סימון לפני הלחיצה, 26 אחריה. בלי פתיחה אוטומטית
     הכרטיס יציג רבעים חסרים והלקוח לא יוכל לבחור אותם.

     שלוש הגנות מפני לולאה:
       1. פועל רק בפופאפ שבו נמצאה תבנית "(רבע N)" — כלומר פיצרייה בלבד.
       2. תקרה קשיחה של 10 לחיצות למוצר.
       3. אם מספר התיבות לא עלה אחרי לחיצה — עוצרים מיד.
     ========================================================================== */
  /* נמדד בפועל בפלטפורמה: "להראות יותר" (codes: 1500,1492,...,32,...).
     ההשוואה גמישה בכוונה — ניסוח שונה אצל מסעדן אחר ייתפס גם הוא.
     "פחות" לא נתפס, כדי שלא נקפל בחזרה את מה שפתחנו. */
  var SHOW_MORE_RX = /^(להראות|להציג|הראה|הראו|הצג|הצגת)\s+(יותר|עוד)$|^(show|view|see)\s+more$/i;

  function isShowMore(el) {
    /* ניקוי תווי כיווניות נסתרים של עברית לפני ההשוואה */
    var t = (el.innerText || el.textContent || '')
      .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
      .replace(/\s+/g, ' ').trim();
    return SHOW_MORE_RX.test(t);
  }

  var SHOW_LESS_RX = /^(להראות|להציג|הראה|הראו|הצג)\s+פחות$|^(show|view)\s+less$/i;
  function isShowLess(el) {
    var t = (el.innerText || el.textContent || '')
      .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
      .replace(/\s+/g, ' ').trim();
    return SHOW_LESS_RX.test(t);
  }

  function findShowMore(popup) {
    var out = null;
    popup.querySelectorAll('button,[role="button"],a,.v-btn').forEach(function (b) {
      if (out || b.closest('.mhq-card')) return;
      if (isShowMore(b)) out = b;
    });
    /* מוצא גם כשהטקסט יושב ב-span פנימי בלי כפתור עוטף מזוהה */
    if (!out) {
      popup.querySelectorAll('span,div').forEach(function (s) {
        if (out || s.children.length || s.closest('.mhq-card')) return;
        if (isShowMore(s)) out = s.closest('button,[role="button"],a,.v-btn') || s;
      });
    }
    return out;
  }

  /* חתימת מצב: אם היא לא משתנה אחרי לחיצה — אין יותר מה לפתוח */
  function expandSig(popup) {
    var boxes = popup.querySelectorAll('input[type="checkbox"]').length;
    var btns = 0;
    popup.querySelectorAll('button,[role="button"],a,.v-btn').forEach(function (b) {
      if (isShowMore(b)) btns++;
    });
    return boxes + '|' + btns;
  }

  function tryExpand(popup, hasPattern) {
    if (!hasPattern || EXPAND_N >= MAX_EXPAND) return false;
    var btn = findShowMore(popup);
    if (!btn) return false;

    /* חתימה ולא ספירת תיבות בלבד: קבוצה שנפתחת בלי להוסיף תיבות
       (למשל רשימת שתייה) עדיין נחשבת התקדמות, ולכן נמשיך לקבוצה הבאה */
    var before = expandSig(popup);
    EXPAND_N++;
    BUSY = true;                       /* חוסם סריקות בזמן שה-DOM משתנה */
    btn.click();

    setTimeout(function () {
      BUSY = false;
      var p2 = pizzaRoot();
      if (!p2) return;
      var after = expandSig(p2);
      if (after === before) {
        EXPAND_N = MAX_EXPAND;         /* שום דבר לא זז — עוצרים */
        console.log('%c[mhq] אין יותר מה לפתוח', 'color:#e31e24');
      } else {
        console.log('%c[mhq] נפתחה רשימה: ' + before + ' -> ' + after +
          ' (תיבות|כפתורים)', 'color:#e31e24');
      }
      scan();
    }, 280);

    return true;
  }

  /* ==========================================================================
     8. סריקה ראשית
     ========================================================================== */
  function scan() {
    try { scanInner(); }
    catch (err) { console.error('[mhq] שגיאה בסריקה — הממשק נשאר כפי שהוא:', err); }
  }

  /* [v1.3] שורש הווידג'ט: עד היום רק '.product-popup'. מאז שקישורים ישירים
     לעמוד המוצר (‎/m/<slug>/<id>/product/<pid>‎) נכנסו לשימוש, אותו מוצר נפתח
     גם כעמוד מלא — DOM אחר, בלי הפופאפ — ובורר הרבעים פשוט לא נטען והלקוח
     ראה רשימת תיבות. הפתרון: בעמוד מוצר (‏/product/ ב-URL) השורש הוא #app.
     מוגבל ל-URL של מוצר בכוונה, כדי שלא נסרוק את כל האפליקציה בדפים אחרים. */
  function pizzaRoot() {
    var popup = document.querySelector('.product-popup');
    if (popup) return popup;
    if (!/\/product\//.test(location.pathname)) return null;
    return document.querySelector('#app') || document.querySelector('.v-application');
  }

  function scanInner() {
    if (BUSY) return;
    var popup = pizzaRoot();
    if (!popup) return;

    /* מוצר חדש = מאפסים את מונה הפתיחות */
    if (popup !== LAST_POPUP) { LAST_POPUP = popup; EXPAND_N = 0; }

    if (OBSERVER) OBSERVER.disconnect();   /* מונע לולאה. חסרון: אירועים בחלון הזה אובדים */

    try {
      /* [v1.5] בלי העיצוב אין ממשק — אבל לא מוותרים לתמיד: בודקים שוב בכל סריקה עד שהוא נטען */
      if (!CSS_OK && !(CSS_OK = cssLoaded())) { cssWait(); return; }
      var map = collect(popup), seen = {}, firstGrid = null;

      map.forEach(function (t, name) {
        seen[name] = true;
        t.rows.forEach(function (r) {
          if (!r.classList.contains('mhq-hidden')) r.classList.add('mhq-hidden');
        });

        var parent = t.anchor.parentNode;
        /* כל כללי ה-CSS של הבורר ממוקדים ב-'.product-popup .mhq-*'. בעמוד
           המוצר העצמאי אין פופאפ, ולכן הכרטיסים רונדרו בלי שום עיצוב —
           הבדיקה cssLoaded() לא תפסה את זה כי כלל ה-probe אינו ממוקד.
           מסמנים את ההורה, וכל הכללים הקיימים חלים. */
        if (!parent.closest('.product-popup')) parent.classList.add('product-popup', 'mhq-scope');
        var grid = parent.querySelector(':scope > [data-mhq-grid]');
        if (!grid) {
          grid = document.createElement('div');
          grid.className = 'mhq-grid';
          grid.setAttribute('data-mhq-grid', '1');
          parent.insertBefore(grid, t.anchor);
        }
        if (!firstGrid) firstGrid = grid;

        var card = popup.querySelector('.mhq-card[data-mhq="' + CSS.escape(name) + '"]');
        if (!card) card = buildCard(name);
        if (card.parentNode !== grid) grid.appendChild(card);
        card.__t = t;
        paint(card, t);
      });

      var prev = popup.querySelector('.mhq-preview');
      if (firstGrid) {
        if (!prev) prev = buildPreview();
        if (prev.nextElementSibling !== firstGrid) firstGrid.parentNode.insertBefore(prev, firstGrid);
        paintPreview(prev, map, findHeroImg(popup));
      } else if (prev) { prev.remove(); }

      popup.querySelectorAll('.mhq-card').forEach(function (c) {
        if (!seen[c.getAttribute('data-mhq')]) c.remove();
      });
      popup.querySelectorAll('[data-mhq-grid]').forEach(function (g) {
        if (!g.children.length) g.remove();
      });

      var line = Array.from(map.keys()).join(', ');
      if (line !== LAST_LOG) {
        LAST_LOG = line;
        console.log('%c[mhq] תוספות שזוהו: ' + (line || '(אין)'), 'color:#e31e24;font-weight:bold');
      }

      /* [v0.7] הרשת שלנו מחליפה את הרשימה, ולכן "להראות יותר" מיותר.
         נמדד: לחיצה עליו לא מוחקת את הכרטיסים, אז זה קוסמטי בלבד. */
      if (map.size > 0) {
        popup.querySelectorAll('button,[role="button"],a,.v-btn').forEach(function (b) {
          if (b.closest('.mhq-card')) return;
          if (isShowMore(b) || isShowLess(b)) b.classList.add('mhq-hidden');
        });
      }

      /* [v0.5] אם זו פיצרייה ויש עוד אופציות מקופלות — לפתוח ולסרוק שוב */
      PENDING_EXPAND = map.size > 0;
    } finally {
      if (OBSERVER) OBSERVER.observe(document.body, { childList: true, subtree: true });
    }

    /* מחוץ ל-try: הפתיחה משנה DOM ולכן חייבת לרוץ אחרי שהחיישן חובר מחדש */
    if (PENDING_EXPAND) tryExpand(popup, true);
  }

  /* ==========================================================================
     9. CSS
     ========================================================================== */
  /* ה-CSS חי ב-global-cdn.css (חפש: "Pizza Quarters").
     כאן רק נבדק שהוא באמת נטען — אם לא, הסקריפט לא מרנדר כלום
     ומשאיר את רשימת הצ'קבוקסים המקורית עובדת. עדיף ממשק ישן
     מאשר ממשק שבור. */
  function cssLoaded() {
    var probe = document.createElement('div');
    probe.className = 'mhq-css-probe';
    probe.style.cssText = 'position:absolute;visibility:hidden';
    var host = pizzaRoot() || document.body;
    host.appendChild(probe);
    var ok = getComputedStyle(probe).getPropertyValue('--mhq') .trim() === 'on';
    probe.remove();
    return ok;
  }
  /* [v1.5] העיצוב עוד לא ירד (באייפון הקוד רץ לפעמים לפניו): הרשימה המקורית נשארת, וסריקה נוספת בעוד
     0.4 שנ' — עד ~16 שנ', ואחר כך בכל שינוי בדף (פתיחת מוצר, לחיצה). */
  var CSS_OK = false, CSS_TRIES = 0, CSS_TIMER = null;
  function cssWait() {
    if (CSS_TRIES++ === 0) console.warn('[mhq] ה-CSS עוד לא נטען מ-global-cdn.css — מחכים לו, בינתיים הרשימה המקורית');
    if (CSS_TRIES <= 40) { clearTimeout(CSS_TIMER); CSS_TIMER = setTimeout(scan, 400); }
  }

  /* ==========================================================================
     10. הפעלה
     ========================================================================== */
  /* שער הכניסה "בלי ה-CSS אין ממשק" עבר לכל סריקה (scanInner, v1.5). עד v1.4 הוא נבדק פעם אחת כאן,
     והבלוק יצא לתמיד אם העיצוב עוד לא ירד באותו רגע — הגלגל נעלם לסירוגין באייפון (17.10). */
  document.addEventListener('click', onAddClick, true);

  OBSERVER = new MutationObserver(function () {
    if (BUSY) return;
    cancelAnimationFrame(RAF);
    RAF = requestAnimationFrame(scan);
  });
  /* [v1.1] חיבור מיידי. בלי זה, אם אין פופאפ בטעינת הדף — החיישן לא מחובר
     לעולם, כי scanInner() יוצאת לפני ה-finally שמחבר אותו. */
  OBSERVER.observe(document.body, { childList: true, subtree: true });

  scan();
  settle();   /* תופס תמונות שנטענות אחרי הסריקה הראשונה */

  window.__mhq = {
    scan: scan,
    settle: settle,
    stats: function () {
      var p = pizzaRoot();
      if (!p) return 'אין פופאפ';
      var cards = [].slice.call(p.querySelectorAll('.mhq-card'));
      return {
        cards: cards.length,
        halves: cards.filter(function (c) { return c.classList.contains('mhq-halves'); }).length,   /* mhq-halves-v1 */
        withImage: cards.filter(function (c) { return c.querySelector('img.mhq-thumb'); }).length,
        grids: p.querySelectorAll('[data-mhq-grid]').length,
        hiddenRows: p.querySelectorAll('.mhq-hidden').length,
        expansions: EXPAND_N,
        requiredGroups: requiredGroups(p).length,
        heroImg: !!findHeroImg(p),
        css: CSS_OK, cssTries: CSS_TRIES,   /* [v1.5] העיצוב נטען? כמה פעמים חיכינו לו */
        checked: [].slice.call(p.querySelectorAll('input[type=checkbox]'))
          .filter(function (i) { return i.checked; })
          .map(function (i) { return i.closest('.v-list-item').innerText.replace(/\s+/g, ' ').trim(); })
      };
    },
    /* ------------------------------------------------------------------
       audit() — כלי בדיקת תפריט. מדפיס לכל תוספת:
         1. אילו אפשרויות זוהו ואילו רבעים כל אחת מכסה
         2. אפשרויות שלא זוהו (שגיאת כתיב בשם — לא יעבדו!)
         3. סימולציה של כל 15 הבחירות האפשריות וכמה שורות בון כל אחת
            תייצר — בלי להזמין ובלי להדפיס
       ------------------------------------------------------------------ */
    audit: function () {
      var p = document.querySelector('.product-popup');
      if (!p) { console.error('פתח פופאפ מוצר תחילה'); return; }
      var map = collect(p);

      /* אפשרויות עם סוגריים שלא זוהו — כאן מתגלות שגיאות כתיב */
      var unknown = [];
      p.querySelectorAll('input[type="checkbox"]').forEach(function (inp) {
        var row = inp.closest('.v-list-item');
        if (!row || row.closest('.mhq-card')) return;
        var ttl = row.querySelector('.v-list-item-title');
        if (!ttl) return;
        var lbl = ttl.innerText.replace(/\s+/g, ' ').trim();
        var parts = splitLabel(lbl);
        if (parts && !parseVariant(parts.inner)) unknown.push(lbl);
      });
      if (unknown.length) {
        console.log('%c⚠️ אפשרויות שלא זוהו — בדוק כתיב:', 'color:#b3161b;font-weight:bold');
        unknown.forEach(function (u) { console.log('   ' + u); });
      }

      var NAMES = { 1: 'ימין עליון', 2: 'שמאל עליון', 3: 'שמאל תחתון', 4: 'ימין תחתון' };
      var worst = 0, totalLines = 0, cases = 0;

      map.forEach(function (t, name) {
        console.log('%c▸ ' + name, 'color:#e31e24;font-weight:bold');
        console.log('   אפשרויות: ' + t.opts.map(function (o) {
          return o.label + ' [' + o.quarters.map(function (q) { return NAMES[q]; }).join(' + ') + ']';
        }).join('  |  '));

        var rows = [];
        for (var bits = 1; bits < 16; bits++) {
          var sel = new Set();
          for (var i = 0; i < 4; i++) if (bits & (1 << i)) sel.add(i + 1);
          var plan = computePlan(t, sel);
          var picked = plan.ok
            ? t.opts.filter(function (o) { return plan.checks.get(o.input); })
                .map(function (o) { return o.label; }).join(' + ')
            : '✗ ' + plan.reason;
          rows.push({
            'בחירת הלקוח': Array.from(sel).map(function (q) { return NAMES[q]; }).join(' + '),
            'שורות בבון': plan.ok ? plan.lines : '✗',
            'מחיר': plan.ok ? plan.price : '-',
            'מה יודפס': picked
          });
          if (plan.ok) { totalLines += plan.lines; cases++; if (plan.lines > worst) worst = plan.lines; }
        }
        console.table(rows);
      });

      console.log('%cסיכום: ממוצע ' + (totalLines / (cases || 1)).toFixed(2) +
        ' שורות לתוספת | הגרוע ביותר ' + worst + ' שורות',
        'color:#e31e24;font-weight:bold');
    },

    destroy: function () {
      SETTLE.forEach(clearTimeout); SETTLE = []; clearTimeout(CSS_TIMER);
      EXPAND_N = 0; LAST_POPUP = null; PENDING_EXPAND = false;
      if (OBSERVER) OBSERVER.disconnect();
      document.removeEventListener('click', onAddClick, true);
      document.querySelectorAll('.mhq-card,.mhq-preview,[data-mhq-grid],.mhq-alert').forEach(function (c) { c.remove(); });
      document.querySelectorAll('.mhq-hidden').forEach(function (r) { r.classList.remove('mhq-hidden'); });
      delete window.__mhq;
      console.log('[mhq] בוטל, הרשימה המקורית חזרה');
    }
  };

  console.log('%c[mhq] Pizza Quarters פעיל. בדיקה: __mhq.stats()  |  ביטול: __mhq.destroy()',
    'color:#e31e24;font-weight:bold');
})();

/* =========================================================================
   אכיפת סוג משלוח לפי מיקום — MH Zone Enforcement  |  v1.5.0 | 2026-10-05 (v1.4.0: 26.9)
   -------------------------------------------------------------------------
   מה זה עושה:
     מסווג את כתובת המסירה של הלקוח מול פוליגון מעלה אדומים (כולל מישור
     אדומים), וכופה את סוג ההזמנה הנכון:
       בתוך העיר  → delivery  (התעריף הזול)
       מחוץ לעיר  → custom_2  (התעריף היקר)

     v1.4.0 — עסק שנמצא מחוץ לעיר (למשל פלאפל בתחנה, כפר אדומים):
       כל ההזמנות ממנו → custom_2, לא משנה איפה הלקוח.
     v1.4.0 — רשת ביטחון: הסקריפט לעולם לא מחליף לסוג הזמנה שהעסק לא
       מציע (accepted_order_types). בלי זה השרת דוחה → מסך לבן בתשלום.
       עסק לא מזוהה / סוג לא נתמך → לא נוגעים (נכשל פתוח) + אזהרה + מונה.
       מידע העסק נשמר ב-localStorage (mh_zone_merchants) כי אחרי רענון
       עמוד התשלום merchantData ריק.

     v1.5.0 — כמה אזורים (ZONES): מעלה אדומים (כולל מישור אדומים) וכפר אדומים
       (כולל נופי פרת, אזור החילזון ותחנת הדלק בצומת). הכלל: לקוח ועסק באותו אזור →
       delivery ("משלוח בתוך העיר"); כל השאר → custom_2 ("משלוח מחוץ לעיר").
       עסק בלי מיקום בפאנל → custom_2 (נכשל סגור: בספק משלמים יותר, לא פחות).
       השמות של סוגי ההזמנה לא משנים כלום — הקוד עובד רק עם המזהים.

     "איסוף עצמי" (pickup) ו"הוצאה לרכב" (custom_1) — הסקריפט לא נוגע בהם
     לעולם. אם הלקוח בוחר באחד מהם, הסקריפט מזהה ומרפה.

   שתי שכבות:
     1. רשת   — מתקן את order_type בקריאות cart/validate ובשליחת ההזמנה.
                זו שכבת הכסף. נכשלת סגור: בכל ספק → התעריף היקר.
     2. תצוגה — מציג את האופציה הנכונה, מסתיר את השגויה, ומוסיף שורת הסבר.
                נכשלת פתוח: אם המבנה לא מזוהה — לא מסתיר כלום.

   למה ברמת הרשת ולא ב-DOM:
     מבנה ה-DOM של Hyperzod משתנה בעדכוני גרסה (data-v-XXXXX ומחלקות
     Tailwind). מבנה ה-API יציב הרבה יותר. שכבת הכסף לא תלויה ב-DOM כלל.

   Dependencies: אין. וניל JS.

   אבחון בייצור (לוגים כבויים כברירת מחדל):
     localStorage.setItem('mh_zone_debug','1')  → רענן → לוגים מלאים
     localStorage.removeItem('mh_zone_debug')   → כיבוי
     MH_ZONE.stats()      — מוני פעולות + הסיווג האחרון
     MH_ZONE.test()       — 7 נקודות ביקורת גיאוגרפיות
     MH_ZONE.check(lat,lng) — סיווג נקודה בודדת
     MH_ZONE.showAll()    — חילוץ חירום: מחזיר את כל האופציות לגלויות

   עדכון גבול העיר: לערוך את CFG.POLY בלבד. פורמט GeoJSON — [lng, lat].
   ========================================================================= */
(function () {
'use strict';

if (window.__MH_ZONE__) { return; }
window.__MH_ZONE__ = true;

var CFG = {
  VERSION:      '1.5.0',
  MLS:          'mh_zone_merchants',   /* מטמון מידע עסקים: מיקום + סוגי הזמנה */
  INSIDE_TYPE:  'delivery',
  OUTSIDE_TYPE: 'custom_2',
  MANAGED:      ['delivery', 'custom_2'],
  EDGE_WARN_M:  300,
  NOTE_ID:      'mh-zone-note',
  MAX_CLICKS:   8,
  DEBUG:        (function(){ try { return localStorage.getItem('mh_zone_debug') === '1'; }
                             catch(e){ return false; } })(),
  /* גבול מעלה אדומים + מישור אדומים. מכויל מול Google Geocoding, 10/10. */
  POLY: [
    [35.2780,31.7780],[35.2800,31.7900],[35.2920,31.7960],[35.3100,31.7990],
    [35.3300,31.8090],[35.3550,31.8120],[35.3750,31.8020],[35.3780,31.7860],
    [35.3450,31.7800],[35.3200,31.7760],[35.3150,31.7620],[35.2960,31.7510],
    [35.2820,31.7620]
  ],
  /* כפר אדומים — מכויל מול ה-reverse geocode של Hyperzod (רשת 374 נקודות, 5.10): כל נקודה שגוגל קורא לה
     "כפר אדומים" + נופי פרת + החילזון (וופל בוס, טוסטראק) + תחנת הדלק בצומת (פלאפל בתחנה). אלון בחוץ.
     לא חופף לפוליגון מעלה אדומים (הקצה הצפוני שלו ~31.811 באזור הצומת). */
  KA_POLY: [
    [35.3185,31.8290],[35.3335,31.8290],[35.3335,31.8315],[35.3455,31.8315],[35.3455,31.8215],
    [35.3515,31.8215],[35.3515,31.8140],[35.3440,31.8140],[35.3440,31.8160],[35.3065,31.8160],
    [35.3065,31.8212],[35.3125,31.8237],[35.3155,31.8262]
  ]
};
/* האזורים. סדר חשוב רק אם יחפפו (לא חופפים). */
CFG.ZONES = [ { id:'MA', poly:CFG.POLY }, { id:'KA', poly:CFG.KA_POLY } ];

/* קירוב שטוח — מדויק לחלוטין בסקאלה של עיר (קו רוחב ~31.79°) */
var MLAT = 111320, MLNG = 94640;
var S = { vSeen:0, vFixed:0, oSeen:0, oFixed:0,
          uiClicks:0, uiHides:0, uiShows:0, uiSkips:0, errors:0,
          mOut:0, mUnknown:0, guardSkips:0 };
var LAST = { zone:null, type:null, addr:null };
var appliedSig = null, busy = false;

function log(){ if(CFG.DEBUG) console.log.apply(console,
  ['%c[MH-ZONE]','color:#e31e24;font-weight:bold'].concat([].slice.call(arguments))); }
function warn(){ console.warn.apply(console,['[MH-ZONE]'].concat([].slice.call(arguments))); }

/* ---------- גיאומטריה ---------- */

/* Ray casting — point in polygon */
function inPoly(lng, lat, p) {
  var ins = false;
  for (var i=0, j=p.length-1; i<p.length; j=i++) {
    var xi=p[i][0], yi=p[i][1], xj=p[j][0], yj=p[j][1];
    if (((yi>lat)!==(yj>lat)) && (lng < (xj-xi)*(lat-yi)/(yj-yi) + xi)) ins = !ins;
  }
  return ins;
}

/* מרחק במטרים מהגבול — להתראה על מקרי קצה בלבד, לא משנה סיווג */
function edgeDist(lng, lat, p) {
  var px=lng*MLNG, py=lat*MLAT, best=Infinity;
  for (var i=0, j=p.length-1; i<p.length; j=i++) {
    var ax=p[j][0]*MLNG, ay=p[j][1]*MLAT, bx=p[i][0]*MLNG, by=p[i][1]*MLAT;
    var dx=bx-ax, dy=by-ay, L=dx*dx+dy*dy;
    var t = L ? Math.max(0, Math.min(1, ((px-ax)*dx+(py-ay)*dy)/L)) : 0;
    best = Math.min(best, Math.hypot(px-(ax+t*dx), py-(ay+t*dy)));
  }
  return best;
}

function okCoord(lat, lng){ return isFinite(lat) && isFinite(lng) && !(lat===0 && lng===0); }
/* באיזה אזור הנקודה: 'MA' / 'KA' / null (מחוץ לכל האזורים) */
function zoneOf(lat, lng){
  if (!okCoord(lat, lng)) return null;
  for (var i=0;i<CFG.ZONES.length;i++) if (inPoly(lng, lat, CFG.ZONES[i].poly)) return CFG.ZONES[i].id;
  return null;
}
/* סיווג כתובת לקוח. קואורדינטה חסרה או לא תקינה → UNKNOWN (Fail-Closed) */
function classify(lat, lng) {
  if (!okCoord(lat, lng)) return { zone:'UNKNOWN', cz:null, type:CFG.OUTSIDE_TYPE, edge:null };
  var cz = zoneOf(lat, lng), d = Infinity;
  CFG.ZONES.forEach(function(z){ d = Math.min(d, edgeDist(lng, lat, z.poly)); });
  d = Math.round(d);
  if (d < CFG.EDGE_WARN_M) warn('קרוב לגבול ('+d+' מ׳):', lat, lng, cz || 'מחוץ לאזורים');
  /* בלי עסק ידוע: התנהגות v1.4 — בתוך מעלה אדומים = delivery */
  return { zone: cz || 'OUTSIDE', cz: cz, type: cz==='MA' ? CFG.INSIDE_TYPE : CFG.OUTSIDE_TYPE, edge:d };
}

/* שליפת קואורדינטה לפי מזהה כתובת מתוך vuex */
function addrById(id) {
  if (!id) return null;
  try {
    var l = ((JSON.parse(localStorage.getItem('vuex')||'{}').Address)||{}).addresses||[];
    for (var i=0;i<l.length;i++) {
      if (l[i].id===id || l[i]._id===id) {
        var c = l[i].location_lat_lon||[];
        return { lat:+c[0], lng:+c[1], text:l[i].address };
      }
    }
  } catch(e){ S.errors++; warn('vuex', e); }
  return null;
}

/* ---------- מידע עסקים (v1.4.0) ---------- */

/* מטמון: { merchantId: { lat, lng, acc:[order types], out:bool, ts } } */
var MC = {};
try { MC = JSON.parse(localStorage.getItem(CFG.MLS) || '{}') || {}; } catch(e){ MC = {}; }

function store(){
  try { var a = document.querySelector('#app'), v = a && a.__vue_app__;
        return (v && v.config && v.config.globalProperties.$store) || null; }
  catch(e){ return null; }
}

/* אובייקט עסק של Hyperzod → רשומת מטמון. merchant_location = GeoJSON [lng,lat];
   merchant_address_location = [lat,lng]. מחזיר null אם אין מזהה. */
function merchInfo(d){
  if (!d || typeof d !== 'object') return null;
  var id = d.merchant_id || d._id; if (!id) return null;
  var r = { id: String(id) };
  var loc = d.merchant_location || d.merchant_address_location, lat, lng;
  if (loc && Array.isArray(loc.coordinates)) { lng = +loc.coordinates[0]; lat = +loc.coordinates[1]; }
  else if (Array.isArray(loc)) { lat = +loc[0]; lng = +loc[1]; }
  if (isFinite(lat) && isFinite(lng) && !(lat===0 && lng===0)) {
    r.lat = lat; r.lng = lng; r.out = zoneOf(lat, lng) !== 'MA';   /* out נשמר לתאימות; ההחלטה לפי zoneOf */
  }
  if (Array.isArray(d.accepted_order_types)) r.acc = d.accepted_order_types.slice();
  return r;
}

/* קורא את העסקים שהאפליקציה מחזיקה (דף עסק + עגלה) ומעדכן מטמון.
   מידע חדש דורס ישן — כך שינוי בפאנל נקלט בביקור הבא בדף העסק. */
function snapMerchants(){
  var st = store(); if (!st) return;
  var list = [];
  try {
    var M = st.state.Merchant || {}, C = st.state.Cart || {};
    list.push(M.merchantData);
    if (Array.isArray(C.cartMerchant)) list = list.concat(C.cartMerchant);
    if (st.getters) list.push(st.getters.getCartMerchant);
  } catch(e){ S.errors++; warn('snap', e); return; }
  var changed = false;
  list.forEach(function(d){
    var r = merchInfo(d); if (!r) return;
    var old = MC[r.id] || {}, nw = {
      lat: ('lat' in r) ? r.lat : old.lat, lng: ('lng' in r) ? r.lng : old.lng,
      out: ('out' in r) ? r.out : old.out, acc: r.acc || old.acc };
    if (JSON.stringify([old.lat,old.lng,old.out,old.acc]) !==
        JSON.stringify([nw.lat,nw.lng,nw.out,nw.acc])) {
      nw.ts = Date.now(); MC[r.id] = nw; changed = true;
      log('🏪 עסק נקלט:', r.id, nw.out ? 'מחוץ לעיר' : 'בתוך העיר', nw.acc);
    }
  });
  if (changed) { try { localStorage.setItem(CFG.MLS, JSON.stringify(MC)); } catch(e){} }
}

function merchById(id){
  if (!id) return null;
  try { snapMerchants(); } catch(e){ S.errors++; }
  return MC[String(id)] || null;
}

/* ההחלטה המרכזית. cur = הסוג שהאפליקציה ביקשה.
   מחזיר את הסיווג; skip=true → לא לשנות את הבקשה. */
function decide(lat, lng, mid, cur){
  var c = classify(lat, lng);                         /* לפי כתובת הלקוח */
  var m = merchById(mid);
  if (m) {
    var mz = okCoord(m.lat, m.lng) ? zoneOf(m.lat, m.lng) : undefined;
    if (mz === undefined) {                           /* עסק בלי מיקום → חוץ (נכשל סגור) */
      c = { zone:'MERCHANT_NO_LOCATION', cz:c.cz, type:CFG.OUTSIDE_TYPE, edge:c.edge }; S.mOut++;
    } else if (c.cz && c.cz === mz) {                 /* אותו אזור → בתוך העיר */
      c = { zone:'SAME_'+mz, cz:c.cz, type:CFG.INSIDE_TYPE, edge:c.edge };
    } else {                                          /* אזורים שונים / עסק מחוץ לאזורים → חוץ */
      c = { zone:(mz ? 'MERCHANT_'+mz : 'MERCHANT_OUTSIDE')+'_CUSTOMER_'+(c.cz||'OUT'), cz:c.cz, type:CFG.OUTSIDE_TYPE, edge:c.edge };
      if (mz !== 'MA') S.mOut++;
    }
  }
  if (!m || !Array.isArray(m.acc)) {                  /* לא יודעים מה העסק מציע */
    if (c.type === cur) return c;
    S.mUnknown++; warn('עסק לא מזוהה — לא משנים את', cur, '| merchant:', mid);
    c.skip = true; return c;
  }
  if (m.acc.indexOf(c.type) === -1) {                 /* העסק לא מציע את הסוג הרצוי */
    /* v1.5: משאירים את מה שהאפליקציה ביקשה אם העסק מציע אותו; אחרת "מחוץ לעיר" אם מוצע.
       (מקרה: לקוח בכפר אדומים בעסק שעוד אין לו delivery, והאפליקציה זוכרת delivery מעסק קודם) */
    var alt = m.acc.indexOf(cur) !== -1 ? cur : (m.acc.indexOf(CFG.OUTSIDE_TYPE) !== -1 ? CFG.OUTSIDE_TYPE : null);
    S.guardSkips++; warn('העסק לא מציע', c.type, '→', alt || cur, '| merchant:', mid);
    if (!alt || alt === cur) { c.skip = true; return c; }
    c = { zone:c.zone+'_FALLBACK', cz:c.cz, type:alt, edge:c.edge };
  }
  return c;
}

/* ---------- שכבה 1: רשת (שכבת הכסף) ---------- */

/* cart/validate נושאת גם את סוג ההזמנה וגם את הקואורדינטה, וממנה נגזר
   ה-checksum והמחיר. לכן זו נקודת האכיפה — ולא ה-POST הסופי. */
function fixValidate(url) {
  if (url.indexOf('/cart/validate') === -1) return url;
  var u; try { u = new URL(url, location.origin); } catch(e){ return url; }
  var ot = u.searchParams.get('order_type');
  if (CFG.MANAGED.indexOf(ot) === -1) return url;   /* pickup / custom_1 — לא נוגעים */
  S.vSeen++;

  var aid = u.searchParams.get('address_id');
  var loc = u.searchParams.getAll('delivery_location[]'), lat, lng;
  if (loc.length >= 2) { lat=parseFloat(loc[0]); lng=parseFloat(loc[1]); }
  else { var a0 = addrById(aid); if (a0){ lat=a0.lat; lng=a0.lng; } }
  if (!isFinite(lat) || !isFinite(lng)) return url;   /* אין כתובת עדיין */

  var c = decide(lat, lng, u.searchParams.get('merchant_id'), ot), rec = addrById(aid);
  LAST = { zone:c.zone, type:c.type, addr: rec ? rec.text : null };
  setTimeout(reconcileUI, 60);

  if (c.type === ot) { log('✓ validate תקין:', ot, '|', c.zone); return url; }
  if (c.skip) return url;                             /* רשת ביטחון — לא נוגעים */
  u.searchParams.set('order_type', c.type);
  S.vFixed++;
  log('🔧 validate:', ot, '→', c.type, '|', c.zone);
  return u.toString();
}

/* POST /store/v1/order — רשת ביטחון אחרונה. במצב תקין oFixed נשאר 0. */
function fixOrder(body) {
  if (typeof body !== 'string') return body;
  var o; try { o = JSON.parse(body); } catch(e){ return body; }
  if (!o || CFG.MANAGED.indexOf(o.order_type) === -1) return body;
  S.oSeen++;

  var a = addrById(o.delivery_address_id);
  if (!a) warn('POST: כתובת לא נמצאה — מסווג כחוץ (בכפוף לרשת הביטחון)');
  /* כתובת חסרה → classify מחזיר UNKNOWN=חוץ (Fail-Closed), אבל decide
     לא יחליף לסוג שהעסק לא מציע */
  var c = decide(a ? a.lat : NaN, a ? a.lng : NaN, o.merchant_id, o.order_type);
  if (c.type === o.order_type) { log('✅ POST תקין:', o.order_type, '|', c.zone); return body; }
  if (c.skip) return body;                            /* רשת ביטחון — לא נוגעים */
  log('🔧 POST:', o.order_type, '→', c.type, '|', c.zone);
  o.order_type = c.type; S.oFixed++;
  return JSON.stringify(o);
}

var IS_ORDER = /\/store\/v1\/order(\?|$)/;

/* Hyperzod משתמשת ב-axios שרץ על XHR. fetch עטוף ליתר ביטחון. */
var _o = XMLHttpRequest.prototype.open, _s = XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.open = function(m, url) {
  var a = [].slice.call(arguments);
  try { a[1] = fixValidate(String(url)); } catch(e){ S.errors++; warn('open', e); }
  this.__mhU = String(a[1]);
  return _o.apply(this, a);
};
XMLHttpRequest.prototype.send = function(b) {
  try { if (this.__mhU && IS_ORDER.test(this.__mhU)) b = fixOrder(b); }
  catch(e){ S.errors++; warn('send', e); }
  return _s.call(this, b);
};
var _f = window.fetch;
window.fetch = function(input, init) {
  try {
    if (typeof input === 'string') {
      input = fixValidate(input);
      if (init && init.body && IS_ORDER.test(input))
        init = Object.assign({}, init, { body: fixOrder(init.body) });
    }
  } catch(e){ S.errors++; warn('fetch', e); }
  return _f.call(this, input, init);
};

/* ---------- שכבה 2: תצוגה (נכשלת פתוח) ---------- */

function currentChecked(){
  var el = document.querySelector('.custom-radio.checked[value]');
  return el ? el.getAttribute('value') : null;
}

function noteEl(container, create){
  var n = document.getElementById(CFG.NOTE_ID);
  if (n || !create) return n;
  n = document.createElement('div');
  n.id = CFG.NOTE_ID;
  n.setAttribute('style',
    'background:#fff5f5;border:1px solid rgba(227,30,36,.18);border-radius:12px;' +
    'padding:8px 12px;margin:8px 0 0;font-size:12.5px;line-height:1.5;' +
    'color:#4a5568;direction:rtl;text-align:right;');
  container.parentElement.insertBefore(n, container.nextSibling);
  return n;
}

function reconcileUI(){
  if (busy || !LAST.type) return;
  try {
    busy = true;

    /* עוגן: ל-.custom-radio יש value עם ה-slug. יציב וסמנטי.
       לא משתמשים ב-data-v-XXXXX — הוא משתנה בעדכוני גרסה. */
    var rIn  = document.querySelector('.custom-radio[value="'+CFG.INSIDE_TYPE+'"]');
    var rOut = document.querySelector('.custom-radio[value="'+CFG.OUTSIDE_TYPE+'"]');
    if (!rIn || !rOut) return;                        /* אין בורר → לא נוגעים */
    var iIn  = rIn.closest('.v-list-item');
    var iOut = rOut.closest('.v-list-item');
    if (!iIn || !iOut) return;                        /* מבנה השתנה → לא נוגעים */

    var outside   = (LAST.type === CFG.OUTSIDE_TYPE);
    var keepItem  = outside ? iOut : iIn;
    var keepRadio = outside ? rOut : rIn;
    var hideItem  = outside ? iIn  : iOut;

    /* קודם להחזיר את הנכון, ורק אז להסתיר את השגוי.
       בלי ההחזרה, החלפת כתובת משאירה את שניהם מוסתרים. */
    if (keepItem.style.display === 'none') {
      keepItem.style.display = ''; S.uiShows++;
      log('👁 הוחזר:', LAST.type);
    }
    if (hideItem.style.display !== 'none') {
      hideItem.style.display = 'none'; S.uiHides++;
      log('🙈 הוסתר:', outside ? CFG.INSIDE_TYPE : CFG.OUTSIDE_TYPE);
    }

    var cur = currentChecked();
    var isDelivery = !cur || CFG.MANAGED.indexOf(cur) !== -1;

    /* שורת ההסבר רלוונטית רק במשלוח. באיסוף עצמי היא מבלבלת. */
    var n = noteEl(keepItem.parentElement, isDelivery);
    if (n) n.style.display = isDelivery ? '' : 'none';
    if (n && isDelivery) {
      var txt = '📍 סוג המשלוח נקבע לפי הכתובת' + (LAST.addr ? ': ' + LAST.addr : '');
      if (n.textContent !== txt) n.textContent = txt;
    }

    /* הלקוח בחר איסוף עצמי / הוצאה לרכב — בחירה לגיטימית. מרפים. */
    if (!isDelivery) { S.uiSkips++; return; }

    /* בחירה אוטומטית — פעם אחת לכל צירוף כתובת/סיווג.
       appliedSig + MAX_CLICKS מונעים לולאת קליקים מול MutationObserver. */
    var sig = LAST.type + '|' + (LAST.addr||'');
    if (!keepRadio.classList.contains('checked') && appliedSig !== sig
        && S.uiClicks < CFG.MAX_CLICKS) {
      appliedSig = sig; S.uiClicks++;
      keepItem.click();
      log('🖱 נבחר אוטומטית:', LAST.type);
    }

  } catch(e){ S.errors++; warn('reconcileUI', e); }
  finally { busy = false; }
}

/* SPA — הבורר נוצר ונהרס בניווט. debounce 200ms. */
var t = null;
new MutationObserver(function(){
  clearTimeout(t); t = setTimeout(function(){
    try { snapMerchants(); } catch(e){ S.errors++; }   /* v1.4.0: קליטת עסקים למטמון */
    reconcileUI();
  }, 200);
}).observe(document.body, { childList:true, subtree:true });

/* ---------- אבחון ---------- */
window.MH_ZONE = {
  version: CFG.VERSION,
  stats: function(){ console.table(S); console.log('סיווג:', LAST, '| applied:', appliedSig); return S; },
  check: function(lat,lng){ return classify(lat,lng); },
  zone: function(lat,lng){ return zoneOf(lat,lng); },
  decide: function(lat,lng,mid,cur){ return decide(lat,lng,mid,cur); },
  merchants: function(){ snapMerchants(); console.table(MC); return MC; },
  reset: function(){ S.uiClicks = 0; appliedSig = null; },
  showAll: function(){
    [].forEach.call(document.querySelectorAll('.custom-radio[value]'), function(r){
      var it = r.closest('.v-list-item'); if (it) it.style.display = '';
    });
    var n = document.getElementById(CFG.NOTE_ID); if (n) n.remove();
    console.log('[MH-ZONE] כל האופציות הוחזרו');
  },
  test: function(){
    [['מרכז מעלה אדומים',31.7715,35.2986,'MA'],
     ['מצפה נבו',31.7927,35.3029,'MA'],
     ['מישור אדומים',31.7936,35.3337,'MA'],
     ['כפר אדומים — המייסדים',31.8272,35.3372,'KA'],
     ['נופי פרת',31.8200,35.3110,'KA'],
     ['כפר אדומים — החילזון',31.8201,35.3491,'KA'],
     ['כפר אדומים — תחנת הדלק בצומת',31.8153,35.3496,'KA'],
     ['אלון',31.8334,35.3536,null],
     ['הר הצופים',31.7931,35.2449,null]]
    .forEach(function(x){
      var z = zoneOf(x[1],x[2]);
      console.log((z===x[3]?'✅':'❌ שגוי!'), x[0], '→', z);
    });
  }
};

log('פעיל | גרסה', CFG.VERSION);
})();

/* =========================================================================
   הזמנה מראש בלבד — MH Preorder Scheduling Guard  |  v1.0.1 | 2026-09-05 (v1.0.1 7.10: הסתרת "מיידי" עם !important)
   -------------------------------------------------------------------------
   מה זה עושה:
     מוצר שבתיאורו כתוב "להזמנה 24 שעות מראש" (או "יום מראש" / "הזמנה מראש")
     אפשר להזמין רק ב"משלוח מתוזמן". כשיש מוצר כזה בעגלה:
       1. רשת   — POST /store/v1/order בלי scheduling_slot.is_scheduled=true
                  נחסם לפני השליחה + טוסט אדום. זו שכבת הכסף.
       2. תצוגה — שורת "משלוח מיידי" (#deliveryTime) מוסתרת, נוספת שורת הסבר,
                  ובורר המועדים נפתח אוטומטית פעם אחת. נכשלת פתוח: מבנה לא
                  מזוהה → לא מסתירים כלום.
     עגלה בלי מוצרי "מראש" → הסקריפט לא נוגע בכלום (מיידי + מתוזמן נשארים).
     פעיל רק כשלמרצ'נט של העגלה scheduling_setting.enable=true (רולדין) —
     אחרת Hyperzod לא מציעה תזמון בכלל ואין מה לאכוף.

   זיהוי מוצרים: מאובייקטי המוצר של Hyperzod עצמה (עגלה / דף המרצ'נט) לפי
   התיאור — אין רשימת מזהים קבועה, כל מוצר שדוד יכתוב לו "להזמנה 24 שעות
   מראש" נכנס אוטומטית. המזהים שנלמדו נשמרים ב-localStorage (mh_pre_ids)
   למקרה שהעגלה שוחזרה מהשרת בלי אובייקטי המוצר.

   אבחון בייצור (לוגים כבויים כברירת מחדל):
     localStorage.setItem('mh_pre_debug','1') → רענן → לוגים
     MH_PRE.stats()  — מונים + המצב האחרון      MH_PRE.check() — בדיקת העגלה עכשיו
     MH_PRE.known()  — מזהי מוצרי "מראש" שנלמדו  MH_PRE.reset() — מאפשר פתיחה אוטומטית שוב
   ========================================================================= */
(function () {
'use strict';

if (window.__MH_PRE__) { return; }
window.__MH_PRE__ = true;

var CFG = {
  VERSION: '1.0.1',
  RX:      /\d+\s*שעות\s*מראש|יום\s*מראש|ימים\s*מראש|הזמנה\s*מראש/,
  NOTE_ID: 'mh-pre-note',
  LS:      'mh_pre_ids',
  MSG:     'המוצרים בעגלה הם להזמנה מראש בלבד — יש לבחור מועד למשלוח (משלוח מתוזמן)',
  DEBUG:   (function(){ try { return localStorage.getItem('mh_pre_debug') === '1'; }
                        catch(e){ return false; } })()
};
var S = { oSeen:0, oBlocked:0, uiHides:0, uiShows:0, autoOpen:0, errors:0 };
var LAST = { active:false, enabled:null, names:[], items:0 };
var known = {}, autoOpened = false, busy = false;
try { known = JSON.parse(localStorage.getItem(CFG.LS) || '{}') || {}; } catch(e){ known = {}; }

function log(){ if (CFG.DEBUG) console.log.apply(console,
  ['%c[MH-PRE]','color:#c9a227;font-weight:bold'].concat([].slice.call(arguments))); }
function warn(){ console.warn.apply(console, ['[MH-PRE]'].concat([].slice.call(arguments))); }

/* ה-store של Hyperzod (Vue 3 + Vuex). אין → הסקריפט שקוף לחלוטין. */
function store(){
  try {
    var a = document.querySelector('#app'), v = a && a.__vue_app__;
    return (v && v.config && v.config.globalProperties.$store) || null;
  } catch(e){ return null; }
}
function descOf(p){
  var d = typeof p.description === 'string' ? p.description : '';
  var lt = p.language_translation;
  if (Array.isArray(lt)) for (var i=0;i<lt.length;i++)
    if (lt[i] && lt[i].key === 'description' && lt[i].value) d += '\n' + lt[i].value;
  return d;
}
/* לומד מזהי "מראש" מכל אובייקט מוצר שהאפליקציה מחזיקה כרגע (עגלה + דף מרצ'נט) */
function learn(st){
  var changed = false;
  function see(p){
    var id = p.product_id || p.id || p._id;
    if (!id) return;
    id = String(id);
    var pre = CFG.RX.test(descOf(p));
    if (pre && !known[id]) { known[id] = 1; changed = true; }
    else if (!pre && known[id]) { delete known[id]; changed = true; }
  }
  function walk(x, d){
    if (!x || d > 3) return;
    if (Array.isArray(x)) { for (var i=0;i<x.length;i++) walk(x[i], d+1); return; }
    if (typeof x !== 'object') return;
    if (Array.isArray(x.language_translation)) { see(x); return; }
    for (var k in x) if (Object.prototype.hasOwnProperty.call(x, k)) walk(x[k], d+1);
  }
  try {
    walk(st.getters.getCartProducts, 0);
    var M = st.state.Merchant || {};
    walk(M.categoryProducts, 0); walk(M.categoryPageProducts, 0); walk(M.searchedProducts, 0);
  } catch(e){ S.errors++; warn('learn', e); }
  if (changed) { try { localStorage.setItem(CFG.LS, JSON.stringify(known)); } catch(e){} }
}
/* מצב העגלה של מרצ'נט נתון (ברירת מחדל: המרצ'נט של העגלה). null = לא ידוע. */
function evaluate(mid){
  var st = store(); if (!st) return null;
  try {
    var C = st.state.Cart || {}, g = st.getters;
    var m = null, list = Array.isArray(C.cartMerchant) ? C.cartMerchant : [];
    if (mid) for (var j=0;j<list.length;j++)
      if (list[j] && (list[j].merchant_id === mid || list[j]._id === mid)) { m = list[j]; break; }
    if (!m) m = g.getCartMerchant || null;
    if (!mid && m) mid = m.merchant_id || m._id;
    /* תזמון זמין? לפי אובייקט המרצ'נט או לפי תשובת getSchedulingSlots (הצ'ק-אאוט טוען אותה) */
    var sch = g.getScheduling;
    var enabled = !!((m && m.scheduling_setting && m.scheduling_setting.enable) || (sch && sch.scheduling_enabled));
    var items = (Array.isArray(C.cartItems) ? C.cartItems : []).filter(function(it){
      return it && (!mid || it.merchant_id === mid); });
    learn(st);
    var names = [];
    for (var i=0;i<items.length;i++)
      if (known[String(items[i].product_id)]) names.push(items[i].product_name || String(items[i].product_id));
    LAST = { active: enabled && names.length > 0, enabled: enabled, names: names, items: items.length };
    return LAST;
  } catch(e){ S.errors++; warn('evaluate', e); return null; }
}
function toast(msg){
  var st = store();
  try { if (st) st.commit('setToast', { message: msg, color: 'red', show: true }); } catch(e){}
}

/* ---------- שכבה 1: רשת ---------- */

var IS_ORDER = /\/store\/v1\/order(\?|$)/;

/* true = מותר לשלוח. חוסם רק הזמנה של Hyperzod (יש scheduling_slot) עם מוצרי
   "מראש" ובלי מועד. כל ספק על המבנה → מותר (הסקריפט לא חוסם הזמנות רגילות). */
function guardOrder(body){
  if (typeof body !== 'string') return true;
  var o; try { o = JSON.parse(body); } catch(e){ return true; }
  if (!o || !o.merchant_id || !Object.prototype.hasOwnProperty.call(o, 'scheduling_slot')) return true;
  S.oSeen++;
  var ev = evaluate(o.merchant_id);
  if (!ev || !ev.active) return true;
  var s = o.scheduling_slot || {};
  if (s.is_scheduled === true && s.date && s.date !== '0000-00-00') {
    log('✅ הזמנה מתוזמנת:', s.date, s.time); return true;
  }
  S.oBlocked++;
  warn('🛑 הזמנה נחסמה — מוצרי הזמנה מראש בלי מועד:', ev.names.join(', '));
  setTimeout(function(){ toast(CFG.MSG); }, 400);
  setTimeout(reconcile, 50);
  return false;
}

/* Hyperzod = axios על XHR. עוטף מעל העטיפה של MH-ZONE (השרשור תקין). fetch ליתר ביטחון. */
var _o = XMLHttpRequest.prototype.open, _s = XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.open = function(m, url){
  try { this.__mhPre = String(m).toUpperCase() === 'POST' && IS_ORDER.test(String(url)); }
  catch(e){ this.__mhPre = false; }
  return _o.apply(this, arguments);
};
XMLHttpRequest.prototype.send = function(b){
  if (this.__mhPre) {
    var ok = true;
    try { ok = guardOrder(b); } catch(e){ S.errors++; warn('send', e); ok = true; }
    if (!ok) throw new Error(CFG.MSG);
  }
  return _s.apply(this, arguments);
};
var _f = window.fetch;
window.fetch = function(input, init){
  try {
    var u = typeof input === 'string' ? input : ((input && input.url) || '');
    var m = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    if (m === 'POST' && IS_ORDER.test(u) && init && typeof init.body === 'string' && !guardOrder(init.body))
      return Promise.reject(new Error(CFG.MSG));
  } catch(e){ S.errors++; warn('fetch', e); }
  return _f.apply(this, arguments);
};

/* ---------- שכבה 2: תצוגה (נכשלת פתוח) ---------- */

function noteEl(after, create){
  var n = document.getElementById(CFG.NOTE_ID);
  if (n || !create) return n;
  n = document.createElement('div');
  n.id = CFG.NOTE_ID;
  n.setAttribute('style',
    'background:#fffbea;border:1px solid rgba(201,162,39,.45);border-radius:12px;' +
    'padding:8px 12px;margin:0 0 12px;font-size:12.5px;line-height:1.5;' +
    'color:#4a5568;direction:rtl;text-align:right;');
  after.parentElement.insertBefore(n, after.nextSibling);
  return n;
}

function reconcile(){
  if (busy) return;
  try {
    busy = true;
    /* עוגן: #deliveryTime = שורת "משלוח מיידי" (בנייד ובדסקטופ), לצידה .custom-radio */
    var asap = document.getElementById('deliveryTime'); if (!asap) return;
    var row = asap.parentElement;
    if (!row || !row.querySelector('.custom-radio')) return;      /* מבנה השתנה → לא נוגעים */
    var ev = evaluate(); if (!ev) return;
    var n = noteEl(row, ev.active);
    if (ev.active) {
      /* important: כלל !important בגיליון (display:flex על השורה) גבר על display:none רגיל — השורה "אקספרס" נשארה (7.10) */
      if (row.style.getPropertyValue('display') !== 'none') { row.style.setProperty('display', 'none', 'important'); S.uiHides++; log('🙈 משלוח מיידי הוסתר:', ev.names.join(', ')); }
      var txt = '🕒 ' + ev.names.join(', ') + ' — להזמנה מראש בלבד. בחרו מועד למשלוח.';
      if (n && n.textContent !== txt) n.textContent = txt;
      var st = store(), sch = st && st.getters.getOrderSchedule;
      if (!autoOpened && !(sch && sch.is_scheduled)) {
        var box = row.closest('#OrderScheduling') || (row.parentElement && row.parentElement.parentElement);
        var item = box && box.querySelector('.navigation-item');
        if (item) { autoOpened = true; S.autoOpen++; setTimeout(function(){ item.click(); }, 500); log('📅 בורר המועדים נפתח'); }
      }
    } else {
      if (row.style.getPropertyValue('display') === 'none') { row.style.removeProperty('display'); S.uiShows++; log('👁 משלוח מיידי הוחזר'); }
      if (n) n.remove();
    }
  } catch(e){ S.errors++; warn('reconcile', e); }
  finally { busy = false; }
}

/* SPA — הבורר נוצר ונהרס בניווט, והעגלה משתנה בצ'ק-אאוט. debounce 200ms. */
var t = null;
new MutationObserver(function(){
  clearTimeout(t); t = setTimeout(reconcile, 200);
}).observe(document.body || document.documentElement, { childList:true, subtree:true });

window.MH_PRE = {
  version: CFG.VERSION,
  stats: function(){ console.table(S); console.log('מצב:', LAST, '| ידועים:', Object.keys(known).length); return S; },
  check: function(mid){ return evaluate(mid); },
  known: function(){ return Object.keys(known); },
  reset: function(){ autoOpened = false; }
};
log('פעיל | גרסה', CFG.VERSION);
})();

/* =========================================================================
   SEO לדפי האתר — MH SEO  |  v1.0.9 | 2026-12-22
   -------------------------------------------------------------------------
   מה זה עושה (רק head/meta, לא נוגע בעגלה, בתשלום או בהזמנה):
     1. כותרת (<title>) ותיאור (meta description) לכל דף לפי הנתיב:
        דף הבית, דף עסק (טבלת SEO לפי slug + נתוני העסק החיים), עמוד תוכן, מוצר.
     2. lang=he על <html>, canonical לכתובת הקנונית (/he/...), og:title/og:description.
     3. JSON-LD: Organization + WebSite בדף הבית; Restaurant/LocalBusiness בדף עסק
        (מהאובייקט החי של Hyperzod: שם, כתובת, לוגו, קטגוריות, טלפון).
     נכשל פתוח: אין store / מבנה לא מזוהה → לא נוגעים. מריץ מחדש בכל ניווט (SPA).

   טבלת SEO (SEO_MERCHANTS): מפתח = slug של העסק. שדות: he (שם בעברית לכותרת),
   d (meta description), c (servesCuisine). עסק שלא בטבלה מקבל ברירת מחדל
   מהשם והקטגוריות שלו. עדכון הטבלה = חלק מרוטינת "הוספת עסק חדש".

   v1.0.2 (B-17, מהסשן של maale-seo): בעמודי תוכן הכותרת גדלה בלי סוף (30 שנ' — ~1,800 תווים, ~110 פעמים
   "| מעלה המשלוחים"). ה-H1 הראשון בדף הוא הכותרת הריקה של Hyperzod (.scheme-mobile-page-header) → נפלנו ל-document.title,
   שכבר כלל את הסיומת, ומשקיף ה-head הריץ שוב. עכשיו: SEO_PAGE_TITLES[slug] → H1 הראשון שאינו ריק בתוך התוכן
   (#html-content, ואם אין — בכל הדף) → אין: null (ניסיון חוזר). לעולם לא מ-document.title; סיומת מותג בסוף הבסיס מוסרת.

   v1.0.3 (B-24, מהסשן של maale-seo): בדף עסק הכותרת והתיאור — קודם ה-meta של העסק ב-Hyperzod (meta_title/meta_description
   שכותב maale-ops; GET /public/v1/url/seo/tags), אחר כך SEO_MERCHANTS, ורק אז ברירת המחדל. עד היום עסק שלא בטבלה (גואה)
   קיבל תיאור גנרי מעל ה-meta האמיתי. דף מוצר, בית ועמודי תוכן — בלי שינוי.

   v1.0.4 (B-35, מהסשן של maale-seo): בין 11.11 ל-12.11 Hyperzod התחילה להגיש מהשרת <link rel="canonical"> משלה
   (= הכתובת שנפתחה כמו שהיא: /, /m/…, /en/m/…), ו-link() חיפש רק את התגית שלנו → בדף היו שתי canonical סותרות.
   עכשיו link() מאמץ את התגית הקיימת (מסמן data-mh, מציב את הערך שלנו) ומוחק כל כפולה. הערכים עצמם — בלי שינוי.

   v1.0.5 (3.12, מהסשן של maale-seo): /he/page/cookie-banner — עמוד הנוסח של פס העוגיות (MH Consent קורא ממנו) — noindex.
   באדמין אין noindex לעמודי תוכן, והעמוד במפת האתר. ה-robots של Hyperzod מהשרת (index,follow,…) נשמר ומוחזר בכל דף אחר.

   v1.0.6 (5.12): גם /he/page/self-delivery — הנוסח של "המשלוח מבוצע על ידי בית העסק" (MH SelfDel קורא ממנו) — noindex.
   v1.0.7 (6.12): גם /he/page/recaptcha-notice — הנוסח של הודעת reCAPTCHA במסכי הכניסה (MH Recaptcha קורא ממנו) — noindex.
   v1.0.8 (17.12, B-66 של seo/geo, אחרי הבדיקה המשפטית של השיווק): דף מוצר בלי תיאור — אחרי שם המוצר בא תיאור העסק מ-Hyperzod
   (כמו בדף העסק) ורק אחריו d מהטבלה. פטריקס: בלי d (התיאור ב-Hyperzod, ops 17.12) ובלי "בר" ב-c (servesCuisine).
   v1.0.9 (22.12, seo/geo): מהבילד kk7MM4jG של Hyperzod ה-index.html שלהם מוסיף <meta name="description"> קבוע באנגלית
   ("Browse stores and order online quickly.") אחרי התיאור של השרת → בכל דף היו שני תיאורים. עכשיו בכל ריצה נשאר רק הראשון
   (של השרת; בו MH SEO כותב את שלו) והשאר נמחקים, כמו link() ב-canonical. הטקסטים עצמם — בלי שינוי.

   אבחון: localStorage.setItem('mh_seo_debug','1') → רענן. MH_SEO.apply(), MH_SEO.last()
   ========================================================================= */
(function () {
'use strict';
if (window.__MH_SEO__) { return; }
window.__MH_SEO__ = true;

var SITE = 'מעלה המשלוחים';
var CITY = 'מעלה אדומים';
var ORIGIN = 'https://www.maalehamishlohim.co.il';
var HOME = {
  title: 'משלוחי אוכל במעלה אדומים | ' + SITE,
  desc: 'מזמינים אוכל במעלה אדומים מהמסעדות, הפיצריות, המאפיות והחנויות של העיר, עם שליחים מקומיים ומשלוח מהיר עד הבית. הזמנה אונליין בקליק.'
};
/* ponytail: טבלה קבועה בקוד — 14 עסקים; לעדכן בכל עסק חדש. */
var SEO_MERCHANTS = {
  /* slug: { he: שם בעברית לכותרות, t: כותרת מאושרת, d: תיאור מאושר, c: servesCuisine, type: סוג Schema } — אושר ע"י דוד 6.9.2026 */
  'patricks':               { he: 'פטריקס', t: 'פטריקס מעלה אדומים | משלוחים והזמנה אונליין', c: 'בשרים, המבורגרים' },
  'bens-pizza-shop':        { he: "בנ'ס פיצה שופ", t: "בנ'ס פיצה שופ מעלה אדומים | משלוחים והזמנה אונליין", c: 'פיצה, איטלקי',
    d: "בנ'ס פיצה שופ מעלה אדומים — פיצה מקומית כשרה למהדרין מכיכר יהלום: בצק טרי, תוספות לפי רבעים, פסטות ולחם שום. משלוחים עד הבית — אז מה בא לכם? הזמינו." },
  'burger-market':          { he: 'בורגר מרקט', t: 'בורגר מרקט מעלה אדומים | משלוחים והזמנה אונליין', c: 'המבורגרים, אמריקאי',
    d: 'בורגר מרקט מעלה אדומים — המבורגר ובירה בסגנון השוק, במרכז קרסו. בשר שנטחן במקום, לחמנייה מהמאפייה ורטבים ביתיים. יאללה, משלוחים עד הבית — מזמינים אונליין.' },
  'milk':                   { he: 'מילק', t: 'מילק מעלה אדומים | משלוחים והזמנה אונליין', c: 'חנות נוחות, מזון ומשקאות', type: 'ConvenienceStore',
    d: 'מילק מעלה אדומים — חנות נוחות ומזון: שתייה, חטיפים, מוצרי יסוד ומה שנגמר בבית. משלוחים עד הבית במעלה אדומים — הזמינו אונליין.' },
  'stage-food':             { he: "סטייג' Stage & Food", t: "סטייג' Stage & Food מעלה אדומים | משלוחים והזמנה אונליין", c: 'איטלקי, חלבי, דגים',
    d: 'Stage & Food מעלה אדומים — מסעדה חלבית-איטלקית בהיכל התרבות: פסטות, פוקאצ\'ות מהטאבון, דגים וקינוחים. עכשיו גם משלוחים עד הבית — הזמינו ארוחה אונליין.' },
  'falafel':                { he: 'פלאפל בתחנה כפר אדומים', t: 'פלאפל בתחנה כפר אדומים | משלוחים למעלה אדומים והזמנה אונליין', c: 'פלאפל, ים-תיכוני, ישראלי',
    d: 'פלאפל בתחנה כפר אדומים — הפלאפל של כביש 1, בתחנת סונול: מעורב ירושלמי, סביח, שניצל בבאגט. כשר. משלוחים לכפר אדומים ומעלה אדומים — בואו רעבים, הזמינו.' },
  'waffle-bus':             { he: 'וופל בס כפר אדומים', t: 'וופל בס כפר אדומים | משלוחים למעלה אדומים והזמנה אונליין', c: 'וופלים, קינוחים, בית קפה',
    d: 'וופל בס כפר אדומים — עגלת הקפה הכשרה בדרך לים המלח: וופל בלגי עמוס תוספות, קרפ, גלידה, שייקים וארוחות בוקר. משלוחים לכפר אדומים ומעלה אדומים — הזמינו מתוק.' },
  'roladin':                { he: 'רולדין מעלה אדומים', t: 'רולדין מעלה אדומים | משלוחים והזמנה אונליין', c: 'מאפייה, קונדיטוריה, בית קפה', type: 'Bakery',
    d: 'רולדין מעלה אדומים במשלוחים עד הבית: קרואסוני חמאה, לחמי מחמצת, עוגות ופטיסרי. כשר חלבי, מגשי אירוח יום מראש. הזמינו עכשיו דרך מעלה המשלוחים.' },
  'mifgash-hasheikh':       { he: 'מפגש השייח', t: 'מפגש השייח מעלה אדומים | משלוחים והזמנה אונליין', c: 'מאפייה, מאפים ירושלמיים, טאבון', type: 'Bakery',
    d: 'מפגש השייח מעלה אדומים: סמבוסק, בייגל טוסט ובייגלה ירושלמי מהטאבון, כשר למהדרין חלבי. פתוח 24 שעות ראשון–חמישי, משלוחים עד הבית. הזמינו במעלה המשלוחים.' },
  'birkat-hashabbat':       { he: 'ברכת השבת', t: 'ברכת השבת מעלה אדומים | משלוחים והזמנה אונליין', c: 'מאפייה, מאפים', type: 'Bakery',
    d: 'מאפיית ברכת השבת מעלה אדומים: בורקסים, קרואסונים, פיתות ומאפים טריים מהיום, כשר מהדרין רבנות מעלה אדומים. משלוחים עד הבית. הזמינו במעלה המשלוחים.' },
  'pasta-basta-maale-adumim': { he: 'פסטה בסטה', t: 'פסטה בסטה מעלה אדומים | משלוחים והזמנה אונליין', c: 'איטלקי, פסטה',
    d: 'פסטה בסטה מעלה אדומים: פסטה טרייה מוקפצת עם הרוטב שאתם בוחרים, כשר חלבי, קניון עופר. משלוחים עד הבית בכל מעלה אדומים. הזמינו עכשיו דרך מעלה המשלוחים.' },
  'cafe-agam-adumim':       { he: 'קפית אגם אדומים', t: 'קפית אגם אדומים | משלוחים והזמנה אונליין במעלה אדומים', c: 'בית קפה, חלבי, ישראלי, פיצה, פסטה', type: 'CafeOrCoffeeShop',
    d: 'קפית אגם אדומים: ארוחת בוקר, פיצות, פסטות, סלטים ודגים מהמסעדה החלבית הכשרה על שפת האגם, במשלוחים עד הבית בכל מעלה אדומים. הזמינו עכשיו במעלה המשלוחים.' },
  'hummus-adumim':          { he: 'חומוס אדומים', t: 'חומוס אדומים מעלה אדומים | משלוחים והזמנה אונליין', c: 'חומוסייה, ישראלי, מזרח תיכוני',
    d: 'חומוס אדומים, החומוסייה הוותיקה של מישור אדומים: מסבחה, פול, סביח ושקשוקה על חומוס, כשר רבנות. משלוחים עד הבית בכל מעלה אדומים. הזמינו במעלה המשלוחים.' },
  'toastrack':              { he: 'טוסטראק', t: 'טוסטראק כפר אדומים | משלוחים למעלה אדומים והזמנה אונליין', c: 'טוסטים, כריכים בשריים, מזון מהיר',
    d: 'טוסטראק: טוסטים בשריים בהרכבה אישית על באגט פריך, נקניקיות וצ\'יפס, מכפר אדומים במשלוחים עד הבית למעלה אדומים. תרכיבו את הביס והזמינו במעלה המשלוחים.' }
};
/* עמודי תוכן (Custom Pages): תיאור מאושר לפי slug */
var SEO_PAGES = {
  'mishlohim-maale-adumim': 'מזמינים משלוחי אוכל במעלה אדומים בקליק: פיצה, המבורגר, פלאפל, פסטה, מאפים ועוד ממסעדות העיר, עם שליחים מקומיים עד הדלת. בלי שיחות ובלי המתנה.',
  'pizza-maale-adumim': 'משלוחי פיצה במעלה אדומים עם שליחים מקומיים: פיצות וקלצונה מהטאבון מהפרדס, פיצות מקפית אגם אדומים, פיצות אישיות מברכת השבת ועוד. מזמינים בקליק.',
  'hamburger-maale-adumim': 'משלוחי המבורגר במעלה אדומים: המבורגרים וארוחות מבורגראנץ׳, פטריקס הבשרית הכשרה למהדרין, שיפודים ושווארמה מהשיפודיה. מזמינים בקליק ושליח מקומי מביא.',
  'bakery-maale-adumim': 'מאפייה וקונדיטוריה במעלה אדומים במשלוח: לחמי מחמצת ועוגות מרולדין, בורקסים ורוגלך מברכת השבת, סמבוסק ובייגלה ממפגש השייח. מזמינים בקליק עד הדלת.',
  'kosher-restaurants-maale-adumim': 'מסעדות כשרות במעלה אדומים עם משלוחים: פלאפל וסביח, מעורב ירושלמי, פסטה, סלטים, פיצה ומאפים, עם סוג הכשרות של כל עסק. מזמינים בקליק ושליח מקומי מביא.',
  'shabbat-food-maale-adumim': 'אוכל לשבת במשלוח במעלה אדומים: חלות, סלטים וממולאים, דגים טריים, יין, פרחים וקינוחים מעסקים של העיר. מזמינים מהטלפון ושליח מקומי מביא.',
  'join-business': 'בעלי עסקים במעלה אדומים: הצטרפו למעלה המשלוחים, האפליקציה המקומית. שליחים מהעיר, תפריט דיגיטלי, תשלום באתר וברוב העסקים גם במזומן, עמלה על הזמנות. דברו איתנו.',
  'contact-us': 'דברו איתנו: שירות הלקוחות של מעלה המשלוחים, אפליקציית המשלוחים של מעלה אדומים. שאלות על הזמנה, בעלי עסקים שרוצים להצטרף, הערות ומחמאות.'
};
/* כותרת לעמוד תוכן כשה-H1 לא מתאים (אימוג'י) או חסר; השאר — מה-H1. בלי הסיומת: היא מתווספת ב-compute */
var SEO_PAGE_TITLES = {
  'contact-us': 'דברו איתנו',                 /* H1: "אנחנו כאן בשבילכם 👋"; זו גם הכותרת של Hyperzod */
  'privacy-policy': 'מדיניות פרטיות'          /* אין H1; הכותרת של Hyperzod היא ה-slug באנגלית */
};
var DEBUG = (function(){ try { return localStorage.getItem('mh_seo_debug') === '1'; } catch(e){ return false; } })();
var LAST = null, timer = null, lastKey = null, PN = {};

function log(){ if (DEBUG) console.log.apply(console, ['%c[MH-SEO]','color:#1f4e79;font-weight:bold'].concat([].slice.call(arguments))); }
function store(){ try { var a = document.querySelector('#app'), v = a && a.__vue_app__; return (v && v.config && v.config.globalProperties.$store) || null; } catch(e){ return null; } }
function cut(s, n){ s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s; }

function meta(sel, attrs, content){
  var el = document.head.querySelector(sel);
  if (!el) { el = document.createElement('meta'); Object.keys(attrs).forEach(function(k){ el.setAttribute(k, attrs[k]); }); document.head.appendChild(el); }
  if (el.getAttribute('content') !== content) el.setAttribute('content', content);
}
/* תגית אחת בלבד: מאמצים את הקיימת (מ-12.11 Hyperzod מגישה canonical משלה מהשרת) ומסירים כפולות */
function link(rel, href){
  var all = document.querySelectorAll('link[rel="' + rel + '"]');
  var el = document.head.querySelector('link[rel="' + rel + '"][data-mh]') || all[0];
  if (!el) { el = document.createElement('link'); el.setAttribute('rel', rel); document.head.appendChild(el); }
  if (!el.hasAttribute('data-mh')) el.setAttribute('data-mh', '1');
  for (var i = 0; i < all.length; i++) { if (all[i] !== el) all[i].remove(); }
  if (el.getAttribute('href') !== href) el.setAttribute('href', href);
}
var NOINDEX = /\/page\/(?:cookie-banner|self-delivery|recaptcha-notice|order-notice)\/?$/, ROBOTS0 = null;
function robots(no){
  var el = document.head.querySelector('meta[name="robots"]');
  if (ROBOTS0 === null) ROBOTS0 = el ? el.getAttribute('content') || '' : '';
  var want = no ? 'noindex,follow' : ROBOTS0;
  if (!el && !want) return;
  if (!el) { el = document.createElement('meta'); el.setAttribute('name', 'robots'); document.head.appendChild(el); }
  if (el.getAttribute('content') !== want) el.setAttribute('content', want);
}
function jsonld(id, obj){
  var el = document.getElementById(id);
  if (!obj) { if (el) el.remove(); return; }
  var txt = JSON.stringify(obj);
  if (!el) { el = document.createElement('script'); el.type = 'application/ld+json'; el.id = id; document.head.appendChild(el); }
  if (el.textContent !== txt) el.textContent = txt;
}

/* העסק המוצג עכשיו (דף עסק / מוצר) */
function merchantOnPage(st){
  var m = location.pathname.match(/\/m\/([^\/]+)\/([0-9a-f]{24})/);
  if (!m) return null;
  var md = st && st.state.Merchant && st.state.Merchant.merchantData;
  if (md && (md.merchant_id === m[2] || md._id === m[2])) return { slug: m[1], id: m[2], data: md };
  return { slug: m[1], id: m[2], data: null };
}
function heName(slug, data){
  var t = SEO_MERCHANTS[slug];
  return (t && t.he) || (data && data.name) || '';
}
/* מוצר לפי מזהה מתוך רשימות המוצרים שהאפליקציה מחזיקה */
function productById(st, pid){
  var found = null;
  function walk(x, d){ if (found || !x || d > 4) return; if (Array.isArray(x)) { for (var i=0;i<x.length && !found;i++) walk(x[i], d+1); return; }
    if (typeof x !== 'object') return; if ((x.product_id === pid || x._id === pid) && x.name) { found = x; return; }
    for (var k in x) if (Object.prototype.hasOwnProperty.call(x, k)) walk(x[k], d+1); }
  try { var M = st && st.state.Merchant || {}; walk(M.categoryProducts, 0); walk(M.categoryPageProducts, 0); walk(M.searchedProducts, 0);
        if (!found) { var P = st && st.state.Product || {}; walk([P.addItem, P.holdItem, P.cartItem], 0); } } catch(e){}
  return found;
}
function catNames(data){
  var cs = (data && data.merchant_categories) || [];
  return cs.map(function(c){ return c && c.name; }).filter(Boolean);
}
function merchantJsonLd(m){
  var d = m.data; if (!d) return null;
  var t = SEO_MERCHANTS[m.slug] || {};
  /* Hyperzod: merchant_location = GeoJSON Point [lng,lat]; merchant_address_location = [lat,lng] */
  var loc = d.merchant_location || d.merchant_address_location || {}, lat, lng;
  if (loc && Array.isArray(loc.coordinates)) { lng = loc.coordinates[0]; lat = loc.coordinates[1]; }
  else if (Array.isArray(loc)) { lat = loc[0]; lng = loc[1]; }
  else { lat = loc.lat || loc.latitude; lng = loc.lng || loc.longitude; }
  var img = d.images && (d.images.logo || d.images.banner);
  if (img && typeof img === 'object') img = img.image_url || img.url || img.file_url;
  var street = typeof d.address === 'string' ? d.address : (d.address && (d.address.address || d.address.street || d.address.formatted_address));
  var obj = {
    '@context': 'https://schema.org', '@type': t.type || 'Restaurant',
    name: heName(m.slug, d), url: ORIGIN + '/he/m/' + m.slug + '/' + m.id,
    image: (typeof img === 'string' && img) || undefined,
    telephone: (typeof d.phone === 'string' && d.phone) || undefined,
    address: { '@type': 'PostalAddress', streetAddress: street || undefined, addressLocality: (typeof d.city === 'string' && d.city) || CITY, addressCountry: 'IL' },
    servesCuisine: t.c || catNames(d).join(', ') || undefined,
    areaServed: CITY,
    potentialAction: { '@type': 'OrderAction', target: ORIGIN + '/he/m/' + m.slug + '/' + m.id, deliveryMethod: 'http://purl.org/goodrelations/v1#DeliveryModeOwnFleet' }
  };
  if (lat && lng) obj.geo = { '@type': 'GeoCoordinates', latitude: lat, longitude: lng };
  return obj;
}
function homeJsonLd(){
  return [{ '@context': 'https://schema.org', '@type': 'Organization', name: SITE, url: ORIGIN + '/he', areaServed: CITY,
            sameAs: ['https://www.facebook.com/share/1AR58c5rMD/'] },
          { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE, url: ORIGIN + '/he', inLanguage: 'he' }];
}

var BRAND_TAIL = new RegExp('(\\s*[|\u2013\u2014-]\\s*' + SITE + ')+\\s*$');
function firstH1(root){
  var hs = root ? root.querySelectorAll('h1') : [];
  for (var i = 0; i < hs.length; i++) { if (hs[i].textContent.trim()) return hs[i]; }
  return null;
}

/* B-24: ה-meta של העסק ב-Hyperzod (maale-ops כותב אותו בהגדרות הכתובת) — endpoint ציבורי, בלי מפתח, פעם אחת לכל עסק.
   עד שחוזר: null (בטעינה ישירה ב-head כבר ה-meta של השרת). נכשל / 4 שנ' בלי תשובה → {} (טבלה, ואז ברירת מחדל);
   תשובה מאוחרת עדיין מתקנת. עסק בלי meta: Hyperzod מחזירה כותרת "<שם> - מעלה המשלוחים" ותיאור ריק → לא נחשב.
   ponytail: הזיהוי של כותרת ברירת המחדל לפי " - מעלה המשלוחים" בסוף — meta_title אמיתי שנגמר כך ייפול לטבלה. */
var HZ = {};
function hzMeta(m){
  if (HZ[m.id]) return HZ[m.id] === 'wait' ? null : HZ[m.id];
  HZ[m.id] = 'wait';
  function fin(v, late){ if (HZ[m.id] === 'wait' || late) { HZ[m.id] = v; apply(); } }
  setTimeout(function(){ fin({}); }, 4000);
  try {
    fetch('https://api.hyperzod.app/public/v1/url/seo/tags?tenant_id=6848&url=' + encodeURIComponent(ORIGIN + '/he/m/' + m.slug + '/' + m.id))
      .then(function(r){ return r.json(); })
      .then(function(j){
        var doc = new DOMParser().parseFromString(String((j && j.data) || ''), 'text/html');
        var t = ((doc.querySelector('title') || {}).textContent || '').replace(/\s+/g, ' ').trim();
        var de = doc.querySelector('meta[name="description"]');
        fin({ t: / - מעלה המשלוחים$/.test(t) ? '' : t.replace(BRAND_TAIL, ''), d: ((de && de.getAttribute('content')) || '').replace(/\s+/g, ' ').trim() }, true);
      })['catch'](function(){ fin({}); });
  } catch(e){ HZ[m.id] = {}; }
  return HZ[m.id] === 'wait' ? null : HZ[m.id];
}

function compute(){
  var st = store();
  var p = location.pathname.replace(/\/+$/, '') || '/';
  var canon = ORIGIN + (p === '/' || p === '/he' || p === '/he/home' ? '/he' : p);
  var m = merchantOnPage(st);
  if (m) {
    var d = m.data, name = heName(m.slug, d), t = SEO_MERCHANTS[m.slug] || {};
    if (!name) return null;                                   /* העסק עוד לא נטען — ננסה שוב */
    var pm = p.match(/\/product\/([0-9a-f]{24})/);
    var prod = pm ? productById(st, pm[1]) : null;
    if (pm && !prod) return null;                              /* המוצר עוד לא נטען — ננסה שוב */
    var nameCity = name.indexOf(CITY) === -1 ? name + ' ' + CITY : name;
    var cats = catNames(d);
    var desc = t.d || ('משלוחים מ' + name + ' ב' + CITY + (cats.length ? ' — ' + cats.join(', ') : '') + '. מזמינים אונליין ב' + SITE + ' והשליחים המקומיים מביאים עד הבית.');
    var hz = hzMeta(m); if (!hz) return null;                  /* ה-meta של Hyperzod עוד בדרך — ננסה שוב */
    if (prod) {
      var pd = (typeof prod.description === 'string' && prod.description.trim()) || '';
      return { key: 'm:' + m.id + ':' + pm[1], title: prod.name + ' | ' + nameCity + ' | ' + SITE,
               desc: cut(pd ? prod.name + ' — ' + pd : prod.name + ' במשלוח מ' + nameCity + '. ' + (hz.d || desc), 155),
               canon: canon, ld: null, ldId: 'mh-ld-merchant' };
    }
    return {
      key: 'm:' + m.id,
      title: (hz.t || t.t || (nameCity + ' | משלוחים והזמנה אונליין')) + ' | ' + SITE,
      desc: cut(hz.d || desc, 155), canon: ORIGIN + '/he/m/' + m.slug + '/' + m.id, ld: merchantJsonLd(m), ldId: 'mh-ld-merchant'
    };
  }
  if (p === '/' || p === '/he' || p === '/he/home') return { key: 'home', title: HOME.title, desc: HOME.desc, canon: ORIGIN + '/he', ld: homeJsonLd(), ldId: 'mh-ld-home' };
  if (/\/page\//.test(p)) {
    var slug = (p.match(/\/page\/([^\/]+)/) || [])[1] || '';
    var box = document.getElementById('html-content'), h = firstH1(box) || firstH1(document);
    /* לעולם לא מ-document.title: הוא כבר כולל את הסיומת שלנו, והכותרת הייתה גדלה בכל ריצה */
    var pt = (SEO_PAGE_TITLES[slug] || (h ? h.textContent : '')).replace(/\s+/g, ' ').trim().replace(BRAND_TAIL, '');
    if (!pt) return null;                                      /* התוכן עוד לא נטען — ננסה שוב */
    /* תיאור: מהטבלה, ואם אין — הפסקה הראשונה עם תוכן (40+ תווים, לא "עודכן לאחרונה: …") אחרי ה-H1, לא כל טקסט הדף עם התפריט */
    var ps = ((h && h.parentElement) || box || document.body).querySelectorAll('p'), firstP = '';
    for (var i = 0; i < ps.length && !firstP; i++) { if (ps[i].textContent.trim().length >= 40) firstP = ps[i].textContent; }
    var pd = SEO_PAGES[slug] || cut(firstP || pt, 155);   /* נוסח מהטבלה הוא נוסח מאושר: מוצג שלם (31.12) */
    return { key: 'p:' + p, title: pt + ' | ' + SITE, desc: pd, canon: canon, ld: null, ldId: 'mh-ld-page' };
  }
  return { key: 'x:' + p, title: null, desc: null, canon: canon, ld: null, ldId: null };
}

function apply(){
  try {
    var ds = document.head.querySelectorAll('meta[name="description"]');   /* v1.0.9: תיאור אחד — הראשון; לפני compute, כמו robots */
    for (var i = 1; i < ds.length; i++) ds[i].remove();
    robots(NOINDEX.test(location.pathname));   /* לפני compute: בעמוד בלי H1 הוא מחזיר null */
    var r = compute(); if (!r) { return; }
    document.documentElement.setAttribute('lang', 'he');
    if (r.title && document.title !== r.title) document.title = r.title;
    if (r.title) meta('meta[property="og:title"]', { property: 'og:title' }, r.title);
    if (r.desc) { meta('meta[name="description"]', { name: 'description' }, r.desc); meta('meta[property="og:description"]', { property: 'og:description' }, r.desc); }
    link('canonical', r.canon);
    ['mh-ld-home', 'mh-ld-merchant', 'mh-ld-page'].forEach(function(id){ if (id !== r.ldId) jsonld(id, null); });
    if (r.ldId) jsonld(r.ldId, r.ld);
    if (r.key !== lastKey) { lastKey = r.key; log('✓', r.key, '|', r.title); }
    LAST = r;
  } catch(e){ console.warn('[MH-SEO]', e); }
}
/* Hyperzod מציבה document.title בעצמה בניווט — עוקבים אחרי שינויי ה-head וה-URL */
new MutationObserver(function(){ clearTimeout(timer); timer = setTimeout(apply, 250); }).observe(document.head, { childList: true, subtree: true, characterData: true });
new MutationObserver(function(){ clearTimeout(timer); timer = setTimeout(apply, 400); }).observe(document.body || document.documentElement, { childList: true, subtree: true });
window.addEventListener('popstate', function(){ setTimeout(apply, 300); });
setTimeout(apply, 800); setTimeout(apply, 2500);
window.MH_SEO = { version: '1.0.9', apply: apply, last: function(){ return LAST; }, table: SEO_MERCHANTS, hz: HZ };
log('פעיל');
})();

/* ============================================================
   אמצעי תשלום — MH Pay  |  v1.0.0 | 2026-09-06
   מסמן את כרטיס אמצעי התשלום הנבחר במחלקה mh-pay-on (ואת המזומן ב-mh-pay-cash).
   העיצוב עצמו ב-global-cdn.css (Part 8h v2) — שם הזיהוי הוא :has(); הבלוק הזה הוא
   גיבוי לדפדפנים ישנים בלי :has(). נכשל-פתוח: אם משהו כאן נשבר, ה-CSS הטהור ממשיך לעבוד.
   בדיקה: window.MH_PAY.sync() מחזיר את מספר הכרטיסים שסונכרנו.
   ============================================================ */
(function () {
  'use strict';
  var VERSION = '1.0.0';
  var pending = false;
  function sync() {
    pending = false;
    var cards = document.querySelectorAll('#payment-card .payment-method');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var on = !!c.querySelector('.v-selection-control--dirty, input:checked');
      var cash = /-cod$/.test(c.getAttribute('data-test-id') || '');
      /* משנים רק כשצריך — toggle "ריק" גם מפעיל MutationObserver וזה היה לולאה */
      if (c.classList.contains('mh-pay-on') !== on) c.classList.toggle('mh-pay-on', on);
      if (c.classList.contains('mh-pay-cash') !== cash) c.classList.toggle('mh-pay-cash', cash);
    }
    return cards.length;
  }
  function schedule() { if (pending) return; pending = true; requestAnimationFrame(sync); }
  var mo = new MutationObserver(schedule);
  function start() {
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'checked'] });
    sync();
  }
  try {
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  } catch (e) { console.warn('[MH Pay] disabled:', e); }
  window.MH_PAY = { version: VERSION, sync: sync, off: function () { mo.disconnect(); } };
})();

/* ============================================================
   תשלום אונליין בלי כתובת — MH PayIntent Country Guard  |  v1.0.1 | 2026-09-06
   הבעיה: בסוגי הזמנה בלי כתובת (למשל קפית: "משלוח עד הבית" = custom_1, "משלוח עד הבית מורחב" = pickup)
   החנות שולחת ב-POST /store/v1/pg/paymentIntent/... את address.country מתוך המיקום שנבחר בסרגל,
   והגיאוקודר של Hyperzod מחזיר country=null למעלה אדומים → השרת עונה
   "The address.country field is required." והלקוח לא מגיע לדף התשלום.
   הפתרון: רק בבקשה הזאת, אם address.country / country_code ריקים — ממלאים "IL". לא נוגעים בשום בקשה אחרת.
   נכשל-פתוח: כל שגיאה כאן → הבקשה יוצאת כמו שהיא. בדיקה: window.MH_PAYINTENT.fixes (מונה תיקונים).
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_PAYINTENT__) { return; }
  window.__MH_PAYINTENT__ = true;
  var VERSION = '1.0.1';
  var RE = /\/pg\/paymentIntent\//; // כל בסיס: בפועל הנתיב הוא /store/v1/payment/pg/paymentIntent/<alias>
  var stats = { version: VERSION, fixes: 0, seen: 0 };

  // פונקציה טהורה: מקבלת גוף (אובייקט) ומחזירה {body, changed}
  function fix(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) return { body: body, changed: false };
    var changed = false;
    var addr = body.address;
    if (addr && typeof addr === 'object' && !Array.isArray(addr)) {
      if (addr.country === null || addr.country === undefined || String(addr.country).trim() === '') { addr.country = 'IL'; changed = true; }
    }
    if (body.country_code === null || body.country_code === undefined || String(body.country_code).trim() === '') { body.country_code = 'IL'; changed = true; }
    return { body: body, changed: changed };
  }

  // מחרוזת JSON → מחרוזת JSON מתוקנת (או המקור אם אין מה לתקן / לא JSON)
  function fixJsonText(text) {
    try {
      if (typeof text !== 'string' || text.charAt(0) !== '{') return text;
      var r = fix(JSON.parse(text));
      if (!r.changed) return text;
      stats.fixes++;
      return JSON.stringify(r.body);
    } catch (e) { return text; }
  }

  function isIntent(method, url) {
    return String(method || 'GET').toUpperCase() === 'POST' && RE.test(String(url || ''));
  }

  try {
    // XHR (axios בדפדפן)
    var xo = XMLHttpRequest.prototype.open, xs = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (method, url) {
      try { this.__mhPI = isIntent(method, url); } catch (e) { this.__mhPI = false; }
      return xo.apply(this, arguments);
    };
    XMLHttpRequest.prototype.send = function (body) {
      try {
        if (this.__mhPI) { stats.seen++; if (typeof body === 'string') body = fixJsonText(body); }
      } catch (e) { /* נכשל-פתוח */ }
      return xs.call(this, body);
    };
    // fetch
    if (window.fetch) {
      var of = window.fetch;
      window.fetch = function (input, init) {
        try {
          var url = (typeof input === 'string') ? input : (input && input.url);
          var method = (init && init.method) || (input && input.method) || 'GET';
          if (isIntent(method, url) && init && typeof init.body === 'string') {
            stats.seen++;
            var nb = fixJsonText(init.body);
            if (nb !== init.body) init = Object.assign({}, init, { body: nb });
          }
        } catch (e) { /* נכשל-פתוח */ }
        return of.call(this, input, init);
      };
    }
  } catch (e) { console.warn('[MH PayIntent] disabled:', e); }

  window.MH_PAYINTENT = { version: VERSION, fix: fix, fixJsonText: fixJsonText, stats: function () { return Object.assign({}, stats); } };
})();

/* ============================================================
   אמצעי תשלום — MH Pay NoPreselect  |  v1.1.0 | 2026-09-06
   Hyperzod זוכר את אמצעי התשלום האחרון של הלקוח (Payment.recentlySelectedPaymentMethod ב-vuex)
   ומסמן אותו אוטומטית בכניסה לצ'ק-אאוט. לקוח ששילם פעם במזומן קיבל "מזומן" מסומן מראש בכל
   הזמנה — הסיבה האמיתית ל"בחרתי מזומן בטעות". כאן, פעם אחת בכל טעינת דף, מנקים את הזיכרון הזה
   (ואת paymentModeId) כך שכל לקוח בוחר אמצעי תשלום באופן פעיל. בחירה ידנית אחרי זה עובדת רגיל.
   נכשל-פתוח: אם ה-store לא נמצא תוך 12 שניות — לא עושים כלום.
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_PAY_NOSEL__) { return; }
  window.__MH_PAY_NOSEL__ = true;
  var VERSION = '1.1.2';
  var stats = { version: VERSION, cleared: false, hadRecent: null, tries: 0 };
  function store() {
    try { var app = document.querySelector('#app'); return app && app.__vue_app__ && app.__vue_app__.config.globalProperties.$store; } catch (e) { return null; }
  }
  function clearOnce(st) {
    var recent = null;
    try { recent = st.state && st.state.Payment ? st.state.Payment.recentlySelectedPaymentMethod : (st.getters.getRecentlySelectedPaymentMethod || null); } catch (e) { recent = null; }
    stats.hadRecent = !!recent;
    if (!recent) return;            /* אין זיכרון → אין מה לנקות (לקוח חדש) */
    st.commit('setRecentlySelectedPaymentMethod', null);
    st.commit('setPaymentModeId', null); /* אם הצ'ק-אאוט כבר מוצג — ה-watcher של Hyperzod מנקה גם את הסימון */
    stats.cleared = true;
  }
  function tick() {
    stats.tries++;
    var st = store();
    if (st) { try { clearOnce(st); } catch (e) { console.warn('[MH Pay NoPreselect] skipped:', e); } return; }
    if (stats.tries < 40) setTimeout(tick, 300);
  }
  tick();
  window.MH_PAY_NOSEL = { version: VERSION, stats: function () { return Object.assign({}, stats); } };
})();

/* =========================================================================
   דף תוצאות החיפוש — MH Search  |  v3.2.0 | 2026-12-05  (v1.0.0 6.9: טקסטים בלבד; v2.0.1: זמני משלוח מוסתרים; v3.0.0: הדף החדש של Hyperzod מ-3.11; v3.1.0: 28.11)
   -------------------------------------------------------------------------
   דוד 9.10: "רטרופיט לדף תוצאות החיפוש" — חנויות קודם, ורלוונטיות חכמה (פלאפל → חנויות פלאפל, הקרובה קודם;
   חביתה → מקומות של ארוחת בוקר; איטלקי → פיצה/פסטה גם בלי המילה בשם), וגם לחנויות ומוצרים עתידיים.
   איך Hyperzod מחפשת (נבדק 9.10, בילד index-jfOdlzWH): getSearch שולח יחד שתי בקשות
     GET /store/v1/search?location[]&q&locale&search_type=merchant|product. חנויות = fuzzy על שם החנות בלבד;
     מוצרים = עד 5 לחנות, 10 חנויות לעמוד, fuzzy מאוד ("פלאפל" → "פלפל מרוקאי", "חביתה" → "חבילת ניוקי הביתה"),
     והסדר לא מתחשב במרחק. (מ-3.11: דף חדש עם גלולות "הכול / מוצר / חנות" — ראה 2.)
   מה הבלוק עושה:
     1. תופס את שתי התשובות ב-XHR (לפני ש-Hyperzod קוראת אותן) ומחזיר במקומן תוצאות משלו:
        - מועמדים: התשובות של Hyperzod + שאר העמודים + חיפושי מושג ("איטלקי" → גם "פיצה", "פסטה") +
          האינדקס — כל התפריטים של כל החנויות (שמות קטגוריות ומוצרים), נבנה פעמיים ביום אוטומטית
          (tools/build-search-index.mjs + .github/workflows/search-index.yml → ענף search-index). מחיר/מלאי —
          תמיד חיים: מוצר שנמצא רק באינדקס נמשך לפי מזהה (catalog/products/listByIds).
        - התאמה בעברית (הליבה, CORE למטה): ניקוד, סופיות, ׳/״, ו/ה/ב/ל/מ/ש/כ (רק ממילה שאינה מילה בפני
          עצמה — לחמניות ≠ ל+חמניות), ים/ות/יים/ית, סמיכות (פרחי), כתיב מלא/חסר, תעתיק (pizza), מקלדת אנגלית
          (phmv → פיצה). אף פעם לא fuzzy: פלפל ≠ פלאפל, פיצה ≠ פיתה. "כריך חביתה" = חביתה, "ביסלי פלאפל" = טעם.
        - ציון חנות: שם (100) + קטגוריית החנות במערכת (60) + קטגוריה בתפריט (36) + מוצרים (עד 5) + כמה מהתפריט
          מתאים (30). פחות 4 לק"מ, 25 לסגור, 35 ל"לא מקבל הזמנות". טאב חנויות = חנות עם ראיה (שם / קטגוריה /
          מנה שהיא באמת המנה / 3 מנות של מושג קשור) וציון ≥ 30; אם אין אף אחת — גם חנויות עם מוצר מתאים.
          סדר: קודם מה שאפשר להזמין עכשיו (Wolt: סגורים למטה, לא מוסתרים), ואז הציון.
        - אין שום התאמה → התשובה של Hyperzod כמו שהיא (גיבוי לשגיאות כתיב).
     2. "חנויות" קודם — v3: ב-CSS (חלק 26ב §5). מ-3.11 Hyperzod מציגה גלולות "הכול / מוצר / חנות" (resultView, ברירת מחדל "הכול",
        שני הסקשנים יחד — מוצרים קודם ב-DOM) במקום טאבים; החלקה בין טאבים ו"פתיחה בחנויות" ירדו (אין טאבים).
     3. מונה בגלולות (data-mh-n) ושורת "למה" בכל כרטיס חנות ("פלאפל בפיתה · פלאפל בבגט · ועוד 3", לפי data-merchant-id).
        טקסטים: "קילומטר" → ק״מ, "1 תוצאות", "36+ תוצאות" → 36 (עמוד 1 שלנו מכיל הכל), "דֵרוּג", "No results found.";
        "לא מדורג" מוסתר (mh-unrated); תוויות נגישות בעברית. עיצוב: חלק 26ב.
     4. ניווט (בלי שינוי בעגלה): "צפה בהכל" גם למוצרים ב"הכול" (Hyperzod מציגה שם 3 קבוצות בלי דרך להמשיך); אחרי לחיצה על
        גלולה / "צפה בהכל" — הגלולות לא נשארות מתחת לראש הדביק; חיפוש חדש מתחיל מלמעלה.
     5. v3.1.0 (28.11, מבקרי Milk): (א) "כל התוצאות" בקבוצת מנות של חנות שיש לה יותר התאמות ממה שמוצג (עד 6): is_paginated —
        ואז Hyperzod מציגה את הקישור שלה (.search-group__more → החיפוש בחנות עם המילה). הקישור שלה מקודד את המילה פעמיים
        (getCurrentQuery = location.search כמו שהוא → "%D7..." בשדה, 0 תוצאות), ולכן הלחיצה עוברת דרכנו עם המילה עצמה.
        רק כשיש עוד התאמות של המילה עצמה (לא רק מושג קשור — "איטלקי" לא נמצא בחיפוש בחנות).
        (ב) "חנויות · 3 תוצאות" בלי כרטיסים: merchant-card-basic של Hyperzod קורא getMerchantCategories.filter בלי בדיקה;
        בכניסה ישירה לדף עסק (קישור, גוגל — בלי דף הבית) הוא null, כל כרטיס נופל בציור (Vue מצייר הערה). בדף החיפוש:
        null → [] (כרטיסים בלי תגיות קטגוריה; דף הבית ממלא את הרשימה האמיתית כשנכנסים אליו).
     6. v3.2.0 (דוד 5.12: "כשמישהו מחפש… לא רשום לו מה סגור כרגע… אני רוצה שיש שם האפרה"): בקבוצות המוצרים —
        (א) מה שאפשר להזמין עכשיו קודם (כמו בחנויות; עד היום "המנה עצמה" גברה על "פתוח"), (ב) קבוצה של עסק סגור / שלא מקבל
        הזמנות: data-mh-closed על .search-group ו-data-mh-when על שורת המידע ("נפתח מחר 08:00" — אותו נוסח כמו בכרטיסי דף
        הבית, דרך MH_COLLECTIONS.status; "לא מקבל הזמנות כרגע"). ה-CSS (חלק 26ב §8ב) מאפיר את האריחים ומראה את הסטטוס.
        העסק של כל קבוצה — מ-products של Hyperzod באותו סדר; שם שלא תואם לכותרת → לא נוגעים (נכשל-פתוח).
   מיון/סינון בצ'יפים (sort_by/filters) → אותה רלוונטיות שלנו, ועליה הסינון והמיון (applyChips). בקשה בלי זוג (פתיחת חלון
   הסינון, "ניקוי", חיפוש חדש כשסינון פעיל) — מחושבת לבד ולא מחכה לזוג שלא יבוא. נכשל-פתוח: שגיאה / 4 שניות → המקור.
   בדיקה: MH_SEARCH.stats() · MH_SEARCH.last() · MH_SEARCH.explain('פלאפל') · capture/search-retrofit/eval.mjs · capture/search-4.11/page/snap.mjs
   ========================================================================= */
(function () {
  'use strict';
  if (window.__MH_SEARCH__) { return; }
  window.__MH_SEARCH__ = true;
  var VERSION = '3.2.0';
  /* MH-SEARCH-CORE-START — הליבה של מנוע החיפוש: טהורה (בלי DOM ובלי רשת), כדי שאפשר לבדוק אותה גם ב-node.
     מילון כללי לעברית של אוכל — לא רשימה לפי חנות: חנויות ומוצרים חדשים נכנסים לבד (דוד 9.10). */
  var CORE = (function () {
    'use strict';
    var FIN = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
    /* ניקוד, אותיות סופיות, גרש/גרשיים (צ'יפס = ציפס), סימנים → רווח */
    function norm(s) {
      return String(s == null ? '' : s).toLowerCase()
        .replace(/[֑-ׇ]/g, '')
        .replace(/[ךםןףץ]/g, function (c) { return FIN[c]; })
        .replace(/['"`׳״’‘“”]/g, '')
        .replace(/[^a-z0-9א-ת]+/g, ' ')
        .replace(/\s+/g, ' ').trim();
    }
    /* מפתח השוואה של מילה: רבים/נקבה/ה' בסוף, ואז כתיב מלא↔חסר (וו→ו, יי→י) */
    function key(t) {
      var s = t;
      /* אחרי norm ה-ם הסופית היא מ: "ים" = "ימ" */
      if (s.length >= 5 && /יימ$/.test(s)) { s = s.slice(0, -2); }          /* טבעוניים → טבעוני */
      else if (s.length >= 5 && /ית$/.test(s)) { s = s.slice(0, -1); }      /* איטלקית → איטלקי · פרגית → פרגי */
      else if (s.length >= 4 && /(ימ|ות)$/.test(s)) { s = s.slice(0, -2); } /* פיצות → פיצ · סלטים → סלט */
      else if (s.length >= 3 && /ה$/.test(s)) { s = s.slice(0, -1); }       /* פיצה → פיצ · חלה → חל */
      return s.replace(/וו/g, 'ו').replace(/יי/g, 'י');
    }
    /* כתיב/תעתיק → צורה אחת (אחרי norm, לפני key) */
    var VAR = {
      'pizza': 'פיצה', 'pizzas': 'פיצה', 'pizzeria': 'פיצה', 'burger': 'המבורגר', 'burgers': 'המבורגר', 'hamburger': 'המבורגר',
      'בורגר': 'המבורגר', 'בורגרים': 'המבורגר', 'pasta': 'פסטה', 'falafel': 'פלאפל', 'shawarma': 'שווארמה', 'sushi': 'סושי',
      'coffee': 'קפה', 'cafe': 'קפה', 'caffe': 'קפה', 'waffle': 'וופל', 'toast': 'טוסט', 'grill': 'גריל', 'bakery': 'מאפייה',
      'hummus': 'חומוס', 'humus': 'חומוס', 'schnitzel': 'שניצל', 'shnitzel': 'שניצל', 'flowers': 'פרחים', 'pita': 'פיתה',
      'chips': 'ציפס', 'fries': 'ציפס', 'beer': 'בירה', 'wine': 'יין', 'vodka': 'וודקה', 'whisky': 'ויסקי', 'whiskey': 'ויסקי',
      'שאורמה': 'שווארמה', 'שאוורמה': 'שווארמה', 'שוארמה': 'שווארמה', 'שוורמה': 'שווארמה', 'שווארמות': 'שווארמה',
      'סנדביץ': 'סנדוויץ', 'סנדויץ': 'סנדוויץ', 'קוראסון': 'קרואסון', 'קרוסון': 'קרואסון', 'קרואסונים': 'קרואסון',
      'פוקאצה': 'פוקצה', 'פוקאציה': 'פוקצה', 'פוקציה': 'פוקצה', 'פוקצות': 'פוקצה', 'מלאווח': 'מלוואח', 'מלאוח': 'מלוואח',
      'נקנקיה': 'נקניקיה', 'נקניקייה': 'נקניקיה', 'נקנקייה': 'נקניקיה', 'הוטדוג': 'נקניקיה',
      'ארוחת': 'ארוחה', 'עוגת': 'עוגה', 'מנת': 'מנה', 'שתיה': 'שתייה', 'גלידריה': 'גלידה', 'פיצריה': 'פיצה',
      'ציפסים': 'ציפס', 'פלאפלים': 'פלאפל', 'ויפ': 'וייפ', 'vape': 'וייפ', 'nargila': 'נרגילה', 'hookah': 'נרגילה'
    };
    var PHRASE = [['הוט דוג', 'נקניקיה'], ['hot dog', 'נקניקיה'], ['ארוחת ערב', 'ערב']];   /* בלי \b: ב-JS הוא לא מכיר אותיות עבריות */
    /* מושגים: מילת חיפוש → מונחים קשורים ומשקל. "איטלקי" → פיצה, פסטה... גם לחיפושים נוספים מול Hyperzod */
    var CON = {
      'איטלקי': 'פיצה .8|פסטה .8|ניוקי .7|רביולי .7|לזניה .7|ריזוטו .7|פוקצה .6|מרגריטה .5',
      'ארוחת בוקר': 'חביתה .8|שקשוקה .8|ארוחות בוקר 1|טוסט .6|כריך .6|סנדוויץ .6|קרואסון .5|בייגל .5',
      'בוקר': 'ארוחת בוקר 1|חביתה .8|שקשוקה .8|טוסט .6|כריך .6',
      'בראנץ': 'ארוחת בוקר 1|חביתה .8|שקשוקה .8',
      'חביתה': 'שקשוקה .35|ארוחת בוקר .35',
      'שקשוקה': 'חביתה .35|ארוחת בוקר .35',
      'מתוק': 'קינוח .8|עוגה .7|גלידה .7|עוגיות .6|וופל .6|קרפ .6|שוקולד .6|מלבי .5|סופגניה .5|מילקשייק .5|מאפים מתוקים .6',
      'קינוח': 'עוגה .7|גלידה .7|וופל .6|קרפ .6|מלבי .6|שוקולד .5|סופגניה .5|עוגיות .5|פחזניות .5|טארט .5|מילקשייק .5',
      'בשרי': 'בשר .8|שיפוד .7|אנטריקוט .7|קבב .7|המבורגר .6|פרגית .6|שווארמה .6|מעורב .6|סטייק .7',
      'בשר': 'בשרי .8|שיפוד .7|אנטריקוט .7|קבב .7|המבורגר .6|פרגית .6|סטייק .7',
      'על האש': 'שיפוד .8|גחלים .7|אנטריקוט .7|קבב .7|פרגית .7|מעורב .6|גריל .7',
      'גריל': 'על האש .8|שיפוד .7|אנטריקוט .7|קבב .7|פרגית .7',
      'שיפוד': 'על האש .7|גחלים .6|קבב .6|פרגית .6|אנטריקוט .6',
      'דג': 'דגים 1|סלמון .8|דניס .8|פיש אנד ציפס .7|סשימי .6|טונה .4',
      'עוף': 'חזה עוף .9|פרגית .8|שניצל .6|כנפיים .7|נאגטס .7',
      'מאפה': 'מאפים 1|בורקס .8|קרואסון .8|רוגלך .7|גביניות .6|מאפייה .7',
      'מאפייה': 'מאפים .9|לחם .8|חלה .8|לחמניות .7|בורקס .6|פיתות .6',
      'לחם': 'לחמניות .8|חלה .7|בגט .6|פיתה .6|בייגל .5|מחמצת .6',
      'אלכוהול': 'יין .9|בירה .9|וודקה .9|ויסקי .9|ערק .8|ליקר .8',
      'משקאות חריפים': 'אלכוהול 1|וודקה .9|ויסקי .9|ערק .8|ליקר .8',
      'עישון': 'סיגריות 1|טבק .9|נרגילה .9|גחלים .6',
      'סיגריה': 'סיגריות 1|טבק .5',
      'נרגילה': 'טבק .8|גחלים .7',
      'וייפ': 'סיגריות חד פעמיות .9|סיגריה אלקטרונית .9|סיגריות רב פעמיות .8',
      'מתנה': 'זר .8|פרחים .8|שוקולד .6|בלון .6|מארז .5|דובי .6|עציץ .6|סחלב .6|כרטיס ברכה .5',
      'פרח': 'זר .9|ורדים .8|סחלב .7|עציץ .6',
      'זר': 'פרחים .9|ורדים .8',
      'ילדים': 'ארוחת ילדים 1',
      'טבעוני': 'צמחוני .6',
      'צמחוני': 'טבעוני .6',
      'ללא גלוטן': 'ללא קמח .8',
      'קפה': 'אספרסו .8|קפוצינו .8|אמריקנו .8|הפוך .8|אייס קפה .8|קפה קר .8',
      'גלידה': 'ארטיק .5|פרוזן יוגורט .8|מילקשייק .5|גביע .3',
      'יין': 'מרלו .7|קברנה .7|קברנה סוביניון .7|שרדונה .7|סוביניון .7|גוורצטרמינר .7|מוסקט .6|למברוסקו .6|אלכוהול .6',
      'בירה': 'בירות 1|אלכוהול .4',
      'המבורגר': 'בורגר 1|אנגוס .7',
      'פיצה': 'מרגריטה .5|פיצות 1',
      'כריך': 'סנדוויץ 1|טוסט .5|בגט .5',
      'סנדוויץ': 'כריך 1|טוסט .5|בגט .5',
      'נקניקיה': 'נקניק .7',
      'מילקשייק': 'שייק .8',
      'שייק': 'מילקשייק .8',
      'סושי': 'סשימי .7'
    };
    function prep(s) { var t = ' ' + norm(s) + ' '; for (var i = 0; i < PHRASE.length; i++) { t = t.split(' ' + PHRASE[i][0] + ' ').join(' ' + PHRASE[i][1] + ' '); } return t.trim(); }
    function canon(tok) { var v = VAR[tok]; return v ? norm(v) : tok; }
    var ALT = {};                                    /* מפתח קנוני → המפתחות של הכתיבים האחרים (להתאמת תחילת מילה בשם חנות) */
    Object.keys(VAR).forEach(function (v) { var c = key(norm(VAR[v])), a = key(v); if (a !== c && a.length >= 4) { (ALT[c] = ALT[c] || []).push(a); } });
    /* מילים של "צורה" (כריך, עסקית, כדורי...): "כריך חביתה" = חביתה, אבל "ביסלי פלאפל" = טעם, לא פלאפל */
    var FORMAT = {};
    'כריך כריכי סנדוויץ טוסט בגט באגט פיתה לאפה צלחת מגש מנה ארוחה עסקית קערה מארז כדורי ביס בייגל טורטיה מיני חצי זוג שלישיית שישיית זר זרי'
      .split(' ').forEach(function (w) { FORMAT[key(canon(norm(w)))] = 1; });
    /* מילה בטקסט → מפתחות אפשריים: המילה עצמה, ובלי 1–2 אותיות שימוש (ו/ה/ב/ל/מ/ש/כ) אם נשארות 3+ אותיות */
    /* מילים "עצמאיות": מילה ראשונה בשם מוצר/קטגוריה/חנות. ממילה כזו לא מורידים אות שימוש — לחמניות ≠ ל+חמניות
       (חמניות = פרחים). setVocab נקרא עם האינדקס */
    var HEADS = {}, VOCAB = {}, VKEYS = {};
    function setVocab(names) {
      HEADS = {}; VOCAB = {}; VKEYS = {}; CACHE = {};
      for (var i = 0; i < names.length; i++) {
        var ts = prep(names[i]).split(' ');
        if (ts[0] && !/^\d+$/.test(ts[0])) { HEADS[key(canon(ts[0]))] = 1; }
        for (var j = 0; j < ts.length; j++) { var t = ts[j]; if (t.length >= 3 && !/\d/.test(t)) { VOCAB[t] = (VOCAB[t] || 0) + 1; VKEYS[key(canon(t))] = 1; } }
      }
    }
    /* שגיאת כתיב — רק כשאין שום תוצאה: מרחק 1 (החלפה/הוספה/מחיקה/היפוך), רק למילים של 5+ אותיות
       (פיצה↔פיתה במרחק 1!), ורק מילה מהתפריטים עצמם — והמועמד היחיד הנפוץ ביותר */
    function dl1(a, b) {
      if (a === b) { return true; }
      var la = a.length, lb = b.length;
      if (Math.abs(la - lb) > 1) { return false; }
      var i = 0; while (i < la && i < lb && a[i] === b[i]) { i++; }
      if (la === lb) { return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)); }
      return la > lb ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
    }
    function correct(q) {
      var ts = prep(q).split(' '), changed = false;
      var out = ts.map(function (t) {
        if (t.length < 5 || VKEYS[key(canon(t))]) { return t; }
        var best = null, bc = 0;
        Object.keys(VOCAB).forEach(function (u) { if (u.length >= 5 && dl1(t, u) && VOCAB[u] > bc) { best = u; bc = VOCAB[u]; } });
        if (best) { changed = true; return best; }
        return t;
      });
      return changed ? out.join(' ') : null;
    }
    function tokKeys(tok) {
      var c = canon(tok), k0 = key(c), out = [[k0, 1]];
      if (c.length >= 4 && /י$/.test(c)) { out.push([key(c.slice(0, -1)), 0.9]); }   /* סמיכות רבים: פרחי = פרחים, לחמי = לחמים */
      if (HEADS[k0]) { return out; }
      if (/^[והבלמשכ]/.test(tok) && tok.length - 1 >= 3) { out.push([key(canon(tok.slice(1))), 0.95]); }
      if (/^[והבלמשכ][והבלמשכ]/.test(tok) && tok.length - 2 >= 3) { out.push([key(canon(tok.slice(2))), 0.9]); }
      return out;
    }
    var CACHE = {};
    /* טקסט → רשימת מילים מוכנות להשוואה (נשמר במטמון — שמות המוצרים חוזרים בכל חיפוש) */
    function prepText(s) {
      var k = String(s == null ? '' : s);
      var hit = CACHE[k]; if (hit) { return hit; }
      var toks = prep(k).split(' ').filter(Boolean);
      var r = { n: toks.join(' '), toks: toks.map(function (t) { return { t: t, keys: tokKeys(t) }; }) };
      if (Object.keys(CACHE).length > 20000) { CACHE = {}; }
      CACHE[k] = r;
      return r;
    }
    /* מילת שאילתה מול מילה בטקסט: 1 = אותה מילה · 0.8 = הטקסט מתחיל בה (4+ אותיות: בורגר→בורגראנץ') ·
       0.45 = בתוך מילה מורכבת (סביח→תסביח). אף פעם לא fuzzy: פלפל ≠ פלאפל */
    function tokScore(qk, tt) {
      var best = 0, alts = ALT[qk] || [];
      for (var i = 0; i < tt.keys.length; i++) {
        var k = tt.keys[i][0], w = tt.keys[i][1];
        if (k === qk) { best = Math.max(best, w); continue; }
        if (qk.length >= 4 && k.length > qk.length && k.indexOf(qk) === 0) { best = Math.max(best, 0.8 * w); continue; }
        for (var a = 0; a < alts.length; a++) { if (k.length > alts[a].length && k.indexOf(alts[a]) === 0) { best = Math.max(best, 0.8 * w); } }
        if (qk.length >= 4 && k.length > qk.length + 1 && k.indexOf(qk) > 0) { best = Math.max(best, 0.45 * w); }
      }
      return best;
    }
    /* צורה (מילה/צירוף) מול טקסט: כל המילים חייבות להימצא. 1 = זהה · 0.95 = מתחיל בה · 0.8 = במקום אחר */
    function formScore(form, text) {
      var tx = typeof text === 'string' ? prepText(text) : text;
      if (!tx.toks.length || !form.keys.length) { return 0; }
      var level = 1, first = false;
      for (var i = 0; i < form.keys.length; i++) {
        var b = 0, at = -1;
        for (var j = 0; j < tx.toks.length; j++) { var s = tokScore(form.keys[i], tx.toks[j]); if (s > b) { b = s; at = j; } }
        if (!b) { return 0; }
        level = Math.min(level, b);
        if (i === 0) { first = at === 0 || !!form.mod || lead(tx, at); }
      }
      if (tx.toks.length === form.keys.length && level === 1) { return 1; }
      return (first ? 0.95 : 0.8) * level;
    }
    /* כל המילים לפני המקום הזה הן מילות צורה או מספרים ("10 כדורי פלאפל", "כריך חביתה") */
    var MOD = {};
    'טבעוני צמחוני חריף ללא גלוטן סוכר ילדים דיאט זירו ביתי טרי קר חם מתוק מלוח'.split(' ').forEach(function (w) { MOD[key(canon(norm(w)))] = 1; });
    function lead(tx, at) {
      for (var i = 0; i < at; i++) { var t = tx.toks[i].t; if (!/^\d+$/.test(t) && !FORMAT[key(canon(t))]) { return false; } }
      return at > 0;
    }
    function mkForm(s, w, src) {
      var toks = prep(s).split(' ').filter(Boolean).map(function (t) { return key(canon(t)); });
      return { s: s, w: w, src: src, keys: toks, mod: toks.length > 0 && toks.every(function (k) { return MOD[k]; }) };
    }
    /* מקלדת באנגלית כשהתכוונו לעברית: "phmv" → "פיצה" (SI-1452). משתמשים רק כשאין שום תוצאה */
    var KB = { q: '/', w: "'", e: 'ק', r: 'ר', t: 'א', y: 'ט', u: 'ו', i: 'ן', o: 'ם', p: 'פ', a: 'ש', s: 'ד', d: 'ג', f: 'כ', g: 'ע', h: 'י', j: 'ח', k: 'ל', l: 'ך', ';': 'ף', z: 'ז', x: 'ס', c: 'ב', v: 'ה', b: 'נ', n: 'מ', m: 'צ', ',': 'ת', '.': 'ץ' };
    function fromLatinKeyboard(q) {
      var s = String(q || '').toLowerCase();
      if (!/^[a-z;,.'\/ ]+$/.test(s) || !/[a-z]/.test(s)) { return null; }
      return s.split('').map(function (c) { return KB[c] || c; }).join('');
    }
    /* הבנת השאילתה: הצורה המקורית (1) + מושגים קשורים (המשקל שלהם) */
    function understand(q) {
      var n = prep(q), forms = [mkForm(q, 1, 'q')], seen = {};
      seen[forms[0].keys.join(' ')] = 1;
      var canonQ = n.split(' ').map(canon).join(' ');
      var keysQ = n.split(' ').map(function (t) { return key(canon(t)); }).join(' ');
      Object.keys(CON).forEach(function (c) {
        var ck = prep(c).split(' ').map(function (t) { return key(canon(t)); }).join(' ');
        if (ck !== keysQ && prep(c) !== canonQ) { return; }
        CON[c].split('|').forEach(function (pair) {
          var m = /^(.*\S)\s+([\d.]+)$/.exec(pair); if (!m) { return; }
          var f = mkForm(m[1], +m[2], 'concept'), fk = f.keys.join(' ');
          if (!seen[fk]) { seen[fk] = 1; forms.push(f); }
        });
      });
      return forms;
    }
    /* הציון של שם מוצר מול השאילתה (כל הצורות, כל אחת במשקל שלה) */
    function itemScore(forms, name) {
      var best = 0, by = null;
      for (var i = 0; i < forms.length; i++) { var s = formScore(forms[i], name) * forms[i].w; if (s > best) { best = s; by = forms[i]; } }
      return { s: best, lit: !!by && by.src === 'q', by: by };
    }

    /* דירוג חנות. st = { name, cats:[שמות קטגוריות], secs:[[שם קטגוריה בתפריט, [[id, שם מוצר]...]]], live:[מוצרים חיים {_id,name}] }
       ctx = { km, open, accepting }. מחזיר { rel, final, items:[{id,name,s}], why } */
    var W = { name: 100, cat: 60, sec: 36, first: 30, more: 8, itemN: 5, share: 30, km: 4, closed: 25, paused: 35, storesMin: 30 };
    function scoreStore(forms, st, ctx) {
      var nameS = 0, catS = 0, secS = 0, items = [], seen = {};
      for (var f = 0; f < forms.length; f++) {
        var fw = forms[f].w;
        var ns = formScore(forms[f], st.name || ''); if (ns >= 0.75) { nameS = Math.max(nameS, ns * fw); }
        (st.cats || []).forEach(function (c) { var cs = formScore(forms[f], c); if (cs >= 0.75) { catS = Math.max(catS, cs * fw); } });
      }
      var menuN = 0, secLit = false, secCon = false;
      (st.secs || []).forEach(function (sec) {
        var list = sec[1] || [];
        menuN += list.length;
        var sh = itemScore(forms, sec[0]), head = sh.s >= 0.9 * (sh.by ? sh.by.w : 1);   /* "פיצות אדומות" — כן; "כריכים בלחם מלא" — לא */
        if (sh.s >= 0.5) { secS = Math.max(secS, (head ? 1 : 0.5) * sh.s * Math.min(1, 0.3 + list.length * 0.1)); }
        if (head && sh.s >= 0.5) { if (sh.lit) { secLit = true; } else { secCon = true; } }
        list.forEach(function (p) {
          var r = itemScore(forms, p[1]), s = r.s, lit = r.lit;
          if (head && sh.s >= 0.5 && s < 0.7 * sh.s) { s = 0.7 * sh.s; lit = sh.lit; }   /* מרגריטה בתוך "פיצות אדומות" = פיצה */
          if (s >= 0.3 && !seen[p[0]]) { seen[p[0]] = 1; items.push({ id: p[0], name: p[1], s: s, lit: lit }); }
        });
      });
      (st.live || []).forEach(function (p) {                                   /* מוצר חדש שעוד לא באינדקס */
        if (seen[p._id]) { return; }
        var r = itemScore(forms, p.name);
        if (r.s >= 0.3) { seen[p._id] = 1; items.push({ id: p._id, name: p.name, s: r.s, lit: r.lit, live: true }); menuN++; }
      });
      items.sort(function (a, b) { return b.s - a.s; });
      var itemPts = 0;
      items.slice(0, W.itemN).forEach(function (it, i) { itemPts += (i === 0 ? W.first : W.more) * it.s; });
      var strong = items.filter(function (it) { return it.s >= 0.9; }).length;
      var share = menuN ? Math.min(1, (strong / menuN) * 5) : 0;               /* חלק מהתפריט = התמחות */
      var rel = W.name * nameS + W.cat * catS + W.sec * secS + itemPts + W.share * share;
      /* "חנות" (לא רק מוצר): שם/קטגוריה/קטגוריה בתפריט, מנה שהיא באמת המנה (≥0.9), או 3+ מנות של מושג קשור */
      var litStrong = items.filter(function (it) { return it.lit && it.s >= 0.9; }).length;
      var conStrong = items.filter(function (it) { return !it.lit && it.s >= 0.5; }).length;
      var evidence = nameS >= 0.75 || catS >= 0.75 || secLit || litStrong >= 1 || secCon || conStrong >= 3;
      var weak = items.some(function (it) { return it.lit && it.s >= 0.75; });   /* למקרה שאין אף חנות "חזקה" (rank מרפה) */
      var c = ctx || {};
      var final = rel - (c.km || 0) * W.km - (c.open === false ? W.closed : 0) - (c.accepting === false ? W.paused : 0);
      return { rel: Math.round(rel * 10) / 10, final: Math.round(final * 10) / 10, avail: c.open !== false && c.accepting !== false, store: evidence && rel >= W.storesMin, weak: weak, items: items, nameS: nameS, catS: catS, secS: secS, share: share };
    }
    /* כל החנויות יחד: אם אין אף חנות "חזקה" — חנויות עם מוצר מתאים (גם אם המילה לא ראשונה) נכנסות לטאב החנויות */
    function pickStores(rows) {
      var strong = rows.filter(function (r) { return r.store; });
      if (strong.length) { return strong; }
      return rows.filter(function (r) { return r.weak && r.rel >= 15; });
    }
    /* סדר: קודם מה שאפשר להזמין עכשיו (פתוח ומקבל הזמנות), ובתוך כל קבוצה לפי הציון (Wolt: סגורים למטה, לא מוסתרים) */
    function order(rows) {
      return rows.slice().sort(function (a, b) { return (b.avail ? 1 : 0) - (a.avail ? 1 : 0) || b.final - a.final; });
    }
    return { norm: norm, key: key, prepText: prepText, formScore: formScore, understand: understand, itemScore: itemScore, scoreStore: scoreStore,
      pickStores: pickStores, order: order, setVocab: setVocab, fromLatinKeyboard: fromLatinKeyboard, correct: correct, W: W, CON: CON };
  })();
  /* MH-SEARCH-CORE-END */

  var stats = { version: VERSION, fixes: 0, runs: 0, searches: 0, rewritten: 0, chips: 0, fallback: 0, timeouts: 0,
                index: 'none', indexStores: 0, extraCalls: 0, idFetches: 0, why: 0, solo: 0, allLinks: 0, catsFix: 0, errors: 0 };
  var INDEX_URL = 'https://raw.githubusercontent.com/davidebug10/maale-css/search-index/search-index.json';
  var T_JOB = 4000, T_CALL = 2500;      /* תקרת זמן: אחרי זה — התשובה המקורית של Hyperzod */
  var last = null, lastBy = {};          /* התוצאה האחרונה (לבדיקות); lastBy — לפי שאילתה: חישוב ישן שמסתיים אחרי החדש לא מוחק את "למה" */

  function app() { try { return document.getElementById('app').__vue_app__.config.globalProperties; } catch (e) { return null; } }
  function store() { var a = app(); return a && a.$store; }
  function timeout(p, ms) { return Promise.race([p, new Promise(function (r) { setTimeout(function () { r(null); }, ms); })]); }
  function heName(m) {
    var t = (m && m.language_translation) || [];
    for (var i = 0; i < t.length; i++) { if (t[i].key === 'name' && t[i].locale === 'he') { return t[i].value; } }
    return (m && m.name) || '';
  }
  function idOf(m) { return m && (m._id || m.merchant_id || m.id); }

  /* ---------- 1. האינדקס: כל התפריטים (נבנה פעמיים ביום ב-GitHub Actions, ענף search-index) ---------- */
  var IDX = null, idxP = null;
  function useIndex(j) {
    if (!j || !Array.isArray(j.stores) || !j.stores.length) { return null; }
    var names = [];
    j.stores.forEach(function (s) { names.push(s.name); (s.secs || []).forEach(function (x) { names.push(x[0]); (x[1] || []).forEach(function (p) { names.push(p[1]); }); }); });
    CORE.setVocab(names);
    IDX = j; stats.index = j.built || 'ok'; stats.indexStores = j.stores.length;
    return IDX;
  }
  function loadIndex() {
    if (idxP) { return idxP; }
    var o = window.__MH_SEARCH_INDEX__;                       /* בדיקות: אובייקט או כתובת */
    if (o && typeof o === 'object') { idxP = Promise.resolve(useIndex(o)); return idxP; }
    idxP = fetch(typeof o === 'string' ? o : INDEX_URL).then(function (r) { return r.ok ? r.json() : null; })
      .then(useIndex, function () { stats.index = 'failed'; return null; });
    return idxP;
  }

  /* ---------- 2. נתונים חיים ---------- */
  function homeMerchants() {
    var st = store(), h = st && st.state && st.state.homeData;
    return (h && [].concat(h.merchants || [], h.featured_merchants || [])) || [];
  }
  function catNames() {
    var st = store(), list = (st && st.getters && st.getters.getMerchantCategories) || [], map = {};
    (Array.isArray(list) ? list : []).forEach(function (c) { map[idOf(c)] = heName(c); });
    return map;
  }
  /* קריאה נוספת ל-API, עם אותן כותרות שהאפליקציה שלחה (X-Tenant וכו') */
  function call(base, params, headers) {
    stats.extraCalls++;
    var qs = Object.keys(params).map(function (k) {
      var v = params[k];
      return Array.isArray(v) ? v.map(function (x) { return encodeURIComponent(k + '[]') + '=' + encodeURIComponent(x); }).join('&') : encodeURIComponent(k) + '=' + encodeURIComponent(v);
    }).join('&');
    /* בלי Authorization: החיפוש ציבורי, ו-401 על טוקן ישן לא צריך לגעת בכלום */
    var h = {}; Object.keys(headers || {}).forEach(function (k) { if (!/apm|content-type|authorization/i.test(k)) { h[k] = headers[k]; } });
    return timeout(fetch(base + '?' + qs, { headers: h, credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }), T_CALL);
  }

  /* ---------- 3. המנוע ---------- */
  function compute(s, mRaw, pRaw, headers, depth, storesOnly) {   /* storesOnly: תשובת חנויות בלבד — בלי משיכת מוצרים לפי מזהה (נזרקת) */
    var api = s.origin + '/store/v1';
    function retryKeyboard(res) {
      var kb = !depth && !res && (CORE.fromLatinKeyboard(s.q) || CORE.correct(s.q));   /* מקלדת באנגלית, ואז שגיאת כתיב */
      if (!kb) { return res; }
      var s2 = Object.assign({}, s, { q: kb }), b2 = { location: [s.lat, s.lng], locale: s.locale || 'he', q: kb };
      return Promise.all([call(api + '/search', Object.assign({ search_type: 'merchant' }, b2), headers), call(api + '/search', Object.assign({ search_type: 'product' }, b2), headers)])
        .then(function (r) { return compute(s2, r[0], r[1], headers, 1, storesOnly); })
        .then(function (r2) { var o = lastBy[kb]; if (r2 && o) { last = lastBy[s.q] = Object.assign({}, o, { q: s.q, kb: kb }); } return r2; });
    }
    var forms = CORE.understand(s.q);
    var objs = {}, live = {}, prodById = {};
    function take(list, withProducts) {
      (Array.isArray(list) ? list : []).forEach(function (g) {
        var id = idOf(g); if (!id) { return; }
        if (!objs[id] || (withProducts && !objs[id].products)) { objs[id] = g; }
        if (withProducts) {
          var arr = live[id] || (live[id] = []);
          (g.products || []).forEach(function (p) { if (p && p._id && !prodById[p._id]) { prodById[p._id] = p; arr.push(p); } });
        }
      });
    }
    take(pRaw && pRaw.data, true);
    take(mRaw && mRaw.data, false);
    take(homeMerchants(), false);
    var base = { location: [s.lat, s.lng], locale: s.locale || 'he', search_type: 'product' };
    var more = [];
    if (pRaw && Array.isArray(pRaw.data) && pRaw.data.length >= 10) {     /* שאר העמודים של Hyperzod */
      [2, 3].forEach(function (pg) { more.push(call(api + '/search', Object.assign({}, base, { q: s.q, page: pg }), headers)); });
    }
    forms.filter(function (f) { return f.src === 'concept' && f.w >= 0.6; }).slice(0, 3).forEach(function (f) {   /* "איטלקי" → גם "פיצה", "פסטה" */
      more.push(call(api + '/search', Object.assign({}, base, { q: f.s }), headers));
    });
    return Promise.all(more).then(function (rs) {
      rs.forEach(function (r) { if (r && r.success) { take(r.data, true); } });
      var cats = catNames(), rows = [], inIdx = {};
      function row(id, st) {
        var o = objs[id];
        var r = CORE.scoreStore(forms, st, o ? { km: (+o.user_to_merchant_distance_meters || 0) / 1000, open: o.is_open !== false, accepting: o.is_accepting_orders !== false } : {});
        r.id = id; r.obj = o || null; r.name = st.name;
        return r;
      }
      ((IDX && IDX.stores) || []).forEach(function (st) {
        inIdx[st.id] = 1;
        rows.push(row(st.id, { name: st.name, cats: (st.cats || []).map(function (c) { return cats[c]; }).filter(Boolean), secs: st.secs, live: live[st.id] || [] }));
      });
      Object.keys(objs).forEach(function (id) {                            /* חנות חדשה שעוד לא באינדקס */
        if (inIdx[id]) { return; }
        var o = objs[id];
        rows.push(row(id, { name: heName(o), cats: (o.merchant_category_ids || []).map(function (c) { return cats[c]; }).filter(Boolean), secs: [], live: live[id] || [] }));
      });
      rows = rows.filter(function (r) { return r.rel > 0 && r.obj; });      /* בלי אובייקט חי = לא מגיעה ללקוח הזה */
      var stores = CORE.order(CORE.pickStores(rows));
      /* מוצרים: מה שאפשר להזמין עכשיו קודם (v3.2.0), ואז חזק (המילה היא המנה), ואז הציון */
      var groups = rows.map(function (r) {
        var items = r.items.filter(function (it) { return it.lit ? it.s >= 0.6 : it.s >= 0.5; });   /* 0.665 = מנה מתוך "פיצות אדומות" */
        return { r: r, items: items, strong: items.some(function (it) { return it.s >= 0.9; }) };
      }).filter(function (g) { return g.items.length; });
      groups.sort(function (a, b) { return (b.r.avail ? 1 : 0) - (a.r.avail ? 1 : 0) || (b.strong ? 1 : 0) - (a.strong ? 1 : 0) || b.r.final - a.r.final; });   /* v3.2.0: פתוח קודם */
      if (!stores.length && !groups.length) { return retryKeyboard(null); }  /* כלום — מקלדת באנגלית? ואם לא: Hyperzod (fuzzy) כגיבוי */
      /* מוצרים מהאינדקס שלא הגיעו בחיפוש של Hyperzod: מושכים אותם חיים לפי מזהה (מחיר ומלאי עדכניים) */
      var need = [];
      if (!storesOnly) groups.slice(0, 12).forEach(function (g) {
        var miss = g.items.slice(0, 6).filter(function (it) { return !prodById[it.id]; }).map(function (it) { return it.id; });
        if (miss.length) { need.push({ id: g.r.id, ids: miss }); }
      });
      return Promise.all(need.slice(0, 6).map(function (n) {
        stats.idFetches++;
        return call(api + '/catalog/products/listByIds', { merchant_id: n.id, ids: n.ids }, headers).then(function (r) {
          var list = (r && (Array.isArray(r.data) ? r.data : r.data && r.data.data)) || [];
          list.forEach(function (p) { if (p && p._id && p.status !== false) { prodById[p._id] = p; } });
        });
      })).then(function () {
        var outGroups = [];
        groups.forEach(function (g) {
          var prods = [];
          g.items.forEach(function (it) { var p = prodById[it.id]; if (p && prods.length < 6 && prods.indexOf(p) < 0) { prods.push(p); } });
          if (!prods.length) { return; }
          var o = Object.assign({}, g.r.obj); o.products = prods;
          /* v3.1.0: יותר התאמות של המילה עצמה ממה שמוצג → "כל התוצאות" של Hyperzod (החיפוש בחנות, הלחיצה — click למטה) */
          o.is_paginated = g.items.filter(function (it) { return it.lit; }).length > prods.length;
          outGroups.push(o);
        });
        var outStores = stores.map(function (r) { var o = Object.assign({}, r.obj); delete o.products; return o; });
        last = lastBy[s.q] = { q: s.q, at: Date.now(), forms: forms.map(function (f) { return f.s + (f.w < 1 ? '·' + f.w : ''); }),
          stores: stores.map(function (r) { return { id: r.id, slug: r.obj.slug, name: r.name, rel: r.rel, final: r.final, avail: r.avail,
            items: r.items.filter(function (it) { return it.lit ? it.s >= 0.6 : it.s >= 0.5; }).slice(0, 12).map(function (it) { return it.name; }) }; }),
          groups: outGroups.map(function (o) { return { slug: o.slug, n: o.products.length, more: o.is_paginated }; }) };
        return {
          merchants: Object.assign({}, mRaw || { success: true }, { success: true, data: outStores }),
          products: Object.assign({}, pRaw || { success: true }, { success: true, data: outGroups })
        };
      });
    });
  }

  /* שתי הבקשות (חנויות + מוצרים) יוצאות יחד — עבודה אחת לשתיהן */
  var jobs = {}, sends = {};   /* sends: מה יצא לכל חיפוש — זוג אמיתי יוצא באותו רגע (getSearch), הרבה לפני התשובה */
  var mine = {}, shown = {};     /* מוצרים עמוד 1: האם Hyperzod קיבלה את שלנו (אז עמוד 2+ ריק) — לא "האם החישוב הסתיים". shown — לפי שאילתה */
  function job(s, headers) {
    var k = s.q + '|' + s.lat + '|' + s.lng, j = jobs[k];
    if (j && Date.now() - j.t < 15000) { return j; }
    var rm, rp, pm = new Promise(function (r) { rm = r; }), pp = new Promise(function (r) { rp = r; });
    j = jobs[k] = { t: Date.now(), m: rm, p: rp, done: false };
    stats.searches++;
    j.result = Promise.all([timeout(pm, 2500), timeout(pp, 2500), timeout(loadIndex(), 2500)])
      .then(function (a) { return compute(s, a[0], a[1], headers); })
      .then(function (r) { j.done = !!r; j.settled = true; if (!r) { stats.fallback++; } return r; },
            function (e) { j.settled = true; stats.errors++; console.warn('[MH Search]', e); return null; });
    return j;
  }

  /* ---------- 4. XHR: לפני ש-Hyperzod קוראת את התשובה ---------- */
  function parseSearch(url) {
    var u; try { u = new URL(url, location.href); } catch (e) { return null; }
    if (!/\/store\/v1\/search\/?$/.test(u.pathname)) { return null; }
    var p = u.searchParams, type = p.get('search_type'), q = (p.get('q') || '').trim();
    if ((type !== 'merchant' && type !== 'product') || q.length < 2) { return null; }
    /* מיון/סינון מהצ'יפים: sort_by[0][key]=average_rating&sort_by[0][value]=desc&filters[1][key]=accepted_order_types&filters[1][value][0]=delivery */
    var sort = [], filters = [];
    p.forEach(function (v, k) {
      var m = /^sort_by\[(\d+)\]\[(key|value)\]$/.exec(k);
      if (m) { (sort[m[1]] = sort[m[1]] || {})[m[2]] = v; return; }
      m = /^filters\[(\d+)\]\[(key|value)\](\[\d+\])?$/.exec(k);
      if (m) { var f = filters[m[1]] = filters[m[1]] || { values: [] }; if (m[2] === 'key') { f.key = v; } else { f.values.push(v); } }
    });
    sort = sort.filter(Boolean); filters = filters.filter(Boolean);
    var loc = p.getAll('location[]');
    return { type: type, q: q, lat: loc[0], lng: loc[1], locale: p.get('locale'), page: +(p.get('page') || 1), origin: u.origin,
      filtered: !!(sort.length || filters.length), sort: sort, filters: filters };
  }
  try {
    var XP = XMLHttpRequest.prototype, _open = XP.open, _send = XP.send, _set = XP.setRequestHeader;
    var RT = Object.getOwnPropertyDescriptor(XP, 'responseText');
    XP.open = function (m, url) {
      try { this.__mhs = String(m).toUpperCase() === 'GET' ? parseSearch(url) : null; if (this.__mhs) { this.__mhsH = {}; } } catch (e) { this.__mhs = null; }
      return _open.apply(this, arguments);
    };
    XP.setRequestHeader = function (k, v) { try { if (this.__mhsH) { this.__mhsH[k] = v; } } catch (e) {} return _set.apply(this, arguments); };
    XP.send = function () {
      var x = this, s = x.__mhs;
      if (s) { try { hook(x, s); } catch (e) { stats.errors++; } }
      return _send.apply(this, arguments);
    };
  } catch (e) { console.warn('[MH Search] XHR hook disabled:', e); }
  /* הלקוח בחר מיון/סינון: אותה רלוונטיות שלנו, ועליה הסינון והמיון שלו (Hyperzod לבד מחפשת רק בשם החנות) */
  function applyChips(s, out) {
    var list = (out && out.merchants && out.merchants.data) || [];
    s.filters.forEach(function (f) {
      if (f.key === 'minimum_rating') { list = list.filter(function (m) { return (+m.average_rating || 0) >= (+f.values[0] || 0); }); }
      else if (f.key === 'accepted_order_types') { list = list.filter(function (m) { return (m.accepted_order_types || []).some(function (t) { return f.values.indexOf(t) >= 0; }); }); }
      else if (f.key === 'merchant_category_ids') { list = list.filter(function (m) { return (m.merchant_category_ids || []).some(function (c) { return f.values.indexOf(c) >= 0; }); }); }
    });
    s.sort.forEach(function (o) {
      if (o.key === 'average_rating') { list = list.slice().sort(function (a, b) { return (+b.average_rating || 0) - (+a.average_rating || 0); }); }
      else if (o.key === 'distance_haversine') { list = list.slice().sort(function (a, b) { return (+a.user_to_merchant_distance_meters || 0) - (+b.user_to_merchant_distance_meters || 0); }); }
    });
    return Object.assign({}, out.merchants, { data: list });
  }
  function hook(x, s) {
    var end = x.onloadend;                                   /* axios מגדיר onloadend לפני send */
    if (typeof end !== 'function') { return; }
    if (s.page === 1) {
      var gk = s.q + '|' + s.lat + '|' + s.lng, g = sends[gk];
      if (!g || Date.now() - g.t > 1500) { g = sends[gk] = { t: Date.now() }; }
      g[s.type + (s.filtered ? 'F' : '')] = 1; x.__mhsG = g;
    }
    x.onloadend = function () {
      var self = this, args = arguments, called = false, key = s.q + '|' + s.lat + '|' + s.lng;
      function finish(out) {
        if (called) { return; } called = true;
        if (s.type === 'product' && s.page === 1) { mine[key] = !!out; shown[s.q] = !!out; }
        if (out) {
          try {
            var txt = JSON.stringify(out);
            Object.defineProperty(x, 'responseText', { configurable: true, get: function () { return txt; } });
            Object.defineProperty(x, 'response', { configurable: true, get: function () { return x.responseType === 'json' ? out : txt; } });
            stats.rewritten++;
          } catch (e) { stats.errors++; }
        }
        end.apply(self, args);
      }
      try {
        var raw = RT.get.call(x), j = null;
        if (x.status !== 200 || !raw) { return finish(null); }
        try { j = JSON.parse(raw); } catch (e) { return finish(null); }
        if (s.type === 'product' && s.page > 1) {           /* עמוד 1 שלנו כבר מכיל הכל; אם הוצג המקור (timeout) — גם עמוד 2 שלו */
          return finish(mine[key] ? Object.assign({}, j, { data: [] }) : null);
        }
        /* בלי זוג: searchMerchantsWithFilters (חלון הסינון, "ניקוי", סינון) שולחת רק חנויות; כשסינון פעיל, חיפוש חדש שולח את
           המוצרים לבד. עד 4.11 חיכינו 2.5 שנ' לזוג שלא בא, ואז נגמר הזמן → הרשימה הגולמית (5 חנויות → 1) */
        var g = x.__mhsG, old = jobs[key], fresh = !s.filtered && old && old.done && Date.now() - old.t < 15000;
        if (s.filtered || !(fresh || (g && g.merchant && g.product))) {
          if (s.filtered && s.type !== 'merchant') { return finish(null); }
          if (s.filtered) { stats.chips++; } else { stats.solo++; }
          return timeout(loadIndex(), 2500).then(function () { return timeout(compute(s, s.type === 'merchant' ? j : null, s.type === 'product' ? j : null, x.__mhsH, 0, s.type === 'merchant'), T_JOB); })
            .then(function (r) { finish(r ? (s.type === 'merchant' ? applyChips(s, r) : r.products) : null); }, function () { finish(null); });
        }
        var jb = job(s, x.__mhsH);
        if (s.type === 'merchant') { jb.m(j); } else { jb.p(j); }
        timeout(jb.result, T_JOB).then(function (r) {
          if (!jb.settled) { stats.timeouts++; }
          finish(r ? (s.type === 'merchant' ? r.merchants : r.products) : null);
        }, function () { finish(null); });
      } catch (e) { stats.errors++; finish(null); }
    };
  }

  /* ---------- 5. רכיב הדף של Hyperzod (multi-search-page, מ-3.11): resultView 'all'|'products'|'merchants' במקום tab ----------
     "חנויות קודם" — ב-CSS (חלק 26ב §5: order), כי בתצוגת "הכול" שני הסקשנים מוצגים יחד. מחפשים את הרכיב בעץ רק כשאין עותק חי. */
  var comp = null;
  function searchComp() {
    if (comp && comp.$ && !comp.$.isUnmounted) { return comp; }
    comp = null;
    var el = document.getElementById('app');
    if (!el || !el._vnode) { return null; }
    (function node(v, d) {
      if (!v || comp || d > 300) { return; }
      if (v.component) {
        try { var p = v.component.proxy; if (p && typeof p.setResultView === 'function' && 'resultView' in p && Array.isArray(p.merchants)) { comp = p; return; } } catch (e) {}
        node(v.component.subTree, d + 1);
      }
      if (v.suspense && v.suspense.activeBranch) { node(v.suspense.activeBranch, d + 1); }
      if (Array.isArray(v.children)) { for (var i = 0; i < v.children.length && !comp; i++) { node(v.children[i], d + 1); } }
    })(el._vnode, 0);
    return comp;
  }

  /* ---------- 6. מונים בגלולות + שורת "למה" בכרטיסי החנויות + טקסטים ---------- */
  var MAP = [
    [/(\d+)\s*mins?\b/g, '$1 דק׳'],
    [/\bmins?\b/g, 'דק׳'],
    [/קילומטר/g, 'ק״מ'],
    [/^(\s*)1 תוצאות(\s*)$/, '$1תוצאה אחת$2'],          /* Hyperzod: replace(/s$/) ליחיד — בעברית לא עובד */
    [/^\s*דֵרוּג\s*$/, 'דירוג'],                                /* צ'יפ הדירוג — בניקוד (כמו "כֹּל" בגלולות, שמצוירות ב-CSS) */
    [/No merchants found\.?/g, 'לא נמצאו חנויות'],
    [/No products found\.?/g, 'לא נמצאו מוצרים'],
    [/No results found\.?/g, 'לא מצאנו תוצאות. נסו מילה אחרת'],
    [/^\s*(Too Many Attempts|HTTP Request not found|Server Error)\.?\s*$/, 'משהו השתבש. נסו שוב בעוד רגע']   /* הודעת שגיאה של ה-API (h6 של Hyperzod) */
  ];
  function fixText(node) {
    var t = node.nodeValue; if (!t) { return; }
    var n = t;
    for (var i = 0; i < MAP.length; i++) { n = n.replace(MAP[i][0], MAP[i][1]); }
    if (n !== t) { node.nodeValue = n; stats.fixes++; }
  }
  function walk(root) { var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); var n; while ((n = w.nextNode())) { fixText(n); } }
  function why(it) {                                        /* { names, more } — "ועוד N" ב-::after (data-more), לא נחתך */
    var n = it.items.length;
    return { names: it.items.slice(0, 2).join(' · '), more: n > 2 ? ' · ועוד ' + (n - 2) : '' };
  }
  function attr(el, a, v) { if (el && el.getAttribute(a) !== v) { if (v == null) { el.removeAttribute(a); } else { el.setAttribute(a, v); } } }
  /* v3.2.0: עסק סגור / שלא מקבל הזמנות → נוסח קצר כמו בכרטיסי דף הבית; פתוח → null */
  var DAYTOK = { sunday: 'ראשון', monday: 'שני', tuesday: 'שלישי', wednesday: 'רביעי', thursday: 'חמישי', friday: 'שישי', saturday: 'שבת' };
  function closedWhen(m) {
    if (!m || (m.is_open !== false && m.is_accepting_orders !== false)) { return null; }
    if (m.is_open !== false) { return 'לא מקבל הזמנות כרגע'; }
    var c = String(m.comment || ''), d = /\{(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\}/.exec(c), t = /(\d{1,2}:\d{2})/.exec(c), st = null;
    try { st = d && t && window.MH_COLLECTIONS && window.MH_COLLECTIONS.status(DAYTOK[d[1]] + ' ' + t[1]); } catch (e) { st = null; }
    return st && st.state === 'closed' ? 'נפתח ' + (st.day === 'מוצ״ש' ? 'במוצ״ש ' : st.day ? st.day + ' ' : '') + st.time : 'סגור כרגע';
  }
  /* "כל התוצאות" של קבוצת מנות → החיפוש בחנות (Hyperzod: merchant-search, הדף קורא את q בעצמו) */
  function moreTo(a, q) {
    var m = /\/m\/([^/]+)\/([^/?#]+)\/search/.exec(a.getAttribute('href') || '');
    try { return m ? { name: 'merchant-search', params: { slug: decodeURIComponent(m[1]), id: m[2] }, query: { q: q } } : null; } catch (e) { return null; }
  }
  var lastQ = null;
  function sync() {
    var main = document.getElementById('MultiVendorSearch');
    if (!main) { comp = null; lastQ = null; return; }
    stats.runs++;
    /* v3.1.0 (5ב): בלי דף הבית getMerchantCategories = null וכרטיסי החנויות של Hyperzod נופלים בציור */
    var st = store(); if (st && st.getters && st.getters.getMerchantCategories == null) { st.commit('setMerchantCategories', []); stats.catsFix++; }
    var p = searchComp();
    /* v3.1.0 (5א): הכתובת של "כל התוצאות" — עם המילה עצמה (פתיחה בלשונית חדשה); הלחיצה — ב-click למטה */
    var R = app() && app().$router, q0 = p ? String(p.searchedText || '').trim() : '', mores = main.querySelectorAll('.search-group__more');
    for (var mi = 0; R && q0 && mi < mores.length; mi++) { var to = moreTo(mores[mi], q0); if (to) { attr(mores[mi], 'href', R.resolve(to).href); } }
    /* שורת המידע של קבוצה (הזמן מוסתר ב-CSS; "קילומטר"), המונים, "אין תוצאות", המרחק בכרטיס חנות, צ'יפ הדירוג */
    var texts = main.querySelectorAll('.search-group__meta, .search-result-count, .scheme-global-search-results h6, #merchantDistance, .scheme-global-search-filter .tw-truncate');
    for (var i = 0; i < texts.length; i++) { walk(texts[i]); }
    /* v3.2.0 (6): קבוצה של עסק סגור — מסמנים; העסק מ-products של Hyperzod באותו סדר, ורק כשהשם תואם לכותרת */
    var gEls = main.querySelectorAll('.search-group'), gData = p && Array.isArray(p.products) ? p.products : [];
    for (var gi = 0; gi < gEls.length; gi++) {
      var gm = gData[gi], gt = gEls[gi].querySelector('.search-group__title'), when = null;
      if (gm && gt && heName(gm).trim() === gt.textContent.trim()) { when = closedWhen(gm); }
      attr(gEls[gi], 'data-mh-closed', when ? '' : null); attr(gEls[gi].querySelector('.search-group__meta'), 'data-mh-when', when);
    }
    var ratings = main.querySelectorAll('.search-group__rating');
    for (var j = 0; j < ratings.length; j++) {
      var un = /לא מדורג|not rated/i.test(ratings[j].textContent);
      if (ratings[j].classList.contains('mh-unrated') !== un) { ratings[j].classList.toggle('mh-unrated', un); }
    }
    /* תוויות נגישות (VoiceOver) — אצל Hyperzod באנגלית */
    attr(main.querySelector('.scheme-global-search-back-btn'), 'aria-label', 'חזרה');
    attr(main.querySelector('.v-field__append-inner img.search-input-icon:not(.spinning)'), 'alt', 'ניקוי');
    attr(main.querySelector('.v-field__append-inner img.search-input-icon.spinning'), 'alt', 'טוען');
    attr(main.querySelector('.tab-item-merchant .search-result-section__header .scheme-global-search-see-all'), 'aria-label', 'צפה בכל החנויות');
    var rms = main.querySelectorAll('.scheme-global-search-recent-remove');
    for (var r = 0; r < rms.length; r++) { attr(rms[r], 'aria-label', 'הסרה'); }
    if (p) {                                                /* מונים: "חנויות 4" / "מוצרים 12" (ב"הכול" — בלי) */
      var nm = Array.isArray(p.merchants) ? p.merchants.length : 0;
      var np = Array.isArray(p.products) ? p.products.reduce(function (a, g) { return a + ((g && g.products) || []).length; }, 0) : 0;
      var tm = main.querySelector('#search-merchants-tab'), tp = main.querySelector('#search-products-tab');
      if (tm && tm.getAttribute('data-mh-n') !== String(nm)) { tm.setAttribute('data-mh-n', nm); }
      if (tp && tp.getAttribute('data-mh-n') !== String(np)) { tp.setAttribute('data-mh-n', np); }
    }
    /* שורת "למה" — לפי data-merchant-id (ב"הכול" רק 6 כרטיסים, אז לא לפי הסדר) */
    var sq = p ? String(p.searchedText || '').trim() : '', L = lastBy[sq] || null, ok = L && p && sq === L.q, byId = {};   /* Hyperzod: רק trimStart (רווח אחרי הצעת מקלדת) */
    /* חיפוש חדש — מלמעלה (Hyperzod משאירה את הגלילה של החיפוש הקודם; הגלולות נשארו מתחת לראש) */
    if (p && lastQ !== null && sq && sq !== lastQ) { var ov = main.closest('.home-route-overlay'); if (ov) { ov.scrollTop = 0; } main.scrollTop = 0; }
    if (p && sq) { lastQ = sq; }
    /* "36+ תוצאות": Hyperzod מוסיפה + כשיש 10 קבוצות; עמוד 1 שלנו מכיל הכל (עמוד 2 = ריק) — וב-RTL זה נראה "+36" */
    if (ok && shown[sq]) {
      var pc = main.querySelector('.tab-item-product .search-result-count'), cn = pc ? pc.childNodes : [];
      for (var t = 0; t < cn.length; t++) { if (cn[t].nodeType === 3 && /^\s*\d+\+/.test(cn[t].nodeValue)) { cn[t].nodeValue = cn[t].nodeValue.replace(/^(\s*\d+)\+/, '$1'); } }
    }
    /* "צפה בהכל" למוצרים ב"הכול": Hyperzod מציגה שם 3 קבוצות ראשונות בלי המשך (רק דרך הגלולות למעלה) */
    var ph = main.querySelector('.tab-item-product .search-result-section__header'), more = ph && ph.querySelector('.mh-see-all-products');
    var showMore = !!(ph && p && p.resultView === 'all' && Array.isArray(p.products) && p.products.length > 3);
    if (showMore && !more) {
      more = document.createElement('button'); more.type = 'button'; more.className = 'scheme-global-search-see-all mh-see-all-products';
      more.setAttribute('aria-label', 'צפה בכל המוצרים');
      more.innerHTML = 'צפה בהכל<i class="v-icon notranslate" aria-hidden="true" style="font-size:18px;height:18px;width:18px"><svg class="v-icon__svg" viewBox="0 0 24 24"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"></path></svg></i>';   /* כמו "צפה בהכל" של החנויות */
      more.addEventListener('click', function () { var c = searchComp(); if (c) { c.setResultView('products'); } });
      ph.appendChild(more);
    } else if (!showMore && more) { more.remove(); }
    if (ok) { L.stores.forEach(function (s) { byId[s.id] = s; }); }
    var cards = main.querySelectorAll('.tab-item-merchant [data-merchant-id]');
    for (var c = 0; c < cards.length; c++) {
      var title = cards[c].querySelector('.merchant-card-title'), host = title && title.parentElement;
      if (!host) { continue; }
      var line = host.querySelector('.mh-why'), it = ok && byId[cards[c].getAttribute('data-merchant-id')], w = it && it.items.length ? why(it) : null;
      if (!w) { if (line) { line.remove(); } continue; }
      if (!line) { line = document.createElement('div'); line.className = 'mh-why'; line.appendChild(document.createElement('span')); title.insertAdjacentElement('afterend', line); }
      if (line.firstChild.textContent !== w.names) { line.firstChild.textContent = w.names; stats.why++; }
      attr(line, 'data-more', w.more);
    }
    /* הוקלד במקלדת באנגלית: "הצגנו תוצאות עבור: פיצה" (מתחת לגלולות; הסדר — חלק 26ב §5) */
    var note = main.querySelector('#mh-search-note'), kbq = ok && L.kb, pills = main.querySelector('.search-result-pills');
    if (kbq && pills) {
      if (!note) { note = document.createElement('div'); note.id = 'mh-search-note'; pills.insertAdjacentElement('afterend', note); }
      var nt = 'הצגנו תוצאות עבור: ' + kbq;
      if (note.textContent !== nt) { note.textContent = nt; }
    } else if (note) { note.remove(); }
  }
  var pending = false;
  function schedule() {
    if (pending) { return; } pending = true;
    setTimeout(function () { pending = false; try { sync(); } catch (e) { stats.errors++; } }, 60);
  }
  try {
    new MutationObserver(schedule).observe(document.documentElement, { subtree: true, childList: true, characterData: true });
    schedule();
    /* גלולה / "צפה בהכל": Hyperzod גוללת לתוצאות רק כשהן מעל המסך (top < 0) — כשהן מתחת לראש הדביק (גלילה קטנה) הגלולות נשארו
       מוסתרות. scroll-margin-top (26ב §5) מניח אותן מתחת לראש. במחשב אין ראש דביק — לא קורה כלום */
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('#MultiVendorSearch .search-result-section__header .scheme-global-search-see-all, #MultiVendorSearch .search-result-pill');
      if (!b) { return; }
      setTimeout(function () {
        try {
          var m = document.getElementById('MultiVendorSearch'), res = m && m.querySelector('.scheme-global-search-results'), h = m && m.querySelector('.scheme-global-search-mobile-header');
          if (res && h && h.offsetHeight && res.getBoundingClientRect().top < h.getBoundingClientRect().bottom - 1) { res.scrollIntoView({ block: 'start' }); }
        } catch (x) {}
      }, 80);
    }, true);
    /* v3.1.0 (5א): "כל התוצאות" — הקישור של Hyperzod מקודד את המילה פעמיים; כאן אותו יעד עם המילה עצמה */
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('#MultiVendorSearch .search-group__more');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) { return; }
      var c = searchComp(), q = c ? String(c.searchedText || '').trim() : '', to = q && moreTo(a, q), R = app() && app().$router;
      if (!to || !R) { return; }                                             /* נכשל-פתוח: הקישור של Hyperzod */
      e.preventDefault(); e.stopPropagation(); stats.allLinks++;
      R.push(to).catch(function () {});
    }, true);
    /* האינדקס (~25KB) נטען בזמן מת, כדי שהחיפוש הראשון לא יחכה לו */
    setTimeout(function () { (window.requestIdleCallback || function (f) { setTimeout(f, 1); })(function () { loadIndex(); }); }, 2500);
  } catch (e) { console.warn('[MH Search] disabled:', e); }

  window.MH_SEARCH = {
    version: VERSION, sync: sync, core: CORE,
    index: loadIndex,                                        /* האינדקס (Promise, הורדה אחת לכל הדף) — גם להירו של דף הבית (מספר העסקים והמנות) */
    last: function () { return last; },
    stats: function () { return Object.assign({}, stats); },
    /* MH_SEARCH.explain('פלאפל') — הדירוג מהאינדקס בלבד (בלי מרחק/פתוח), לבדיקה */
    explain: function (q) {
      return loadIndex().then(function () {
        var forms = CORE.understand(q);
        return ((IDX && IDX.stores) || []).map(function (st) { var r = CORE.scoreStore(forms, { name: st.name, secs: st.secs }, {}); return { slug: st.slug, rel: r.rel, store: r.store, items: r.items.slice(0, 3).map(function (i) { return i.name; }) }; })
          .filter(function (r) { return r.rel > 0; }).sort(function (a, b) { return b.rel - a.rel; });
      });
    }
  };
  /* mh-search-v3 */
})();

/* ============================================================
   אופציות בפופאפ המוצר — MH Options  |  v1.3.0 | 2026-11-28 (v1.0.0: 7.9; v1.1.0: 5.11; v1.2.0: 17.11)
   מסמן mh-opt-on על שורת אופציה (.v-list-item) שהרדיו/צ'קבוקס שלה מסומן. הסיבה: Safari ב-iOS לא
   מרענן :has(input:checked) כש-Vue מחליף את הבחירה — המסגרת האדומה נשארה על אופציה אחת והנקודה
   על אחרת. ה-CSS (חלק 22ט ב-global-cdn.css) נשען על המחלקה הזאת ועל .v-selection-control--dirty.
   v1.1.0 (כרטיסי אופציה עם תמונה, חלק 68): גם בכרטיסים שבשורה הנגללת (.simple-slider, גם בדף המוצר), ו"שם (מרכיבים)"
   בכרטיס → השם בצומת הטקסט של Vue + span.mh-opt-sub למרכיבים. Vue מעדכן את צומת הטקסט רק כשהשם משתנה (מפתח לפי אינדקס —
   כרטיס שמוחזר לאופציה אחרת): אז הטקסט שונה מ-data-mh-name → מוחקים את ה-span ומפצלים מחדש.
   v1.2.0 (דוד 17.11: "לפעמים מצליחים ללחוץ על שתיים ביחד"): נבחר = רק המחלקה של Vuetify (v-selection-control--dirty),
   לא input:checked. Hyperzod שמה @click.prevent על העיגול: Vue מסמן את החדשה בזמן הלחיצה, ואחרי שהלחיצה "בוטלה" הדפדפן
   מחזיר את ה-checked לאפשרות הקודמת — אחרי נגיעה בעיגול הקודמת נשארה אדומה ליד החדשה (בעגלה — רק החדשה), ובצ'קבוקס
   תוספת שבוטלה נשארה מסומנת. המחלקה של Vuetify = הבחירה של Hyperzod = מה שנכנס לעגלה (כמו ב-MH OptLimit).
   v1.3.0 (28.11, maale-ops — המבקרים של מילק):
     - מוצר במשקל (המוסכמה של maale-ops: בתיאור "המחיר לק״ג…"): בקבוצת חובה של בחירה אחת בשם "משקל"/"כמות" Hyperzod כותבת
       תוספת ("1 ק״ג +₪6.45", ובאפשרות הבסיס כלום). כאן — המחיר הסופי של כל אפשרות, באותו חישוב כמו הכפתור
       (sharedUpdatePrice: אפשרות×כמות + מחיר×כמות, toFixed(2); כאן כמות 1). תצוגה בלבד: data-mh-total על עמודת הטקסט, הטקסט ב-CSS
       (חלק 22ט §9). האפשרות לפי השם שלה בנתוני המוצר (state.Product.addItem), לא לפי מיקום.
     - קבוצה של 11–15 אפשרויות: Hyperzod מציגה 10 ומקפלת את השאר מאחורי "להראות יותר" (filterList = slice(0,10)) — במילק 3 פעמים
       באותו חלון ("מבצע 3 שוקולדים"). כאן: לחיצה אחת על הכפתור של Hyperzod עצמה, ורק כשכל האפשרויות על המסך — data-mh-allopts מסתיר
       אותו (CSS). מעל 15 — כמו היום. לא בחלון של פיצה (רבעים/חצאים — לגלגל יש פתיחה משלו, ושתי לחיצות היו מקפלות בחזרה).
     - בחירה מראש של משקל הבסיס — שינוי התנהגות בצ'ק-אאוט, דוד אישר 29.11 ("מאשר הכל"): PRESELECT=true. Hyperzod עצמה מסמנת מראש אפשרות
       עם selected=true (RadioList.created) — על setAddItem של מוצר במשקל, אפשרות הבסיס (הראשונה, מחיר 0) מקבלת selected=true.
       ובקבוצת משקל נגיעה באפשרות שכבר נבחרה לא מבטלת אותה (keep): ב-Hyperzod נגיעה שנייה מבטלת (RadioList.select: selected===e →
       null) — עם הבחירה מראש, הנגיעה הטבעית הראשונה על "500 גרם" ביטלה אותה ו"הוספה" נעצרה על שדה חובה (נמצא בבדיקה 29.11).
       עריכת פריט מהעגלה: Hyperzod מסמנת את מה שנבחר (selected=true) — הבחירה מראש לא נכנסת, ואם הדגל שלנו נשאר על הבסיס,
       האחרונה ברשימה גוברת ב-created (הבסיס תמיד ראשון).
   נכשל-פתוח: בלי הבלוק הזה ה-CSS עדיין עובד לפי המחלקה של Vuetify. בדיקה: window.MH_OPTIONS.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_OPTIONS__) { return; }
  window.__MH_OPTIONS__ = true;
  var VERSION = '1.3.0';
  var PRESELECT = true;   /* דוד אישר 29.11 — מה נבחר אוטומטית בצ'ק-אאוט; false = כמו לפני */
  var MAX_ALL = 15, WEIGHT = /המחיר לק״ג/, WGROUP = /^(משקל|כמות)$/, PIZZA = /\((הכל|הכול|חצי|רבע)/;
  var stats = { version: VERSION, syncs: 0, marked: 0, split: 0, totals: 0, expanded: 0, preselected: 0, kept: 0, errors: 0 };
  function store() { try { return document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  function isWeightGroup(it, g) {
    return !!(it && g && WEIGHT.test(it.description || '') && g.selection_type === 'single' && g.is_required && WGROUP.test(String(g.option_name || '').trim()));
  }
  function attr(el, a, v) { if (v) { if (el.getAttribute(a) !== v) { el.setAttribute(a, v); return 1; } } else if (el.hasAttribute(a)) { el.removeAttribute(a); } return 0; }
  /* v1.3.0: המחיר הסופי בקבוצת משקל + פתיחת קבוצה של 11–15 */
  function extras() {
    var st = store(), it = st && st.state.Product && st.state.Product.addItem, groups = (it && it.product_options) || [];
    var pizza = groups.some(function (g) { return (g.options || []).some(function (o) { return PIZZA.test(o.name || ''); }); });
    var hs = document.querySelectorAll('.product-popup .addon-heading');
    for (var i = 0; i < hs.length; i++) {
      var root = hs[i].parentElement, h2 = hs[i].querySelector('h2'), t = h2 && h2.firstChild;
      var name = t && t.nodeType === 3 ? t.nodeValue.trim() : '';
      var g = null;
      for (var k = 0; k < groups.length; k++) { if (String(groups[k].option_name || '').trim() === name) { g = groups[k]; break; } }
      var card = root.querySelector(':scope > .scheme-product-options-card');
      if (!card) { continue; }
      var wg = isWeightGroup(it, g), cols = card.querySelectorAll('.v-list-item .tw-w-full');
      for (var c = 0; c < cols.length; c++) {
        var ti = cols[c].querySelector('.v-list-item-title'), o = null;
        for (var j = 0; wg && ti && j < g.options.length; j++) { if (String(g.options[j].name || '').trim() === ti.textContent.trim()) { o = g.options[j]; break; } }
        /* כמו Hyperzod: אפשרות + מחיר (באותו סדר — חיבור של שברים) */
        stats.totals += attr(cols[c], 'data-mh-total', o ? '₪' + ((+o.price_sell || 0) + (+it.price || 0)).toFixed(2) : '');
      }
      var btn = card.querySelector('button.text-primary.tw-ms-3'), n = g && g.options ? g.options.length : 0;
      var rows = card.querySelectorAll('.v-list-item').length, sig = (it && it._id) + '|' + name;
      if (btn && !pizza && n > 10 && n <= MAX_ALL && rows === 10 && root.__mhAll !== sig) { root.__mhAll = sig; btn.click(); stats.expanded++; }
      attr(root, 'data-mh-allopts', root.__mhAll === sig && rows >= n && n > 10 ? '1' : '');   /* הכפתור נעלם רק כשכל האפשרויות על המסך */
    }
  }
  function hook() {
    var st = store();
    if (!st || typeof st.subscribe !== 'function') { return false; }
    if (st.__mhOptPre) { return true; }
    st.__mhOptPre = true;
    st.subscribe(function (m) {
      try {
        var p = m && /(^|\/)setAddItem$/.test(m.type || '') && m.payload;
        if (!p || typeof p !== 'object') { return; }
        (p.product_options || []).forEach(function (g) {
          var b = isWeightGroup(p, g) && g.options && g.options[0];
          if (b && !(+b.price_sell) && !g.options.some(function (x) { return x.selected; })) { b.selected = true; stats.preselected++; }
        });
      } catch (e) { stats.errors++; }
    });
    return true;
  }
  /* קבוצת משקל (השורות עם data-mh-total): נגיעה בשורה שכבר נבחרה — לא מגיעה ל-Hyperzod (שהייתה מבטלת אותה) */
  function keep(e) {
    var row = e.target && e.target.closest ? e.target.closest('.product-popup .scheme-product-options-card .v-list-item') : null;
    if (row && row.querySelector('.tw-w-full[data-mh-total]') && row.querySelector('.v-selection-control--dirty')) { e.stopPropagation(); e.preventDefault(); stats.kept++; }
  }
  function split() {
    var ts = document.querySelectorAll('.scheme-product-options-card .simple-slider .v-list-item-title');
    for (var i = 0; i < ts.length; i++) {
      var t = ts[i], n = t.firstChild, sub = t.querySelector('.mh-opt-sub');
      if (!n || n.nodeType !== 3) { continue; }
      if (sub && n.nodeValue === t.getAttribute('data-mh-name')) { continue; }   /* כבר מפוצל, ו-Vue לא החליף את השם */
      if (sub) { sub.remove(); }
      var m = /^\s*([^()]+?)\s*\(([^()]+)\)\s*$/.exec(n.nodeValue);
      if (!m) { t.removeAttribute('data-mh-name'); continue; }
      n.nodeValue = m[1];
      t.setAttribute('data-mh-name', m[1]);
      sub = document.createElement('span'); sub.className = 'mh-opt-sub'; sub.textContent = m[2];
      t.appendChild(sub); stats.split++;
    }
  }
  function sync() {
    try { split(); } catch (e) { /* נכשל-פתוח: השם המלא נשאר */ }
    try { extras(); } catch (e) { stats.errors++; }
    var rows = document.querySelectorAll('.product-popup .scheme-product-options-card .v-list-item, .scheme-product-options-card .simple-slider .v-list-item');
    var n = 0;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var on = !!r.querySelector('.v-selection-control--dirty');   /* v1.2.0: לא input:checked — ראו למעלה */
      if (r.classList.contains('mh-opt-on') !== on) r.classList.toggle('mh-opt-on', on);
      if (on) n++;
    }
    stats.syncs++; stats.marked = n;
    return rows.length;
  }
  var pending = false;
  function schedule() {
    if (pending) return; pending = true;
    setTimeout(function () { pending = false; try { sync(); } catch (e) { /* נכשל-פתוח */ } }, 30);
  }
  try {
    new MutationObserver(schedule).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'checked'] });   /* characterData — Vue מחליף שם אופציה בכרטיס */
    document.addEventListener('change', schedule, true);
    document.addEventListener('click', schedule, true);
    schedule();
    if (PRESELECT) { var tries = 0, iv = setInterval(function () { if (hook() || ++tries > 300) { clearInterval(iv); } }, 200); }   /* האפליקציה עולה אחרי הקוד — עד דקה (כמו MH Refetch) */
    if (PRESELECT) { document.addEventListener('click', keep, true); }
  } catch (e) { console.warn('[MH Options] disabled:', e); }
  window.MH_OPTIONS = { version: VERSION, sync: sync, stats: function () { return Object.assign({}, stats); } };
})();
/* mh-options-v1 */

/* ============================================================
   מידע בכרטיס מוצר — MH CardInfo  |  v1.0.0 | 2026-11-28 (maale-ops — המבקרים של מילק)
   מסמן כרטיסי מוצר (קרוסלה, גריד, כל החנויות) במאפייני data-* בלבד; הטקסט והמראה ב-CSS (חלק 40 MH Cards v1.1.0). הכול מה-DOM של
   הכרטיס עצמו (תיאור, תג, שם, תמונה) — בלי רשימה לפי חנות או מוצר:
     - בלי תמונה: Hyperzod מציירת אייקון אפור עם קו חוצה (productCardPlaceholder-*.svg) — נראה כמו תמונה שבורה.
       data-mh-noimg = שם המוצר על ה-.v-img → אריח רך עם השם, כמו האריח של דף החיפוש.
     - מוצר במשקל (המוסכמה של maale-ops: בתיאור "המחיר לק״ג…"): data-mh-unit על המחיר — "ל-500 גרם" (מ"המחיר המוצג הוא ל-…"),
       או "ליחידה" (יחידה שוקלת… / כרוב שלם). ponytail: קריאת הניסוח של התיאור — ניסוח אחר = בלי יחידה (לא יחידה שגויה);
       אם יתברר שזה שביר: יחידה מהקבוצה "משקל" (getById לכל כרטיס — כבד, 429) או שדה יחידה כש-Hyperzod תציג אותו.
     - התג "שינוי תוספות" (חבילת השפה, common.customize — כללי לכל האתר): data-mh-tag — "בחירת משקל" / "בחירת כמות" במוצר במשקל,
       "בחירת סוגים" במבצע שילוב (התיאור מתחיל ב"אפשר לשלב סוגים"). כל השאר — התג של Hyperzod.
   נכשל-פתוח. בדיקה: window.MH_CARDINFO.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_CARDINFO__) { return; }
  window.__MH_CARDINFO__ = true;
  var VERSION = '1.0.0';
  var WEIGHT = /המחיר לק״ג/, PH = /productCardPlaceholder/;
  var stats = { version: VERSION, syncs: 0, noimg: 0, unit: 0, tag: 0, errors: 0 };
  function unitOf(d) {
    var m = /המחיר המוצג הוא ל-?\s*(\d+(?:[.,]\d+)?\s*(?:גרם|ק״ג|ק"ג))/.exec(d);
    if (m) { return 'ל-' + m[1].replace(/\s+/g, ' '); }
    return /יחידה שוקלת|שלם|שלמה/.test(d) ? 'ליחידה' : '';
  }
  function tagOf(d) {
    if (WEIGHT.test(d)) { return /יחידה שוקלת/.test(d) ? 'בחירת כמות' : 'בחירת משקל'; }
    return /^\s*אפשר לשלב סוגים/.test(d) ? 'בחירת סוגים' : '';
  }
  function attr(el, a, v, seen) {
    if (!el) { return 0; }
    if (v) { seen.push(el); if (el.getAttribute(a) !== v) { el.setAttribute(a, v); return 1; } }
    else if (el.hasAttribute(a)) { el.removeAttribute(a); }
    return 0;
  }
  function sync() {
    stats.syncs++;
    var seen = [], ds = document.querySelectorAll('.v-card .product-description');
    for (var i = 0; i < ds.length; i++) {
      var card = ds[i].closest('.v-card');
      /* רק כרטיס של מוצר אחד — לא מיכל של כמה מוצרים (אז ה-.product-price הראשון שייך למוצר אחר) */
      if (!card || card.closest('.product-popup') || card.querySelectorAll('.product-price').length !== 1) { continue; }
      var d = ds[i].textContent || '';
      stats.unit += attr(card.querySelector('.product-price'), 'data-mh-unit', WEIGHT.test(d) ? unitOf(d) : '', seen);
      stats.tag += attr(card.querySelector('.product-customizable-tag'), 'data-mh-tag', tagOf(d), seen);
    }
    var vs = document.querySelectorAll('.product-image-frame > .v-img');
    for (var k = 0; k < vs.length; k++) {
      var img = vs[k].querySelector('img.v-img__img'), c = vs[k].closest('.v-card'), nms = c ? c.querySelectorAll('.product-name') : [], nm = nms.length === 1 && nms[0];
      stats.noimg += attr(vs[k], 'data-mh-noimg', img && nm && PH.test(img.getAttribute('src') || '') ? nm.textContent.trim() : '', seen);
    }
    /* כרטיס ש-Vue החליף לו תוכן בלי תיאור — לא להשאיר סימון ישן */
    var old = document.querySelectorAll('[data-mh-unit], [data-mh-tag]');
    for (var j = 0; j < old.length; j++) { if (seen.indexOf(old[j]) === -1) { old[j].removeAttribute('data-mh-unit'); old[j].removeAttribute('data-mh-tag'); } }
  }
  var pending = false;
  function schedule() { if (pending) { return; } pending = true; setTimeout(function () { pending = false; try { sync(); } catch (e) { stats.errors++; } }, 150); }
  try {
    new MutationObserver(schedule).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
    schedule();
  } catch (e) { console.warn('[MH CardInfo] disabled:', e); }
  window.MH_CARDINFO = { version: VERSION, sync: sync, unitOf: unitOf, tagOf: tagOf, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-cardinfo-v1 */
})();

/* ============================================================
   מגבלת בחירה בקבוצת תוספות — MH OptLimit  |  v1.1.0 | 2026-10-05 (v1.0.0: 23.9)
   הבעיה: המסעדן מגדיר בקבוצה "מינימום-מקסימום" (enable_range + max_quantity, למשל "עד 3 טעמים"),
   אבל הפופאפ של Hyperzod לא מציג את המגבלה ולא אוכף אותה — אפשר היה להוסיף לעגלה 5 טעמים (אומת 23.9).
   v1.1.0 (דוד, 5.10): **בכל החנויות, אוטומטית** — בלי רשימת חנויות. כל קבוצה שהמסעדן הגדיר לה "אפשר טווח"
   (selection_type=multiple + enable_range + max_quantity קטן ממספר האופציות) נאכפת. נבדק 5.10: 139 קבוצות
   ב-8 חנויות (קצפת, שניצל 20 טעמים, השיפודיה, Pasta Basta, טוסטראק, שיבולת השרון, מפגש השייח, רולדין).
   הנתונים מותאמים לחנות שבכתובת (/m/<slug>/<id>) כדי ששם מוצר זהה בחנות אחרת לא יבלבל.
   + תיקון: לחיצה ישירה על עיגול ה-checkbox עקפה את המגבלה (input:checked מסומן לפני הלחיצה) — עכשיו לפי מחלקת Vuetify.
   מה הבלוק עושה:
   1. קורא את נתוני המוצר מהתשובה של getById (עוטף XHR/fetch — קריאה בלבד, לא משנה בקשה או תשובה).
   2. בכל קבוצה מוגבלת מוסיף לכותרת תג .mh-lim ("עד 3" → "2 מתוך 3"), ובמלאה מסמן .mh-lim-full
      על הקבוצה ו-.mh-lim-off על האופציות שלא נבחרו (העיצוב בחלק 22ט).
   3. חוסם לחיצה שמוסיפה בחירה מעבר למקסימום (click ב-capture על window, לפני Vue) ומציג הודעה.
      קבוצה של "עד 1": לחיצה על אופציה אחרת מחליפה את הבחירה.
   4. חוסם "הוספה" אם בכל זאת יש קבוצה מעבר למקסימום.
   הספירה לא נשענת רק על ה-DOM: "הראה פחות" מסיר מה-DOM אופציות מסומנות, ולכן נשמר מצב לכל אופציה
   לפי שמה, מתאפס בכל פתיחת פופאפ. לא נוגע בקבוצות של רבעי הפיצה (mhq). נכשל-פתוח.
   בדיקה: window.MH_OPTLIMIT.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_OPTLIMIT__) { return; }
  window.__MH_OPTLIMIT__ = true;
  var VERSION = '1.1.0';
  var stats = { version: VERSION, products: 0, groups: 0, blocked: 0, swapped: 0, addBlocked: 0, lastProduct: '' };
  var PRODUCTS = {};          // שם מוצר → { merchant, groups: [...] }
  var session = { key: '', sel: {} };  // מצב הבחירות של הפופאפ הפתוח: sel[groupIndex][label] = true/false

  function norm(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  function remember(url, text) {
    try {
      if (!/\/catalog\/products\/getById/.test(url)) return;
      var d = (JSON.parse(text) || {}).data;
      if (!d || !d.name || !d.product_options) return;
      var m = /[?&]merchant_id=([0-9a-f]+)/.exec(url);
      PRODUCTS[norm(d.name)] = { merchant: d.merchant_id || (m && m[1]) || '', groups: d.product_options };
      stats.products = Object.keys(PRODUCTS).length;
      schedule();
    } catch (e) { /* נכשל-פתוח */ }
  }
  try {
    var xo = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      try {
        var u = String(url || '');
        if (/getById/.test(u)) {
          var x = this;
          x.addEventListener('load', function () { try { if (x.responseType === '' || x.responseType === 'text') remember(u, x.responseText); else if (x.responseType === 'json') remember(u, JSON.stringify(x.response)); } catch (e) {} });
        }
      } catch (e) {}
      return xo.apply(this, arguments);
    };
    if (window.fetch) {
      var fo = window.fetch;
      window.fetch = function (input) {
        var p = fo.apply(this, arguments);
        try {
          var u = String((input && input.url) || input || '');
          if (/getById/.test(u)) p.then(function (r) { try { r.clone().text().then(function (t) { remember(u, t); }); } catch (e) {} });
        } catch (e) {}
        return p;
      };
    }
  } catch (e) { console.warn('[MH OptLimit] no capture:', e); }

  function headingTitle(h) {
    var h2 = h.querySelector('h2'); if (!h2) return '';
    var t = '';
    for (var i = 0; i < h2.childNodes.length; i++) { if (h2.childNodes[i].nodeType === 3) t += h2.childNodes[i].textContent; }
    return norm(t);
  }
  function rowLabel(r) { var t = r.querySelector('.v-list-item-title'); return norm(t ? t.textContent : ''); }
  /* מצב "נבחר" רק לפי המחלקה של Vuetify: בלחיצה ישירה על ה-checkbox הדפדפן מסמן input:checked *לפני* שהלחיצה
     מגיעה אלינו, ואז הבחירה ה-(max+1) נראתה כ"ביטול" ועברה (באג של v1.0.0). המחלקה מתעדכנת רק אחרי Vue. */
  function rowOn(r) { return !!r.querySelector('.v-selection-control--dirty'); }

  // מחזיר את הקבוצות המוגבלות בפופאפ הפתוח: [{grp, max, min, sel}]
  function scan() {
    var popup = document.querySelector('.product-popup');
    var form = popup && popup.querySelector('#ProductPopupForm');
    if (!form) { session.key = ''; return []; }
    var nameEl = popup.querySelector('.product-name');
    var name = norm(nameEl ? nameEl.textContent : '');
    var prod = PRODUCTS[name];
    var cur = (/\/m\/[^/]+\/([0-9a-f]{24})/.exec(location.pathname) || [])[1];
    if (!prod || (cur && prod.merchant && prod.merchant !== cur)) return [];
    if (session.key !== name) { session = { key: name, sel: {} }; stats.lastProduct = name; }
    var heads = form.querySelectorAll('.addon-heading');
    var used = {}, out = [];
    for (var i = 0; i < heads.length; i++) {
      var h = heads[i], grp = h.parentElement;
      if (!grp) continue;
      if (grp.querySelector('[class*="mhq"]')) { if (grp.classList.contains('mh-lim-grp')) clear(grp); continue; }   /* רבעי פיצה — לא נוגעים, ומנקים סימון ישן */
      var title = headingTitle(h), rule = null, skip = used[title] || 0;
      for (var j = 0; j < prod.groups.length; j++) {
        if (norm(prod.groups[j].option_name) === title) { if (skip-- === 0) { rule = prod.groups[j]; break; } }
      }
      used[title] = (used[title] || 0) + 1;
      var max = rule ? +rule.max_quantity || 0 : 0;
      var total = rule && rule.options ? rule.options.length : 0;
      if (!rule || rule.selection_type !== 'multiple' || !rule.enable_range || max < 1 || max >= total) {
        if (grp.classList.contains('mh-lim-grp')) clear(grp);
        continue;
      }
      var sel = session.sel[i] || (session.sel[i] = {});
      var rows = grp.querySelectorAll('.v-list-item');
      for (var k = 0; k < rows.length; k++) { var l = rowLabel(rows[k]); if (l) sel[l] = rowOn(rows[k]); }
      out.push({ grp: grp, head: h, idx: i, max: max, min: +rule.min_quantity || 0, sel: sel, rows: rows });
    }
    return out;
  }
  function count(g) { var n = 0; for (var k in g.sel) if (g.sel[k]) n++; return n; }
  function clear(grp) {
    grp.classList.remove('mh-lim-grp', 'mh-lim-full');
    var c = grp.querySelector('.mh-lim'); if (c) c.remove();
    var off = grp.querySelectorAll('.mh-lim-off'); for (var i = 0; i < off.length; i++) off[i].classList.remove('mh-lim-off');
  }
  function chipText(n, g) {
    if (g.max === 1) return n ? 'נבחר' : 'בחירה אחת';
    if (!n) return (g.min === g.max ? 'בחרו ' : 'עד ') + g.max;
    return n + ' מתוך ' + g.max;
  }
  function paint(g) {
    var n = count(g), full = n >= g.max;
    if (!g.grp.classList.contains('mh-lim-grp')) g.grp.classList.add('mh-lim-grp');
    if (g.grp.classList.contains('mh-lim-full') !== full) g.grp.classList.toggle('mh-lim-full', full);
    var chip = g.head.querySelector('.mh-lim');
    if (!chip) { chip = document.createElement('span'); chip.className = 'mh-lim'; g.head.appendChild(chip); }
    var t = chipText(n, g); if (chip.textContent !== t) chip.textContent = t;
    for (var k = 0; k < g.rows.length; k++) {
      var off = full && g.max > 1 && !rowOn(g.rows[k]);
      if (g.rows[k].classList.contains('mh-lim-off') !== off) g.rows[k].classList.toggle('mh-lim-off', off);
    }
  }
  function sync() { var gs = scan(); for (var i = 0; i < gs.length; i++) paint(gs[i]); stats.groups = gs.length; return gs; }

  var noteTimer = null;
  function note(g, msg) {
    try {
      var el = g.head.querySelector('.mh-lim-note');
      if (!el) { el = document.createElement('div'); el.className = 'mh-lim-note'; el.setAttribute('role', 'alert'); g.head.appendChild(el); }
      el.textContent = msg;
      el.classList.remove('mh-lim-note--on'); void el.offsetWidth; el.classList.add('mh-lim-note--on');
      clearTimeout(noteTimer);
      noteTimer = setTimeout(function () { try { el.remove(); } catch (e) {} }, 3200);
    } catch (e) {}
  }
  function stop(e) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }

  var swapping = false;
  function onClick(e) {
    try {
      if (swapping) return;
      var t = e.target; if (!t || !t.closest) return;
      // "הוספה" עם קבוצה מעבר למקסימום
      var add = t.closest('.product-popup button.add-btn');
      if (add) {
        var gs0 = sync();
        for (var a = 0; a < gs0.length; a++) {
          if (count(gs0[a]) > gs0[a].max) {
            stop(e); stats.addBlocked++;
            note(gs0[a], 'בחרתם יותר מ-' + gs0[a].max + '. בטלו ' + (count(gs0[a]) - gs0[a].max) + ' כדי להמשיך.');
            try { gs0[a].head.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (x) {}
            return;
          }
        }
        return;
      }
      var row = t.closest('.product-popup .v-list-item');
      if (!row) return;
      var grp = row.closest('.mh-lim-grp'); if (!grp) return;
      var gs = sync(), g = null;
      for (var i = 0; i < gs.length; i++) if (gs[i].grp === grp) g = gs[i];
      if (!g || rowOn(row) || count(g) < g.max) return;
      if (g.max === 1) {
        // עד 1: מחליפים — מבטלים את הבחירה הקודמת (אם היא על המסך) ונותנים ללחיצה להמשיך
        var prev = null;
        for (var k = 0; k < g.rows.length; k++) if (g.rows[k] !== row && rowOn(g.rows[k])) prev = g.rows[k];
        var inp = prev && prev.querySelector('input');
        if (inp) { swapping = true; try { inp.click(); } finally { swapping = false; } stats.swapped++; schedule(); return; }
      }
      stop(e); stats.blocked++;
      note(g, g.max === 1 ? 'אפשר לבחור רק אחד. בטלו את הבחירה כדי להחליף.' : 'אפשר לבחור עד ' + g.max + '. כדי להחליף, בטלו קודם בחירה אחרת.');
    } catch (err) { /* נכשל-פתוח */ }
  }

  var pending = false;
  function schedule() {
    if (pending) return; pending = true;
    setTimeout(function () { pending = false; try { sync(); } catch (e) { /* נכשל-פתוח */ } }, 40);
  }
  try {
    window.addEventListener('click', onClick, true);
    document.addEventListener('change', schedule, true);
    new MutationObserver(schedule).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    schedule();
  } catch (e) { console.warn('[MH OptLimit] disabled:', e); }
  window.MH_OPTLIMIT = { version: VERSION, sync: sync, stats: function () { return Object.assign({}, stats); } };
})();
/* mh-optlimit-v1 */

/* ============================================================
   סרגל הקטגוריות בדף העסק — MH CatNav  |  v1.0.0 | 2026-09-07
   ה-CSS (חלק 33 ב-global-cdn.css) מרחיב את הגלולות; Swiper מדד את רוחב הפריטים לפני שה-CSS מה-CDN
   נטען, ולכן בלי update() הפריטים האחרונים עלולים להיות לא נגישים בגלילה. הבלוק קורא
   swiper.update() כשהסרגל מופיע וכשהגופנים נטענים. נכשל-פתוח: בלי Swiper — לא עושים כלום.
   בדיקה: window.MH_CATNAV.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_CATNAV__) { return; }
  window.__MH_CATNAV__ = true;
  var VERSION = '1.0.0';
  var stats = { version: VERSION, updates: 0, seen: 0 };
  var last = null;
  function update() {
    var el = document.getElementById('ProductCategoriesSlider');
    if (!el) { last = null; return false; }
    if (el !== last) { stats.seen++; last = el; }
    var sw = el.swiper;
    if (sw && typeof sw.update === 'function') { try { sw.update(); stats.updates++; return true; } catch (e) { /* נכשל-פתוח */ } }
    return false;
  }
  var pending = false;
  function schedule() {
    if (pending) return; pending = true;
    setTimeout(function () { pending = false; try { update(); } catch (e) { /* נכשל-פתוח */ } }, 120);
  }
  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) { if (muts[i].addedNodes && muts[i].addedNodes.length) { schedule(); return; } }
    }).observe(document.documentElement, { subtree: true, childList: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    window.addEventListener('load', schedule);
    window.addEventListener('resize', schedule);
    schedule();
  } catch (e) { console.warn('[MH CatNav] disabled:', e); }
  window.MH_CATNAV = { version: VERSION, update: update, stats: function () { return Object.assign({}, stats); } };
})();

/* ============================================================
   מפת הקטגוריות בדף העסק — MH CatMap  |  v1.2.0 | 2026-11-28 (v1.1.2: 9.9)
   v1.2.0 (מבקרי Milk, 37 קטגוריות): על הכפתור "קטגוריות" במקום מספר ("☰ 37" לא אמר כלום ללקוח),
   והגיליון הוא רשת של 2 טורים בלי המספור הרץ (CSS חלק 38) — 37 קטגוריות בכמסך וחצי במקום 3+.
   הבעיה: בחנות עם הרבה קטגוריות (גואה 15, מחניודה 14) סרגל הגלולות האופקי
   ארוך פי 4.9 מרוחב המסך — כ-7 החלקות אצבע כדי להגיע לקטגוריה האחרונה.
   הפתרון: כפתור צמוד לקצה הסרגל שפותח רשימה אנכית של כל הקטגוריות.
   הניווט עצמו מואצל ללינק המקורי (a.scrollactive-item.click()) — אנחנו לא
   גוללים בעצמנו, כדי לא להתנגש ב-vue-scrollactive.
   למה אין "גרירה על הסרגל כדי לגלול": הרשימה עצמה נגללת (15 שורות > גובה המסך),
   ואותה תנועת אצבע לא יכולה גם לגלול את הרשימה וגם לגרור את הדף. לחיצה = קפיצה.
   מופיע רק מ-8 קטגוריות ומעלה; בחנויות קטנות (בנ'ס 6) שום דבר לא משתנה.
   נכשל-פתוח: כל שגיאה → הסרגל נשאר כפי שהוא.
   בדיקה: window.MH_CATMAP.stats() / .open() / .close()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_CATMAP__) { return; }
  window.__MH_CATMAP__ = true;

  var VERSION = '1.2.0';
  var MIN_CATS = 8;                 /* מתחת לזה הסרגל האופקי נוח ממילא */
  var BTN_ID = 'mh-catmap-btn';
  var SHEET_ID = 'mh-catmap';
  var stats = { version: VERSION, built: 0, opens: 0, jumps: 0, fallbacks: 0, cats: 0 };

  function links() {
    return [].slice.call(document.querySelectorAll('#ProductCategoriesSlider a.scrollactive-item'));
  }
  /* vue-scrollactive לא מסמן שום קטגוריה כשהדף בראשו — במצב הזה הקטגוריה
     הנוכחית היא הראשונה, ולכן נופלים אליה במקום להשאיר את הרשימה בלי הדגשה. */
  function activeIndex(ls) {
    for (var i = 0; i < ls.length; i++) { if (ls[i].classList.contains('is-active')) { return i; } }
    return ls.length ? 0 : -1;
  }

  /* ---------- הגיליון ---------- */
  var sheet = null, rowsEl = null, rows = [];

  function buildSheet(ls) {
    var ov = document.createElement('div');
    ov.id = SHEET_ID;
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', 'מפת הקטגוריות');
    var html = '<div class="mh-cm-scrim"></div><div class="mh-cm-panel">' +
      '<div class="mh-cm-grip"></div>' +
      '<div class="mh-cm-head"><span class="mh-cm-title">לאן קופצים?</span>' +
      '<span class="mh-cm-count">' + ls.length + ' קטגוריות</span>' +
      '<button type="button" class="mh-cm-x" aria-label="סגירה">✕</button></div>' +
      '<div class="mh-cm-rows" role="list">';
    for (var i = 0; i < ls.length; i++) {
      html += '<button type="button" class="mh-cm-row" role="listitem" data-i="' + i + '">' +
        '<span class="mh-cm-t"></span></button>';
    }
    html += '</div></div>';
    ov.innerHTML = html;
    document.body.appendChild(ov);
    rowsEl = ov.querySelector('.mh-cm-rows');
    rows = [].slice.call(ov.querySelectorAll('.mh-cm-row'));
    for (var j = 0; j < rows.length; j++) { rows[j].querySelector('.mh-cm-t').textContent = ls[j].textContent.trim(); }

    ov.querySelector('.mh-cm-scrim').addEventListener('click', close);
    ov.querySelector('.mh-cm-x').addEventListener('click', close);

    /* לחיצה = קפיצה. הניווט עצמו של Hyperzod. */
    rowsEl.addEventListener('click', function (e) {
      var row = e.target.closest ? e.target.closest('.mh-cm-row') : null;
      if (!row) { return; }
      jump(parseInt(row.getAttribute('data-i'), 10));
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sheet && sheet.classList.contains('on')) { close(); }
    });
    stats.built++;
    return ov;
  }

  /* מדגיש שורה אחת בלבד */
  function mark(idx) {
    for (var i = 0; i < rows.length; i++) {
      var on = (i === idx);
      if (rows[i].classList.contains('on') !== on) {
        rows[i].classList.toggle('on', on);
        /* הדגשה ויזואלית לבדה לא נקראת בקורא מסך (WebAIM) */
        if (on) { rows[i].setAttribute('aria-current', 'true'); } else { rows[i].removeAttribute('aria-current'); }
      }
    }
  }

  /* מכולת הגלילה של דף העסק היא .merchant-page (לא החלון) */
  function scroller() {
    var p = document.querySelector('.merchant-page');
    if (p && p.scrollHeight > p.clientHeight + 10) { return p; }
    return document.scrollingElement || document.documentElement;
  }
  /* גובה הכותרת הדביקה — כדי שהקטגוריה לא תיקבר מתחתיה */
  function stickyBottom() {
    var h = document.getElementById('mobileStickyHeader');
    var r = h && h.getBoundingClientRect ? h.getBoundingClientRect() : null;
    return r && r.bottom > 0 ? Math.round(r.bottom) : 110;
  }
  function jump(idx) {
    var ls = links();
    var a = ls[idx];
    if (!a) { return; }
    var href = a.getAttribute('href') || '';
    stats.jumps++;
    mark(idx);
    close();
    setTimeout(function () {
      var sc = scroller();
      var startY = sc.scrollTop;
      try { a.click(); } catch (e) {}
      /* גיבוי: לפעמים הניווט של vue-scrollactive לא מגיב בכלל (נצפה חי במחניודה)
         והלחיצה פשוט לא עושה כלום. חצי שנייה אחרי הלחיצה: אם הגלילה לא זזה
         *אפילו פיקסל אחד* — גוללים בעצמנו לעוגן. אם היא כן זזה, לא נוגעים,
         כדי לא להילחם באנימציה שכבר רצה. */
      setTimeout(function () {
        try {
          if (sc.scrollTop !== startY) { return; }
          if (!href || href.charAt(0) !== '#') { return; }
          var el = document.getElementById(href.slice(1));
          if (!el) { return; }
          var delta = el.getBoundingClientRect().top - stickyBottom();
          if (Math.abs(delta) < 40) { return; }
          stats.fallbacks++;
          /* קפיצה מיידית ולא חלקה: כשהניווט של Hyperzod נכשל הוא לפעמים משאיר
             לולאת אנימציה שמבטלת כל scrollTo חלק (נמדד חי — גלילה חלקה נשארה על 0,
             גלילה מיידית עבדה). חוץ מזה, אנימציה על 25,000px היא ממילא מעצבנת. */
          sc.scrollTop = sc.scrollTop + delta;
          /* אחרי קפיצה של עשרות אלפי פיקסלים תמונות עצלות נטענות ומזיזות את הפריסה,
             והיעד "בורח". תיקון אחד, פעם אחת — לא לולאה. */
          setTimeout(function () {
            try {
              var d2 = el.getBoundingClientRect().top - stickyBottom();
              if (Math.abs(d2) > 40) { sc.scrollTop = sc.scrollTop + d2; }
            } catch (e2) {}
          }, 260);
        } catch (e) {}
      }, 500);
    }, 210);
  }

  function open() {
    var ls = links();
    if (ls.length < MIN_CATS) { return; }
    if (!sheet || !document.body.contains(sheet)) { sheet = buildSheet(ls); }
    else if (rows.length !== ls.length) { sheet.remove(); sheet = buildSheet(ls); }
    for (var i = 0; i < rows.length; i++) { rows[i].querySelector('.mh-cm-t').textContent = ls[i].textContent.trim(); }
    mark(activeIndex(ls));
    stats.opens++;
    sheet.classList.add('on');
    document.documentElement.classList.add('mh-cm-lock');
    var b = document.getElementById(BTN_ID);
    if (b) { b.setAttribute('aria-expanded', 'true'); }
    var cur = sheet.querySelector('.mh-cm-row.on');
    if (cur && cur.scrollIntoView) { try { cur.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
  }
  function close() {
    if (!sheet) { return; }
    sheet.classList.remove('on');
    document.documentElement.classList.remove('mh-cm-lock');
    var b = document.getElementById(BTN_ID);
    if (b) { b.setAttribute('aria-expanded', 'false'); }
  }

  /* ---------- הכפתור ---------- */
  function syncButton() {
    var nav = document.getElementById('ProductCategoriesNav');
    var ls = links();
    stats.cats = ls.length;
    var btn = document.getElementById(BTN_ID);
    if (!nav || ls.length < MIN_CATS) {
      if (btn) { btn.remove(); }
      if (nav) { nav.classList.remove('mh-cm-has'); }
      return false;
    }
    if (!btn) {
      btn = document.createElement('button');
      btn.id = BTN_ID;
      btn.type = 'button';
      btn.setAttribute('aria-label', 'כל הקטגוריות');
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<span class="mh-cm-bars"><i></i><i></i><i></i></span><span class="mh-cm-lbl">קטגוריות</span>';
      btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(); });
      nav.appendChild(btn);
    }
    nav.classList.add('mh-cm-has');
    return true;
  }

  var pending = false;
  function schedule() {
    if (pending) { return; }
    pending = true;
    setTimeout(function () {
      pending = false;
      try {
        var had = !!document.getElementById(BTN_ID);
        syncButton();
        /* ה-CSS מוסיף ריפוד לפריט האחרון — Swiper צריך למדוד מחדש */
        if (!had && document.getElementById(BTN_ID) && window.MH_CATNAV) { window.MH_CATNAV.update(); }
      } catch (e) {}
    }, 140);
  }

  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].addedNodes && muts[i].addedNodes.length) { schedule(); return; }
        if (muts[i].removedNodes && muts[i].removedNodes.length) { schedule(); return; }
      }
    }).observe(document.documentElement, { subtree: true, childList: true });
    window.addEventListener('load', schedule);
    window.addEventListener('resize', schedule);
    schedule();
  } catch (e) { console.warn('[MH CatMap] disabled:', e); }

  window.MH_CATMAP = {
    version: VERSION, open: open, close: close, sync: syncButton,
    stats: function () { return Object.assign({}, stats); }
  };
  /* mh-catmap-v1 */
})();

/* ============================================================
   טעינת כל קטגוריות התפריט בדף העסק — MH MenuLoad  |  v1.0.0 | 2026-09-10
   הבעיה (נמדדה בגואה, 28 קטגוריות): Hyperzod מביאה את התפריט בדפים של 15
   קטגוריות (max_categories_per_page) ומבקשת את הדף הבא רק כשאלמנט-זקיף
   בתחתית הדף נכנס למסך. בכרום ללא ראש קפיצה לתחתית לא מפעילה אותו בכלל,
   ודוד מדווח שבטלפונים מסוימים גם גלילה לסוף לא מביאה את דף 2 —
   הלקוח רואה 15 קטגוריות ולא יודע שיש 28.
   הפתרון: אחרי שדף 1 נטען, קוראים בעצמנו ל-loadMore() של רכיב דף העסק
   (אותה פונקציה שהזקיף מפעיל) עד שדף מחזיר פחות מ-15 קטגוריות.
   - לא נוגעים ב-DOM ולא ב-API: הרכיב של Hyperzod עושה את העבודה, ומסנן
     כפילויות לפי _id (updateCategoryProducts).
   - חנות שדף 1 שלה החזיר פחות מ-15 קטגוריות (בנ'ס 6, מחניודה 14) — אין דף 2,
     לא נשלחת אף קריאה.
   - loadMoreInFlight של הרכיב מונע התנגשות עם הזקיף של Hyperzod אם הוא כן עובד.
   - נכשל-פתוח: אם המבנה של Vue ישתנה ולא נמצא הרכיב — לא עושים כלום.
   בדיקה: window.MH_MENULOAD.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_MENULOAD__) { return; }
  window.__MH_MENULOAD__ = true;

  var VERSION = '1.0.0';
  var PAGE_SIZE = 15;   /* max_categories_per_page של Hyperzod, נמדד 10.9.2026 */
  var MAX_PAGES = 10;   /* תקרה בטיחותית: עד 150 קטגוריות */
  var stats = { version: VERSION, runs: 0, calls: 0, added: 0, skipped: 0, lastMerchant: null };
  var busy = false;

  /* רכיב דף העסק של Hyperzod: היחיד שיש לו loadMore + page + merchantId.
     ב-production אין __vueParentComponent, לכן הולכים מ-#app._vnode. */
  function findComp() {
    var el = document.getElementById('app');
    if (!el || !el._vnode) { return null; }
    var found = null;
    function walkInst(inst, d) {
      if (!inst || found || d > 60) { return; }
      var p = inst.proxy;
      try {
        if (p && typeof p.loadMore === 'function' && ('page' in p) && ('merchantId' in p)) { found = p; return; }
      } catch (e) {}
      walkV(inst.subTree, d + 1);
    }
    function walkV(v, d) {
      if (!v || found || d > 200) { return; }
      if (v.component) { walkInst(v.component, d + 1); }
      if (v.suspense && v.suspense.activeBranch) { walkV(v.suspense.activeBranch, d + 1); }
      if (Array.isArray(v.children)) { for (var i = 0; i < v.children.length && !found; i++) { walkV(v.children[i], d + 1); } }
    }
    walkV(el._vnode, 0);
    return found;
  }

  function catCount() {
    try {
      var st = document.getElementById('app').__vue_app__.config.globalProperties.$store;
      var a = st.state.Merchant.categoryProducts;
      if (Array.isArray(a)) { return a.length; }
    } catch (e) {}
    return document.querySelectorAll('#ProductCategoriesSlider a.scrollactive-item').length;
  }

  function finish() { busy = false; }

  function step(p, mid, i) {
    if (i >= MAX_PAGES || p.merchantId !== mid) { finish(); return; }
    if (p.loadMoreInFlight) { setTimeout(function () { step(p, mid, i); }, 400); return; }
    var before = catCount();
    var r;
    try { r = p.loadMore(); } catch (e) { finish(); return; }
    stats.calls++;
    Promise.resolve(r).then(function () {
      setTimeout(function () {
        var after = catCount();
        var got = Math.max(0, after - before);
        stats.added += got;
        /* דף מלא (15) → אולי יש עוד; פחות מזה → זה היה הדף האחרון */
        if (got >= PAGE_SIZE) { step(p, mid, i + 1); } else { finish(); }
      }, 250);
    }).catch(function () { finish(); });
  }

  /* מתי לרוץ: כל הדפים שנטענו עד עכשיו היו מלאים (count === page × 15) — כלומר ייתכן
     דף נוסף. אחרי דף חלקי המשוואה נשברת ולא רצים שוב. כשהלקוח חוזר לחנות (SPA)
     Hyperzod מאפסת page=1 וטוענת מחדש — והמשוואה שוב מתקיימת, ולכן רצים מחדש.
     חנות שדף 1 שלה קטן מ-15 (בנ'ס, מחניודה) לעולם לא מקיימת אותה — אפס קריאות. */
  function run() {
    if (busy) { return; }
    var p = findComp();
    if (!p) { return; }
    var mid = p.merchantId;
    if (!mid) { return; }
    if (p.loading || p.loadMoreInFlight) { return; }      /* דף בדרך — ננסה שוב במוטציה הבאה */
    var page = p.page;
    if (!(page >= 1)) { return; }
    var n = catCount();
    if (n === 0) { return; }                                  /* עוד לא רונדר */
    stats.lastMerchant = mid;
    if (n !== page * PAGE_SIZE) { if (page === 1) { stats.skipped++; } return; }
    busy = true;
    stats.runs++;
    step(p, mid, 0);
  }

  var pending = false;
  function schedule() {
    if (pending) { return; }
    pending = true;
    setTimeout(function () { pending = false; try { run(); } catch (e) { busy = false; } }, 200);
  }

  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].addedNodes && muts[i].addedNodes.length) { schedule(); return; }
      }
    }).observe(document.documentElement, { subtree: true, childList: true });
    window.addEventListener('load', schedule);
    schedule();
  } catch (e) { console.warn('[MH MenuLoad] disabled:', e); }

  window.MH_MENULOAD = { version: VERSION, run: run, findComp: findComp, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-menuload-v1 */
})();

/* ============================================================
   "עוד מוצרים" בסוף השורה בקטגוריה חתוכה — MH ShowMore  |  v2.0.0 | 2026-11-29 (v1.1.0: 28.11, v1.0.1: 10.9)
   הבעיה (10.9): Hyperzod מביאה עד 20 מוצרים לקטגוריה ומסמנת is_paginated (דגל מדויק), ואין דרך לראות את השאר.
   v1.x: כפתור "הצג עוד מוצרים" מתחת לשורה. דוד 29.11: מבלבל — חושבים שיש עוד מוצרים למטה, לא לצד.
   v2.0.0: אריח "עוד N מוצרים" כפריט האחרון בתוך השורה (אחרי הכרטיס האחרון, בגודל תמונת כרטיס). לחיצה → 20 הבאים
     מ-Search.getProductsByCategory נדחפים ל-category_products ב-store (Vue מצייר אותם באותו רכיב כרטיס), נכנסים לפני
     האריח, והאריח זז לסוף. המבט לא קופץ: ב-RTL השורה מעוגנת בהתחלה (ימין) והתוכן גדל שמאלה — הכרטיס החדש הראשון
     נוחת בדיוק איפה שהאריח היה; overflow-anchor: none על האריח, שהדפדפן לא "ירדוף" אחריו. הכל נטען → האריח יורד.
     בגריד (מיני 06) — אותו אריח כתא האחרון. "צפה בהכל" של Hyperzod (דף של 20 בלבד) מוסתר בקטגוריה עם אריח (mh-has-more).
   N = total פחות מה שנטען. ב-getProductsByCategory אין total; searchMerchantProducts (החיפוש בחנות, אותו שרת) עם page 999
     מחזיר רשימה ריקה + total — אומת 28.11 מול ספירה מלאה ב-14 קטגוריות של Milk. הבקשה נשלחת כשהאריח נכנס למסך בפעם
     הראשונה (IntersectionObserver) — רק בשורות שהלקוח הגיע לסופן: ל-API יש מגבלת קצב (429 אחרי ~60 בקשות בדקה).
   Vue: האריח יושב ב-.slider-inner-container — מיכל ה-v-for. Vue מכניס פריטים חדשים לפני העוגן של הרשימה (צומת טקסט
     ריק), והאריח אחרי כל העוגנים — נשאר אחרון (נבדק, test.mjs). ליתר ביטחון כל sync מחזיר אותו לסוף אם משהו נכנס אחריו.
   רוחב האריח = רוחב כרטיס: --mh-card-w על .merchant-page, נמדד מהכרטיס הראשון בדף (הקטגוריות הראשונות תמיד מצוירות —
     חלק 63), גם בכרטיסים הקטנים. גובה = רוחב (ריבוע כמו תמונת הכרטיס) — לא משנה את גובה השורה (MH CatCV מודד אותו).
   מצב לכל קטגוריה נגזר מהנתונים: הדף הבא = ceil(נטענו/20)+1; "הכל נטען" = WeakSet על אובייקט הקטגוריה — תפריט חדש
     (חזרה לחנות) = אובייקט חדש, והאריח חוזר (ב-v1 מפה לפי id השאירה "נגמר"/דף 6 גם אחרי שהתפריט נטען מחדש).
   data-mh-big (קטלוג גדול → כרטיסים קטנים, חלק 40): 8+ קטגוריות חתוכות; נקבע סינכרונית בתוך ה-MutationObserver (מיקרו-משימה,
     לפני הציור) — ב-sync מושהה נמדדו 12 פריימים של כרטיסים גדולים. תפריט של חנות אחרת (מעבר בין חנויות) = בלי דגל.
   נכשל-פתוח: בלי הרכיב/ה-store — אין אריחים, הדף כפי שהיה. בדיקה: window.MH_SHOWMORE.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_SHOWMORE__) { return; }
  window.__MH_SHOWMORE__ = true;

  var VERSION = '2.0.0';
  var PAGE = 20;
  var CLS = 'mh-more-tile';
  var BIG = 8;         /* קטגוריות חתוכות מכאן ומעלה = קטלוג גדול (28.11: Milk 32, מיני 06 9, גואה 5, מחניודה 4) */
  var ICON = '<span class="mh-mt-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M14.5 6l-6 6 6 6"/></svg></span>';
  var stats = { version: VERSION, tiles: 0, clicks: 0, loaded: 0, finished: 0, totals: 0, reappended: 0, big: false, errors: 0 };
  var inflight = {};   /* catId → בקשה בדרך */
  var totals = {};     /* catId → total (0 = נשאל, עוד אין תשובה) */
  var done = typeof WeakSet === 'function' ? new WeakSet() : null;
  var io = null;

  function app() { var el = document.getElementById('app'); return el && el.__vue_app__ ? el : null; }
  function store() { try { return app().__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  function cats() { try { var a = store().state.Merchant.categoryProducts; return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function liveCat(id, fallback) { return cats().filter(function (c) { return c._id === id; })[0] || fallback; }
  function comp() {
    var el = app(); if (!el || !el._vnode) { return null; }
    var found = null;
    function walkInst(inst, d) { if (!inst || found || d > 60) { return; } var p = inst.proxy;
      try { if (p && typeof p.apiRequest === 'function' && ('merchantId' in p)) { found = p; return; } } catch (e) {}
      walkV(inst.subTree, d + 1); }
    function walkV(v, d) { if (!v || found || d > 200) { return; } if (v.component) { walkInst(v.component, d + 1); }
      if (v.suspense && v.suspense.activeBranch) { walkV(v.suspense.activeBranch, d + 1); }
      if (Array.isArray(v.children)) { for (var i = 0; i < v.children.length && !found; i++) { walkV(v.children[i], d + 1); } } }
    walkV(el._vnode, 0); return found;
  }
  function loc(p) { try { return p.getActiveLocale ? p.getActiveLocale().locale : 'he'; } catch (e) { return 'he'; } }
  function needsMore(cat) { return !!cat.is_paginated; }
  function count(cat) { return (cat.category_products || []).length; }
  /* מיכל ה-v-for של הקטגוריה: קרוסלה או גריד */
  function box(sec) { return sec.querySelector('.slider-inner-container') || sec.querySelector('.product-cards.merchant-grid-view'); }
  function tileOf(b) { for (var c = b.lastElementChild; c; c = c.previousElementSibling) { if (c.classList.contains(CLS)) { return c; } } return null; }

  function label(cat) {
    var t = totals[cat._id], left = t ? t - count(cat) : 0;
    return left > 1 ? 'עוד ' + left + ' מוצרים' : left === 1 ? 'עוד מוצר אחד' : 'הצג עוד מוצרים';
  }
  function paint(tile, cat) { var el = tile.querySelector('.mh-mt-t'), s = label(cat); if (el && el.textContent !== s) { el.textContent = s; } }
  function keepLast(tile) { var b = tile.parentNode; if (b && b.lastElementChild !== tile) { b.appendChild(tile); stats.reappended++; } }
  function finish(cat, tile) { if (done) { done.add(cat); } stats.finished++; if (tile && tile.parentNode) { tile.parentNode.removeChild(tile); } }

  /* קטלוג גדול → כרטיסים קטנים (CSS חלק 40). זול (ספירת is_paginated ב-≤40 קטגוריות) — לכן רץ בכל קריאה של
     ה-MutationObserver עצמו, לפני הציור, ולא ב-sync המושהה */
  function flag() {
    var pg = document.querySelector('.merchant-page'); if (!pg) { return; }
    /* במעבר בין חנויות Vue ממחזר את אותו .merchant-page (רק ה-id מתחלף), וה-store מחזיק עוד ~0.5 שנ' את התפריט
       של החנות הקודמת — תפריט של חנות אחרת (merchant_id ≠ id של הדף) = בלי דגל */
    var list = cats(), p0 = null;
    for (var i = 0; i < list.length && !p0; i++) { p0 = (list[i].category_products || [])[0] || null; }
    /* באפליקציה החנות היא חלון מעל דף הבית: id="merchant" — אז ה-id מה-store (getMerchantInView, נקבע בפתיחת החלון) */
    var pid = pg.id;
    if (!/^[0-9a-f]{24}$/.test(pid)) { try { pid = (store().getters.getMerchantInView || {})._id || ''; } catch (e) { pid = ''; } }
    var mine = !p0 || !p0.merchant_id || !pid || p0.merchant_id === pid;
    var big = mine && list.filter(needsMore).length >= BIG; stats.big = big;
    if (big !== pg.hasAttribute('data-mh-big')) { if (big) { pg.setAttribute('data-mh-big', ''); } else { pg.removeAttribute('data-mh-big'); } pg.removeAttribute('data-mh-w'); }
  }
  /* רוחב האריח בקרוסלה = רוחב כרטיס (בגריד האריח הוא תא — לא צריך). נמדד פעם אחת לכל דף/גודל/מצב דגל */
  function width() {
    var pg = document.querySelector('.merchant-page'); if (!pg || pg.getAttribute('data-mh-w') === String(window.innerWidth)) { return; }
    var c = pg.querySelector('.product-card-slider'); if (!c) { return; }
    var w = Math.round(c.getBoundingClientRect().width); if (w < 60) { return; }
    pg.style.setProperty('--mh-card-w', w + 'px'); pg.setAttribute('data-mh-w', String(window.innerWidth));
  }

  /* total: פעם אחת לקטגוריה, כשהאריח נראה לראשונה (או בלחיצה, אם לפני כן) */
  function askTotal(id) {
    if (id in totals) { return; }
    var p = comp(); if (!p) { return; }
    totals[id] = 0;
    try {
      Promise.resolve(p.apiRequest('Search', 'searchMerchantProducts', { merchant_id: p.merchantId, category_ids: [id], product_labels: [], page: 999, locale: loc(p) })).then(function (r) {
        var t = r && r.data && r.data.data && r.data.data.total;
        if (typeof t !== 'number' || t <= 0) { return; }
        totals[id] = t; stats.totals++;
        var sec = document.getElementById('cat_' + id), b = sec && box(sec), tile = b && tileOf(b), cat = liveCat(id, null);
        if (tile && cat && !inflight[id]) { if (count(cat) >= t) { finish(cat, tile); } else { paint(tile, cat); } }
      }, function () {});
    } catch (e) {}
  }
  function watch(tile, id) {
    if (typeof IntersectionObserver !== 'function') { return; }   /* בלי IO: בלי מספר ("הצג עוד מוצרים") — לא 32 בקשות בבת אחת */
    if (!io) { io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); askTotal(e.target.getAttribute('data-cat')); } }); }, { threshold: 0.2 }); }
    io.observe(tile);
  }

  function loadNext(cat, tile) {
    var id = cat._id;
    if (inflight[id] || (done && done.has(cat))) { return; }
    var p = comp(); if (!p) { return; }
    inflight[id] = true; stats.clicks++;
    tile.classList.add('is-loading'); tile.disabled = true;
    askTotal(id);
    var req;
    try { req = p.apiRequest('Search', 'getProductsByCategory', { product_category_id: id, merchant_id: p.merchantId, locale: loc(p), page: Math.ceil(count(cat) / PAGE) + 1 }); }
    catch (e) { req = Promise.reject(e); }
    Promise.resolve(req).then(function (r) {
      var pr = r && r.data && r.data.data && r.data.data.products;
      var list = pr && Array.isArray(pr.data) ? pr.data : [];
      /* דחיפה ל-store: אותו אובייקט ריאקטיבי שממנו Vue מצייר את הכרטיסים */
      var live = liveCat(id, cat);
      var have = {}; (live.category_products || []).forEach(function (x) { if (x && x._id) { have[x._id] = 1; } });
      var added = 0;
      list.forEach(function (x) {
        if (!x || (x._id && have[x._id])) { return; }
        if (!('product_options' in x)) { x.product_options = []; }   /* שדה שקיים בתפריט ולא ב-API; הכרטיס משתמש ב-has_product_options */
        live.category_products.push(x); added++;
      });
      stats.loaded += added;
      setTimeout(function () {
        try { if (typeof p.scrollSpy === 'function') { p.scrollSpy(); } } catch (e) {}
        inflight[id] = false;
        tile.classList.remove('is-loading'); tile.disabled = false;
        /* אין דף הבא / הכל נטען / לא נוסף כלום (רק כפילויות — אחרת אותו דף שוב ושוב) → האריח יורד */
        if (!(pr && pr.next_page_url) || !added || (totals[id] && count(live) >= totals[id])) { finish(live, tile); }
        else { paint(tile, live); keepLast(tile); }
      }, 120);
    }).catch(function (e) {
      stats.errors++; inflight[id] = false;
      tile.classList.remove('is-loading'); tile.disabled = false;
      try { console.warn('[MH ShowMore]', e); } catch (e2) {}
    });
  }

  function sync() {
    var list = cats(); if (!list.length || !document.getElementById('merchant-content')) { return; }
    width();
    list.forEach(function (cat) {
      var id = cat._id; if (!id || !needsMore(cat) || (done && done.has(cat))) { return; }
      var sec = document.getElementById('cat_' + id), b = sec && box(sec); if (!b) { return; }
      var tile = tileOf(b);
      if (!tile) {
        tile = document.createElement('button');
        tile.type = 'button'; tile.className = CLS; tile.setAttribute('data-cat', id);
        tile.setAttribute('aria-label', 'עוד מוצרים בקטגוריה ' + (cat.name || ''));
        tile.innerHTML = ICON + '<span class="mh-mt-t"></span>';
        tile.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); loadNext(liveCat(id, cat), tile); });
        b.appendChild(tile); stats.tiles++; watch(tile, id);
        sec.classList.add('mh-has-more');   /* ה-CSS מסתיר את "צפה בהכל" של Hyperzod — הוא מוביל לדף שמציג 20 בלבד */
      }
      if (!inflight[id]) { paint(tile, cat); }
      keepLast(tile);
    });
  }

  var pending = false;
  function schedule() { if (pending) { return; } pending = true; setTimeout(function () { pending = false; try { sync(); } catch (e) { stats.errors++; } }, 220); }
  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) { if (muts[i].addedNodes && muts[i].addedNodes.length) { try { flag(); } catch (e) {} schedule(); return; } }
    }).observe(document.documentElement, { subtree: true, childList: true });
    window.addEventListener('load', schedule);
    window.addEventListener('resize', schedule);
    try { flag(); } catch (e) {} schedule();
  } catch (e) { console.warn('[MH ShowMore] disabled:', e); }

  window.MH_SHOWMORE = { version: VERSION, sync: sync, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-showmore-v1 */
})();

/* ============================================================
   מחרוזות שאין להן תרגום בחבילת השפה — MH Lang  |  v1.7.0 | 2026-12-31 (v1.5.0: 6.10, v1.4.0: 29.9, v1.3.0: 23.9, v1.2.0: 22.9, v1.1.0: 10.9)
   Hyperzod מציירת טקסטים עם ברירת מחדל באנגלית כשמפתח חסר בחבילה (למשל getLug().common.X || "English").
   (ב-10.9 גם התג בכרטיס המוצר: common.customizable || "Customizable". בבילד של 23.10 הוא common.customize || "Customize",
   והערך הישן הוסר מ-MAP.)
   הבלוק מחליף טקסט בלבד, רק באלמנטים ברשימה, רק כשהטקסט שווה בדיוק למחרוזת האנגלית.
   v1.4.0: שדה "Save as" (סוג כתובת "אחרים") — label קשיח באנגלית ב-chunk confirm_location. ההחלפה נוגעת
     רק בצומת הטקסט: בתוך ה-label של Vuetify יש הערת-עוגן של Vue (<!---->), ו-textContent= היה מוחק אותה.
   נכשל-פתוח. בדיקה: window.MH_LANG.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_LANG__) { return; }
  window.__MH_LANG__ = true;
  var VERSION = '1.7.0';
  /* סלקטור → { אנגלית: עברית } */
  var MAP = [
    /* '.product-customizable-tag' "Customizable" → "ניתן להתאמה" — הוסר 23.10 (מת: היום Hyperzod מציירת שם
       common.customize || "Customize"; המחרוזת "Customizable" לא קיימת בבילד, כך שההחלפה לא תפסה כלום) */
    /* מסך הוספת כתובת (22.9): כותרת רשימת התוצאות ותווית סוג הכתובת */
    { sel: '.scheme-location-results-heading', text: { 'Search Results': 'תוצאות חיפוש' } },
    /* (6.10) מסך "אישור מקום" אחרי בחירת תוצאה במודאל המיקום: כפתור החזרה לחיפוש (מחרוזת קשיחה באנגלית) */
    { sel: '#SearchLocationBackBtn + span', text: { 'Search Location': 'חזרה לחיפוש' } },
    /* 23.10 (ניקוי 2): המפתח 'SAVE ADDRESS AS' הוסר — בבילד התווית היא המחרוזת הקבועה "Save address as" (האותיות הגדולות הן
       text-transform של CSS, ה-textContent לא משתנה); "SAVE ADDRESS AS" לא קיים בשום chunk */
    { sel: '#AddressSelectType label', text: { 'Save address as': 'לשמור את הכתובת בתור' } },
    /* (29.9) השדה שנפתח ב"אחרים": שתי התוויות של Vuetify — במנוחה (#OtherType-label) והצפה (בתוך .v-field__outline) */
    /* \n = שבירת שורה בתווית במנוחה (white-space: pre-line בחלק 44); בתווית הצפה היא נהיית רווח */
    { sel: '[data-ref="OtherType"] .v-field-label', text: { 'Save as': 'אחר - מה הכתובת הזאת בשבילך?\n(לדוגמא - הבית של משה)' } },
    /* מסך "ניהול כתובות" (23.9): תג הכתובת הפעילה, טעינה, וחלונית "אפשרויות כתובת" (מחרוזות קשיחות באנגלית בקוד של Hyperzod) */
    /* 28.12: כותרת המגירה "הוספת כתובת" במחשב, מחרוזת קשיחה באנגלית אצל Hyperzod (בטלפון ובעריכה היא מהחבילה). div:first-child = רק הכותרת, בלי כפתור הסגירה */
    { sel: '.delivery-address.scheme-address-editor .v-card-title > div:first-child', text: { 'Add New Address': 'הוסף כתובת חדשה' } },
    /* 28.12: התג בקופה ליד כתובת שהעסק לא מגיע אליה, מחרוזות קשיחות באנגלית (טלפון / מחשב) */
    { sel: '.address-card span', text: { 'Unserviceable': 'אין משלוח לכתובת', 'Not Serviceable': 'אין משלוח לכתובת' } },
    { sel: '#addresses .scheme-status-badge', text: { 'Active': 'פעילה' } },
    { sel: '#addresses p.tw-mt-4', text: { 'Loading Addresses...': 'טוען כתובות...' } },
    { sel: '.v-bottom-sheet__content .half-sheet__header', text: { 'Address options': 'אפשרויות כתובת' } },   /* 23.12 (h8BT8wnw): הכותרת עברה מ-.v-card-title */
    { sel: '.v-bottom-sheet__content .tw-h-\\[44px\\].tw-cursor-pointer span.tw-font-medium', text: { 'Edit': 'עריכה', 'Delete': 'מחיקה' } },
    /* 31.12: "שכחתי סיסמה", מסך הסיסמה החדשה. div:not(:has(*)) = רק הכותרת עצמה, לא השורה שיש בה גם כפתור חזרה */
    { sel: '.scheme-auth-panel .v-card-title div:not(:has(*))', text: { 'Enter new password': 'סיסמה חדשה' } },
    { sel: '.login-btn .v-btn__content', text: { 'Set Password': 'שמירת הסיסמה' } },
    { sel: '.auth-input .v-messages__message', text: { 'minimum 6 characters': 'לפחות 6 תווים', 'Passwords does not match.': 'הסיסמאות לא זהות' } },
    /* 31.12 (בילד DKODfx_X): משיכה לרענון בדף ההזמנות שלא הצליחה */
    { sel: '#orders-pull-body > [role="alert"] > *', text: { 'Unable to refresh orders.': 'ההזמנות לא התעדכנו.', 'Retry': 'נסו שוב' } }
  ];
  /* החלפת תחילית בתוך טקסט קיים (לא שוויון מלא), לאלמנטים שהטקסט שלהם מורכב מתווית + ערך */
  var PREFIX = [
    { sel: '#SelectAddress .v-card-text > div[data-test-id^="test-id-"] div', from: 'Phone:', to: 'טלפון:' },
    { sel: '.scheme-location-master .search-results p', from: 'No results found for', to: 'לא נמצאו תוצאות עבור' },
    { sel: '#addresses div.tw-font-inter.tw-text-xs', from: 'Phone:', to: 'טלפון:' }
  ];
  var stats = { version: VERSION, replaced: 0, scans: 0 };
  /* מחליף את צומת הטקסט היחיד (ולא את כל התוכן) — הערות-עוגן של Vue בתוך האלמנט נשארות במקומן */
  function setText(el, he) {
    var t = null, n = 0;
    for (var c = el.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 3 && c.nodeValue.trim()) { t = c; n++; }
      else if (c.nodeType === 1) { n = 2; break; }
    }
    if (n === 1) { t.nodeValue = he; } else { el.textContent = he; }
  }
  function sync() {
    stats.scans++;
    for (var i = 0; i < MAP.length; i++) {
      var els = document.querySelectorAll(MAP[i].sel);
      for (var j = 0; j < els.length; j++) {
        var t = (els[j].textContent || '').trim();
        var he = MAP[i].text[t];
        if (he && els[j].textContent !== he) { setText(els[j], he); stats.replaced++; }
      }
    }
    for (var k = 0; k < PREFIX.length; k++) {
      var ps = document.querySelectorAll(PREFIX[k].sel);
      for (var n = 0; n < ps.length; n++) {
        var el = ps[n];
        if (el.children.length) { continue; }                  /* רק אלמנט עלה, לא מכל */
        var txt = el.textContent || '';
        if (txt.indexOf(PREFIX[k].from) === -1) { continue; }
        el.textContent = txt.replace(PREFIX[k].from, PREFIX[k].to);
        stats.replaced++;
      }
    }
  }
  var pending = false;
  function schedule() { if (pending) { return; } pending = true; setTimeout(function () { pending = false; try { sync(); } catch (e) {} }, 150); }
  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) { if (muts[i].addedNodes && muts[i].addedNodes.length) { schedule(); return; } }
    }).observe(document.documentElement, { subtree: true, childList: true });
    window.addEventListener('load', schedule); schedule();
  } catch (e) { console.warn('[MH Lang] disabled:', e); }
  window.MH_LANG = { version: VERSION, sync: sync, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-lang-v1 */
})();

/* ============================================================
   שדה "הזנת כתובת ידנית" בצ'ק-אאוט של קפית — MH KafitAddr  |  v1.1.0 | 2026-10-22 (v1.0.0: 10.9)
   הבעיה: לקפית אין כרטיס כתובת (שני סוגי המשלוח שלה מוגדרים אצל Hyperzod
   כ-requires_address:false), ולכן הכתובת נכתבת בשדה טקסט חופשי — והיא מודפסת להם על הקבלה
   (הם עושים את המשלוח). לקוחות עדיין שוכחים לכתוב אותה.
   v1.0.0 (עיצוב): הבלוק מאתר את הכרטיס לפי **הטקסט** ("הזנת כתובת ידנית") ולא לפי מחלקה של Hyperzod
   (השדה מוגדר בצד המסעדן ואין לו id יציב) ומתייג אותו — ה-CSS בחלק 42.
   v1.1.0 (דוד 22.10: "להאפיר את כפתור התשלום אם לא הזינו כתובת — אבל יפה"):
     - כל עוד השדה ריק (פחות מ-MIN תווים): html.mh-kafit-needaddr → כפתור "בצע הזמנה" אפור + שורת הסבר (CSS).
     - לחיצה על הכפתור במצב הזה לא שולחת — גוללת לשדה, פותחת מקלדת ומאירה את הכרטיס לרגע.
     - שכבת ביטחון: POST /store/v1/order של קפית עם שדה ריק נחסם לפני שהוא יוצא (כמו MH NoCash).
     - נכשל-פתוח: כרטיס לא נמצא (Hyperzod/המסעדן שינו את השדה) → שום חסימה, הכול כרגיל.
   סקופ כפול ונעול: רק בדף הצ'ק-אאוט (#checkout) ורק כשעסק העגלה הוא קפית (getCartMerchant).
   בדיקה: window.MH_KAFITADDR.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_KAFITADDR__) { return; }
  window.__MH_KAFITADDR__ = true;

  var VERSION = '1.1.0';
  var MERCHANT = '6a95042205b27b504d058bc5';        /* קפית אגם אדומים */
  var NEEDLE = 'הזנת כתובת ידנית';                   /* התחלה של הכותרת; סובלני לניקוד/סימני פיסוק */
  var CARD = 'mh-kafit-addr';
  var NEED = 'mh-kafit-needaddr';                   /* על <html>: אין כתובת → הכפתור אפור */
  var MIN = 3;                                      /* כמה תווים (בלי רווחים בקצוות) נחשבים "כתבו כתובת" */
  var MSG = 'כתבו כתובת למשלוח כדי להשלים את ההזמנה';   /* דוד 22.10: בלי "מודפסת למסעדה" — לא לעיני הלקוח */
  var IS_ORDER = /\/store\/v1\/order(\?|$)/;
  var BTNS = '.place-order .v-btn, #OrderPlaceButton';   /* נייד/אפליקציה: הסרגל הצף; מחשב: הכפתור בכרטיס העגלה */
  var stats = { version: VERSION, tagged: 0, filled: 0, scans: 0, merchant: null, nudged: 0, blocked: 0, errors: 0 };

  function store() { try { return document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  function onCheckout() { return !!document.getElementById('checkout'); }
  function isKafit() {
    try {
      var m = store().getters.getCartMerchant;
      var id = m && (m.merchant_id || m._id || m.id);
      stats.merchant = id || null;
      return id === MERCHANT;
    } catch (e) { return false; }
  }

  /* הכרטיס = האב הראשון של הכותרת שמכיל גם שדה קלט */
  function cardOf(el) {
    var n = el;
    for (var i = 0; i < 8 && n && n !== document.body; i++) {
      if (n.querySelector && n.querySelector('input, textarea')) { return n; }
      n = n.parentElement;
    }
    return null;
  }
  function findCard() {
    var co = document.getElementById('checkout');
    if (!co) { return null; }
    var heads = co.querySelectorAll('h1, h2, h3, h4, h5, p, span, div, label');
    for (var i = 0; i < heads.length; i++) {
      var e = heads[i];
      if (e.children.length) { continue; }                       /* אלמנט עלה בלבד */
      if ((e.textContent || '').indexOf(NEEDLE) === -1) { continue; }
      return cardOf(e);
    }
    return null;
  }
  /* null = לא קפית / אין כרטיס גלוי → לא נוגעים (נכשל-פתוח) */
  function state() {
    if (!onCheckout() || !isKafit()) { return null; }
    var card = findCard();
    if (!card || !card.getClientRects().length) { return null; }
    var input = card.querySelector('input, textarea');
    if (!input) { return null; }
    return { card: card, input: input, empty: String(input.value || '').trim().length < MIN };
  }
  function setNeed(on) {
    var h = document.documentElement;
    if (h.classList.contains(NEED) !== on) { h.classList.toggle(NEED, on); }
    var btns = document.querySelectorAll(BTNS);
    for (var i = 0; i < btns.length; i++) { var btn = btns[i]; if (on) { btn.setAttribute('aria-disabled', 'true'); } else if (btn.getAttribute('aria-disabled') === 'true') { btn.removeAttribute('aria-disabled'); } }
  }

  function sync() {
    stats.scans++;
    var s = state();
    if (!s) {
      var old = document.querySelector('.' + CARD);
      if (old) { old.classList.remove(CARD, CARD + '-filled'); }
      setNeed(false);
      return;
    }
    var card = s.card;
    if (!card.classList.contains(CARD)) { card.classList.add(CARD); stats.tagged++; }
    /* מצב "מולא" — כדי שההדגשה תירגע אחרי שהלקוח כתב */
    var filled = !s.empty;
    if (card.classList.contains(CARD + '-filled') !== filled) {
      card.classList.toggle(CARD + '-filled', filled);
      if (filled) { stats.filled++; }
    }
    setNeed(s.empty);
    if (!s.input.__mhKafitBound) {
      s.input.__mhKafitBound = true;
      s.input.addEventListener('input', function () { try { sync(); } catch (e) {} });   /* מיידי: הכפתור חוזר לאדום תוך כדי הקלדה */
      s.input.addEventListener('blur', schedule);
    }
  }

  /* לחיצה על "בצע הזמנה" בלי כתובת: לא שולחים — מקלדת על השדה, גלילה אליו והארה קצרה */
  function nudge(s) {
    stats.nudged++;
    try { s.input.focus({ preventScroll: true }); } catch (e) { try { s.input.focus(); } catch (e2) {} }   /* בתוך הלחיצה — אחרת iOS לא פותח מקלדת */
    try { s.card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { s.card.scrollIntoView(); }
    s.card.classList.remove(CARD + '-nudge'); void s.card.offsetWidth; s.card.classList.add(CARD + '-nudge');
    setTimeout(function () { s.card.classList.remove(CARD + '-nudge'); }, 1300);
  }
  document.addEventListener('click', function (e) {
    try {
      if (!document.documentElement.classList.contains(NEED)) { return; }
      var t = e.target;
      if (!t || !t.closest || !t.closest('.place-order, #OrderPlaceButton')) { return; }
      var s = state();
      if (!s || !s.empty) { sync(); return; }                    /* כבר כתבו / לא קפית → ממשיכים כרגיל */
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      var x = t.closest('.v-bottom-sheet__content'); x = x && x.querySelector('.sheet-close-btn');
      if (x) { x.click(); setTimeout(function () { nudge(s); }, 450); return; }   /* 23.12: הכפתור שבתוך "פרטי חשבון" — סוגרים את החלונית, השדה מאחוריה */
      nudge(s);
    } catch (er) { stats.errors++; }
  }, true);

  /* שכבת ביטחון: הבקשה עצמה. true = מותר לשלוח */
  function guard(body) {
    if (typeof body !== 'string') { return true; }
    var o; try { o = JSON.parse(body); } catch (e) { return true; }
    if (!o || o.merchant_id !== MERCHANT) { return true; }
    var s = state();
    if (!s || !s.empty) { return true; }
    stats.blocked++;
    console.warn('[MH KafitAddr] 🛑 הזמנה בלי כתובת נחסמה');
    setTimeout(function () { try { var st = store(); if (st) { st.commit('setToast', { message: MSG, color: 'red', show: true }); } } catch (e) {} try { nudge(s); } catch (e) {} }, 200);
    return false;
  }
  try {
    var XP = XMLHttpRequest.prototype, _o = XP.open, _s = XP.send;
    XP.open = function (m, url) {
      try { this.__mhKafitOrder = String(m).toUpperCase() === 'POST' && IS_ORDER.test(String(url || '')); } catch (e) {}
      return _o.apply(this, arguments);
    };
    XP.send = function (b) {
      if (this.__mhKafitOrder) {
        var ok = true;
        try { ok = guard(b); } catch (e) { stats.errors++; ok = true; }
        if (!ok) { throw new Error('MH KafitAddr: חסרה כתובת למשלוח'); }
      }
      return _s.apply(this, arguments);
    };
  } catch (e) { stats.errors++; }
  try {
    var _f = window.fetch;
    if (typeof _f === 'function') {
      window.fetch = function (input, init) {
        try {
          var u = typeof input === 'string' ? input : ((input && input.url) || '');
          var M = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
          if (M === 'POST' && IS_ORDER.test(u) && init && typeof init.body === 'string' && !guard(init.body)) {
            return Promise.reject(new Error('MH KafitAddr: חסרה כתובת למשלוח'));
          }
        } catch (e) { stats.errors++; }
        return _f.apply(this, arguments);
      };
    }
  } catch (e) { stats.errors++; }

  var pending = false;
  function schedule() { if (pending) { return; } pending = true; setTimeout(function () { pending = false; try { sync(); } catch (e) {} }, 180); }
  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) { if (muts[i].addedNodes && muts[i].addedNodes.length) { schedule(); return; } }
    }).observe(document.documentElement, { subtree: true, childList: true });
    window.addEventListener('load', schedule); schedule();
  } catch (e) { console.warn('[MH KafitAddr] disabled:', e); }

  window.MH_KAFITADDR = { version: VERSION, sync: sync, merchant: MERCHANT, state: function () { var s = state(); return s ? { empty: s.empty } : null; }, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-kafitaddr-v1 */
})();

/* =========================================================
   MH FullName v1.0.0 | 2026-09-10 — חובה שם פרטי + שם משפחה בהרשמה
   למה: Grow דוחה שם של מילה אחת ביצירת קישור תשלום ("שדה לא תקין: pageFieldSettings[fullName]") —
   לקוחות שנרשמו עם שם פרטי בלבד לא הצליחו לשלם באשראי (כ-40 ניסיונות של 7 לקוחות, 8–10.9.2026).
   שרת הסליקה (render-starter/grow.js) כבר מוסיף אות לשם של מילה אחת, וכאן סוגרים את המקור:
   בטופס ההרשמה של Hyperzod יש שדה שם אחד בלבד (#firstName; last_name נשלח null, אין שדה משפחה).
   דורשים לפחות שתי מילים של 2+ אותיות: רמז קבוע מתחת לשדה, ובלחיצה על "הרשמה"/Enter עם פחות
   מזה — חסימה (capture, לפני ה-handler של Vue) + הודעה אדומה + פוקוס לשדה. ההודעה נעלמת כשהשם תקין.
   נכשל-פתוח: אין #firstName → כלום. סקופ: הטופס שמכיל את #firstName בלבד. CSS: חלק 43 ב-global-cdn.css.
   ========================================================= */
(function () {
  'use strict';
  if (window.__MH_FULLNAME__) { return; }
  window.__MH_FULLNAME__ = true;
  var VERSION = '1.0.0', MIN_WORDS = 2, MIN_LEN = 2;
  var HINT = 'שם פרטי ושם משפחה (למשל: לינוי ארונציק)';
  var ERR = 'חובה שם פרטי וגם שם משפחה — בלי שם משפחה התשלום באשראי לא עובר';
  var stats = { hints: 0, blocked: 0, passed: 0 };

  function words(v) {
    return String(v || '').trim().split(/\s+/).filter(function (w) { return w.replace(/[^\p{L}]/gu, '').length >= MIN_LEN; }).length;
  }
  function ok(input) { return words(input.value) >= MIN_WORDS; }
  function wrap(input) { return input.closest('.v-input') || input.parentElement; }
  function hintOf(w) { var n = w && w.nextElementSibling; return n && n.classList && n.classList.contains('mh-fullname-hint') ? n : null; }
  function setState(input, error) {
    var w = wrap(input), h = hintOf(w);
    if (!w || !h) { return; }
    w.classList.toggle('mh-fullname-error', !!error);
    h.textContent = error ? ERR : HINT;
  }
  function block(e, input) {
    e.preventDefault(); e.stopImmediatePropagation();
    stats.blocked++; setState(input, true);
    try { input.focus(); } catch (x) {}
  }
  function attach(input) {
    if (input.__mhFullName) { return; }
    input.__mhFullName = true;
    var w = wrap(input); if (!w) { return; }
    var h = document.createElement('div'); h.className = 'mh-fullname-hint'; h.textContent = HINT;
    w.insertAdjacentElement('afterend', h); stats.hints++;
    try { input.setAttribute('autocomplete', 'name'); input.setAttribute('placeholder', 'שם פרטי ושם משפחה'); } catch (e) {}
    input.addEventListener('input', function () { if (ok(input)) { setState(input, false); } });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !ok(input)) { block(e, input); } }, true);
    var form = input.closest('form'); if (!form) { return; }
    form.addEventListener('submit', function (e) { if (!ok(input)) { block(e, input); } else { stats.passed++; } }, true);
    form.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('button[type="submit"], .login-btn') : null;
      if (btn && !ok(input)) { block(e, input); }
    }, true);
  }
  function scan() { var input = document.getElementById('firstName'); if (input && input.tagName === 'INPUT') { attach(input); } }
  var pending = false;
  function schedule() { if (pending) { return; } pending = true; setTimeout(function () { pending = false; try { scan(); } catch (e) {} }, 150); }
  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) { if (muts[i].addedNodes && muts[i].addedNodes.length) { schedule(); return; } }
    }).observe(document.documentElement, { subtree: true, childList: true });
    window.addEventListener('load', schedule); schedule();
  } catch (e) { console.warn('[MH FullName] disabled:', e); }

  window.MH_FULLNAME = { version: VERSION, words: words, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-fullname-v1 */
})();

/* ============================================================
   רחובות שגוגל לא מכיר — MH Streets  |  v1.1.0 | 2026-12-28 (v1.1.0: גם כפר אדומים, ישוב = איבר רביעי בשורה; חיפוש בלי ה"א הידיעה. v1.0.2, 22.9: ניסוחים לבקשת דוד — placeholder 'כתובת בגוש אדומים', תג 'רחוב חדש · אשרו את המיקום במפה')
   הבעיה (לקוח אמיתי, 22.9): "הפסנתר" ו"הר הלבונה" לא נמצאו בחיפוש הכתובת. חיפוש
   הכתובות של Hyperzod עובר דרך Google Places (השרת שלהם, /store/v1/places/search),
   ול-Google פשוט אין את הרחובות החדשים של מעלה אדומים (נבדק גם Mapbox ו-OSM: אין).
   ביקורת של 167 הרחובות הרשמיים (מאגר הרחובות הממשלתי): ~20 רחובות לא נמצאים ב-Google.
   הפתרון: טבלה מקומית של רחובות העיר עם נקודת אמצע הרחוב מהמפה הממשלתית (GovMap,
   מפ"י). כשלקוח מקליד רחוב מהטבלה ו-Google לא מחזירה שורת רחוב מתאימה — מוסיפים
   תוצאה משלנו בראש הרשימה. הבחירה עוברת בנתיב ה-Mapbox הקיים של Hyperzod (אובייקט
   mapbox_data עם center) — בלי קריאת רשת, בלי שינוי בקוד שלהם — והלקוח מדייק את
   הסיכה במפה (המסך ממילא מבקש "הזז את הסיכה למיקום המסירה המדויק").
   שני נתיבים ברכיב (location-master): (1) גוגל הצליחה → הרשימה מגיעה מ-Vuex (getSearchedLocations);
   (2) גוגל החזירה "No results"/נכשלה/עברה 2 שניות → הרכיב נופל בשקט ל-Mapbox ומציב את התשובה
   ישירות (this.locations), בלי Vuex. לכן: בנתיב 1 מוסיפים ל-store (ומחזירים הצלחה כשיש לנו
   התאמה, כדי שהרכיב לא יברח ל-Mapbox); בנתיב 2 עוטפים את fetch של Mapbox ומקדימים את
   הרחובות שלנו כ-features (נמדד חי 22.9: "הר הלבונה" → גוגל "No results" → Mapbox החזירה
   "הלבונה, בנימינה" ודרסה את ההזרקה — v1.0.1).
   סקופ: פעולת ה-Vuex "searchLocation" + בקשות fetch ל-api.mapbox.com/geocoding בלבד.
   לא נוגע בשמירה, בתשלום או באזורי המשלוח.
   נכשל-פתוח: אין store → כלום; שגיאה → התוצאות של Google כרגיל.
   רענון הטבלה: node tools/streets-govmap.mjs (ראו DESIGN_METHOD).
   בדיקה: window.MH_STREETS.stats() / window.MH_STREETS.find('הפסנתר 8')
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_STREETS__) { return; }
  window.__MH_STREETS__ = true;
  var VERSION = '1.1.0', CITY = 'מעלה אדומים', MAX = 3;
  /* [שם רחוב לתצוגה, lat, lng] — מקור: GovMap 22.9.2026 (146 רחובות; 4 שאין להם מיקום בשום מפה: הזוגן, החורן, החלמונית, השרון) */
  var STREETS = [
  ["אבני החושן",31.775122,35.301897],
  ["אגן הסהר",31.769039,35.291484],
  ["אוגדה",31.793437,35.328289],
  ["אופירה",31.79589,35.337204],
  ["איבי הנחל",31.774834,35.291149],
  ["בית בלתין",31.769042,35.299457],
  ["בת נדיב",31.773235,35.291128],
  ["גבעת המיסדים",31.801259,35.329444],
  ["דקלה",31.786025,35.332016],
  ["הגיא",31.77817,35.301473],
  ["הר הצופים",31.774435,35.293464],
  ["ימית",31.797129,35.336268],
  ["מדבר יהודה",31.774428,35.295765],
  ["מצפה נבו",31.794209,35.302088],
  ["קדם",31.775905,35.304293],
  ["האבן",31.779344,35.312294],
  ["האורן",31.766675,35.300192],
  ["האזוב",31.768908,35.306884],
  ["האלה",31.765987,35.300497],
  ["האלמוג",31.790038,35.3095],
  ["הארד",31.786332,35.309126],
  ["האשל",31.767128,35.296287],
  ["הבזלת",31.781034,35.315499],
  ["הגביש",31.781304,35.311528],
  ["הגומא",31.769573,35.304062],
  ["הגזית",31.780252,35.313313],
  ["הגילגל",31.796219,35.30375],
  ["הגיר",31.779829,35.30928],
  ["הגעש",31.782487,35.311735],
  ["הגרניט",31.779468,35.310218],
  ["הגתית",31.783333,35.299727],
  ["הדקל",31.764724,35.2999],
  ["הזיתים",31.770178,35.300137],
  ["החומה",31.787716,35.310006],
  ["החליל",31.780315,35.295168],
  ["החלמיש",31.781328,35.309937],
  ["החצוצרה",31.785296,35.299101],
  ["החרסית",31.776608,35.312904],
  ["הכורכר",31.78963,35.309306],
  ["הכינור",31.782479,35.29707],
  ["הכרכום",31.770543,35.307233],
  ["המצדים",31.780756,35.302808],
  ["המצוק",31.778599,35.306374],
  ["המצילתים",31.786472,35.298003],
  ["המרווה",31.767528,35.298846],
  ["הנבל",31.783901,35.299328],
  ["הנחושת",31.79196,35.310367],
  ["הנחלים",31.777646,35.297999],
  ["הנטיף",31.788267,35.309782],
  ["הניקרה",31.77785,35.310543],
  ["העוגב",31.781551,35.298961],
  ["העירית",31.769192,35.307504],
  ["הענבל",31.785895,35.29965],
  ["הענבר",31.778182,35.315532],
  ["הערבה",31.768046,35.304831],
  ["העשור",31.781197,35.297101],
  ["הפסנתר",31.781583,35.30037],
  ["הפעמון",31.784854,35.299495],
  ["הפרג",31.76957,35.308013],
  ["הצוק",31.789356,35.312344],
  ["הצור",31.782152,35.313962],
  ["הצורן",31.777805,35.3123],
  ["הציפחה",31.777891,35.313206],
  ["הצלף",31.771157,35.311283],
  ["הצלצל",31.783048,35.298532],
  ["הצפצפה",31.767797,35.300869],
  ["הקירטון",31.777975,35.30699],
  ["הקנה",31.768617,35.304908],
  ["הקרן",31.780144,35.295905],
  ["הקתרוס",31.787052,35.297256],
  ["הר גדור",31.770846,35.300069],
  ["הר הלבונה",31.773484,35.301669],
  ["הר מיכוור",31.771483,35.300486],
  ["הר סרטבה",31.769966,35.299806],
  ["הרותם",31.766454,35.302202],
  ["הרכס",31.781768,35.311366],
  ["השונית",31.779346,35.31419],
  ["השופר",31.777429,35.295528],
  ["השחם",31.783505,35.312559],
  ["השיזף",31.766198,35.295486],
  ["השיטה",31.76668,35.294966],
  ["השיש",31.783897,35.311164],
  ["השמינית",31.777881,35.294393],
  ["השקמה",31.767174,35.297295],
  ["השרך",31.76986,35.305407],
  ["התוף",31.778296,35.294559],
  ["התלתן",31.767243,35.302737],
  ["חגוי הסלע",31.769183,35.293162],
  ["חוט השני",31.771249,35.292941],
  ["חולית",31.794464,35.337742],
  ["חלוקי הנחל",31.789078,35.309029],
  ["חרובית",31.788885,35.338732],
  ["יהלום",31.77351,35.298898],
  ["כוכב הירדן",31.769523,35.299365],
  ["מבוא האורים",31.777163,35.302083],
  ["מבוא האלון",31.767479,35.301996],
  ["מבוא האשלג",31.783879,35.315275],
  ["הגבים",31.778834,35.298571],
  ["הורקניה",31.779753,35.302049],
  ["מבוא המלוח",31.765767,35.303211],
  ["מבוא המשרוקית",31.780158,35.29812],
  ["מבוא הר הזיתים",31.773191,35.294971],
  ["הרודיון",31.780797,35.303505],
  ["מבוא השליש",31.779801,35.299347],
  ["מבוא יפה נוף",31.784647,35.312107],
  ["מבוא נחל ערוגות",31.773552,35.297395],
  ["מדליקי המשואות",31.770039,35.299252],
  ["נאות סיני",31.788169,35.344271],
  ["נביעות",31.788151,35.330358],
  ["נופי הסלע",31.782891,35.310066],
  ["אפיקים",31.777312,35.299782],
  ["האפוד",31.775056,35.302466],
  ["העשרה",31.797685,35.328816],
  ["הקרונית",31.777158,35.297006],
  ["סופה",31.794001,35.330799],
  ["אודם",31.775239,35.302183],
  ["ברקת",31.775543,35.301368],
  ["לשם",31.77547,35.301792],
  ["נופך",31.776019,35.301426],
  ["נחל אוג",31.778851,35.301406],
  ["נחל בוקק",31.777942,35.300731],
  ["נחל גורפן",31.777858,35.300085],
  ["נחל דרגות",31.777776,35.299998],
  ["נחל הרדוף",31.777569,35.299267],
  ["נחל ורדית",31.777492,35.298704],
  ["נחל זוהר",31.777663,35.298627],
  ["נחל חבר",31.776906,35.29811],
  ["נחל טור",31.77672,35.298147],
  ["נחל יעלים",31.775965,35.297889],
  ["ספיר",31.775824,35.300813],
  ["פטדה",31.775711,35.302368],
  ["שוהם",31.775611,35.301818],
  ["תרשיש",31.775867,35.301551],
  ["עצמונה",31.789807,35.343648],
  ["עת הזמיר",31.775303,35.290096],
  ["פרי גן",31.794537,35.329668],
  ["פרי מגדים",31.771467,35.29387],
  ["פריאל",31.794407,35.334675],
  ["צמח השדה",31.767053,35.301627],
  ["קדש ברנע",31.789204,35.328246],
  ["קול התור",31.771219,35.291951],
  ["החברה הכלכלית",31.787582,35.335798],
  ["שדות",31.791376,35.340807],
  ["כלי שיר",31.779524,35.296279],
  ["שלהבת",31.787469,35.329969],
  ["תלמי יוסף",31.790594,35.332429],
  /* 28.12, כפר אדומים: הרחובות מהרשימה הרשמית שהחיפוש לא מחזיר (audit: capture/burekas-28.12/audit2.py). נקודות: OpenStreetMap ו-reverseGeocode של Hyperzod */
  ["ערבות הנחל",31.8231,35.342,"כפר אדומים"],
  ["ארץ חיטה",31.82313,35.33278,"כפר אדומים"],
  ["כפות תמרים",31.823,35.33211,"כפר אדומים"],
  ["פרי הגפן",31.82243,35.33291,"כפר אדומים"]
];
  var PREF = /^(סמטת|סמ|שכונת|שכ|שדרות|שד|מבוא|נתיב|משעול|רחוב|רח|דרך|ככר|כיכר)\s+/;
  var CITY_WORDS = ['מעלה', 'כפר', 'אדומים', 'ישראל'];
  function norm(s) {
    return String(s || '').replace(/["'׳״]/g, '').replace(/[‎‏‪-‮]/g, '')
      .replace(/[-–—,]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  var INDEX = STREETS.map(function (r) {
    var full = norm(r[0]);
    return { name: r[0], city: r[3] || CITY, full: full, core: full.replace(PREF, ''), lat: r[1], lng: r[2] };
  });
  /* "הפסנתר 8 מעלה אדומים" → { key:'הפסנתר', num:'8' }. מילות העיר (גם חלקיות, בזמן הקלדה) נזרקות. */
  function parse(q) {
    var toks = norm(q).split(' ').filter(Boolean), words = [], num = '';
    for (var i = 0; i < toks.length; i++) {
      if (!num && /^\d{1,4}[א-ת]?$/.test(toks[i])) { num = toks[i]; break; }   /* אחרי המספר מגיעה רק העיר */
      words.push(toks[i]);
    }
    if (!num) {
      while (words.length > 1) {                                        /* "הפסנתר מעל" → "הפסנתר" */
        var last = words[words.length - 1], cityish = false;
        for (var c = 0; c < CITY_WORDS.length; c++) { if (last.length >= 2 && CITY_WORDS[c].indexOf(last) === 0) { cityish = true; } }
        if (!cityish) { break; }
        words.pop();
      }
    }
    return { key: norm(words.join(' ')).replace(PREF, ''), num: num };
  }
  function bare(t) { return t.replace(/(^| )ה/g, '$1'); }
  function find(q) {
    var p = parse(q);
    if (p.key.length < 2) { return []; }
    var exact = [], starts = [];
    for (var i = 0; i < INDEX.length; i++) {
      var s = INDEX[i];
      if (s.core === p.key || s.full === p.key) { exact.push(s); }
      else if (s.core.indexOf(p.key) === 0 || s.full.indexOf(p.key) === 0) { starts.push(s); }
    }
    if (!exact.length && !starts.length) { exact = INDEX.filter(function (s) { return bare(s.core) === bare(p.key); }); }   /* "ערבות נחל" = "ערבות הנחל" */
    return exact.concat(starts).slice(0, MAX).map(function (s) { return { street: s, num: p.num }; });
  }
  /* Google כבר החזירה שורת רחוב (לא עסק) לרחוב הזה בעיר? אז אין מה להוסיף. */
  function googleHas(list, s) {
    for (var i = 0; i < list.length; i++) {
      var a = norm(list[i] && list[i].address);
      if (a.indexOf(s.city) === -1) { continue; }
      var head = a.split(' ' + s.city)[0].replace(PREF, '').replace(/\s+\d{1,4}[א-ת]?$/, '').trim();
      if (head === s.full || bare(head) === bare(s.core)) { return true; }
    }
    return false;
  }
  function makeResult(m) {
    var s = m.street, label = s.name + (m.num ? ' ' + m.num : '');
    var placeName = label + ', ' + s.city + ', ישראל';
    return {
      address: label + ', ' + s.city + ' <span class="mh-st-tag">' + (s.city === CITY ? 'רחוב חדש · ' : '') + 'אשרו את המיקום במפה</span>',
      place_id: 'mh-street:' + label,
      mapbox_data: {
        id: 'mh.' + label, type: 'Feature', place_type: ['address'], text: label, place_name: placeName,
        center: [s.lng, s.lat], geometry: { type: 'Point', coordinates: [s.lng, s.lat] },
        context: [{ id: 'place.mh', text: s.city }, { id: 'region.mh', text: 'מחוז ירושלים' }, { id: 'country.mh', text: 'ישראל', short_code: 'il' }]
      }
    };
  }
  var stats = { version: VERSION, hooked: false, fetchHooked: false, searches: 0, injected: 0, rescued: 0, mapboxInjected: 0, last: null, streets: STREETS.length };
  function augment(store, q) {
    var matches = find(q);
    if (!matches.length) { return; }
    var list = (store.getters.getSearchedLocations || []).slice();
    var add = [];
    for (var i = 0; i < matches.length; i++) {
      if (!googleHas(list, matches[i].street)) { add.push(makeResult(matches[i])); }
    }
    if (!add.length) { return false; }
    stats.injected += add.length;
    stats.last = { q: q, added: add.map(function (r) { return r.mapbox_data.place_name; }) };
    store.commit('setSearchedLocations', add.concat(list));
    return true;
  }
  function hook(store) {
    var orig = store.dispatch;
    store.dispatch = function (type, payload) {
      var p = orig.apply(this, arguments);
      try {
        if (type === 'searchLocation' && payload && payload.q) {
          stats.searches++;
          var q = payload.q;
          p = p.then(function (r) {
            var added = false;
            try { added = augment(store, q); } catch (e) { console.warn('[MH Streets]', e); }
            /* גוגל "No results" (r = מחרוזת) + יש לנו רחוב → מדווחים הצלחה, אחרת הרכיב בורח ל-Mapbox ודורס */
            return (added && r !== 1) ? (stats.rescued++, 1) : r;
          }, function (e) { try { augment(store, q); } catch (e2) {} throw e; });
        }
      } catch (e) { console.warn('[MH Streets]', e); }
      return p;
    };
    stats.hooked = true;
  }
  /* נתיב Mapbox: הרכיב קורא fetch('https://api.mapbox.com/geocoding/v5/mapbox.places/<q>.json?…') ומציב
     u.features ישירות. מקדימים features בפורמט Mapbox (place_name נקי — הוא נשמר ככתובת). */
  function mapboxFeature(m) {
    var s = m.street, label = s.name + (m.num ? ' ' + m.num : '');
    return { id: 'mh.' + label, type: 'Feature', place_type: ['address'], relevance: 1, text: label,
      place_name: label + ', ' + s.city + ', ישראל', center: [s.lng, s.lat], geometry: { type: 'Point', coordinates: [s.lng, s.lat] },
      context: [{ id: 'place.mh', text: s.city }, { id: 'region.mh', text: 'מחוז ירושלים' }, { id: 'country.mh', text: 'ישראל', short_code: 'il' }] };
  }
  function hookFetch() {
    if (typeof window.fetch !== 'function') { return; }
    var orig = window.fetch;
    window.fetch = function (input) {
      var url = (typeof input === 'string') ? input : (input && input.url) || '';
      var mm = /api\.mapbox\.com\/geocoding\/v5\/mapbox\.places\/([^?]+)\.json/.exec(url);
      if (!mm) { return orig.apply(this, arguments); }
      var q = ''; try { q = decodeURIComponent(mm[1]); } catch (e) { return orig.apply(this, arguments); }
      var matches = find(q);
      var p = orig.apply(this, arguments);
      if (!matches.length) { return p; }
      return p.then(function (res) {
        return res.clone().json().then(function (json) {
          var feats = (json && json.features) || [];
          var have = feats.map(function (f) { return { address: f.place_name }; });
          var add = [];
          for (var i = 0; i < matches.length; i++) { if (!googleHas(have, matches[i].street)) { add.push(mapboxFeature(matches[i])); } }
          if (!add.length) { return res; }
          stats.mapboxInjected += add.length;
          stats.last = { q: q, added: add.map(function (f) { return f.place_name; }), via: 'mapbox' };
          json.features = add.concat(feats);
          return new Response(JSON.stringify(json), { status: 200, headers: { 'Content-Type': 'application/json' } });
        }, function () { return res; });
      });
    };
    stats.fetchHooked = true;
  }
  try { hookFetch(); } catch (e) { console.warn('[MH Streets] fetch hook', e); }
  /* תרגום placeholder חסר בחבילת השפה ("Search for area or address") — טקסט בלבד */
  function placeholder() {
    var els = document.querySelectorAll('.scheme-location-master input#search');
    for (var i = 0; i < els.length; i++) {
      if (/^Search for area/i.test(els[i].placeholder || '')) { els[i].placeholder = 'כתובת בגוש אדומים'; }
    }
  }
  var tries = 0;
  function boot() {
    try {
      var app = document.getElementById('app');
      var store = app && app.__vue_app__ && app.__vue_app__.config.globalProperties.$store;
      if (store && typeof store.dispatch === 'function') { hook(store); return; }
    } catch (e) {}
    if (++tries < 40) { setTimeout(boot, 250); }
  }
  boot();
  try {
    var pend = false;
    new MutationObserver(function () { if (pend) { return; } pend = true; setTimeout(function () { pend = false; placeholder(); }, 200); })
      .observe(document.documentElement, { subtree: true, childList: true });
  } catch (e) {}
  window.MH_STREETS = { version: VERSION, find: find, parse: parse, mapboxFeature: mapboxFeature, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-streets-v1 */
})();

/* ============================================================
   בועת וואטסאפ צפה — MH WhatsApp  |  v1.0.4 | 2026-11-28 (v1.0.3: 28.10, v1.0.2: 28.9)
   בקשת דוד: בועה קטנה עם סמל וואטסאפ בדף הבית ובדפי העסקים, שלא מתנגשת בכלום.
   מה הבלוק עושה: יוצר <a id="mh-wa"> אחד (העיצוב בחלק 45), ומדליק/מכבה .mh-wa-on לפי:
     - מסלול: דף הבית (/, /he, /he/home) — אחרי 1.2 שניות; דף עסק (/he/m/<slug>/<id>) —
       רק אחרי שהלקוח גלל ~160px בתוך .merchant-page (לא מכסה את ההירו). כל דף אחר
       (צ'ק-אאוט, חיפוש, עמוד מוצר, כתובות, דפי מידע) — מוסתר.
     - שכבות: כל חלונית (.v-overlay--active: פופאפ מוצר, עגלה, כתובת) או מגירה פעילה
       (.v-navigation-drawer--active) — מוסתר, וחוזר כשנסגרו.
     - גובה: מעל סרגל הניווט התחתון (#MultiVendorBottomNav) כשהוא מוצג, אחרת 20px —
       נמדד מה-DOM ומוזרם ל-CSS דרך --mh-wa-bottom. כפתור "המשך לתשלום" של Hyperzod
       בדף עסק יושב במרכז (x 109–280 ב-390px) — הבועה בשמאל לא נוגעת בו.
   המספר: קבוע בקוד (NUMBER) — לא נקרא מה-boot של Hyperzod (v1.0.1, ראו הערה ליד phone()).
   באפליקציה (v1.0.2): כל קישור וואטסאפ (הבועה, "דברו איתנו") נפתח דרך openNativeExternalWebview
   של Hyperzod — ראו הערה ליד המאזין בסוף הבלוק.
   v1.0.3 (28.10): MH_WA.href(text) — אותו קישור (אותו מספר) עם טקסט אחר, למסך "ההזמנה שלי" (MH OrderTrack). שום התנהגות לא השתנתה.
   v1.0.4 (28.11): data-r="home|merchant" על הבועה — בדף עסק היא קטנה ונמוכה יותר (חלק 45; מבקרי Milk: כיסתה מחיר בכרטיס).
   נכשל-פתוח: כל שגיאה = אין בועה. בדיקה: window.MH_WA.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_WA__) { return; }
  window.__MH_WA__ = true;
  var VERSION = '1.0.4', NUMBER = '972555190064';   /* אותו מספר גם ב-WA_NUMBER של MH OrderTrack (גיבוי) — לשנות בשניהם */
  var TEXT = 'שלום, אשמח לעזרה עם הזמנה במעלה המשלוחים';
  var HOME = /^\/(he\/?(home\/?)?)?$/, MERCHANT = /^\/he\/m\/[^\/]+\/[0-9a-f]{20,}\/?$/;
  var SCROLL_MIN = 160, NAV_GAP = 12, BASE_BOTTOM = 20;
  var SVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.7c0 2.5.7 4.9 2.1 7L3 29l6.5-2c2 1.1 4.2 1.6 6.5 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.3c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1.2 1.2-3.7-.3-.4a10.3 10.3 0 0 1-1.7-5.9C5.2 10 10 5.2 16 5.2S26.8 10 26.8 15.7 22 26.3 16 26.3zm5.9-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2.1-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.3 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5l-.6-.4z"/></svg>';
  var stats = { version: VERSION, route: null, shown: false, reason: '', coverBy: null, scrolled: false, bottom: BASE_BOTTOM, phone: null, toggles: 0, nativeOpens: 0 };
  var el = null, scrolledEnough = false, homeTimer = null, homeReady = false, scrollHost = null;

  /* v1.0.1 (24.9): המספר קבוע בקוד. קודם נקרא business_phone מה-boot של Hyperzod — ומכשיר עם boot ישן
     (האפליקציה שומרת אותו) שלח לקוחה למספר הישן. שינוי מספר = עריכת NUMBER כאן. */
  function phone() { return NUMBER; }
  function ensure() {
    if (el && el.isConnected) { return el; }
    el = document.getElementById('mh-wa');
    if (!el) {
      el = document.createElement('a');
      el.id = 'mh-wa';
      el.setAttribute('aria-label', 'דברו איתנו בוואטסאפ');
      el.setAttribute('title', 'דברו איתנו בוואטסאפ');
      el.setAttribute('rel', 'noopener');
      el.setAttribute('target', '_blank');   /* v1.0.2: גם באפליקציה — Hyperzod מעבירה _blank לדפדפן החיצוני */
      el.innerHTML = SVG;
      document.body.appendChild(el);
    }
    var num = phone();
    if (stats.phone !== num) { stats.phone = num; el.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(TEXT); }
    return el;
  }
  function route() {
    var p = location.pathname.replace(/\/+$/, '') || '/';
    if (HOME.test(p) || p === '/he') { return 'home'; }
    if (MERCHANT.test(p)) { return 'merchant'; }
    return null;
  }
  /* חלונית/מגירה שבאמת על המסך (Vuetify משאירה מגירות "פעילות" מחוץ למסך ובכיתה --active) */
  function visibleOnScreen(node) {
    if (!node) { return false; }
    var cs = getComputedStyle(node);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) { return false; }
    var r = node.getBoundingClientRect();
    return r.width > 20 && r.height > 20 && r.right > 0 && r.left < window.innerWidth && r.bottom > 0 && r.top < window.innerHeight;
  }
  function covered() {
    var list = document.querySelectorAll('.v-overlay--active .v-overlay__content, .v-navigation-drawer--active');
    for (var i = 0; i < list.length; i++) {
      if (visibleOnScreen(list[i])) { stats.coverBy = (list[i].className || '').toString().slice(0, 60); return true; }
    }
    stats.coverBy = null;
    return false;
  }
  function navBottom() {
    var nav = document.getElementById('MultiVendorBottomNav');
    if (!nav) { return BASE_BOTTOM; }
    var r = nav.getBoundingClientRect(), cs = getComputedStyle(nav);
    if (cs.display === 'none' || cs.visibility === 'hidden' || r.height < 10 || r.top >= window.innerHeight) { return BASE_BOTTOM; }
    return Math.round(window.innerHeight - r.top) + NAV_GAP;
  }
  /* דף עסק גולל בתוך .merchant-page במובייל ובחלון בדסקטופ — מאזינים לשניהם */
  function bindScroll(r) {
    var host = r === 'merchant' ? document.querySelector('.merchant-page') : null;
    if (host === scrollHost) { return; }
    if (scrollHost) { scrollHost.removeEventListener('scroll', onScroll); }
    scrollHost = host;
    scrolledEnough = false;
    if (host) { host.addEventListener('scroll', onScroll, { passive: true }); onScroll(); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  function onScroll() {
    if (scrolledEnough || route() !== 'merchant') { return; }
    var y = Math.max(scrollHost ? scrollHost.scrollTop : 0, window.scrollY || document.documentElement.scrollTop || 0);
    if (y >= SCROLL_MIN) { scrolledEnough = true; stats.scrolled = true; apply(); }
  }
  function apply() {
    try {
      var r = route(); stats.route = r;
      if (r === 'home' && !homeReady && !homeTimer) { homeTimer = setTimeout(function () { homeReady = true; homeTimer = null; apply(); }, 1200); }
      if (r !== 'home') { homeReady = false; if (homeTimer) { clearTimeout(homeTimer); homeTimer = null; } }
      bindScroll(r);
      var show = false, why = 'route';
      if (r === 'home') { show = homeReady; why = homeReady ? 'home' : 'home-delay'; }
      else if (r === 'merchant') { show = scrolledEnough; why = scrolledEnough ? 'merchant-scrolled' : 'merchant-top'; }
      if (show && covered()) { show = false; why = 'covered'; }
      var node = ensure();
      if (node.getAttribute('data-r') !== (r || '')) { node.setAttribute('data-r', r || ''); }
      var b = navBottom(); if (b !== stats.bottom) { stats.bottom = b; node.style.setProperty('--mh-wa-bottom', b + 'px'); }
      if (node.classList.contains('mh-wa-on') !== show) { node.classList.toggle('mh-wa-on', show); stats.toggles++; }
      stats.shown = show; stats.reason = why;
    } catch (e) { console.warn('[MH WhatsApp]', e); }
  }
  var pend = false;
  function schedule() { if (pend) { return; } pend = true; setTimeout(function () { pend = false; apply(); }, 200); }
  var lastPath = location.pathname;
  /* מסלול: בדיקה כל 400ms (SPA); מצב כללי: כל 1.5 שניות כרשת ביטחון (apply זול — כמה מדידות) */
  setInterval(function () { if (location.pathname !== lastPath) { lastPath = location.pathname; scrolledEnough = false; apply(); } }, 400);
  setInterval(apply, 1500);
  window.addEventListener('popstate', schedule);
  window.addEventListener('resize', schedule);
  /* חלוניות של Vuetify נוספות בתוך .v-overlay-container (לא ישירות ל-body) ומגירות משנות class —
     לכן subtree + class, עם דחיסה ל-200ms */
  try { new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); } catch (e) {}
  apply();
  /* v1.0.2 (28.9): באפליקציה (Android/iOS) קישור וואטסאפ שנפתח בתוך ה-WebView → wa.me מפנה ל-whatsapp://
     → "Something Went Wrong" (net::ERR_UNKNOWN_URL_SCHEME, דווח מ-OnePlus). v1.0.0 הסיר בכוונה target=_blank
     באפליקציה, וזו הייתה הטעות. עכשיו, רק באפליקציה, כל קישור http(s) לוואטסאפ — גם בדף "דברו איתנו" שאין
     בו target — נשלח ל-window.openNativeExternalWebview(url, true, {isExternalBrowser:true}): בדיוק מה ש-Hyperzod
     עושה בעצמה לכל קישור _blank באפליקציה (attachExternalLinkHandlers), ומה שדף ה-Maintenance עושה מאז 22.8
     (ריפו maale-maint-html, platform-detection.md §9.5). הלקחים משם: target=_blank לבד לא עושה כלום באנדרואיד;
     wa.me בתוך ה-WebView תמיד נכשל; ואסור לשלוח ל-ReactNativeWebView.postMessage שום הודעה משלנו — ה-onMessage
     של האפליקציה מריץ JSON.parse בלי הגנה והודעה לא מוכרת מקריסה אותה. לכן קוראים רק לפונקציה של Hyperzod.
     המאזין על window ב-capture — רץ לפני המאזין של Hyperzod על document, כך שנשלחת הודעה אחת בלבד.
     אין הפונקציה → לא נוגעים (target=_blank והמאזין של Hyperzod). */
  var WA_LINK = /^https?:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i;
  window.addEventListener('click', function (e) {
    try {
      if (!window.ReactNativeWebView || typeof window.openNativeExternalWebview !== 'function') { return; }
      var a = e.target && e.target.closest && e.target.closest('a[href]');
      if (!a || !WA_LINK.test(a.href || '')) { return; }
      e.preventDefault(); e.stopImmediatePropagation();
      window.openNativeExternalWebview(a.href, true, { isExternalBrowser: true });
      stats.nativeOpens++;
    } catch (err) { /* נכשל-פתוח: הדפדפן ימשיך כרגיל */ }
  }, true);
  window.MH_WA = { version: VERSION, apply: apply, href: function (text) { return 'https://wa.me/' + phone() + '?text=' + encodeURIComponent(text || TEXT); }, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-whatsapp-v1 */
})();

/* ============================================================
   טלפון: ישראל תמיד — MH ILPhone  |  v1.1.0 | 2026-11-24 (v1.0.0: 23.9)
   בקשת דוד: בשדה הטלפון של הוספת/עריכת כתובת, ישראל (+972) היא ברירת המחדל ותפריט המדינות
   לא נפתח בכלל. Hyperzod פותחת את הבורר על המדינה הראשונה ברשימה (אנדורה, +376) לאורחים.
   איך: מאתרים ברשימת המדינות של הבורר (.country-select-dropdown li) את "Israel" ולוחצים עליה
   דרך המאזין של Vue (li.click()) — כך הקידומת האמיתית של הטופס משתנה, לא רק התצוגה. רץ רק
   כשהדגל הנוכחי אינו ישראל, ורק בתוך #AddressInputContactPhoneNumber. הנעילה של התפריט (בלי
   חץ, בלי לחיצה, הרשימה מוסתרת) היא ב-CSS בחלק 44.
   v1.1.0 (24.11, דוד: "למה זה בוחר ארצות הברית? אנשים לא מצליחים לקבל קוד"): כניסה / הרשמה /
   שכחתי סיסמה — Hyperzod מציעה לאורח את המדינה מ-sessionStorage.geo_country, שממולא בטעינה
   מ-/public/v1/helpers/geoIp. השירות נופל לפעמים ומחזיר את ברירת המחדל שלו, ארה״ב ("default":true —
   נתפס 24.11 מכתובת ישראלית), והקוד נשלח ל-+1. כאן: geo_country תמיד IL — גם כשהתשובה מגיעה אחרי
   שהקובץ רץ (הבקשה יוצאת לפני), לכן גם עטיפה של setItem למפתח הזה בלבד. לקוח מחובר: Hyperzod לוקחת
   את המדינה שלו — לא נוגעים. הבורר נשאר פתוח: מספר מחו"ל — בוחרים מדינה ידנית.
   נכשל-פתוח: אין רשימה/אין ישראל/אין sessionStorage → כלום. בדיקה: window.MH_ILPHONE.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_ILPHONE__) { return; }
  window.__MH_ILPHONE__ = true;
  var VERSION = '1.1.0', ROOT = '#AddressInputContactPhoneNumber', WANT = 'israel';
  var stats = { version: VERSION, scans: 0, selected: 0, alreadyIL: 0, noList: 0, last: null, geo: { start: null, fixed: 0, was: null } };
  try {
    var GEO = 'geo_country', ss = window.sessionStorage, setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      if (k === GEO && this === ss && v !== 'IL') { stats.geo.was = String(v); stats.geo.fixed++; v = 'IL'; }
      return setItem.call(this, k, v);
    };
    stats.geo.start = ss.getItem(GEO);
    if (stats.geo.start !== 'IL') { ss.setItem(GEO, 'IL'); }
  } catch (e) {}
  /* v1.1.0 (24.11, דוד: "Validation Failed" בכניסה, "Invalid phone number." בהרשמה): המילוי האוטומטי של האייפון
     מכניס "+972 55-553-3212" — עם רווחים ומקפים, ולפעמים עטוף בסימני כיווניות נסתרים (U+202A…U+202C). Hyperzod לא מנקה:
     בכניסה המספר נראה לה "אימייל" (אין דגל), בהרשמה השרת דוחה אותו. כאן: בשדות הטלפון (כניסה, הרשמה, החלפת מספר, כתובת,
     פרופיל), כשאחרי ניקוי נשאר מספר — כותבים אותו כמו שמקלידים בארץ: 0555533212. רץ ב-capture על document, לפני
     ה-v-model, כך ש-Hyperzod רואה רק את המספר הנקי. אימייל / מספר חלקי / קוד האימות (#loginOTP) — לא נוגעים. */
  stats.cleaned = 0;
  var JUNK = /[\s‎‏‪-‮⁦-⁩().\-‐-―−]/g;
  function cleanPhone(raw) {
    var v = String(raw || '').replace(JUNK, '');
    if (!/^\+?\d{7,15}$/.test(v)) { return null; }
    var m = /^(?:\+|00)?972(\d{8,10})$/.exec(v);
    return m ? (m[1].charAt(0) === '0' ? m[1] : '0' + m[1]) : v;
  }
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || el.tagName !== 'INPUT' || el.id === 'loginOTP' || !(el.type === 'tel' || el.id === 'loginEmailOrNumber')) { return; }
    var v = cleanPhone(el.value);
    if (v !== null && v !== el.value) { el.value = v; stats.cleaned++; }
  }, true);
  function currentIsIsrael(cs) {
    var img = cs.querySelector('.country-select-toggle img');
    var alt = (img && (img.getAttribute('alt') || '')).toLowerCase();
    if (alt) { return alt === WANT; }
    var dial = cs.parentNode && cs.parentNode.parentNode && cs.parentNode.parentNode.querySelector('.v-field__prepend-inner');
    return !!(dial && /\+972/.test(dial.textContent));
  }
  function sync() {
    stats.scans++;
    var pickers = document.querySelectorAll(ROOT + ' .country-select');
    for (var i = 0; i < pickers.length; i++) {
      var cs = pickers[i];
      if (currentIsIsrael(cs)) { if (!cs.__mhIL) { cs.__mhIL = true; stats.alreadyIL++; } continue; }
      var items = cs.querySelectorAll('.country-select-dropdown li');
      if (!items.length) { stats.noList++; continue; }
      var hit = null;
      for (var j = 0; j < items.length; j++) {
        var name = items[j].querySelector('strong'); var code = items[j].querySelector('span');
        if ((name && name.textContent.trim().toLowerCase() === WANT) || (code && code.textContent.trim() === '+972' && name && /israel/i.test(name.textContent))) { hit = items[j]; break; }
      }
      if (!hit) { continue; }
      try { hit.click(); stats.selected++; stats.last = new Date().toISOString(); } catch (e) { console.warn('[MH ILPhone]', e); }
    }
  }
  var pend = false;
  function schedule() { if (pend) { return; } pend = true; setTimeout(function () { pend = false; try { sync(); } catch (e) {} }, 200); }
  try { new MutationObserver(schedule).observe(document.documentElement, { subtree: true, childList: true }); } catch (e) {}
  schedule();
  window.MH_ILPHONE = { version: VERSION, sync: sync, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-ilphone-v1 */
})();

/* ============================================================
   חלונית "עוד אחד עם אותן תוספות?" — MH Repeat  |  v1.1.0 | 2026-12-23 (v1.0.0: 24.9)
   הרכיב cart-item-addon-confirm של Hyperzod (#AddonsConfirmation) נפתח כשלוחצים + על מוצר עם תוספות
   שכבר בעגלה. חבילת השפה תרגמה "Repeat" ל"חזור" ו-"I'll choose" ל"בחירה" — הלקוח לא מבין מה קורה.
   הבלוק מחליף את הטקסטים (רק בתוך #AddonsConfirmation) והופך כל תוספת לגלולה (העיצוב בחלק 49).
   (v1.0.1, דוד 15.11: "בחירה" → "תוספות אחרות" במקום "לבחור מחדש")
   v1.1.0: בילד h8BT8wnw מחבר את כל התוספות למחרוזת אחת ("א, ב, ג") → הגלולות נבנות מהנתונים (getCartItem), כי בשם של
   תוספת יכול להיות פסיק. המחרוזת לא זהה לנתונים → נשארת כמו שהיא.
   נכשל-פתוח. בדיקה: window.MH_REPEAT.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_REPEAT__) { return; }
  window.__MH_REPEAT__ = true;
  var VERSION = '1.1.0', ROOT = '#AddonsConfirmation';
  var TEXT = [
    { sel: '.v-card-text > .tw-font-semibold', from: ['הבחירות הקודמות שלך', 'Your previous choices'], to: 'להוסיף עוד אחד עם אותן תוספות?' },
    { sel: '.repeat-ntn .v-btn__content', from: ['חזור', 'Repeat'], to: 'כן, אותו דבר' },
    { sel: '.chose-btn .v-btn__content', from: ['בחירה', "I'll choose", 'Choose'], to: 'תוספות אחרות' },
    { sel: '.scheme-addon-confirm__muted', from: ['No customizations added'], to: 'בלי תוספות' }
  ];
  var stats = { version: VERSION, applied: 0, pills: 0, seen: 0 };
  function apply() {
    try {
      var root = document.querySelector(ROOT);
      if (!root) { return; }
      stats.seen++;
      for (var i = 0; i < TEXT.length; i++) {
        var els = root.querySelectorAll(TEXT[i].sel);
        for (var j = 0; j < els.length; j++) {
          var t = (els[j].textContent || '').trim();
          if (TEXT[i].from.indexOf(t) >= 0) { els[j].textContent = TEXT[i].to; stats.applied++; }
        }
      }
      var p = root.querySelector('.scheme-addon-confirm__muted');
      if (p && !p.firstElementChild) {
        var item = document.getElementById('app').__vue_app__.config.globalProperties.$store.getters.getCartItem, names = [];
        ((item && item.product_options) || []).forEach(function (g) { (g.options || []).forEach(function (o) { if (o && o.name) { names.push(o.name); } }); });
        if (names.length && names.join(', ') === p.textContent) {
          p.textContent = '';
          names.forEach(function (n) { var x = document.createElement('span'); x.textContent = n; p.appendChild(x); });
          p.classList.add('mh-rp-opts'); stats.pills += names.length;
        }
      }
    } catch (e) { /* נכשל-פתוח */ }
  }
  var pend = false;
  function schedule() { if (pend) { return; } pend = true; setTimeout(function () { pend = false; apply(); }, 60); }
  try { new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  apply();
  window.MH_REPEAT = { version: VERSION, apply: apply, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-repeat-v1 */
})();

/* ============================================================
   התוספות שנבחרו לכל מוצר בצ'ק-אאוט — MH CartOpts  |  v1.0.0 | 2026-09-27
   בקשת דוד: בצ'ק-אאוט מופיע רק "פיצה משפחתית" + "שינוי תוספות", בלי לראות מה נבחר. הבלוק מוסיף
   מתחת לשם המוצר את התוספות מתוך העגלה של Hyperzod (cart_items[].product_options[].options[].name):
   גלולות בשתי שורות לכל היותר (נמדד בפועל, מתאים לרוחב), ומעבר לזה "עוד N" שפותח את השאר
   (העיצוב בחלק 50). בפיצה: "(הכל)" מושמט, "(חצי ימין)" → "½ ימין", "(רבע …)" → "¼ …"; ×N לכמות.
   שיוך שורה ↔ פריט: לפי הסדר, עם בדיקת שם המוצר בכל שורה (לרכיבים של Hyperzod אין מזהה ב-DOM).
   אי-התאמה → מוחקים את מה שהוספנו ולא מציגים כלום (נכשל-פתוח). רק ב-#checkout #cartItems. תצוגה בלבד.
   בדיקה: window.MH_CARTOPTS.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_CARTOPTS__) { return; }
  window.__MH_CARTOPTS__ = true;
  var VERSION = '1.0.0', MAX_LINES = 2, FALLBACK = 3, BOX = 'mh-ci-opts';
  var stats = { version: VERSION, syncs: 0, rows: 0, painted: 0, mismatch: 0, errors: 0 };
  var open = {};                                     /* "אינדקס|חתימה" → פתוח */

  function store() { try { return document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  function items() { try { var c = store().getters.getCart; return (c && c.cart_items) || null; } catch (e) { return null; } }
  function norm(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function label(o) {
    var n = norm(o && o.name).replace(/\s*\(הכל\)$/, '').replace(/\s*\(חצי ([^)]+)\)$/, ' ½ $1').replace(/\s*\(רבע ([^)]+)\)$/, ' ¼ $1');
    var q = +(o && (o.quantity || o.option_quantity)) || 1;
    return q > 1 ? n + ' ×' + q : n;
  }
  function clean(root) { var l = root.querySelectorAll('.' + BOX); for (var i = 0; i < l.length; i++) { l[i].remove(); } }

  function paint(box, labels, key) {
    box.textContent = '';
    for (var i = 0; i < labels.length; i++) {
      var s = document.createElement('span');
      s.className = 'mh-ci-opt'; s.textContent = labels[i]; s.title = labels[i];
      box.appendChild(s);
    }
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'mh-ci-more mh-ci-off';
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      open[key] = !open[key]; fit(box);
    });
    box.appendChild(b);
    box.setAttribute('data-key', key);
    fit(box);
    stats.painted++;
  }
  /* כמה שורות תופסים הילדים הגלויים (לפי offsetTop, סובלנות 3px) */
  function lines(box) {
    var tops = [], ch = box.children;
    for (var i = 0; i < ch.length; i++) {
      if (!ch[i].offsetParent) { continue; }
      var y = ch[i].offsetTop, seen = false;
      for (var k = 0; k < tops.length; k++) { if (Math.abs(tops[k] - y) <= 3) { seen = true; break; } }
      if (!seen) { tops.push(y); }
    }
    return tops.length;
  }
  /* מקפל לשתי שורות: מסתיר גלולות מהסוף עד שהכול (כולל "עוד N") נכנס */
  function fit(box) {
    var key = box.getAttribute('data-key'), chips = box.querySelectorAll('.mh-ci-opt'), btn = box.querySelector('.mh-ci-more');
    if (!btn) { return; }
    for (var i = 0; i < chips.length; i++) { chips[i].classList.remove('mh-ci-extra'); }
    btn.classList.add('mh-ci-off'); box.classList.remove('mh-ci-open');
    if (open[key]) {
      box.classList.add('mh-ci-open');
      if (box.offsetParent && lines(box) <= MAX_LINES) { open[key] = false; return; }   /* אין מה לפתוח */
      btn.textContent = 'פחות'; btn.setAttribute('aria-expanded', 'true'); btn.classList.remove('mh-ci-off');
      return;
    }
    btn.setAttribute('aria-expanded', 'false');
    var hidden = 0;
    if (!box.offsetParent) {                          /* לא מוצג כרגע — לא אפשר למדוד */
      for (var f = FALLBACK; f < chips.length; f++) { chips[f].classList.add('mh-ci-extra'); hidden++; }
    } else if (lines(box) > MAX_LINES) {
      btn.textContent = 'עוד ' + chips.length; btn.classList.remove('mh-ci-off');
      for (var k = chips.length - 1; k >= 1 && lines(box) > MAX_LINES; k--) { chips[k].classList.add('mh-ci-extra'); hidden++; btn.textContent = 'עוד ' + hidden; }
    }
    if (hidden) { btn.textContent = 'עוד ' + hidden; btn.classList.remove('mh-ci-off'); }
  }
  function refitAll() { var l = document.querySelectorAll('#checkout #cartItems .' + BOX); for (var i = 0; i < l.length; i++) { try { fit(l[i]); } catch (e) {} } }

  function sync() {
    try {
      var wrap = document.querySelector('#checkout #cartItems'); if (!wrap) { return; }
      stats.syncs++;
      var rows = wrap.querySelectorAll('.cart-row'), list = items();
      stats.rows = rows.length;
      if (!list || rows.length !== list.length) { if (list) { stats.mismatch++; } clean(wrap); return; }
      for (var i = 0; i < rows.length; i++) {
        var nameEl = rows[i].querySelector('.product-name');
        if (!nameEl || norm(nameEl.textContent) !== norm(list[i].product_name)) { stats.mismatch++; clean(wrap); return; }
      }
      for (var j = 0; j < rows.length; j++) {
        var nm = rows[j].querySelector('.product-name'), host = nm.parentElement;
        var labels = [];
        (list[j].product_options || []).forEach(function (g) { (g && g.options || []).forEach(function (o) { var t = label(o); if (t) { labels.push(t); } }); });
        var box = null;
        for (var k = 0; k < host.children.length; k++) { if (host.children[k].classList.contains(BOX)) { box = host.children[k]; break; } }
        if (!labels.length) { if (box) { box.remove(); } continue; }
        var sig = labels.join('|'), key = j + '|' + sig;
        if (box && box.getAttribute('data-sig') === sig) { if (box.getAttribute('data-w') !== String(host.clientWidth)) { box.setAttribute('data-w', host.clientWidth); fit(box); } continue; }
        if (!box) { box = document.createElement('div'); box.className = BOX; nm.insertAdjacentElement('afterend', box); }
        box.setAttribute('data-sig', sig); box.setAttribute('data-w', host.clientWidth);
        paint(box, labels, key);
      }
    } catch (e) { stats.errors++; }
  }

  var t = null;
  function schedule() { clearTimeout(t); t = setTimeout(sync, 120); }
  try {
    new MutationObserver(function (muts) {
      if (!document.getElementById('checkout')) { return; }
      for (var i = 0; i < muts.length; i++) {
        var n = muts[i].target;
        if (n && n.classList && (n.classList.contains(BOX) || (n.closest && n.closest('.' + BOX)))) { continue; }  /* השינויים שלנו */
        schedule(); return;
      }
    }).observe(document.body || document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  (function sub(n) {                                  /* שינוי עגלה (כמות/תוספות) → סנכרון */
    var st = store();
    if (st && typeof st.subscribe === 'function') { try { st.subscribe(function (m) { if (m && /cart/i.test(m.type)) { schedule(); } }); } catch (e) {} return; }
    if (n < 40) { setTimeout(function () { sub(n + 1); }, 500); }
  })(0);
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { sync(); refitAll(); }, 150); });
  schedule();

  window.MH_CARTOPTS = { version: VERSION, sync: sync, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-cartopts-v1 */
})();

/* הירו סוכות בדף הבית — MH Sukkot (28.9) — הוסר אחרי החג (4.10.2026); העיצוב הקבוע בחלק 54 (CSS). ההיסטוריה ב-git. */

/* ============================================================
   סרגל הניווט התחתון, Liquid Glass — MH NavGlass  |  v1.2.0 | 2026-09-29 (v1.1.0: 29.9, v1.0.0: 28.9)
   מחליף את "Bottom Nav - Sliding Active Indicator" ו-"Bottom Nav - Material Ripple" (1.5.2026).
   יוצר בתוך .floating-nav-pill עדשה אחת (.mh-lens) מתחת לטאב הפעיל (.floating-tab-active של Hyperzod).
   v1.1.0 — התנועה נכתבה מחדש אחרי ההקלטה של דוד (קרטוע + עיכוב):
     - קפיץ פיזי (mass/stiffness/damping) שמחושב ל-keyframes של transform בלבד ומורץ ב-element.animate
       → רץ על ה-compositor גם כשה-main thread עסוק בטעינת הדף הבא. המתיחה "הנוזלית" נגזרת מהמהירות
       (scaleX גדל, scaleY קטן) ולא מ-keyframes קבועים. לחיצה באמצע תנועה = קפיץ חדש מהמקום הנוכחי.
     - רוחב העדשה קבוע (כל הטאבים ברוחב שווה) — אין אנימציית width (layout בכל פריים).
     - הצופה מאזין רק לסרגל (class) ולגוף הדף רק להחלפת הסרגל (childList, 300ms) — לא מודד layout
       בכל שינוי בדף.
     - לחיצה: העדשה זזה מיד ב-pointerdown; אם 300ms אחרי השחרור Hyperzod לא סימנה טאב אחר (אורח
       ב"הזמן שוב" = חלונית התחברות) — חוזרת בקפיץ לטאב הפעיל האמיתי.
     - prefers-reduced-motion: מעבר ליניארי קצר בלי מתיחה.
   v1.2.0 — אייקונים: מוריד פעם אחת את ה-SVG של כל <object> (CORS *), הופך ל-data: URL ומציב ב---mh-ico
     + .mh-ico; ה-CSS מצייר אותו כ-mask בצבע מדויק (ה-filter יצא כתום ב-iOS, ו-mask עם כתובת ה-CDN לא
     מצויר בכלל — לא בספארי ולא בכרום). עד שההורדה מסתיימת / אם נכשלה — נשאר ה-<object>. מתעדכן כש-Hyperzod
     מחליפה אייקון (data), ובזמן ההורדה של גרסה חדשה נשאר ה-mask הקודם (בלי הבהוב). Vue מוחק את .mh-ico
     כשהוא כותב מחדש את ה-class של כפתור — לכן נבדק בכל sync.
     + סוף ללולאה: ב-v1.1.0 כל sync כתב class לעדשה גם בלי שינוי → mutation → sync, 24 פעמים בשנייה בלי מגע
     (כל אחת עם מדידת layout). עכשיו setCls כותב רק כשיש שינוי, והצופה מתעלם מהעדשה שלנו.
   העיצוב בחלק 52. לא נוגע בניווט ולא ברטט. נכשל-פתוח. בדיקה: window.MH_NAVGLASS.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_NAVGLASS__) { return; }
  window.__MH_NAVGLASS__ = true;
  var VERSION = '1.2.0', BTN = '#MultiVendorBottomNav .v-btn.footer-btn';
  var SPRING = { stiffness: 340, damping: 22, mass: 1, dur: 0.72, fps: 120, stretch: 0.34, squash: 0.15 };
  var stats = { version: VERSION, syncs: 0, moves: 0, presses: 0, settles: 0, icons: 0, icoFetch: 0, icoFail: 0, errors: 0, anim: 'waapi' };
  var ICO = {};   /* כתובת SVG → 'url("data:…")' | 'wait' | false */
  var pill = null, lens = null, curX = null, curW = null, anim = null, settleT = null, pressed = null;
  var reduced = false;
  try { reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var canAnimate = typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function';
  if (!canAnimate) { stats.anim = 'css'; }

  function ensure() {
    var p = document.querySelector('#MultiVendorBottomNav .floating-nav-pill');
    if (!p) { pill = null; return false; }
    if (p !== pill) { pill = p; curX = curW = null; anim = null; }
    lens = null;
    for (var i = 0; i < pill.children.length; i++) {
      var ch = pill.children[i];
      if (ch.classList.contains('mh-lens')) { lens = ch; }   /* ניקוי .mh-active-pill הישן (מטמון, 28.9) — הוסר 23.10: שום קוד לא יוצר אותו */
    }
    if (!lens) {
      lens = document.createElement('span'); lens.className = 'mh-lens mh-lens-off'; lens.setAttribute('aria-hidden', 'true');
      pill.insertBefore(lens, pill.firstChild); curX = curW = null;
    }
    return true;
  }
  function active() { return pill && pill.querySelector('.v-btn.footer-btn.floating-tab-active'); }
  /* כותב class רק כשבאמת משתנה: classList.add/remove כותבים את התכונה גם בלי שינוי → רשומת mutation →
     הצופה → sync → שוב... (v1.1.0 רץ כך 24 פעמים בשנייה בלי הפסקה, כל פעם עם מדידת layout) */
  function setCls(el, c, on) { if (el.classList.contains(c) !== on) { el.classList.toggle(c, on); } }
  /* ה-SVG → data: URL (encodeURIComponent מקודד גם " ו-\ — לא יכול לצאת מ-url("")). נכשל → false */
  function fetchIco(u) {
    if (typeof fetch !== 'function') { ICO[u] = false; return; }
    ICO[u] = 'wait'; stats.icoFetch++;
    /* no-store חובה: בלי Origin ה-CDN (Cloudflare) מחזיר תשובה בלי Access-Control-Allow-Origin ובלי Vary,
       ה-<object> טוען כך את אותו SVG, והמטמון של הדפדפן מגיש את העותק הזה גם לבקשת CORS → "Failed to fetch".
       (מאותה סיבה mask עם כתובת ה-CDN לא מצויר.) */
    fetch(u, { mode: 'cors', credentials: 'omit', cache: 'no-store' }).then(function (r) {
      if (!r.ok || !/svg/i.test(r.headers.get('content-type') || '')) { throw new Error('bad svg ' + r.status); }
      return r.text();
    }).then(function (t) {
      t = String(t).trim();
      if (t.length > 40000 || !/^(<\?xml[^>]*>\s*)?<svg[\s>]/i.test(t)) { throw new Error('not svg'); }
      ICO[u] = 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(t) + '")';
      icoSafe();
    }).catch(function (e) { ICO[u] = false; stats.icoFail++; stats.icoErr = String((e && e.message) || e).slice(0, 80); icoSafe(); });
  }
  function icoSafe() { try { icons(); } catch (e) { stats.errors++; } }
  /* אייקון כ-mask: רק כתובת https נקייה, ורק אחרי שה-data: URL מוכן — אחרת נשאר ה-<object> */
  function icons() {
    if (!pill) { return; }
    var bs = pill.querySelectorAll('.v-btn.footer-btn');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i], o = b.querySelector('object'), u = o && o.getAttribute('data');
      var ok = !!u && /^https:\/\/[^\s"'()\\]+$/.test(u);
      if (ok && ICO[u] === undefined) { fetchIco(u); }
      var d = ok ? ICO[u] : false;
      if (d === 'wait') { continue; }   /* ה-mask הקודם (אם יש) נשאר עד שהחדש מוכן */
      if (!d) { if (b.__mhIco) { setCls(b, 'mh-ico', false); b.style.removeProperty('--mh-ico'); b.__mhIco = null; } continue; }
      /* Vue כותב מחדש את כל ה-class של כפתור כשהמצב שלו משתנה (פעיל/לחוץ) ומוחק את .mh-ico — לכן בודקים גם אותו */
      if (b.__mhIco === u && b.classList.contains('mh-ico') && b.style.getPropertyValue('--mh-ico')) { continue; }
      if (b.__mhIco !== u || !b.style.getPropertyValue('--mh-ico')) { b.style.setProperty('--mh-ico', d); stats.icons++; }
      setCls(b, 'mh-ico', true); b.__mhIco = u;
    }
  }
  function target(btn) {
    var pr = pill.getBoundingClientRect(), br = btn.getBoundingClientRect();
    if (!pr.width || !br.width) { return null; }
    return { x: Math.round((br.left - pr.left) * 10) / 10, w: Math.round(br.width * 10) / 10 };
  }
  /* המיקום בפועל כרגע (גם באמצע אנימציה) */
  function liveX() {
    try { var m = getComputedStyle(lens).transform; if (m && m !== 'none') { var M = new DOMMatrix(m); return M.m41 - (lens.offsetWidth / 2) * (1 - M.a); } } catch (e) {}   /* מנטרל את המתיחה סביב המרכז */
    return curX || 0;
  }
  /* קפיץ → keyframes של transform בלבד. המתיחה לפי המהירות הרגעית. */
  function springFrames(from, to) {
    var s = SPRING, w0 = Math.sqrt(s.stiffness / s.mass), z = s.damping / (2 * Math.sqrt(s.stiffness * s.mass));
    var wd = w0 * Math.sqrt(1 - z * z), n = Math.round(s.dur * s.fps), d = to - from, frames = [], prev = 0;
    var vmax = Math.abs(d) * w0 * 0.55 || 1;
    for (var i = 0; i <= n; i++) {
      var t = i / s.fps, e = Math.exp(-z * w0 * t);
      var p = 1 - e * (Math.cos(wd * t) + (z * w0 / wd) * Math.sin(wd * t));
      var v = i ? (p - prev) * s.fps * d : 0; prev = p;
      var k = Math.min(1, Math.abs(v) / vmax);
      var sx = 1 + s.stretch * k, sy = 1 - s.squash * k;
      frames.push({ transform: 'translateX(' + (from + d * p).toFixed(2) + 'px) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')', offset: i / n });
    }
    frames[n].transform = 'translateX(' + to.toFixed(2) + 'px) scale(1,1)';
    return frames;
  }
  function settle(x) { lens.style.transform = 'translateX(' + x.toFixed(2) + 'px)'; }
  function moveTo(x, w, animate) {
    /* אותו יעד כמו התנועה הנוכחית → לא נוגעים (אחרת כל שינוי class בסרגל היה מאתחל את הקפיץ מאמצע הדרך) */
    if (curX !== null && Math.abs(curX - x) < 0.5 && w === curW) { setCls(lens, 'mh-lens-off', false); return; }
    if (w !== curW) { lens.style.setProperty('width', w + 'px', 'important'); curW = w; }   /* inline !important מנצח את ה-!important של הגיליון */
    setCls(lens, 'mh-lens-off', false);
    var from = curX === null ? x : liveX();
    if (anim) { try { anim.cancel(); } catch (e) {} anim = null; }
    if (!animate || curX === null || Math.abs(from - x) < 0.5 || !canAnimate) { settle(x); curX = x; return; }
    stats.moves++;
    var fx = x;
    if (reduced) {
      anim = lens.animate([{ transform: 'translateX(' + from.toFixed(2) + 'px)' }, { transform: 'translateX(' + x.toFixed(2) + 'px)' }], { duration: 160, easing: 'ease-out', fill: 'forwards' });
    } else {
      anim = lens.animate(springFrames(from, x), { duration: SPRING.dur * 1000, easing: 'linear', fill: 'forwards' });
    }
    var a = anim;
    a.onfinish = function () { if (anim === a) { settle(fx); anim = null; } try { a.cancel(); } catch (e) {} };
    curX = x;
  }
  function sync(animate) {
    try {
      if (!ensure()) { return; }
      stats.syncs++; icons();
      var b = active(); if (!b) { setCls(lens, 'mh-lens-off', true); return; }
      var t = target(b); if (!t) { return; }
      if (pressed && pressed !== b && Date.now() - pressed.__mhT < 600) { return; }   /* הלחיצה עדיין קובעת עד ההתייצבות */
      moveTo(t.x, t.w, animate !== false);
    } catch (e) { stats.errors++; }
  }

  /* לחיצה */
  function down(e) {
    try {
      var b = e.target && e.target.closest && e.target.closest(BTN);
      if (!b || !ensure()) { return; }
      stats.presses++; pressed = b; b.__mhT = Date.now();
      setCls(b, 'mh-press', true);
      var t = target(b); if (t) { moveTo(t.x, t.w, true); }
      clearTimeout(settleT);
    } catch (err) { stats.errors++; }
  }
  function up() {
    var l = document.querySelectorAll('#MultiVendorBottomNav .mh-press'); for (var i = 0; i < l.length; i++) { l[i].classList.remove('mh-press'); }
    clearTimeout(settleT);
    settleT = setTimeout(function () { pressed = null; stats.settles++; sync(true); }, 300);
  }
  document.addEventListener('pointerdown', down, true);
  document.addEventListener('pointerup', up, true);
  document.addEventListener('pointercancel', up, true);
  window.addEventListener('blur', up);

  /* צופים: הסרגל בלבד (class), ורק החלפה של הסרגל בגוף הדף */
  var navObs = null, t = null;
  function watchNav() {
    var nav = document.getElementById('MultiVendorBottomNav');
    if (!nav || nav.__mhNavObs) { return; }
    nav.__mhNavObs = true;
    try { navObs = new MutationObserver(function (recs) {
      for (var i = 0; i < recs.length; i++) { if (recs[i].target !== lens) { clearTimeout(t); t = setTimeout(function () { sync(true); }, 40); return; } }   /* שינוי בעדשה שלנו לא מפעיל sync */
    }); navObs.observe(nav, { attributes: true, attributeFilter: ['class', 'data'], subtree: true, childList: true }); } catch (e) {}
  }
  try {
    new MutationObserver(function () {
      var nav = document.getElementById('MultiVendorBottomNav');
      if (nav && !nav.__mhNavObs) { watchNav(); sync(false); }
    }).observe(document.body || document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { curX = null; sync(false); }, 120); });
  watchNav(); sync(false);

  window.MH_NAVGLASS = { version: VERSION, sync: sync, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-navglass-v1 */
})();

/* ============================================================
   כתובת המשלוח: אזהרה בצ'ק-אאוט + טופס "הוסף כתובת" + אישור לפני הזמנה — MH AddrWarn  |  v2.1.0 | 2026-12-28 (v2.0.0: 15.11; v1.1.0, v1.0.0: 1.10)
   הבעיה (דוד, 1.10): לכל מבקר חדש המיקום הוא נקודת ברירת המחדל של החנות (getDefaultLocation →
   "הנחלים 61, מעלה אדומים"), ומסך "הוספת כתובת" נפתח על הנקודה הזאת — לקוחות שומרים אותה ומזמינים
   לכתובת הלא נכונה. בנוסף Hyperzod בוחרת לבד את הכתובת השמורה הקרובה למיקום הנוכחי.
   מה עושה: מעל רכיב הכתובת בצ'ק-אאוט (.address-card — כפתור "בחר כתובת" או הכתובת שנבחרה) כרטיס אזהרה:
     א. אין כתובת נבחרת  → "בדקו היטב את כתובת המשלוח" + הנחיה + "משלוח לכתובת לא נכונה עלול להתבטל".
     ב. נבחרה כתובת      → שורה דקה אחת בלבד (הכתובת כבר מוצגת בשורה של Hyperzod מתחת — בלי כפילות).
     ג. הכתובת בטווח 60 מ' מנקודת ברירת המחדל → פס אדום קומפקטי (עד 2 שורות).
     v1.1.0 (דוד, 1.10): ב-v1.0.0 הכרטיס הגביה את הפוטר הצף והסתיר את אמצעי התשלום (אשראי). עכשיו מצבים
     ב/ג מינימליים, וכשהכרטיס בתוך פוטר fixed — לדף נוסף ריפוד תחתון בגובה הכרטיס (html.mh-aw-on +
     --mh-aw-pad על #checkout), כך ששום דבר לא נשאר מתחת לפוטר.
   לחיצה על הכרטיס = לחיצה על רכיב הכתובת של Hyperzod (פותח את רשימת הכתובות). רק למחובר + סוג הזמנה שדורש כתובת.
   v2.0.0 (דוד 15.11 — "זה קורה מלא פעמים"; אישר "ד מאשר" / "ה מאשר"; לקוחה כתבה "הבדולח 2" בשדה מספר הדירה):
     ד. טופס "הוסף כתובת חדשה" (#locationConfirm + .scheme-address-editor__submit, פאנל address/editAddress): Hyperzod
        ממלאת אותו מהמיקום הנוכחי (confirm_location → created: getMapLocation בלי address/get_current →
        getSelectedLocation). כשהסיכה לא זזה והיא על הנקודה (≤60 מ'): html.mh-aw-pick — במקום הכתובת "חפשו את הרחוב
        ומספר הבית" (CSS, חלק 53), שורת החיפוש מודגשת, "שמור כתובת" מעומעם ולחיצה עליו לא שומרת (טוסט + פוקוס לחיפוש).
        בחירה מהחיפוש (setMapLocation עם address) / הזזת הסיכה / "אתר אותי" (get_current) → רגיל. גם בעריכת כתובת
        ששמורה על הנקודה.
     ה. "בצע הזמנה" (.place-order .v-btn / #OrderPlaceButton) כשכתובת המשלוח ≤60 מ' מהנקודה ולא אושרה במכשיר הזה:
        חלון #mh-aw-sheet "המשלוח יגיע ל: … זו הכתובת הנכונה?" — "כן, לשלוח לכאן" (נזכר ב-localStorage 'mh-aw-ok'
        לפי מזהה הכתובת + הנקודה, והלחיצה ממשיכה) / "לא, להחליף כתובת" (בחירת הכתובת של Hyperzod).
        שכבת ביטחון (כמו MH KafitAddr): POST /store/v1/order שה-delivery_address_id שלו כזה ולא אושר — נחסם לפני
        שהוא יוצא, והחלון נפתח.
   v2.1.0 (דוד 28.12 — "סעיף 4 מאשר"):
     ו. טופס הכתובת (חדשה / עריכה) כשהנקודה שתישמר מחוץ לאזור המשלוחים: כרטיס #mh-aw-far מתחת לכתובת עם המשפט שדוד אישר
        (generalMessages.tenantNotServiceableInYourArea, מהאדמין). אזהרה בלבד, השמירה לא נחסמת. שואלים את השרת (isStoreServiceable) ולא
        גבול שלנו: כשהאזור יורחב באדמין האזהרה נעלמת לבד. אין תשובה = אין אזהרה.
   לא משנה מה נבחר ולא נוגע במחיר. נכשל-פתוח. בדיקה: window.MH_ADDRWARN.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_ADDRWARN__) { return; }
  window.__MH_ADDRWARN__ = true;
  var VERSION = '2.1.0', ID = 'mh-addrwarn', RADIUS = 60, OKKEY = 'mh-aw-ok', PICK = 'mh-aw-pick';
  var IS_ORDER = /\/store\/v1\/order(\?|$)/, BTN = '.place-order .v-btn, #OrderPlaceButton';
  var SAVE = '.scheme-address-editor__submit, .scheme-address-editor__footer .v-btn';   /* "שמור כתובת": נייד (גיליון) / מחשב (מגירה) */
  var stats = { version: VERSION, syncs: 0, renders: 0, state: 'none', pad: 0, pick: false, picks: 0, saveBlocked: 0, far: 0, asked: 0, confirmed: 0, changed: 0, netBlocked: 0, errors: 0 };
  var lastKey = '';
  function store() { try { return document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  function num(v) { v = parseFloat(v); return isFinite(v) ? v : null; }
  /* [lat, lng] מכל צורה שהכתובת מגיעה בה (v2.0.0: + location_lat_lon — השדה של כתובת שמורה) */
  function coords(a) {
    if (!a || typeof a !== 'object') { return null; }
    var l = a.location, c = l && l.coordinates, ll = a.location_lat_lon;
    var cand = [ll && ll.length === 2 && [ll[0], ll[1]], [a.latitude, a.longitude], [a.lat, a.lng], l && [l.latitude, l.longitude], l && [l.lat, l.lng], c && c.length === 2 && [c[1], c[0]]];
    for (var i = 0; i < cand.length; i++) {
      if (!cand[i]) { continue; }
      var la = num(cand[i][0]), ln = num(cand[i][1]);
      if (la !== null && ln !== null && Math.abs(la) <= 90 && Math.abs(ln) <= 180) { return [la, ln]; }
    }
    return null;
  }
  function meters(p, q) {
    var R = 6371000, r = Math.PI / 180, dLa = (q[0] - p[0]) * r, dLn = (q[1] - p[1]) * r;
    var h = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(p[0] * r) * Math.cos(q[0] * r) * Math.sin(dLn / 2) * Math.sin(dLn / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function defPt(def) { var dl = def && def.enabled !== false && def.default_location; return dl ? [num(dl.lat), num(dl.lng)] : null; }
  function atDefault(S, p) { var d = null; try { d = defPt(S.getters.getDefaultLocation); } catch (e) {} return !!(d && p && d[0] !== null && d[1] !== null && meters(p, d) <= RADIUS); }
  /* רכיב הכתובת של Hyperzod: העוטף .address-card (לא ה-v-card הפנימי #AddressCard) */
  function anchor() {
    var els = document.querySelectorAll('.address-card');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.id === 'AddressCard' || !el.offsetParent) { continue; }
      if (el.querySelector('.add-address-btn') || el.querySelector('#AddressCard')) { return el; }
    }
    return null;
  }
  /* פותח את בחירת הכתובת של Hyperzod (כרטיס האזהרה, "לא, להחליף כתובת") */
  function openPicker() {
    try {
      var r = anchor(), t = r && (r.querySelector('.add-address-btn') || r.querySelector('#AddressCard .address'));
      if (!t) { var c = document.getElementById('AddressCard'); t = c && c.getClientRects().length ? (c.querySelector('.address') || c) : null; }
      if (t) { t.click(); }
    } catch (e) { stats.errors++; }
  }
  function addressRequired(S) {
    try {
      var t = S.getters.getOrderType, list = S.getters.getBootSettings.order_types_tenant || [];
      if (t === 'pick_drop') { return false; }
      for (var i = 0; i < list.length; i++) { if (list[i].order_type === t) { return !!list[i].requires_address; } }
    } catch (e) {}
    return false;
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (txt) { e.textContent = txt; } return e; }
  function toast(msg) { try { var S = store(); if (S) { S.commit('setToast', { message: msg, color: 'red', show: true }); } } catch (e) {} }
  /* הכרטיס בתוך פוטר fixed (מובייל) מגביה אותו — מוסיפים לדף ריפוד תחתון בדיוק בגובה הכרטיס */
  function pad(w) {
    var root = document.documentElement, fixed = false, p = w && w.parentElement;
    while (p && p !== document.body) { if (getComputedStyle(p).position === 'fixed') { fixed = true; break; } p = p.parentElement; }
    if (fixed) { root.style.setProperty('--mh-aw-pad', (w.offsetHeight + 8) + 'px'); if (!root.classList.contains('mh-aw-on')) { root.classList.add('mh-aw-on'); } stats.pad = w.offsetHeight + 8; }
    else if (root.classList.contains('mh-aw-on')) { root.classList.remove('mh-aw-on'); stats.pad = 0; }
  }
  function remove() { var w = document.getElementById(ID); if (w) { w.remove(); } pad(null); lastKey = ''; stats.state = 'none'; }
  function render(state, addr, a) {
    var w = document.getElementById(ID);
    if (!w) { w = el('div'); w.id = ID; w.setAttribute('role', 'alert'); w.addEventListener('click', openPicker); }
    w.className = 'mh-aw mh-aw--' + state;
    w.textContent = '';
    w.appendChild(el('span', 'mh-aw-ico', '!')).setAttribute('aria-hidden', 'true');
    var b = w.appendChild(el('div', 'mh-aw-body'));
    if (state === 'none') {
      b.appendChild(el('strong', 'mh-aw-title', 'בדקו היטב את כתובת המשלוח'));
      b.appendChild(el('span', 'mh-aw-text', 'חפשו ובחרו את הרחוב ומספר הבית המדויקים שלכם. משלוח לכתובת לא נכונה עלול להתבטל.'));
    } else if (state === 'default') {
      b.appendChild(el('strong', 'mh-aw-line', 'זו כתובת ברירת המחדל של האתר!'));
      b.appendChild(el('span', 'mh-aw-line', 'לא גרים שם? החליפו — המשלוח עלול להתבטל'));
    } else {
      b.appendChild(el('span', 'mh-aw-line', 'ודאו שהכתובת נכונה · משלוח לכתובת לא נכונה עלול להתבטל'));
    }
    if (w.nextSibling !== a || w.parentNode !== a.parentNode) { a.parentNode.insertBefore(w, a); }
    pad(w);
    stats.renders++; stats.state = state;
  }
  function sync() {
    try {
      stats.syncs++;
      formGuard(); farGuard();
      if (!/\/checkout/.test(location.pathname)) { if (lastKey) { remove(); } return; }
      var S = store(), a = anchor();
      var F = window.MH_ADDRWARN_FAKE || null;   /* בדיקות בלבד (מוק בכרום ללא ראש); באתר לא קיים */
      var G = { loggedIn: F && 'loggedIn' in F ? F.loggedIn : S && S.getters.isLoggedIn, delivery: F && 'delivery' in F ? F.delivery : S && S.getters.getDeliveryAddress, def: F && 'def' in F ? F.def : S && S.getters.getDefaultLocation };
      if (!S || !a || !G.loggedIn || !addressRequired(S)) { if (lastKey) { remove(); } return; }
      var d = a.querySelector('.add-address-btn') ? null : G.delivery;
      var state = 'none', addr = '';
      if (d) {
        addr = String(d.address || '').trim() || 'הכתובת שנבחרה';
        state = 'set';
        var dl = defPt(G.def), p = coords(d);
        if (dl && p && meters(p, dl) <= RADIUS) { state = 'default'; }
      }
      var key = state + '|' + addr;
      var w = document.getElementById(ID);
      if (key === lastKey && w && w.nextSibling === a) { return; }
      lastKey = key; render(state, addr, a);
    } catch (e) { stats.errors++; }
  }

  /* גלוי = על המסך (מגירות סגורות של Hyperzod יושבות מחוץ למסך עם getClientRects) */
  function visible(sel) { var l = document.querySelectorAll(sel); for (var i = 0; i < l.length; i++) { var r = l[i].getBoundingClientRect(); if (r.width && r.height && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight) { return l[i]; } } return null; }
  /* ד. טופס "הוסף כתובת": סיכה שלא זזה על נקודת ברירת המחדל → html.mh-aw-pick */
  function formGuard() {
    var on = false;
    try {
      var S = store(), f = document.getElementById('locationConfirm'), save = visible(SAVE), sp = S && S.getters.sidePanel;
      if (S && f && save && visible('#locationConfirm') && sp && (sp.address || sp.editAddress)) {
        var m = S.getters.getMapLocation;
        on = !!(m && !m.address && !m.get_current && atDefault(S, [num(m.lat), num(m.lng)]));
      }
    } catch (e) { stats.errors++; }
    var h = document.documentElement;
    if (h.classList.contains(PICK) !== on) { h.classList.toggle(PICK, on); if (on) { stats.picks++; } }
    stats.pick = on;
    return on;
  }
  document.addEventListener('click', function (e) {
    try {
      var t = e.target;
      if (!t || !t.closest || !document.documentElement.classList.contains(PICK) || !t.closest(SAVE) || !formGuard()) { return; }
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      stats.saveBlocked++;
      toast('חפשו קודם את הרחוב ומספר הבית שלכם');
      /* נייד: שורת החיפוש בראש הגיליון → פוקוס (מקלדת). מחשב: אין שורה — "שינוי" (#addAddressBtn) פותח את החיפוש */
      var q = visible('.scheme-address-editor__header #search'), ch = q ? null : visible('#locationConfirm #addAddressBtn');
      if (q) { try { q.focus(); } catch (er) {} } else if (ch) { ch.click(); }
    } catch (er) { stats.errors++; }
  }, true);

  /* ו. הנקודה שבטופס (newAddress, מה שיישמר) מחוץ לאזור המשלוחים → הכרטיס. שאלה אחת לשרת לכל נקודה; fetch ולא XHR, כדי ש-MH Area לא יחשוב שזה הסירוב שלו */
  var area = {};
  function farGuard() {
    try {
      var on = visible('#locationConfirm') && visible(SAVE) && window.MH_ADDRSAVE && window.MH_ADDRSAVE.form ? window.MH_ADDRSAVE.form() : null;
      var p = on && on.newAddress && on.newAddress.location_lat_lon, k = p && num(p[0]) !== null && num(p[1]) !== null ? num(p[0]).toFixed(4) + ',' + num(p[1]).toFixed(4) : '';
      if (k && !(k in area)) {
        area[k] = 'asked';
        fetch('https://api.hyperzod.app/store/v1/isStoreServiceable', { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-Tenant': location.hostname }, body: JSON.stringify({ group_ids: [], country: 'IL', user_lat_long: [num(p[0]), num(p[1])] }) })
          .then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d && d.success === false && (d.status_code || 200) < 500) { area[k] = 'far'; stats.far++; schedule(); } }).catch(function () {});
      }
      var box = document.getElementById('mh-aw-far'), host = visible('#locationConfirm .tw-flex-grow.tw-w-full');
      var msg = area[k] === 'far' && ((store().getters.getBootSettings.language_client || {}).generalMessages || {}).tenantNotServiceableInYourArea;
      if (!msg || !host) { if (box) { box.remove(); } return; }
      if (box && box.parentNode === host) { return; }
      if (box) { box.remove(); }
      box = el('div'); box.id = 'mh-aw-far'; box.setAttribute('role', 'alert');
      box.appendChild(el('span', 'mh-aw-ico', '!')).setAttribute('aria-hidden', 'true');
      box.appendChild(el('span', 'mh-aw-title', msg));
      host.appendChild(box);
    } catch (e) { stats.errors++; }
  }

  /* ה. אישור לפני הזמנה לכתובת על הנקודה — פעם אחת לכל כתובת במכשיר */
  function okList() { try { var l = JSON.parse(localStorage.getItem(OKKEY) || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function okKey(a) { var p = coords(a); return p ? String(a._id || a.id || '') + '@' + p[0].toFixed(5) + ',' + p[1].toFixed(5) : null; }
  function okRemember(a) {
    var k = okKey(a), l = okList(); if (!k || l.indexOf(k) !== -1) { return; }
    l.push(k); try { localStorage.setItem(OKKEY, JSON.stringify(l.slice(-20))); } catch (e) {}
  }
  function needsAsk(S, a) { return !!(S && a && addressRequired(S) && atDefault(S, coords(a)) && okList().indexOf(okKey(a)) === -1); }
  function closeSheet() { var s = document.getElementById('mh-aw-sheet'); if (s) { s.remove(); } }
  function ask(a, onYes) {
    closeSheet(); stats.asked++;
    var parts = [a.address, a.building, a.landmark].map(function (x) { return String(x || '').trim(); }).filter(Boolean);
    var s = el('div', 'mh-aw-sheet'); s.id = 'mh-aw-sheet';
    s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-labelledby', 'mh-aw-sheet-t');
    var c = s.appendChild(el('div', 'mh-aw-card'));
    c.appendChild(el('div', 'mh-aw-sh-t', 'המשלוח יגיע ל:')).id = 'mh-aw-sheet-t';
    var box = c.appendChild(el('div', 'mh-aw-sh-addr'));
    box.appendChild(el('strong', null, parts[0] || 'הכתובת שנבחרה'));
    if (parts.length > 1) { box.appendChild(el('span', null, parts.slice(1).join(' · '))); }
    c.appendChild(el('div', 'mh-aw-sh-q', 'זו הכתובת הנכונה?'));
    /* הבטוח בולט (רוב מי שמגיע לכאן לא גר בנקודה): "להחליף" אדום ראשון ומקבל פוקוס, "כן" משני */
    var no = c.appendChild(el('button', 'mh-aw-sh-no', 'לא, להחליף כתובת')), yes = c.appendChild(el('button', 'mh-aw-sh-yes', 'כן, לשלוח לכאן'));
    yes.type = 'button'; no.type = 'button';
    yes.addEventListener('click', function (e) { e.stopPropagation(); okRemember(a); stats.confirmed++; closeSheet(); if (onYes) { setTimeout(onYes, 60); } });
    no.addEventListener('click', function (e) { e.stopPropagation(); stats.changed++; closeSheet(); setTimeout(openPicker, 60); });
    s.addEventListener('click', function (e) { if (e.target === s) { closeSheet(); } });
    s.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeSheet(); } });
    document.body.appendChild(s);
    try { no.focus({ preventScroll: true }); } catch (e) {}
  }
  var passing = false;   /* הלחיצה החוזרת שלנו אחרי "כן" */
  document.addEventListener('click', function (e) {
    try {
      var t = e.target, b = !passing && t && t.closest && t.closest(BTN);
      if (!b || !/\/checkout/.test(location.pathname) || b.closest('.address-card') || b.classList.contains('add-address-btn')) { return; }   /* רק כפתור ההזמנה — לא רכיב הכתובת */
      var S = store(), a = S && S.getters.isLoggedIn ? S.getters.getDeliveryAddress : null;
      if (!needsAsk(S, a)) { return; }
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      ask(a, function () { passing = true; try { b.click(); } finally { passing = false; } });
    } catch (er) { stats.errors++; }
  }, true);
  /* שכבת ביטחון: הבקשה עצמה. true = מותר לשלוח */
  function guard(body) {
    if (typeof body !== 'string') { return true; }
    var o; try { o = JSON.parse(body); } catch (e) { return true; }
    var id = o && o.delivery_address_id, S = id && store();
    if (!S) { return true; }
    var list = [], a = null; try { list = S.getters.getAddresses || []; } catch (e) {}
    for (var i = 0; i < list.length && !a; i++) { if (list[i] && (list[i]._id === id || list[i].id === id)) { a = list[i]; } }
    if (!a) { var d = S.getters.getDeliveryAddress; if (d && (d._id === id || d.id === id)) { a = d; } }
    if (!a || !needsAsk(S, a)) { return true; }
    stats.netBlocked++;
    console.warn('[MH AddrWarn] 🛑 הזמנה לכתובת ברירת המחדל בלי אישור נחסמה');
    setTimeout(function () { try { ask(a, function () { var b = document.querySelector(BTN); if (b) { b.click(); } }); } catch (e) {} }, 150);
    return false;
  }
  try {
    var XP = XMLHttpRequest.prototype, _o = XP.open, _s = XP.send;
    XP.open = function (m, url) {
      try { this.__mhAwOrder = String(m).toUpperCase() === 'POST' && IS_ORDER.test(String(url || '')); } catch (e) {}
      return _o.apply(this, arguments);
    };
    XP.send = function (b) {
      if (this.__mhAwOrder) {
        var ok = true;
        try { ok = guard(b); } catch (e) { stats.errors++; ok = true; }
        if (!ok) { throw new Error('MH AddrWarn: כתובת ברירת המחדל — ממתין לאישור'); }
      }
      return _s.apply(this, arguments);
    };
  } catch (e) { stats.errors++; }
  try {
    var _f = window.fetch;
    if (typeof _f === 'function') {
      window.fetch = function (input, init) {
        try {
          var u = typeof input === 'string' ? input : ((input && input.url) || '');
          var M = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
          if (M === 'POST' && IS_ORDER.test(u) && init && typeof init.body === 'string' && !guard(init.body)) {
            return Promise.reject(new Error('MH AddrWarn: כתובת ברירת המחדל — ממתין לאישור'));
          }
        } catch (e) { stats.errors++; }
        return _f.apply(this, arguments);
      };
    }
  } catch (e) { stats.errors++; }

  var pending = null;
  function schedule() { if (pending) { return; } pending = setTimeout(function () { pending = null; sync(); }, 150); }
  try {
    new MutationObserver(function (recs) {
      for (var i = 0; i < recs.length; i++) { var t = recs[i].target; if (t && t.id !== ID && !(t.closest && t.closest('#' + ID + ', #mh-aw-sheet'))) { schedule(); return; } }
    }).observe(document.body || document.documentElement, { childList: true, subtree: true });
    var hook = setInterval(function () {   /* מנוי ל-Vuex כשהוא מוכן: שינוי כתובת/סוג הזמנה/התחברות/סיכה/פאנל */
      var S = store(); if (!S || typeof S.subscribe !== 'function') { return; }
      clearInterval(hook);
      S.subscribe(function (m) { if (/address|ordertype|login|logged|location|sidepanel/i.test(m.type || '')) { schedule(); } });
    }, 500);
    setTimeout(function () { clearInterval(hook); }, 30000);
  } catch (e) { stats.errors++; }
  schedule();
  window.MH_ADDRWARN = { version: VERSION, sync: sync, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-addrwarn-v1 */
})();

/* =========================================================================
   פרחי דליה — MH Dalia  |  v1.2.0 | 2026-10-08 (v1.0.0, v1.0.1: "טוב לדעת" עבר לסקשן; v1.1.0: שבת; v1.2.0: גם שישי אחרי 16:00)
   -------------------------------------------------------------------------
   רק לעסק שבמערך MERCHANTS (פרחי דליה). שלושה חלקים, כל אחד נכשל-פתוח בנפרד:

   1. חסימת מועדים — לפי שעון ישראל תמיד (Intl, Asia/Jerusalem), לא לפי אזור הזמן של המכשיר.
      ההגדרות ב-Hyperzod (הזמנות מתוזמנות בלבד, שעה מראש, 7 ימים, חלונות של שעה, א'–ה' 08–22,
      שישי 08–16, שבת סגור) נשארות; הבלוק מוסיף מעליהן:
        א'–ה' — 3.5 שעות מראש לפחות. לאותו יום: רק בהזמנה עד 15:00, ורק לחלון ערב.
                 למחר בבוקר: רק בהזמנה עד 15:00 היום (גם משבת לראשון, גם מחמישי לשישי).
                 למחר בערב: בכל שעה.
        שישי   — מהיום להיום: רק בהזמנה עד 13:00, שעה מראש לפחות, עד 16:00.
                 לשישי מיום קודם: כמו הכללים הרגילים.
        "ערב" = חלון שמתחיל ב-15:00 ואילך (CFG.EVENING). "עד 15:00" כולל את 15:00:00 עצמה (אישור דוד 7.10).
        שבת (v1.1.0, דוד 7.10; v1.2.0, דוד 8.10 — גם שישי אחרי 16:00): משישי 16:00:01 ועד סוף שבת (23:59,
                 שעון ישראל) אי אפשר להזמין בכלל — לשום מועד; ההזמנות נפתחות ביום ראשון 00:00. בזמן הזה הרשימה
                 ריקה, בצ'ק-אאוט מופיעה הודעה, ולחיצה על כפתור ההזמנה מציגה אותה במקום לעשות כלום.
                 "אחרי 16:00" — 16:00:00 עצמה עוד מותרת, כמו "עד 15:00" (CFG.FRI_CLOSE).
      שכבת רשת (שכבת הכסף): POST /store/v1/order של העסק עם מועד אסור / בלי מועד
        (is_scheduled:false) — נחסם לפני השליחה + טוסט אדום + המועד מתנקה. בלי השדה
        scheduling_slot בכלל (מבנה לא מזוהה) — עובר, כמו ב-MH Preorder.
      שכבת תצוגה: התשובה של GET /order/getSchedulingSlots מסוננת לפני ש-Hyperzod קוראת אותה
        (שני רכיבים קוראים אותה — Vuex וגם עותק מקומי — ולכן מסננים ברשת ולא ב-store).
        בנוסף, כל 30 שניות ובכל לחיצה על "לוח זמנים" (.schedule-switch) או בתוך הבורר: הרשימות הפתוחות מסוננות מחדש
        במקום (הזמן זז — חלון של 15:00 מותר ב-11:30 ואסור ב-11:31), ומועד שנבחר והפך לאסור מתנקה.
   2. (הוסר 7.10: כרטיס "טוב לדעת" — הופיע באיחור כי נוצר ב-JS אחרי הטעינה; עכשיו זה סקשן Custom HTML
      שדוד מדביק בדף העסק, #mh-dalia-tips, והעיצוב בתוכו.)
   3. "החל מ-" לפני המחיר בכרטיס של מוצר עם קבוצת "גודל" שהיא חובה ושהמחיר בה משתנה
      (קבוצה עם גודל אחד / אותו מחיר לכל הגדלים — בלי "החל מ-"). הנתונים: catalog/products/listByIds
      דרך הלקוח של Hyperzod (apiRequest של רכיב דף העסק, MH_MENULOAD.findComp), פעם אחת לכל מוצר בסשן.

   בדיקה: MH_DALIA.stats() · MH_DALIA.verdict(ms, 'YYYY-MM-DD', 'HH:MM', 'HH:MM')
   שעון מדומה לבדיקות: window.__MH_NOW__ = <ms>  (גם MH SchedUI קורא אותו)
   ========================================================================= */
(function () {
  'use strict';
  if (window.__MH_DALIA__) { return; }
  window.__MH_DALIA__ = true;

  var CFG = {
    VERSION: '1.2.0',
    MERCHANTS: ['6ac61fa523f1f833040171d2'],   /* פרחי דליה */
    TZ: 'Asia/Jerusalem',
    EVENING: 15 * 60,      /* "ערב" = חלון שמתחיל ב-15:00 ואילך — לשנות כאן */
    CUTOFF: 15 * 60,       /* א'–ה' (ושבת → ראשון בבוקר): הזמנה עד 15:00 */
    LEAD: 210,             /* א'–ה': 3.5 שעות מראש (בדקות) */
    FRI_CUTOFF: 13 * 60,   /* שישי מהיום להיום: הזמנה עד 13:00 */
    FRI_LEAD: 60,          /* שישי: שעה מראש */
    FRI_END: 16 * 60,      /* שישי: עד 16:00 */
    FRI_CLOSE: 16 * 60,    /* שישי אחרי 16:00 ועד סוף שבת: אי אפשר להזמין בכלל (דוד 8.10) */
    SIZE: 'גודל'
  };
  var WHY = {
    bad: 'המועד לא מזוהה',
    shabbat: 'משישי ב-16:00 לא מקבלים הזמנות — אפשר להזמין שוב ביום ראשון',
    sat: 'בשבת אין משלוחים',
    past: 'המועד כבר עבר',
    friEnd: 'בשישי המשלוחים עד 16:00',
    friCutoff: 'משלוח לשישי של היום אפשר להזמין עד 13:00',
    friLead: 'בשישי צריך להזמין לפחות שעה לפני חלון המשלוח',
    cutoff: 'משלוח לאותו יום אפשר להזמין עד 15:00',
    morning: 'משלוח לאותו יום — רק לחלונות הערב (מ-15:00)',
    tomorrowMorning: 'משלוח למחר בבוקר אפשר להזמין עד 15:00 היום',
    lead: 'צריך להזמין לפחות 3.5 שעות לפני חלון המשלוח',
    none: 'יש לבחור מועד למשלוח'
  };
  var S = { version: CFG.VERSION, slotsFiltered: 0, slotsRemoved: 0, ordersSeen: 0, ordersBlocked: 0, refreshes: 0,
            cleared: 0, fromMarked: 0, fromFetches: 0, errors: 0, last: null };
  function warn() { try { console.warn.apply(console, ['[MH Dalia]'].concat([].slice.call(arguments))); } catch (e) {} }
  function ours(mid) { return !!mid && CFG.MERCHANTS.indexOf(String(mid)) !== -1; }
  function store() {
    try { return document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; }
  }
  function nowMs() { return typeof window.__MH_NOW__ === 'number' ? window.__MH_NOW__ : Date.now(); }

  /* ---------- 1א. הכללים ---------- */

  var FMT = null, lastMs = NaN, lastWall = null;
  /* שעון ישראל: יום (מספר ימים מ-1970) + דקות מתחילת היום (עם שברי שניות) */
  function wall(ms) {
    if (ms === lastMs) { return lastWall; }          /* סינון רשימה = אותו "עכשיו" לכל החלונות */
    lastMs = ms; lastWall = wall0(ms);
    return lastWall;
  }
  function wall0(ms) {
    if (!FMT) {
      FMT = new Intl.DateTimeFormat('en-US', { timeZone: CFG.TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit',
        day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    var p = {}, a = FMT.formatToParts(new Date(ms));
    for (var i = 0; i < a.length; i++) { p[a[i].type] = a[i].value; }
    return { day: Date.UTC(+p.year, +p.month - 1, +p.day) / 864e5, min: (+p.hour % 24) * 60 + (+p.minute) + (+p.second) / 60 };
  }
  function hm(s) {
    var m = /^\s*(\d{1,2}):(\d{2})/.exec(String(s || ''));
    return m ? (+m[1]) * 60 + (+m[2]) : -1;
  }
  function no(k) { return { ok: false, why: k }; }
  var YES = { ok: true, why: '' };

  /* מותר להזמין עכשיו (ms) לחלון from–to בתאריך date (שעון ישראל, כפי ש-Hyperzod שולחת)? */
  /* "שבת" לעניין הזמנות = שישי אחרי 16:00 + כל השבת (שעון ישראל) */
  function isShabbat(now) { var w = wall(now), dow = (w.day + 4) % 7; return dow === 6 || (dow === 5 && w.min > CFG.FRI_CLOSE); }
  function verdict(now, date, from, to) {
    if (isShabbat(now)) { return no('shabbat'); }          /* קודם לכל — גם מועד לא מזוהה לא עובר בשבת */
    var dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date || ''));
    var st = hm(from), en = hm(to);
    if (!dm || st < 0 || en < 0) { return no('bad'); }
    var day = Date.UTC(+dm[1], +dm[2] - 1, +dm[3]) / 864e5;
    var w = wall(now), delta = day - w.day, dow = (day + 4) % 7;     /* 1.1.1970 = חמישי; 0 = ראשון */
    /* ponytail: דקות של שעון קיר, לא זמן שעבר. נבדלות רק בליל מעבר שעון (01:00–02:00), ואין אז חלונות */
    var lead = delta * 1440 + st - w.min;
    if (dow === 6) { return no('sat'); }
    if (delta < 0 || lead <= 0) { return no('past'); }
    if (dow === 5) {
      if (en > CFG.FRI_END) { return no('friEnd'); }
      if (delta === 0) {
        if (w.min > CFG.FRI_CUTOFF) { return no('friCutoff'); }
        return lead >= CFG.FRI_LEAD ? YES : no('friLead');
      }
    } else if (delta === 0) {
      if (w.min > CFG.CUTOFF) { return no('cutoff'); }
      if (st < CFG.EVENING) { return no('morning'); }
    }
    if (delta === 1 && st < CFG.EVENING && w.min > CFG.CUTOFF) { return no('tomorrowMorning'); }
    return lead >= CFG.LEAD ? YES : no('lead');
  }
  /* "08:00 - 09:00" (הפורמט של Hyperzod: from + " - " + to) */
  function verdictTime(now, date, time) {
    if (isShabbat(now)) { return no('shabbat'); }
    var m = /^\s*(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})\s*$/.exec(String(time || ''));
    return m ? verdict(now, date, m[1], m[2]) : no('bad');
  }

  /* ---------- 1ב. סינון רשימת המועדים ---------- */

  /* מחזיר עותק מסונן של available_slots: [{date, slots:[[{from,to}]]}] — ימים ריקים יוצאים */
  function filterDays(days, now) {
    var out = [];
    for (var i = 0; i < days.length; i++) {
      var d = days[i];
      if (!d || !Array.isArray(d.slots)) { out.push(d); continue; }
      var groups = [], n = 0;
      for (var g = 0; g < d.slots.length; g++) {
        var grp = Array.isArray(d.slots[g]) ? d.slots[g] : [d.slots[g]], keep = [];
        for (var j = 0; j < grp.length; j++) {
          if (grp[j] && verdict(now, d.date, grp[j].from, grp[j].to).ok) { keep.push(grp[j]); } else { S.slotsRemoved++; }
        }
        if (keep.length) { groups.push(keep); n += keep.length; }
      }
      if (n) { var c = {}; for (var k in d) { if (Object.prototype.hasOwnProperty.call(d, k)) { c[k] = d[k]; } } c.slots = groups; out.push(c); }
    }
    return out;
  }
  function filterJson(j) {
    if (!j || !j.data || !Array.isArray(j.data.available_slots)) { return false; }
    j.data.available_slots = filterDays(j.data.available_slots, nowMs());
    S.slotsFiltered++;
    return true;
  }
  /* אותו סינון במקום, על מערכים ריאקטיביים שכבר אצל Vue (רשימה פתוחה שהזמן עבר עליה) */
  function pruneDays(days, now) {
    var removed = 0;
    for (var i = days.length - 1; i >= 0; i--) {
      var d = days[i]; if (!d || !Array.isArray(d.slots)) { continue; }
      var n = 0;
      for (var g = 0; g < d.slots.length; g++) {
        var grp = d.slots[g]; if (!Array.isArray(grp)) { continue; }
        for (var j = grp.length - 1; j >= 0; j--) {
          if (!grp[j] || !verdict(now, d.date, grp[j].from, grp[j].to).ok) { grp.splice(j, 1); removed++; }
        }
        n += grp.length;
      }
      if (!n) { days.splice(i, 1); }
    }
    return removed;
  }

  /* ---------- 1ג. שכבת רשת ---------- */

  var IS_ORDER = /\/store\/v1\/order(\?|$)/;
  var IS_SLOTS = /\/store\/v1\/order\/getSchedulingSlots(\?|$)/;
  function midOf(u) { var m = /[?&]merchant_id=([0-9a-fA-F]{16,})/.exec(String(u || '')); return m ? m[1] : null; }
  var CLEAR = { is_scheduled: false, date: '0000-00-00', time: '00:00' };
  function toast(msg) {
    var st = store();
    try { if (st) { st.commit('setToast', { message: msg, color: 'red', show: true }); } } catch (e) {}
  }

  /* true = מותר לשלוח */
  function guardOrder(body) {
    if (typeof body !== 'string') { return true; }
    var o; try { o = JSON.parse(body); } catch (e) { return true; }
    if (!o || !ours(o.merchant_id)) { return true; }
    S.ordersSeen++;
    if (!Object.prototype.hasOwnProperty.call(o, 'scheduling_slot')) { warn('הזמנה בלי scheduling_slot — מבנה לא מזוהה, עוברת'); return true; }
    var s = o.scheduling_slot || {};
    var now = nowMs();
    var v = isShabbat(now) ? no('shabbat') : (s.is_scheduled === true ? verdictTime(now, s.date, s.time) : no('none'));
    S.last = { date: s.date, time: s.time, ok: v.ok, why: v.why };
    if (v.ok) { return true; }
    if (v.why === 'bad') { warn('פורמט מועד לא מזוהה — עוברת:', s.date, s.time); return true; }
    S.ordersBlocked++;
    warn('🛑 הזמנה נחסמה:', s.date, s.time, v.why);
    var msg = v.why === 'none' ? 'יש לבחור מועד למשלוח — פרחי דליה מקבלים הזמנות מתוזמנות בלבד.'
      : v.why === 'shabbat' ? WHY.shabbat + '.'
      : 'המועד שבחרת לא זמין: ' + WHY[v.why] + '. בחרו מועד אחר.';
    setTimeout(function () {
      var st = store();
      try { if (st) { st.commit('setOrderSchedule', { is_scheduled: CLEAR.is_scheduled, date: CLEAR.date, time: CLEAR.time }); } } catch (e) {}
      toast(msg); refresh();
    }, 300);
    return false;
  }

  /* XHR (axios של Hyperzod). הבלוק נטען אחרון — העטיפה שלו חיצונית ורצה ראשונה. */
  try {
    var XP = XMLHttpRequest.prototype, _o = XP.open, _s = XP.send;
    var RT = Object.getOwnPropertyDescriptor(XP, 'responseText'), RS = Object.getOwnPropertyDescriptor(XP, 'response');
    XP.open = function (m, url) {
      var x = this;
      try {
        var M = String(m).toUpperCase(), u = String(url || '');
        x.__mhDaliaOrder = M === 'POST' && IS_ORDER.test(u);
        if (M === 'GET' && IS_SLOTS.test(u) && ours(midOf(u)) && RT && RS) {
          /* readystatechange נרשם כאן, לפני ש-axios מציב onloadend — ולכן רץ לפניו */
          x.addEventListener('readystatechange', function () {
            if (x.readyState !== 4 || x.status !== 200) { return; }
            try {
              var json = x.responseType === 'json', j = json ? RS.get.call(x) : JSON.parse(RT.get.call(x));
              if (!filterJson(j)) { return; }
              var txt = JSON.stringify(j);
              Object.defineProperty(x, 'responseText', { configurable: true, get: function () { return txt; } });
              Object.defineProperty(x, 'response', { configurable: true, get: function () { return json ? j : txt; } });
            } catch (e) { S.errors++; warn('slots', e); }
          });
        }
      } catch (e) { S.errors++; }
      return _o.apply(this, arguments);
    };
    XP.send = function (b) {
      if (this.__mhDaliaOrder) {
        var ok = true;
        try { ok = guardOrder(b); } catch (e) { S.errors++; warn('send', e); ok = true; }
        if (!ok) { throw new Error('MH Dalia: המועד שנבחר לא זמין'); }
      }
      return _s.apply(this, arguments);
    };
  } catch (e) { warn('xhr hook', e); }
  try {
    var _f = window.fetch;
    if (typeof _f === 'function') {
      window.fetch = function (input, init) {
        try {
          var u = typeof input === 'string' ? input : ((input && input.url) || '');
          var M = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
          if (M === 'POST' && IS_ORDER.test(u) && init && typeof init.body === 'string' && !guardOrder(init.body)) {
            return Promise.reject(new Error('MH Dalia: המועד שנבחר לא זמין'));
          }
          if (M === 'GET' && IS_SLOTS.test(u) && ours(midOf(u))) {
            return _f.apply(this, arguments).then(function (res) {
              return res.clone().json().then(function (j) {
                if (!filterJson(j)) { return res; }
                return new Response(JSON.stringify(j), { status: res.status, statusText: res.statusText, headers: res.headers });
              }).catch(function () { return res; });
            });
          }
        } catch (e) { S.errors++; warn('fetch', e); }
        return _f.apply(this, arguments);
      };
    }
  } catch (e) { warn('fetch hook', e); }

  /* ---------- 1ד. רענון רשימות פתוחות + מועד שנבחר ---------- */

  /* כל הרכיבים שמחזיקים scheduling (ב-production אין __vueParentComponent — הולכים מ-#app._vnode) */
  function schedComps() {
    var el = document.getElementById('app'), out = [];
    if (!el || !el._vnode) { return out; }
    function inst(c, d) {
      if (!c || d > 80) { return; }
      try { var p = c.proxy; if (p && p.scheduling && Array.isArray(p.scheduling.available_slots)) { out.push(p); } } catch (e) {}
      node(c.subTree, d + 1);
    }
    function node(v, d) {
      if (!v || d > 300) { return; }
      if (v.component) { inst(v.component, d + 1); }
      if (v.suspense && v.suspense.activeBranch) { node(v.suspense.activeBranch, d + 1); }
      if (Array.isArray(v.children)) { for (var i = 0; i < v.children.length; i++) { node(v.children[i], d + 1); } }
    }
    node(el._vnode, 0);
    return out;
  }
  function refresh() {
    var st = store(); if (!st) { return; }
    try {
      var cm = st.getters.getCartMerchant;
      if (!cm || !ours(cm.merchant_id || cm._id)) { return; }
      S.refreshes++;
      var now = nowMs(), sch = st.getters.getScheduling;
      if (sch && Array.isArray(sch.available_slots)) { pruneDays(sch.available_slots, now); }
      var cs = schedComps();
      for (var i = 0; i < cs.length; i++) {
        var p = cs[i], days = p.scheduling.available_slots;
        pruneDays(days, now);
        if (p.date && Array.isArray(p.timeSlots)) {
          for (var j = p.timeSlots.length - 1; j >= 0; j--) {
            var t = p.timeSlots[j];
            if (!t || !verdict(now, p.date, t.from, t.to).ok) { p.timeSlots.splice(j, 1); }
          }
        }
        if (p.time && p.date && !verdictTime(now, p.date, p.time).ok) { p.time = null; }
        if (p.date) {
          var has = false;
          for (var k = 0; k < days.length; k++) { if (days[k] && days[k].date === p.date) { has = true; break; } }
          if (!has) {
            if (days.length && typeof p.selectDate === 'function') { p.selectDate(days[0], true); }
            else { p.date = null; p.timeSlots = null; p.time = null; }
          }
        }
      }
      var os = st.getters.getOrderSchedule;
      if (os && os.is_scheduled) {
        var v = verdictTime(now, os.date, os.time);
        if (!v.ok && v.why !== 'bad') {
          S.cleared++;
          st.commit('setOrderSchedule', { is_scheduled: CLEAR.is_scheduled, date: CLEAR.date, time: CLEAR.time });
          toast(v.why === 'shabbat' ? WHY.shabbat + '.' : 'המועד שבחרת כבר לא זמין: ' + WHY[v.why] + '. בחרו מועד אחר.');
        }
      }
    } catch (e) { S.errors++; warn('refresh', e); }
  }
  try {
    setInterval(refresh, 30000);
    /* לפני ש-Hyperzod פותחת את הבורר (capture רץ לפני ה-handler של Vue) */
    document.addEventListener('click', function (e) {
      try {
        /* השורה "לוח זמנים" (.navigation-item עם .schedule-switch; #OrderScheduling בבילדים קודמים)
           או בתוך הבורר הפתוח (גיליון עם .date-btn; #TimeSlotSlider / #slTimeSlotSlider לפי הבילד) */
        var t = e.target; if (!t || !t.closest) { return; }
        var ni = t.closest('.navigation-item'), ov = t.closest('.v-overlay--active');
        if (t.closest('#OrderScheduling, .schedule-switch') || (ni && ni.querySelector('.schedule-switch')) ||
            (ov && ov.querySelector('.date-btn, [id$="TimeSlotSlider"]'))) { refresh(); }
      } catch (err) {}
    }, true);
  } catch (e) { warn('refresh hooks', e); }

  /* ---------- 1ה. שבת בצ'ק-אאוט: הודעה, הטוסט של Hyperzod, כפתור ההזמנה ---------- */

  var SHABBAT_ID = 'mh-dalia-shabbat';
  var CANDLE = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2c1.2 1.6 2 2.9 2 4a2 2 0 0 1-4 0c0-1.1.8-2.4 2-4zM10.5 9.5h3a1 1 0 0 1 1 1V20h-5v-9.5a1 1 0 0 1 1-1zM6 21h12v1.5H6z"/></svg>';
  function cartOurs() {
    var st = store();
    try { var cm = st && st.getters.getCartMerchant; return !!(cm && ours(cm.merchant_id || cm._id)); } catch (e) { return false; }
  }
  function shabbatNow() { return isShabbat(nowMs()) && cartOurs(); }
  /* הודעה בראש הצ'ק-אאוט (בשבת הרשימה ריקה ו-Hyperzod מסתירה את כרטיס המועד — בלי זה הלקוח לא מבין למה) */
  function shabbatNotice() {
    var el = document.getElementById(SHABBAT_ID);
    var cart = document.getElementById('CartCard'), col = cart && cart.parentElement;
    if (!col || !document.getElementById('checkout') || !shabbatNow()) { if (el) { el.remove(); } return; }
    if (el && el.parentElement === col && col.firstElementChild === el) { return; }
    if (!el) {
      el = document.createElement('div');
      el.id = SHABBAT_ID;
      el.setAttribute('role', 'status');
      el.innerHTML = '<span class="mh-ds-ico">' + CANDLE + '</span><span class="mh-ds-txt"><b>שבת שלום</b>' +
        'משישי ב-16:00 פרחי דליה לא מקבלים הזמנות. אפשר להזמין שוב ביום ראשון — העגלה נשמרת.</span>';
    }
    col.insertBefore(el, col.firstChild);
  }
  /* "No slots available" של Hyperzod (בשבת: לחיצה על בחירת מועד) → הודעת השבת. רץ ישר מה-MutationObserver,
     לפני הציור. הבלוק נטען לפני MH SchedUI, שמתרגם את אותו טוסט באופן כללי. */
  function shabbatToast() {
    if (!document.querySelector('.v-snackbar') || !shabbatNow()) { return; }
    var bars = document.querySelectorAll('.v-snackbar');
    for (var i = 0; i < bars.length; i++) {
      var w = document.createTreeWalker(bars[i], NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) { if (n.nodeValue.trim() === 'No slots available') { n.nodeValue = WHY.shabbat; } }
    }
  }
  try {
    /* בשבת כפתור ההזמנה (נייד: בפוטר .place-order; מחשב: #OrderPlaceButton בכרטיס הסיכום) מציג את ההודעה */
    document.addEventListener('click', function (e) {
      try {
        var t = e.target, btn = t && t.closest && t.closest('#OrderPlaceButton, .place-order button');
        if (!btn || !shabbatNow()) { return; }
        e.preventDefault(); e.stopImmediatePropagation();
        toast(WHY.shabbat + '.');
        var n = document.getElementById(SHABBAT_ID);
        if (n && n.scrollIntoView) { n.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      } catch (err) {}
    }, true);
  } catch (e) { warn('shabbat click', e); }

  /* ---------- 3. דף העסק: "החל מ-" ---------- */

  function pageMid() {
    var m = /\/m\/[^/]+\/([0-9a-fA-F]{16,})/.exec(location.pathname);
    return m && ours(m[1]) ? m[1] : null;
  }
  var FROM = {};          /* product_id → true ("החל מ-") / false; נבדק פעם אחת בסשן */
  var LS = 'mh_dalia_from';
  try { FROM = JSON.parse(sessionStorage.getItem(LS) || '{}') || {}; } catch (e) { FROM = {}; }
  var asking = false, tries = 0;   /* ponytail: עד 3 בקשות לסשן — רשת שנופלת לא תגרום לסערת בקשות בכל שינוי DOM */
  /* קבוצת "גודל" שהיא חובה, ושהמחיר בה משתנה. ponytail: גודל שהזול בו בתוספת מחיר (>0) — בלי "החל מ-",
     כי המספר בכרטיס (מחיר הבסיס) לא היה נכון; היום אין כזה (41 מוצרים, כולם מ-+₪0). */
  function isFrom(p) {
    var gs = (p && p.product_options) || [];
    for (var i = 0; i < gs.length; i++) {
      var g = gs[i]; if (!g || !g.is_required || String(g.option_name || '').trim() !== CFG.SIZE) { continue; }
      var prices = [], o = g.options || [];
      for (var j = 0; j < o.length; j++) { if (o[j] && o[j].status !== false) { prices.push(+o[j].price_sell || 0); } }
      if (prices.length < 2) { continue; }
      var mn = Math.min.apply(null, prices), mx = Math.max.apply(null, prices);
      if (mx > mn && mn === 0) { return true; }
    }
    return false;
  }
  function askFrom(mid, ids) {
    if (asking || !ids.length || tries >= 3) { return; }
    var comp = window.MH_MENULOAD && typeof window.MH_MENULOAD.findComp === 'function' ? window.MH_MENULOAD.findComp() : null;
    if (!comp || typeof comp.apiRequest !== 'function') { return; }
    asking = true; tries++; S.fromFetches++;
    var req;
    try { req = comp.apiRequest('Catalog', 'getProductsByIds', { ids: ids.slice(0, 120), merchant_id: mid }); } catch (e) { asking = false; return; }
    Promise.resolve(req).then(function (r) {
      var list = (r && r.data && r.data.success && Array.isArray(r.data.data)) ? r.data.data : null;
      if (!list) { return; }
      for (var i = 0; i < ids.length; i++) { FROM[ids[i]] = false; }
      for (var k = 0; k < list.length; k++) { var p = list[k], id = p && (p._id || p.id || p.product_id); if (id) { FROM[String(id)] = isFrom(p); } }
      try { sessionStorage.setItem(LS, JSON.stringify(FROM)); } catch (e) {}
    }).catch(function () {}).then(function () { asking = false; schedule(); });
  }
  function fromPrice(mid) {
    /* כרטיס רגיל (גריד) וכרטיס קרוסלה (.product-card-slider — למשל "מארזים עם אלכוהול"); לשניהם id = מזהה המוצר */
    var cards = document.querySelectorAll('.merchant-page .product-card-basic[id], .merchant-page .product-card-slider[id]'), need = [];
    for (var i = 0; i < cards.length; i++) {
      var id = cards[i].id, h = cards[i].querySelector('h4.product-price');
      if (!h) { continue; }
      if (!(id in FROM)) { need.push(id); continue; }
      if (FROM[id] && !h.hasAttribute('data-mh-from')) { h.setAttribute('data-mh-from', ''); S.fromMarked++; }
      if (!FROM[id] && h.hasAttribute('data-mh-from')) { h.removeAttribute('data-mh-from'); }
    }
    if (need.length) { askFrom(mid, need); }
  }
  function sync() {
    try { shabbatNotice(); } catch (e) { S.errors++; warn('shabbat', e); }
    var mid = pageMid();
    if (!mid) { return; }
    try { fromPrice(mid); } catch (e) { S.errors++; warn('from', e); }
  }
  var pending = false;
  function schedule() {
    if (pending) { return; }
    pending = true;
    setTimeout(function () { pending = false; try { sync(); } catch (e) { S.errors++; } }, 200);
  }
  try {
    new MutationObserver(function (muts) {
      try { shabbatToast(); } catch (e) {}          /* גם על שינוי טקסט בלבד (טוסט קיים שמתעדכן) */
      for (var i = 0; i < muts.length; i++) { if (muts[i].addedNodes && muts[i].addedNodes.length) { schedule(); return; } }
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true });
    window.addEventListener('load', schedule);
    schedule();
  } catch (e) { warn('page hooks', e); }

  window.MH_DALIA = {
    version: CFG.VERSION,
    verdict: verdict, verdictTime: verdictTime, filterDays: filterDays, refresh: refresh, sync: sync, isShabbat: isShabbat,
    why: function (k) { return WHY[k] || ''; },
    stats: function () { return JSON.parse(JSON.stringify(S)); }
  };
  /* mh-dalia-v1 */
})();

/* =========================================================================
   בורר מועד המשלוח (כל עסק עם תזמון) — MH SchedUI  |  v1.0.0 | 2026-10-07
   -------------------------------------------------------------------------
   העיצוב ב-"חלק 56" ב-global-cdn.css; כאן רק מה שחייב JS:
     1. טקסטים ברורים — החלפת טקסט מדויק בלבד (לא הכלה), רק בבורר ובכרטיס המועד:
        "בחר תאריך"→"מתי לשלוח?", "בחר תאריך עבור תזמון ההזמנה"→"בוחרים יום, ואז חלון זמן",
        "בחר חלון זמן"→"חלון זמן", "המשך"→"אישור המועד"; בצ'ק-אאוט הכרטיס עם .schedule-switch
        נקרא "סוג הזמנה" (כמו הכרטיס שמעליו) → "מועד המשלוח", והשורה "לוח זמנים" → "בחירת יום ושעה".
     2. "היום" / "מחר" במקום שם היום בשני הימים הראשונים (data-mh-day על שורת שם היום; ה-CSS מציג).
        היום לפי שעון ישראל, כמו ש-Hyperzod מחשבת את הימים (שעון העסק).
     3. הטוסט "No slots available" (באנגלית, קשיח בקוד של Hyperzod) → עברית.
   רץ ישר מה-MutationObserver (לפני הציור — בלי הבהוב של הטקסט הישן). נכשל-פתוח.
   בדיקה: MH_SCHEDUI.stats() · שעון מדומה: window.__MH_NOW__
   ========================================================================= */
(function () {
  'use strict';
  if (window.__MH_SCHEDUI__) { return; }
  window.__MH_SCHEDUI__ = true;
  var VERSION = '1.0.1';   /* 1.0.1 (23.12, בילד h8BT8wnw): בנייד הכותרת עברה ל-.half-sheet__header */
  var PICKER = {
    'בחר תאריך': 'מתי לשלוח?',
    'בחר תאריך עבור תזמון ההזמנה': 'בוחרים יום, ואז חלון זמן',
    'בחר חלון זמן': 'חלון זמן',
    'המשך': 'אישור המועד'
  };
  var CARD = { 'סוג הזמנה': 'מועד המשלוח', 'לוח זמנים': 'בחירת יום ושעה' };
  var TOAST = { 'No slots available': 'אין כרגע מועדים פנויים למשלוח' };
  var stats = { version: VERSION, texts: 0, days: 0, toasts: 0, runs: 0, errors: 0 };
  /* מחליף רק את צומת הטקסט היחיד (הערות-עוגן של Vue נשארות); אלמנט עם ילדים אחרים — לא נוגעים */
  function setText(el, he) {
    var t = null, n = 0;
    for (var c = el.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 3 && c.nodeValue.trim()) { t = c; n++; } else if (c.nodeType === 1) { return false; }
    }
    if (n !== 1) { return false; }
    t.nodeValue = he;
    return true;
  }
  function swap(root, sel, map) {
    var els = root.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) {
      var k = (els[i].textContent || '').trim();
      if (Object.prototype.hasOwnProperty.call(map, k) && setText(els[i], map[k])) { stats.texts++; }
    }
  }
  function nowMs() { return typeof window.__MH_NOW__ === 'number' ? window.__MH_NOW__ : Date.now(); }
  var FMT = null;
  function ilDay(ms) {
    if (!FMT) { FMT = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', year: 'numeric', month: 'numeric', day: 'numeric' }); }
    var p = {}, a = FMT.formatToParts(new Date(ms));
    for (var i = 0; i < a.length; i++) { p[a[i].type] = a[i].value; }
    return Date.UTC(+p.year, +p.month - 1, +p.day);
  }
  /* שני הימים הראשונים בלבד יכולים להיות "היום"/"מחר"; ההשוואה לפי מספר היום בחודש
     (רשימה של 7 ימים לא חוזרת על מספר) */
  function dayLabels(ov) {
    var t = ilDay(nowMs()), today = new Date(t).getUTCDate(), tomorrow = new Date(t + 864e5).getUTCDate();
    var btns = ov.querySelectorAll('.date-btn');
    for (var i = 0; i < btns.length; i++) {
      var num = btns[i].querySelector('.tw-text-lg'), wd = btns[i].querySelector('.line-clamp-1');
      if (!num || !wd) { continue; }
      var n = parseInt(num.textContent, 10);
      var lab = i < 2 && n === today ? 'היום' : (i < 2 && n === tomorrow ? 'מחר' : '');
      if (lab) { if (wd.getAttribute('data-mh-day') !== lab) { wd.setAttribute('data-mh-day', lab); stats.days++; } }
      else if (wd.hasAttribute('data-mh-day')) { wd.removeAttribute('data-mh-day'); }
    }
  }
  function toasts() {
    var bars = document.querySelectorAll('.v-snackbar');
    for (var i = 0; i < bars.length; i++) {
      var w = document.createTreeWalker(bars[i], NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        var k = n.nodeValue.trim();
        if (Object.prototype.hasOwnProperty.call(TOAST, k)) { n.nodeValue = TOAST[k]; stats.toasts++; }
      }
    }
  }
  function sync() {
    stats.runs++;
    try {
      var ovs = document.querySelectorAll('.v-overlay--active');
      for (var i = 0; i < ovs.length; i++) {
        if (!ovs[i].querySelector('.date-btn')) { continue; }
        swap(ovs[i], '.v-card-title > div:first-child, .half-sheet__header, .v-card-title.text-h6, .v-card-subtitle, .v-card-actions .v-btn__content', PICKER);
        dayLabels(ovs[i]);
      }
      var sw = document.querySelectorAll('.schedule-switch');
      for (var j = 0; j < sw.length; j++) {
        var item = sw[j].closest('.navigation-item'), list = item && item.closest('.navigation-list'), card = list && list.parentElement;
        if (!card) { continue; }
        for (var c = card.firstElementChild; c; c = c.nextElementSibling) {
          if (c.tagName === 'H2') { var k = (c.textContent || '').trim(); if (CARD[k] && k === 'סוג הזמנה' && setText(c, CARD[k])) { stats.texts++; } }
        }
        swap(item, '.v-list-item-title', CARD);
      }
      if (document.querySelector('.v-snackbar')) { toasts(); }
    } catch (e) { stats.errors++; }
  }
  try {
    /* characterData: Vue מעדכן טקסט קיים (טוסט שכבר על המסך, יום שנבחר) בלי להוסיף צמתים */
    new MutationObserver(function () { sync(); })
      .observe(document.documentElement, { subtree: true, childList: true, characterData: true });
    sync();
  } catch (e) { console.warn('[MH SchedUI] disabled:', e); }
  window.MH_SCHEDUI = { version: VERSION, sync: sync, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-schedui-v1 */
})();

/* =========================================================================
   כרטיס ברכה — כותבים את הברכה בחלון המוצר — MH Greet  |  v1.0.0 | 2026-10-08
   -------------------------------------------------------------------------
   כל מוצר ששמו מכיל "כרטיס ברכה" (פרחי דליה, קצפת, וכל עסק עתידי): בחלון המוצר, מתחת לתיאור,
   כרטיס כתיבה מעוצב (חלק 57 ב-global-cdn.css). הברכה נכתבת **לאותו שדה בדיוק** של "יש הערה
   למטבח?" בדף התשלום — Vuex Cart.orderNote (setOrderNote), שנשלח בהזמנה כ-order_comment
   (buildOrderPayload של Hyperzod), ומשם לקבלה ולוואטסאפ. הברכה נוספת לסוף ההערה, באותה שורה:
       <מה שכבר היה בהערה> | כרטיס ברכה: <הברכה>        (ירידות שורה בברכה → " / ")
   שורה אחת בכוונה: שדה ההערה בצ'ק-אאוט הוא <input> חד-שורתי — ירידת שורה נמחקת בו והטקסט נדבק (נמדד 8.10).
   בלי הצעות ברכה מוכנות (דוד 8.10: "אל תעשה וריאנס") — שדה טקסט אחד, ומה שנכתב בו הוא הברכה.
   מתי נכתב: אחרי "הוספה" בחלון — רק כשהכרטיס באמת בעגלה (בודקים את העגלה עד 8 שניות).
   מה Hyperzod עושה ומה הבלוק משלים (נבדק בקוד 8.10, בילד index-DU4_pdC9):
     - שדה ההערה בצ'ק-אאוט מתחיל ריק (note:"") ולא טוען את ההערה מה-store — הלקוח לא ראה מה
       נשלח, והקלדה בו דרסה הכל. הבלוק ממלא את השדה בהערה האמיתית פעם אחת בכל כניסה לצ'ק-אאוט (לכל עסק).
     - עם יותר מעגלה אחת Hyperzod מאפסת את ההערה (setOrderNote null) — הבלוק מחזיר את הברכה
       אם הכרטיס עדיין בעגלה של אותו עסק. עריכה/מחיקה של הלקוח בשדה בצ'ק-אאוט מכובדת: הרשומה
       מתעדכנת/נמחקת. אחרי הזמנה (setOrderNote "") — הרשומה נמחקת.
     - הכרטיס יצא מהעגלה (הוסר / העגלה התרוקנה) → הברכה יוצאת מההערה. "בעגלה" = getCartItems
       (רשימת הפריטים המקומית, נשמרת ב-localStorage, לכל העסקים) — זמינה כבר בטעינה.
     - ההערה של Hyperzod אחת לכל העגלות: כשהעגלה הפעילה של עסק אחר, הברכה יוצאת מההערה וחוזרת
       כשחוזרים לעגלה של העסק שלה — שלא תישלח עם הזמנה של עסק אחר.
   "+" בכרטיס המוצר (קצפת — מוצר בלי אפשרויות נוסף ישר לעגלה) פותח את חלון המוצר, כדי לראות את הכרטיס.
   נכשל-פתוח. בדיקה: MH_GREET.stats() · MH_GREET.merge(note, text)
   ========================================================================= */
(function () {
  'use strict';
  if (window.__MH_GREET__) { return; }
  window.__MH_GREET__ = true;
  var VERSION = '1.0.0';
  var NAME_RX = /כרטיס\s*ברכה/;
  var LABEL = 'כרטיס ברכה:';
  var MAX = 200;
  var LS = 'mh_greet';                  /* {mid, text, ts} — הברכה, ולאיזה עסק היא שייכת */
  var TTL = 3 * 864e5;
  var stats = { version: VERSION, shown: 0, committed: 0, reapplied: 0, removed: 0, fieldSynced: 0, plusRouted: 0, errors: 0 };
  var ours = false;                     /* מסמן commit שלנו — כדי שהמאזין לא יפרש אותו כעריכה של הלקוח */

  function store() {
    try { return document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; }
  }
  function noteOf(st) { var n = st.getters.getOrderNote; return n == null ? '' : String(n); }
  function clean(t) { return String(t || '').replace(/\s*[\r\n]+\s*/g, ' / ').replace(/[ \t]{2,}/g, ' ').trim().slice(0, MAX); }
  var SEP = ' | ';
  /* הברכה = מה שאחרי "כרטיס ברכה:" עד סוף ההערה (היא תמיד בסוף) */
  function greetingOf(note) {
    var n = String(note || ''), i = n.indexOf(LABEL);
    return i < 0 ? '' : n.slice(i + LABEL.length).trim();
  }
  /* ההערה בלי הברכה + הברכה בסוף אותה שורה (או בלי, כשהברכה ריקה); מה שהיה לפני נשאר כמו שהוא */
  function merge(note, text) {
    var n = String(note || ''), i = n.indexOf(LABEL), t = clean(text);
    if (i < 0 && !t) { return n; }
    var rest = (i < 0 ? n : n.slice(0, i)).replace(/[\s|]+$/, '').trim();
    return t ? (rest ? rest + SEP : '') + LABEL + ' ' + t : rest;
  }
  function setNote(st, value) {
    if (noteOf(st) === value) { return; }
    ours = true;
    try { st.commit('setOrderNote', value); } finally { ours = false; }
  }
  function readRec() {
    try { var r = JSON.parse(localStorage.getItem(LS) || 'null'); if (r && Date.now() - r.ts < TTL) { return r; } } catch (e) {}
    return null;
  }
  function writeRec(r) { try { if (r) { localStorage.setItem(LS, JSON.stringify(r)); } else { localStorage.removeItem(LS); } } catch (e) {} }
  function activeMid(st) {
    var m = st.getters.getCartMerchant || {}, c = st.getters.getCart || {};
    return m.merchant_id || m._id || c.merchant_id || null;
  }
  function isCard(it, mid) { return !!(it && (!mid || it.merchant_id === mid) && NAME_RX.test(String(it.product_name || ''))); }
  /* הכרטיס בעגלה של העסק? null = לא ידוע (לא נוגעים) */
  function cardIn(st, mid) {
    var a = st.getters.getCartItems;
    if (!Array.isArray(a)) { return null; }
    for (var i = 0; i < a.length; i++) { if (isCard(a[i], mid)) { return true; } }
    return false;
  }

  /* ---------- כתיבה להערה ---------- */
  function commit(text, mid) {
    var st = store(); if (!st) { return; }
    var t = clean(text);
    setNote(st, merge(noteOf(st), t));
    writeRec(t ? { mid: mid, text: t, ts: Date.now() } : null);
    stats.committed++;
    syncField(true);
    paintAll();
  }
  var pending = null;
  function afterAdd(text) {
    pending = { text: text, until: Date.now() + 8000 };
    (function tick() {
      if (!pending) { return; }
      var st = store(); if (!st) { return; }
      var c = st.getters.getCart || {}, items = Array.isArray(c.cart_items) ? c.cart_items : [];   /* העגלה מהשרת — ההוספה הצליחה */
      for (var i = 0; i < items.length; i++) { if (isCard(items[i])) { var p = pending; pending = null; commit(p.text, items[i].merchant_id || activeMid(st)); return; } }
      if (Date.now() > pending.until) { pending = null; return; }
      setTimeout(tick, 300);
    })();
  }

  /* ---------- שדה ההערה בצ'ק-אאוט ---------- */
  function noteComp() {
    var el = document.getElementById('app'), found = null;
    if (!el || !el._vnode) { return null; }
    function inst(c, d) {
      if (!c || found || d > 80) { return; }
      try { var p = c.proxy; if (p && typeof p.setNote === 'function' && ('note' in p)) { found = p; return; } } catch (e) {}
      node(c.subTree, d + 1);
    }
    function node(v, d) {
      if (!v || found || d > 300) { return; }
      if (v.component) { inst(v.component, d + 1); }
      if (v.suspense && v.suspense.activeBranch) { node(v.suspense.activeBranch, d + 1); }
      if (Array.isArray(v.children)) { for (var i = 0; i < v.children.length && !found; i++) { node(v.children[i], d + 1); } }
    }
    node(el._vnode, 0);
    return found;
  }
  /* פעם אחת לכל שדה (כל כניסה לצ'ק-אאוט יוצרת שדה חדש, ריק) + אחרי שאנחנו שינינו את ההערה (force).
     לא יותר: הלקוח שמחק את השדה ויצא ממנו לפני ה-debounce (400ms) — שלא נחזיר לו את הטקסט */
  var syncedInput = null;
  function syncField(force) {
    var input = document.getElementById('messageInput');
    if (!input || document.activeElement === input || (!force && input === syncedInput)) { return; }
    var st = store(), p = st && noteComp(); if (!p) { return; }
    var n = noteOf(st), first = input !== syncedInput;
    syncedInput = input;
    if (p.note !== n && (force || (first && !p.note))) { p.note = n; stats.fieldSynced++; }
  }

  /* ---------- שמירה על הברכה מול האיפוסים של Hyperzod ---------- */
  function drop(st, n) { setNote(st, merge(n, '')); stats.removed++; syncField(true); }
  function reconcile() {
    var st = store(); if (!st) { return; }
    var r = readRec();
    if (r) {
      var n = noteOf(st), g = greetingOf(n), has = cardIn(st, r.mid), mid = activeMid(st);
      if (has === false) { if (g === r.text) { drop(st, n); } writeRec(null); }              /* הכרטיס יצא מהעגלה */
      else if (has && mid && mid !== r.mid) { if (g === r.text) { drop(st, n); } }           /* עגלה של עסק אחר פעילה */
      else if (has && !g) { setNote(st, merge(n, r.text)); stats.reapplied++; syncField(true); }   /* Hyperzod איפסה */
    }
    syncField(false);
  }
  var rt = null;
  function scheduleReconcile(ms) { clearTimeout(rt); rt = setTimeout(function () { try { reconcile(); } catch (e) { stats.errors++; } }, ms); }
  function hookStore() {
    var st = store(); if (!st || st.__mhGreetHooked) { return !!st; }
    st.__mhGreetHooked = true;
    var last = noteOf(st);
    st.subscribe(function (m) {
      try {
        if (m.type === 'setOrderNote') {
          var was = last; last = noteOf(st);
          if (ours) { return; }
          var v = m.payload;
          if (v === null || v === undefined) { scheduleReconcile(900); return; }        /* איפוס (כמה עגלות / התנתקות) */
          var g = greetingOf(v), r = readRec();
          if (r && !g && greetingOf(was) === r.text) { writeRec(null); }                 /* הלקוח מחק את הברכה / ההזמנה נשלחה ("") */
          else if (r && g && r.text !== g) { r.text = g; r.ts = Date.now(); writeRec(r); }   /* הלקוח ערך את הברכה בשדה */
          paintAll();
          return;
        }
        if (/[Cc]art/.test(m.type)) { scheduleReconcile(900); }
      } catch (e) { stats.errors++; }
    });
    return true;
  }

  /* ---------- כרטיס הכתיבה בחלון המוצר ---------- */
  var ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 2v.01L12 11 4 6.01V6h16zM4 18V8.24l7.47 4.67a1 1 0 0 0 1.06 0L20 8.24V18H4z"/><path fill="currentColor" d="M17.6 13.1c-.7-.7-1.8-.7-2.4 0l-.2.2-.2-.2c-.7-.7-1.8-.7-2.4 0-.7.7-.7 1.8 0 2.5L15 18.2l2.6-2.6c.7-.7.7-1.8 0-2.5z" opacity=".9"/></svg>';
  function popupIsCard(pp) {
    var n = pp.querySelector('.product-name');
    return !!(n && NAME_RX.test(n.textContent || ''));
  }
  function build(prefill) {
    var w = document.createElement('div');
    w.id = 'mh-greet';
    w.innerHTML =
      '<div class="mh-gr-card"><div class="mh-gr-inner">' +
        '<div class="mh-gr-head"><span class="mh-gr-ico">' + ICON + '</span>' +
          '<span class="mh-gr-titles"><b>מה לכתוב בכרטיס?</b><span>הברכה תגיע לחנות יחד עם ההזמנה</span></span></div>' +
        '<div class="mh-gr-paper"><textarea class="mh-gr-text" rows="4" maxlength="' + MAX + '" dir="rtl" enterkeyhint="done" ' +
          'aria-label="הברכה לכרטיס" placeholder="לדוגמה: מזל טוב ליום ההולדת! אוהבים, משפחת כהן"></textarea></div>' +
        '<div class="mh-gr-foot"><span class="mh-gr-status"></span><span class="mh-gr-count"></span></div>' +
        '<div class="mh-gr-help">הברכה תופיע גם בדף התשלום, בשדה "יש הערה למטבח?" — אפשר לערוך אותה גם שם.</div>' +
      '</div></div>';
    var ta = w.querySelector('textarea');
    ta.value = prefill || '';
    ta.addEventListener('input', function () { paint(w); });
    return w;
  }
  function paint(w) {
    try {
      var ta = w.querySelector('textarea'), v = ta.value, st = store();
      w.querySelector('.mh-gr-count').textContent = v.length + '/' + MAX;
      var saved = st && clean(v) && greetingOf(noteOf(st)) === clean(v);
      var s = w.querySelector('.mh-gr-status');
      s.textContent = saved ? '✓ שמור בהערות להזמנה' : (clean(v) ? 'יישמר בהוספה לעגלה' : '');
      w.classList.toggle('mh-gr-saved', !!saved);
    } catch (e) {}
  }
  function paintAll() { var w = document.getElementById('mh-greet'); if (w) { paint(w); } }
  function mount() {
    var pp = document.querySelector('.product-popup');
    var w = document.getElementById('mh-greet');
    if (!pp || !popupIsCard(pp)) { if (w) { w.remove(); } return; }
    var info = pp.querySelector('#productInfo'), wrap = info && info.parentElement;
    if (!wrap || !wrap.parentNode) { return; }
    if (w && w.previousElementSibling === wrap) { return; }
    if (!w) { var st = store(); w = build(st ? greetingOf(noteOf(st)) : ''); stats.shown++; }
    wrap.parentNode.insertBefore(w, wrap.nextSibling);
    paint(w);
  }

  try {
    document.addEventListener('click', function (e) {
      try {
        var t = e.target; if (!t || !t.closest) { return; }
        /* "הוספה" בחלון של כרטיס ברכה → הברכה נכתבת כשהכרטיס בעגלה */
        var btn = t.closest('.product-popup .v-card-actions .v-btn--block');
        if (btn) {
          var w = document.getElementById('mh-greet'), pp = btn.closest('.product-popup');
          if (w && pp && pp.contains(w)) { afterAdd(w.querySelector('textarea').value); }
          return;
        }
        /* "+" בכרטיס מוצר של כרטיס ברכה → פותחים את חלון המוצר (שם כותבים את הברכה) */
        var add = t.closest('button.add-btn'), card = add && add.closest('.product-card-basic, .product-card-slider');
        var name = card && card.querySelector('.product-name');
        if (name && NAME_RX.test(name.textContent || '')) {
          e.preventDefault(); e.stopImmediatePropagation();
          stats.plusRouted++;
          name.click();
        }
      } catch (err) { stats.errors++; }
    }, true);
    var pend = false;
    new MutationObserver(function () {
      if (pend) { return; }
      pend = true;
      setTimeout(function () { pend = false; try { hookStore(); mount(); syncField(false); } catch (e) { stats.errors++; } }, 120);
    }).observe(document.documentElement, { subtree: true, childList: true });
    setTimeout(function () { hookStore(); reconcile(); }, 1500);
  } catch (e) { console.warn('[MH Greet] disabled:', e); }

  window.MH_GREET = {
    version: VERSION, merge: merge, greetingOf: greetingOf, reconcile: reconcile,
    stats: function () { return JSON.parse(JSON.stringify(stats)); }
  };
  /* mh-greet-v1 */
})();

/* =========================================================================
   "ייפתח שוב ב-" — שעון 24 שעות + תאריך — MH Reopen  |  v1.2.1 | 2026-11-04 (v1.1.0: מוצ״ש; v1.2.0: "היום"/"מחר" בעסק; v1.2.1: אריח בחיפוש .search-dish__note)
   -------------------------------------------------------------------------
   מוצר עם לוח זמינות (schedule) שסגור עכשיו: Hyperzod כותבת בכרטיס (.product-availability-message)
   ובכפתור של חלון המוצר "ייפתח שוב ב- שישי, 08:00 AM". השעה עצמה נכונה — next_publish_time_utc
   מהשרת, מוצג באזור הזמן של החנות (getTimezone = Asia/Jerusalem, נבדק 9.10) — אבל:
     - 12 שעות עם AM/PM (ובחלון המוצר ה-"AM" קופץ לצד השני בגלל RTL);
     - רק יום בשבוע, בלי תאריך: בשישי, "שישי 08:00" של השבוע הבא נקרא כמו "היום" (דוד 9.10).
   התיקון במקור האחד: formattedUTCDateTimeWithTranslation של Hyperzod (5 הקוראים — כרטיסים, חיפוש,
   חלון המוצר) מעצבת עם dayjs format("ddd, hh:mm A"), מחרוזת שאין לה שום שימוש אחר בבאנדל (index-jfOdlzWH).
   הבלוק עוטף את format של dayjs ומחליף רק אותה ל-"ddd D.M, HH:mm" → "שישי 16.10, 08:00"
   (את שם היום ממשיכה לתרגם Hyperzod). תוויות שצוירו לפני שהבלוק נטען (computed במטמון) — מתוקנות
   בטקסט, עם התאריך מנתוני המוצר ב-store לפי ה-id של הכרטיס; אם לא נמצא — רק 24 שעות.
   מוצ״ש (v1.1.0, דוד 9.10): פתיחה בשבת מ-17:00 (CFG MOTZASH) כתובה "מוצ״ש" במקום "שבת":
     - מוצר: "ייפתח שוב ב- מוצ״ש 10.10, 20:30";
     - עסק — "הפתיחה הבאה" בכרטיס העסק (.merchant-close-comment) ובראש דף העסק
       (.scheme-merchant-order-warning__text): Hyperzod בונה מהתבנית "{opening_next} {on} {saturday} {at} 20:30"
       (getComment, בשני רכיבים) → "הפתיחה הבאה  שבת ב- 20:30"; הבלוק מחליף בטקסט ל-"הפתיחה הבאה במוצ״ש ב- 20:30".
     שבת לפני 17:00 נשארת "שבת". 9.10: 9 עסקים פותחים בשבת 20:00–20:30.
   היום/מחר (v1.2.0, דוד 15.10): Hyperzod כותבת שם יום גם כשזה היום ("הפתיחה הבאה חמישי ב- 09:00" ביום חמישי) →
     "הפתיחה הבאה היום ב- 09:00" / "מחר ב-"; שם היום רק מעבר למחר. מוצ״ש קודם (גם כשהיום שבת). מוצר — בלי שינוי (יום + תאריך).
   נכשל-פתוח. בדיקה: MH_REOPEN.stats() · MH_REOPEN.rel('הפתיחה הבאה  חמישי ב- 09:00', { day: 4, min: 523 })
   ========================================================================= */
(function () {
  'use strict';
  if (window.__MH_REOPEN__) { return; }
  window.__MH_REOPEN__ = true;
  var VERSION = '1.2.1';
  var OLD = 'ddd, hh:mm A', NEW = 'ddd D.M, HH:mm';
  var MOTZASH = 17 * 60;                                  /* שבת מהשעה הזו = "מוצ״ש" — לשנות כאן */
  var MOTZ = 'מוצ״ש';
  var RX = /([^\s,]+), (\d{1,2}):(\d{2}) ([AP]M)/;          /* "שישי, 08:00 AM" — הפורמט הישן */
  var stats = { version: VERSION, patched: false, formatted: 0, relabeled: 0, noDate: 0, motzash: 0, comments: 0, errors: 0 };
  var G = null;

  function patch() {
    var g; try { g = document.getElementById('app').__vue_app__.config.globalProperties; } catch (e) { return false; }
    if (!g || typeof g.$date !== 'function') { return false; }
    var proto = Object.getPrototypeOf(g.$date()), orig = proto && proto.format;
    if (typeof orig !== 'function') { return false; }
    proto.format = function (f) {
      if (f === OLD) {
        stats.formatted++;
        if (hebrew() && this.day() === 6 && this.hour() * 60 + this.minute() >= MOTZASH) { stats.motzash++; return orig.call(this, '[' + MOTZ + '] D.M, HH:mm'); }
        return orig.call(this, NEW);
      }
      return orig.apply(this, arguments);
    };
    G = g; stats.patched = true;
    return true;
  }

  /* next_publish_time_utc של מוצר לפי id — מהרשימות שבדף העסק / בחיפוש / בדף קטגוריה */
  function nextPub(id) {
    var M = G.$store.state.Merchant, found = null;
    (function scan(o, d) {
      if (found || !o || typeof o !== 'object' || d > 4) { return; }
      if (Array.isArray(o)) { for (var i = 0; i < o.length && !found; i++) { scan(o[i], d + 1); } return; }
      if (o._id === id) { found = o.next_publish_time_utc || null; return; }
      if (o.category_products) { scan(o.category_products, d + 1); }
      if (o.data) { scan(o.data, d + 1); }
    })([M.categoryProducts, M.searchedProducts, M.categoryPageProducts], 0);
    return found;
  }
  function hebrew() { try { return (G.$store.getters.getLocale || {}).locale === 'he'; } catch (e) { return false; } }
  function to24(h, m, ap) { var H = (+h % 12) + (ap === 'PM' ? 12 : 0); return (H < 10 ? '0' : '') + H + ':' + m; }
  /* תווית בפורמט הישן → "שישי 16.10, 08:00" (התאריך רק אם השעה מהנתונים זהה לשעה שבתווית) */
  function relabel() {
    var els = document.querySelectorAll('.product-availability-message, .product-popup .v-card-actions .v-btn, .search-dish__note');   /* v1.2.1: אריחי החיפוש (3.11) */
    for (var i = 0; i < els.length; i++) {
      var w = document.createTreeWalker(els[i], NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        var m = RX.exec(n.nodeValue); if (!m) { continue; }
        var hm = to24(m[2], m[3], m[4]), rep = m[1] + ', ' + hm;
        var card = els[i].closest('[id]'), id = card && /^[0-9a-f]{24}$/.test(card.id) ? card.id : null;
        var ts = id ? nextPub(id) : null;
        var d = ts ? G.$date.utc(ts).tz(G.$store.getters.getTimezone || 'Asia/Jerusalem') : null;
        var day = m[1] === 'שבת' && (+hm.slice(0, 2)) * 60 + (+hm.slice(3)) >= MOTZASH ? MOTZ : m[1];
        if (d && d.format('HH:mm') === hm) { rep = day + ' ' + d.format('D.M') + ', ' + hm; } else { rep = day + ', ' + hm; stats.noDate++; }
        n.nodeValue = n.nodeValue.replace(m[0], rep);
        stats.relabeled++;
      }
    }
  }

  /* "הפתיחה הבאה  חמישי ב- 09:00" → "היום" / "מחר" כשזה היום או מחר, "במוצ״ש" לשבת מ-17:00; אחרת שם היום כמו שהוא */
  var DAYN = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  var RXC = /(^|\s+)(?:ביום\s+|ב\s+)?(ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת)(\s+ב-\s*)(\d{1,2}):(\d{2})/;   /* גם אם {on} יתורגם ל"ב"/"ביום" */
  function ilNow() {   /* יום (0=ראשון) ודקה בשעון ישראל */
    try {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()), o = {};
      p.forEach(function (x) { o[x.type] = x.value; });
      return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday), min: (+o.hour) * 60 + (+o.minute) };
    } catch (e) { var d = new Date(); return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() }; }
  }
  function rel(t, now) {
    var m = RXC.exec(t);
    if (!m) { return t; }
    var dn = DAYN.indexOf(m[2]), min = (+m[4]) * 60 + (+m[5]);
    now = now || ilNow();
    var ahead = ((dn - now.day + 7) % 7) * 1440 + min - now.min;
    if (ahead < 0) { ahead += 7 * 1440; }
    var w = dn === 6 && min >= MOTZASH ? 'ב' + MOTZ : ahead < 1440 && dn === now.day ? 'היום' : ahead < 2 * 1440 && dn === (now.day + 1) % 7 ? 'מחר' : null;
    if (!w) { return t; }
    return t.slice(0, m.index) + (m[1] ? ' ' : '') + w + m[3] + m[4] + ':' + m[5] + t.slice(m.index + m[0].length);
  }
  function comments() {
    var els = document.querySelectorAll('.merchant-close-comment, .scheme-merchant-order-warning__text');
    for (var i = 0; i < els.length; i++) {
      var w = document.createTreeWalker(els[i], NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) { var v = rel(n.nodeValue); if (v !== n.nodeValue) { n.nodeValue = v; stats.comments++; } }
    }
  }

  try {
    var pend = false;
    var run = function () { pend = false; try { comments(); if (stats.patched || patch()) { relabel(); } } catch (e) { stats.errors++; } };
    new MutationObserver(function () { if (!pend) { pend = true; setTimeout(run, 150); } })
      .observe(document.documentElement, { subtree: true, childList: true, characterData: true });
    run();
  } catch (e) { console.warn('[MH Reopen] disabled:', e); }

  window.MH_REOPEN = { version: VERSION, rel: rel, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-reopen-v1 */
})();

/* =========================================================
   הירו דף הבית — "התרנגול" — MH HomeFilm v1.0.1 | 2026-10-09 (v1.0.1: גיבוי שעון כש-rVFC נתקע — בספארי המילה פיגרה סצנה)
   ההתנהגות של #mh-home-film (העיצוב: CSS חלק 58; התוכן: הסקשן שדוד מדביק — home-film.html בריפו).
   - הסרטון מקבל src רק מכאן (data-src): "פחות תנועה" / חיסכון בנתונים → לא מורידים אותו בכלל.
   - הוא שקוף עד שפריים אמיתי מוצג (מתחת: תמונת הפריים הראשון) — אין הבהוב שחור ואין כפתור ▶ של המערכת.
   - ניגון חסום (מצב חיסכון בסוללה באייפון, אפליקציה שלא מתירה ניגון) → הסרטון יוצא מהדף ונשארת תמונה אחת:
     פריים המסירה. בלי ניסיונות חוזרים בנגיעה (באפליקציה זה עלול לפתוח נגן במסך מלא).
   - כפתור עצירה/המשך עם טבעת התקדמות (WCAG 2.2.2), מופיע רק כשהסרט באמת מתנגן; עצירה של המשתמש נשמרת.
   - הסרט עוצר מחוץ למסך / ברקע וממשיך כשחוזרים.
   - "יש מה לאכול." — המילים אחרי "יש" מתחלפות עם הסצנה (פיצה, מאפים, המבורגר, סטייק — רק מה שיש באפליקציה;
     סושי אין — בסצנה הזו, בפני התרנגול ובמשלוח חוזר "מה לאכול").
   - המספרים בשורה מאינדקס החיפוש (MH_SEARCH.index — אותה הורדה) — מתעדכנים לבד.
   נכשל-פתוח: בלי ה-JS — התמונה + הטקסט. בדיקה: MH_HOMEFILM.stats()
   ========================================================= */
(function () {
  'use strict';
  if (window.__MH_HOMEFILM__) { return; }
  window.__MH_HOMEFILM__ = true;
  var VERSION = '1.0.1';
  /* הפונט של הכותרת בלבד: Noto Sans Hebrew צר-שחור (wdth 75 / wght 900) — רק האותיות של הכותרת (text=, ~2-4KB),
     נבנה מהתוכן בפועל (הכותרת + כל המילים של הסצנות), כך ששינוי טקסט בסקשן לא שובר אותו */
  var FONT = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Hebrew:wdth,wght@75,900&display=swap';
  var FONT_TEST = '900 60px "Noto Sans Hebrew"';
  var STILL = 'https://davidebug10.github.io/maale-css/home-film-still.webp';   /* תמונה אחת כשאין סרט: התרנגול מוסר את השקית */
  /* 6 הסצנות (נמדד מהפריימים 9.10): סושי | פיצה 1.375 | מאפים 3.0 | המבורגר 4.292 | סטייק 5.708 → פני התרנגול 6.5 | משלוח 7.417 */
  var SCENES = [[0, ''], [1.375, 'פיצה'], [3.0, 'מאפים'], [4.292, 'המבורגר'], [5.708, 'סטייק'], [6.5, '']];   /* '' = הטקסט מהסקשן ("מה לאכול") */
  var stats = { bound: 0, playing: 0, live: 0, still: '', userPause: 0, userPlay: 0, offscreen: 0, words: 0, counts: null, cta: 0, errors: 0 };
  var RM = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var SVGNS = 'http://www.w3.org/2000/svg', R = 16, C = 2 * Math.PI * R, animated = false;

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function router() { try { return document.getElementById('app').__vue_app__.config.globalProperties.$router; } catch (e) { return null; } }
  var LEAD = 0.22;   /* הגלגול (0.5 שנ') מתחיל לפני החיתוך — אמצע המעבר נופל על החיתוך עצמו (נמדד מול הפריימים המוצגים, 9.10) */
  function sceneAt(t) { var w = ''; for (var i = 0; i < SCENES.length; i++) { if (t + LEAD >= SCENES[i][0]) { w = SCENES[i][1]; } } return w; }

  /* "למעלה מ-1,500 מנות" / "אלפי מנות" (2,000+) · "מעשרות מסעדות ובתי עסק" (20+) — לפי האינדקס */
  function counts(root) {
    var S = window.MH_SEARCH;
    if (!S || typeof S.index !== 'function') { return; }
    S.index().then(function (j) {
      if (!j || !j.stores || !j.stores.length) { return; }
      var items = 0, seen = {};   /* מוצר שמופיע בכמה קטגוריות נספר פעם אחת */
      j.stores.forEach(function (s) { (s.secs || []).forEach(function (x) { (x[1] || []).forEach(function (p) { if (p && p[0] && !seen[p[0]]) { seen[p[0]] = 1; items++; } }); }); });
      stats.counts = { stores: j.stores.length, items: items };
      var it = root.querySelector('[data-mhf-n="items"]'), st = root.querySelector('[data-mhf-n="stores"]');
      if (it && items >= 300) { it.textContent = items >= 2000 ? 'אלפי מנות' : 'למעלה מ-' + fmt(Math.floor(items / 100) * 100) + ' מנות'; }
      if (st && j.stores.length >= 5) { st.textContent = j.stores.length >= 20 ? 'מעשרות מסעדות ובתי\u00a0עסק' : 'מ-' + j.stores.length + ' מסעדות ובתי\u00a0עסק'; }
    })['catch'](function () { stats.errors++; });
  }

  /* החריץ בסוף השורה ("יש ___."), הנקודה חלק מהמילה — שום דבר אחריו לא זז. המעבר: "מסוע" — הישנה עולה והחדשה עולה
     מלמטה באותו קצב ובאותו מרחק, כך שאין רגע של חפיפה; המסכה היא השורה עצמה (.mhf-line, overflow:hidden). */
  function wordSlot(root) {
    var slot = root.querySelector('.mhf-w'); if (!slot) { return null; }
    var base = (slot.textContent || '').replace(/\s+/g, ' ').trim(); if (!base) { return null; }
    var tail = (base.match(/[.!?\u2026]+$/) || [''])[0], cur = null, live = null;
    slot.textContent = '';
    function set(word, instant) {
      var text = word ? word + tail : base;
      if (text === cur) { return; }
      cur = text; stats.words++;
      var old = live;
      if (old) {
        if (instant) { old.parentNode.removeChild(old); }
        else { old.classList.add('mhf-out'); setTimeout(function () { if (old.parentNode) { old.parentNode.removeChild(old); } }, 600); }
      }
      live = document.createElement('span'); live.className = 'mhf-wi' + (instant ? ' mhf-now' : ''); live.textContent = text;
      slot.appendChild(live);
    }
    set('', true);
    return set;
  }

  function loadFont(root, done) {
    var t = ((root.querySelector('.mhf-line') || {}).textContent || '') + '.';
    SCENES.forEach(function (x) { t += x[1]; });
    var seen = {}, chars = '';
    t.replace(/\s+/g, '').split('').forEach(function (c) { if (!seen[c]) { seen[c] = 1; chars += c; } });
    var url = FONT + '&text=' + encodeURIComponent(chars), fired = false;
    function go() { if (!fired) { fired = true; done(); } }
    setTimeout(go, 700);                                   /* לא מחכים יותר מזה — הכותרת עולה בפונט המערכת ומתחלפת כשהפונט מגיע */
    try {
      var l = document.querySelector('link[data-mhf-font]');
      if (l && l.getAttribute('href') === url && l.__mhfOk) { go(); return; }
      if (!l) { l = document.createElement('link'); l.rel = 'stylesheet'; l.setAttribute('data-mhf-font', ''); document.head.appendChild(l); }
      l.onload = function () { l.__mhfOk = true; if (document.fonts && document.fonts.load) { document.fonts.load(FONT_TEST, chars).then(go, go); } else { go(); } };
      l.onerror = go;
      if (l.getAttribute('href') !== url) { l.href = url; }
    } catch (e) { go(); }
  }

  function button() {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'mhf-pp';
    var s = document.createElementNS(SVGNS, 'svg'); s.setAttribute('viewBox', '0 0 38 38'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<circle class="mhf-ring-bg" cx="19" cy="19" r="' + R + '" fill="none" stroke-width="2"/>' +
      '<circle class="mhf-ring" cx="19" cy="19" r="' + R + '" fill="none" stroke-width="2" stroke-linecap="round" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + C.toFixed(2) + '"/>' +
      '<g class="mhf-i-pause" fill="#fff"><rect x="14" y="12.5" width="3.4" height="13" rx="1.2"/><rect x="20.6" y="12.5" width="3.4" height="13" rx="1.2"/></g>' +
      '<path class="mhf-i-play" fill="#fff" d="M15.5 12.4v13.2c0 .8.9 1.3 1.6.9l10.2-6.6c.6-.4.6-1.3 0-1.7l-10.2-6.6c-.7-.5-1.6 0-1.6.8z"/>';
    b.appendChild(s);
    return b;
  }

  function bind(root) {
    if (root.__mhf) { return; }
    root.__mhf = true; stats.bound++;
    var film = root.querySelector('.mhf-film'), v = root.querySelector('video.mhf-video'), img = root.querySelector('.mhf-poster');
    var setWord = wordSlot(root);
    var b = null, ring = null, userPaused = false, vis = true, raf = 0, shown = false;
    counts(root);
    root.classList.add('mhf-wait');                        /* הכותרת מחכה לפונט (עד 0.7 שנ'), ואז הכניסה — פעם אחת לטעינה */
    loadFont(root, function () { root.classList.remove('mhf-wait'); if (!animated) { animated = true; root.classList.add('mhf-in'); } });
    if (!film || !v) { return; }

    function still(why) {
      stats.still = why;
      root.classList.add('mhf-still'); root.classList.remove('mhf-live', 'mhf-playing');
      if (img && img.getAttribute('src') !== STILL) { img.src = STILL; }
      try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {}
      if (v.parentNode) { v.parentNode.removeChild(v); }
      if (b && b.parentNode) { b.parentNode.removeChild(b); }
      if (setWord) { setWord('', true); }
    }
    var saveData = !!(navigator.connection && navigator.connection.saveData);
    if ((RM && RM.matches) || saveData || !v.getAttribute('data-src')) { still(RM && RM.matches ? 'reduced-motion' : saveData ? 'save-data' : 'no-src'); return; }

    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.loop = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.src = v.getAttribute('data-src');

    function tick() {
      raf = 0;
      if (ring && v.duration > 0) { ring.setAttribute('stroke-dashoffset', (C * (1 - v.currentTime / v.duration)).toFixed(2)); }
      if (setWord && clockOk()) { setWord(sceneAt(v.currentTime)); }
      if (!v.paused) { raf = requestAnimationFrame(tick); }
    }
    function label() { if (b) { b.setAttribute('aria-label', v.paused ? 'המשך הסרטון' : 'עצירת הסרטון'); b.setAttribute('aria-pressed', v.paused ? 'true' : 'false'); } }
    function sync() {
      if (!v.isConnected) { return; }
      if (vis && !userPaused && !document.hidden) {
        if (!v.paused) { return; }
        var p; try { p = v.play(); } catch (e) { p = null; }
        if (p && p.then) { p.then(null, function (e) { if (e && /NotAllowed|NotSupported/.test(e.name)) { still(e.name); } }); }
      } else if (!v.paused) { v.pause(); }
    }
    function reveal() {   /* הסרט נכנס רק כשפריים אמיתי על המסך (במקום הבהוב שחור / object-fit שגוי בספארי) */
      if (shown || !v.isConnected) { return; }
      shown = true; stats.live++;
      root.classList.add('mhf-live');
      b = button(); ring = b.querySelector('.mhf-ring'); film.appendChild(b); label();
      b.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (v.paused) { userPaused = false; stats.userPlay++; sync(); } else { userPaused = true; stats.userPause++; v.pause(); }
      });
    }
    /* סנכרון לפריים שמוצג בפועל (mediaTime) — לא לשעון: currentTime/rAF מפגרים אחרי התמונה כשהמכשיר עמוס */
    var rvfc = !!v.requestVideoFrameCallback, frameCb = 0, lastVF = 0;
    /* השעון (currentTime) נכנס רק כשאין דיווח פריימים: בלי rVFC, כשעצור (seek), או כשהדיווח נתקע מעל 0.3 שנ'
       (ספארי/WebView מאטים את rVFC כשהעמוד עמוס או מחוץ למסך — בלי זה המילה פיגרה סצנה שלמה, QA 9.10) */
    function clockOk() { return !rvfc || v.paused || (performance.now() - lastVF > 300); }
    function onFrame(now, md) {
      frameCb = 0; lastVF = performance.now();
      if (setWord && md) { setWord(sceneAt(md.mediaTime)); }
      if (!v.paused && v.isConnected) { frameCb = v.requestVideoFrameCallback(onFrame); }
    }
    v.addEventListener('playing', function () {
      stats.playing++; root.classList.add('mhf-playing'); label();
      if (!raf) { raf = requestAnimationFrame(tick); }
      if (rvfc && !frameCb) { frameCb = v.requestVideoFrameCallback(onFrame); }
      if (!shown) {
        if (v.requestVideoFrameCallback) { v.requestVideoFrameCallback(function () { v.requestVideoFrameCallback(reveal); }); }
        setTimeout(reveal, 400);
      }
    });
    v.addEventListener('pause', function () { root.classList.remove('mhf-playing'); label(); });
    v.addEventListener('timeupdate', function () { if (setWord && clockOk()) { setWord(sceneAt(v.currentTime)); } });   /* גיבוי לשעון — ראו clockOk */
    v.addEventListener('error', function () { still('error'); });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; if (!vis && !v.paused) { stats.offscreen++; } sync(); }, { threshold: 0.2 }).observe(film);
    }
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pageshow', sync);

    var cta = root.querySelector('.mhf-cta');
    if (cta) {
      cta.addEventListener('click', function (e) {
        var r = router(); if (!r) { return; }        /* בלי ה-router — הקישור הרגיל */
        e.preventDefault(); stats.cta++;
        r.push({ name: 'search' })['catch'](function () {});
      });
    }
    sync();
  }

  var queued = false;
  function scan() {
    queued = false;
    try { var r = document.getElementById('mh-home-film'); if (r) { bind(r); } } catch (e) { stats.errors++; }
  }
  try {
    new MutationObserver(function () { if (!queued) { queued = true; requestAnimationFrame(scan); } }).observe(document.documentElement, { childList: true, subtree: true });
    scan();
  } catch (e) { console.warn('[MH HomeFilm] disabled:', e); }

  window.MH_HOMEFILM = { version: VERSION, stats: function () { return Object.assign({}, stats); } };
  /* mh-homefilm-v1 */
})();

/* =========================================================
   אוספי העסקים בדף הבית + הדף "הכל" — MH Collections v1.4.0 | 2026-11-05 (v1.1.0 סבב 2; v1.1.1 11.10: גם div.merchant-card — באפליקציה הכרטיס אינו <a>;
   v1.2.0 15.10, דוד: בלי מספר המקומות — המספר הכולל מעורפל; "היום"/"מחר" במקום שם היום;
   v1.3.0 18.10, דוד: בלי שורות "רוב המקומות סגורים" / "כולם סגורים" / "שבת שלום" — לקוח מבין "הכול סגור" ולא מזמין;
   v1.4.0 5.11, דוד: ריקו סלט במקום השני ב"חלבי?" כשהוא פתוח — PINS; באדמין אי אפשר לסדר את העסקים באוסף;
   v1.5.0 29.11, דוד: Milk ראשונה ב"מכולות וסופרים" — גם כשהיא סגורה / "בקרוב נפתח" (PINS עם always);
   v1.6.0 29.11, דוד: הסדר (פתוחים קודם) גם ב"שתי שורות" — grid2(), רשת עם מקום לכל כרטיס; snap רק אחרי נגיעה ראשונה —
   ב-WebKit שורות נפתחו באמצע/בסוף אחרי הסידור;
   v1.7.0 3.12, maale-ops/דוד: הפרדס ראשון ב"חלבי?" עד מוצ"ש 5.12 23:59 (מבצע PARDES10) — PINS עם until, כמה קבועים באוסף אחד;
   v1.7.1 6.12: ההצמדה של הפרדס הוסרה — המבצע נגמר, ה-until כבר כיבה אותה; המנגנון נשאר;
   v1.7.2 27.12, שיווק/דוד: פסטה בסטה ראשונה ב"חלבי?" הערב 18:00–23:59 — PINS עם from;
   v1.7.3 28.12: ההצמדה של פסטה בסטה הוסרה — המבצע נגמר, ה-until כבר כיבה אותה; המנגנון נשאר;
   v1.7.4 2.1.2027, שיווק/דוד: פסטה בסטה שוב ראשונה ב"חלבי?" הערב 19:00–23:59)
   הבעלים של ההתנהגות של #MerchantCollection (סקשני "Merchant Collection" שדוד בונה באדמין) ושל כותרת הדף
   שנפתח מ"הכל" (#merchants_by_category?collection=true). העיצוב: CSS חלק 59.
   - "View all" (קשיח באנגלית ב-chunk pb-MerchantCollection) → "הכול", בלי מספר (גם לא בקורא מסך ובדף "הכול").
   - מתי נפתח: היום → "היום", מחר → "מחר", אחרת שם היום; שבת מ-17:00 = "מוצ״ש" (גם כשהיום שבת).
   - כותרת דף "הכל": Hyperzod בונה slug מהכותרת ומוחקת כל מה שאינו a-z → כותרת עברית = "nearby-merchants".
     שומרים את כותרת הסקשן בלחיצה (שלב capture, לפני Hyperzod) וכותבים אותה ב-H1 של הדף.
   - הכרטיס: "הודעת חלון הראווה" (אלרגנים + כשרות + "התמונות להמחשה בלבד") → רק הכשרות בשורה קטנה
     (data-mh-meta); הודעה בלי "כשרות:" (טוסטראק, דליה) → כמו שהיא. הסטטוס הסגור → נוסח קצר (data-mh-when).
   - סדר: פתוחים קודם, אחריהם לפי שעת הפתיחה הקרובה, "בקרוב נפתח" (מתג ידני) בסוף — CSS order, בלי לגעת ב-DOM של Vue.
     עסק ב-PINS (ריקו ב"חלבי?") — במקום הקבוע שלו בין הפתוחים; באוסף כזה order = המקום (0,1,2…), בשאר — ה-rank.
   נכשל-פתוח: בלי ה-JS הכרטיסים של Hyperzod כמו שהם (עם העיצוב של חלק 59). בדיקה: MH_COLLECTIONS.stats()
   ========================================================= */
(function () {
  'use strict';
  if (window.__MH_COLLECTIONS__) { return; }
  window.__MH_COLLECTIONS__ = true;
  var VERSION = '1.7.4';
  var stats = { labels: 0, titles: 0, cards: 0, kosher: 0, tags: 0, closed: 0, ordered: 0, errors: 0 };
  var lastTitle = null;   /* הכותרת של הסקשן שממנו לחצו "הכל" */

  /* ---- כשרות מתוך "הודעת חלון הראווה" ---- */
  function kosher(msg) {
    var m = /כשרות\s*:\s*([^\n]+)/.exec(msg || '');
    if (!m) { return null; }
    var parts = m[1].split(/\s*·\s*|\s*,\s*/), out = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].replace(/\s+/g, ' ').trim();
      if (!p) { continue; }
      if (/^(אלרגנים|אלרגן)|^(גלוטן|אגוזים|בוטנים|שומשום|ביצים|סויה|חלב)$/.test(p)) { break; }   /* אלרגן בלי כותרת ("· גלוטן") */
      out.push(p);
    }
    return out.length ? out.join(' · ') : null;
  }
  function tagline(msg) {
    var t = (msg || '').replace(/\s+/g, ' ').trim();
    if (!t || /כשרות\s*:|אלרגנים\s*:|להמחשה/.test(t)) { return null; }
    return t;
  }

  /* ---- סטטוס: "הפתיחה הבאה במוצ״ש ב- 20:30" → { label, rank } ---- */
  var DAYS = { 'ראשון': 0, 'שני': 1, 'שלישי': 2, 'רביעי': 3, 'חמישי': 4, 'שישי': 5, 'שבת': 6, 'מוצ״ש': 6.5 };
  var NAMES = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  function ilNow() {   /* יום (0=ראשון) ודקה בשעון ישראל */
    try {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()), o = {};
      p.forEach(function (x) { o[x.type] = x.value; });
      return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday), min: (+o.hour) * 60 + (+o.minute) };
    } catch (e) { var d = new Date(); return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() }; }
  }
  function status(text, now) {
    var t = (text || '').replace(/\s+/g, ' ').trim();
    if (!t) { return { state: 'open', rank: 0 }; }
    var tm = /(\d{1,2}):(\d{2})/.exec(t), dw = /מוצ״ש|ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת|היום|מחר/.exec(t);
    if (!tm) { return { state: 'soon', rank: 1e7, label: t }; }   /* "בקרוב נפתח" — מתג ידני, בלי שעה */
    now = now || ilNow();
    var day = dw ? (dw[0] === 'היום' ? now.day : dw[0] === 'מחר' ? (now.day + 1) % 7 : Math.floor(DAYS[dw[0]])) : now.day;
    var min = (+tm[1]) * 60 + (+tm[2]), ahead = ((day - now.day + 7) % 7) * 1440 + min - now.min;
    if (ahead < 0) { ahead += 7 * 1440; }
    /* Hyperzod כותבת את שם היום גם כשזה היום ("חמישי" ביום חמישי) → היום / מחר / שם היום (דוד 15.10); שבת מ-17:00 = מוצ״ש */
    var rel = !dw ? '' : day === 6 && min >= 17 * 60 ? 'מוצ״ש' : ahead < 1440 && day === now.day ? 'היום' : ahead < 2 * 1440 && day === (now.day + 1) % 7 ? 'מחר' : NAMES[day];
    return { state: 'closed', rank: 1 + ahead, label: t, day: rel, time: tm[1] + ':' + tm[2] };
  }

  /* "הפתיחה הבאה חמישי ב- 09:00" ביום חמישי → "נפתח היום 09:00" (כרטיס רגיל) / "היום 09:00" (כרטיס קטן) */
  function shortWhen(st) {
    if (st.state !== 'closed') { return null; }
    var d = st.day === 'מוצ״ש' ? 'במוצ״ש ' : st.day ? st.day + ' ' : '';
    return { full: 'נפתח ' + d + st.time, tiny: (st.day ? st.day + ' ' : '') + st.time };
  }
  function spoken(st, name, meta) {   /* לקורא מסך: שם, מצב, ושורת המידע — "מוצאי שבת" במלואו, לא אות-אות */
    var parts = [name];
    if (st.state === 'soon') { parts.push('סגור כרגע'); }
    else if (st.state === 'closed') { parts.push('סגור, נפתח ' + (st.day === 'מוצ״ש' ? 'במוצאי שבת' : NAMES.indexOf(st.day) >= 0 ? 'ביום ' + st.day : st.day || 'היום') + ' בשעה ' + st.time); }
    if (meta) { parts.push(meta.replace(/★\s*([\d.]+)/, 'דירוג $1').replace(/ · /g, ', ')); }
    return parts.join(', ');
  }

  function cardState(card) {
    var cc = card.querySelector('.merchant-close-comment');
    var st = status(cc ? cc.textContent : '');
    if (st.state === 'open' && card.querySelector('.cover-img.is-unavailable')) { st = { state: 'soon', rank: 1e7 }; }
    return st;
  }

  function decorate(card) {
    var body = card.querySelector('.merchant-card-body'), msgEl = card.querySelector('.merchant-store-front-message');
    var msg = msgEl ? msgEl.textContent : '', k = kosher(msg), t = k ? null : tagline(msg);
    var rt = card.querySelector('[id="AverageRating"] span'), r = rt ? parseFloat(rt.textContent) : 0;
    var meta = [r > 0 ? '★ ' + (Math.round(r * 10) / 10) : '', k || t || ''].filter(Boolean).join(' · ');   /* "★ 4.8 · בשרי · מהדרין" */
    if (body && body.getAttribute('data-mh-meta') !== meta) { body.setAttribute('data-mh-meta', meta); if (k) { stats.kosher++; } else if (t) { stats.tags++; } }
    var st = cardState(card), w = shortWhen(st), cc = card.querySelector('.merchant-close-comment');
    card.setAttribute('data-mh-state', st.state);
    if (cc && w) { if (cc.getAttribute('data-mh-when') !== w.full) { cc.setAttribute('data-mh-when', w.full); cc.setAttribute('data-mh-tiny', w.tiny); } }
    var name = ((card.querySelector('.merchant-card-title') || {}).textContent || '').trim(), sp = spoken(st, name, meta);
    if (card.getAttribute('aria-label') !== sp) { card.setAttribute('aria-label', sp); }
    var img = card.querySelector('.cover-img');   /* Hyperzod: role=img aria-label="Product image" בכל כרטיס — רעש לקורא מסך */
    if (img && img.getAttribute('aria-hidden') !== 'true') { img.setAttribute('aria-hidden', 'true'); }
    stats.cards++;
    return st;
  }

  /* חיצי הקרוסלה במחשב: Hyperzod גוללת לפי LTR — ב-RTL "הבאים" לא זז בכלל ו"הקודמים" נעול לתמיד (scrollLeft>1
     לא מתקיים כשהגלילה שלילית). כאן: גלילה לפי כיוון הקרוסלה, מצב נעול לפי ההתחלה/הסוף בפועל, ותוויות בעברית. */
  function arrows(sec) {
    var car = sec.querySelector('.nm-carousel'), btns = sec.querySelectorAll('.nm-carousel-arrow-btn');
    if (!car || btns.length < 2) { return; }
    var pos = Math.abs(car.scrollLeft), atStart = pos < 2, atEnd = pos + car.clientWidth >= car.scrollWidth - 2;
    [].forEach.call(btns, function (b) {
      var next = /next/i.test(b.getAttribute('data-mh-dir') || b.getAttribute('aria-label') || '');
      if (!b.getAttribute('data-mh-dir')) { b.setAttribute('data-mh-dir', next ? 'next' : 'prev'); }
      b.setAttribute('aria-label', next ? 'המקומות הבאים' : 'המקומות הקודמים');
      var off = next ? atEnd : atStart;
      if (b.disabled !== off) { b.disabled = off; }
    });
    if (!car.__mhArrows) { car.__mhArrows = true; car.addEventListener('scroll', function () { arrows(sec); }, { passive: true }); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[id="MerchantCollection"] .nm-carousel-arrow-btn');
    if (!b) { return; }
    var car = b.closest('[id="MerchantCollection"]').querySelector('.nm-carousel');
    if (!car) { return; }
    e.preventDefault(); e.stopImmediatePropagation();      /* הגלילה של Hyperzod (LTR) לא זזה ב-RTL */
    var next = b.getAttribute('data-mh-dir') === 'next', rtl = getComputedStyle(car).direction === 'rtl';
    var step = Math.max(260, Math.round(car.clientWidth * 0.8));
    car.scrollBy({ left: (next ? 1 : -1) * (rtl ? -1 : 1) * step, behavior: 'smooth' });
    stats.arrows = (stats.arrows || 0) + 1;
  }, true);

  /* מקום קבוע לעסק באוסף (דוד 5.11: ריקו סלט שני ב"חלבי?"). באדמין אי אפשר לסדר — רק לסמן, והרשימה נשמרת בסדר של
     רשימת הבחירה שם. רק כשהעסק פתוח: סגור נשאר עם הסגורים לפי שעת הפתיחה; פתוח יחיד = ראשון.
     always = במקום שלו תמיד, גם סגור (דוד 29.11: Milk ראשונה ב"מכולות וסופרים").
     until = עד מתי (מבצע זמני) — אחריו הקבוע נעלם והסדר חוזר לבד, בלי לכבות (3.12: הפרדס עד מוצ"ש). from = ממתי (27.12: פסטה בסטה מ-18:00). */
  var PINS = [
    { title: /חלבי/, id: '6a99133ff5fab03f1405e772', pos: 1, from: Date.parse('2027-01-02T19:00:00+02:00'), until: Date.parse('2027-01-02T23:59:00+02:00') },   /* Pasta Basta — מבצע הערב, דוד 2.1.2027 */
    { title: /חלבי/, id: '6ae1df376d9162b3c602a252', pos: 2 },                    /* Ricco salad */
    { title: /מכולות/, id: '6a96c723644ae747fe064e93', pos: 1, always: true }     /* Milk */
  ];
  /* כל הקבועים הפעילים של האוסף לפי המקום (1 לפני 2), או null */
  function pinFor(title) {
    var now = Date.now(), out = PINS.filter(function (p) { return p.title.test(title || '') && !(now < p.from) && !(now >= p.until); });
    return out.length ? out.sort(function (a, b) { return a.pos - b.pos; }) : null;
  }
  /* items בסדר ה-DOM ({rank, id} או null) → style.order לכל אינדקס: לפי rank ואז ה-DOM, וכל עסק קבוע במקומו בין הפתוחים */
  function pinned(items, pins) {
    var list = [], out = [], open = 0;
    items.forEach(function (x, i) { if (x) { list.push({ r: Math.min(x.rank, 1e7), id: x.id, i: i }); } });
    list.sort(function (a, b) { return a.r - b.r || a.i - b.i; });
    list.forEach(function (o) { if (o.r === 0) { open++; } });
    pins.forEach(function (pin) {
      var k = -1;
      list.forEach(function (o, j) { if (o.id === pin.id && (o.r === 0 || pin.always)) { k = j; } });
      if (k >= 0) { list.splice(Math.min(pin.pos, pin.always ? list.length : open) - 1, 0, list.splice(k, 1)[0]); }
    });
    list.forEach(function (o, j) { out[o.i] = j; });
    return out;
  }
  /* "שתי שורות" (Multi carousel, .nm-carousel--rows-2): Hyperzod מחלקת לעמודות של שני כרטיסים — השורה העליונה היא החצי
     הראשון של הרשימה. order על עמודה לא מספיק (הזוגות קבועים), ואת ה-DOM של Vue לא מזיזים: הקרוסלה הופכת לרשת
     ([data-mh-grid], העמודות display:contents — CSS חלק 59) וכל כרטיס מקבל מקום (grid-row/column): פתוחים קודם, השורה
     העליונה קודם, כמו הסדר של Hyperzod. במחשב יש כרטיס אחד בעמודה → רק order לעמודות.
     דוד 29.11: "כן" — Waffle Bus ("בקרוב נפתח") היה ראשון ב"מתוקים". */
  function grid2(car, pin) {
    var cols = [].slice.call(car.children).filter(function (c) { return c.classList.contains('nm-carousel-column'); });
    var nc = cols.length, two = cols.some(function (c) { return c.querySelectorAll('.merchant-card').length > 1; }), items = [], moved = false;
    cols.forEach(function (col, ci) { [].slice.call(col.children).forEach(function (sl, ri) { var c = sl.querySelector('.merchant-card'); if (c) { items.push({ sl: sl, col: col, i: ri * nc + ci, rank: cardState(c).rank, id: c.getAttribute('data-merchant-id') }); } }); });
    items.sort(function (a, b) { return a.i - b.i; });
    var slot = pin ? pinned(items, pin) : null;
    if (!slot) { var l = items.map(function (x, k) { return { r: Math.min(x.rank, 1e7), k: k }; }); l.sort(function (a, b) { return a.r - b.r || a.k - b.k; }); slot = []; l.forEach(function (x, j) { slot[x.k] = j; }); }
    var half = Math.ceil(items.length / 2);
    if (two !== car.hasAttribute('data-mh-grid')) { if (two) { car.setAttribute('data-mh-grid', ''); } else { car.removeAttribute('data-mh-grid'); } moved = true; }
    items.forEach(function (x, k) {
      var s = slot[k], row = two ? String(s < half ? 1 : 2) : '', col = two ? String((s < half ? s : s - half) + 1) : '', o = two ? '' : String(s);
      if (x.sl.style.gridRow !== row) { x.sl.style.gridRow = row; moved = true; }
      if (x.sl.style.gridColumn !== col) { x.sl.style.gridColumn = col; moved = true; }
      if (x.col.style.order !== o) { x.col.style.order = o; moved = true; }
    });
    if (moved) { stats.ordered++; }
    return moved;
  }

  /* סקשן: תווית "הכול", אימוג'י התיאור ליד הכותרת, סדר פתוחים-קודם */
  function section(sec) {
    var title = sec.querySelector('h1'), btn = sec.querySelector('.nm-see-all-btn'), desc = title && title.parentElement && title.parentElement.parentElement && title.parentElement.parentElement.querySelector('p');
    var slides = [].slice.call(sec.querySelectorAll('.nm-carousel-slide')), cards = [].slice.call(sec.querySelectorAll('.merchant-card'));
    var n = cards.length, t = title ? title.textContent.replace(/\s+/g, ' ').trim() : '';
    if (btn) {   /* בלי מספר — המספר הכולל של המקומות מעורפל (דוד 15.10) */
      if (btn.textContent !== 'הכול') { btn.textContent = 'הכול'; stats.labels++; }
      btn.setAttribute('aria-label', 'כל המקומות ב„' + t + '”');
    }
    if (desc && title) {   /* תיאור שהוא רק אימוג'י → ליד הכותרת, לא שורה משלו */
      var d = desc.textContent.replace(/\s+/g, '').trim(), emo = d && !/[֐-׿A-Za-z0-9]/.test(d);
      if (emo) { sec.setAttribute('data-mh-emoji-desc', ''); } else { sec.removeAttribute('data-mh-emoji-desc'); }   /* מאפיין ולא class — Vue כותב מחדש את ה-class של הסקשן */
      if (emo && title.getAttribute('data-mh-emoji') !== d) { title.setAttribute('data-mh-emoji', d); }
    }
    var states = cards.map(decorate), rows2 = !!sec.querySelector('.nm-carousel--rows-2');
    var car = sec.querySelector('.nm-carousel'), moved = false, pin = pinFor(t);
    if (!rows2) {
      var ord = pin && pinned(slides.map(function (sl) { var c = sl.querySelector('.merchant-card'); return c ? { rank: cardState(c).rank, id: c.getAttribute('data-merchant-id') } : null; }), pin);
      slides.forEach(function (sl, i) { var c = sl.querySelector('.merchant-card'); if (!c) { return; } var o = ord ? String(ord[i]) : String(Math.min(cardState(c).rank, 1e7) | 0); if (sl.style.order !== o) { sl.style.order = o; moved = true; stats.ordered++; } });
    } else if (car) {
      moved = grid2(car, pin);
    }
    /* scroll-snap "נצמד" לכרטיס שהיה ראשון ומגלגל אחריו לסוף — חוזרים להתחלה, רק אם הלקוח עוד לא נגע בשורה */
    /* ה-snap נדלק רק מהנגיעה הראשונה בסקשן ([data-mh-snap], CSS חלק 59): WebKit "נצמד" לכרטיס שהיה ראשון ב-DOM ומגלגל
       אחריו כשה-order מזיז אותו, גם אחרי scrollLeft = 0 (29.11, wk-snap: "חלבי?" נפתח בסוף, Milk מחוץ למסך; בלי snap — הכול בהתחלה) */
    if (!sec.__mhSnapWatch) {
      sec.__mhSnapWatch = true;
      ['pointerdown', 'touchstart', 'wheel'].forEach(function (ev) { sec.addEventListener(ev, function () { var c = sec.querySelector('.nm-carousel'); if (c) { c.__mhTouched = true; if (!c.hasAttribute('data-mh-snap')) { c.setAttribute('data-mh-snap', ''); } } }, { passive: true }); });
    }
    if (car && moved && !car.__mhTouched) { car.scrollLeft = 0; }
    /* "הכול" מופיע רק אם Hyperzod מדדה גלישה — המדידה קורית פעם אחת (ResizeObserver), לפעמים לפני שהכרטיסים
       נטענו → אין כפתור לתמיד. אירוע scroll מפעיל אצלם את המדידה מחדש (onScroll → updateCarouselScrollState). */
    var crs = sec.querySelector('.nm-carousel');
    if (crs && !rows2 && n && !btn && !crs.__mhNudged && crs.scrollWidth > crs.clientWidth + 1) { crs.__mhNudged = true; crs.dispatchEvent(new Event('scroll')); stats.nudged = (stats.nudged || 0) + 1; }
    arrows(sec);
    /* בלי שורות סיכום "סגורים" (לא בראש הדף, לא בסקשן, לא בדף "הכול") — דוד 18.10: כשיש מקומות פתוחים לקוח
       מבין "הכול סגור" ולא מזמין. מצב כל עסק — רק בתג שעל הכרטיס ("נפתח היום 08:40"). */
    stats.closed = states.filter(function (s) { return s.state !== 'open'; }).length;
    return states;
  }

  /* דף "הכול": הכותרת = כותרת הסקשן (Hyperzod מציגה "nearby-merchants") */
  function collectionPage() {
    var page = document.getElementById('merchants_by_category');
    if (!page || !/[?&]collection=true/.test(location.search)) { return; }
    var h = page.querySelector('.scheme-mobile-page-header h1, h1');
    var want = lastTitle || 'כל המקומות';
    if (h && h.textContent.trim() !== want) { h.textContent = want; stats.titles++; }
    /* אותו סדר כמו בבית (פתוחים, ואז לפי שעת הפתיחה); בלי שורת סיכום (דוד 18.10) */
    var cards = [].slice.call(page.querySelectorAll('.merchant-card')), sts = cards.map(decorate), pin = pinFor(lastTitle);
    var ord = pin && pinned(cards.map(function (c, i) { return { rank: sts[i].rank, id: c.getAttribute('data-merchant-id') }; }), pin);
    cards.forEach(function (c, i) {
      var col = c.closest('[class*="v-col"]');
      if (col) { var o = ord ? String(ord[i]) : String(Math.min(sts[i].rank, 1e7) | 0); if (col.style.order !== o) { col.style.order = o; } }
    });
  }

  /* פונט הכותרות (Noto Sans Hebrew צר 800, ~30KB, נשמר במטמון של Google) — רק כשיש סקשנים כאלה בדף */
  var fontOn = false;
  function titleFont() {
    if (fontOn || !document.querySelector('[id="MerchantCollection"], [id="ProductHighlights"]')) { return; }
    fontOn = true;
    try { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Hebrew:wdth,wght@75,800&display=swap'; l.setAttribute('data-mh-col-font', ''); document.head.appendChild(l); } catch (e) {}
  }
  function sync() {
    try {
      titleFont();
      var secs = [].slice.call(document.querySelectorAll('[id="MerchantCollection"]'));
      secs.forEach(section);
      collectionPage();
    } catch (e) { stats.errors++; }
  }

  /* שלב capture — לפני ש-Hyperzod מנווטת: זוכרים את כותרת הסקשן (+ אימוג'י) */
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.nm-see-all-btn');
    if (!b) { return; }
    var sec = b.closest('[id="MerchantCollection"]'), h = sec && sec.querySelector('h1');
    if (h) { lastTitle = (h.textContent.replace(/\s+/g, ' ').trim() + (h.getAttribute('data-mh-emoji') ? ' ' + h.getAttribute('data-mh-emoji') : '')).trim(); }
  }, true);

  try { document.addEventListener('touchstart', function () {}, { passive: true }); } catch (e) {}   /* בלי מאזין touchstart ספארי באייפון לא מפעיל :active (הלחיצה על הכרטיס) */
  /* MutationObserver → rAF: רץ לפני הציור הבא — "View all"/"nearby-merchants" לא מהבהבים */
  var busy = false;
  try {
    new MutationObserver(function () { if (busy) { return; } busy = true; requestAnimationFrame(function () { try { sync(); } finally { busy = false; } }); })   /* לפני הציור הבא, פעם אחת לפריים */
      .observe(document.documentElement, { subtree: true, childList: true, characterData: true });
    sync();
  } catch (e) { console.warn('[MH Collections] disabled:', e); }

  window.MH_COLLECTIONS = { version: VERSION, sync: sync, kosher: kosher, tagline: tagline, status: status, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-collections-v1 */
})();

/* =========================================================
   תמונות מוצר מ-Google Drive בגודל שבו הן מוצגות — MH DriveImg v1.2.0 | 2026-11-04 (v1.1.0: גם שורות החיפוש — 1000px לתמונה של 96px; v1.2.0: אריחי החיפוש הכללי .search-dish, 132px)
   רקע (QA דף הבית 9.10): תמונות המוצרים באדמין הן קישורי Drive עם &sz=w1000 — 1000px לאריח של ~140px
   (~0.6–0.8 שנ' כל אחת, אריחים לבנים בזמן הטעינה). כאן: רק תמונה בתוך אריח מוצר (.product-image-frame), שורת חיפוש בחנות
   (.pro-card-h-img), אריח בחיפוש הכללי (.search-dish__tap — ×1.35, ריבוע cover) או "חיפוש אחרון" (.scheme-global-search-recent-thumb)
   ברוחב עד 260px → sz לפי הרוחב בפועל × צפיפות המסך (מעוגל ל-40, 240–600). תמונה גדולה (חלון המוצר) — לא נוגעים.
   עובד גם למוצרים חדשים (לפי הכתובת, לא רשימה). נכשל-פתוח. בדיקה: MH_DRIVEIMG.stats()
   ========================================================= */
(function () {
  'use strict';
  if (window.__MH_DRIVEIMG__) { return; }
  window.__MH_DRIVEIMG__ = true;
  var stats = { rewritten: 0, skipped: 0, errors: 0 };
  var RX = /^(https:\/\/drive\.google\.com\/thumbnail\?[^#]*?[?&]sz=w)(\d+)/;
  function fix(img) {
    try {
      var src = img.getAttribute('src') || '', m = RX.exec(src);
      if (!m) { return; }
      var frame = img.closest('.product-image-frame, .pro-card-h-img, .search-dish__tap, .scheme-global-search-recent-thumb');   /* v1.1.0: שורות החיפוש בחנות; v1.2.0: אריחי החיפוש הכללי ו"חיפוש אחרון" */
      if (!frame) { return; }
      var w = frame.getBoundingClientRect().width;
      if (!w || w > 260) { stats.skipped++; return; }
      var k = frame.classList.contains('search-dish__tap') ? 1.35 : 1;   /* ריבוע cover: תמונה 4:3 צריכה רוחב ×1.33 כדי שהגובה יספיק */
      var want = Math.min(600, Math.max(240, Math.ceil(w * k * (window.devicePixelRatio || 1) / 40) * 40));
      if (+m[2] <= want) { return; }
      img.setAttribute('src', src.replace(RX, '$1' + want));
      stats.rewritten++;
    } catch (e) { stats.errors++; }
  }
  function scan(root) {
    if (!root || !root.querySelectorAll) { return; }
    if (root.tagName === 'IMG') { fix(root); return; }
    var imgs = root.querySelectorAll('.product-image-frame img[src*="drive.google.com/thumbnail"], .pro-card-h-img img[src*="drive.google.com/thumbnail"], .search-dish__tap img[src*="drive.google.com/thumbnail"], .scheme-global-search-recent-thumb img[src*="drive.google.com/thumbnail"]');
    for (var i = 0; i < imgs.length; i++) { fix(imgs[i]); }
  }
  try {
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        if (ms[i].type === 'attributes') { fix(ms[i].target); continue; }
        for (var j = 0; j < ms[i].addedNodes.length; j++) { scan(ms[i].addedNodes[j]); }
      }
    }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
    scan(document);
  } catch (e) { console.warn('[MH DriveImg] disabled:', e); }
  window.MH_DRIVEIMG = { version: '1.2.0', stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-driveimg-v1 */
})();

/* =========================================================================
   עסקים בלי תשלום במזומן — MH NoCash  |  v1.7.3 | 2026-12-31 (v1.7.3: + מיני 06, זמני; v1.7.1: בבילד DnXVI7hv לחיצה שנייה על אמצעי כבר לא מבטלת אותו; v1.1.0: + מחניודה, פרחי דליה; v1.2.0: + פסטה בסטה; v1.3.0: + בורגראנץ׳; v1.4.0: + פלאפל בתחנה מישור אדומים; v1.5.0: + שיבולת השרון; v1.6.0: + Milk וכיתוב "התשלום באשראי בלבד"; v1.7.0: האשראי נבחר אוטומטית) (דוד 20.10: "רשימה בקוד של עסקים שבהם
   התשלום במזומן מוסתר — רק אשראי")
   -------------------------------------------------------------------------
   Hyperzod מגדירה אמצעי תשלום לכל האתר, לא לעסק (בנתוני העסק אין שדה כזה) — לכן הרשימה כאן.
   להוספת עסק: שורה ב-NO_CASH (המזהה מופיע בכתובת /m/<slug>/<id>). שלוש שכבות:
     1. תצוגה — כרטיס "מזומן" (.payment-method[data-test-id$="-cod"]) מוסתר בצ'ק-אאוט של עסק ברשימה
        (CSS חלק 61, לפי data-mh-nocash על #payment-card).
     2. בחירה — אם "מזומן" כבר מסומן (Hyperzod זוכרת את האמצעי האחרון) — dropCash מנקה את הזיכרון ואת
        paymentModeId (כמו MH Pay NoPreselect; ה-watcher של Hyperzod מוריד את הסימון), והאשראי נבחר (4).
        הזיכרון חייב להתנקות: restorePaymentMethod של Hyperzod מחזיר את האמצעי האחרון אחרי כל בדיקת עגלה.
     3. כסף — POST /store/v1/order של עסק ברשימה עם payment_mode_id של מזומן נחסם לפני שהוא יוצא,
        עם הודעה אדומה (אותה שיטה כמו MH Dalia).
     4. אשראי — שום אמצעי לא מסומן → כרטיס האשראי (custompg) נלחץ (v1.7.0, דוד 28.11). MH Pay NoPreselect
        (ניקוי הזיכרון בטעינה) נשאר לשאר העסקים.
     כיתוב — עסק ב-NOTE: data-mh-nocash-note על #payment-card, ו-CSS חלק 61 מחליף את שורת ההסבר
        ("איך תרצו לשלם? בחרו אפשרות אחת", חלק 8h) ב"התשלום באשראי בלבד".
   העסק מזוהה לפי מזהה (getCartMerchant בצ'ק-אאוט, merchant_id בבקשה), לא לפי שם.
   בדיקה: window.MH_NOCASH.stats()
   ========================================================================= */
(function () {
  'use strict';
  if (window.__MH_NOCASH__) { return; }
  window.__MH_NOCASH__ = true;
  var VERSION = '1.7.3';
  var NO_CASH = {
    '6a9c4df444043fb3f601ba52': 'מפגש השייח - 07',
    '6aa009fe4eeca5500e07e6d2': 'מחניודה',          /* דוד 21.10 */
    '6ac61fa523f1f833040171d2': 'פרחי דליה',        /* דוד 21.10 */
    '6a99133ff5fab03f1405e772': 'פסטה בסטה',        /* דוד 4.11 */
    '6ac66c3ca766bdb489001822': 'בורגראנץ׳',        /* דוד 12.11 */
    '6ab58effc7a5827d7304da92': 'פלאפל בתחנה - מישור אדומים',  /* דוד 12.11 (לא הסניף בכפר אדומים) */
    '6aa7fdb6162a6106440e7af2': 'שיבולת השרון',     /* דוד 16.11 */
    '6a96c723644ae747fe064e93': 'Milk',             /* דוד 28.11 (דרך maale-ops) */
    '6afc5cdb67c94d66b20309c2': 'מיני 06'           /* דוד 31.12: "כרגע" אשראי בלבד. להחזרת המזומן: למחוק את השורה */
  };
  var NOTE = { '6a96c723644ae747fe064e93': 1 };   /* ponytail: רק מילק ביקשה כיתוב (דוד 28.11); לכל NO_CASH — למחוק את NOTE ולתלות את ה-CSS ב-data-mh-nocash */
  var CASH_ID = 3;   /* payment_mode_id של "מזומן" (cod), נמדד 6.9 — ונוסף כל מזהה שהנתונים מסמנים cod */
  var MSG = 'בעסק הזה אפשר לשלם באשראי בלבד — בחרו אשראי ונסו שוב.';
  var IS_ORDER = /\/store\/v1\/order(\?|$)/;
  var stats = { version: VERSION, merchants: Object.keys(NO_CASH).length, hidden: 0, deselected: 0, preselected: 0, ordersSeen: 0, blocked: 0, errors: 0 };

  function store() { try { return document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  function cartMid(st) {
    try { var m = st.getters.getCartMerchant; if (m && (m._id || m.id)) { return m._id || m.id; } } catch (e) {}
    try { var c = st.getters.getCart; return (c && (c.merchant_id || (c.cart_items && c.cart_items[0] && c.cart_items[0].merchant_id))) || null; } catch (e) { return null; }
  }
  function isCash(st, id) {
    if (id === CASH_ID) { return true; }
    try {
      var modes = (st && st.getters.paymentModes) || [];   /* getter של Hyperzod (setPaymentModes ← getPaymentModes) */
      for (var i = 0; i < modes.length; i++) { var m = modes[i]; if (m && m.payment_mode_id === id && m.payment_mode && m.payment_mode.name === 'cod') { return true; } }
    } catch (e) {}
    return false;
  }
  function toast(msg) { var st = store(); try { if (st) { st.commit('setToast', { message: msg, color: 'red', show: true }); } } catch (e) {} }
  function dropCash(st) { st.commit('setRecentlySelectedPaymentMethod', null); st.commit('setPaymentModeId', null); }

  /* 1+2: צ'ק-אאוט */
  var lastClick = 0, lastPick = 0, picks = 0;
  function cartTotal(st) { try { var c = st.getters.getCart; return c && c.total_amount != null ? Number(c.total_amount) : null; } catch (e) { return null; } }
  function sync() {
    pend = false;
    var card = document.getElementById('payment-card');
    if (!card) { picks = 0; return; }
    var st = store(), mid = st && cartMid(st), on = !!(mid && NO_CASH[mid]);
    if (on !== card.hasAttribute('data-mh-nocash')) {
      if (on) { card.setAttribute('data-mh-nocash', ''); stats.hidden++; } else { card.removeAttribute('data-mh-nocash'); }
    }
    var note = !!(on && NOTE[mid]);
    if (note !== card.hasAttribute('data-mh-nocash-note')) {
      if (note) { card.setAttribute('data-mh-nocash-note', ''); } else { card.removeAttribute('data-mh-nocash-note'); }
    }
    if (!on) { return; }
    var cash = card.querySelector('.payment-method[data-test-id$="-cod"]');
    if (cash && cash.querySelector('.v-selection-control--dirty, input:checked') && Date.now() - lastClick > 1000) {
      lastClick = Date.now(); stats.deselected++;
      dropCash(st);
      setTimeout(function () { if (!pend) { pend = true; requestAnimationFrame(sync); } }, 900);   /* האשראי — בסבב הבא, אחרי שהביטול נקלט */
      return;
    }
    /* 4 (v1.7.0, דוד 28.11: "שיבחר את האשראי גם ב-7 אחרות"): שום אמצעי לא מסומן → האשראי (custompg) נבחר דרך
       הרכיב של Hyperzod עצמו (לחיצה על הכרטיס = select). לא כשהסכום 0 (ארנק כיסה הכול — Hyperzod מנקה שם בכוונה),
       עד 3 פעמים לכניסה לצ'ק-אאוט (לקוח שלוחץ שוב על האשראי — Hyperzod מבטלת, אנחנו בוחרים שוב: זו האפשרות היחידה) */
    var credit = card.querySelector('.payment-method[data-test-id$="-custompg"]');
    if (credit && !card.querySelector('.payment-method .v-selection-control--dirty, .payment-method input:checked') &&
        cartTotal(st) !== 0 && picks < 3 && Date.now() - lastPick > 1500 && Date.now() - lastClick > 800) {
      lastPick = Date.now(); picks++; stats.preselected++;
      credit.click();
      setTimeout(function () { if (!pend) { pend = true; requestAnimationFrame(sync); } }, 1700);   /* לחיצה בזמן טעינה לא נקלטת — בודקים שוב */
    }
  }
  var pend = false;
  try {
    new MutationObserver(function () { if (!pend && document.getElementById('payment-card')) { pend = true; requestAnimationFrame(sync); } })
      .observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  } catch (e) { stats.errors++; }

  /* 3: הבקשה עצמה. true = מותר לשלוח */
  function guard(body) {
    if (typeof body !== 'string') { return true; }
    var o; try { o = JSON.parse(body); } catch (e) { return true; }
    if (!o || !NO_CASH[o.merchant_id]) { return true; }
    stats.ordersSeen++;
    var st = store();
    if (!isCash(st, o.payment_mode_id)) { return true; }
    stats.blocked++;
    console.warn('[MH NoCash] 🛑 הזמנה במזומן נחסמה:', NO_CASH[o.merchant_id]);
    setTimeout(function () { try { if (st) { dropCash(st); } } catch (e) {} toast(MSG); sync(); }, 300);
    return false;
  }
  try {
    var XP = XMLHttpRequest.prototype, _o = XP.open, _s = XP.send;
    XP.open = function (m, url) {
      try { this.__mhNoCashOrder = String(m).toUpperCase() === 'POST' && IS_ORDER.test(String(url || '')); } catch (e) {}
      return _o.apply(this, arguments);
    };
    XP.send = function (b) {
      if (this.__mhNoCashOrder) {
        var ok = true;
        try { ok = guard(b); } catch (e) { stats.errors++; ok = true; }
        if (!ok) { throw new Error('MH NoCash: בעסק הזה אפשר לשלם באשראי בלבד'); }
      }
      return _s.apply(this, arguments);
    };
  } catch (e) { stats.errors++; }
  try {
    var _f = window.fetch;
    if (typeof _f === 'function') {
      window.fetch = function (input, init) {
        try {
          var u = typeof input === 'string' ? input : ((input && input.url) || '');
          var M = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
          if (M === 'POST' && IS_ORDER.test(u) && init && typeof init.body === 'string' && !guard(init.body)) {
            return Promise.reject(new Error('MH NoCash: בעסק הזה אפשר לשלם באשראי בלבד'));
          }
        } catch (e) { stats.errors++; }
        return _f.apply(this, arguments);
      };
    }
  } catch (e) { stats.errors++; }

  window.MH_NOCASH = { version: VERSION, list: function () { return JSON.parse(JSON.stringify(NO_CASH)); }, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-nocash-v1 */
})();

/* =========================================================================
   משלוח על ידי בית העסק — MH SelfDel  |  v1.1.0 | 2026-12-05 (דוד 5.12: "רשימה חדשה שפתוחה, כמו הרשימה עם המזומן" — כרגע רק קפית)
   -------------------------------------------------------------------------
   עסקים שהשליח בהם הוא של העסק עצמו. ב-Hyperzod אין לזה תצוגה: delivery_by הוא tenant בכל העסקים, ולא משנים אותו בשביל
   תווית — הוא מנתב את השליחים ב-Autozod ואת דמי המשלוח (maale-ops 5.12). לכן הרשימה כאן.
   להוספת עסק: שורה ב-SELF (המזהה מופיע בכתובת /m/<slug>/<id>).
   הנוסח מהאדמין, לא מהקוד (דוד 3.12 דרך maale-ops): הפסקה הראשונה בעמוד התוכן self-delivery (maale-ops מתחזקים).
   אין עמוד / שגיאה → לא מוצג כלום, וניסיון נוסף אחרי 30 שנ'. אותו משפט בשני מקומות (CSS חלק 69):
     1. דף העסק — v1.1.0: לא בקוד. השורה בהודעת החנות של העסק עצמו (storefront_message, באדמין Custom Text → Custom Message,
        שורה ראשונה — maale-ops), כדי שלא תופיע פעמיים. v1.0.0 הוסיף גלולה, שבאפליקציה (חלון מעל דף הבית) לא הופיעה.
     2. צ'ק-אאוט — #mh-selfdel-co בתחתית כרטיס "סוג הזמנה" (#mbOrderTypeSelect), לפי עסק העגלה.
     3. "ההזמנה שלי" — שורה .mh-ot-self ב-MH OrderTrack (שלבים 1–4), דרך MH_SELFDEL.text(merchant_id).
   בדיקה: window.MH_SELFDEL.stats()
   ========================================================================= */
(function () {
  'use strict';
  if (window.__MH_SELFDEL__) { return; }
  window.__MH_SELFDEL__ = true;
  var VERSION = '1.1.0';
  var SELF = {
    '6a95042205b27b504d058bc5': 'קפית אגם אדומים'   /* דוד 5.12 */
  };
  var PAGE = 'https://api.hyperzod.app/store/v1/page?slug=self-delivery&locale=he';
  var txt = null, asked = 0, pend = false;
  var stats = { version: VERSION, merchants: Object.keys(SELF).length, text: 'none', co: 0, errors: 0 };

  /* הנוסח: רק כשעסק מהרשימה על המסך. טקסט בלבד (DOMParser לא מריץ ולא טוען), עד 80 תווים — כמו withText של MH Consent */
  function load() {
    if (txt || Date.now() - asked < 30000) { return; }
    asked = Date.now();
    if (typeof window.__MH_SELFDEL_TEXT__ === 'string') { txt = window.__MH_SELFDEL_TEXT__; stats.text = 'test'; return; }
    try {
      var x = new XMLHttpRequest();
      x.open('GET', PAGE);
      x.setRequestHeader('X-Tenant', location.hostname);
      x.onload = function () {
        try {
          var j = JSON.parse(x.responseText), b = j && j.success && j.data && j.data.body, d;
          if (!b) { stats.text = 'empty'; return; }
          d = new DOMParser().parseFromString(b, 'text/html');
          txt = ((d.querySelector('p') || d.body).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80) || null;
          stats.text = txt ? 'page' : 'empty';
          kick();
        } catch (e) { stats.errors++; }
      };
      x.send();
    } catch (e) { stats.errors++; }
  }
  function text(mid) { if (!mid || !SELF[mid]) { return null; } load(); return txt; }

  function store() { try { return document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  function cartMid() {   /* כמו MH NoCash */
    var st = store();
    try { var m = st.getters.getCartMerchant; if (m && (m._id || m.id)) { return m._id || m.id; } } catch (e) {}
    try { var c = st.getters.getCart; return (c && (c.merchant_id || (c.cart_items && c.cart_items[0] && c.cart_items[0].merchant_id))) || null; } catch (e) { return null; }
  }
  /* צומת אחד עם id מיד אחרי ref; בלי טקסט או בלי ref — יוצא */
  function put(id, ref, t) {
    var el = document.getElementById(id);
    if (!t || !ref) { if (el) { el.remove(); } return; }
    if (!el) { el = document.createElement('div'); el.id = id; }
    if (el.textContent !== t) { el.textContent = t; }
    if (ref.nextElementSibling !== el) { ref.insertAdjacentElement('afterend', el); stats.co++; }
  }
  function sync() {
    pend = false;
    try {
      var ot = document.querySelector('#checkout #mbOrderTypeSelect');
      put('mh-selfdel-co', ot, ot && text(cartMid()));
    } catch (e) { stats.errors++; }
  }
  function kick() { if (!pend) { pend = true; requestAnimationFrame(sync); } }
  try { new MutationObserver(kick).observe(document.documentElement, { subtree: true, childList: true }); } catch (e) { stats.errors++; }
  kick();

  window.MH_SELFDEL = { version: VERSION, text: text, list: function () { return JSON.parse(JSON.stringify(SELF)); }, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-selfdel-v1 */
})();

/* =========================================================================
   הודעת reCAPTCHA במסכי הכניסה — MH Recaptcha  |  v1.0.0 | 2026-12-06 (דוד 6.12 דרך maale-ops: "דרך JavaScript"; הנוסח של maale-ops — דוד "מאשר")
   -------------------------------------------------------------------------
   Hyperzod כותבת את המשפט קשיח באנגלית, בלי מפתח תרגום באדמין: "This site is protected by reCAPTCHA and the Google Privacy Policy
   and Terms of Service apply." — div.recaptcha-branding של הרכיב google-recaptcha, בתוך הטופס #Phone של מסכי הכניסה / הקוד /
   ההרשמה / "שכחתי סיסמה", רק כש-loginIntent אומר שה-reCAPTCHA פעיל (אחרי "המשך" הראשון). כאן — אותו משפט בעברית, עם שני הקישורים
   של Google (חובה כשהתג של Google מוסתר).
   הנוסח מהאדמין, לא מהקוד (דוד 3.12): הפסקה הראשונה בעמוד התוכן recaptcha-notice (maale-ops מתחזקים), טקסט בלבד; הקישורים שבעמוד
   רק אומרים איזה חלק הוא "פרטיות" ואיזה "תנאים". הצמתים של Hyperzod נשארים ומקבלים רק טקסט (טקסט, קישור פרטיות, טקסט, קישור
   תנאים, טקסט) — ב-Vue הילדים האלה שמורים במטמון ולא מצוירים מחדש, והגיליון נבנה מחדש בכל פתיחה (לכן MutationObserver).
   העמוד נטען רק כשטופס כניסה על המסך. אין עמוד / מבנה אחר (אצלם או בעמוד) → האנגלית נשארת; ניסיון נוסף אחרי 30 שנ'.
   בדיקה: window.MH_RECAPTCHA.stats()
   ========================================================================= */
(function () {
  'use strict';
  if (window.__MH_RECAPTCHA__) { return; }
  window.__MH_RECAPTCHA__ = true;
  var VERSION = '1.0.0';
  var PAGE = 'https://api.hyperzod.app/store/v1/page?slug=recaptcha-notice&locale=he';
  var parts = null, asked = 0, pend = false;
  var stats = { version: VERSION, text: 'none', done: 0, skipped: 0, errors: 0 };

  function link(n) { var m = n && n.nodeName === 'A' && /^https:\/\/policies\.google\.com\/(privacy|terms)(?:[/?#]|$)/.exec(n.getAttribute('href') || ''); return m ? m[1] : null; }
  /* פסקה → [טקסט, פרטיות, טקסט, תנאים, טקסט]; כל מבנה אחר → null */
  function split(p) {
    var seg = [''], ks = [];
    for (var c = p.firstChild; c; c = c.nextSibling) {
      var k = link(c);
      if (k) { ks.push(k); seg.push(c.textContent, ''); } else { seg[seg.length - 1] += c.textContent; }
    }
    seg = seg.map(function (s) { return s.replace(/\s+/g, ' '); });
    return ks.join() === 'privacy,terms' && seg[1].trim() && seg[3].trim() && seg.join('').length <= 300 ? seg : null;
  }
  function load() {
    if (parts || Date.now() - asked < 30000) { return; }
    asked = Date.now();
    try {
      var x = new XMLHttpRequest();
      x.open('GET', PAGE);
      x.setRequestHeader('X-Tenant', location.hostname);
      x.onload = function () {
        try {
          var j = JSON.parse(x.responseText), b = j && j.success && j.data && j.data.body;
          var p = b && new DOMParser().parseFromString(b, 'text/html').querySelector('p');
          parts = p ? split(p) : null;
          stats.text = parts ? 'page' : b ? 'bad' : 'empty';
          if (parts) { kick(); }
        } catch (e) { stats.errors++; }
      };
      x.send();
    } catch (e) { stats.errors++; }
  }
  function apply(div) {
    var n = div.childNodes;
    if (n.length !== 5 || n[0].nodeType !== 3 || link(n[1]) !== 'privacy' || n[2].nodeType !== 3 || link(n[3]) !== 'terms' || n[4].nodeType !== 3) {
      div.setAttribute('data-mh-rc', 'skip'); stats.skipped++; return;
    }
    n[0].nodeValue = parts[0]; n[1].textContent = parts[1]; n[2].nodeValue = parts[2]; n[3].textContent = parts[3]; n[4].nodeValue = parts[4];
    div.setAttribute('dir', 'rtl'); div.setAttribute('data-mh-rc', VERSION); stats.done++;
  }
  function sync() {
    pend = false;
    try {
      var d = document.querySelectorAll('.recaptcha-branding:not([data-mh-rc])');
      if (!parts) { if (d.length || document.getElementById('Phone')) { load(); } return; }
      for (var i = 0; i < d.length; i++) { apply(d[i]); }
    } catch (e) { stats.errors++; }
  }
  function kick() { if (!pend) { pend = true; requestAnimationFrame(sync); } }
  try { new MutationObserver(kick).observe(document.documentElement, { subtree: true, childList: true }); } catch (e) { stats.errors++; }
  kick();

  window.MH_RECAPTCHA = { version: VERSION, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-recaptcha-v1 */
})();

/* =========================================================================
   החיפוש בתוך חנות — MH StoreSearch  |  v1.1.1 | 2027-01-01 (v1.0.0 20.10, דוד: "לעצב את מנגנון החיפוש שיהיה נוח")
   -------------------------------------------------------------------------
   הדף: #MerchantSearchPage (הנתיב merchant-search — הזכוכית בראש דף העסק). Hyperzod כבר מחפשת תוך כדי
   הקלדה (v-debounce 500ms על keyup, GET /store/v1/search/merchant/products). כאן:
     - כפתור ניקוי (×) בשורת החיפוש;
     - מצב ריק: "מה מחפשים ב-<חנות>?" + חיפושים אחרונים של החנות הזו (localStorage, עד 6, לחיצה = חיפוש);
     - "אין תוצאות" בעברית עם המילה שחיפשו (Hyperzod כותבת "No results found." קשיח);
     - placeholder "חיפוש במפגש השייח" / "חיפוש ב-Milk" (Hyperzod: "חיפוש ב מפגש השייח - 07");
     - שמירת חיפוש אחרון: רק חיפוש שהחזיר תוצאות והחזיק 1.5 שנ' (לא כל אות בדרך).
   v1.1.0 (28.11, מבקרי Milk דרך ops):
     - מחשב: השדה בראש דף העסק (#navSearchBar, "חיפוש ב-Milk") והשדה בראש הנדבק (#headerSearchProducts) פותחים את
       החיפוש בחנות רק בלחיצה (goToSearchPage של Hyperzod). אותיות שהוקלדו לפני שהדף נפתח (הקלדה מהירה אחרי הלחיצה,
       או מיקוד במקלדת) נשארו בשדה הכללי, וה-debounce שלו (getSearch) שלח אחרי 500ms לחיפוש הכללי (/he/search) — שם
       Milk לפעמים לא במסך הראשון. עכשיו: מיקוד שהתחיל בדף עסק — ה-keyup לא מגיע ל-Hyperzod, הטקסט עובר לשדה של
       החיפוש בחנות (ואם עוד לא נפתח — פותחים אותו בעצמנו, כמו goToSearchPage). מיקוד בשדה מחוץ לדף עסק — כמו קודם.
     - placeholder "חיפוש ב-Milk" גם בשני השדות האלה (Hyperzod: "חיפוש ב Milk" / "חיפוש").
     - נייד: שדה "חיפוש ב-<חנות>" בגיליון של ראש העסק (#mh-ss-field) — רק בחנות של 8+ קטגוריות (כמו מפת הקטגוריות);
       לחיצה = לחיצה על הזכוכית של Hyperzod (.merchant-floating-btn — אותו מעבר גם באפליקציה).
   v1.1.1 (1.1.2027, גרסת Hyperzod kzVsmUCA): באפליקציה החיפוש נפתח כחלון מעל החנות (.merchant-search-bottom-sheet,
     הנתיב לא משתנה) — אותו #MerchantSearchPage, אבל לשדה אין שם id. השדה נמצא עכשיו לפי מקומו בשורת החיפוש.
   לא נוגעים ב-DOM של Vue: מאפייני data-* ו-placeholder בלבד, ואלמנטים משלנו (#mh-ss-empty אחרי הראש, #mh-ss-clear בשורה, #mh-ss-field).
   העיצוב — CSS חלק 62. נכשל-פתוח: בלי ה-JS הדף של Hyperzod כמו שהוא. בדיקה: window.MH_STORESEARCH.stats()
   ========================================================================= */
(function () {
  'use strict';
  if (window.__MH_STORESEARCH__) { return; }
  window.__MH_STORESEARCH__ = true;
  var VERSION = '1.1.1', KEY = 'mh_ss_recent', MAX = 6;
  var INP = '.scheme-merchant-search-control-bar input';   /* השדה היחיד בשורה. לא #searchProducts: בחלון החיפוש של האפליקציה (1.1.2027) אין לו id */
  var stats = { version: VERSION, syncs: 0, cleared: 0, saved: 0, recentTaps: 0, forwarded: 0, opened: 0, fieldTaps: 0, errors: 0 };

  function store() { try { return document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  function merchant() { try { var m = store().getters.getMerchant; return m && (m._id || m.id) ? m : null; } catch (e) { return null; } }
  function readAll() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function recent(mid) { var a = readAll()[mid]; return Array.isArray(a) ? a : []; }
  function writeRecent(mid, arr) { try { var o = readAll(); if (arr.length) { o[mid] = arr.slice(0, MAX); } else { delete o[mid]; } localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function el(tag, attrs, text) { var e = document.createElement(tag); for (var k in attrs) { e.setAttribute(k, attrs[k]); } if (text) { e.textContent = text; } return e; }
  function clean(q) { return String(q || '').replace(/\s+/g, ' ').trim(); }
  /* "ב" + שם החנות: Milk → ב-Milk; מפגש השייח - 07 → במפגש השייח (בלי הסיומת אחרי " - "). ה' בתחילת השם נשארת
     (בהשיפודיה) — בשם מותג היא לפעמים חלק מהשם (הדס), ולהשמיט אות משם זה גרוע מ"ב" צמודה */
  function inStore(name) {
    var n = clean(name).split(/\s+[-–—]\s+/)[0];
    if (!n) { return ''; }
    return (/^[A-Za-z0-9]/.test(n) ? 'ב-' : 'ב') + n;
  }

  /* כמו הקלדה: v-model מאזין ל-input, ה-debounce של Hyperzod ל-keyup */
  function setQuery(inp, q) {
    inp.value = q;
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: q ? q.slice(-1) : 'Backspace' }));
  }

  var saveTimer = null, lastSaved = '';
  function maybeSave(page, inp) {
    clearTimeout(saveTimer);
    var q = clean(inp.value), m = merchant();
    if (!m || q.length < 2) { return; }
    saveTimer = setTimeout(function () {
      if (clean(inp.value) !== q || !page.querySelector('.product-card-horizontal')) { return; }
      var mid = m._id || m.id, arr = recent(mid).filter(function (x) { return x.toLowerCase() !== q.toLowerCase(); });
      arr.unshift(q); writeRecent(mid, arr);
      if (lastSaved !== q) { lastSaved = q; stats.saved++; }
      renderRecent(page);
    }, 1500);
  }

  function renderRecent(page) {
    var box = page.querySelector('#mh-ss-empty .mh-ss-recent'); if (!box) { return; }
    var m = merchant(), list = m ? recent(m._id || m.id) : [];
    var sig = list.join('\u0001');
    if (box.__sig === sig) { return; }
    box.__sig = sig;
    box.textContent = '';
    if (!list.length) { box.setAttribute('hidden', ''); return; }
    box.removeAttribute('hidden');
    var head = el('div', { 'class': 'mh-ss-recent-head' });
    head.appendChild(el('span', { 'class': 'mh-ss-recent-title' }, 'חיפושים אחרונים'));
    var clr = el('button', { type: 'button', 'class': 'mh-ss-recent-clear', 'aria-label': 'ניקוי החיפושים האחרונים' }, 'ניקוי');
    clr.addEventListener('click', function () { var mm = merchant(); if (mm) { writeRecent(mm._id || mm.id, []); } renderRecent(page); });
    head.appendChild(clr);
    box.appendChild(head);
    var chips = el('div', { 'class': 'mh-ss-chips' });
    list.forEach(function (q) {
      var b = el('button', { type: 'button', 'class': 'mh-ss-chip' }, q);
      b.addEventListener('click', function () {
        var inp = page.querySelector(INP); if (!inp) { return; }
        stats.recentTaps++; setQuery(inp, q); inp.blur(); sync();
      });
      chips.appendChild(b);
    });
    box.appendChild(chips);
  }

  /* ---------- v1.1.0: דף העסק עצמו ---------- */
  var STORE_ROUTES = { merchant: 1, 'merchant-slug': 1, 'merchant-id': 1 };   /* כמו merchantData בכותרת של Hyperzod */
  var MIN_CATS = 8;                                                           /* כמו מפת הקטגוריות (MH CatMap): חנות גדולה */
  var MAG = '.merchant-floating-actions .merchant-floating-btn[aria-label="Search"]';
  function router() { try { return document.getElementById('app').__vue_app__.config.globalProperties.$router; } catch (e) { return null; } }
  function onStorePage() { var r = router(), c = r && r.currentRoute && r.currentRoute.value; return !!(c && STORE_ROUTES[c.name] && merchant()); }
  function openSearch() {                                                     /* goToSearchPage של Hyperzod (במחשב — בלי מעבר של אפליקציה) */
    var r = router(), m = merchant(); if (!r || !m || !m.slug) { return; }
    stats.opened++;
    r.push({ name: 'merchant-search', params: { slug: m.slug, id: m._id } }).catch(function () {});
  }
  /* מחשב: מיקוד שהתחיל בדף עסק באחד משני השדות — מה שמוקלד שייך לחיפוש בחנות */
  var FWD = { navSearchBar: 1, headerSearchProducts: 1 }, fwd = null, fq = false;
  function flush() {
    if (!fwd) { return; }
    var text = fwd.el.value.replace(/^\s+/, ''); if (!text) { return; }
    var inp = document.querySelector('#MerchantSearchPage ' + INP);
    /* מקלדת (בלי לחיצה): Hyperzod לא פותחת — אנחנו. 300ms: אחרי לחיצה הניווט שלה כבר בדרך, ולא דוחפים פעמיים */
    if (!inp) { if (!fwd.opened && onStorePage()) { fwd.opened = true; setTimeout(function () { if (onStorePage()) { openSearch(); } }, 300); } return; }
    fwd.el.value = ''; fwd.el.dispatchEvent(new Event('input', { bubbles: true }));                /* v-model (searchQuery / query) מתרוקן */
    setQuery(inp, text + inp.value); stats.forwarded++;
    if (document.activeElement !== inp) { inp.focus(); }
  }
  function flushSoon() { if (!fq) { fq = true; requestAnimationFrame(function () { fq = false; try { flush(); } catch (e) { stats.errors++; } }); } }
  /* placeholder בשני השדות של המחשב + השדה בגיליון של ראש העסק בנייד */
  function syncStore() {
    var m = merchant(), name = m ? clean(m.name) : '', want = name ? 'חיפוש ' + inStore(name) : '';
    if (want && onStorePage()) {
      for (var k in FWD) { var i = document.getElementById(k), p = i && i.getAttribute('placeholder'); if (p && p !== want) { i.setAttribute('placeholder', want); } }
    }
    var mag = document.querySelector(MAG), mp = mag && mag.closest('.merchant-page'), sheet = mp && mp.querySelector('#merchant-header-v3 > .tw-px-3');
    var cats = 0; try { cats = (store().state.Merchant.categoryProducts || []).length; } catch (e) {}
    var f = document.getElementById('mh-ss-field');
    if (!sheet || !want || cats < MIN_CATS) { if (f) { f.parentNode.removeChild(f); } return; }
    if (!f) {
      f = el('button', { type: 'button', id: 'mh-ss-field' }); f.appendChild(el('span'));
      f.addEventListener('click', function () { stats.fieldTaps++; var b = document.querySelector(MAG); if (b) { b.click(); } else { openSearch(); } });
    }
    if (f !== sheet.lastElementChild) { sheet.appendChild(f); }
    if (f.firstChild.textContent !== want) { f.firstChild.textContent = want; f.setAttribute('aria-label', want); }
  }

  var pend = false;
  function sync() {
    pend = false;
    try { flush(); syncStore(); } catch (e) { stats.errors++; }
    try {
      var page = document.getElementById('MerchantSearchPage'); if (!page) { return; }
      var inp = page.querySelector(INP), bar = page.querySelector('.scheme-merchant-search-control-bar');
      var head = page.querySelector('.scheme-merchant-search-header');
      if (!inp || !bar || !head) { return; }
      stats.syncs++;
      var m = merchant(), name = m ? clean(m.name) : '', q = clean(inp.value);
      /* × בשורת החיפוש */
      var x = bar.querySelector('#mh-ss-clear');
      if (!x) {
        x = el('button', { type: 'button', id: 'mh-ss-clear', 'aria-label': 'ניקוי החיפוש' });
        x.addEventListener('click', function () { var i = page.querySelector(INP); if (!i) { return; } stats.cleared++; setQuery(i, ''); i.focus(); sync(); });
        bar.appendChild(x);
      }
      if (!!q !== x.hasAttribute('data-on')) { if (q) { x.setAttribute('data-on', ''); } else { x.removeAttribute('data-on'); } }
      /* מצב ריק */
      var box = page.querySelector('#mh-ss-empty');
      if (!box) {
        box = el('div', { id: 'mh-ss-empty' });
        box.appendChild(el('div', { 'class': 'mh-ss-ico', 'aria-hidden': 'true' }));
        box.appendChild(el('p', { 'class': 'mh-ss-title' }));
        box.appendChild(el('p', { 'class': 'mh-ss-sub' }, 'מוצר, מותג או סוג — התוצאות מופיעות תוך כדי הקלדה'));
        box.appendChild(el('div', { 'class': 'mh-ss-recent', hidden: '' }));
        head.parentNode.insertBefore(box, head.nextSibling);
      }
      var title = name ? 'מה מחפשים ' + inStore(name) + '?' : 'מה מחפשים?';
      var t = box.querySelector('.mh-ss-title'); if (t.textContent !== title) { t.textContent = title; }
      var ph = name ? 'חיפוש ' + inStore(name) : '';   /* Hyperzod: "חיפוש ב Milk", "חיפוש ב מפגש השייח - 07" */
      if (ph && inp.getAttribute('placeholder') !== ph) { inp.setAttribute('placeholder', ph); }
      /* "אין תוצאות" — הסימון יורד כשהטקסט מתחלף (Vue יכול למחזר את האלמנט) */
      var none = null, kids = page.children;
      for (var i = 0; i < kids.length; i++) {
        var k = kids[i], is = k.id !== 'mh-ss-empty' && clean(k.textContent) === 'No results found.';
        if (is !== k.hasAttribute('data-mh-ss-none')) { if (is) { k.setAttribute('data-mh-ss-none', ''); } else { k.removeAttribute('data-mh-ss-none'); } }
        if (is) { none = k; }
      }
      if (none) {
        var nt = q ? 'לא מצאנו את "' + (q.length > 28 ? q.slice(0, 27) + '…' : q) + '"' + (name ? ' ' + inStore(name) : '') : 'לא מצאנו מוצרים כאלה';
        if (none.getAttribute('data-mh-ss-title') !== nt) { none.setAttribute('data-mh-ss-title', nt); }
      }
      /* מצב ריק: אין מילה, אין תוצאות (גם לא מסינון/קטגוריה בלי מילה) ואין "לא מצאנו" */
      var empty = !q && !none && !page.querySelector('.product-card-horizontal');
      if (empty !== box.hasAttribute('data-on')) { if (empty) { box.setAttribute('data-on', ''); } else { box.removeAttribute('data-on'); } }
      if (empty) { renderRecent(page); }
      maybeSave(page, inp);
    } catch (e) { stats.errors++; }
  }
  function schedule() { if (!pend) { pend = true; requestAnimationFrame(sync); } }
  try {
    new MutationObserver(function () { if (document.getElementById('MerchantSearchPage') || document.getElementById('merchant-header-v3') || document.getElementById('navSearchBar')) { schedule(); } })
      .observe(document.documentElement, { subtree: true, childList: true });
    document.addEventListener('input', function (e) { if (e.target && e.target.closest && e.target.closest('#MerchantSearchPage')) { schedule(); } }, true);
    /* v1.1.0 — השדות של המחשב: ה-keyup לא מגיע ל-getSearch / submitSearch של Hyperzod (אלה ששלחו לחיפוש הכללי) */
    document.addEventListener('focusin', function (e) { var t = e.target; if (t && FWD[t.id] && onStorePage()) { fwd = { el: t, opened: false }; } }, true);
    document.addEventListener('focusout', function (e) { if (fwd && e.target === fwd.el) { try { flush(); } catch (x) { stats.errors++; } fwd = null; } }, true);
    document.addEventListener('keyup', function (e) { if (fwd && e.target === fwd.el) { e.stopImmediatePropagation(); flushSoon(); } }, true);
    document.addEventListener('input', function (e) { if (fwd && e.target === fwd.el) { flushSoon(); } }, true);
  } catch (e) { stats.errors++; }
  window.MH_STORESEARCH = { version: VERSION, sync: sync, inStore: inStore, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-storesearch-v1 */
})();

/* ============================================================
   "תשאיר על יד הדלת" חסום בהזמנה עם מוצרי 18+ — MH AgeDoor  |  v1.0.0 | 2026-10-27
   הבעיה (דוד 27.10, הזמנה 2833 מגואה — סיגריות עם "תשאיר על יד הדלת"): השליח חייב לראות תעודה מזהה,
   אבל הכפתור של Hyperzod ב"הוראות לשליח" זמין בכל הזמנה. הרשימה כללית לכל האתר (getBootSettings.delivery_instructions),
   אין לה הגדרה לפי חנות, והבחירה נשמרת ב-localStorage (vuex → Cart.orderInstructions) גם להזמנה הבאה.
   מה הבלוק עושה — רק בצ'ק-אאוט (#checkout) ורק כשהעגלה שבתשלום היא 18+:
     - 18+ = עסק העגלה ברשימת החנויות של MH AgeGate (ageMerchants — גואה), או מוצר בעגלה ששם הקטגוריה שלו
       ברשימת הקטגוריות של MH AgeGate (restricted). אותה רשימה כמו שער ה-18+, נקראת מחדש בכל בדיקה.
     - "ליד הדלת" מזוהה מהנתונים (טקסט הפריסט בכל השפות: "תשאיר על יד הדלת" / "Leave at door" / contactless) — לא לפי מיקום.
     - הכפתור מקבל data-mh-agedoor (אפור, CSS חלק 8ד פריט 7) + aria-disabled; לחיצה עליו לא בוחרת; שורת הסבר מתחת לכפתורים.
     - כבר נבחר (נשמר מהזמנה קודמת) → לחיצה של הבלוק על הכפתור = הביטול של Hyperzod עצמה (מסך, מאגר ושמירה מסונכרנים).
       בלי כפתורים על המסך (סוג הזמנה שבו האזור מוסתר) → מסירים מהמאגר (בטוח כשהרכיב לא טעון).
     - שכבת ביטחון: POST /store/v1/order של עגלת 18+ שעדיין נושא "ליד הדלת" — מוסר רק הפריט הזה מ-delivery_instructions,
       וההזמנה ממשיכה (לא חוסמים: זו בדיוק הבקשה של לקוח שביטל את הבחירה, ואין מצב "תקוע" כשהאזור מוסתר).
       כל שאר הבקשות — עוברות כמו שהן, בלי לפתוח את הגוף מחדש.
   נכשל-פתוח: אין MH_AGEGATE / אין מאגר / שגיאה → לא נוגעים בכלום.
   בדיקה: window.MH_AGEDOOR.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_AGEDOOR__) { return; }
  window.__MH_AGEDOOR__ = true;

  var VERSION = '1.0.0';
  var ATTR = 'data-mh-agedoor';            /* על הכפתור החסום (לא class: Vue מחליף className כשהבחירה משתנה) */
  var HINT = 'data-mh-agedoor-hint';       /* על שורש האזור "הוראות לשליח" — הטקסט ב-CSS (::after) */
  var SEL = 'scheme-checkout-instruction--selected';
  var CHIPS = '#sl-inner-instruction-slider .scheme-checkout-instruction';
  var IS_ORDER = /\/store\/v1\/order(\?|$)/;
  /* "ליד הדלת" ושקולים — בכל שפה שיש לפריסט. לא "דפוק בדלת" (זה דווקא מסירה ביד). */
  var DOOR = /(תשאיר|השאר|להשאיר|השאירו|תניח|להניח|הניחו)[^]{0,20}דלת|leave[^]{0,20}door|contactless|no[\s-]?contact|ללא מגע|בלי מגע/i;
  var stats = { version: VERSION, scans: 0, on: false, reason: null, disabled: 0, deselected: 0, storeCleaned: 0, tapsBlocked: 0, stripped: 0, errors: 0 };

  function store() { try { return document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }

  function isDoor(x) {
    if (!x) { return false; }
    if (typeof x === 'string') { return DOOR.test(x); }
    var t = [x.instruction, x.name];
    (x.language_translation || []).forEach(function (l) { t.push(l && l.value); });
    return t.some(function (s) { return typeof s === 'string' && DOOR.test(s); });
  }

  /* העגלה 18+? — לפי MH AgeGate (נקרא כל פעם; אין → false = לא נוגעים) */
  function ageReason(cart) {
    var A = window.MH_AGEGATE;
    if (!A || !cart) { return null; }
    var items = cart.cart_items || [], why = [];
    var mid = cart.merchant_id || (items[0] && items[0].merchant_id);
    if ((A.ageMerchants || []).indexOf(mid) !== -1) { why.push('merchant'); }
    var R = A.restricted || [];
    var hit = items.some(function (it) {
      return (it && it.product_categories || []).some(function (c) {
        var n = [c && c.name];
        (c && c.language_translation || []).forEach(function (l) { if (l && l.key === 'name') { n.push(l.value); } });
        return n.some(function (s) { return typeof s === 'string' && R.indexOf(s.trim()) !== -1; });
      });
    });
    if (hit) { why.push('category'); }
    return why.length ? why.join('+') : null;
  }
  function checkoutCart() {
    if (!document.getElementById('checkout')) { return null; }
    var st = store();
    return st && st.getters.getCart;
  }

  function hintRoot() {
    var sec = document.getElementById('slinstruction-slider');
    var wrap = sec && sec.parentElement;              /* div.simple-slider */
    return wrap && wrap.parentElement;                 /* שורש הרכיב order-instruction (h2 + הסליידר) */
  }
  function setAttr(el, name, on) {
    if (!el || el.hasAttribute(name) === on) { return; }
    if (on) { el.setAttribute(name, ''); } else { el.removeAttribute(name); }
  }

  function sync() {
    stats.scans++;
    var reason = ageReason(checkoutCart());
    stats.on = !!reason; stats.reason = reason;
    var st = store();
    var boot = (st && st.getters.getBootSettings && st.getters.getBootSettings.delivery_instructions) || [];
    var chips = document.querySelectorAll(CHIPS), any = false;
    for (var i = 0; i < chips.length; i++) {
      var chip = chips[i], p = chip.querySelector('p'), txt = p ? p.textContent.trim() : '';
      /* הכפתורים מצוירים לפי סדר הרשימה; הנתונים (כל התרגומים) קובעים — ואם לא תואם, הטקסט שעל המסך */
      var door = !!reason && (boot[i] && boot[i].instruction === txt ? isDoor(boot[i]) : isDoor(txt));
      if (door && !chip.hasAttribute(ATTR)) { stats.disabled++; }
      setAttr(chip, ATTR, door);
      if (door) { chip.setAttribute('aria-disabled', 'true'); } else if (chip.getAttribute('aria-disabled') === 'true') { chip.removeAttribute('aria-disabled'); }
      if (door) { any = true; }
      if (door && chip.classList.contains(SEL)) {
        var now = Date.now();
        if (!chip.__mhAgeDoorT || now - chip.__mhAgeDoorT > 1500) { chip.__mhAgeDoorT = now; stats.deselected++; chip.click(); }   /* הביטול של Hyperzod */
      }
    }
    setAttr(hintRoot(), HINT, any);
    /* אין כפתורים על המסך (האזור מוסתר בסוג ההזמנה הזה) אבל במאגר נשמר "ליד הדלת" → מסירים מהמאגר */
    if (reason && !chips.length && st) {
      var cur = st.getters.getOrderInstructions;
      if (Array.isArray(cur) && cur.some(isDoor)) { stats.storeCleaned++; st.commit('setOrderInstructions', cur.filter(function (x) { return !isDoor(x); })); }
    }
  }

  /* לחיצה על הכפתור החסום: לא בוחרת. ביטול בחירה (כפתור שכבר נבחר) — תמיד עובר */
  document.addEventListener('click', function (e) {
    try {
      var t = e.target, chip = t && t.closest && t.closest(CHIPS);
      if (!chip || !chip.hasAttribute(ATTR) || chip.classList.contains(SEL)) { return; }
      if (!ageReason(checkoutCart())) { sync(); return; }          /* כבר לא 18+ → כרגיל */
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      stats.tapsBlocked++;
      var r = hintRoot();
      if (r) { r.removeAttribute('data-mh-agedoor-nudge'); void r.offsetWidth; r.setAttribute('data-mh-agedoor-nudge', ''); setTimeout(function () { r.removeAttribute('data-mh-agedoor-nudge'); }, 900); }
    } catch (er) { stats.errors++; }
  }, true);

  /* שכבת ביטחון: מחזיר גוף חדש בלי "ליד הדלת", או null = לשלוח כמו שהוא */
  function cleanBody(body) {
    if (typeof body !== 'string' || body.indexOf('delivery_instructions') === -1) { return null; }
    var o = JSON.parse(body), list = o && o.delivery_instructions;
    if (!Array.isArray(list) || !list.some(isDoor)) { return null; }
    var A = window.MH_AGEGATE, st = store(), cart = null;
    if (st) {
      var all = [st.getters.getCart, st.state.Cart && st.state.Cart.selectedCart].concat((st.state.Cart && st.state.Cart.cart) || []);
      for (var i = 0; i < all.length && !cart; i++) { if (all[i] && all[i].cart_id === o.cart_id) { cart = all[i]; } }
    }
    var age = !!(A && (A.ageMerchants || []).indexOf(o.merchant_id) !== -1) || !!ageReason(cart);
    if (!age) { return null; }
    o.delivery_instructions = list.filter(function (x) { return !isDoor(x); });
    stats.stripped++;
    console.warn('[MH AgeDoor] "ליד הדלת" הוסר מהזמנת 18+');
    setTimeout(function () { try { sync(); } catch (e) {} }, 0);
    return JSON.stringify(o);
  }
  try {
    var XP = XMLHttpRequest.prototype, _o = XP.open, _s = XP.send;
    XP.open = function (m, url) {
      try { this.__mhAgeDoorOrder = String(m).toUpperCase() === 'POST' && IS_ORDER.test(String(url || '')); } catch (e) {}
      return _o.apply(this, arguments);
    };
    XP.send = function (b) {
      if (this.__mhAgeDoorOrder) {
        var nb = null;
        try { nb = cleanBody(b); } catch (e) { stats.errors++; nb = null; }
        if (nb !== null) { return _s.call(this, nb); }
      }
      return _s.apply(this, arguments);
    };
  } catch (e) { stats.errors++; }
  try {
    var _f = window.fetch;
    if (typeof _f === 'function') {
      window.fetch = function (input, init) {
        try {
          var u = typeof input === 'string' ? input : ((input && input.url) || '');
          var M = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
          if (M === 'POST' && IS_ORDER.test(u) && init && typeof init.body === 'string') {
            var nb = cleanBody(init.body);
            if (nb !== null) { return _f.call(this, input, Object.assign({}, init, { body: nb })); }
          }
        } catch (e) { stats.errors++; }
        return _f.apply(this, arguments);
      };
    }
  } catch (e) { stats.errors++; }

  var pending = false;
  function schedule() { if (pending) { return; } pending = true; setTimeout(function () { pending = false; try { sync(); } catch (e) { stats.errors++; } }, 180); }
  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) { if (muts[i].addedNodes && muts[i].addedNodes.length) { schedule(); return; } }
    }).observe(document.documentElement, { subtree: true, childList: true });
    window.addEventListener('load', schedule); schedule();
  } catch (e) { console.warn('[MH AgeDoor] disabled:', e); }

  window.MH_AGEDOOR = { version: VERSION, sync: sync, isDoor: isDoor, ageReason: ageReason, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-agedoor-v1 */
})();

/* ============================================================
   מסך "ההזמנה שלי" + הכפתור "ההזמנה שלי" בדף הבית — MH OrderTrack  |  v1.7.0 | 2027-01-02 (v1.7.0: 2.1.2027 הודעה זמנית מהאדמין; v1.5.0: 22.12 רק השורות במסך החדש; v1.4.0: 5.12 משלוח של העסק; v1.3.0: 23.11 תעודת זהות; v1.2.0: 22.11 מזומן; v1.1.0: 29.10 שעון דלוק; v1.0.0: 28.10)
   v1.6.0 (22.12, דוד: "אני רוצה שיהיה שם גם את המפה וגם את השעון"): מהבילד kk7MM4jG הזמנה פעילה = מסך חדש של Hyperzod (ההדר קבוע, ילד
     ישיר של הכרטיס מחוץ ל-.v-card-text; נמסרה = עדיין המבנה הישן). אותו שעון, מפה, שלבים ושורות בשני המבנים. ראו head ב-renderScreen().
   העיצוב שאושר (דוד 28.10, "מאשר הכל"): capture/order-screen-27.10/design/r2/final (markup.html = ה-DOM המדויק
   שהבלוק כותב, DECISIONS §7/§11). ה-CSS: חלק 66 ב-global-cdn.css.
   מה הבלוק עושה (tick אחד כל 400ms, רק כשיש .scheme-order-details או #ongoingOrders בדף; אחרת אין טיימר):
     - מסך ההזמנה: section.mh-ot-hero (מפה + שעון עגול + שלבים + שליח/כתובת/עזרה) מיד אחרי קופסת המפה של Hyperzod,
       ובלי מפה — מיד אחרי ההדר. הנתונים: getViewOrder של ה-store (אותו אובייקט שהמסך של Hyperzod מצייר, כולל Echo).
       שורת השליח: שם פרטי, בלי טלפון; צ'אט עם השליח רק כש-Hyperzod מציעה אותו (הלחיצה = הכפתור שלה, QA r1).
       מסמן ב-data-mh-ot-hide את מה שמוחלף (כרטיס השליח עם הטלפון, ההיסטוריה עם השעות, "הושלם ב-", "בוטלה", שורת
       העסק המעורבת) — ה-CSS מסתיר רק כשהצומת שלנו נמצא באותו מופע. שגיאה בציור = הצמתים שלנו יוצאים, Hyperzod שלם.
     - מפת Google של Hyperzod (אותו מופע — הליכה על #app._vnode כמו MH MenuLoad): סגנון עמום, בלי מחוות ובלי כפתורים,
       הסיכות והקווים שלהם מוסתרים, שתי סיכות שלנו (OverlayView), fitBounds עטוף במופע בלבד = ה-hook לציור מחדש.
       אריחים לא נטענו 12 שנ' → data-mh-cover="tiles" (הקופסה מתקפלת). iframe של AutoZod (#orderTracking) — לא נוגעים
       בו; הודעות hyperzod_agent_tracking רק מ-https://www.autozod.app: שליח חי (120 שנ') → סמל השלב יורד מהטבעת;
       היו הודעות ונעצרו 120 שנ' בסטטוס 4 → data-mh-cover="az-stale". AutoZod שלא שולח בכלל — אף פעם לא מכסים.
     - הכפתור בדף הבית: .mh-ot-line בכל כרטיס של Swiper (getOnGoingOrders בלי 5/6, אותו סדר), אותו שלב ואותו מספר כמו המסך.
     - מזומן (v1.2.0, דוד 22.11: "שידע שזה הזמנה במזומן ושהוא צריך לשלם"): בשלבים 1–4, שורה .mh-ot-cash מתחת לשלבים —
       "לתשלום לשליח במזומן" + "סה״כ לתשלום" של Hyperzod מאותו מסך. ראו cashDue().
     - תעודת זהות (v1.3.0, דוד 23.11: "חובה להציג תעודת זהות לשליח, וללא תעודת זהות, השליח אינו יכול למסור את הפריטים"):
       בשלבים 1–4, בהזמנה עם מוצרי 18+ — שורה .mh-ot-id לפני שורת המזומן. 18+ = אותו כלל כמו MH AgeDoor בצ'ק-אאוט. ראו ageDue().
     - משלוח על ידי בית העסק (v1.4.0, דוד 5.12): בשלבים 1–4, עסק ברשימה של MH SelfDel — שורה .mh-ot-self אחרי המזומן, במקום
       שורת השליח. הנוסח מהאדמין (MH_SELFDEL.text); אין נוסח → אין שורה.
     - הודעה ללקוחות (v1.7.0, דוד 2.1.2027: "שנוסף זמנית עד שירגע המצב הביטחוני"): בשלבים 1–4, שורה .mh-ot-notice ראשונה מתחת
       לשלבים. הנוסח והכיבוי באדמין, לא בקוד: עמוד התוכן order-notice (maale-ops). אין עמוד / לא מפורסם → אין שורה. ראו askNotice().
   השעון: clockView() — מודל research2/eta-model.mjs + תיקוני הביקורת (28.10): חסד 2 דק' לאיחור Realtime, prev אחד לכל
     הזמנה (מסך+כפתור), תקרת טבעת 0.94 ו"ממש עוד רגע" ב-≤2 דק' בתוך המודל, היסט שעון שרת (HEAD, פעם אחת לטעינה, רק מעל 60 שנ'; עד התשובה — שלבים בלבד).
     ייצוב (QA r2): ההבטחה בדקות שלמות, זזה רק מעל 3′ ולכל היותר פעם ב-2′, תזוזה מאוחרת = "זמן הגעה מעודכן", הטבעת לא חוזרת אחורה.
     CLOCK_ON=false (דחיפה 1): מצב שלבים בלבד — סמל + חלק טבעת לפי שלב, בלי שום מספר/שעת הגעה/עיכוב, גם לא בכפתור וב-aria.
     נשאר: חלון משלוח מתוזמן שהלקוח בחר (עובדה, לא הערכה — QA r0). שעת המסירה — רק כשהשעון דלוק.
   חיבור לא חי (60 שנ' בלי Echo מחובר) → בלי מספר ובלי זמנים. נפתח מהתראה וההזמנה בלי ערוץ → watchOrders של Hyperzod פעם אחת.
     חזרה לדף / חיבור שחזר (QA 22.12) → שאלה אחת לשרת, refresh(): Pusher לא משדר שוב מה שהוחמץ. התשובה לא הגיעה → כמו חיבור לא חי.
     דף פתוח בלי חיבור חי (QA 23.12) → אותה שאלה שוב כל 45 שנ' בערך; תשובה טובה נחשבת חי, אז המספר לא נעלם.
   פרטיות: לא קוראים order_status_history[].user; ב-stats אין uuid, טלפון, מייל או כתובת.
   בדיקה: MH_ORDERTRACK.stats(). מתגים לבדיקות: window.__MH_OT_CLOCK__=true (שעון דלוק), window.__MH_NOW__=<ms>,
     window.__MH_OT_LIVE__=true|false. הבדיקה של המודל: capture/order-screen-27.10/cand8/clock-check.mjs
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_OT__) { return; }
  window.__MH_OT__ = true;

  var VERSION = '1.7.0';
  var CLOCK_ON = true;             /* דחיפה 2 (29.10, דוד: "להדליק עכשיו" אחרי הזמנה חיה באייפון): שעון דלוק. false = מצב שלבים בלבד */
  var TICK = 400, LIVE_GRACE = 60000, BEAT_FRESH = 120000, TILES_WAIT = 12000;
  var FAILS = 3;                   /* QA r4: כשלים רצופים של ציור המסך עד שמוציאים את הצמתים שלנו (~1.2 שנ'); כשל בודד משאיר את הציור האחרון */
  var NEVER_HIDE = 'iframe, canvas, .gm-style, .back-btn, h1';   /* QA r4: אח שמחזיק אחד מאלה לא מוסתר לעולם (מפה חיה, ההדר) */
  var AZ_ORIGIN = 'https://www.autozod.app', WA_NUMBER = '972555190064';   /* גיבוי בלבד; אותו מספר כמו NUMBER של MH WhatsApp — לשנות בשניהם */
  var MIN = 60000;
  /* המודל (calibration.md §4). grace = ביקורת 12; cap/soon = ביקורת 16 */
  var P = { courier: 10, wait: 5, tA: 7.5, tB: 1.4, maxKm: 8, preLo: 6, preHi: 12, postLo: 6, postHi: 8, adoptLater: 5, adoptEarlier: 3,
    L1: 5, L2: 15, L3: 30, maxPrep: 120, grace: 2, cap: 0.94, soon: 2 };
  var stats = { version: VERSION, clock: false, css: false, has: false, ticks: 0, renders: 0, discs: 0, stripRenders: 0, mode: null, stage: null, level: 0,
    mapMode: null, map: null, cover: null, seam: false, chat: false, cash: null, id18: null, notice: false, fits: 0, redraws: 0, beats: 0, live: null, offsetS: 0, watched: 0, announces: 0, errors: 0, lastError: null };

  function ext(a, b) { var o = {}, k; for (k in a) { o[k] = a[k]; } for (k in b) { o[k] = b[k]; } return o; }
  function err(e) { stats.errors++; stats.lastError = String((e && e.message) || e).slice(0, 140); }
  function clockOn() { return CLOCK_ON || window.__MH_OT_CLOCK__ === true; }

  /* ---------- זמן ---------- */
  var offset = 0, offAsk = 0, offDone = false;
  function tnow() { return typeof window.__MH_NOW__ === 'number' ? window.__MH_NOW__ : Date.now(); }
  function now() { return typeof window.__MH_NOW__ === 'number' ? window.__MH_NOW__ : Date.now() + offset; }
  /* ביקורת 15: מכשיר שהשעון שלו זז מקצר/מאריך את המספר. Date של HEAD לאותו מקור; תשובה מ-cache (Age) לא נחשבת (QA 22.12).
     פעם אחת לטעינת דף, מהמסך או מהכפתור — אותו היסט בשניהם (QA r0) */
  function askOffset() {
    if (offAsk) { return; }
    offAsk = Date.now();
    if (typeof fetch !== 'function') { offDone = true; return; }
    var t0 = Date.now();
    fetch(location.origin + '/', { method: 'HEAD', cache: 'no-store', credentials: 'same-origin' }).then(function (r) {
      var t1 = Date.now(), d = Date.parse(r.headers.get('date') || ''), age = Number(r.headers.get('age') || 0);
      if (!isFinite(d) || age > 0) { return; }
      var off = d + 500 - (t0 + t1) / 2;
      offset = Math.abs(off) > 60000 ? Math.round(off) : 0;
      stats.offsetS = Math.round(offset / 1000); if (offset) { PREV = {}; }
    }).catch(function () {}).then(function () { offDone = true; });
  }
  /* עד שההיסט ידוע (לכל היותר 2 שנ') — בלי מספרים, ובלי לזכור תצוגה שחושבה משעון המכשיר (המספר לא קופץ למעלה בפתיחה) */
  function offPending() { return offAsk > 0 && !offDone && Date.now() - offAsk < 2000 && typeof window.__MH_NOW__ !== 'number'; }
  var fmtHM = null, fmtD = null;
  function hm(t) {
    fmtHM = fmtHM || new Intl.DateTimeFormat('he-IL', { timeZone: 'Asia/Jerusalem', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    return fmtHM.format(t).replace(/[^\d:]/g, '');
  }
  function ilDay(t) {
    fmtD = fmtD || new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', year: 'numeric', month: 'numeric', day: 'numeric' });
    var y = 0, mo = 1, d = 1;
    fmtD.formatToParts(t).forEach(function (p) { if (p.type === 'year') { y = +p.value; } else if (p.type === 'month') { mo = +p.value; } else if (p.type === 'day') { d = +p.value; } });
    var u = Date.UTC(y, mo - 1, d);
    return { n: u / 864e5, wd: new Date(u).getUTCDay(), dm: d + '.' + mo };
  }
  var WD = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  function dayWord(t, nw) {   /* היום / מחר / מוצ״ש (שבת מ-17:00) / "יום שני 2.11" */
    var a = ilDay(t), diff = a.n - ilDay(nw).n;
    if (a.wd === 6 && diff >= 0 && diff <= 6 && +hm(t).slice(0, 2) >= 17) { return 'מוצ״ש'; }
    return diff === 0 ? 'היום' : diff === 1 ? 'מחר' : 'יום ' + WD[a.wd] + ' ' + a.dm;
  }

  /* "משלוח מתוזמן · מחר 12:00-12:30"; עם תאריך — פסיק, שהתאריך לא ייצמד לשעה ("יום שני 2.11, 12:00-12:30", QA r1).
     פסיק ולא "·": ב-320 השורה נשברת אחריו, ופסיק בסוף שורה נקרא טבעי */
  function schedLine(w, r) { return 'משלוח מתוזמן · ' + w + (/\d/.test(w) ? ', ' : ' ') + r; }

  /* ---------- המודל (פורט של research2/eta-model.mjs + תיקוני הביקורת) ---------- */
  function parseUTC(ts) {   /* "YYYY-MM-DD HH:MM:SS" ב-UTC בלי Z — אף פעם לא new Date(naive) */
    var t = String(ts == null ? '' : ts).trim();
    var m = /^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)(?::(\d\d))?$/.exec(t);
    if (m) { return Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0)); }
    var d = Date.parse(t);
    return isFinite(d) ? d : null;
  }
  function prepEntered(o) {
    var x = o && o.preparation_time;
    if (!x || x.enabled === false || x.value == null || x.value === '') { return null; }
    var v = Number(x.value);
    if (!isFinite(v) || v < 0) { return null; }
    var u = String(x.unit || 'minutes').toLowerCase(), m = u.indexOf('hour') === 0 ? v * 60 : u.indexOf('sec') === 0 ? v / 60 : v;
    return m > P.maxPrep ? null : m;
  }
  function km(a, b) {
    if (!a || !b) { return null; }
    var la1 = Number(a[0]), lo1 = Number(a[1]), la2 = Number(b[0]), lo2 = Number(b[1]);
    if (!(isFinite(la1) && isFinite(lo1) && isFinite(la2) && isFinite(lo2))) { return null; }
    var r = Math.PI / 180, x = Math.pow(Math.sin((la2 - la1) * r / 2), 2) + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.pow(Math.sin((lo2 - lo1) * r / 2), 2);
    return 12742 * Math.asin(Math.sqrt(x));
  }
  function slotOf(o) {   /* רק מתוזמנת. בהזמנה מיידית delivery_timestamp_human הוא חלון של שעה מזמן ההזמנה — לא ETA */
    if (!o || !o.is_scheduled || !Number(o.delivery_timestamp_unix)) { return null; }
    var start = Number(o.delivery_timestamp_unix) * 1000, h = o.delivery_timestamp_human && o.delivery_timestamp_human.local_time;
    var m = /(\d\d?):(\d\d)\s*-\s*(\d\d?):(\d\d)/.exec(String(h || ''));
    var len = m ? (((+m[3] * 60 + +m[4]) - (+m[1] * 60 + +m[2])) % 1440 + 1440) % 1440 : 0;
    return { start: start, end: start + (len || 30) * MIN };
  }
  var STAGE = ['payment', 'received', 'preparing', 'ready', 'on_the_way', 'delivered', 'cancelled'];
  /* עוגנים: A = האישור הראשון אחרי הביטול האחרון, K = האיסוף הראשון אחריו. שלב = מקסימום אחרי האישור (סבב 0: 1,2,4,3 לא חוזר אחורה).
     קורא רק order_status ו-timestamp מההיסטוריה (לא user). prev = התצוגה הקודמת של אותה הזמנה (לייצוב, QA r2) */
  function up(t) { return t == null ? t : Math.ceil(t / MIN) * MIN; }   /* QA r2: דקה שלמה — "עד 20 דק׳" ו"עד 20:02" מסכימים גם כשבחותמות יש שניות */
  function promise(o, nw, prev) {
    var st = Number(o && o.order_status), src = (o && o.order_status_history) || [], h = [], i, e, s, t;
    for (i = 0; i < src.length; i++) {
      e = src[i]; s = Number(e && e.order_status); t = parseUTC(e && e.timestamp);
      if (t != null && s >= 0 && s <= 6) { h.push({ s: s, t: t }); }
    }
    h.sort(function (a, b) { return a.t - b.t; });
    var from = 0;
    for (i = 0; i < h.length; i++) { if (h[i].s === 6) { from = i + 1; } }
    var ep = h.slice(from), A = null, K = null, t5 = null, top = isFinite(st) ? st : 0, since = null;
    for (i = 0; i < ep.length; i++) { if (ep[i].s === 2) { A = ep[i].t; break; } }
    for (i = 0; i < ep.length; i++) { if (ep[i].s === 4 && (A == null || ep[i].t >= A)) { K = ep[i].t; break; } }
    for (i = 0; i < ep.length; i++) { if (ep[i].s === 5) { t5 = ep[i].t; } }
    if (st === 6) { top = 6; t5 = from ? h[from - 1].t : null; } else { for (i = 0; i < ep.length; i++) { if (ep[i].s <= (st < 5 ? 4 : 5) && ep[i].s > top) { top = ep[i].s; } } }
    for (i = ep.length - 1; i >= 0; i--) { if (ep[i].s === top) { since = ep[i].t; break; } }
    if (since == null && ep.length) { since = ep[0].t; }
    var slot = slotOf(o), base = { stage: STAGE[top] || 'payment', st: top, A: A, K: K, slot: slot, since: since, t5: t5 };
    if (top <= 1 || top >= 5) { return base; }
    var d = km(o.merchant && o.merchant.merchant_address_location, o.delivery_address && o.delivery_address.location_lat_lon);
    if (String(o.order_type) !== 'delivery' || d == null || d > P.maxKm) { return ext(base, slot && K == null && nw < slot.end ? { kind: 'slot', lo: slot.start, hi: slot.end, due: slot.end, level: 0 } : { kind: 'stage' }); }   /* קפית ("pickup"), custom_*, רחוק, בלי מיקום */
    var T = P.tA + P.tB * d, Tlo = Math.max(3, T - P.postLo), Pe = prepEntered(o), lo = null, hi = null;
    if (slot) { lo = slot.start; hi = slot.end; }
    else if (A != null && Pe != null) { var c = A + Math.round(Math.max(Pe, P.courier) + P.wait + T) * MIN; lo = c - P.preLo * MIN; hi = c + P.preHi * MIN; }
    /* QA r2 ייצוב (תוכנית §5.4): באותו שלב (לפני האיסוף / אחריו) ההבטחה שהוצגה נשארת אם השינוי עד 3′, ובכל מקרה לכל היותר
       שינוי אחד ב-2′ (זמן הכנה 35→37→35 או רעש לא מזיזים את השעה). בלי יו-יו: חזרה לכיוון ההפוך בתוך 5′ מהתזוזה הקודמת
       צריכה יותר מ-6′ (כל רוחב רעש של ±3′). באיסוף — כללי ה-adopt מול ההבטחה שהוצגה.
       ponytail: חדשות של עד 6′ בכיוון ההפוך בתוך 5′ מתזוזה מחכות לסוף ה-5′ (בינתיים סולם העיכוב מול מה שהוצג) */
    var q = prev && prev.ph != null ? prev : null;
    function hold(h, l, same) {
      h = up(h); l = up(l);
      if (!q || !same || h == null) { return [h, l]; }
      var d = h - q.ph, rev = q.md && d * q.md < 0 && nw - q.chAt < 5 * MIN;
      return Math.abs(d) <= (rev ? 6 : 3) * MIN || (q.chAt != null && nw - q.chAt < 2 * MIN) ? [q.ph, q.pl] : [h, l];
    }
    var hl = hold(hi, lo, q && q.K == null); hi = hl[0]; lo = hl[1];
    var hi0 = hi, H = hi, adopted = 0, preLate = false;
    if (K != null) {
      var cK = K + Math.round(T) * MIN, loK = cK - P.postLo * MIN, hiK = cK + P.postHi * MIN;
      preLate = hi != null && K + (Tlo + (slot ? P.grace : 0)) * MIN > hi;   /* ביקורת 12: איסוף שמגיע באיחור Realtime לא מחזיר דקות אחרי טקסט עיכוב */
      if (!preLate) {
        /* QA r2: מי שעבר להבטחה של האיסוף נשאר איתה (בלי לקפוץ הלוך-חזור על הסף של adopt) */
        if (hi == null || (q && q.K != null && q.ad) || hiK > hi + P.adoptLater * MIN || hiK < hi - P.adoptEarlier * MIN) { adopted = hi == null ? 0 : hiK > hi ? 1 : -1; H = hiK; lo = loK; }
        else { lo = Math.max(lo, loK); }
        if (slot) { lo = Math.max(lo, slot.start); H = Math.max(H, lo + 4 * MIN); }
      }
      hl = hold(H, lo, q && q.K != null); H = hl[0]; lo = hl[1];
    }
    if (H == null) { return ext(base, { kind: 'stage', soon: true }); }   /* בלי זמן הכנה: הזמן מופיע באיסוף */
    var chAt = q && H === q.ph ? q.chAt : q ? nw : null, md = !q ? 0 : H === q.ph ? q.md : H > q.ph ? 1 : -1;   /* מתי ולאן ההבטחה המוצגת זזה בפעם האחרונה */
    var lam, level, due = H, open = false;
    if (K == null) { lam = (nw + Tlo * MIN - H) / MIN; level = lam <= P.grace ? (!slot && nw + T * MIN - H > P.grace * MIN ? 2 : 0) : lam <= P.L2 ? 2 : lam <= P.L3 ? 3 : 4; }
    /* לפני איסוף: "זמן הגעה מעודכן" כשנסיעה רגילה כבר לא מספיקה (now+T > hi+2′, דוד 23.12; קודם רק כשגם המהירה לא — Tlo, 6′ אחר כך), ההתנצלות כמו קודם. מתוזמנת: רק לפי המהירה */
    else {
      lam = (preLate ? Math.max(K + Tlo * MIN, nw) - H : nw - H) / MIN;
      level = lam < 0 ? 0 : (!preLate && lam <= P.L1) ? 1 : lam <= P.L2 ? 2 : lam <= P.L3 ? 3 : 4;
      if (slot && !preLate && level > 1 && slot.end > H) { due = slot.end; lam = (nw - due) / MIN; open = lam < 0; level = lam <= P.L2 ? 2 : lam <= P.L3 ? 3 : 4; }   /* QA 22.12: הלקוח בחר חלון — איחור נספר מסופו */
    }
    return ext(base, { kind: slot && K == null ? 'slot' : 'clock', lo: lo, hi: H, hi0: hi0, adopted: adopted, preLate: preLate, level: level, due: due, open: open, ring0: hi0 != null && !slot ? A : K, chAt: chAt, md: md });
  }
  var LABEL = { payment: 'מאשרים את התשלום', received: 'ההזמנה התקבלה', preparing: 'מכינים את ההזמנה', ready: 'ההזמנה מוכנה ויוצאת אליך בקרוב', on_the_way: 'ההזמנה בדרך אליך', delivered: 'ההזמנה נמסרה', cancelled: 'ההזמנה בוטלה' };
  var STEP = { preparing: 0.25, ready: 0.5, on_the_way: 0.75 };
  function clamp01(x) { return isFinite(x) ? Math.min(1, Math.max(0, x)) : 0; }
  /* mode: pending | scheduled | countdown | late | stage | stale | delivered | cancelled. opts: { live: false → stale, prev: התצוגה הקודמת של אותה הזמנה } */
  function clockView(o, nw, opts) {
    if (nw == null) { nw = now(); }
    opts = opts || {};
    var prev = opts.prev, pr = promise(o, nw, prev);
    var v = { mode: '', stage: pr.stage, st: pr.st, level: 0, label: LABEL[pr.stage], centerBig: null, centerSmall: null, centerText: null, ring: null, tone: 'neutral',
      line: null, help: false, slow: false, lo: null, hi: null, K: pr.K, slot: pr.slot, t5: pr.t5, today: false,
      ph: pr.hi, pl: pr.lo, chAt: pr.chAt, md: pr.md, ad: pr.adopted };   /* ההבטחה שהוצגה (לפני סולם העיכוב) — הזיכרון של הייצוב ב-promise() */
    if (pr.stage === 'cancelled') { return ext(v, { mode: 'cancelled', tone: 'muted' }); }
    if (pr.stage === 'delivered') {
      var t = pr.t5, today = t != null && ilDay(t).n === ilDay(nw).n;
      return ext(v, { mode: 'delivered', ring: 1, tone: 'done', today: today, centerBig: t != null ? hm(t) : null, centerSmall: t != null ? 'נמסרה' : null,
        line: t == null ? 'ההזמנה נמסרה' : today ? 'ההזמנה נמסרה ב-' + hm(t) : 'ההזמנה נמסרה ביום ' + WD[ilDay(t).wd] + ' ' + ilDay(t).dm + ' · ' + hm(t) });
    }
    /* חיבור לא חי: השלב נשאר, כל זמן מוסתר, הטבעת קפואה במקום האחרון. החלון המתוזמן עצמו (לפני איסוף, בלי עיכוב) = עובדה, נשאר;
       מתוזמנת שכבר "איחרה" — כמו כל השאר (QA r2) */
    if (opts.live === false && pr.st >= 2 && !(pr.kind === 'slot' && !pr.level && !(prev && prev.level))) {
      return ext(v, { mode: 'stale', ring: prev && prev.ring != null ? prev.ring : (STEP[pr.stage] == null ? null : STEP[pr.stage]) });
    }
    var slotV = pr.slot && { mode: 'scheduled', label: 'ההזמנה מתוזמנת', ring: 0, centerBig: hm(pr.slot.start), centerSmall: dayWord(pr.slot.start, nw),
      line: schedLine(dayWord(pr.slot.start, nw), hm(pr.slot.start) + '-' + hm(pr.slot.end)), lo: pr.slot.start, hi: pr.slot.end };
    if (pr.st <= 1) {   /* ממתינה לתשלום / לאישור: בלי מספר; מתוזמנת — הספים מ-slot.start − 45′ (ביקורת 9) */
      var w = pr.since == null ? 0 : (nw - Math.max(pr.since, pr.slot && pr.st === 1 ? pr.slot.start - 45 * MIN : -Infinity)) / MIN, pay = pr.st === 0, on = opts.live !== false;
      /* מתוזמנת שהחלון שלה נגמר ועדיין לא אושרה — לא שעה שעברה: ההמתנה הרגילה (חנות/קבלה + "האישור לוקח…" + CTA), QA r2 */
      var slow = on && (pay ? w >= 15 : w >= 10), b0 = slotV && !pay && nw < pr.slot.end ? slotV : { mode: 'pending', tone: 'wait' };
      return ext(ext(v, b0), { slow: slow, line: slow ? (pay ? 'התשלום עוד לא אושר' : 'האישור לוקח קצת יותר מהרגיל — נעדכן כאן') : b0.line || null, help: on && (pay ? w >= 15 : w >= 20) });
    }
    if (pr.kind === 'stage') { return ext(v, { mode: 'stage', ring: STEP[pr.stage], line: pr.soon ? 'זמן ההגעה יופיע כאן בהמשך' : null }); }
    var level = Math.max(pr.level, (prev && prev.level) || 0), H = pr.hi;   /* רמה לא יורדת (prev אחד לכל הזמנה) */
    if (level === 0 && pr.kind === 'slot') { return ext(v, slotV); }
    if (level === 0) {
      var m = Math.ceil((H - nw) / MIN), s = pr.ring0;
      /* QA r2: תזוזה מאוחרת = תמיד "זמן הגעה מעודכן", ונשאר עד תזוזה מוקדמת. הטבעת לא חוזרת אחורה (DECISIONS §0) */
      var upd = prev && prev.hi != null ? H > prev.hi || (H === prev.hi && prev.tone === 'updated') : pr.adopted === 1;   /* מול מה שהוצג; פתיחה ראשונה — adopt */
      var rK = pr.K != null && s !== pr.K && pr.hi0 != null ? clamp01((pr.K - s) / (pr.hi0 - s)) : null;
      var ring = rK == null ? clamp01((nw - s) / (H - s)) : clamp01(rK + (1 - rK) * (nw - pr.K) / (H - pr.K));
      if (prev && prev.mode === 'countdown' && prev.ring > ring) { ring = prev.ring; }
      var soon = pr.K != null && m <= P.soon;   /* ביקורת 16: "ממש עוד רגע" רק בדרך, ≤2′ */
      return ext(v, { mode: 'countdown', ring: Math.min(P.cap, ring), tone: upd ? 'updated' : 'live', lo: pr.lo, hi: H, m: m,
        centerBig: soon ? null : m <= 60 ? String(m) : hm(H), centerSmall: soon ? null : m <= 60 ? 'דק׳' : 'עד', centerText: soon ? 'ממש עוד רגע' : null,
        line: upd ? 'זמן הגעה מעודכן · עד ' + hm(H) : nw < pr.lo ? 'הגעה משוערת ' + hm(pr.lo) + '-' + hm(H) : 'הגעה עד ' + hm(H) });
    }
    var late = ext(v, { mode: 'late', level: level, ring: P.cap });   /* הטבעת בתקרה עד המסירה */
    if (level === 1) { return ext(late, { tone: 'soft', centerText: 'מגיעה בדקות הקרובות', line: 'מגיעה בדקות הקרובות', hi: H }); }
    if (level === 4) { return ext(late, { label: 'אנחנו בודקים מה קורה עם ההזמנה', tone: 'check', help: true }); }
    var calm = pr.open || !pr.level, R = Math.max(prev && (calm || pr.hi >= prev.ph) && prev.hi || 0, pr.due + (calm ? 0 : pr.level > 2 ? P.L3 : P.L2) * MIN);   /* השעה לא חוזרת אחורה, אלא אם ההבטחה עצמה התקרבה */   /* כל הבטחה חדשה = הרגע שבו הרמה הבאה מתחילה */
    if (level === 2) { return ext(late, { tone: 'updated', centerBig: hm(R), centerSmall: 'עד', line: 'זמן הגעה מעודכן · עד ' + hm(R), hi: R }); }
    return ext(late, { label: 'סליחה על העיכוב', tone: 'sorry', centerBig: hm(R), centerSmall: 'עד', line: pr.stage === 'on_the_way' ? 'ההזמנה בדרך אליך' : 'אנחנו על זה ומעדכנים כאן', help: true, hi: R });
  }
  /* תצוגה אחת לכל הזמנה בכל tick — המסך והכפתור קוראים ממנה (prev משותף, ביקורת 12) */
  var PREV = {};
  function viewFor(o, nw, isLive) {
    var id = String(o.order_id), on = clockOn(), ok = !on || !offPending(), p = PREV[id], h = o.order_status_history || [];
    /* QA 23.12: הגיע אירוע חדש, והאיחור נקבע רק אחרי השעה שלו = הדף פשוט לא ידע (טלפון נעול) → מתחילים כמו דף חדש, בלי התנצלות שנשארת */
    if (p && p.n !== h.length && p.at > 30000 + Math.max.apply(null, h.map(function (e) { return parseUTC(e && e.timestamp) || 0; }).concat(0))) { p = null; }
    var v = clockView(o, nw, { prev: p, live: isLive });
    if (v.mode === 'stale' && p && (p.mode === 'countdown' || p.level === 2)) { v.hold = true; }   /* QA 23.12 D3-1: מחכים לתשובה — שורת הזמן ריקה אבל במקומה, בלי קפיצה */
    if (v.mode !== 'stale' && ok) { v.n = h.length; v.at = p && p.level === v.level && p.ph === v.ph ? p.at : nw; PREV[id] = v; }   /* QA r0: תצוגה "לא חי" (רמה 0) לא מוחקת את הרמה/השעה שהוחזקו */
    if ((!on || !ok) && (v.mode === 'countdown' || v.mode === 'late' || v.mode === 'stale' || v.mode === 'stage')) {
      /* שעון כבוי (דחיפה 1) / ההיסט עוד לא ידוע: מצב שלבים בלבד */
      v = ext(v, { mode: 'stage', level: 0, label: LABEL[v.stage], ring: STEP[v.stage] || 0, centerBig: null, centerSmall: null, centerText: null, line: null, help: false, tone: 'neutral', hold: !ok && (v.mode === 'countdown' || v.level === 2) });
    } else if (!on && v.mode === 'delivered') {
      v = ext(v, { noTime: true });   /* דחיפה 1: בלי שעת מסירה (פענוח שעות ההיסטוריה נבדק בהזמנת הבדיקה). החלון המתוזמן נשאר — הלקוח בחר אותו (QA r0) */
    }
    return v;
  }

  /* ---------- חיבור (Echo) ---------- */
  var lastLive = 0, openedAt = 0, askNo = 0, seenVo = null;
  function echoUp() { try { return window.Echo.connector.pusher.connection.state === 'connected'; } catch (e) { return false; } }
  function isLive() {
    if (window.__MH_OT_LIVE__ === true) { return true; }
    if (window.__MH_OT_LIVE__ === false || failed || wait) { return false; }
    var t = tnow();
    if (echoUp()) { lastLive = t; }
    return t - Math.max(lastLive, openedAt) < LIVE_GRACE;
  }
  /* QA 22.12: פער (הדף היה מוסתר, החיבור נפל) — Pusher לא משדר שוב את מה שהוחמץ, ו"מחובר" לבד לא אומר שההזמנה עדכנית. שואלים את
     השרת פעם אחת, בקריאות של Hyperzod עצמה (קריאה בלבד, בלי ה-loader שלה). לכל היותר פעם ב-10 שנ', אחרי כשל פעם ב-30 (ה-API מגביל קצב, 429) */
  var down = false, failed = false, wait = false, askedAt = 0, sock = null;
  function watchSocket() { try { var c = window.Echo.connector.pusher.connection; if (c !== sock) { sock = c; c.bind('connected', function () { if (lastLive) { down = true; if (failed) { askedAt = 0; } } }); } } catch (e) {} }   /* גם ניתוק קצר מ-tick */
  function refresh(st, back) {
    if (Date.now() - askedAt < (failed ? 30000 : 10000)) { down = true; return; }
    var was = failed, gap = wait || tnow() - Math.max(lastLive, back ? 0 : openedAt) > LIVE_GRACE, n = ++askNo;   /* עד שהתשובה מגיעה נשארים במצב הקודם — המספר לא מהבהב בכל ניסיון */
    askedAt = Date.now(); down = failed = wait = false;
    function done(good) { if (n === askNo) { wait = false; failed = !good; if (good) { lastLive = tnow(); } } }   /* רק השאלה האחרונה קובעת; תשובה טובה = חי */
    findComps('order-details').slice(0, 1).forEach(function (i) {
      var p = i.proxy, v = st.getters.getViewOrder;
      if ((back && p.handleVisibilityChange) || !v || String(v.order_id) !== String(p.orderId) || Number(v.order_status) >= 5) { return; }   /* באפליקציה Hyperzod שואלת בעצמה בחזרה */
      failed = was;
      p.apiRequest('Order', 'getOrder', { order_id: p.orderId }).then(function (r) {   /* לא נדחית אף פעם: כשל חוזר בלי data.success */
        var o = r && r.data && r.data.success && r.data.data;
        done(o);
        if (o && n === askNo && st.getters.getViewOrder === v) { st.commit('setViewOrder', o); }   /* הוחלפה בינתיים באירוע חי = חדשה מהתשובה שלנו */
      });
      wait = gap;   /* אחרי השליחה: קריאה שזרקה לא משאירה בלי מספר */
    });
    findComps('ongoing-orders').forEach(function (i) {
      var b = st.getters.getOnGoingOrders;
      if (!b || !b.length) { return; }   /* אין כפתור — אין מה לרענן */
      failed = was;
      i.proxy.getOngoingOrders().then(function () { done(st.getters.getOnGoingOrders !== b); });   /* Hyperzod מחליפה את הרשימה רק בהצלחה */
      wait = gap;
    });
  }
  /* ביקורת 17: נפתח מהתראה → ייתכן שאין ערוץ להזמנה. הפעולה של Hyperzod עצמה, פעם אחת להזמנה, רק כשהערוץ חסר */
  var watched = {};
  function ensureWatched(st, o) {
    try {
      var ch = window.Echo && window.Echo.connector && window.Echo.connector.channels;
      if (!ch || !o.order_uuid || watched[o.order_id] || Number(o.order_status) >= 5) { return; }
      if (ch['order-' + o.order_uuid] || !st._actions || !st._actions.watchOrders) { return; }
      watched[o.order_id] = true;
      var r = st.dispatch('watchOrders', [o]);
      if (r && typeof r.catch === 'function') { r.catch(function () {}); }
      stats.watched++;
    } catch (e) {}
  }

  /* ---------- AutoZod (רק קריאה; est_arrival_time לא נקרא ולא מוצג) ---------- */
  var beat = { win: null, last: 0 };   /* החלון ששלח (= ה-contentWindow של #orderTracking שעל המסך) — iframe אחר / ישן לא נחשב */
  window.addEventListener('message', function (e) {
    try {
      if (e.origin !== AZ_ORIGIN) { return; }
      var d = e.data;
      if (typeof d === 'string') { if (d.indexOf('hyperzod_agent_tracking') < 0) { return; } d = JSON.parse(d); }
      if (d && d.type === 'hyperzod_agent_tracking') { beat.win = e.source; beat.last = tnow(); stats.beats++; }
    } catch (err2) {}
  });
  /* חזרה לאפליקציה (QA r0): ברקע ה-tick וה-iframe מושהים — שני חלונות החסד מתחילים מחדש. אחרת המפה של AutoZod מתקפלת
     בכל חזרה ונפתחת בהודעה הבאה (שתי קפיצות), והשעון "לא חי" לרגע. "אף פעם לא שלח" נשאר בלי כיסוי (beat.win) */
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { var t = tnow(); openedAt = t; if (beat.last) { beat.last = Math.max(beat.last, t); } var s = relevant() && store(); if (s) { try { refresh(s, true); } catch (e) { err(e); } } } });

  /* ---------- HTML (בדיוק markup.html) ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function one(a) { return '<bdi dir="ltr">' + a + '</bdi>'; }
  function range(a, b) { return '<bdi dir="ltr">' + a + '-' + b + '</bdi>'; }
  function plain(h) { return String(h).replace(/<[^>]+>/g, ''); }
  var G = {
    receipt: '<path d="M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    pot: '<path d="M4 11h16v5.5a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 16.5z"/><path d="M2.5 11H4M20 11h1.5"/><path d="M6.5 11a5.5 3.2 0 0 1 11 0"/><path d="M12 6.3v1.5"/>',
    bag: '<path d="M5 8.5h14l-1.2 11.5H6.2z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
    scooter: '<circle cx="5.5" cy="17.5" r="2.5"/><circle cx="18.5" cy="17.5" r="2.5"/><path d="M8 17.5h5.5a3 3 0 0 0 3-3V13h-5"/><path d="M5.5 17.5 7.6 9H5.5M7.6 9h2"/><rect x="14" y="5.5" width="7" height="5" rx="1"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.6-4.6"/>',
    check: '<path d="M5 12.5 9.5 17 19 7.5"/>',
    x: '<path d="M7 7l10 10M17 7 7 17"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
    store: '<path d="M4 9.5 5.5 4h13L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.5 12.5V20h13v-7.5"/><path d="M10 20v-4.5h4V20"/>',
    person: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6"/>',
    wa: '<path d="M20 12a8 8 0 0 1-11.7 7.1L4 20.2l1.1-4.1A8 8 0 1 1 20 12z"/><path d="M9.2 8.6c.3 2.9 2.5 5.4 5.9 6l1-1.3-1.8-1.1-1 .8a5 5 0 0 1-2.4-2.4l.8-1-1.1-1.8z"/>',
    chat: '<path d="M5 4.5h14a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-8.5L6 20.5V17H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z"/><path d="M7.5 9h9M7.5 12.5h6"/>',
    chev: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    cash: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11.2v5M12 7.7v.01"/>',
    idcard: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="2.2"/><path d="M5.3 15.8c.6-1.5 1.7-2.3 3.2-2.3s2.6.8 3.2 2.3M14.5 10h4M14.5 13.5h3"/>'
  };
  function ico(n, cls) { return '<svg class="' + (cls || 'mh-ot-g') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + G[n] + '</svg>'; }
  function r1(x) { return Math.round(x * 10) / 10; }
  function waHref(id) {   /* נוסח הבועה + מספר ההזמנה (דוד 28.10). ביקורת 18: תמיד קישור */
    var text = 'שלום, אשמח לעזרה עם הזמנה #' + id + ' במעלה המשלוחים';
    try { if (window.MH_WA && typeof window.MH_WA.href === 'function') { return window.MH_WA.href(text); } } catch (e) {}
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }
  function geo(desk, small) {
    if (desk) { return { disc: 184, ring: 168, sw: 12, badge: 30, desk: true, rf: 14 }; }
    if (small) { return { disc: 176, ring: 160, sw: 12, badge: 28, small: true, rf: 24 }; }
    return { disc: 200, ring: 184, sw: 13, badge: 32, rf: 24 };
  }
  function ringSVG(d, g) {
    var c = g.disc / 2, r = (g.ring - g.sw) / 2, k = d.ring.k, f = d.ring.f || 0;
    var circ = function (cls, extra, noPL) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + c + '" cy="' + c + '" r="' + r + '"' + (noPL ? '' : ' pathLength="100"') + ' stroke-width="' + g.sw + '"' + (extra || '') + '/>'; };
    var rot = ' transform="rotate(-90 ' + c + ' ' + c + ')"';
    var dash = function (len, off) { return ' stroke-dasharray="' + len + ' ' + r1(100 - len) + '" stroke-dashoffset="' + (off || 0) + '"'; };
    var lead = 0.6, len = k === 'done' ? 100 : r1(Math.max(0.5, f * 100 - lead)), da = k === 'done' ? '' : dash(len, -lead);
    var s = '<svg class="mh-ot-ring" viewBox="0 0 ' + g.disc + ' ' + g.disc + '" width="' + g.disc + '" height="' + g.disc + '" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="mhOtGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3b41"/><stop offset="1" stop-color="#c8151b"/></linearGradient>' +
      '<mask id="mhOtArc" maskUnits="userSpaceOnUse" x="0" y="0" width="' + g.disc + '" height="' + g.disc + '">' + circ('mh-ot-mask', da + rot + ' stroke="#fff" fill="none"') + '</mask></defs>' +
      circ('mh-ot-trk' + (k === 'grey' ? ' is-grey' : ''));
    if (k === 'fill' || k === 'soft' || k === 'done') {
      s += circ('mh-ot-fil' + (k === 'soft' ? ' is-soft' : ''), da + rot);
      if (k !== 'soft') { s += '<g mask="url(#mhOtArc)">' + circ('mh-ot-hatch', ' stroke-dasharray="1 2.6"' + rot, 1) + '</g>'; }
      if (k === 'fill' && !d.ring.still) { s += circ('mh-ot-shine', ' stroke-dasharray="7 200" stroke-dashoffset="7" style="--to:' + (-(len - 7 + lead)).toFixed(1) + '"' + rot); }
    } else if (k === 'pending' || k === 'softpending') {
      s += '<g class="mh-ot-spin">' + circ('mh-ot-fil' + (k === 'softpending' ? ' is-soft' : ''), dash(20, -4) + rot) + '</g>';
    }
    return s + '</svg>';
  }
  function shoulderSVG(g) {   /* כתף וולט — רק "על התפר" במחשב (data-seam) */
    var R = g.disc / 2, rf = g.rf, dd = Math.sqrt((R + rf) * (R + rf) - rf * rf), W = 2 * dd, k = R / (R + rf);
    var tlx = dd - dd * k, tly = R - rf * k, trx = dd + dd * k;
    return '<svg class="mh-ot-shoulder" viewBox="0 0 ' + W.toFixed(2) + ' ' + R + '" width="' + W.toFixed(2) + '" height="' + R + '" aria-hidden="true" focusable="false">' +
      '<path d="M0 ' + R + 'A' + rf + ' ' + rf + ' 0 0 0 ' + tlx.toFixed(2) + ' ' + tly.toFixed(2) + 'A' + R + ' ' + R + ' 0 0 1 ' + trx.toFixed(2) + ' ' + tly.toFixed(2) +
      'A' + rf + ' ' + rf + ' 0 0 0 ' + W.toFixed(2) + ' ' + R + 'Z"/></svg>';
  }
  function badgeHTML(d, g) {   /* סמל השלב על ראש המילוי — שלב, לעולם לא מיקום. כשבמרכז סמל — בלי תג */
    if (!d.badge || !(d.ring.k === 'fill' || d.ring.k === 'soft') || d.face.glyph) { return ''; }
    var c = g.disc / 2, r = (g.ring - g.sw) / 2, a = 2 * Math.PI * d.ring.f;
    return '<span class="mh-ot-badge" style="--bx:' + (c + r * Math.sin(a)).toFixed(1) + 'px;--by:' + (c - r * Math.cos(a)).toFixed(1) + 'px;--bs:' + g.badge + 'px">' + ico(d.badge) + '</span>';
  }
  function faceHTML(d) {
    var f = d.face, h = '<div class="mh-ot-face' + (f.small ? ' is-small' : '') + (f.sched ? ' is-sched' : '') + '">';
    if (f.num) { h += '<span class="mh-ot-pre">' + f.pre + '</span><b class="mh-ot-num">' + f.num + '</b><span class="mh-ot-unit">' + f.unit + '</span>'; }
    else if (f.time && !f.glyph) { h += '<span class="mh-ot-pre">' + f.pre + '</span><b class="mh-ot-num is-time">' + one(f.time) + '</b>'; }
    else if (f.text) { h += '<b class="mh-ot-ftext">' + f.text + '</b>'; }
    else if (f.glyph) { h += '<span class="mh-ot-fglyph' + (f.grey ? ' is-grey' : '') + '">' + ico(f.glyph) + '</span>' + (f.time ? '<b class="mh-ot-ftime">' + one(f.time) + '</b>' : ''); }
    return h + '</div>';
  }
  var STEPS5 = ['התקבלה', 'בהכנה', 'מוכנה', 'בדרך', 'נמסרה'];
  function stepsHTML(st) {
    return '<ol class="mh-ot-steps" aria-label="' + (st >= 5 ? 'כל השלבים הושלמו' : st === 0 ? 'ההזמנה עוד לא התקבלה' : 'שלב ' + st + ' מתוך 5: ' + STEPS5[st - 1]) + '">' + STEPS5.map(function (n, i) {
      var k = i + 1, c = (st >= 5 || k < st) ? 'is-done' : k === st ? 'is-now' : '';
      return '<li class="' + c + '"' + (c === 'is-now' ? ' aria-current="step"' : '') + '><i></i><span>' + n + '</span></li>';
    }).join('') + '</ol>';
  }
  /* הדיסק לבד: הטבעת/המספר משתנים כל ~24 שנ' — מחליפים רק אותו, לא את הכפתורים והשורות (פוקוס ונגיעה נשמרים, QA r0) */
  function discHTML(d, g) { return '<div class="mh-ot-disc" role="timer" aria-label="' + esc(plain(d.aria || d.status)) + '">' + ringSVG(d, g) + badgeHTML(d, g) + faceHTML(d) + '</div>'; }
  function heroInner(d, g, disc) {   /* התוכן של section.mh-ot-hero, בלי .mh-ot-sr (הוא נשאר במקומו כדי שההכרזה תעבוד) */
    var wa = esc(d.wa);
    var h = '<div class="mh-ot-sheet"><div class="mh-ot-clock" data-ring="' + d.ring.k + '"' + (d.ring.still ? ' data-still=""' : '') + '>' +
      (g.desk ? shoulderSVG(g) : '') + (disc == null ? discHTML(d, g) : disc) +
      '<a class="mh-ot-flank is-help" href="' + wa + '" target="_blank" rel="noopener" aria-label="צריכים עזרה? דברו איתנו בוואטסאפ">' + ico('wa') + '</a>' +
      '<a class="mh-ot-flank is-bill" href="#mh-ot-bill" aria-label="פרטי ההזמנה והחשבון">' + ico('receipt') + '</a></div>' +
      '<div class="mh-ot-under"><div class="mh-ot-merch"><bdi>' + esc(d.merchant) + '</bdi></div><h2 class="mh-ot-title">' + d.status + '</h2>' +
      (d.line ? '<p class="mh-ot-line">' + d.line + '</p>' : '') + (d.sub ? '<p class="mh-ot-sub">' + d.sub + '</p>' : '') + '</div>' +
      (d.cta ? '<a class="mh-ot-cta" href="' + wa + '" target="_blank" rel="noopener">' + ico('wa') + '<span>דברו איתנו בוואטסאפ</span></a>' : '') +
      (d.stage != null ? stepsHTML(d.stage) : '') + '</div>';
    h += notesHTML(d);
    if (d.courier) {
      /* צ'אט עם השליח (דוד 27.10: "צ'אט אם יש", QA r1): רק כש-Hyperzod מציירת את כפתור הצ'אט שלה; הלחיצה = הכפתור שלה (מאזין הלחיצה למטה) */
      var cn = d.chat && d.chat.n, chat = !d.chat ? '' : '<button type="button" class="mh-ot-chat" aria-label="צ׳אט עם השליח' + (!cn ? '' : cn === '1' ? ', הודעה חדשה אחת' : ', ' + esc(cn) + ' הודעות חדשות') + '">' +
        ico('chat') + (cn ? '<span class="mh-ot-unread" aria-hidden="true">' + esc(cn) + '</span>' : '') + '</button>';
      h += '<div class="mh-ot-row mh-ot-courier"><span class="mh-ot-ico" aria-hidden="true">' + ico('person') + '</span><span class="mh-ot-rt"><b>' + esc(d.courier) + '</b><span>' +
        (d.stage === 4 ? 'בדרך אליך עם ההזמנה' : 'השליח שלך') + '</span></span>' + chat + '</div>';
    }
    if (d.drop) {
      h += '<div class="mh-ot-row mh-ot-drop"><span class="mh-ot-ico" aria-hidden="true">' + ico('home') + '</span><span class="mh-ot-rt"><span class="mh-ot-cap">כתובת למשלוח</span><b>' + esc(d.drop.addr) + '</b>' +
        (d.drop.note ? '<span class="mh-ot-note">הוראות לשליח: ' + esc(d.drop.note) + '</span>' : '') + '</span></div>';
    }
    if (!d.cta) { h += helpHTML(d, wa); }
    return h;
  }
  /* הודעה זמנית (v1.7.0): פסקה ראשונה בעמוד = כותרת, השאר = טקסט; פסקה אחת = טקסט בלבד. נקרא רק כשמסך של הזמנה פעילה פתוח, ושוב כל 5 דק' —
     כך כיבוי באדמין מגיע גם למסך פתוח. 429 / רשת נפלה → הנוסח האחרון נשאר, ניסיון אחרי 30 שנ'.
     אין עמוד / לא מפורסם / ריק → אין שורה (כך מכבים, בלי קוד) */
  var notice = null, noticeAt = 0;
  function askNotice() {
    if (Date.now() < noticeAt) { return notice; }
    noticeAt = Date.now() + 30000;
    try {
      var x = new XMLHttpRequest();
      x.open('GET', 'https://api.hyperzod.app/store/v1/page?slug=order-notice&locale=he');
      x.setRequestHeader('X-Tenant', location.hostname);
      x.onload = function () {
        if (x.status !== 200) { return; }
        try {
          var j = JSON.parse(x.responseText), pg = j.success && j.data;
          var ps = !pg || pg.is_published === false ? [] : [].map.call(new DOMParser().parseFromString(pg.body || '', 'text/html').querySelectorAll('p'), function (p) { return p.textContent.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
          notice = !ps.length ? null : { b: ps.length > 1 ? ps.shift().slice(0, 60) : '', t: ps.join(' ').slice(0, 300) };
          noticeAt = Date.now() + 300000; stats.notice = !!notice;
        } catch (e) { err(e); }
      };
      x.send();
    } catch (e) { err(e); }
    return notice;
  }
  /* השורות שאין במסך של Hyperzod */
  function notesHTML(d) {
    var h = '';
    if (d.notice) {   /* ראשונה: מסבירה את השעון שמעליה */
      h += '<div class="mh-ot-row mh-ot-notice"><span class="mh-ot-ico" aria-hidden="true">' + ico('info') + '</span><span class="mh-ot-rt">' + (d.notice.b ? '<b>' + esc(d.notice.b) + '</b>' : '') +
        '<span>' + esc(d.notice.t) + '</span></span></div>';
    }
    if (d.id18) {   /* תעודת זהות (דוד 23.11) — מוצרי 18+; לפני המזומן: בלי תעודה אין מסירה בכלל. תג 18+ ניטרלי — האדום נשאר לשלב ולסכום */
      h += '<div class="mh-ot-row mh-ot-id"><span class="mh-ot-ico" aria-hidden="true">' + ico('idcard') + '</span><span class="mh-ot-rt"><b>חובה להציג תעודת זהות לשליח</b>' +
        '<span>ללא תעודת זהות, השליח אינו יכול למסור את הפריטים</span></span><b class="mh-ot-age">18+</b></div>';
    }
    if (d.cash) {   /* מזומן (דוד 22.11) — מתחת לשלבים, לפני השליח. תמיד "לשליח": אצלנו אין איסוף עצמי (pickup = "משלוח עד הבית מורחב" של קפית) */
      h += '<div class="mh-ot-row mh-ot-cash"><span class="mh-ot-ico" aria-hidden="true">' + ico('cash') + '</span><span class="mh-ot-rt"><b>לתשלום לשליח במזומן</b>' +
        '<span>זכרו להכין את הסכום לפני שהשליח מגיע</span></span>' + (d.cash.amt ? '<b class="mh-ot-amt"><bdi dir="ltr">' + esc(d.cash.amt) + '</bdi></b>' : '') + '</div>';
    }
    if (d.self) {   /* משלוח על ידי בית העסק (v1.4.0, דוד 5.12) — הנוסח מהאדמין דרך MH SelfDel; במקום שורת השליח, לעסקים האלה אין שליח שלנו */
      h += '<div class="mh-ot-row mh-ot-self"><span class="mh-ot-ico" aria-hidden="true">' + ico('scooter') + '</span><span class="mh-ot-rt"><b>' + esc(d.self) + '</b></span></div>';
    }
    return h;
  }
  function helpHTML(d, wa) {
    return '<a class="mh-ot-row mh-ot-help" href="' + wa + '" target="_blank" rel="noopener"><span class="mh-ot-ico" aria-hidden="true">' + ico('wa') + '</span><span class="mh-ot-rt"><b>' + (d.help || 'צריכים עזרה?') + ' <u>דברו איתנו</u></b></span>' + ico('chev', 'mh-ot-chev') + '</a>';
  }

  /* ---------- מה הלקוח רואה (DECISIONS §7) ---------- */
  var GLYPH = { payment: 'receipt', received: 'store', preparing: 'pot', ready: 'bag', on_the_way: 'scooter' };
  var STAGE_NO = { payment: 0, received: 1, preparing: 2, ready: 3, on_the_way: 4, delivered: 5 };
  var WORD = { payment: 'מאשרים תשלום', received: 'התקבלה', preparing: 'בהכנה', ready: 'יוצאת בקרוב', on_the_way: 'בדרך' };
  /* מזומן (דוד 22.11) — אותו כלל כמו המלשין (lib/order-alerts.js, finance.js isWalletOnly), שעובד על הזמנות אמיתיות:
     לא-מקוון (payment_mode.payment_mode.is_offline_mode) ולא "ארנק בלבד" (אמצעי 38 / not_required — גם הוא is_offline_mode).
     ובנוסף סימן של מזומן (אמצעי 3 / cod / Cash / "מזומן") — אמצעי לא-מקוון אחר (אשראי במסירה, אם יתווסף) לא נקרא "מזומן".
     הסכום = "סה״כ לתשלום" של Hyperzod באותו מסך (cart.total_amount_formatted — אחרי מטבעות הארנק). 0 → אין מה לשלם, אין שורה.
     order_amount (מה שהמלשין שולח לשליח) שלא מסכים איתו → השורה בלי סכום: לעולם לא מספר שסותר את החשבון או את השליח */
  function cashDue(o) {
    var pm = o.payment_mode || {}, m = pm.payment_mode || {}, c = o.cart || {}, t = Number(c.total_amount), id = Number(o.payment_mode_id);
    if (m.is_offline_mode !== true || id === 38 || m.name === 'not_required' || !(t > 0)) { return null; }
    if (!(id === 3 || m.name === 'cod' || /^cash/i.test(pm.alias || '') || o.payment_mode_label === 'מזומן')) { return null; }
    var f = typeof c.total_amount_formatted === 'string' && /\d/.test(c.total_amount_formatted) ? c.total_amount_formatted.trim() : '';
    if (o.order_amount != null && o.order_amount !== '' && !(Math.abs(Number(o.order_amount) - t) < 0.01)) { f = ''; }
    return { amt: f };
  }
  /* 18+ (דוד 23.11) — אותו כלל כמו MH AgeDoor בצ'ק-אאוט (ageReason): עסק ברשימת החנויות של MH AgeGate (ageMerchants — גואה)
     או מוצר שקטגוריה שלו (name או התרגום) ברשימת הקטגוריות שלו (restricted). הרשימות נקראות מ-MH_AGEGATE בכל ציור — מקור אחד.
     בהזמנה (getViewOrder) לכל מוצר יש product_categories — נבדק 23.11 על הזמנה אמיתית. אין MH_AGEGATE → null (לא מציגים) */
  function ageDue(o) {   /* ponytail: עותק של ageReason — כל בלוק עומד לבד (נכשל-פתוח) */
    var A = window.MH_AGEGATE, items = (o.cart && o.cart.cart_items) || [], R = (A && A.restricted) || [];
    if (!A) { return null; }
    if ((A.ageMerchants || []).indexOf(o.merchant_id || (items[0] && items[0].merchant_id)) !== -1) { return 'merchant'; }
    return items.some(function (it) {
      return (it && it.product_categories || []).some(function (c) {
        var n = [c && c.name];
        (c && c.language_translation || []).forEach(function (l) { if (l && l.key === 'name') { n.push(l.value); } });
        return n.some(function (s) { return typeof s === 'string' && R.indexOf(s.trim()) !== -1; });
      });
    }) ? 'category' : null;
  }
  function model(o, v, nw, liveCourier, chat) {
    var st = v.stage, d = { stage: STAGE_NO[st] == null ? null : STAGE_NO[st], level: 0, status: v.label, line: null, sub: null, aria: null, badge: null,
      face: {}, ring: { k: 'fill', f: 0 }, cta: false, stuck: false, help: null, sched: false, courier: null, drop: null };
    var H = v.hi;
    if (v.mode === 'cancelled') { d.ring = { k: 'grey' }; d.face = { glyph: 'x', grey: 1 }; d.help = 'יש שאלה?'; if (v.t5 != null) { d.line = dayWord(v.t5, nw).replace(/^יום/, 'ביום') + ' · ' + one(hm(v.t5)); } }
    else if (v.mode === 'delivered') {
      d.ring = { k: 'done' }; d.face = { glyph: 'check' }; d.help = 'יש בעיה בהזמנה?';
      if (v.noTime) { d.aria = 'ההזמנה נמסרה'; }
      else if (v.t5 != null && v.today) { d.face.time = hm(v.t5); d.aria = 'נמסרה ב-' + hm(v.t5); }
      else if (v.t5 != null) { var dd = ilDay(v.t5), dw = 'ביום ' + WD[dd.wd] + ' ' + dd.dm; d.line = dw + ' · ' + one(hm(v.t5)); d.aria = 'ההזמנה נמסרה ' + dw + ' ב-' + hm(v.t5); }
    } else if (v.mode === 'pending') {
      var pay = v.st === 0;
      d.face = { glyph: pay ? 'receipt' : 'store' }; d.ring = { k: v.help ? 'softpending' : 'pending' }; d.cta = d.stuck = !!v.help;
      if (pay) { d.status = v.slow ? 'התשלום עוד לא אושר' : 'מאשרים את התשלום'; }
      else { d.sub = v.slow ? 'האישור לוקח קצת יותר מהרגיל — נעדכן כאן' : 'שלחנו אותה לעסק'; }
    } else if (v.mode === 'scheduled') {
      var past = ilDay(v.slot.start).n < ilDay(nw).n, w = dayWord(past ? v.slot.end : v.slot.start, nw), end = hm(v.slot.end);
      d.sched = true; d.stage = v.st <= 2 ? 1 : d.stage; d.ring = { k: 'track' }; d.status = 'ההזמנה מתוזמנת';
      d.face = { pre: w + ' עד', time: end, sched: 1 };
      d.line = past ? 'משלוח מתוזמן · ' + range(hm(v.slot.start), end) : schedLine(w, range(hm(v.slot.start), end));
      d.sub = v.slow ? 'האישור לוקח קצת יותר מהרגיל — נעדכן כאן' : 'נעדכן כאן כשההזמנה תצא לדרך';
      d.aria = 'משלוח מתוזמן ' + w + ', עד ' + end; d.cta = d.stuck = !!v.help;
    } else if (v.mode === 'countdown') {
      var lineH = v.tone === 'updated' ? 'זמן הגעה מעודכן · עד ' + one(hm(H)) : nw < v.lo ? 'הגעה משוערת ' + range(hm(v.lo), hm(H)) : 'הגעה עד ' + one(hm(H));
      d.ring = { k: 'fill', f: v.ring }; d.badge = GLYPH[st]; d.line = lineH;
      if (v.centerText) { d.face = { text: v.centerText }; d.line = 'הגעה עד ' + one(hm(H)); d.aria = v.centerText + '. הגעה עד ' + hm(H); }
      else if (v.centerSmall === 'דק׳') {
        d.face = { pre: 'עד', num: v.centerBig, unit: 'דק׳' };
        var mins = v.centerBig === '1' ? 'דקה אחת' : v.centerBig + ' דקות';
        d.aria = v.tone === 'updated' ? 'זמן הגעה מעודכן: עד ' + mins + ', עד ' + hm(H) : 'עד ' + mins + '. ' + plain(lineH).replace(/(\d\d:\d\d)-(\d\d:\d\d)/, '$1 עד $2');
      } else {
        d.face = { pre: 'עד', time: v.centerBig };
        d.aria = v.tone === 'updated' ? 'זמן הגעה מעודכן: עד ' + hm(H) : plain(lineH).replace(/(\d\d:\d\d)-(\d\d:\d\d)/, '$1 עד $2');
      }
    } else if (v.mode === 'late') {
      d.level = v.level;
      if (v.level === 1) { d.ring = { k: 'fill', f: P.cap, still: 1 }; d.badge = GLYPH[st]; d.face = { text: 'מגיעה בדקות הקרובות' }; d.aria = 'מגיעה בדקות הקרובות'; }
      else if (v.level === 2) { d.ring = { k: 'soft', f: P.cap }; d.badge = GLYPH[st]; d.face = { pre: 'עד', time: v.centerBig }; d.line = 'זמן הגעה מעודכן'; d.aria = 'זמן הגעה מעודכן: עד ' + v.centerBig; }
      else if (v.level === 3) { d.ring = { k: 'soft', f: P.cap }; d.badge = GLYPH[st]; d.face = { pre: 'עד', time: v.centerBig, small: 1 }; d.status = v.label; d.sub = v.line; d.cta = true; d.aria = 'עד ' + v.centerBig; }
      else { d.ring = { k: 'softpending' }; d.face = { glyph: 'search' }; d.status = v.label; d.cta = true; }
    } else {   /* stage / stale: סמל השלב במרכז, טבעת קפואה, בלי זמן */
      d.ring = { k: 'fill', f: v.ring == null ? (STEP[st] || 0) : v.ring, still: 1 }; d.face = { glyph: GLYPH[st] || 'pot' }; if (v.hold) { d.line = '&nbsp;'; }   /* QA 22.12 D3: המקום של שורת הזמן נשמר עד ששעון השרת ידוע */
    }
    if (d.ring.f != null) { d.ring.f = Math.round(d.ring.f * 100) / 100; }   /* ציור מחדש בערך פעם ב-24 שנ', לא בכל tick */
    if (liveCourier && st === 'on_the_way') { d.badge = null; }   /* מפת AutoZod מראה שליח אמיתי — שליח אחד במסך */
    var ag = o.delivery_provider && o.delivery_provider.agent;
    /* שם פרטי בלבד, בלי טלפון. בדרך — תמיד; לפני האיסוף — רק כשיש צ'אט עם השליח (Hyperzod מציעה אותו מרגע ששובץ, QA r1) */
    if (ag && ag.name && (st === 'on_the_way' || (chat && d.stage >= 1 && d.stage <= 3))) { d.courier = String(ag.name).trim().split(/\s+/)[0]; d.chat = chat || null; }
    var da = o.delivery_address;
    if (d.stage != null && d.stage < 5 && da && da.address) { d.drop = { addr: [da.address, da.building].map(function (x) { return String(x || '').trim(); }).filter(Boolean).join('\u00a0·\u00a0'), note: String(da.landmark || '').trim() }; }
    if (d.stage >= 1 && d.stage <= 4) { d.notice = askNotice(); d.cash = cashDue(o); d.id18 = ageDue(o); d.self = window.MH_SELFDEL ? window.MH_SELFDEL.text(o.merchant_id) : null; }   /* 0 = תשלום אונליין בהמתנה; נמסרה / בוטלה — כבר לא */
    d.merchant = (o.merchant && o.merchant.name) || '';
    d.wa = waHref(o.order_id);
    return d;
  }

  /* ---------- מפת Google של Hyperzod ---------- */
  var STYLES = [
    { elementType: 'geometry', stylers: [{ color: '#f2f2f0' }] },
    { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#8d8d8d' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#f7f7f5' }] },
    { featureType: 'poi', stylers: [{ visibility: 'off' }] },
    { featureType: 'transit', stylers: [{ visibility: 'off' }] },
    { featureType: 'administrative', elementType: 'geometry', stylers: [{ visibility: 'off' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
    { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#ececea' }] },
    { featureType: 'road.local', elementType: 'labels', stylers: [{ visibility: 'off' }] },
    { featureType: 'landscape.natural', elementType: 'geometry', stylers: [{ color: '#ecede7' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#dde6eb' }] }
  ];
  function raw(x) { return (x && x.__v_raw) || x; }
  /* כל הרכיבים בשם הזה — אותה הליכה כמו MH MenuLoad (ב-production אין __vueParentComponent). כולם, לא הראשון:
     הפאנל הצדדי של Hyperzod מעל מסך ההזמנה = שתי מפות (QA r1) */
  function findComps(name) {
    var el = document.getElementById('app'), found = [];
    if (!el || !el._vnode) { return found; }
    function walkInst(inst, d) { if (!inst || d > 80) { return; } if (inst.type && inst.type.name === name) { found.push(inst); return; } walkV(inst.subTree, d + 1); }
    function walkV(v, d) {
      if (!v || d > 400) { return; }
      if (v.component) { walkInst(v.component, d + 1); }
      if (v.suspense && v.suspense.activeBranch) { walkV(v.suspense.activeBranch, d + 1); }
      if (Array.isArray(v.children)) { for (var i = 0; i < v.children.length; i++) { walkV(v.children[i], d + 1); } }
    }
    walkV(el._vnode, 0);
    return found;
  }
  var PinC = null;
  function pinClass() {
    if (PinC) { return PinC; }
    var O = window.google.maps.OverlayView;
    function Pin(cls, glyph) {
      try { O.call(this); } catch (e) {}
      this.pos = null; this.div = document.createElement('div'); this.div.className = 'mh-ot-pin ' + cls; this.div.innerHTML = '<span>' + ico(glyph) + '</span>';
    }
    Pin.prototype = Object.create(O.prototype);
    Pin.prototype.constructor = Pin;
    Pin.prototype.onAdd = function () { var p = this.getPanes(); if (p && p.overlayLayer) { p.overlayLayer.appendChild(this.div); } };   /* שכבה לא לחיצה */
    Pin.prototype.draw = function () {
      var pr = this.getProjection && this.getProjection(); if (!pr || !this.pos) { return; }
      var x = pr.fromLatLngToDivPixel(this.pos); if (x) { this.div.style.left = r1(x.x) + 'px'; this.div.style.top = r1(x.y) + 'px'; }
    };
    Pin.prototype.onRemove = function () { if (this.div.parentNode) { this.div.parentNode.removeChild(this.div); } };
    PinC = Pin;
    return Pin;
  }
  function ll(a) { return a && isFinite(Number(a[0])) && isFinite(Number(a[1])) ? [Number(a[0]), Number(a[1])] : null; }
  /* המצב של כל מפה יושב על האלמנט שלה (#order-track-map): __mhOtS = המפה המחוברת, __mhOtOff = "לא שלנו" (נשאר),
     __mhOtWalk = ההליכה האחרונה על העץ, __mhOtSeen = מתי נראתה (אריחים). אלמנט שיצא מה-DOM לוקח את המצב איתו */
  function hideTheirs(S) {
    var p = S.c.proxy, a = raw(p.gPolylines) || [], k = raw(p.gMarkers) || [], i, x;
    for (i = 0; i < a.length; i++) { x = raw(a[i]); if (x && typeof x.setMap === 'function') { x.setMap(null); } }
    for (i = 0; i < k.length; i++) { x = raw(k[i]); if (x && typeof x.setVisible === 'function') { x.setVisible(false); } else if (x && typeof x.setMap === 'function') { x.setMap(null); } }
    if ((S.m.get('styles') || []).length !== STYLES.length) { S.m.setOptions({ styles: STYLES }); }
  }
  /* אזור הנקודות: top = ההדר (שמעל הקופסה) + 12 + 43, bottom = הקופסה − (ראש הדיסק − 12), צדדים 40 (DECISIONS §6/§11) */
  function pad(S) {
    var box = S.box, b = box.getBoundingClientRect(), card = box.closest('.scheme-order-details'), head = card && card.querySelector('.scheme-order-tracking-header');
    var sc = document.getElementById('order'), sy = (window.scrollY || 0) + ((sc && sc.scrollTop) || 0);
    var over = head && getComputedStyle(head).position === 'fixed' ? Math.max(0, head.getBoundingClientRect().bottom - (b.top + sy)) : 0;   /* ההדר הקבוע כולל את פס הסטטוס */
    var top = over + 55, bottom = 40, hero = box.nextElementSibling, disc = hero && hero.classList.contains('mh-ot-hero') && hero.querySelector('.mh-ot-disc');
    if (disc) { var dt = disc.getBoundingClientRect().top - b.top; if (dt < b.height) { bottom = Math.max(40, b.height - (dt - 12)); } }
    var room = b.height - top - bottom;
    if (room < 60) { var cut = (60 - room) / 2; top = Math.max(16, top - cut); bottom = Math.max(16, bottom - cut); }
    return { top: Math.round(top), bottom: Math.round(bottom), left: 40, right: 40 };
  }
  function attach(m, c, mapEl, box) {
    var gm = window.google.maps, S = m.__mhOtS;
    if (!S) {
      S = { m: m, c: c, el: mapEl, box: box, pins: null, posKey: '', padKey: '', refitAt: 0, bounds: null };
      /* QA r4: מה ש-Hyperzod קבעה (greedy, styles:[] …) — לניתוק */
      S.orig = { styles: m.get('styles') || null, disableDefaultUI: !!m.get('disableDefaultUI'), clickableIcons: m.get('clickableIcons') !== false, keyboardShortcuts: m.get('keyboardShortcuts') !== false, gestureHandling: m.get('gestureHandling') || 'auto' };
      m.setOptions({ styles: STYLES, disableDefaultUI: true, clickableIcons: false, keyboardShortcuts: false, gestureHandling: 'none' });
      var FIT = gm.Map.prototype.fitBounds;
      /* הציור של Hyperzod קורא ל-map.fitBounds(bounds) → עטיפה על המופע הזה בלבד (לא על ה-prototype) = "Hyperzod מציירת עכשיו".
         v1.6.0: מהבילד kk7MM4jG הסמנים והקווים שלה נוספים אחרי fitBounds, באותה ריצה → מסתירים כשהיא נגמרת, לפני הציור למסך */
      m.fitBounds = function (bb, p) {
        Promise.resolve().then(function () { try { if (m.__mhOtS === S) { hideTheirs(S); stats.redraws++; } } catch (e) {} });
        var pd = null; try { pd = pad(S); } catch (e) {}
        return FIT.call(this, bb, pd || p);
      };
      S.idle = gm.event.addListener(m, 'idle', function () { try { hideTheirs(S); } catch (e) {} });   /* רשת ביטחון אם בילד עתידי לא יסיים ב-fitBounds */
      /* ההמתנה השקופה (CSS B3) נגמרת כשהאריחים בצבעים שלנו בפנים — סוף mapTick; לכל היותר 2.5 שנ' */
      S.hold = Date.now() + 2500;
      S.tl = gm.event.addListenerOnce(m, 'tilesloaded', function () { S.loaded = true; tick(); });
      m.__mhOtS = S;
    }
    S.c = c; S.el = mapEl; S.box = box;
    hideTheirs(S);
    return S;
  }
  /* QA r4: ניתוק (removeOurs — בלי ה-hero שלנו המפה חוזרת להיות של Hyperzod): הסיכות שלנו יוצאות, הסמנים והקווים שלה חוזרים,
     האפשרויות שלה (צבעים, מחוות), ה-fitBounds של ה-prototype, בלי מאזין ה-idle. off = לא לחבר שוב בביקור הזה (כשל קבוע —
     בלי חיבור/ניתוק כל שנייה, שהיה מחזיר את המצלמה למסגור שלנו). המצלמה נשארת; הציור הבא של Hyperzod ממסגר בעצמו */
  function detach(el, off) {
    var S = el.__mhOtS, i, x;
    if (off) { el.__mhOtOff = true; }
    if (!S) { return; }
    delete el.__mhOtS; delete S.m.__mhOtS; delete S.m.fitBounds;
    try { S.idle.remove(); S.tl.remove(); } catch (e) {}
    try { if (S.pins) { S.pins[0].setMap(null); S.pins[1].setMap(null); } } catch (e) {}
    try { S.m.setOptions(S.orig); } catch (e) {}
    try {
      var p = S.c.proxy, a = raw(p.gPolylines) || [], k = raw(p.gMarkers) || [];
      for (i = 0; i < a.length; i++) { x = raw(a[i]); if (x && typeof x.setMap === 'function') { x.setMap(S.m); } }
      for (i = 0; i < k.length; i++) { x = raw(k[i]); if (x && typeof x.setVisible === 'function') { x.setVisible(true); } else if (x && typeof x.setMap === 'function') { x.setMap(S.m); } }
    } catch (e) {}
  }
  /* v1.6.0: Hyperzod מוסרת את המפה (mapInstance) רק ב-tilesloaded הראשון — אחרי שכל המפה הצבעונית ירדה (2.5–3.7 שנ', 22.12).
     אותה מפה נמצאת מיד כשנוצרה בהבטחה ש-Hyperzod עצמה מחכה לה (UnifiedMap → GMapMap.$mapPromise). בילד בלי זה — כמו קודם, mapInstance */
  function early(p) {
    var u = p.$refs && p.$refs.mapRef, g = u && u.$refs && u.$refs.gmapRef, q = g && g.$mapPromise;
    if (!q || typeof q.then !== 'function') { return null; }
    if (!q.__mhOt) { q.__mhOt = 1; q.then(function (m) { q.__mhOtM = raw(m); tick(); }, function () {}); }
    return q.__mhOtM || null;
  }
  function mapTick(box, mapEl, o) {   /* מחזיר 'on' | 'off' | 'nopts' (מחוברת, אין שתי נקודות) | null (עוד לא) */
    var S = mapEl.__mhOtS, gm = window.google && window.google.maps;
    if (S && !mapEl.contains(S.m.getDiv())) { detach(mapEl); S = null; }   /* Hyperzod החליפה מפה (כשל מפתח של Google → Mapbox) */
    if (!S) {
      /* ההליכה על העץ לא חינם: אחרי 5 השניות הראשונות — לכל היותר פעם בשנייה לכל מפה. "off" נשאר לאותה מפה */
      if (mapEl.__mhOtOff) { return 'off'; }
      if (Date.now() - (mapEl.__mhOtWalk || 0) < (mapEl.__mhOtSeen && Date.now() - mapEl.__mhOtSeen.t > 5000 ? 1000 : 0)) { return null; }
      mapEl.__mhOtWalk = Date.now();
      /* המופע שהמפה שלו בתוך האלמנט הזה (getDiv של Google / getContainer של Mapbox) */
      var cs = findComps('order-tracker-map'), c = null, m = null, i, x, dv;
      for (i = 0; i < cs.length && !m; i++) {
        x = cs[i].proxy && (raw(cs[i].proxy.mapInstance) || early(cs[i].proxy));
        dv = x && (typeof x.getDiv === 'function' ? x.getDiv() : typeof x.getContainer === 'function' ? x.getContainer() : null);
        if (dv && mapEl.contains(dv)) { c = cs[i]; m = x; }
      }
      if (!m) { return null; }
      var ok = gm && gm.OverlayView && gm.Map && m instanceof gm.Map && typeof m.getDiv === 'function' &&
        Array.isArray(raw(c.proxy.gPolylines)) && Array.isArray(raw(c.proxy.gMarkers)) && !m.get('mapId');
      if (!ok) { mapEl.__mhOtOff = true; return 'off'; }   /* Mapbox / בילד אחר — המפה שלהם נשארת כמו שהיא */
      S = mapEl.__mhOtS = attach(m, c, mapEl, box);
    }
    var a = ll((o.merchant && o.merchant.merchant_address_location) || (o.pickup_address && o.pickup_address.location_lat_lon)), b = ll(o.delivery_address && o.delivery_address.location_lat_lon);
    if (!a || !b) { return 'nopts'; }   /* בלי מיקום לעסק או לבית — מפה בלי נקודות לא אומרת כלום: מקפלים (QA r0, nocoords) */
    if (!S.pins) { var Pin = pinClass(); S.pins = [new Pin('is-shop', 'store'), new Pin('is-home', 'home')]; S.pins[0].setMap(S.m); S.pins[1].setMap(S.m); }
    var key = a.join(',') + '|' + b.join(',');
    if (key !== S.posKey) {
      S.posKey = key; S.padKey = '';
      S.pins[0].pos = new gm.LatLng(a[0], a[1]); S.pins[1].pos = new gm.LatLng(b[0], b[1]);
      S.pins[0].draw(); S.pins[1].draw();
      S.bounds = new gm.LatLngBounds(); S.bounds.extend(S.pins[0].pos); S.bounds.extend(S.pins[1].pos);
    }
    var pd = pad(S), pk = box.clientWidth + 'x' + box.clientHeight + ':' + pd.top + ',' + pd.bottom;
    /* הקופסה גדלה ב-CSS (350 → 537) וגוגל מגלה את זה באיחור — fit שני אחרי 800ms */
    if (pk !== S.padKey) { S.padKey = pk; S.refitAt = Date.now() + 800; S.m.fitBounds(S.bounds); stats.fits++; }
    else if (S.refitAt && Date.now() >= S.refitAt) { S.refitAt = 0; S.m.fitBounds(S.bounds); stats.fits++; }
    if (S.hold && Date.now() < S.hold && !(S.loaded && !S.refitAt)) { return null; }   /* פעם אחת לכל מפה; אחרי שנחשפה לא מוסתרת שוב */
    S.hold = 0;
    return 'on';
  }
  function tilesOk(mapEl) {
    var imgs = mapEl.getElementsByTagName('img'), i;
    for (i = 0; i < imgs.length; i++) { if (!/^data:/.test(imgs[i].src) && imgs[i].complete && imgs[i].naturalWidth > 0) { return true; } }
    return !!mapEl.querySelector('canvas.mapboxgl-canvas');
  }
  /* אריחים לא נטענו: 12 שנ' מאז ש-Google יצרה את המפה (.gm-style — טעינה קרה של ה-API לא נספרת) בלי אף אריח raster;
     בלי .gm-style בכלל — 12 שנ'. מפה וקטורית (WebGL, בלי <img>) — אף פעם לא */
  function tilesFailed(mapEl) {
    var t = Date.now(), f = mapEl.__mhOtSeen || (mapEl.__mhOtSeen = { t: t, g: 0 }), S = mapEl.__mhOtS, gap = t - (f.l || t);
    f.l = t; if (gap > 2000) { f.t += gap; if (f.g) { f.g += gap; } }   /* QA 23.12: זמן שהדף היה מוסתר לא נספר */
    if (tilesOk(mapEl)) { return false; }
    if (mapEl.querySelector('.gm-style')) {
      if (!f.g) { f.g = t; }
      try { if (S && String(S.m.getRenderingType()).toUpperCase() === 'VECTOR') { return false; } } catch (e) {}
      return t - f.g > TILES_WAIT;
    }
    return t - f.t > 12000;
  }
  /* "על התפר" (מחשב, כמו וולט) רק כשהכתף לא נוגעת בלוגו ובשורת הייחוס של Google: boxW/2 ± (d + 8), d = √((R+rf)² − rf²) */
  function seamOk(hero, box, g) {
    var b = box.getBoundingClientRect(), disc = hero.querySelector('.mh-ot-disc');
    if (!disc || !b.width) { return false; }
    var R = disc.offsetWidth / 2, dd = Math.sqrt((R + g.rf) * (R + g.rf) - g.rf * g.rf), mid = b.width / 2, attrL = Infinity, logoR = -Infinity, i, r;
    var cc = box.querySelectorAll('.gm-style-cc');
    for (i = 0; i < cc.length; i++) { r = cc[i].getBoundingClientRect(); if (r.width > 0 && r.height > 0) { attrL = Math.min(attrL, r.left - b.left); } }
    var logo = box.querySelector('a[href*="maps.google.com/maps"]');
    if (logo) { r = logo.getBoundingClientRect(); if (r.width > 0) { logoR = r.right - b.left; } }
    /* QA 22.12 D1: שורת הייחוס של Google נכנסת רק אחרי האריחים, והמדידה הראשונה אחריה שגויה ~0.4 שנ'. עד 1.5 שנ' אחרי שהמפה נחשפה
       מחליטים לפי הרוחב (נמדד: קופסה 774 לא עוברת, 858 עוברת) — אחרת השעון ירד 40px באמצע הצפייה */
    if (box.getAttribute('data-mh-map') !== 'on') { box.__mhSeamT = 0; return b.width >= 850; }
    if (!box.__mhSeamT) { box.__mhSeamT = Date.now(); }
    if (Date.now() - box.__mhSeamT < 1500) { return b.width >= 850; }
    return isFinite(attrL) && isFinite(logoR) && mid + dd + 8 <= attrL && mid - dd - 8 >= logoR;
  }

  /* ---------- המסך ---------- */
  function setAttr(el, k, v) { if (v == null || v === false) { if (el.hasAttribute(k)) { el.removeAttribute(k); } } else if (el.getAttribute(k) !== String(v)) { el.setAttribute(k, v); } }
  function mark(el, why) { if (el && el.getAttribute('data-mh-ot-hide') !== why) { el.setAttribute('data-mh-ot-hide', why); } }
  function removeOurs(scope, off) {
    /* QA r4: גם המפה, וגם התכונות של הקופסה (בלעדיהן אין "המתנה" שקופה של 6 שנ' ואין כיסוי על המפה של Hyperzod) */
    [].forEach.call(scope.querySelectorAll('#order-track-map'), function (el) { detach(el, off); });
    [].forEach.call(scope.querySelectorAll('[data-mh-mapbox]'), function (b) { ['data-mh-mapbox', 'data-mh-map', 'data-mh-late', 'data-mh-mapmode', 'data-mh-cover'].forEach(function (k) { b.removeAttribute(k); }); });
    [].forEach.call(scope.querySelectorAll('.mh-ot-hero, .mh-ot-mline, .mh-ot-h1'), function (e) { if (e.parentNode) { e.parentNode.removeChild(e); } });
    [].forEach.call(scope.querySelectorAll('[data-mh-ot-hide], [data-mh-ot-ext]'), function (e) { e.removeAttribute('data-mh-ot-hide'); e.removeAttribute('data-mh-ot-ext'); });
    var h1 = scope.querySelector('.scheme-order-tracking-header h1');
    if (h1 && h1.getAttribute('aria-hidden') === 'true') { h1.removeAttribute('aria-hidden'); }
  }
  /* כפתור הצ'אט של Hyperzod עם השליח (בכרטיס השליח שלה, שמוסתר): button.scheme-order-action שלא בכרטיס החשבון (שם — הצ'אט עם העסק).
     Hyperzod מציירת אותו רק כשהצ'אט פתוח לזוג לקוח-שליח (chat_urls + chat-visibility) */
  function agentName(o) { var a = o && o.delivery_provider && o.delivery_provider.agent; return a && a.name ? String(a.name).trim() : ''; }
  /* QA 23.12: כרטיס השליח = הכרטיס שהשם של השליח כתוב בו. כפתור אחר (בילד עתידי) נשאר גלוי, ולעולם לא נלחץ במקום הצ'אט */
  function courierRow(e, nm) { return nm.length > 1 ? e.textContent.indexOf(nm) >= 0 : !!nm && !!e.querySelector('button.scheme-order-action, a[href^="tel:"]'); }
  function courierChat(text, bill, nm) {
    return [].filter.call(text.querySelectorAll('button.scheme-order-action'), function (b) {
      if (bill.contains(b) || b.closest('.mh-ot-hero')) { return false; }
      while (b.parentElement !== text && !b.parentElement.contains(bill)) { b = b.parentElement; }
      return courierRow(b, nm);
    })[0] || null;
  }
  function screenCards() {   /* המופע הפנימי בלבד (ביקורת 11: שני מופעים זה בתוך זה) */
    return [].filter.call(document.querySelectorAll('.scheme-order-details:not(.scheme-order-details-loader)'), function (c) { return !c.querySelector('.scheme-order-details'); });
  }
  var annKey = {};
  function renderScreen(card, st) {
    var o = st.getters.getViewOrder, text = card.querySelector(':scope > .v-card-text');
    var table = text && text.querySelector('.c-table'), bill = table && table.closest('.tw-rounded-\\[14px\\], .tw-rounded-\\[16px\\]');
    /* v1.6.0: שני מבנים של Hyperzod — הזמנה פעילה (מ-kk7MM4jG): ההדר ילד ישיר של הכרטיס; נמסרה: ההדר בתוך .v-card-text */
    var head = text && card.querySelector(':scope > .scheme-order-tracking-header, :scope > .v-card-text .scheme-order-tracking-header');
    /* הכרטיס של Hyperzod חייב להראות את אותה הזמנה (#id בשורת העסק) — אחרת לא מציירים. וגם בלי ההדר (QA r4: בילד עם מחלקה בשם אחר
       — ההדר עם חץ החזרה הוסתר כ"לא מזוהה") */
    if (!o || o.order_status == null || !o.order_id || !bill || !head || !text.contains(bill) || !new RegExp('#\\s*' + o.order_id + '(?!\\d)').test(bill.textContent)) { removeOurs(card); return; }
    ensureWatched(st, o);
    var nw = now(), lv = isLive(), v = viewFor(o, nw, lv);
    var mapEl = text.querySelector('#order-track-map, #orderTracking'), box = v.mode !== 'cancelled' && v.mode !== 'delivered' && mapEl ? mapEl.parentElement : null;
    var mapMode = !box ? 'none' : mapEl.id === 'orderTracking' ? 'iframe' : 'google', cover = null, mapState = null, t = tnow();
    var azSeen = mapMode === 'iframe' && v.st === 4 && beat.win != null && beat.win === mapEl.contentWindow;
    var liveCourier = azSeen && t - beat.last < BEAT_FRESH;
    if (azSeen && t - beat.last >= BEAT_FRESH) { cover = 'az-stale'; }   /* רק אם היו הודעות ונעצרו */
    if (mapMode === 'google') {
      try { mapState = mapTick(box, mapEl, o); } catch (e) { err(e); mapState = 'off'; if (!mapEl.__mhOtS && (mapEl.__mhOtErr = (mapEl.__mhOtErr || 0) + 1) >= FAILS) { mapEl.__mhOtOff = true; } }
      if (mapState === 'nopts') { mapState = 'on'; cover = 'nopts'; }
      else if (tilesFailed(mapEl)) { cover = 'tiles'; }
    }
    var desk = !head.classList.contains('native-top-notch-padding');
    var agName = agentName(o), cb = courierChat(text, bill, agName), badge = cb && cb.querySelector(':scope > span'), chat = cb ? { n: badge ? badge.textContent.replace(/\s+/g, '') : '' } : null;
    if (card.__mhOtW !== window.innerWidth) { card.__mhOtW = window.innerWidth; card.__mhOtSmall = window.innerHeight < 700; }   /* QA 22.12: סרגל הדפדפן שמתקפל לא מחליף גודל באמצע */
    var g = geo(desk, !desk && card.__mhOtSmall), d = model(o, v, nw, liveCourier, chat);
    var hero = card.querySelector('.mh-ot-hero'), disc = discHTML(d, g), rest = heroInner(d, g, '\u0001'), fresh = !hero;
    if (!hero) {
      var tmp = document.createElement('div');
      tmp.innerHTML = '<section class="mh-ot-hero" data-mode="" data-stage="" data-level="" style="--bs:' + g.badge + 'px" aria-label="מצב ההזמנה"><div class="mh-ot-sr" role="status" aria-live="polite"></div></section>';
      hero = tmp.firstChild;
    }
    /* מקום: מיד אחרי קופסת המפה (אותו הורה); בלי מפה — מיד אחרי ההדר, ובמסך שההדר שלו מחוץ ל-.v-card-text — ראשון בתוכו */
    var after = box || (text.contains(head) ? head : null), spot = after ? after.nextElementSibling : text.firstElementChild;
    var ae = document.activeElement, foc = ae && hero.contains(ae) ? ae.className : null;
    if (spot !== hero) { (after ? after.parentNode : text).insertBefore(hero, after ? after.nextSibling : text.firstChild); }
    var bk = head.querySelector('.back-btn'); if (bk) { setAttr(bk, 'aria-label', 'חזרה'); }
    var layout = cover ? 'none' : mapMode;
    setAttr(hero, 'data-mode', layout); setAttr(hero, 'data-stage', d.stage == null ? 'x' : d.stage); setAttr(hero, 'data-level', d.level);
    setAttr(hero, 'data-stuck', d.stuck ? '' : null); setAttr(hero, 'data-sched', d.sched ? '' : null); setAttr(hero, 'data-small', g.small ? '' : null);
    if (hero.style.getPropertyValue('--bs') !== g.badge + 'px') { hero.style.setProperty('--bs', g.badge + 'px'); }
    var od = hero.__mhOt === rest ? hero.querySelector(':scope > .mh-ot-sheet > .mh-ot-clock > .mh-ot-disc') : null;
    if (hero.__mhOt !== rest || hero.__mhDisc !== disc) {
      var prevNum = hero.__mhNum, prevStage = hero.__mhStage;
      if (od) { od.insertAdjacentHTML('afterend', disc); od.parentNode.removeChild(od); stats.discs++; }   /* רק הדיסק */
      else {
        var sr = hero.querySelector(':scope > .mh-ot-sr');
        while (hero.firstChild && hero.firstChild !== sr) { hero.removeChild(hero.firstChild); }
        hero.insertAdjacentHTML('afterbegin', rest.replace('\u0001', function () { return disc; }));
      }
      hero.__mhOt = rest; hero.__mhDisc = disc; stats.renders++;
      var num = hero.querySelector('.mh-ot-num'), nowLi = hero.querySelector('.mh-ot-steps > li.is-now');
      var fc = hero.querySelector('.mh-ot-face'), f1 = fc && fc.firstElementChild, f2 = f1 && fc.lastElementChild;
      var fit = f1 ? g.disc * 0.79 / Math.hypot(Math.max.apply(null, [].map.call(fc.children, function (e) { return e.scrollWidth; })), f2.offsetTop + f2.offsetHeight - f1.offsetTop) : 1;   /* 0.79 = הקוטר הפנימי של הטבעת */
      if (fit < 1) { fc.style.setProperty('transform', 'scale(' + fit.toFixed(3) + ')', 'important'); }   /* QA 23.12: גופן מערכת מוגדל — מרכז השעון נשאר בתוך הטבעת */
      if (!fresh && num && prevNum != null && prevNum !== num.textContent) { num.classList.add('mh-ot-roll'); }      /* גלגול פעם בדקה */
      if (!fresh && nowLi && !d.sched && prevStage != null && prevStage !== d.stage) { nowLi.classList.add('mh-ot-pulse'); }   /* רק במעבר שלב */
      hero.__mhNum = num ? num.textContent : null; hero.__mhStage = d.stage;
    }
    if (foc && !hero.contains(document.activeElement)) { [].some.call(hero.querySelectorAll('a, button'), function (x) { if (x.className === foc) { x.focus({ preventScroll: true }); return true; } }); }
    /* קורא מסך: הכרזה אחת לכל שינוי שלב/משפט, לא כל דקה */
    var key = d.stage + '|' + plain(d.status), ok = String(o.order_id);
    if (annKey[ok] !== key) {
      var srEl = hero.querySelector(':scope > .mh-ot-sr');
      if (annKey[ok] != null && srEl) { srEl.textContent = plain(d.status); stats.announces++; }
      annKey[ok] = key;
    }
    /* קופסת המפה */
    if (box) {
      setAttr(box, 'data-mh-mapbox', '');
      setAttr(box, 'data-mh-mapmode', mapMode === 'iframe' ? 'iframe' : null);
      if (mapMode === 'google' && mapState && !box.hasAttribute('data-mh-map') && +getComputedStyle(mapEl).opacity) { setAttr(box, 'data-mh-late', ''); }   /* QA 23.12: כבר נראית — בלי כניסה שנייה */
      setAttr(box, 'data-mh-map', mapMode === 'google' ? mapState : null);
      setAttr(box, 'data-mh-cover', cover);
    }
    setAttr(hero, 'data-seam', g.desk && layout === 'google' && seamOk(hero, box, g) ? '' : null);
    /* מה מוחלף אצל Hyperzod (כמו המוק): מה שלפני כרטיס החשבון, חוץ מההדר ומהעוטף שמחזיק את המפה ואותנו — רק מה שזוהה בוודאות (QA r4).
       אח לא מזוהה (בילד חדש, עוגן בשם אחר) נשאר גלוי, ולעולם לא מה שמחזיק iframe / מפה מצוירת / ההדר עם חץ החזרה */
    var holds = function (e) { return e.matches(NEVER_HIDE) || !!e.querySelector(NEVER_HIDE); };
    var kind = function (e) {
      if (e.querySelector('#order-track-map, #orderTracking')) { return 'map'; }   /* רק בנמסרה / בוטלה — אחרת הקופסה מדולגת */
      if (holds(e)) { return null; }
      if (e.querySelector('.track-delivery')) { return 'history'; }
      if (e.querySelector('.pickup-icon')) { return 'pickup-time'; }
      var t = e.textContent.trim();
      /* כרטיס השליח: Hyperzod מציירת אותו רק כשיש agent.name (עם טלפון / צ'אט או בלי) */
      if (courierRow(e, agName)) { return 'courier'; }
      if (!t && !e.firstElementChild) { return 'empty'; }
      /* "הושלם ב- 35min" / "בוטלה": שורה קצרה עם העיגול של Hyperzod (viewBox 120), בלי כפתור או קישור, בשלב שלה */
      if ((d.stage === 5 || d.stage == null) && t.length <= 40 && e.querySelector('svg[viewBox="0 0 120 120"]') && !e.querySelector('button, a[href], input')) { return d.stage === 5 ? 'completed-in' : 'cancelled-card'; }
      return null;
    };
    for (var up = bill; up && up !== text; up = up.parentElement) {
      for (var sib = up.previousElementSibling; sib; sib = sib.previousElementSibling) {
        if (sib === head || sib === hero || sib.contains(hero) || sib.contains(head) || (box && sib.contains(box)) || sib.contains(bill)) { setAttr(sib, 'data-mh-ot-hide', null); setAttr(sib, 'data-mh-ot-ext', null); continue; }   /* QA r0: לעולם לא קופסת המפה או החשבון */
        var k = kind(sib);
        if (k) { mark(sib, k); continue; }
        if (sib.hasAttribute('data-mh-ot-hide')) { sib.removeAttribute('data-mh-ot-hide'); }   /* היה מזוהה ועכשיו לא — גלוי */
        /* "מעקב הזמנה" של Hyperzod (AutoZod בלי iframe) נשאר — הקישור היחיד לשליח — אבל כשורה שקטה, לא אדום מלא שני (QA r0) */
        setAttr(sib, 'data-mh-ot-ext', d.stage != null && d.stage < 5 && (sib.matches('.v-btn') || sib.querySelector('.v-btn')) ? '' : null);
      }
    }
    [].forEach.call(text.querySelectorAll('.track-delivery'), function (x) { var p = x.parentElement; if (!x.closest('[data-mh-ot-hide]') && !p.contains(bill) && !p.contains(hero) && !holds(p)) { mark(p, 'history'); } });
    setAttr(bill, 'data-mh-ot-bill', '');
    if (!bill.id) { bill.id = 'mh-ot-bill'; }
    var wrap = bill.closest('.tw-px-2'); if (wrap) { setAttr(wrap, 'data-mh-ot-wrap', ''); }
    for (var e2 = bill.parentElement; e2 && e2 !== text; e2 = e2.parentElement) { setAttr(e2, 'data-mh-ot-chain', ''); }
    var mline = [].filter.call(bill.querySelectorAll('.tw-text-gray-500'), function (x) { return /#\d+/.test(x.textContent) && !x.classList.contains('mh-ot-mline'); })[0];
    if (mline) {
      mark(mline, 'merchant-line');
      var type = mline.textContent.split('|').pop().trim();
      if (/[A-Za-z]/.test(type) || /#\d/.test(type)) { type = ''; }   /* עברית בלבד */
      var mh = '<span>הזמנה <bdi dir="ltr">#' + esc(o.order_id) + '</bdi></span>' + (type ? ' <span>' + esc(type) + '</span>' : '');
      var ours = mline.nextElementSibling;
      if (!ours || !ours.classList.contains('mh-ot-mline')) { ours = document.createElement('div'); ours.className = 'mh-ot-mline'; mline.parentNode.insertBefore(ours, mline.nextSibling); }
      if (ours.__mhOt !== mh) { ours.innerHTML = mh; ours.__mhOt = mh; }   /* המקור, לא innerHTML (" ו-nbsp מתסדרים אחרת) */
    }
    [].forEach.call(bill.querySelectorAll('a[href^="tel:"]'), function (a) { setAttr(a, 'aria-label', 'חיוג לעסק'); [].forEach.call(a.parentElement.children, function (c) { if (c.tagName.toLowerCase() === 'svg') { mark(c, 'nav-arrow'); } }); });
    [].forEach.call(bill.querySelectorAll('button.scheme-order-action'), function (b2) { setAttr(b2, 'aria-label', 'צ׳אט עם העסק'); });   /* היה "Open chat with merchant" */
    [].forEach.call(bill.querySelectorAll('img'), function (im) { setAttr(im, 'alt', ''); });   /* לוגו העסק ליד השם — קישוט; היה "Merchant Logo" (QA r1) */
    /* הדר קבוע (טלפון) → --mh-ot-top אחרי ההסתרה; ה-h1 בגודל 0 והכותרת ב-::before — השם הנגיש */
    if (head && getComputedStyle(head).position === 'fixed') {
      /* lead = ראש הכרטיס בדף לא גלול (באפליקציה #app-router-view מרופד בפס הסטטוס) — offsetTop לא תלוי בגלילה */
      var lead = 0, oe = card; while (oe) { lead += oe.offsetTop || 0; oe = oe.offsetParent; }
      var hh = Math.max(0, Math.round(head.getBoundingClientRect().bottom - lead)) + 'px'; lead = Math.round(lead) + 'px';
      if (card.style.getPropertyValue('--mh-ot-top') !== hh) { card.style.setProperty('--mh-ot-top', hh); }
      if (card.style.getPropertyValue('--mh-ot-lead') !== lead) { card.style.setProperty('--mh-ot-lead', lead); }
    }
    /* הכותרת הנגישה (QA r1): ה-h1 של Hyperzod ("Order #…" / שם העסק, בגודל 0 — רואים את ::before) יוצא מעץ הנגישות,
       ובמקומו כותרת שלנו מוסתרת חזותית מיד אחריו. div ולא h1 — כללי ה-h1 של ההדר (חלק 11, חלק 66) לא חלים עליה */
    var h1 = head && head.querySelector('h1');
    if (h1) {
      setAttr(h1, 'aria-hidden', 'true');
      var hd = head.querySelector('.mh-ot-h1');
      if (!hd) { hd = document.createElement('div'); hd.className = 'mh-ot-h1'; hd.setAttribute('role', 'heading'); hd.setAttribute('aria-level', '1'); hd.textContent = 'ההזמנה שלי'; }
      if (h1.nextElementSibling !== hd) { h1.parentNode.insertBefore(hd, h1.nextSibling); }
    }
    /* כותרת הלשונית (Hyperzod: "Order - #id", פעם אחת בכניסה; בפאנל צדדי היא לא נוגעת) — רק במסך עצמו, וכשהכתובת היא של ההזמנה
       הזו (/profile/order/<id>, /order/success/<id>). QA r5: באפליקציה הכרטיס היוצא נשאר באנימציה אחרי החזרה לרשימה — בלי
       בדיקת הכתובת דרסנו את "Orders - …" שלה */
    if (!card.closest('.v-navigation-drawer, .v-overlay') && new RegExp('/order/(?:success/)?' + o.order_id + '(?!\\d)').test(location.pathname) && document.title !== 'ההזמנה שלי') { document.title = 'ההזמנה שלי'; }
    stats.mode = v.mode; stats.stage = v.stage; stats.level = d.level; stats.mapMode = mapMode; stats.map = mapState; stats.cover = cover; stats.seam = hero.hasAttribute('data-seam'); stats.chat = !!d.chat; stats.live = lv; stats.cash = d.cash ? d.cash.amt || '?' : null; stats.id18 = d.id18 || null;
  }

  /* ---------- הכפתור בדף הבית ---------- */
  function stripModel(o, v, nw) {
    var st = v.stage, m = { word: WORD[st] || '', time: null, num: null, glyph: GLYPH[st] || 'pot', f: 0, soft: false, name: (o.merchant && o.merchant.name) || '' };
    if (v.mode === 'pending') { m.glyph = v.st === 0 ? 'receipt' : 'store'; if (v.st === 0 && v.slow) { m.word = 'התשלום עוד לא אושר'; } }
    else if (v.mode === 'scheduled') { m.word = 'מתוזמנת'; m.glyph = 'calendar'; m.time = dayWord(ilDay(v.slot.start).n < ilDay(nw).n ? v.slot.end : v.slot.start, nw) + ' עד ' + one(hm(v.slot.end)); }
    else if (v.mode === 'countdown') { m.f = v.ring; if (v.centerText) { m.time = v.centerText; } else { m.time = 'עד ' + one(hm(v.hi)); if (v.centerSmall === 'דק׳') { m.num = v.centerBig; } } }
    else if (v.mode === 'late') { m.f = P.cap; m.soft = v.level >= 2; if (v.level === 1) { m.time = 'מגיעה בדקות הקרובות'; } else if (v.level <= 3) { m.time = 'עד ' + one(v.centerBig); } }
    else { m.f = v.ring == null ? (STEP[st] || 0) : v.ring; }
    m.f = Math.round(m.f * 100) / 100;
    return m;
  }
  function stripLine(x) {
    var r = 14, C = 2 * Math.PI * r, len = C * x.f;
    var mini = '<span class="mh-ot-mini" aria-hidden="true"><svg viewBox="0 0 32 32" width="32" height="32"><circle cx="16" cy="16" r="' + r + '" class="t"/>' +
      (x.f ? '<circle cx="16" cy="16" r="' + r + '" class="f" stroke-dasharray="' + len.toFixed(2) + ' ' + C.toFixed(2) + '" transform="rotate(-90 16 16)"/>' : '') + '</svg>' +
      (x.num ? '<b>' + x.num + '</b>' : ico(x.glyph)) + '</span>';
    return '<div class="mh-ot-line" data-ring="' + (x.num ? 'num' : 'glyph') + '"' + (x.soft ? ' data-soft=""' : '') + '>' + mini + '<div class="mh-ot-lx">' +
      '<div class="mh-ot-l1"><span class="mh-ot-ls">' + x.word + '</span>' + (x.time ? '<span class="mh-ot-sep" aria-hidden="true">·</span><span class="mh-ot-lt">' + x.time + '</span>' : '') + '</div>' +
      '<div class="mh-ot-l2"><span class="mh-ot-lm"><bdi>' + esc(x.name) + '</bdi></span></div></div>' + ico('chev', 'mh-ot-chev') + '</div>';
  }
  function removeStrip() {
    [].forEach.call(document.querySelectorAll('#ongoingOrders .mh-ot-line'), function (e) { var c = e.parentNode; c.removeChild(e); if ((c.getAttribute('aria-label') || '').indexOf('ההזמנה שלי:') === 0) { c.removeAttribute('aria-label'); c.removeAttribute('role'); c.removeAttribute('tabindex'); } });
    var hs = document.documentElement.style; hs.removeProperty('--mh-ot-above'); hs.removeProperty('--mh-ot-over');
  }
  function cssVar(k, px) { var hs = document.documentElement.style, v = Math.round(px) + 'px'; if (hs.getPropertyValue(k) !== v) { hs.setProperty(k, v); } }
  function renderStrip(st) {
    var host = document.getElementById('ongoingOrders');
    if (!host) { return; }
    var cardsEl = host.querySelectorAll('.ongoing-order'), list = [].filter.call(st.getters.getOnGoingOrders || [], function (o) { return o && [5, 6].indexOf(Number(o.order_status)) < 0; });
    if (!cardsEl.length || cardsEl.length !== list.length) { removeStrip(); return; }   /* לא בטוחים איזה כרטיס של איזו הזמנה — Hyperzod כמו שהיא */
    var nw = now(), lv = isLive(), added = false;
    for (var i = 0; i < cardsEl.length; i++) {
      var o = list[i], x = stripModel(o, viewFor(o, nw, lv), nw), html = stripLine(x), card = cardsEl[i], line = card.querySelector(':scope > .mh-ot-line');
      if (!line || line.__mhOt !== html) {
        if (line) { card.removeChild(line); } else { added = true; }
        card.insertAdjacentHTML('beforeend', html); card.lastElementChild.__mhOt = html; stats.stripRenders++;
      }
      setAttr(card, 'aria-label', 'ההזמנה שלי: ' + x.word + (x.time ? ', ' + plain(x.time) : '') + ', ' + x.name);
      setAttr(card, 'role', 'button'); setAttr(card, 'tabindex', '0');   /* QA r3: כפתור לקורא מסך ולמקלדת (Enter / רווח — המאזין למטה) */
    }
    if (added && cardsEl.length > 1) { var sw = host.querySelector('.swiper'); try { if (sw && sw.swiper && typeof sw.swiper.update === 'function') { sw.swiper.update(); } } catch (e) {} }   /* רוחב השקופיות השתנה */
    /* QA r3: לבועת הצ'אט של Hyperzod (A8) ולסוף דף הבית (A9) — מתחתית המסך עד ראש הכפתור, ומראש הכפתור עד ראש הגלולה */
    var hr = host.getBoundingClientRect(), pill = document.querySelector('#MultiVendorBottomNav .floating-nav-pill'), pt = pill ? pill.getBoundingClientRect().top : hr.bottom;
    cssVar('--mh-ot-above', window.innerHeight - hr.top); cssVar('--mh-ot-over', Math.max(hr.bottom, pt) - hr.top);
  }   /* --mh-ot-nav-h (לכפתור העגלה, A6) הוסר ב-QA r0 — הכלל הזיז את "המשך לתשלום" בחלון החנות */

  /* ---------- הלולאה ---------- */
  var HAS = false, probe = null;
  try { HAS = !!(window.CSS && CSS.supports && CSS.supports('selector(:has(*))')); } catch (e) { HAS = false; }
  stats.has = HAS;
  function cssOn() {   /* העיצוב (חלק 66) נטען? נבדק בכל tick עד שכן (WebKit: הקוד רץ לפעמים לפני העיצוב, 17.10) */
    if (stats.css) { return true; }
    if (!probe || !probe.isConnected) { probe = document.createElement('i'); probe.className = 'mh-ot-css-probe'; probe.hidden = true; (document.body || document.documentElement).appendChild(probe); }
    stats.css = /^(on|160)$/.test(getComputedStyle(probe).getPropertyValue('--mh-ot').trim());
    return stats.css;
  }
  function store() { try { return document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  function relevant() { return !!document.querySelector('.scheme-order-details, #ongoingOrders'); }
  var timer = null, scrId;
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    scrId = undefined;
  }
  function tick() {
    if (!relevant()) { stop(); return; }
    if (document.hidden) { return; }
    stats.ticks++; stats.clock = clockOn();
    try {
      if (!HAS || !cssOn()) { return; }
      var st = store();
      if (!st || !st.getters) { return; }
      if (clockOn()) { askOffset(); }   /* פעם אחת לטעינה — המסך והכפתור */
      var n = askNo; watchSocket();
      if (((down || failed) && echoUp()) || Math.min(Date.now() - askedAt, tnow() - Math.max(lastLive, openedAt)) > 45000) { refresh(st); }
      var cards = screenCards(), vo = st.getters.getViewOrder, id = cards.length && vo && vo.order_id ? String(vo.order_id) : null;
      var inList = vo && [].filter.call(st.getters.getOnGoingOrders || [], function (x) { return x && x.order_id == vo.order_id; })[0];   /* QA r2: באפליקציה Hyperzod מרעננת רק את ההזמנה הפתוחה */
      var ahead = inList && inList !== vo ? (vo.order_status_history || []).length - (inList.order_status_history || []).length : -1;
      if (ahead > 0 || (ahead === 0 && vo !== seenVo)) { st.dispatch('updateOder', vo); }   /* QA 23.12 L3-2: גם זמן הכנה חדש (בלי שינוי סטטוס) */
      seenVo = vo;
      if (id !== scrId) { scrId = id; openedAt = tnow(); if ((failed || wait) && n === askNo) { askedAt = 0; refresh(st); } }   /* מסך חדש; השאלה הקודמת הייתה של המסך הקודם → שואלים שוב */
      /* QA r4: כשל של tick בודד לא מוחק את הציור הטוב האחרון (בלי הבהוב של המסך הגולמי ובלי קפיצה של 49px) — רק FAILS רצופים.
         כרטיס בלי ציור טוב (מסך חדש, או ציור בלי hero) — מיד. בהוצאה המפה מתנתקת ולא מתחברת שוב בביקור הזה */
      cards.forEach(function (c) {
        try { renderScreen(c, st); c.__mhOtBad = c.querySelector('.mh-ot-hero') ? 0 : FAILS; }
        catch (e) { err(e); c.__mhOtBad = (c.__mhOtBad == null ? FAILS : c.__mhOtBad) + 1; if (c.__mhOtBad >= FAILS) { try { removeOurs(c, true); } catch (e3) {} } }
      });
      try { renderStrip(st); } catch (e) { err(e); try { removeStrip(); } catch (e4) {} }
    } catch (e) { err(e); }
  }
  function wake() { if (timer || !relevant()) { return; } openedAt = tnow(); timer = setInterval(tick, TICK); tick(); }
  var pend = false;
  function schedule() { if (timer || pend) { return; } pend = true; setTimeout(function () { pend = false; try { wake(); } catch (e) { err(e); } }, 150); }
  /* "פרטי ההזמנה והחשבון" — גלילה לכרטיס החשבון מתחת להדר הקבוע (בלי לשנות את ה-hash של הנתב).
     "צ׳אט עם השליח" — לחיצה על הכפתור של Hyperzod עצמה (openChat('driver') שלה, אותו חלון צ'אט; אין מנגנון שני) */
  document.addEventListener('click', function (e) {
    try {
      var ch = e.target && e.target.closest && e.target.closest('.mh-ot-hero .mh-ot-chat'), cc = ch && ch.closest('.scheme-order-details');
      if (cc) {
        var ct = cc.querySelector(':scope > .v-card-text'), cbill = cc.querySelector('[data-mh-ot-bill]'), hz = ct && cbill && courierChat(ct, cbill, agentName(store().getters.getViewOrder));
        if (hz) { e.preventDefault(); hz.click(); }
        return;
      }
      var a = e.target && e.target.closest && e.target.closest('.mh-ot-flank.is-bill'), card = a && a.closest('.scheme-order-details'), bill = card && card.querySelector('[data-mh-ot-bill]');
      if (!bill) { return; }
      e.preventDefault();
      var head = card.querySelector('.scheme-order-tracking-header');
      bill.style.scrollMarginTop = (Math.max.apply(0, [head, document.getElementById('AppBar')].map(function (h) { return h && getComputedStyle(h).position === 'fixed' ? Math.round(h.getBoundingClientRect().bottom) : 0; })) + 12) + 'px';
      var rm = false; try { rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e2) {}
      bill.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'start' });
    } catch (err3) {}
  });
  /* QA r3: הכפתור בדף הבית במקלדת — Enter / רווח = הלחיצה של Hyperzod עצמה (trackOrder שלה) */
  document.addEventListener('keydown', function (e) {
    try {
      var c = e.target;
      if ((e.key !== 'Enter' && e.key !== ' ') || !c || !c.matches || !c.matches('#ongoingOrders .ongoing-order[role="button"]')) { return; }
      e.preventDefault(); c.click();
    } catch (err5) {}
  });
  try {
    var allCards = document.getElementsByClassName('scheme-order-details');
    new MutationObserver(function (muts) {
      /* QA 22.12: כרטיס חדש, או שהגיבור שלנו נמחק ממנו (מעבר חי ל"נמסרה") → ציור מיד; אחרת המסך של Hyperzod מהבהב 50–370ms לפני שלנו */
      for (var c = 0, first = false; c < allCards.length; c++) {
        var cd = allCards[c], has = !!cd.querySelector('.mh-ot-hero');
        if (cd.classList.contains('scheme-order-details-loader')) { continue; }
        if (!cd.__mhOtCard || (cd.__mhOtHad && !has)) { first = true; }
        cd.__mhOtCard = true; cd.__mhOtHad = has;
      }
      if (first) { try { if (timer) { tick(); } else { wake(); } } catch (e) { err(e); } return; }
      if (timer) { return; }
      for (var i = 0; i < muts.length; i++) { if (muts[i].addedNodes && muts[i].addedNodes.length) { schedule(); return; } }
    }).observe(document.documentElement, { subtree: true, childList: true });
    window.addEventListener('load', schedule); schedule();
  } catch (e) { console.warn('[MH OrderTrack] disabled:', e); }

  window.MH_ORDERTRACK = { version: VERSION, tick: tick, _clockView: clockView, stats: function () { stats.clock = clockOn(); return JSON.parse(JSON.stringify(stats)); } };
  /* mh-ordertrack-v1 */
})();

/* =========================================================
   חלון המוצר טוען שוב את התוספות — MH Refetch v1.0.0 | 2026-11-09
   רקע: מהבילד של Hyperzod של 9.11 09:35 (index-BJK7dBXt) החלון מבקש את המוצר המלא (getById, עם התוספות) רק כש-item.needs_refetch —
   וה-API של התפריט לא שולח את השדה. התוצאה: בכל מוצר עם תוספות (456 ב-20 חנויות) החלון נפתח בלי תוספות, ואפשר להוסיף לסל בלי לבחור.
   עד הבילד הכלל היה: has_excerpt, או has_product_options בלי product_options. כאן: על כל setAddItem — אם הכלל הישן מתקיים ואין needs_refetch,
   מסמנים needs_refetch=true (לפני שהחלון נוצר: subscribe רץ מיד אחרי ה-commit, הרינדור ב-nextTick). כש-Hyperzod תתקן — השדה כבר מגיע ולא נוגעים.
   נכשל-פתוח. בדיקה: MH_REFETCH.stats()
   ========================================================= */
(function () {
  'use strict';
  if (window.__MH_REFETCH__) { return; }
  window.__MH_REFETCH__ = true;
  var stats = { hooked: 0, marked: 0, errors: 0 };
  function store() { try { return document.querySelector('#app').__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  function hook() {
    var st = store();
    if (!st || typeof st.subscribe !== 'function') { return false; }
    if (st.__mhRefetch) { return true; }
    st.__mhRefetch = true;
    st.subscribe(function (m) {
      try {
        var p = m && /(^|\/)setAddItem$/.test(m.type || '') && m.payload;
        if (!p || typeof p !== 'object' || p.no_product_data || p.needs_refetch) { return; }
        if (p.has_excerpt || (p.has_product_options && !(p.product_options && p.product_options.length))) { p.needs_refetch = true; stats.marked++; }
      } catch (e) { stats.errors++; }
    });
    stats.hooked++;
    return true;
  }
  var tries = 0, iv = setInterval(function () { if (hook() || ++tries > 300) { clearInterval(iv); } }, 200);   /* האפליקציה עולה אחרי הקוד — עד דקה */
  hook();
  window.MH_REFETCH = { version: '1.0.0', stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-refetch-v1 */
})();


/* ============================================================
   גובה משוער לשורת מוצרים שעוד לא צוירה — MH CatCV  |  v1.1.0 | 2026-11-29
   (28.11, הקריסה חזרה: באפליקציה, Milk = 37 קטגוריות ו-694 כרטיסים — לחיצה על החיפוש או על מוצר → הדף נסגר.)
   CSS חלק 63 v1.1.0 נותן לשורות-הקרוסלה בטלפון (.product-slider) content-visibility: auto — הדפדפן מצייר רק שורות ליד
   המסך (WebKit במצב אפליקציה, אותם תנאים: Milk פתוחה ~910→~790MB, שיא בלחיצה על החיפוש ~1,280→~870MB).
   שורה שעוד לא צוירה תופסת גובה משוער (contain-intrinsic-size). גובה לא מדויק = קפיצה לקטגוריה רחוקה (סרגל/גיליון
   הקטגוריות) נוחתת לא במקום — ההפרש מצטבר על כל שורה בדרך. הגובה תלוי במנוע ובגופנים (432 בכרום, 436 ב-WebKit),
   ולכן מודדים שורה שעל המסך ושמים במשתנה --mh-cv-row על .merchant-page — הערך הנפוץ בין השורות שנמדדו (חריגה לא קובעת).
   מדידה רק דרך elementFromPoint (מה שמצויר על המסך), לא getBoundingClientRect על כל השורות.
   ponytail: שורה חריגה שעוד לא צוירה מזיזה את הקפיצה הראשונה שעוברת עליה (ב-Milk "אלכוהול" +22px — לכן ה-CSS מצייר תמיד את
   שתי הקטגוריות הראשונות). חריגה עמוק יותר בדף → תיקון אחרי הקפיצה לפי ResizeObserver, אם יתברר שזה מפריע.
   v1.1.0 (29.11, כרטיסים קטנים בקטלוג גדול — MH ShowMore/חלק 40): שני גבהים — רגיל וקטן (data-mh-big, תלוי ברוחב המסך).
     מדידה נפרדת לכל מצב (key), והמשתנה תמיד של המצב הנוכחי; מצב בלי מדידה → בלי משתנה = ברירת המחדל של ה-CSS לאותו מצב.
     ב-v1.0.0 המדידות של כל החנויות התערבבו, והמשתנה נשאר על .merchant-page שממוחזר במעבר בין חנויות.
   נכשל-פתוח: בלי הבלוק — ברירת המחדל של ה-CSS. בדיקה: window.MH_CATCV.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_CATCV__) { return; }
  window.__MH_CATCV__ = true;
  var stats = { version: '1.1.0', runs: 0, measured: 0, row: 0, key: '', errors: 0 };
  var seenBy = {}, done = typeof WeakMap === 'function' ? new WeakMap() : null;   /* שורה → המצב שבו נמדדה */
  function run() {
    try {
      var pg = document.querySelector('.merchant-page'); if (!pg || !done) { return; }
      stats.runs++;
      var key = (pg.hasAttribute('data-mh-big') ? 'big' : 'std') + window.innerWidth, seen = seenBy[key] || (seenBy[key] = {});
      var vh = window.innerHeight, x = window.innerWidth / 2, fr = [0.3, 0.55, 0.8], first = pg.querySelector('.cat-section .product-slider');
      for (var i = 0; i <= fr.length; i++) {
        /* בראש הדף הנקודות נופלות על הראש — השורה הראשונה נמדדת ישירות (קריאה אחת, היא על המסך) */
        var el = i < fr.length ? document.elementFromPoint(x, vh * fr[i]) : first, s = el && el.closest ? el.closest('.cat-section .product-slider') : null;
        if (s && i === fr.length) { var q = s.getBoundingClientRect(); if (q.top >= vh || q.bottom <= 0) { continue; } }
        if (!s || done.get(s) === key || !pg.contains(s) || !s.querySelector('.slider-inner-container')) { continue; }
        var r = s.getBoundingClientRect(), cs = getComputedStyle(s);
        var h = Math.round(r.height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - parseFloat(cs.borderTopWidth) - parseFloat(cs.borderBottomWidth));
        if (h < 100) { continue; }
        done.set(s, key); stats.measured++;
        seen[h] = (seen[h] || 0) + 1;
      }
      var best = 0, n = 0; for (var v in seen) { if (seen[v] > n) { n = seen[v]; best = +v; } }
      stats.row = best; stats.key = key;
      var want = best ? best + 'px' : '';
      if (pg.style.getPropertyValue('--mh-cv-row') !== want) { if (want) { pg.style.setProperty('--mh-cv-row', want); } else { pg.style.removeProperty('--mh-cv-row'); } }
    } catch (e) { stats.errors++; }
  }
  var t = null;
  function schedule() { clearTimeout(t); t = setTimeout(run, 300); }
  try {
    new MutationObserver(schedule).observe(document.documentElement, { subtree: true, childList: true });
    document.addEventListener('scroll', schedule, { capture: true, passive: true });
    window.addEventListener('resize', schedule);
    schedule();
  } catch (e) { stats.errors++; }
  window.MH_CATCV = { version: '1.1.0', run: run, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-catcv-v1 */
})();

/* ============================================================
   סוף מבצע בלי לזכור לכבות — MH PromoEnd v1.1.0 | 2026-12-27 (v1.0.0: 3.12)
   (maale-ops/דוד 3.12: פופאפ הפרדס עד מוצ"ש 5.12 23:59, "נעלם לבד"; לפופאפים של Hyperzod אין תאריך סיום)
   תוכן עם data-mh-until="<ISO עם אזור זמן>" — אחרי הזמן הזה הוא לא מוצג:
   - בפופאפ (Promotions → Popups, HTML): נסגר ב-X של Hyperzod (הבא בתור קופץ כרגיל), ועד שנסגר — מוסתר עם הרקע הכהה,
     בלי הבהוב. ההסתרה ב-:has על התוכן ולא על המעטפת — Vue יכול למחזר את המעטפת לפופאפ הבא.
   - בכל מקום אחר (למשל סקשן Custom HTML): display:none.
   v1.1.0 (פסטה בסטה 27.12, 18:00–22:00): סקשן עם data-mh-from="<ISO>" לצד data-mh-until מוסתר עד השעה הזאת. ההתחלה והסיום קורים בזמן גם בדף שנשאר פתוח.
   (לחלון של Hyperzod יש data-mh-show — MH PopHome)
   נכשל-פתוח: בלי ה-JS הפופאפ ממשיך לקפוץ עד שמכבים אותו באדמין. בדיקה: window.MH_PROMOEND.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_PROMOEND__) { return; }
  window.__MH_PROMOEND__ = true;
  var stats = { version: '1.1.0', closed: 0, hidden: 0, waited: 0, errors: 0 };
  function end(el) {
    el.setAttribute('data-mh-ended', '');   /* ה-CSS למטה מסתיר את המעטפת מיד */
    if (!el.closest('.v-overlay')) { el.style.display = 'none'; stats.hidden++; return; }
    (function close(k) {
      var ov = el.closest('.v-overlay'), x = ov && ov.querySelector('.close-btn, .tw-top-4 .cursor-pointer');
      if (x) { x.click(); stats.closed++; } else if (ov && k < 30) { setTimeout(function () { close(k + 1); }, 100); }
    })(0);
  }
  function scan(root) {
    var els = root.querySelectorAll('[data-mh-until]:not([data-mh-ended])'), now = Date.now();
    for (var i = 0; i < els.length; i++) {   /* תאריך שגוי (NaN) = לא נוגעים */
      var el = els[i], from = Date.parse(el.getAttribute('data-mh-from')), until = Date.parse(el.getAttribute('data-mh-until')), next = now < from ? from : until;
      if (now >= until) { end(el); continue; }
      if (el.hasAttribute('data-mh-from')) { el.style.display = now < from ? 'none' : ''; if (now < from) { stats.waited++; } }
      if (el.mhNext !== next && next - now < 864e5) { el.mhNext = next; setTimeout(function () { scan(document); }, next - now); }   /* דף שנשאר פתוח: מתחלף בזמן */
    }
  }
  try {
    var st = document.createElement('style');
    st.textContent = 'html body .v-overlay:has([data-mh-ended]) { visibility: hidden !important; }';
    document.head.appendChild(st);
    /* רק צמתים חדשים: הפופאפ נכנס ב-innerHTML, והקריאה (microtask) רצה לפני הציור */
    new MutationObserver(function (recs) {
      try {
        for (var i = 0; i < recs.length; i++) {
          for (var j = 0, a = recs[i].addedNodes; j < a.length; j++) {
            var n = a[j];
            if (n.nodeType === 1 && (n.hasAttribute('data-mh-until') || n.querySelector('[data-mh-until]'))) { scan(n.parentNode || n); }
          }
        }
      } catch (e) { stats.errors++; }
    }).observe(document.documentElement, { subtree: true, childList: true });
    scan(document);
  } catch (e) { stats.errors++; }
  window.MH_PROMOEND = { version: '1.1.0', stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-promoend-v1 */
})();

/* ============================================================
   שאלה לכל מוצר בשדה "הוראות מוצר" — MH NoteQ v1.0.0 | 2026-12-04
   (maale-ops 4.12, דוד "מאשר את כל ההמלצות"; Milk: "סוכריות גומי במשקל" → "איזה גומי לשים?")
   בתיאור המוצר (באדמין) משפט שנגמר ב-"?" מיד לפני 'כתבו למטה, ב"הוראות מוצר"' — הוא נכנס במקום התווית הכללית
   "הערות מיוחדות למנה" בשדה ההערה של חלון המוצר, ודוגמת המנה ("למשל: בלי בצל…") יורדת. הנוסח = נתון (תיאור המוצר),
   לא קוד: מוצר חדש מקבל שאלה כשכותבים אותה בתיאור. בלי משפט כזה — התווית והדוגמה של Hyperzod (גם כש-Vue ממחזר את השדה).
   המוצר הפתוח: $store.getters.getAddItem (עד שהנתונים מגיעים יש בו רק _id + no_product_data). רק צומת הטקסט של התווית
   מתחלף — ה-<!----> של Vue נשאר. נכשל-פתוח: בלי ה-JS = התווית הכללית. בדיקה: window.MH_NOTEQ.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_NOTEQ__) { return; }
  window.__MH_NOTEQ__ = true;
  var stats = { version: '1.0.0', asked: 0, plain: 0, errors: 0 };
  var RE = /([^.!?\n]+\?)\s*כתבו למטה,?\s*ב["״”“]?הוראות מוצר/, pending = false;
  function product() {
    var a = document.getElementById('app'), s = a && a.__vue_app__ && a.__vue_app__.config.globalProperties.$store;
    return s && s.getters.getAddItem;
  }
  function ask(p) {
    var t = (p.language_translation || []).filter(function (x) { return x.key === 'description' && x.locale === 'he'; })[0],
      m = String((t && t.value) || p.description || '').replace(/<[^>]*>/g, ' ').match(RE), q = m ? m[1].trim() : '';
    return q.length <= 80 ? q : '';
  }
  function text(label, v) {   /* צומת הטקסט עם התווית — לא ה-<!----> ולא הצומת הריק ש-Vue משאיר אחריו */
    for (var n = label.firstChild; n; n = n.nextSibling) { if (n.nodeType === 3 && n.nodeValue.trim()) { n.nodeValue = v; return; } }
  }
  function run() {
    pending = false;
    var ta = document.querySelector('.product-popup .v-textarea textarea'), p = product(), f, ls, q, i;
    if (!ta || !p || !p._id || p.no_product_data || !('description' in p) || ta.getAttribute('data-mh-noteq') === p._id) { return; }
    f = ta.closest('.v-field'); ls = f ? f.querySelectorAll('.v-field-label') : [];
    if (!ta.hasAttribute('data-mh-noteq')) {   /* המקור של Hyperzod — לשחזור כשאותו שדה עובר למוצר בלי שאלה */
      ta.setAttribute('data-mh-noteq-ph', ta.getAttribute('placeholder') || '');
      ta.setAttribute('data-mh-noteq-label', ls[0] ? ls[0].textContent.trim() : '');
    }
    q = ask(p);
    for (i = 0; i < ls.length; i++) { text(ls[i], q || ta.getAttribute('data-mh-noteq-label')); }
    ta.setAttribute('placeholder', q ? (ls.length ? '' : q) : ta.getAttribute('data-mh-noteq-ph'));
    ta.setAttribute('data-mh-noteq', p._id);
    if (q) { stats.asked++; } else { stats.plain++; }
  }
  try {
    new MutationObserver(function () {
      if (pending) { return; }
      pending = true;
      requestAnimationFrame(function () { try { run(); } catch (e) { pending = false; stats.errors++; } });
    }).observe(document.documentElement, { subtree: true, childList: true });
  } catch (e) { stats.errors++; }
  window.MH_NOTEQ = { version: '1.0.0', run: run, stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-noteq-v1 */
})();

/* ============================================================
   חזרה מתשלום באפליקציה כשהלקוח סוגר את חלון התשלום בעצמו — MH PayReturn v1.2.0 | 2026-12-23 (v1.1.0: דיווח ל-GA; v1.2.0: הדף נטען מחדש בזמן התשלום)
   (B-64 שיווק/SEO: רכישות האייפון חסרות ב-GA; TKT-031 מול Hyperzod מ-3.12)
   באפליקציית האייפון (window.useNativeExternalBrowser) התשלום נפתח בחלון נפרד. חוזר לבד → handleIncomingIntentURL עם
   incomingCallbackIntenURL → דף האישור (תקין, לא נוגעים). נסגר ביד → { closeTriggerType: 'cancel' } → confirmPayment של
   Hyperzod, שאחרי שהתשלום אושר קורס כשבעגלה חנות אחת (cartMerchant.find(h => h.merchant_id !== X).type) → "Payment failed",
   העגלה נשארת, ואין /order/success — ולכן גם אין purchase ב-GA — למרות שהתשלום עבר.
   כאן: רק ב-cancel עם hyp_payment_intent_id — pollPaymentIntent של Hyperzod (עד 10×2 ש'; מרוקן את העגלה של העסק ומנקה את
   פרטי התשלום בעצמו) → עבר: setViewOrder + setOrderSuccess, בדיוק כמו בחזרה הרגילה ששולמה — אנימציית ההצלחה ואחריה דף האישור
   (push ישיר מהקופה נדחה לפעמים — 16.12 בבדיקה עם עגלה אמיתית נשאר בקופה הריקה; גם Hyperzod בטלפון עוברת דרך האנימציה). לא עבר / לא אושר / שגיאה → ה-handler המקורי (ההתנהגות של היום).
   הפונקציה גלובלית ב-index של Hyperzod — נבדקת כל שנייה ונעטפת מחדש אם הוחלפה. בדיקה: window.MH_PAYRET.stats()
   v1.1.0 (19.12, B-64): 17–18.12 באייפון עדיין 3–11% מההזמנות מגיעות לדף האישור (אנדרואיד 40–50%), וחלון התשלום לא נמדד ב-GA.
   לכן כל סגירה של החלון נספרת דרך MH_CONSENT.ev (רק אצל מי שאישר, רק השם + app_shell): mh_payret_auto (נסגר לבד, success=true) /
   autofail (נסגר לבד בלי הצלחה) / nointent (נסגר ביד בלי תשלום בזיכרון) / rescued / notpaid / error. ההתנהגות לא השתנתה.
   v1.2.0 (23.12): ב-22.12 באף סגירה באייפון (0 מ-7) פרטי התשלום לא היו בזיכרון, ורוב הלקוחות (5) כבר היו בדף הבית: הדף נטען מחדש בזמן
   התשלום. Hyperzod שומרת Payment.pendingReturn, אבל הניווט הראשון אחרי טעינה מוחק אותו (setPaymentDetails(null)) → בלי דף אישור ועם עגלה מלאה.
   לכן כשחלון התשלום נפתח נשמרת אצלנו רשומה (mh_payret: מספר ההזמנה, העסק, העגלה). נסגר בלי פרטים ויש רשומה מהשעה האחרונה של אותו לקוח →
   קריאה בלבד של ההזמנה (עד 5×2 ש'): סטטוס 1–5 = שולמה → העגלה הזאת יורדת ודף האישור נפתח, כמו בחזרה רגילה. לא שולמה / שגיאה → ההתנהגות של היום.
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_PAYRET__) { return; }
  window.__MH_PAYRET__ = true;
  var KEY = 'mh_payret', stats = { version: '1.2.0', wrapped: 0, polled: 0, rescued: 0, passed: 0, errors: 0 }, busy = false;
  function vue() { try { return document.getElementById('app').__vue_app__.config.globalProperties; } catch (e) { return null; } }
  function tell(n) { try { if (window.MH_CONSENT && window.MH_CONSENT.ev) { window.MH_CONSENT.ev('mh_payret_' + n); } } catch (e) {} }
  function cartOf(S, m) { return (S.state.Cart.cart || []).filter(function (c) { return c && String(c.merchant_id || ((c.cart_items || [])[0] || {}).merchant_id) === String(m); })[0]; }
  function drop() { try { localStorage.removeItem(KEY); } catch (e) {} }
  function watch(S) {   /* הרשומה של Hyperzod נוצרת כשחלון התשלום נפתח */
    if (!S || S.__mhPayret) { return; }
    S.__mhPayret = true;
    S.subscribe(function (m) {
      if (m.type !== 'setPendingPaymentReturn') { return; }
      try {
        var p = m.payload, c = p && cartOf(S, p.merchant_id);
        if (p && p.payment_ref_id) { localStorage.setItem(KEY, JSON.stringify({ id: p.payment_ref_id, m: p.merchant_id, u: p.user_id, c: c && c.cart_id, t: Date.now() })); } else { drop(); }
      } catch (e) { stats.errors++; }
    });
  }
  function lost(S) {
    try {
      var k = JSON.parse(localStorage.getItem(KEY) || 'null'), u = S.getters.getLoggedInUser;
      return k && Date.now() - k.t < 3600000 && u && String(u.id) === String(k.u) ? k : null;
    } catch (e) { return null; }
  }
  function isPaid(k, left) {   /* קריאה בלבד: ההזמנה עצמה. 0 = עוד לא שולמה, 6 = בוטלה */
    return document.getElementById('app')._vnode.component.proxy.apiRequest('Order', 'getOrder', { order_id: k.id }).then(function (r) {
      var o = r && r.data && r.data.success && r.data.data, s = o ? Number(o.order_status) : 0;
      if (s || left < 2) { return s >= 1 && s <= 5 ? o : null; }
      return new Promise(function (go) { setTimeout(go, 2000); }).then(function () { return isPaid(k, left - 1); });
    });
  }
  function success(S, id) {
    drop();
    S.commit('setPaymentIntentLoading', false); S.commit('placeOrder', false); S.commit('setMerchantInView', null);
    S.commit('setViewOrder', { getOrderData: String(id) }); S.commit('setOrderSuccess', true);
  }
  function wrap() {
    var orig = window.handleIncomingIntentURL, fn, g0 = vue();
    watch(g0 && g0.$store);
    if (typeof orig !== 'function' || orig.__mhPayret) { return; }
    fn = function (e) {
      var self = this, args = arguments, g = vue(), S = g && g.$store, gt, pd, q, k;
      function old() { stats.passed++; return orig.apply(self, args); }
      try {
        gt = S && S.getters; pd = gt && gt.getPaymentDetails;
        if (!e || gt && gt.getARWindowFlag) { return old(); }   /* חלון AR / קריאה ריקה — לא תשלום */
        if (e.closeTriggerType !== 'cancel') {   /* החלון נסגר לבד — החזרה הרגילה של Hyperzod */
          try { q = new URL(e.incomingCallbackIntenURL).searchParams; } catch (x) { q = null; }
          tell(q && q.get('success') === 'true' ? 'auto' : 'autofail'); drop();
          return old();
        }
        if (!pd || !pd.hyp_payment_intent_id) {
          k = S && lost(S);
          if (!k) { tell('nointent'); return old(); }
          if (busy) { return; }
          busy = true; stats.polled++;
          S.commit('setPaymentIntentLoading', true);   /* בקופה: מסך ההמתנה, כדי שלא ישלמו שוב בזמן הבדיקה */
          return isPaid(k, 5).then(function (o) {
            busy = false;
            if (!o) { tell('notpaid'); return old(); }
            var c = cartOf(S, k.m);
            if (c && String(c.cart_id) === String(k.c)) { S.dispatch('removeCart', { merchant_id: k.m, cart_id: k.c }); }   /* עגלה חדשה מאז — לא נוגעים */
            S.dispatch('sendPushAuthForIos', { user_id: k.u, payment_ref_id: k.id, merchant_name: (o.merchant || {}).name || '', tenant_id: o.tenant_id });   /* המעקב החי במסך הנעילה — כמו אחרי חזרה רגילה */
            stats.rescued++; tell('rescued'); success(S, k.id);
          }).catch(function () { busy = false; stats.errors++; tell('error'); return old(); });
        }
        if (busy) { return; }   /* אותה סגירה דווחה פעמיים — הבדיקה הראשונה עוד רצה */
        busy = true; stats.polled++;
        return Promise.resolve(S.dispatch('pollPaymentIntent', pd.hyp_payment_intent_id)).then(function (r) {
          busy = false;
          if (!r || !r.success || !r.id) { tell('notpaid'); return old(); }
          stats.rescued++; tell('rescued'); success(S, r.id);
        }, function () { busy = false; stats.errors++; tell('error'); return old(); });
      } catch (err) { busy = false; stats.errors++; tell('error'); return old(); }
    };
    fn.__mhPayret = true;
    window.handleIncomingIntentURL = fn;
    stats.wrapped++;
  }
  try { wrap(); setInterval(function () { try { wrap(); } catch (e) { stats.errors++; } }, 1000); } catch (e) { stats.errors++; }
  window.MH_PAYRET = { version: '1.2.0', stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-payret-v1 */
})();


/* ============================================================
   חלון "הורידו לנייד" (10% הנחה, Hyperzod Popups) רק בדף הבית — MH PopHome v1.2.4 | 2026-12-29 (v1.2.0: 26.12, v1.1.0: 22.12, v1.0.0: 17.12)
   (שיווק 16.12 + ops 17.12: גוגל מוריד דפים שחלון מכסה כשנכנסים אליהם, ו-40% מהכניסות מגוגל נוחתות בדפי עסק.
   ה-API של Hyperzod שומר location רק global / merchant — 'home' חוזר 422)
   הקוד של Hyperzod (promotional-popup → filteredPopups) כבר מציג חלון כש-location === $route.name. כאן משנים בצד הלקוח את
   location של החלונות שב-HOME ל-'home' — כשה-boot נשמר ב-store (subscribe ל-setBootSettings) וגם אם הוא כבר שם.
   חלון שכבר נפתח בדף אחר יורד מהרשימה.
   v1.2.1 (27.12): מבילד Bhh5PEGV (24.12) כתוב ברכיב החלון של Hyperzod beforeUnmount פעמיים, והשני דורס את זה שמשחרר את הגלילה. חלון שירד בלי X
   (הקוד שלנו הגיע אחרי שהוא נפתח בדף עסק, או "חזור") השאיר דף נעול: במחשב דף העסק לא נגלל, בנייד הדף הבא. free() משחרר כשאין חלון פתוח.
   v1.2.2 (27.12): הודעת התקלה באשראי (mh-notice-credit, כבויה באדמין; מדליקים במתג) קודמת לחלון מתוזמן, בכל דף ובכל כניסה. בלי זה חלון
   מתוזמן תפס את מקומה בדף הבית, ובדפי עסק לא הופיע כלום.
   v1.2.3 (29.12, שיווק + ops): גם חלון מתוזמן (התקנון) מחכה לתשובה בפס העוגיות. מאז v1.2.0 הוא עקף את הכלל של v1.1.0 וכיסה את הפס למי שנכנס ממודעה.
   v1.2.4 (29.12, דוד דרך ops, "36 מאשר, כן, תעשה"): חלון התקנון (LOGIN) רק ללקוח מחובר. אצל אורח הוא כאילו לא קיים: שאר החלונות כרגיל,
   והוא לא נספר כ"הוצג". מי שהתחבר באמצע: בודקים שוב כשחלון ההתחברות נסגר, והחלון נפתח בדף הבית.
   v1.1.0 (שיווק 17.12, דוד 22.12 "מאשר"): מי שעוד לא ענה בפס העוגיות ("מאשר" / "רק הכרחיות") — החלון מחכה לתשובה ונפתח מיד אחריה.
   קודם הוא כיסה את הפס, ומי שנכנס ממודעה לדף הבית לא נספר. מי שכבר ענה — החלון מיד, כמו קודם.
   v1.2.0 (דוד 26.12: הודעה על התקנון, פעם אחת לכל לקוח, עם תזמון): חלון שבתוכן שלו data-mh-show="<מ->/<עד->" (ISO) מוצג רק בזמן הזה,
   רק בדף הבית, וחלון אחד בלבד בכל כניסה: יש חלון חד-פעמי אחר שעוד לא נראה (WELCOME10) — הוא קודם, וההודעה בכניסה הבאה; אחרת ההודעה,
   ושאר החלונות בכניסה הבאה. "פעם אחת" = Frequency Once של Hyperzod (localStorage showedPopups, לכל מכשיר).
   נכשל-פתוח: בלי store / בלי החלון — Hyperzod כרגיל (החלון בכל הדפים); בלי MH Consent — לא מחכים. בדיקה: window.MH_POPHOME.stats()
   ============================================================ */
(function () {
  'use strict';
  if (window.__MH_POPHOME__) { return; }
  window.__MH_POPHOME__ = true;
  var HOME = { '6a3fe98815992dd0a00d1302': 1 };   /* "הורידו לנייד- רק בדפדפן". ponytail: רשימת מזהים — אם יהיו עוד, סימון בכותרת החלון באדמין */
  var SHOW = /data-mh-show="(\d[^"\/]+)\/(\d[^"]+)"/, turn = '';   /* turn: של מי הכניסה הזאת — 'notice' / 'other' */
  var FIRST = /id="mh-notice-credit"/;
  var LOGIN = { '6b2faf40ea5d4b6bba011243': 1 };   /* התקנון, עד 31.1.2027. אחר כך אפשר למחוק */
  var stats = { version: '1.2.4', hooked: 0, moved: 0, freed: 0, turn: '', errors: 0 }, S = null, n = 0, t, ft;
  function later(ms) { clearTimeout(ft); ft = setTimeout(free, ms); }
  function free() {
    var b = document.body, h = document.documentElement;
    if (b.style.overflow !== 'hidden' && !b.classList.contains('c-overflow-y-hidden')) { return; }
    if (document.querySelector('.v-overlay--active')) { later(1000); return; }   /* יש חלון פתוח — הנעילה שלו; בודקים שוב אחרי שייסגר */
    b.style.overflow = h.style.overflow = ''; b.classList.remove('c-overflow-y-hidden'); stats.freed++;
  }
  function move(p, at) { if (p.location !== at) { p.location = at; stats.moved++; later(400); } }
  function notice(ps, at) {
    var app = !!window.ReactNativeWebView, now = Date.now(), seen = S.getters.getShowedPopups || [], mine = null, i, m;
    function here(p) { return !p.visible_on || p.visible_on === 'both' || (p.visible_on === 'mobile') === app; }
    for (i = 0; i < ps.length; i++) {
      m = SHOW.exec(ps[i].popup_value || ''); if (!m) { continue; }
      if (now >= Date.parse(m[1]) && now < Date.parse(m[2]) && here(ps[i]) && (!LOGIN[ps[i].id] || S.getters.isLoggedIn) && (turn === 'notice' || seen.indexOf(ps[i].id) < 0)) { mine = ps[i]; } else { move(ps[i], 'not-now'); }
    }
    if (!mine) { return false; }
    if (!turn) {
      turn = ps.some(function (p) { return p !== mine && here(p) && (FIRST.test(p.popup_value || '') || (p.frequency === 'once' && p.location === 'global' && seen.indexOf(p.id) < 0)); }) ? 'other' : 'notice';
      stats.turn = turn;
    }
    move(mine, turn === 'notice' ? at : 'not-now');
    if (turn === 'notice') { ps.forEach(function (p) { if (p !== mine) { move(p, 'not-now'); } }); }
    return turn === 'notice';
  }
  function fix() {
    var b = S.getters.getBootSettings, ps = b && b.popups, c = window.MH_CONSENT && window.MH_CONSENT.stats().choice, i;
    var at = c === null ? 'after-consent' : 'home';   /* null = עוד לא ענו; 'after-consent' = שם שאין לו דף, ולכן החלון לא נפתח */
    if (!ps || notice(ps, at)) { return; }
    for (i = 0; i < ps.length; i++) { if (HOME[ps[i].id || ps[i]._id]) { move(ps[i], at); } }
  }
  function hook() {
    try { S = document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { S = null; }
    if (!S) { return false; }
    function again() { try { fix(); } catch (e) { stats.errors++; } }
    S.subscribe(function (m) { if (m.type === 'setBootSettings') { again(); } else if (m.type === 'sidePanel' && m.payload[0] === 'auth' && !m.payload[1]) { setTimeout(again, 700); } });   /* חלון ההתחברות נסגר: אחרי שהוא והמקלדת ירדו */
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#mh-consent button')) { again(); } });   /* הפס שמר את התשובה לפני שהלחיצה מגיעה לכאן */
    try { document.getElementById('app').__vue_app__.config.globalProperties.$router.afterEach(function () { later(400); }); } catch (e) { stats.errors++; }
    stats.hooked++;
    fix();
    return true;
  }
  try {
    if (!hook()) { t = setInterval(function () { try { if (hook() || ++n > 1200) { clearInterval(t); } } catch (e) { stats.errors++; clearInterval(t); } }, 25); }
  } catch (e) { stats.errors++; }
  window.MH_POPHOME = { version: '1.2.4', stats: function () { return JSON.parse(JSON.stringify(stats)); } };
  /* mh-pophome-v1 */

/* =========================================================
   MH ProductBar v1.1.0 | 2026-12-28 (v1.0.0: 23.12, בילד h8BT8wnw של Hyperzod; v1.1.0: גם מוצר בלי תמונה — מבילד Dg5nHpn_ היא מבקשת שעון לבן גם שם)
   חלון המוצר, אנדרואיד: כל עוד התמונה למעלה Hyperzod מבקשת מהאפליקציה שעון וסוללה לבנים (#000000 / isLight=false), כי אצלה התמונה
   יושבת מתחת לשעון. אצלנו יש שם פס לבן (CSS חלק 22י §2) — מבקשים במקום זה את צבע הכותרת, כמו ש-Hyperzod עצמה עושה כשהפס לבן.
   בסגירה היא מחזירה את הצבע הקודם: החלון כבר לא פעיל, ולכן לא נוגעים. כל קריאה אחרת עוברת כמו שהיא. באייפון אין הודעה כזאת.
   בדיקה: capture/build-check/popup.mjs MODE=android
   ========================================================= */
(function () {
  if (window.__MH_PRODUCTBAR__) { return; }
  window.__MH_PRODUCTBAR__ = true;
  var real = window.notifyNativeStatusBarColor, busy = false, st = { version: '1.1.0', fixed: 0, errors: 0 };
  function color(hex, isLight) {
    if (!busy && hex === '#000000' && isLight === false && window.notifyNativeHeaderBgColor && document.querySelector('.v-overlay--active .product-popup__bar')) {
      busy = true;
      try { window.notifyNativeHeaderBgColor(); st.fixed++; return; } catch (e) { st.errors++; } finally { busy = false; }
    }
    return real.apply(this, arguments);
  }
  try {   /* הקובץ של Hyperzod שמגדיר את הפונקציה יכול להגיע לפנינו או אחרינו */
    Object.defineProperty(window, 'notifyNativeStatusBarColor', { configurable: true, enumerable: true, get: function () { return real ? color : real; }, set: function (f) { real = f; } });
  } catch (e) { st.errors++; }
  window.MH_PRODUCTBAR = { stats: function () { return st; } };
})();
/* mh-productbar-v1 */

/* =========================================================
   MH Words v1.4.0 | 2026-12-31 (v1.3.0: 30.12; v1.0.0: 26.12, בילד BzGVLZft של Hyperzod; v1.2.0: כפתור שיתוף מוצר, בילד B5696ZW3 — 3 מילים שחסרות בחבילה)
   תיבת הקופונים החדשה בקופה משתמשת ב-5 מילים שאין להן תרגום בחבילת השפה, ולכן הופיעו באנגלית ("View coupons", "Save ₪10 with …").
   ממלאים רק מפתח חסר: ברגע שהמילה קיימת בחבילה (אדמין) — היא גוברת. הכותרת = הטקסט הקיים מהאדמין (useCoupons).
   v1.1.0 (תקלת האשראי 27.12): הודעות קופצות (setToast) שכתובות באנגלית בקוד של Hyperzod, ושגיאת שרת גולמית אחת בתשלום:
   Undefined array key "payment_url" = Grow לא החזירה דף תשלום, ולכן אין חיוב. ההודעה על המסך 2.5 שניות (קבוע אצלם) — טקסט קצר.
   "לא חויבתם" רק שם; בשאר הודעות התשלום תרגום בלי הבטחה. הודעה שלא ברשימה עוברת כמו שהיא. לא להוסיף לכאן: "No slots available"
   (MH SchedUI, ובשבת MH Dalia) ו-"Review submitted" (בלוק "ההזמנות שלי") — הם מזהים את הטקסט באנגלית על המסך.
   v1.3.0 (30.12, בילדים SdJsN1CO + DIc_JMW2): Hyperzod בנתה מחדש את דף הארנק ואת מימוש כרטיס המתנה, וכל הטקסטים חזרו באנגלית.
   הם מגיעים מ-wallet_settings.language (לא מחבילת השפה). ממלאים כל ערך שאין בו עברית: ערך בעברית מהאדמין גובר. רק מה שלקוח פוגש כשקניית
   כרטיסים כבויה — אם דוד ידליק מכירה, יש עוד ~80 טקסטים לתרגם. בדיקה: capture/gift-30.12/gift.mjs
   v1.4.0 (31.12, בילד DKODfx_X): רענון של דף הבית שנכשל — Hyperzod שולחת את ההודעה בשדה text במקום message, ולכן הופיעה בועה ריקה.
   בדיקה: capture/build-check/coupons.mjs, capture/credit-down-27.12/toast.mjs, capture/pull-31.12/pull.mjs (FAIL=1)
   ========================================================= */
(function () {
  if (window.__MH_WORDS__) { return; }
  window.__MH_WORDS__ = true;
  var S = null, n = 0, t, st = { version: '1.4.0', filled: [], wallet: 0, toasts: 0, errors: 0 };
  var WAL = {
    wallet: {
      points_expires_on: 'בתוקף עד', points_expired_on: 'פג תוקף בתאריך', wallet_worth: 'שווה {{amount}} בתשלום',
      wallet_per_order: 'עד {{points}} נקודות בכל הזמנה, בשווי {{amount}}', wallet_empty_balance: 'הנקודות שלכם יישמרו כאן',
      wallet_expiring: 'התוקף של {{points}} נקודות מסתיים ב-{{date}}', wallet_expiring_hint: 'כדאי להשתמש בהן בהזמנה לפני כן.', wallet_more_title: 'עוד נקודות לארנק',
      wallet_claim_note: 'הסכום נכנס לארנק כנקודות', wallet_invite: 'הזמינו חבר', wallet_invite_note: 'שתפו את הקוד שלכם וקבלו נקודות', wallet_history: 'תנועות בארנק',
      wallet_filter_all: 'הכול', wallet_filter_added: 'התווספו', wallet_filter_spent: 'נוצלו', wallet_history_empty: 'עוד אין תנועות. נקודות שתקבלו ותשתמשו בהן יופיעו כאן.',
      wallet_added_empty: 'עוד לא התווספו נקודות.', wallet_spent_empty: 'עוד לא השתמשתם בנקודות.', wallet_show_older: 'תנועות קודמות', wallet_load_failed: 'הארנק לא נטען.',
      wallet_history_failed: 'התנועות לא נטענו.', wallet_try_again: 'נסו שוב', wallet_pending_order: 'יתווספו כשההזמנה תושלם', wallet_pending: 'עוד לא התווספו', wallet_cancelled: 'בוטל',
      wallet_kind_order_earned: 'נקודות על הזמנה {{order}}', wallet_kind_order_spent: 'שימוש בהזמנה {{order}}', wallet_kind_order_returned: 'הוחזרו מהזמנה {{order}} שבוטלה',
      wallet_kind_order_refunded: 'זיכוי על הזמנה {{order}}', wallet_kind_order_reversed: 'ירדו אחרי ההחזר על הזמנה {{order}}', wallet_kind_friend_reward: 'מתנה על הזמנת חבר',
      wallet_kind_invite_welcome: 'נקודות הצטרפות עם קוד של חבר', wallet_kind_signup: 'נקודות הצטרפות', wallet_kind_gift_card: 'מימוש כרטיס מתנה',
      wallet_kind_points_expired: 'נקודות שפג תוקפן'
    },
    claim_gift_card: {
      gift_cards_title: 'כרטיסי מתנה', gift_card_tab_add: 'מימוש כרטיס מתנה', gift_card_tab_mine: 'הכרטיסים שלי', gift_card_add_title: 'קיבלתם כרטיס מתנה?',
      gift_card_add_description: 'הוסיפו אותו לארנק ושלמו איתו על ההזמנות שלכם.', gift_card_number_or_code: 'מספר הכרטיס או קוד', gift_card_pin_label: 'קוד סודי, אם יש לכרטיס',
      gift_card_add_to_wallet: 'הוסיפו לארנק', gift_card_add_help: 'המספר והקוד הסודי מופיעים במייל של כרטיס המתנה. קוד שקיבלתם מאיתנו מזינים בלי קוד סודי.',
      gift_card_wallet_balance: 'יתרה בארנק', gift_card_points_added: 'נוספו {{points}} נקודות', gift_card_points_use: 'אפשר להשתמש בהן בתשלום של ההזמנה הבאה.',
      gift_card_start_order: 'להזמנה', gift_card_add_another: 'מימוש כרטיס נוסף', gift_card_try_again: 'נסו שוב', gift_card_load_more: 'טען עוד', gift_card_promo_name: 'כרטיס מתנה',
      gift_card_amount_name: 'כרטיס מתנה על {{amount}}', gift_card_added_line_number: 'מסתיים ב-{{code}}, נוסף ב-{{date}}', gift_card_added_line_code: '{{code}}, נוסף ב-{{date}}',
      gift_card_added_title: 'נוספו לארנק', gift_card_empty_title: 'עוד אין כרטיסי מתנה', gift_card_empty_description: 'כרטיסים שתוסיפו לארנק יופיעו כאן.', gift_card_name: 'כרטיס מתנה',
      gift_card_tag_for: 'עבור'
    }
  };
  var TOAST = [
    [/payment_url/, 'דף התשלום לא נפתח, ולא חויבתם. נסו שוב.'],
    [/^Unable to open the payment page/, 'דף התשלום לא נפתח. נסו שוב בעוד רגע.'],
    [/^Payment failed$/, 'התשלום לא עבר. נסו שוב.'],
    [/^An error occurred while processing your payment/, 'אירעה תקלה בתשלום. נסו שוב.'],
    [/^An error occurred while processing the request$/, 'אירעה תקלה בשליחת ההזמנה.'],
    [/^Checking order type availability/, 'בודקים זמינות. נסו שוב בעוד רגע.'],
    [/^(.+) is currently unavailable\.$/, '$1 לא זמין כרגע.'],
    [/^You.ve reached the maximum allowed quantity/, 'הגעתם לכמות המרבית.'],
    [/^Location permission is Disable/, 'אין גישה למיקום במכשיר.'],
    [/^Unable to check this location/, 'לא הצלחנו לבדוק את הכתובת. נסו שוב.'],   /* 28.12: תקלה אמיתית; "מחוץ לאזור" = MH Area */
    [/^Unable to load storefront for this location/, 'לא הצלחנו לעבור לכתובת הזאת. נסו שוב.'],
    [/^You.re Offline$/, 'אין חיבור לאינטרנט.'],
    [/^You.re back Online$/, 'החיבור לאינטרנט חזר.'],
    [/^Unable to refresh\. Please try again/, 'הרענון לא הצליח. נסו שוב.']
  ];
  function pack() { var b = S.getters.getBootSettings, p = b && b.language_client; return p && /[א-ת]/.test((p.generalMessages || {}).useCoupons || '') ? p : null; }   /* רק חבילה עברית */
  function toast(m) {   /* רץ מיד אחרי ש-Hyperzod שמרה את ההודעה ולפני שהיא מצוירת — האנגלית לא מהבהבת */
    try {
      if (m && !m.message && typeof m.text === 'string') { m.message = m.text; }
      if (!m || !m.message || !pack()) { return; }
      TOAST.some(function (x) { var a = x[0].exec(String(m.message)); if (!a) { return false; } m.message = x[1].replace('$1', a[1] || ''); st.toasts++; return true; });
    } catch (e) { st.errors++; }
  }
  function fill() {
    try {
      var p = pack(), g = p && p.generalMessages;
      if (!p) { return; }
      var add = {
        common: { save: 'חסכו', 'with': 'עם', freeDelivery: 'משלוח חינם', expiresIn: 'בתוקף עוד', share: 'שיתוף', linkCopied: 'הקישור הועתק', shareFailed: 'השיתוף לא הצליח. נסו שוב.' },
        generalMessages: { viewCoupons: g.useCoupons }
      };
      Object.keys(add).forEach(function (s) {
        if (!p[s]) { p[s] = {}; }
        Object.keys(add[s]).forEach(function (k) { if (!p[s][k]) { p[s][k] = add[s][k]; st.filled.push(s + '.' + k); } });
      });
      var L = (S.getters.getWalletSettings || {}).language;
      if (L) { Object.keys(WAL).forEach(function (s) { var G = L[s] || (L[s] = {}); Object.keys(WAL[s]).forEach(function (k) { if (!/[א-ת]/.test(G[k] || '')) { G[k] = WAL[s][k]; st.wallet++; } }); }); }
    } catch (e) { st.errors++; }
  }
  function hook() {
    try { S = document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { S = null; }
    if (!S) { return false; }
    S.subscribe(function (m) { if (m.type === 'setBootSettings') { fill(); } else if (m.type === 'setToast') { toast(m.payload); } });
    fill();
    return true;
  }
  try {
    if (!hook()) { t = setInterval(function () { if (hook() || ++n > 1200) { clearInterval(t); } }, 25); }
  } catch (e) { st.errors++; }
  window.MH_WORDS = { stats: function () { return st; } };
})();
/* mh-words-v1 */
})();


/* =========================================================
   MH StoreHead v1.0.0 | 2026-12-31
   ראש דף העסק ברגע הטעינה. Hyperzod מציירת אותו לפי תבנית הדף המשותפת (MerchantHomePage), ושם מסומנת הפריסה "default";
   הדפים של העסקים שלנו הם "logo-up" (הפריסה שמעוצבת ב-global-cdn.css, חלק 47). בלי זה רואים עד שנייה וחצי ראש דף אחר, ואז קפיצה.
   כאן מסמנים בתבנית שבזיכרון את "logo-up". לא נוגע בדף של עסק ולא באדמין. בדיקה: capture/open-31.12/opening.mjs, timeline.mjs
   ========================================================= */
(function () {
  if (window.__MH_STOREHEAD__) { return; }
  window.__MH_STOREHEAD__ = 1;
  var S, t, n = 0, st = { hooked: 0, set: 0, errors: 0 };
  function fix() {
    try {
      ((S.getters.getPages.merchantPage.data || {}).sections || []).forEach(function (s) {
        (s.type === 'CoverWithProfilePicture' ? s.attributes || [] : []).forEach(function (a) {
          var v = a.key === 'CoverWithProfile' && a.value && a.value.views;
          if (!v || !v.some(function (x) { return x.key === 'logo-up' && !x.is_active; })) { return; }
          v.forEach(function (x) { x.is_active = x.key === 'logo-up'; });
          st.set++;
        });
      });
    } catch (e) { st.errors++; }
  }
  function hook() {
    try { S = document.getElementById('app').__vue_app__.config.globalProperties.$store; } catch (e) { S = null; }
    if (!S) { return false; }
    S.subscribe(function (m) { if (m.type === 'setPageBuilderData') { fix(); } });
    st.hooked++;
    if (S.getters.getPages) { fix(); }
    return true;
  }
  if (!hook()) { t = setInterval(function () { if (hook() || ++n > 1200) { clearInterval(t); } }, 25); }
  window.MH_STOREHEAD = { stats: function () { return st; } };
})();
/* mh-storehead-v1 */

/* =========================================================
   MH JourneyExit v1.0.0 | 2027-01-01
   חלון "ייתכן שתאהבו גם" לפני התשלום, באפליקציה (גרסת Hyperzod מ-1.1.2027, בילד kzVsmUCA): החנות נשארת עכשיו חיה מתחת לדף התשלום,
   ולכן החלון שלה נשאר פתוח מעליו, עם "המשך לתשלום" שמסתובב בלי סוף (כך גם בלי הקוד שלנו). כאן: עברו לדף התשלום והחלון עדיין שם? הוא נסגר
   בכפתור הסגירה שלו. לא נוגע בסל, במוצרים או בתשלום. להסיר כש-Hyperzod יסגרו אותו בעצמם. בדיקה: capture/ssearch-1.1/pay.mjs
   ========================================================= */
(function () {
  if (window.__MH_JOURNEYEXIT__) { return; }
  window.__MH_JOURNEYEXIT__ = 1;
  var t, n = 0, st = { hooked: 0, closed: 0, errors: 0 };
  function close() {
    try {
      var x = document.querySelector('.checkout-journey .checkout-journey-sheet__close');
      if (x) { x.click(); st.closed++; }
    } catch (e) { st.errors++; }
  }
  function hook() {
    var R;
    try { R = document.getElementById('app').__vue_app__.config.globalProperties.$router; } catch (e) { R = null; }
    if (!R) { return false; }
    R.afterEach(function (to) { if (to.name === 'checkout') { setTimeout(close, 50); } });
    st.hooked++;
    return true;
  }
  if (!hook()) { t = setInterval(function () { if (hook() || ++n > 1200) { clearInterval(t); } }, 25); }
  window.MH_JOURNEYEXIT = { stats: function () { return st; } };
})();
/* mh-journeyexit-v1 */

}   /* סוף השומר מטעינה כפולה (window.__MH_FOOTER__) — בראש הקובץ */
