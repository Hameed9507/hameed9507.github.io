/* خطب الجمعة: ملف واحد لصفحة الخطب (الحامل وأوراقه وقائمة «جميع الخطب»)
   لإضافة خطبة: سطر في أول KHUTAB، ومجلد /khutab/<slug>/ فيه صفحة القراءة وملف <slug>.pdf نسخة الجوال
   مثال السطر: {slug:'...', title:'...', topic:'iman أو usra أو akhlaq أو mawasim', min:12, k:'كلمات للبحث'}
   القسم مخفي في الموقع المنشور ما دامت KHUTAB فارغة. والعينة تظهر في نسخة التجربة وحدها */
(function () {
  var KHUTAB = [
    {"slug": "risalat-walad", "title": "رسالة من ولد إلى والده", "topic": "usra", "min": 14, "k": "أب والد ولد ابن بنت أبناء تربية فجر دخان تدخين جوال غضب زوجة أم عمرة بر الوالدين غربة"},
    {"slug": "hatta-takuna-saida", "title": "حتى تكون سعيدًا", "topic": "iman", "min": 15, "k": "سعادة طمأنينة هم حزن قلق ضيق قناعة صبر رضا مقارنة ديون صلاة قرآن"},
    {"slug": "muharramat", "title": "محرمات استهان بها كثير من الناس", "topic": "akhlaq", "min": 15, "k": "محرمات ذنوب معاصي تمائم عرافين أبراج غش مجاهرة أذى فخر أنساب طلاق كلاب توبة طمأنينة الصلاة"},
    {"slug": "madakhil-alshaytan", "title": "مداخل الشيطان وحصون المؤمن", "topic": "iman", "min": 14, "k": "شيطان إبليس وسوسة شبهات شهوات غضب تسويف أذكار تحصين معوذات رؤيا"},
    {"slug": "hamasat-lilshabab", "title": "همسات للشباب", "topic": "usra", "min": 14, "k": "شباب أبناء والدين بر صلاة أصحاب جوال نظر زواج تدخين مستقبل تربية"},
    {"slug": "utruk-almakan", "title": "اترك المكان أجمل مما وجدته", "topic": "akhlaq", "min": 14, "k": "بيئة نظافة بر رحلات تخييم شجر احتطاب صيد أذى الطريق سيول نار أمطار"},
    {"slug": "alghanima-albarida", "title": "الغنيمة الباردة", "topic": "mawasim", "min": 12, "k": "شتاء برد صيام قيام ليل فجر وضوء حمى مرض صدقة محتاج"}
  ];
  var TOPICS = { iman: ['الإيمان', '#0C5C66'], usra: ['الأسرة', '#A8482A'], akhlaq: ['الأخلاق', '#4A5C1E'], mawasim: ['المواسم', '#7A2B4B'] };
  var trial = /\/tajriba/.test(location.pathname), sample = !KHUTAB.length && trial;
  var DATA = sample ? [['الأولى', 'usra', 12], ['الثانية', 'salah', 14], ['الثالثة', 'akhlaq', 9], ['الرابعة', 'mawasim', 13], ['الخامسة', 'usra', 11], ['السادسة', 'salah', 17]].map(function (a) { return { title: 'عنوان الخطبة ' + a[0], topic: a[1], min: a[2] }; }) : KHUTAB;
  var SRC = document.currentScript.src, VER = (SRC.match(/\?.*$/) || [''])[0], ROOT = SRC.replace(/[^\/]*$/, ''), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var AD = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var mins = function (n) { return 'نحو ' + AD(n) + (n > 2 && n < 11 ? ' دقائق' : ' دقيقة'); };
  var norm = function (s) { return s.replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').toLowerCase(); };
  var sv = function (p, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2.2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var BK = sv('<path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14"/>'), DN = sv('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', 2.6), GR = sv('<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>'), CK = sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'), AR = function (d) { return sv('<path d="' + d + '"/>', 2.8); };
  var SHR = sv('<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.400 10.700l7.200-4.300M8.400 13.300l7.200 4.300"/>');
  var NOTE = '<p class="kh-smp">عينة للتجربة وعناوينها مؤقتة</p>';
  var url = function (k) { return ROOT + k.slug + '/'; };
  /* زرا القراءة والتحميل */
  function acts(k) {
    var n = ' aria-label="اقرأ ' + esc(k.title) + '"', m = ' aria-label="حمّل ' + esc(k.title) + '"';
    return '<div class="kh-a">' + (k.slug ? '<a class="r" href="' + url(k) + '"' + n + '>' : '<button type="button" class="r" data-smp' + n + '>') + BK + 'اقرأ الخطبة' + (k.slug ? '</a>' : '</button>') +
      (k.slug ? '<a class="d" href="' + url(k) + k.slug + '.pdf" download="' + esc(k.title) + '.pdf"' + m + '>' : '<button type="button" class="d" data-smp' + m + '>') + DN + 'حمّل الخطبة' + (k.slug ? '</a>' : '</button>') + '</div>' + (k.slug ? '<div class="kh-a kh-sr"><button type="button" data-sh="' + k.slug + '" aria-label="شارك ' + esc(k.title) + '">' + SHR + '<span>شارك الخطبة</span></button></div>' : '') + '<p class="kh-say" role="status"></p>';
  }
  /* المشاركة: قائمة الجوال إن وجدت، وإلا يُنسخ الرابط */
  function send(t, u, b) {
    if (navigator.share) { navigator.share({ text: t + '\n', url: u }).catch(function () {}); return; }
    var l = b.querySelector('span'), o = l.dataset.o || (l.dataset.o = l.textContent), say = function (m) { l.textContent = m; clearTimeout(b._t); b._t = setTimeout(function () { l.textContent = o; }, 2200); };
    if (!navigator.clipboard) return say('تعذر النسخ'); navigator.clipboard.writeText(t + '\n' + u).then(function () { say('نُسخ الرابط'); }, function () { say('تعذر النسخ'); });
  }
  var SITE = 'https://hameed9507.github.io/';
  [].forEach.call(document.querySelectorAll('[data-shp]'), function (b) { b.onclick = function () { if (b.dataset.shp === 'khutab') send('خطب الجمعة\nخطب مكتوبة جاهزة للخطيب', SITE + 'khutab/', b); else send('زاد المسلم والمسلمة\nتعلم اليوم ما تحتاجه كل يوم', SITE, b); }; });
  function wire(host) {
    host.addEventListener('click', function (e) { var b = e.target.closest('[data-sh]'); if (!b) return; var k = DATA.filter(function (x) { return x.slug === b.dataset.sh; })[0]; send('خطبة جمعة: ' + k.title, SITE + 'khutab/' + k.slug + '/', b); });
    host.addEventListener('click', function (e) {
      var s = e.target.closest('[data-smp]');
      if (s) { e.preventDefault(); var t = s.closest('.kh-c,li') || host; t = t.querySelector('.kh-say') || host.querySelector('.kh-say'); t.textContent = 'هذه عينة ولم تُنشر الخطبة بعد'; clearTimeout(t._t); t._t = setTimeout(function () { t.textContent = ''; }, 3200); }
    });
  }
  var SS = { get: function (k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  var back = function () { var n = performance.getEntriesByType && performance.getEntriesByType('navigation')[0]; return n && n.type === 'back_forward'; };

  /* ===== حامل الخطبة: أوراق الخطب ترتفع خلفه وتدور، وطول الصفحة ثابت مهما زاد العدد ===== */
  function home(L) {
    var s = document.getElementById('khutab'); if (!s) return; s.hidden = !L.length; if (!L.length) return;
    var N = L.length, FH = 134, CAP = Math.max(0, Math.min(4, N - 1));
    s.className = 'dh kh'; s.setAttribute('aria-label', 'خطب الجمعة');
    s.innerHTML = (sample ? NOTE : '') + '<button type="button" class="kh-all" aria-haspopup="dialog">' + GR + '<span>جميع الخطب (' + AD(N) + ')</span></button>' +
      '<div class="kh-st"><div class="kh-in"><div class="kh-fan">' + L.map(function (k, i) { return '<button type="button" class="kh-up" data-u="' + i + '" style="--c:' + TOPICS[k.topic][1] + '" aria-label="ضع على الحامل ' + esc(k.title) + '"><b>' + esc(k.title) + '</b></button>'; }).join('') + '</div><img src="' + ROOT + 'hamil.webp' + VER + '" alt="" width="1320" height="1200" decoding="async" draggable="false"><div class="kh-b">' +
      Object.keys(TOPICS).map(function (t) { return '<button type="button" class="kh-tb" data-t="' + t + '" style="--c:' + TOPICS[t][1] + '" aria-pressed="false">' + TOPICS[t][0] + '</button>'; }).join('') +
      '</div><div class="kh-sh"><a class="kh-pg" draggable="false"></a></div></div><button type="button" class="kh-ar pv" data-d="-1" aria-label="الخطبة السابقة">' + AR('M9 6l6 6-6 6') + '</button><button type="button" class="kh-ar nx" data-d="1" aria-label="الخطبة التالية">' + AR('M15 6l-6 6 6 6') + '</button></div>' +
      '<div class="kh-c"><div class="kh-cap"></div><div class="kh-w"></div></div>';
    var $ = function (q) { return s.querySelector(q); }, st = $('.kh-st'), inn = $('.kh-in'), sh = $('.kh-sh'), pg = $('.kh-pg'), cur = 0, fly = null;
    var U = [].map.call(s.querySelectorAll('.kh-up'), function (el) { return { el: el, y: 0, v: 0 }; });
    function fill(el, k, i) {
      el.innerHTML = '<span class="kh-hd" style="--c:' + TOPICS[k.topic][1] + '"><em>' + TOPICS[k.topic][0] + '</em><b>' + esc(k.title) + '</b><small>' + mins(k.min) + '</small></span><i></i><i></i><u>' + AD(i + 1) + ' من ' + AD(N) + '</u>';
      var b = el.querySelector('b'); for (var z = 31; z > 19; z--) { b.style.fontSize = z + 'px'; if (b.scrollWidth <= b.clientWidth + 1 && b.offsetHeight <= z * 1.5 * 2 + 2) break; }
      el.classList.toggle('two', b.offsetHeight > parseFloat(b.style.fontSize) * 1.5 * 1.5);
    }
    /* حركة الأوراق: نابض هادئ كحافظة الدروس */
    var P = 0, pv = 0, PT = 0, fan = RM ? 1 : 0, fv = 0, ft = 1, press = -1, run = 0, last = 0;
    var off = function (i) { var d = (((i - P) % N) + N) % N; return d > N - 1 ? d - N : d; };
    function draw() {
      U.forEach(function (o, i) {
        var d = off(i), vis = d > .01 && d < CAP + .98, q = Math.min(d, CAP), y = d < 1 ? 62 - 84 * d : -22 - 36 * (q - 1);
        o.el.style.visibility = vis ? '' : 'hidden'; o.el.tabIndex = vis && d > .5 && d < CAP + .5 ? 0 : -1; if (!vis) return;
        y = 62 + (y - 62) * fan + o.y;
        o.el.style.transform = 'translateY(' + y.toFixed(1) + 'px) scale(' + (1 - Math.max(0, q - 1) * .045).toFixed(4) + ')'; o.el.style.opacity = Math.max(0, Math.min(1, CAP + 1 - d)).toFixed(3); o.el.style.zIndex = 100 - Math.round(d * 10);
      });
    }
    function tick(n) {
      var left = Math.min(.05, (n - last) / 1000), live = !!drag; last = n;
      if (RM) { P = PT; fan = 1; pv = fv = left = 0; U.forEach(function (o) { o.y = o.v = 0; }); }
      while (left > 0) { var k = Math.min(left, .008); left -= k; U.forEach(function (o, i) { o.v += (((i === press ? -9 : 0) - o.y) * 260 - o.v * 20) * k; o.y += o.v * k; }); fv += ((ft - fan) * 85 - fv * 14) * k; fan += fv * k; if (!drag || !drag.on) { pv += ((PT - P) * 60 - pv * 13.5) * k; P += pv * k; } }
      U.forEach(function (o, i) { if (Math.abs(o.v) > .5 || Math.abs((i === press ? -9 : 0) - o.y) > .1 && !RM) live = true; });
      if (Math.abs(fv) > .002 || Math.abs(ft - fan) > .001 || Math.abs(pv) > .002 || Math.abs(PT - P) > .001) live = true;
      if (!live) { P = PT = ((Math.round(PT) % N) + N) % N; } draw(); run = live ? requestAnimationFrame(tick) : 0;
    }
    function kick() { if (!run) { last = performance.now(); run = requestAnimationFrame(tick); } }
    function show(i, dir) {
      if (fly) { fly.cancel(); fly = null; } sh.querySelectorAll('.kh-fly').forEach(function (x) { x.remove(); });
      var old = pg.innerHTML && pg.cloneNode(true); cur = (i + N) % N; var k = L[cur];
      fill(pg, k, cur); if (k.slug) { pg.href = url(k); pg.removeAttribute('data-smp'); } else { pg.removeAttribute('href'); pg.setAttribute('data-smp', ''); }
      pg.setAttribute('aria-label', 'اقرأ ' + k.title + ' ' + TOPICS[k.topic][0] + ' ' + mins(k.min));
      $('.kh-cap').innerHTML = '<b>' + esc(k.title) + '</b><small>' + TOPICS[k.topic][0] + ' · ' + mins(k.min) + '</small>';
      $('.kh-w').innerHTML = acts(k);
      s.querySelectorAll('[data-t]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.t === k.topic)); });
      SS.set('kh', { s: k.title });
      /* الورقة تنقلب من طرفها الأيسر إلى اليمين كأوراق الكتاب العربي */
      if (dir && old && !RM && pg.animate) {
        var n = old; if (dir < 0) { n = pg.cloneNode(true); pg.innerHTML = old.innerHTML; }
        n.className = 'kh-pg kh-fly' + (n.classList.contains('two') ? ' two' : ''); n.removeAttribute('href'); n.setAttribute('aria-hidden', 'true'); sh.appendChild(n);
        var a = [{ transform: 'rotateY(0deg)', opacity: 1 }, { transform: 'rotateY(78deg)', opacity: 1, offset: .8 }, { transform: 'rotateY(100deg)', opacity: 0 }];
        fly = n.animate(dir < 0 ? a.slice().reverse().map(function (x) { var y = Object.assign({}, x); if ('offset' in y) y.offset = .2; return y; }) : a, { duration: 520, easing: 'cubic-bezier(.45,.05,.4,1)', fill: 'both' });
        fly.onfinish = function () { if (dir < 0) fill(pg, k, cur); n.remove(); fly = null; };
      }
    }
    function go(k) { if (N < 2 || !k) return; PT = Math.round(PT) + k; show(cur + k, k > 0 ? 1 : -1); kick(); }
    /* لسان الموضوع ينتقل إلى الخطبة التالية من بابه */
    s.querySelectorAll('.kh-tb').forEach(function (b) { if (!L.some(function (k) { return k.topic === b.dataset.t; })) b.disabled = true; b.onclick = function () { for (var j = 1; j <= N; j++) if (L[(cur + j) % N].topic === b.dataset.t) { go(j % N); return; } }; });
    s.querySelectorAll('.kh-ar').forEach(function (b) { b.onclick = function () { go(+b.dataset.d); }; });
    $('.kh-all').onclick = function () { if (window.KHUTAB_UI && KHUTAB_UI.open) KHUTAB_UI.open(); };
    U.forEach(function (o, i) { o.el.addEventListener('pointerdown', function () { press = i; kick(); }); o.el.addEventListener('pointerleave', function () { press = -1; kick(); }); o.el.onclick = function () { press = -1; go(((i - cur) % N + N) % N); }; });
    /* السحب باللمس */
    var drag = null, mv = false;
    st.addEventListener('pointerdown', function (e) { mv = false; if (e.button || e.target.closest('.kh-ar')) return; drag = { x: e.clientX, y: e.clientY, p: P, on: false, id: e.pointerId }; });
    addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { drag = null; press = -1; kick(); return; } if (Math.abs(dx) < 9 || N < 2) return; drag.on = mv = true; press = -1; }
      P = drag.p + Math.max(-.7, Math.min(.7, dx / 230)); pv = 0; kick(); });
    addEventListener('pointerup', function (e) { if (!drag || e.pointerId !== drag.id) return; var g = drag, dx = e.clientX - g.x; drag = null; press = -1; if (g.on) { if (Math.abs(dx) > 36) go(dx > 0 ? 1 : -1); setTimeout(function () { mv = false; }, 60); } kick(); });
    addEventListener('pointercancel', function () { drag = null; press = -1; mv = false; kick(); });
    st.addEventListener('click', function (e) { if (mv) { e.preventDefault(); e.stopPropagation(); mv = false; } }, true);
    st.addEventListener('dragstart', function (e) { e.preventDefault(); });
    var size = function () { inn.style.transform = 'scale(' + st.clientWidth / 440 + ') translateY(' + FH + 'px)'; }; size();
    if (window.ResizeObserver) new ResizeObserver(size).observe(st); else addEventListener('resize', size);
    var fit = function () { U.forEach(function (o) { var b = o.el.firstChild; for (var z = 21; z > 14; z--) { b.style.fontSize = z + 'px'; if (b.scrollWidth <= b.clientWidth + 1) break; } }); };
    var sv0 = back() && SS.get('kh') || {}, i0 = Math.max(0, L.map(function (k) { return k.title; }).indexOf(sv0.s));
    P = PT = i0; show(i0); fit(); draw(); if (!RM) setTimeout(kick, 180);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(); if (!fly) fill(pg, L[cur], cur); });
    wire(s);
  }

  /* ===== قائمة جميع الخطب: تصعد من أسفل الشاشة وتُغلق، وكل خطبة سطر ينفتح باللمس ===== */
  function list(L) {
    if (!document.getElementById('khutab') || !L.length) return;
    var Q = new URLSearchParams(location.search), has = function (k, ok) { var v = Q.get(k) || ''; return ok(v) ? v : ''; }, S = { q: Q.get('q') || '', t: has('t', function (v) { return TOPICS[v]; }), l: has('l', function (v) { return /^[123]$/.test(v); }), i: '' };
    var LEN = { 1: ['حتى ١٠', function (m) { return m <= 10; }, 'حتى ١٠ دقائق'], 2: ['١١ إلى ١٥', function (m) { return m > 10 && m <= 15; }, 'من ١١ إلى ١٥ دقيقة'], 3: ['أكثر من ١٥', function (m) { return m > 15; }, 'أكثر من ١٥ دقيقة'] };
    /* أزرار المدة تعود وحدها متى تنوعت مدد الخطب */
    var LX = [1, 2, 3].filter(function (n) { return L.some(function (k) { return LEN[n][1](k.min); }); }); if (LX.length < 2) { LX = []; S.l = ''; }
    var D = document.createElement('div'); D.className = 'kd'; D.hidden = true; D.dir = 'rtl'; D.setAttribute('role', 'dialog'); D.setAttribute('aria-modal', 'true'); D.setAttribute('aria-labelledby', 'kd-t');
    D.innerHTML = '<div class="kd-bd"></div><div class="kd-sh"><div class="kd-hd"><h2 id="kd-t">جميع الخطب <span></span></h2><button type="button" class="kd-x">إغلاق</button></div>' +
      '<div class="kd-tl"><div class="kh-q">' + sv('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.500 15.500 21 21"/>', 2.6) + '<input type="search" enterkeyhint="search" autocomplete="off" placeholder="ابحث عن خطبة" aria-label="ابحث عن خطبة"></div>' +
      '<div class="kh-f f4" role="group" aria-label="موضوع الخطبة">' + Object.keys(TOPICS).map(function (t) { return '<button type="button" class="pill" data-t="' + t + '" style="--c:' + TOPICS[t][1] + '">' + TOPICS[t][0] + '</button>'; }).join('') + '</div>' +
      (LX.length ? '<div class="kh-f f3" role="group" aria-label="مدة الإلقاء بالدقائق">' + LX.map(function (n) { return '<button type="button" class="pill" data-l="' + n + '" aria-label="' + LEN[n][2] + '">' + LEN[n][0] + '</button>'; }).join('') + '</div>' : '') + '</div>' +
      '<div class="kd-b"><ul class="kd-l">' + L.map(function (k, i) { return '<li style="--c:' + TOPICS[k.topic][1] + '"><h3><button type="button" class="kd-r" aria-expanded="false" aria-controls="kd-' + i + '"><b>' + esc(k.title) + '</b><small><em>' + TOPICS[k.topic][0] + '</em>' + mins(k.min).replace('نحو ', '') + '</small>' + sv('<path d="M6 9.500l6 6 6-6"/>', 2.6) + '</button></h3><div class="kd-p" id="kd-' + i + '"><div>' + acts(k) + '</div></div></li>'; }).join('') +
      '</ul><div class="kh-no" role="status" hidden><p>لم نجد خطبة بهذا الاختيار</p><button type="button" class="pill kh-x">عرض جميع الخطب</button></div></div></div>';
    document.body.appendChild(D);
    var $ = function (q) { return D.querySelector(q); }, sheet = $('.kd-sh'), inp = $('input'), box = $('.kd-b'), LI = [].slice.call(D.querySelectorAll('.kd-l li')), opened = false, ret = null, tm = 0;
    var T = L.map(function (k) { return norm(k.title + ' ' + TOPICS[k.topic][0] + ' ' + (k.k || '')); });
    function fold(i) { S.i = i; LI.forEach(function (l, j) { var on = j === i; l.classList.toggle('on', on); l.querySelector('.kd-r').setAttribute('aria-expanded', String(on)); }); }
    function find() {
      var w = norm(S.q.trim()).split(/\s+/).filter(Boolean).map(function (x) { return x.length > 4 && x.slice(0, 2) === 'ال' ? x.slice(2) : x; }), n = 0;
      LI.forEach(function (l, i) { var k = L[i], ok = (!S.t || k.topic === S.t) && (!S.l || LEN[S.l][1](k.min)) && w.every(function (x) { return T[i].indexOf(x) > -1; }); l.hidden = !ok; n += ok; if (!ok && S.i === i) fold(''); });
      $('h2 span').textContent = '(' + AD(n) + ')'; $('h2').firstChild.nodeValue = (S.t ? 'خطب ' + TOPICS[S.t][0] : S.q.trim() || S.l ? 'نتيجة البحث' : 'جميع الخطب') + ' ';
      $('.kd-l').hidden = !n; $('.kh-no').hidden = !!n;
      D.querySelectorAll('[data-t]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.t === S.t)); }); D.querySelectorAll('[data-l]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === S.l)); });
    }
    function open(quiet) {
      if (opened) return; opened = true; clearTimeout(tm); ret = document.activeElement; inp.value = S.q; find(); D.hidden = false; document.documentElement.style.overflow = 'hidden';
      if (quiet) { D.classList.add('now', 'open'); } else { D.classList.remove('now'); history.pushState({ kd: 1 }, ''); requestAnimationFrame(function () { requestAnimationFrame(function () { D.classList.add('open'); }); }); }
      setTimeout(function () { $('.kd-x').focus({ preventScroll: true }); }, 50);
    }
    function close(pop) {
      if (!opened) return; opened = false; D.classList.remove('open', 'now'); sheet.style.transform = ''; document.documentElement.style.overflow = '';
      tm = setTimeout(function () { D.hidden = true; S.q = S.t = S.l = ''; fold(''); box.scrollTop = 0; }, RM ? 0 : 380); if (ret && ret.focus) ret.focus({ preventScroll: true });
      if (pop !== true) { if (history.state && history.state.kd) history.back(); else if (location.search) history.replaceState(null, '', location.pathname); }
    }
    KHUTAB_UI.open = function () { open(); };
    addEventListener('popstate', function () { var k = history.state && history.state.kd; if (!k) close(true); else if (!opened) open(true); });
    $('.kd-bd').onclick = $('.kd-x').onclick = function () { close(); };
    inp.addEventListener('input', function () { S.q = inp.value; find(); box.scrollTop = 0; });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') inp.blur(); });
    D.addEventListener('click', function (e) {
      var r = e.target.closest('.kd-r'), b = e.target.closest('[data-t],[data-l],.kh-x');
      if (r) { var i = LI.indexOf(r.closest('li')), on = S.i !== i; fold(on ? i : ''); if (on) setTimeout(function () { var q = LI[i].getBoundingClientRect(), z = box.getBoundingClientRect(); if (q.bottom > z.bottom - 8) box.scrollBy({ top: q.bottom - z.bottom + 14, behavior: RM ? 'auto' : 'smooth' }); }, RM ? 0 : 290); return; }
      if (!b) return; if (b.classList.contains('kh-x')) { S.q = S.t = S.l = inp.value = ''; } else if (b.dataset.t) S.t = S.t === b.dataset.t ? '' : b.dataset.t; else S.l = S.l === b.dataset.l ? '' : b.dataset.l; find(); box.scrollTop = 0;
    });
    addEventListener('keydown', function (e) { if (!opened) return; if (e.key === 'Escape') close(); if (e.key === 'Tab') { var f = [].filter.call(D.querySelectorAll('button,input,a'), function (x) { return x.offsetParent && getComputedStyle(x).visibility !== 'hidden'; }), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });
    /* السحب إلى أسفل من رأس القائمة يغلقها */
    var hd = $('.kd-hd'), sy = null;
    hd.addEventListener('pointerdown', function (e) { if (e.target.closest('.kd-x')) return; sy = e.clientY; D.classList.remove('now'); sheet.style.transition = 'none'; try { hd.setPointerCapture(e.pointerId); } catch (_) {} });
    hd.addEventListener('pointermove', function (e) { if (sy !== null) sheet.style.transform = 'translateY(' + Math.max(0, e.clientY - sy) + 'px)'; });
    var up = function (e) { if (sy === null) return; var d = e.clientY - sy; sy = null; sheet.style.transition = ''; if (d > 90) close(); else sheet.style.transform = ''; };
    hd.addEventListener('pointerup', up); hd.addEventListener('pointercancel', up);
    wire(D); find();
    /* يعود القارئ من الخطبة فيجد القائمة كما تركها */
    addEventListener('pagehide', function () { SS.set('kd', opened ? { q: S.q, t: S.t, l: S.l, i: S.i, y: box.scrollTop } : 0); });
    var o = SS.get('kd');
    if (history.state && history.state.kd) { if (o) { S.q = o.q; S.t = o.t; S.l = LX.length ? o.l : ''; } open(true); if (o) { if (o.i !== '') fold(o.i); box.scrollTop = o.y; } }
    else if (S.q || S.t || S.l) open(true);
  }
  window.KHUTAB_UI = { home: home, list: list, data: DATA };
  var kr = document.querySelector('[data-khatib]'); if (kr) kr.hidden = !DATA.length;
  home(DATA); list(DATA);
})();
