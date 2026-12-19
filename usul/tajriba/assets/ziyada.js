/* ===== إضافات «ثلاثة الأصول» المنقولة من «أرِحنا بها» =====
   يُحمَّل قبل app.js، فيبني ما يضيفه قبل أن يرتّب app.js الأسطر، ولا يغيّر شيئًا قائمًا.
   البحث، وشارك هذه المسألة، واسم الدرس التالي، ودروس ذات صلة، وورقة العمل، وبطاقة المقارنة، وعدّادات خفية */
(function () {
  var D = window.ZD; if (!D) return;
  var body = document.body, H = document.documentElement;
  var BASE = H.getAttribute('data-base') || './';
  var N = +body.getAttribute('data-lesson') || 0;
  var AD = function (s) { return String(s).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var LES = {}; D.L.forEach(function (e) { LES[e.n] = e; });
  var ORD = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر'];
  var lessonUrl = function (n) { return BASE + 'd' + n + '/'; };
  var absUrl = function (n) { return new URL(lessonUrl(n), location.href).href; };

  // عدّادات خفية في GoatCounter (hameed9507)، لا تعمل في نسخة التجربة ولا من ملف محلي
  function GC(p, t) {
    try { if (location.protocol !== 'file:' && !/\/tajriba\//.test(location.pathname) && window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: p, title: t, event: true }); } catch (_) {}
  }
  function doShare(msg) {
    if (navigator.share) navigator.share({ text: msg }).catch(function () {});
    else window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  }

  var I = {
    lens: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    sh: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5"/></svg>',
    go: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 6 8.5 12l6 6"/></svg>',
    dn: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    pr: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/></svg>'
  };

  /* ========== ١ البحث ========== */
  var DIA = /[ً-ٰ۟ـۖ-ۭ]/;
  function nmap(s) {
    var o = '', m = [];
    for (var i = 0; i < s.length; i++) {
      var c = s[i], r = c;
      if (DIA.test(c)) r = '';
      else if (c === 'أ' || c === 'إ' || c === 'آ' || c === 'ٱ') r = 'ا';
      else if (c === 'ؤ') r = 'و';
      else if (c === 'ئ' || c === 'ى') r = 'ي';
      else if (c === 'ء') r = '';
      else if (c === 'ة') r = 'ه';
      else if (!/[ء-ي0-9a-zA-Z]/.test(c)) r = ' ';
      if (r) { o += r; m.push(i); }
    }
    return { s: o, m: m };
  }
  var nz = function (s) { return nmap(s).s; };
  var STOP = {};
  'في من على عن الي ما ماذا ماهو ماهي هل متى وش ايش انا وانا انت هو هي او ثم مع لا لم لن قد اذا ان اني يا لو كان ابي ابغى كيف كم اللي الذي التي هذا هذه'.split(' ').forEach(function (w) { STOP[w] = 1; });
  function toks(s) { return nz(s).split(/\s+/).filter(Boolean); }
  function core(q) {
    if (q.length >= 5 && /^(وال|بال|فال|كال|لل)/.test(q)) return q.slice(3);
    if (q.length >= 4 && q.slice(0, 2) === 'ال') return q.slice(2);
    return q;
  }
  function stem(q) { return q.length >= 4 && /ت$/.test(q) && !/ات$/.test(q) ? q.slice(0, -1) : ''; }
  var itemText = function (e, k) { var i = +k.slice(1) - 1; return k[0] === 's' ? e.S[i] : e.C[i]; };
  // الكلمة المشددة في النص (مثل «قدّر») فعل في الغالب، فلا تطابق كلمة البحث المعرّفة («القدر») إذا جاءت مجرّدة
  function shd(s) { var o = {}; s.split(/\s+/).forEach(function (w) { if (/\u0651/.test(w)) toks(w).forEach(function (t) { o[t] = 1; }); }); return o; }
  var ROWS = [];
  D.L.forEach(function (e) {
    e.S.forEach(function (x, i) { ROWS.push({ n: e.n, k: 's' + (i + 1), w: toks(x[0] + ' ' + x[1]), tw: toks(x[0]), sh: shd(x[0] + ' ' + x[1]) }); });
    e.C.forEach(function (x, i) { ROWS.push({ n: e.n, k: 'c' + (i + 1), w: toks(x[0] + ' ' + x[1]), sh: shd(x[0] + ' ' + x[1]) }); });
  });
  ROWS.forEach(function (r) {
    var e = D.L[r.n - 1], x = itemText(e, r.k), t = toks(x[0]);
    while (t.length && STOP[t[0]]) t.shift();
    r.ht = t.map(core);
  });
  var PH = [];
  D.P.forEach(function (p) { p[0].forEach(function (ph) { PH.push({ w: toks(ph).filter(function (x) { return !STOP[x]; }), tg: p[1] }); }); });
  function phraseHits(qw) {
    var best = null, bestN = 0;
    PH.forEach(function (p) {
      var ok = p.w.length && p.w.every(function (pw) {
        return qw.some(function (q, qi) { return q === pw || core(q) === core(pw) || (qi === qw.length - 1 && q.length >= 2 && pw.indexOf(q) === 0); });
      });
      if (ok && p.w.length > bestN) { best = p; bestN = p.w.length; }
    });
    return best ? best.tg : [];
  }
  var PRE = ['', 'ال', 'و', 'ف', 'ب', 'ل', 'وال', 'بال', 'فال', 'كال', 'لل'];
  function starts(t, c) { return PRE.some(function (p) { return t.slice(0, p.length) === p && t.slice(p.length, p.length + c.length) === c && t.length - p.length >= c.length; }); }
  function quality(t, q) {
    var c = core(q), st = stem(q);
    if (t === q || t === c) return 1.2;
    if (c.length >= 3 && starts(t, c)) return 1;
    if (c.length < 3 && (t === 'ال' + c || t === 'و' + c)) return 1;
    if (st && st.length >= 3 && starts(t, core(st))) return .6;
    return 0;
  }
  function search(q) {
    var all = toks(q), qs = all.filter(function (x) { return !STOP[x]; });
    if (!qs.length) qs = all;
    var pins = phraseHits(all.filter(function (x) { return !STOP[x]; })), seen = {}, pinned = [];
    pins.forEach(function (tg) { var key = tg[0] + ':' + tg[1]; if (!seen[key]) { seen[key] = 1; pinned.push(tg); } });
    var Q = ROWS.map(function (r) { return qs.map(function (x) { return r.w.reduce(function (m, t) { return (r.sh[t] && t === core(x) && x !== t) ? m : Math.max(m, quality(t, x)); }, 0); }); });
    var strong = qs.map(function (x, j) { return Q.some(function (v) { return v[j] >= 1; }); });
    Q.forEach(function (v) { v.forEach(function (x, j) { if (strong[j] && x < 1) v[j] = 0; else if (!strong[j] && x) v[j] = 1; }); });
    var df = qs.map(function (x, j) { var d = 0; Q.forEach(function (v) { if (v[j]) d++; }); return d; });
    var live = qs.map(function (x, j) { return df[j] > 0; }), nLive = live.filter(Boolean).length;
    var use = qs.map(function (x, j) { return live[j] && !(nLive > 1 && df[j] > ROWS.length * .12); });
    if (!use.some(Boolean)) use = live;
    var idf = df.map(function (d) { return Math.log(1 + ROWS.length / (1 + d)); });
    var res = [];
    ROWS.forEach(function (r, i) {
      if (seen[r.n + ':' + r.k]) return;
      var sc = 0, hit = 0;
      Q[i].forEach(function (v, j) { if (v && use[j]) { sc += v * idf[j]; hit++; } });
      if (sc) res.push({ r: r, sc: sc / Math.sqrt(r.w.length + 6), hit: hit });
    });
    var mx = res.reduce(function (a, x) { return Math.max(a, x.hit); }, 0);
    if (mx >= 1) res = res.filter(function (x) { return x.hit === mx; });
    // الدرس الذي يحمل عنوانُ أحد بنود مراجعته كلماتِ البحث هو درس المسألة، فيُقدَّم (ملاحظة ١٢ ديسمبر)
    var topic = {};
    if (use.some(Boolean) && !STOP[qs[0]]) ROWS.forEach(function (r) { if (r.tw && qs.every(function (x, j) { return !use[j] || r.tw.some(function (t) { return quality(t, x) >= 1 && !(r.sh[t] && t === core(x) && x !== t); }); })) topic[r.n] = 1; });
    res.sort(function (a, b) { return (topic[b.r.n] ? 1 : 0) - (topic[a.r.n] ? 1 : 0) || b.sc - a.sc || a.r.n - b.r.n; });
    return { pinned: pinned, rows: res.map(function (x) { return [x.r.n, x.r.k]; }), qs: qs.filter(function (x, j) { return use[j]; }) };
  }
  // أسئلة التعريف: «ما معنى / وش معنى / ما هو / تعريف» تُحذف، ويتقدم البند الذي فيه تعريف المصطلح كما اعتمده حميد (١٢ ديسمبر)
  // ١٢ ديسمبر (الجولة الثانية): صيغ حميد الدارجة، ومنها المتصلة «ماهو/ماهي» و«ما المقصود بـ»
  var DEFP = [['ما', 'معني'], ['وش', 'معني'], ['ايش', 'معني'], ['معني'], ['ما', 'هو'], ['ما', 'هي'], ['ماهو'], ['ماهي'], ['وش', 'يعني'], ['ايش', 'يعني'], ['وش', 'هو'], ['وش', 'هي'], ['ايش', 'هو'], ['ايش', 'هي'], ['عرف', 'لي'], ['عرفني', 'ب'], ['ما', 'المقصود', 'ب'], ['ما', 'المقصود'], ['وش', 'المقصود', 'ب'], ['وش', 'المقصود'], ['المقصود', 'ب'], ['المقصود'], ['وش', 'معناه'], ['وش', 'معناها'], ['ايش', 'معناه'], ['ايش', 'معناها'], ['ما', 'معناه'], ['ما', 'معناها'], ['ما', 'تعريف'], ['تعريف']];
  // وتأتي «وش معناه / وش معناها» بعد الكلمة أيضًا: «التوحيد وش معناه»
  var DEFS = [['وش', 'معناه'], ['وش', 'معناها'], ['ايش', 'معناه'], ['ايش', 'معناها'], ['ما', 'معناه'], ['ما', 'معناها'], ['وش', 'يعني'], ['ايش', 'يعني'], ['يعني', 'ايش'], ['يعني', 'وش'], ['معناه'], ['معناها']];
  var DEFT = {}; (D.DF || []).forEach(function (d) { d[0].forEach(function (t) { DEFT[t] = d[1]; }); });
  function defq(q) {
    var t = toks(q), n = 0, rest;
    DEFP.forEach(function (p) { if (!n && p.every(function (w, i) { return t[i] === w; })) n = p.length; });
    if (n) rest = t.slice(n);
    else {
      DEFS.forEach(function (p) { if (!n && t.length > p.length && p.every(function (w, i) { return t[t.length - p.length + i] === w; })) n = p.length; });
      if (n) rest = t.slice(0, t.length - n);
      // المصطلح المعتمد وحده («العبادة») يتقدّم تعريفه
      else if (t.length === 1 && (DEFT[core(t[0])] || DEFT[t[0]])) rest = t;
      else return null;
    }
    // «بالتوحيد» بعد «ما المقصود»
    if (rest.length === 1 && /^ب/.test(rest[0]) && !(DEFT[core(rest[0])] || DEFT[rest[0]])) { var nb = rest[0].slice(1); if (DEFT[core(nb)] || DEFT[nb]) rest = [nb]; }
    return { rest: rest, def: rest.length === 1 ? (DEFT[core(rest[0])] || DEFT[rest[0]] || null) : null };
  }
  // سؤال عن عنوان بند («ما أركان الإسلام»، «كم مراتب الدين»): البند الذي عنوانه السؤالُ نفسه يتقدّم (١٢ ديسمبر)
  var QW = { 'ما': 1, 'ماهي': 1, 'ماهو': 1, 'كم': 1, 'وش': 1, 'ايش': 1, 'ماذا': 1, 'هل': 1 };
  function head(q, r) {
    var t = toks(q); if (!QW[t[0]] || r.pinned.length) return r;
    var c = t.filter(function (x) { return !STOP[x] && x !== 'ماهي' && x !== 'ماهو'; }).map(core); if (c.length < 2) return r;
    var top = [], rest = [];
    r.rows.forEach(function (x) {
      var row = ROWS.filter(function (y) { return y.n === x[0] && y.k === x[1]; })[0];
      (row && c.every(function (w, i) { return row.ht[i] === w; }) ? top : rest).push(x);
    });
    if (top.length) r.rows = top.concat(rest);
    return r;
  }
  function find(q) {
    var r = search(q); if (r.pinned.length) return r;
    var d = defq(q); if (!d) return head(q, r);
    if (!d.rest.length) return { pinned: [], rows: [], qs: [], ask: 1 };
    var r2 = search(d.rest.join(' ')); if (r2.pinned.length) return head(q, r2);
    if (d.def) r2.def = d.def;
    return d.def ? r2 : head(q, r2);
  }
  var GT = '(?:<[^>]+>)*', GP = [['لا', 'إله'], ['إلا', 'الله'], ['رسول', 'الله'], ['عز', 'وجل'], ['رضي', 'الله'], ['الله', 'عنه'], ['الله', 'تعالى'], ['لا', 'يقدرون'], ['أمر', 'غائب'], ['في', 'غير'], ['غير', 'الإثم'], ['وبالحي', 'الحاضر'], ['في', 'أمر'], ['الحاضر', 'القادر'], ['على', 'مباشرته'], ['أو', 'بالأحياء'], ['أو', 'بهم'], ['على', 'أمر'], ['غير', 'الحاضرين'], ['بالحي', 'الحاضر'], ['على', 'الإثم'], ['الإثم', 'حرام'], ['غير', 'إثم']].map(function (p) { return new RegExp('(' + p[0] + GT + ') (' + GT + p[1] + ')', 'g'); });
  function glue(h) {
    GP.forEach(function (r) { h = h.replace(r, '$1 $2'); });
    h = h.replace(/ ((?:<[^>]+>)*ﷺ)/g, ' $1');
    h = h.replace(/﴿[^﴾]*﴾؟?/g, function (m) { return '<span style="display:inline-block">' + m + '</span>'; });
    var i = h.lastIndexOf(' '); if (i > 0 && h.slice(i).replace(/<[^>]+>/g, '').length < 14) h = h.slice(0, i) + ' ' + h.slice(i + 1);
    return h;
  }
  function hl(text, qs) {
    var M0 = nmap(text), R = [];
    qs.forEach(function (q) {
      [core(q), stem(q) && core(stem(q))].forEach(function (c, j) {
        if (!c || c.length < 2 || (j && c.length < 3)) return;
        var i = -1;
        while ((i = M0.s.indexOf(c, i + 1)) > -1) {
          var ws = M0.s.lastIndexOf(' ', i - 1) + 1, pre = M0.s.slice(ws, i);
          if (PRE.indexOf(pre) < 0 || (c.length < 3 && pre !== '' && pre !== 'ال' && pre !== 'و')) continue;
          var a = M0.m[i], b = M0.m[i + c.length - 1] + 1;
          while (b < text.length && DIA.test(text[b])) b++;
          R.push([a, b]);
        }
      });
    });
    R.sort(function (x, y) { return x[0] - y[0]; });
    var M = []; R.forEach(function (x) { var l = M[M.length - 1]; if (l && x[0] <= l[1]) l[1] = Math.max(l[1], x[1]); else M.push(x.slice()); });
    var o = '', p = 0;
    M.forEach(function (x) { o += esc(text.slice(p, x[0])) + '<mark>' + esc(text.slice(x[0], x[1])) + '</mark>'; p = x[1]; });
    return o + esc(text.slice(p));
  }
  // بطاقة واحدة لكل درس، فيها ما وُجد من بنوده
  function cards(list, qs, keep) {
    var G = [], at = {};
    list.forEach(function (x) { var g = at[x[0]]; if (!g) { g = at[x[0]] = { n: x[0], ks: [] }; G.push(g); } if (g.ks.length < 3) g.ks.push(x[1]); });
    return G.map(function (g) {
      var e = LES[g.n], url = lessonUrl(g.n);
      // بنود «من المراجعة» أولًا ثم «تذكّر»، ويبقى ترتيب الصلة داخل كل نوع
      if (!keep) g.ks = g.ks.filter(function (k) { return k[0] !== 'c'; }).concat(g.ks.filter(function (k) { return k[0] === 'c'; }));
      // الزر يفتح أول بند معروض بعد الترتيب (ملاحظة ١٢ ديسمبر)
      var best = g.ks[0];
      return '<article class="sx-c"><div class="sx-h"><b>' + AD(e.n) + '</b><span><strong>' + esc(e.t) + '</strong><small>الدرس ' + ORD[e.n - 1] + '</small></span></div>' +
        g.ks.map(function (k) {
          var x = itemText(e, k), isC = k[0] === 'c';
          return '<div class="sx-i"><span class="sx-tag">' + (isC ? 'تذكّر' : 'من المراجعة') + '</span>' +
            '<p class="sx-t">' + glue(isC ? '<b>' + hl(x[0], qs) + '</b> ' + hl(x[1], qs) : '<b>' + hl(x[0], qs) + '</b>' + (/[؟?!:.،]$/.test(x[0]) ? ' ' : '، ') + hl(x[1], qs)) + '</p></div>';
        }).join('') +
        '<div class="sx-a"><a class="sx-w" href="' + url + '#' + best + '" data-n="' + e.n + '" data-k="' + best + '">افتح الدرس على هذه المسألة</a></div></article>';
    }).join('');
  }
  // نتيجة «من الشرح»: نقلا الشيخ كما هما في الدرس، والزر يفتح موضعهما
  function xcard(x, qs) {
    var e = LES[x.n], src = x.it[0].src, same = x.it.every(function (p) { return p.src === src; });
    return '<article class="sx-c"><div class="sx-h"><b>' + AD(e.n) + '</b><span><strong>' + esc(e.t) + '</strong><small>الدرس ' + ORD[e.n - 1] + '</small></span></div>' +
      '<div class="sx-i"><span class="sx-tag">من الشرح</span>' + x.it.map(function (p) {
        return '<p class="sx-t">' + glue('<b>' + esc(p.lab) + '</b> ' + hl(p.q, qs)) + '</p>' + (same ? '' : '<p class="sx-s">' + esc(p.src) + '</p>');
      }).join('') + (same ? '<p class="sx-s">' + esc(src) + '</p>' : '') + '</div>' +
      '<div class="sx-a"><a class="sx-w" href="' + lessonUrl(x.n) + '#' + x.id + '" data-n="' + x.n + '" data-k="' + x.id + '">افتح الدرس على هذا الموضع</a></div></article>';
  }
  // تمييز العدد: من ٣ إلى ١٠ جمع مجرور، ومن ١١ فما فوق مفرد منصوب
  function words(n) { return n === 1 ? 'درس واحد' : n === 2 ? 'درسان' : n <= 10 ? AD(n) + ' دروس' : AD(n) + ' درسًا'; }

  var top = document.querySelector('.top'), box = null;
  if (top) {
    var sb = document.createElement('button');
    sb.type = 'button'; sb.className = 'zsx'; sb.setAttribute('aria-label', 'ابحث في الدروس'); sb.title = 'ابحث في الدروس';
    sb.setAttribute('aria-expanded', 'false'); sb.setAttribute('aria-controls', 'sx'); sb.innerHTML = I.lens;
    top.appendChild(sb);
    var mv = function () { setTimeout(function () { var th = top.querySelector('.thm'); if (th) top.insertBefore(sb, th); }, 0); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mv); else mv();
    box = document.createElement('div');
    box.className = 'sx'; box.id = 'sx'; box.hidden = true;
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'ابحث في الدروس');
    box.innerHTML = '<div class="sx-bar"><label class="sx-f">' + I.lens + '<input id="sxq" type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="اكتب سؤالك بكلماتك" aria-label="اكتب سؤالك"><button class="sx-clr" type="button" aria-label="امسح ما كتبت" hidden>' + I.x + '</button></label><button class="sx-x" type="button" data-sxclose>' + I.x + 'إغلاق</button></div>' +
      '<div class="sx-body"><p class="sx-hint" id="sxhint">اكتب ما تريد كما تقوله، مثل: وش معنى لا إله إلا الله، أو كيف أعرف ربي</p><p class="sx-n" id="sxn" aria-live="polite"></p><div id="sxr"></div></div>';
    body.appendChild(box);
    var inp = box.querySelector('#sxq'), out = box.querySelector('#sxr'), cnt = box.querySelector('#sxn'), hint = box.querySelector('#sxhint'), clr = box.querySelector('.sx-clr');
    var sy = 0, last = null, tm = 0;
    var run = function () {
      var q = inp.value.trim(); clr.hidden = !inp.value;
      if (nz(q).replace(/\s/g, '').length < 2) { out.innerHTML = ''; cnt.textContent = ''; hint.hidden = false; return; }
      hint.hidden = true;
      var r = find(q), h = '', groups = {};
      if (r.ask) { out.innerHTML = '<p class="sx-none">اكتب الكلمة التي تريد معناها،<br>مثل: ما معنى التوحيد</p>'; cnt.textContent = ''; return; }
      if (r.def) {
        var dl = Array.isArray(r.def) ? r.def : null, dx = dl ? null : D.X[r.def.slice(2)], dk = {};
        if (dl) dl.forEach(function (x) { dk[x[0] + x[1]] = 1; groups[x[0]] = 1; }); else groups[dx.n] = 1;
        var more = r.rows.filter(function (x) { return !dk[x[0] + x[1]]; });
        more.forEach(function (x) { groups[x[0]] = 1; });
        h = '<p class="sx-lab">تعريف المصطلح</p>' + (dl ? cards(dl, r.qs, 1) : xcard(dx, r.qs));
        if (more.length) h += '<p class="sx-lab">مواضع أخرى ورد فيها هذا المصطلح</p>' + cards(more, r.qs);
        out.innerHTML = h; cnt.textContent = words(Object.keys(groups).length); return;
      }
      // إذا وافق السؤال عبارة دارجة معتمدة اكتُفي بنتائجها، فلا تظهر دروس بعيدة لاشتراك كلمة واحدة
      (r.pinned.length ? r.pinned : r.rows).forEach(function (x) { groups[x[0]] = 1; });
      var n = Object.keys(groups).length;
      if (r.pinned.length) h += '<p class="sx-lab">الأقرب لسؤالك</p>' + cards(r.pinned, r.qs);
      var rest = r.pinned.length ? [] : r.rows;
      if (rest.length) { if (r.pinned.length) h += '<p class="sx-lab">دروس أخرى فيها كلماتك</p>'; h += cards(rest, r.qs); }
      if (!n) h = '<p class="sx-none">لم أجد هذه الكلمات في مراجعة الدروس.<br>جرّب كلمة أخرى، أو اكتب السؤال باختصار</p>';
      out.innerHTML = h; cnt.textContent = n ? words(n) : '';
    };
    var open = function (back) {
      last = document.activeElement; sy = scrollY;
      box.hidden = false; body.style.overflow = 'hidden'; sb.setAttribute('aria-expanded', 'true');
      if (!back) { inp.focus(); GC('bahth/fath', 'فتح البحث'); }
    };
    // يبقى البحث عند الرجوع من نتيجة، ولا يُمسح إلا إذا أغلقه المستخدم بنفسه (ملاحظة ١٢ ديسمبر)
    var bd = box, keep = null, SK = 'usul-sx';
    var forget = function () { keep = null; try { sessionStorage.removeItem(SK); } catch (_) {} };
    var hide = function () {
      clearTimeout(tm); box.hidden = true; body.style.overflow = ''; scrollTo(0, sy); sb.setAttribute('aria-expanded', 'false');
    };
    var back = function (k) {
      open(1); inp.value = k.q; run();
      requestAnimationFrame(function () { bd.scrollTop = k.y || 0; });
    };
    var close = function () {
      forget(); inp.value = ''; run(); hide();
      if (last && last.focus) last.focus({ preventScroll: true });
    };
    sb.addEventListener('click', function () { open(); });
    box.querySelector('[data-sxclose]').addEventListener('click', close);
    addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !box.hidden) close(); });
    clr.addEventListener('click', function (ev) { ev.preventDefault(); inp.value = ''; run(); inp.focus(); });
    inp.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(run, 120); });
    inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { clearTimeout(tm); run(); inp.blur(); } });
    out.addEventListener('click', function (ev) {
      var a = ev.target.closest('a[data-n]'); if (!a) return;
      GC('bahth/natija/d' + a.dataset.n, 'نتيجة بحث');
      var st = { p: location.pathname, q: inp.value, y: bd.scrollTop };
      if (+a.dataset.n !== N) { try { sessionStorage.setItem(SK, JSON.stringify(st)); } catch (_) {} return; }
      ev.preventDefault(); keep = st; try { history.pushState({ zsx: 1 }, ''); } catch (_) {}
      hide(); hit(a.dataset.k);
    });
    addEventListener('popstate', function (ev) {
      if (keep && box.hidden && !(ev.state && ev.state.zsx)) { var k = keep; keep = null; back(k); }
    });
    try {
      var nv = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      var ss = JSON.parse(sessionStorage.getItem(SK) || 'null');
      if (nv && nv.type === 'back_forward' && ss && ss.p === location.pathname && ss.q) back(ss);
    } catch (_) {}
    window.ZSX = { open: open, run: function (q) { open(); inp.value = q; run(); } };
  }

  if (!N || !LES[N]) return;
  var E = LES[N];

  /* ========== ٢ شارك هذه المسألة ========== */
  var msg = function (text, k) {
    return 'من درس «' + E.t + '» في «ثلاثة الأصول»:\n\n' + text + '\n\nالتفصيل ومصدره في الدرس:\n' + absUrl(N) + '#' + k;
  };
  [].forEach.call(document.querySelectorAll('.sum-r>li'), function (li, i) {
    var k = 's' + (i + 1), x = E.S[i]; li.id = k; if (!x) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'zsh'; b.innerHTML = I.sh;
    b.setAttribute('aria-label', 'شارك هذه المسألة'); b.title = 'شارك هذه المسألة';
    b.addEventListener('click', function () { doShare(msg(x[0] + '\n' + x[1], k)); GC('musharaka/d' + N + '/' + k, 'مشاركة مسألة: ' + E.t); });
    li.appendChild(b);
  });
  [].forEach.call(document.querySelectorAll('#muraja .card'), function (c, i) {
    var k = 'c' + (i + 1), x = E.C[i]; c.id = k; if (!x) return;
    var ans = c.querySelector('.ans'); if (!ans) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'zshc';
    b.innerHTML = I.sh + '<span>شارك السؤال والجواب</span>';
    b.addEventListener('click', function () { doShare(msg('س: ' + x[0] + '\nج: ' + x[1], k)); GC('musharaka/d' + N + '/' + k, 'مشاركة تذكّر: ' + E.t); });
    ans.appendChild(b);
  });
  // فتح الدرس على بند بعينه: #s3 بند من المراجعة، #c2 بطاقة «تذكّر» وجوابها ظاهر
  function hit(k) {
    var el = document.getElementById(k); if (!el) return;
    var det = el.closest('details'); if (det) det.open = true;
    if (/^c\d/.test(k)) {
      el.classList.add('open');
      if (body.classList.contains('present')) { var all = [].slice.call(document.querySelectorAll('#muraja .card')), want = all.indexOf(el), cur = all.indexOf(document.querySelector('#muraja .card.cur')), nx = document.getElementById('pnext'), pv = document.getElementById('pprev'); var g = 20; while (cur !== want && g--) { (cur < want ? nx : pv).click(); cur = all.indexOf(document.querySelector('#muraja .card.cur')); } el.classList.add('open'); }
    }
    el.classList.remove('zhit'); void el.offsetWidth; el.classList.add('zhit');
    setTimeout(function () {
      var bar = document.querySelector('.steps'), off = (bar ? bar.offsetHeight : 0) + 40;
      scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + pageYOffset - off), behavior: 'smooth' });
    }, 250);
    setTimeout(function () { el.classList.remove('zhit'); }, 4200);
  }
  var h0 = location.hash.slice(1);
  if (/^([sc]\d+|ibada)$/.test(h0)) addEventListener('load', function () { setTimeout(function () { hit(h0); }, 150); });
  addEventListener('hashchange', function () { var h = location.hash.slice(1); if (/^([sc]\d+|ibada)$/.test(h)) hit(h); });

  /* ========== ٤ اسم الدرس التالي بلفظه في الموقع ========== */
  if (body.getAttribute('data-next') && !body.getAttribute('data-next-label') && LES[N + 1]) body.setAttribute('data-next-label', 'الدرس التالي: ' + LES[N + 1].t);

  /* ========== ٦ ورقة العمل ========== */
  var tools = document.querySelector('.tools');
  if (tools) {
    var w = document.createElement('a'); w.className = 'chip hide-p zwq'; w.href = 'waraqa/'; w.innerHTML = I.pr + 'ورقة عمل';
    w.addEventListener('click', function () { GC('waraqa/d' + N, 'فتح ورقة عمل: ' + E.t); });
    tools.appendChild(w);
  }

  /* ========== ٧ بطاقة المقارنة (مرة واحدة في آخر شرح درس الإحسان) ========== */
  var F = D.F, sharh = document.getElementById('sharh');
  if (F && F.n === N && sharh) {
    // آخر كلمتين لا تفترقان، فلا تبقى كلمة وحدها في سطر
    var g2 = function (t) { if (t.length <= 22) return t.replace(/ /g, '\u00A0'); var i = t.lastIndexOf(' '); return i > 0 && t.length - i <= 12 ? t.slice(0, i) + '\u00A0' + t.slice(i + 1) : t; };
    var pg = function (c) { return 'ص ' + AD(c.p) + (c.p2 ? ' و' + AD(c.p2) : '') + (c.tkp && c.tkp !== c.p ? '، والتخريج ص ' + AD(c.tkp) : ''); };
    // الدليل في سطر واحد: النص ثم التخريج برقمه. واسم الحديث (nq) بلا علامتي تنصيص لأنه ليس لفظًا منقولًا
    var dal = function (c) {
      return '<span class="zq zone"><span class="zseg">' + (c.nq ? '' : '«') + esc(c.q) + (c.nq ? '' : '»') + '،</span> <span class="zseg">' + esc(c.tk) + '</span></span>' +
        '<span class="zp">' + pg(c) + '</span>';
    };
    var cell = function (c) {
      if (c.tk) return dal(c);
      return '<span class="zq">' + (c.q.indexOf('|') >= 0 ? c.q.split('|').map(function (x, i, a) { return '<span class="zseg">' + (i ? '' : '«') + esc(x) + (i === a.length - 1 ? '»' : '') + '</span>'; }).join(' ') : '«' + esc(g2(c.q)) + '»') + (c.matn ? '<span class="zmt">من نص المتن</span>' : '') + (c.cut ? '<span class="zcut">مختصر</span>' : '') + '</span>' +
        '<span class="zp">' + pg(c) + '</span>' +
        // دليل على ما في الخانة (كدليل العدد خمسة) يأتي تحتها بفاصل
        (c.d ? '<span class="zsub"><span class="zsl">ودليل العدد</span>' + dal(c.d) + '</span>' : '');
    };
    var same = function (x, y) { return x && y && x.q === y.q && x.tk === y.tk && x.p === y.p; };
    // صف خلاياه كلها واحدة: في الجوال يأتي مرة واحدة تحت المراتب، لا مكررًا في كل مرتبة
    var whole = function (r) { return r[1].every(function (c) { return same(c, r[1][0]); }); };
    var t = '<table class="zft"><thead><tr><td></td>' + F.cols.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
      F.rows.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + r[1].map(function (c, j) {
        // خليتان متتاليتان بالنص نفسه تُدمجان في خلية واحدة، فيأتي السطر كاملًا دون تكرار
        var p = r[1][j - 1];
        if (same(p, c)) return '';
        var n = 1; while (same(c, r[1][j + n])) n++;
        return '<td' + (n > 1 ? ' colspan="' + n + '" class="zspan"' : '') + '>' + cell(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    var m = '<div class="zfm">' + F.cols.map(function (c, j) {
      return '<section><h4>' + c + '</h4><dl>' + F.rows.filter(function (r) { return !whole(r); }).map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + cell(r[1][j]) + '</dd></div>'; }).join('') + '</dl></section>';
    }).join('') + F.rows.filter(whole).map(function (r) {
      return '<section class="zall"><h4>' + (r[2] || r[0]) + '</h4><div class="zalld">' + cell(r[1][0]) + '</div></section>';
    }).join('') + '</div>';
    var d = document.createElement('details'); d.className = 'zfarq'; d.id = 'maratib';
    d.innerHTML = '<summary><span style="flex:1"><strong>' + F.t + '</strong><small>«' + F.sub + '» ص ' + AD(F.subp) + '</small></span><span class="zfa"><span class="zo">افتح المقارنة</span><span class="zc">أغلق</span>' + I.dn + '</span></summary>' +
      '<div class="zfb">' + t + m + '<p class="zfsrc">النصوص بلفظ «شرح ثلاثة الأصول» للشيخ ابن&nbsp;عثيمين، دار&nbsp;الثريا، وأرقام الصفحات منه، أما أرقام الأحاديث فمن&nbsp;الصحيحين</p></div>';
    d.addEventListener('toggle', function () { if (d.open) GC('muqarana/d' + N, 'فتح بطاقة المقارنة'); });
    sharh.appendChild(d);
  }

  /* ========== ٥ دروس ذات صلة ========== */
  /* حُذفت من صفحات الدروس ١٩ ديسمبر ٢٠٢٦ حتى لا يقفز المبتدئ بين الدروس، ويبقى زر الدرس التالي */
  var rel = [], foot = document.querySelector('.foot');
  if (rel.length && foot) {
    var s = document.createElement('section'); s.className = 'zrel zw'; s.setAttribute('aria-label', 'دروس ذات صلة');
    s.innerHTML = '<h2 class="zrelh"><i></i>دروس ذات صلة</h2><div class="zrelg">' + rel.map(function (n, i) {
      var e = LES[n];
      return '<a class="zrc" style="--i:' + i + '" href="' + lessonUrl(n) + '" data-rel="' + n + '"><b>' + AD(n) + '</b><span><strong>' + esc(e.t) + '</strong>' + (e.s ? '<em>' + esc(e.s) + '</em>' : '') + '</span><span class="zgo">افتح الدرس' + I.go + '</span></a>';
    }).join('') + '</div>';
    s.addEventListener('click', function (ev) { var a = ev.target.closest('[data-rel]'); if (a) GC('sila/d' + N + '/d' + a.dataset.rel, 'درس ذو صلة'); });
    foot.parentNode.insertBefore(s, foot);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { s.classList.add('in'); io.disconnect(); } }); }, { threshold: .2 });
      io.observe(s);
    } else s.classList.add('in');
  }
})();
