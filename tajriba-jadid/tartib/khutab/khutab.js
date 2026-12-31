/* خطب الجمعة: ملف واحد لقسم الرئيسية ولصفحة «جميع الخطب»
   لإضافة خطبة: سطر في أول KHUTAB، ومجلد /khutab/<slug>/ فيه صفحة القراءة وملفان:
   <slug>.pdf نسخة الجوال، و<slug>-a4.pdf نسخة الطباعة A4
   مثال السطر: {slug:'...', title:'...', topic:'iman أو usra أو akhlaq أو mawasim', min:12, k:'كلمات للبحث'}
   القسم مخفي في الموقع المنشور ما دامت KHUTAB فارغة. والعينة تظهر في نسخة التجربة وحدها */
(function () {
  var KHUTAB = [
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
  var NOTE = '<p class="kh-smp">عينة للتجربة وعناوينها مؤقتة</p>';
  var url = function (k) { return ROOT + k.slug + '/'; };
  /* زرا القراءة والتحميل، والتحميل يعرض النسختين */
  function acts(k) {
    var n = ' aria-label="اقرأ ' + esc(k.title) + '"', m = ' aria-label="حمّل ' + esc(k.title) + '"';
    return '<div class="kh-a">' + (k.slug ? '<a class="r" href="' + url(k) + '"' + n + '>' : '<button type="button" class="r" data-smp' + n + '>') + BK + 'اقرأ الخطبة' + (k.slug ? '</a>' : '</button>') +
      '<button type="button" class="d" data-dl aria-expanded="false"' + m + '>' + DN + 'حمّل الخطبة</button></div><div class="kh-dl" hidden>' +
      [['', 'للقراءة من الجوال'], ['-a4', 'للطباعة على ورق A4']].map(function (v) { return k.slug ? '<a href="' + url(k) + k.slug + v[0] + '.pdf" download="' + esc(k.title) + (v[0] ? ' للطباعة' : '') + '.pdf">' + v[1] + '</a>' : '<button type="button" data-smp>' + v[1] + '</button>'; }).join('') + '</div><p class="kh-say" role="status"></p>';
  }
  function wire(host) {
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-dl]'), s = e.target.closest('[data-smp]');
      if (b) { var p = b.closest('.kh-a').nextElementSibling; p.hidden = !p.hidden; b.setAttribute('aria-expanded', String(!p.hidden)); }
      if (s) { e.preventDefault(); var t = s.closest('.kh-c,li') || host; t = t.querySelector('.kh-say') || host.querySelector('.kh-say'); t.textContent = 'هذه عينة ولم تُنشر الخطبة بعد'; clearTimeout(t._t); t._t = setTimeout(function () { t.textContent = ''; }, 3200); }
    });
  }
  var SS = { get: function (k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  var back = function () { var n = performance.getEntriesByType && performance.getEntriesByType('navigation')[0]; return n && n.type === 'back_forward'; };

  /* ===== قسم الرئيسية: حامل الخطبة ===== */
  function home(L) {
    var s = document.getElementById('khutab'); if (!s) return; s.hidden = !L.length; if (!L.length) return;
    s.className = 'dh kh'; s.setAttribute('aria-labelledby', 'kh-t');
    s.innerHTML = '<div class="lib-head"><h2 id="kh-t">خطب الجمعة</h2><p>خطب مكتوبة جاهزة للخطيب</p>' + (sample ? NOTE : '') + '</div><div class="kh-g"><div class="kh-st"><div class="kh-in"><img src="' + ROOT + 'hamil.webp' + VER + '" alt="" width="1320" height="1200" decoding="async" loading="lazy" draggable="false"><div class="kh-b">' +
      Object.keys(TOPICS).map(function (t) { return '<button type="button" class="kh-tb" data-t="' + t + '" style="--c:' + TOPICS[t][1] + '" aria-pressed="false">' + TOPICS[t][0] + '</button>'; }).join('') +
      '</div><div class="kh-sh"><a class="kh-pg" draggable="false"></a></div></div></div><div class="kh-c"><ul class="kh-l"></ul><div class="kh-cap"></div><div class="kh-tp">' +
      Object.keys(TOPICS).map(function (t) { return '<button type="button" class="pill" data-t="' + t + '" style="--c:' + TOPICS[t][1] + '" aria-pressed="false">' + TOPICS[t][0] + '</button>'; }).join('') +
      '</div><div class="kh-w"></div><div class="kh-n"><button type="button" class="kh-ar" data-d="-1" aria-label="الخطبة السابقة">' + AR('M9 6l6 6-6 6') + '</button><a class="kh-all" href="' + ROOT + '">' + GR + '<span>جميع الخطب (' + AD(L.length) + ')</span></a><button type="button" class="kh-ar" data-d="1" aria-label="الخطبة التالية">' + AR('M15 6l-6 6 6 6') + '</button></div></div></div>';
    var $ = function (q) { return s.querySelector(q); }, st = $('.kh-st'), inn = $('.kh-in'), sh = $('.kh-sh'), pg = $('.kh-pg'), sv0 = back() && SS.get('kh') || {}, topic = sv0.t || '', cur = 0, M = L, fly = null;
    function fill(el, k, i) {
      el.innerHTML = '<span class="kh-hd" style="--c:' + TOPICS[k.topic][1] + '"><em>' + TOPICS[k.topic][0] + '</em><b>' + esc(k.title) + '</b><small>' + mins(k.min) + '</small></span><i></i><i></i><u>' + AD(i + 1) + ' من ' + AD(M.length) + '</u>';
      var b = el.querySelector('b'); for (var z = 31; z > 19; z--) { b.style.fontSize = z + 'px'; if (b.scrollWidth <= b.clientWidth + 1 && b.offsetHeight <= z * 1.5 * 2 + 2) break; }
      el.classList.toggle('two', b.offsetHeight > parseFloat(b.style.fontSize) * 1.5 * 1.5);
    }
    function show(i, dir) {
      if (fly) { fly.cancel(); fly = null; } sh.querySelectorAll('.kh-fly').forEach(function (x) { x.remove(); });
      var old = pg.innerHTML && pg.cloneNode(true); cur = (i + M.length) % M.length; var k = M[cur];
      fill(pg, k, cur); if (k.slug) { pg.href = url(k); pg.removeAttribute('data-smp'); } else { pg.removeAttribute('href'); pg.setAttribute('data-smp', ''); }
      pg.setAttribute('aria-label', k.title + ' ' + TOPICS[k.topic][0] + ' ' + mins(k.min));
      $('.kh-cap').innerHTML = '<b>' + esc(k.title) + '</b><small>' + TOPICS[k.topic][0] + ' · ' + mins(k.min) + '</small>';
      $('.kh-w').innerHTML = acts(k);
      s.querySelectorAll('[data-t]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.t === topic)); });
      $('.kh-all').href = ROOT + (topic ? '?t=' + topic : '');
      var f = Math.max(0, Math.min(cur - 1, M.length - 4));
      $('.kh-l').innerHTML = M.slice(f, f + 4).map(function (x, j) { return '<li><button type="button" data-i="' + (f + j) + '"' + (f + j === cur ? ' aria-current="true"' : '') + ' style="--c:' + TOPICS[x.topic][1] + '"><b>' + esc(x.title) + '</b><small>' + TOPICS[x.topic][0] + ' · ' + mins(x.min) + '</small></button></li>'; }).join('');
      SS.set('kh', { t: topic, s: k.title });
      /* الورقة تنقلب من طرفها الأيسر إلى اليمين كأوراق الكتاب العربي */
      if (dir && old && !RM && pg.animate) {
        var n = old; if (dir < 0) { n = pg.cloneNode(true); pg.innerHTML = old.innerHTML; }
        n.className = 'kh-pg kh-fly' + (n.classList.contains('two') ? ' two' : ''); n.removeAttribute('href'); n.setAttribute('aria-hidden', 'true'); sh.appendChild(n);
        var a = [{ transform: 'rotateY(0deg)', opacity: 1 }, { transform: 'rotateY(78deg)', opacity: 1, offset: .8 }, { transform: 'rotateY(100deg)', opacity: 0 }];
        fly = n.animate(dir < 0 ? a.slice().reverse().map(function (x) { var y = Object.assign({}, x); if ('offset' in y) y.offset = .2; return y; }) : a, { duration: 520, easing: 'cubic-bezier(.45,.05,.4,1)', fill: 'both' });
        fly.onfinish = function () { if (dir < 0) fill(pg, k, cur); n.remove(); fly = null; };
      }
    }
    function pick(t, dir) { topic = t; M = t ? L.filter(function (k) { return k.topic === t; }) : L; show(0, dir); }
    s.querySelectorAll('[data-t]').forEach(function (b) { if (!L.some(function (k) { return k.topic === b.dataset.t; })) b.disabled = true; b.onclick = function () { pick(topic === b.dataset.t ? '' : b.dataset.t, 1); }; });
    s.querySelectorAll('.kh-ar').forEach(function (b) { b.onclick = function () { if (M.length > 1) show(cur + +b.dataset.d, +b.dataset.d); }; });
    $('.kh-l').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b && +b.dataset.i !== cur) { var i = +b.dataset.i; show(i, i > cur ? 1 : -1); $('.kh-l [aria-current]').focus({ preventScroll: true }); } });
    /* السحب باللمس */
    var x0 = null, y0 = 0, mv = false;
    st.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; mv = false; });
    addEventListener('pointerup', function (e) { if (x0 === null) return; var dx = e.clientX - x0; if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - y0) * 1.3) { mv = true; if (M.length > 1) show(cur + (dx > 0 ? 1 : -1), dx > 0 ? 1 : -1); setTimeout(function () { mv = false; }, 60); } x0 = null; });
    addEventListener('pointercancel', function () { x0 = null; });
    st.addEventListener('click', function (e) { if (mv) { e.preventDefault(); e.stopPropagation(); mv = false; } }, true);
    st.addEventListener('dragstart', function (e) { e.preventDefault(); });
    var size = function () { inn.style.transform = 'scale(' + st.clientWidth / 440 + ')'; }; size();
    if (window.ResizeObserver) new ResizeObserver(size).observe(st); else addEventListener('resize', size);
    M = topic ? L.filter(function (k) { return k.topic === topic; }) : L; if (!M.length) { M = L; topic = ''; }
    show(Math.max(0, M.map(function (k) { return k.title; }).indexOf(sv0.s)));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!fly) fill(pg, M[cur], cur); });
    if (!s._w) { s._w = 1; wire(s); if (location.hash === '#khutab' && !back()) s.scrollIntoView(); }
  }

  /* ===== صفحة جميع الخطب ===== */
  function list(L) {
    var h = document.getElementById('kh-list'); if (!h) return;
    var U = new URLSearchParams(location.search), S = { q: U.get('q') || '', t: TOPICS[U.get('t')] ? U.get('t') : '', l: /^[123]$/.test(U.get('l')) ? U.get('l') : '' };
    var LEN = { 1: ['حتى ١٠', function (m) { return m <= 10; }, 'حتى ١٠ دقائق'], 2: ['١١ إلى ١٥', function (m) { return m > 10 && m <= 15; }, 'من ١١ إلى ١٥ دقيقة'], 3: ['أكثر من ١٥', function (m) { return m > 15; }, 'أكثر من ١٥ دقيقة'] };
    h.innerHTML = (sample ? NOTE : '') + '<div class="kh-q">' + sv('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.500 21 21"/>', 2.6) + '<input type="search" enterkeyhint="search" autocomplete="off" placeholder="' + (innerWidth < 250 ? 'ابحث بالعنوان' : 'ابحث بعنوان الخطبة') + '" aria-label="ابحث بعنوان الخطبة"></div>' +
      '<div class="kh-f f4" role="group" aria-label="موضوع الخطبة">' + Object.keys(TOPICS).map(function (t) { return '<button type="button" class="pill" data-t="' + t + '" style="--c:' + TOPICS[t][1] + '">' + TOPICS[t][0] + '</button>'; }).join('') + '</div>' +
      '<p class="kh-lb" id="kh-lb">مدة الإلقاء بالدقائق</p><div class="kh-f f3" role="group" aria-labelledby="kh-lb">' + [1, 2, 3].map(function (n) { return '<button type="button" class="pill" data-l="' + n + '" aria-label="' + LEN[n][2] + '">' + LEN[n][0] + '</button>'; }).join('') + '</div>' +
      '<div class="kh-s"><h2 role="status"></h2><span>الأحدث أولًا</span><button type="button" class="kh-x">عرض الكل</button></div><ul class="kh-ul"></ul><div class="kh-no" hidden><p>لم نجد خطبة بهذا الاختيار</p><button type="button" class="pill kh-x">عرض جميع الخطب</button></div>';
    var $ = function (q) { return h.querySelector(q); }, inp = $('input'), ul = $('.kh-ul'); inp.value = S.q;
    function draw(keep) {
      var w = norm(S.q.trim()).split(/\s+/).filter(Boolean).map(function (x) { return x.length > 4 && x.slice(0, 2) === 'ال' ? x.slice(2) : x; });
      var R = L.filter(function (k) { var t = norm(k.title + ' ' + TOPICS[k.topic][0] + ' ' + (k.k || '')); return (!S.t || k.topic === S.t) && (!S.l || LEN[S.l][1](k.min)) && w.every(function (x) { return t.indexOf(x) > -1; }); });
      var on = !!(S.t || S.l || S.q.trim());
      $('.kh-s h2').textContent = (S.t ? 'خطب ' + TOPICS[S.t][0] : on ? 'نتيجة الاختيار' : 'جميع الخطب') + ' (' + AD(R.length) + ')';
      $('.kh-s span').hidden = on; $('.kh-s .kh-x').hidden = !on || !R.length; $('.kh-no').hidden = !!R.length;
      h.querySelectorAll('[data-t]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.t === S.t)); }); h.querySelectorAll('[data-l]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === S.l)); });
      ul.innerHTML = R.map(function (k) { return '<li style="--c:' + TOPICS[k.topic][1] + '"><h3>' + esc(k.title) + '</h3><p><em>' + TOPICS[k.topic][0] + '</em><span>' + CK + mins(k.min) + '</span></p>' + acts(k) + '</li>'; }).join('');
      if (keep !== 1) { var u = new URLSearchParams(); ['q', 't', 'l'].forEach(function (x) { if (S[x]) u.set(x, S[x]); }); u = u.toString(); history.replaceState(history.state, '', location.pathname + (u ? '?' + u : '')); }
    }
    inp.addEventListener('input', function () { S.q = inp.value; draw(); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') inp.blur(); });
    h.onclick = function (e) { var b = e.target.closest('[data-t],[data-l],.kh-x'); if (!b) return; if (b.classList.contains('kh-x')) { S.q = S.t = S.l = inp.value = ''; } else if (b.dataset.t) S.t = S.t === b.dataset.t ? '' : b.dataset.t; else S.l = S.l === b.dataset.l ? '' : b.dataset.l; draw(); };
    if (!h._w) { h._w = 1; wire(h);
      /* يعود القارئ إلى موضعه من القائمة */
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      addEventListener('pagehide', function () { SS.set('kh-y', { u: location.search, y: scrollY }); }); }
    draw(1); var y = SS.get('kh-y'); if (back() && y && y.u === location.search) requestAnimationFrame(function () { scrollTo(0, y.y); });
  }
  window.KHUTAB_UI = { home: home, list: list, data: DATA };
  var kr = document.querySelector('[data-khatib]'); if (kr) kr.hidden = !DATA.length;
  home(DATA); list(DATA);
})();
