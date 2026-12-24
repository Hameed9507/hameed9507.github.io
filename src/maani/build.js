// يبني موقع «معاني ما تقوله في صلاتك»
// node src/maani/build.js trial  ← في tajriba-jadid/maani/
// node src/maani/build.js live   ← في maani/ بعد «انشر»
// النصوص المعتمدة في data.js والأسئلة في quiz.js
const fs = require('fs'), path = require('path');
const LIVE = process.argv[2] === 'live', ROOT = path.resolve(__dirname, '../..');
const P = LIVE ? '' : 'tajriba-jadid/', D = path.join(ROOT, P, 'maani');
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
fs.mkdirSync(path.join(D, 'fonts'), { recursive: true });
for (const f of ['fonts/naskh-700.woff2', 'fonts/amiri-700.woff2', 'og.jpg', 'icon.svg']) fs.copyFileSync(path.join(__dirname, f), path.join(D, f));
// ===== «أضف الموقع إلى جوالك» كبقية المواقع: أيقونة واسم مستقلان =====
const BASE = '/' + P + 'maani/', TD = path.join(D, 'tathbit'), Z = path.join(ROOT, 'tathbit');
fs.mkdirSync(TD, { recursive: true });
for (const f of fs.readdirSync(path.join(__dirname, 'icons'))) fs.copyFileSync(path.join(__dirname, 'icons', f), path.join(TD, f));
fs.copyFileSync(path.join(ROOT, 'sw.js'), path.join(D, 'sw.js'));
const ic = (n, z, p) => ({ src: 'tathbit/' + n + '.png', sizes: z + 'x' + z, type: 'image/png', purpose: p });
fs.writeFileSync(path.join(D, 'manifest.webmanifest'), JSON.stringify({
  id: BASE, name: 'معاني ما تقوله في صلاتك', short_name: 'معاني الصلاة', description: 'كلمات تقولها كل يوم فهل تعرف معناها؟',
  lang: 'ar', dir: 'rtl', start_url: BASE, scope: BASE, display: 'standalone', background_color: '#FBF6EA', theme_color: '#FBF6EA',
  icons: [ic('icon-192', 192, 'any'), ic('icon-512', 512, 'any'), ic('maskable-512', 512, 'maskable')]
}, null, 1));
const TCFG = {
  name: 'معاني ما تقوله في صلاتك', shortName: 'معاني الصلاة', root: BASE, url: 'https://hameed9507.github.io' + BASE, icon: BASE + 'tathbit/icon-192.png',
  prefix: LIVE ? 'maani:' : 'maani-t:', store: [], tag: 'MAN1:', back: 'عُد إلى المعاني بلمسة', unit: 'المعاني', gc: 'tathbit/maani', howTitle: '', how: [],
  art: { el: '<image href="' + BASE + 'tathbit/icon-192.png" x="-13" y="-13" width="26" height="26"/>', dot: '#D08A12', ring: '#0C5C66', screen: '#FBF6EA',
    tiles: ['#D8DEE7', '#E3D9CC', '#D3DCE4', '#E2D8E3', '#D9E3D6', '#E7E0D2'],
    mini: '<text x="160" y="50" font-family="Amiri,serif" font-weight="700" font-size="13" text-anchor="middle" fill="#053F4B">معاني الصلاة</text><rect x="121" y="62" width="78" height="100" rx="8" fill="#FFFDF8" stroke="#E8DCC0"/><rect x="121" y="92" width="78" height="26" fill="#053F4B"/><rect x="138" y="102" width="44" height="6" rx="3" fill="#FFD77A"/><rect x="131" y="127" width="58" height="5" rx="2.5" fill="#CFDAD9"/><rect x="138" y="138" width="44" height="5" rx="2.5" fill="#CFDAD9"/>' }
};
const cl = fs.readFileSync(path.join(Z, 'tathbit.js'), 'utf8'), at = cl.indexOf('/* «أضف الموقع');
if (at < 0) throw new Error('tathbit client');
fs.writeFileSync(path.join(TD, 'tathbit.js'), 'window.TCFG=' + JSON.stringify(TCFG) + ';\n' + cl.slice(at));
fs.writeFileSync(path.join(TD, 'tathbit.css'), ':root{--tbi:#17343A;--tbs:#476063;--tbc:#FFFDF8;--tbl:#E8DCC0;--tbb:#FBF6EA;--tba:#053F4B;--tbh:#053F4B}\n' +
  '.tb-card,.tb-sh,.tmenu,.tb-toast{font-family:Naskh,system-ui,sans-serif}.tb-hd h3{font-family:Amiri,serif;font-size:24px}\n' + fs.readFileSync(path.join(Z, 'tathbit.css'), 'utf8').split('\n').slice(2).join('\n'));
const V = require('crypto').createHash('md5').update(fs.readFileSync(path.join(TD, 'tathbit.js')) + fs.readFileSync(path.join(TD, 'tathbit.css'))).digest('hex').slice(0, 8);
const ADD = (fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/<!--tathbit--><div class="tmenu">[\s\S]*?<\/button><\/div><\/div>/) || [])[0];
if (!ADD) throw new Error('tmenu');

const put = {
  VER: V, ADD: ADD.replace('<!--tathbit-->', '').replace('<span class="tb-new">جديد</span>', ''),
  ROBOTS: LIVE ? '' : '<meta name="robots" content="noindex">\n', HOME: '/' + P, OG: 'https://hameed9507.github.io/' + P + 'maani/og.jpg', CSS: rd('style.css'),
  STRIP: LIVE ? '' : '<div style="background:#B3261E;color:#fff;text-align:center;font:700 15px/1.6 Naskh,sans-serif;padding:6px 12px">نسخة تجربة لا تُنشر</div>\n',
  JS: rd('fig.js') + rd('data.js') + rd('quiz.js') + rd('page.js') + rd('search.js'),
  GC: LIVE ? '<script data-goatcounter="https://hameed9507.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n' : ''
};
fs.writeFileSync(path.join(D, 'index.html'), rd('page.html').replace(/__([A-Z]+)__/g, (m, k) => put[k]));
console.log('maani:', LIVE ? 'live' : 'trial');
