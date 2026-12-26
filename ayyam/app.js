(function(){'use strict';
var D=window.AY,$=function(i){return document.getElementById(i)},H=document.documentElement,R=D.root,TRIAL=/tajriba/.test(location.pathname);
var AR=function(n){return String(n).replace(/\d/g,function(d){return'٠١٢٣٤٥٦٧٨٩'[d]})};
var get=function(k,d){try{var v=localStorage.getItem('ayyam-'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},put=function(k,v){try{localStorage.setItem('ayyam-'+k,JSON.stringify(v))}catch(e){}};
var hit=function(p){if(TRIAL||location.protocol==='file:')return;try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:'ayyam/'+p,title:p,event:true})}catch(e){}};
var sv=function(p,w){return'<svg viewBox="0 0 24 24" width="'+w+'" height="'+w+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'},OK='<path d="M5 12.500l4.500 4.500L19 7.500"/>',NO='<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>',AH='<path d="M14.500 6l-6 6 6 6"/>';
var toastT,toast=function(t){var o=$('toast');o.textContent=t;o.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){o.classList.remove('on')},2400)};
/* الهلال يزيد نوره مع إتمام الحلقات */
function moon(n){var k=.21+.79*n/14,q=29,rx=Math.abs(1-2*k)*q,sw=k<.5?0:1;return'<svg viewBox="-78.300 -78.300 156.600 156.600" aria-hidden="true"><defs><radialGradient id="mg"><stop offset=".34" stop-color="#ffeec4" stop-opacity=".62"/><stop offset=".6" stop-color="#ffeec4" stop-opacity=".2"/><stop offset=".82" stop-color="#ffeec4" stop-opacity=".043"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient><radialGradient id="ml" cx=".8" cy=".4" r="1"><stop offset="0" stop-color="#fffdf2"/><stop offset="1" stop-color="#ffe49a"/></radialGradient></defs><circle class="gl" r="78.300" fill="url(#mg)"/><g transform="rotate(28)"><circle class="dc" r="29"/><path d="M0,-29 A29,29 0 0 1 0,29 A'+rx.toFixed(2)+',29 0 0 '+sw+' 0,-29 Z" fill="url(#ml)" stroke="#fff6d2" stroke-width="1" stroke-linejoin="round"/></g></svg>'}
var done=get('done',[]);[].forEach.call(document.querySelectorAll('.moon'),function(m){m.innerHTML=moon(done.length)});
/* الوضع الليلي */
var mq=matchMedia('(prefers-color-scheme:dark)');function setT(d){H.classList.toggle('dk',d);$('tc').content=d?'#100d2a':'#ac92d3';[].forEach.call(document.querySelectorAll('[data-th]'),function(b){b.setAttribute('aria-label',d?'الوضع النهاري':'الوضع الليلي');b.querySelector('em').textContent=d?'نهاري':'ليلي';b.querySelector('svg').innerHTML=d?D.sun:D.mn})}
setT(H.classList.contains('dk'));mq.addEventListener&&mq.addEventListener('change',function(e){if(get('theme',null)===null)setT(e.matches)});
/* المشاركة */
function share(t){if(navigator.share)navigator.share({text:t}).catch(function(){});else window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener')}
function copy(t,m){var f=function(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();toast(m)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){toast(m)},f);else f()}
/* البطاقات المنبثقة */
var lastF;function openSh(id){lastF=document.activeElement;var s=$(id),d=$('dim');s.hidden=d.hidden=false;document.body.style.overflow='hidden';s.offsetWidth;s.classList.add('on');d.classList.add('on');var x=s.querySelector('.cx');x&&x.focus({preventScroll:true})}
function closeSh(){[].forEach.call(document.querySelectorAll('.sh.on'),function(s){s.classList.remove('on');setTimeout(function(){if(!s.classList.contains('on'))s.hidden=true},330)});$('dim').classList.remove('on');setTimeout(function(){if(!document.querySelector('.sh.on'))$('dim').hidden=true},330);if($('sx').hidden)document.body.style.overflow='';lastF&&lastF.focus&&lastF.focus({preventScroll:true})}
/* إضافة الموقع إلى الجوال */
var ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),andr=/Android/.test(ua),alone=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,bip=null,wv=ios?!/Safari\//.test(ua):/; wv\)/.test(ua);
addEventListener('beforeinstallprompt',function(e){e.preventDefault();bip=e});
function seg(k){[].forEach.call(document.querySelectorAll('.seg button'),function(b){b.setAttribute('aria-selected',b.dataset.seg===k)});$('sp-i').hidden=k!=='i';$('sp-a').hidden=k!=='a'}
function install(){hit('idafa');if(bip){bip.prompt();bip.userChoice.then(function(){bip=null});return}seg(andr?'a':'i');$('wv').hidden=!wv;$('wv').textContent=andr?'أنت الآن داخل تطبيق آخر فافتح الموقع في كروم أولًا':'أنت الآن داخل تطبيق آخر فافتح الموقع في سفاري أولًا';openSh('inst')}
if(alone)[].forEach.call(document.querySelectorAll('[data-inst]'),function(b){b.hidden=true});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register(R+'sw.js',{scope:R}).catch(function(){});
/* البحث في النص المعتمد فقط */
var nz=function(t){return t.replace(/<[^>]+>/g,' ').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064A\s]/g,' ').replace(/\s+/g,' ').trim()};
var STOP={};'ما ماذا في من عن علي الي هو هي هل وش ايش كيف متي اذا لو انا او ثم مع حكم لي له لها الذي التي ولا لا و يا ان كان كانت هذا هذه قبل بعد كل قد حتي عند يريد ابغي ابي اريد وانا لم ولم'.split(' ').forEach(function(w){STOP[w]=1});
var root=function(w){var x=w;if(x.length>4)x=x.replace(/^[وفبلك](?=ال)/,'');if(x.length>3&&x.indexOf('لل')===0)x=x.slice(2);if(x.length>4&&x.indexOf('ال')===0)x=x.slice(2);if(x.length>4)x=x.replace(/(ها|هم|نا|تي|ات|ين|ون)$/,'');if(x.length>3)x=x.replace(/[يه]$/,'');return x};
var U=D.idx.map(function(u){u.T=nz(u.t).split(' ').map(root);u.P=nz(u.p.join(' ')).split(' ').map(root);u.A=nz(u.a).split(' ').map(root);return u});
var has=function(a,k){return a.some(function(t){return t===k||(k.length>2&&t.indexOf(k)===0)||(t.length>2&&k.indexOf(t)===0&&k.length-t.length<3)})};
function find(q){var W=nz(q).split(' ').filter(function(w){return w.length>1&&!STOP[w]}).map(root);if(!W.length)return[];return U.map(function(u,i){var s=0,n=0;W.forEach(function(k){var a=has(u.A,k)?5:has(u.T,k)?4:has(u.P,k)?3:0;if(a)n++;s+=a});return{u:u,s:s,n:n,i:i}}).filter(function(r){return r.n===W.length||(W.length>2&&r.n>=W.length-1)}).sort(function(a,b){return b.n-a.n||b.s-a.s||a.i-b.i}).slice(0,6)}
/* السطر الأقرب للسؤال، ومعه السطر الذي يكمله */
function snip(u,q){var W=nz(q).split(' ').filter(function(w){return w.length>1&&!STOP[w]}).map(root),b=0,m=-1;u.p.forEach(function(l,i){var L=nz(l).split(' ').map(root),n=W.filter(function(k){return has(L,k)}).length;if(n>m){m=n;b=i}});if(m===0)b=u.p.length>1&&/ذلك$/.test(u.p[0])?1:0;var o=u.p[b];if(u.p[b+1]&&/^ف/.test(u.p[b+1]))o+=' '+u.p[b+1];return o}
function mk(t,q){var W=nz(q).split(' ').filter(function(w){return w.length>1&&!STOP[w]}).map(root);return t.split(/(\s+)/).map(function(x){var r=root(nz(x));return r&&W.some(function(k){return r===k||(k.length>2&&r.indexOf(k)===0)||(r.length>2&&k.indexOf(r)===0&&k.length-r.length<3)})?'<mark>'+x+'</mark>':x}).join('')}
var sTm;function drawS(){var q=$('sxi').value.trim(),B=$('sxr');$('sxc').hidden=!q;clearTimeout(sTm);if(!q){B.innerHTML=$('sugT').innerHTML;return}var L=find(q);
if(!L.length){B.innerHTML='<p class="note">لم أجد هذه المسألة في الحلقات المنشورة<br>وتُضاف حلقات جديدة بإذن الله</p>'+$('sugT').innerHTML;sTm=setTimeout(function(){hit('bahth-la-natija')},1500);return}
B.innerHTML='<div class="cnt">'+(L.length===1?'وجدنا موضعًا واحدًا':L.length===2?'وجدنا موضعين':'وجدنا '+AR(L.length)+' مواضع')+'</div>'+L.map(function(r){return'<a class="r" href="'+R+r.u.h+'">'+(r.u.c?r.u.c.replace('@R@',R):D.calic)+'<div><em>'+r.u.e+'</em><b>'+r.u.t+'</b><p>'+mk(snip(r.u,q),q)+'</p></div></a>'}).join('');sTm=setTimeout(function(){hit('bahth')},1500)}
function openS(){$('sx').hidden=false;document.body.style.overflow='hidden';drawS();$('sxi').focus();try{history.pushState({sx:1},'')}catch(e){}}
function hideS(){if($('sx').hidden)return;$('sx').hidden=true;document.body.style.overflow=''}
addEventListener('popstate',hideS);
$('sxi').addEventListener('input',drawS);$('sxi').addEventListener('keydown',function(e){if(e.key==='Enter')e.target.blur()});
addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(document.querySelector('.sh.on'))closeSh();else if(!$('sx').hidden)history.back()});
$('sxr').addEventListener('click',function(e){var a=e.target.closest('a.r');if(!a)return;var u=new URL(a.href);if(u.pathname===location.pathname){e.preventDefault();hideS();try{history.replaceState(null,'',u.hash)}catch(x){}goHash()}});
/* النقرات العامة */
document.addEventListener('click',function(e){var b;if(b=e.target.closest('[data-do]')){var k=b.dataset.do;
if(k==='theme'){var d=!H.classList.contains('dk');setT(d);put('theme',d?'dark':'light');hit(d?'layli':'nahari')}
else if(k==='search')openS();else if(k==='sback')history.back();else if(k==='sclr'){$('sxi').value='';drawS();$('sxi').focus()}
else if(k==='sug'){$('sxi').value=b.dataset.q;drawS();$('sx').scrollTop=0}
else if(k==='share'){share(b.dataset.t||D.share);hit('musharaka')}
else if(k==='copy')copy(b.dataset.t,'نُسخ الرابط');
else if(k==='inst')install();else if(k==='close')closeSh();else if(k==='got'){put('inst',{no:1});closeSh()}else if(k==='later'){put('inst',{t:Date.now()});closeSh()}
else if(k==='seg')seg(b.dataset.seg);else if(k==='soon')toast('قريبًا بإذن الله');
else if(k==='sit'){var s=D.sit[b.dataset.i];$('stT').textContent=s.t;$('stB').innerHTML=s.h;$('stA').href=R+s.u;openSh('sitsh');hit('hadatha')}
else if(k==='src'){var p=b.closest('.card').querySelector('.sr');p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden)}}
else if(e.target.id==='dim')closeSh()});
document.addEventListener('touchstart',function(){},{passive:true});
var cnt=function(n,one,two,few,many){return n===1?one:n===2?two:n<=10?AR(n)+' '+few:AR(n)+' '+many};
/* الرئيسية */
if($('gs')){var ts=[].slice.call(document.querySelectorAll('.tabs button'));var tab=function(i){ts.forEach(function(t,j){t.setAttribute('aria-selected',i===j)});[].forEach.call(document.querySelectorAll('#gs section'),function(s,j){s.hidden=i!==j})};ts.forEach(function(t,i){t.onclick=function(){tab(i)}});var nw=document.querySelector('#gs .nw');tab(nw?Math.max(0,[].indexOf.call(document.querySelectorAll('#gs section'),nw.closest('section'))):0);
done.forEach(function(n){var d=document.querySelector('.door[data-n="'+n+'"]');d&&d.classList.add('dn')});
var last=get('last',0);if(last){$('go').textContent='تابع من حيث توقفت';$('go').href=last+'/'+get('step','')}
if(done.length&&done.length<14)$('pr').textContent='أتممت '+cnt(done.length,'حلقة واحدة','حلقتين','حلقات','حلقة')+' وبقيت '+cnt(14-done.length,'حلقة واحدة','حلقتان','حلقات','حلقة')+' ليكتمل القمر';if(done.length===14)$('pr').textContent='اكتمل القمر فالحمد لله';
$('hd2').onclick=function(e){e.preventDefault();$('hadatha').scrollIntoView({behavior:'smooth'})};
var v=get('v',0)+1;put('v',v);var st=get('inst',null);if((ios||andr)&&!alone&&v>=3&&(!st||(!st.no&&Date.now()-st.t>6048e5)))setTimeout(function(){if($('sx').hidden&&!document.querySelector('.sh.on'))install()},6000)}
/* صفحة الحلقة */
var goHash=function(){};
if($('ep')){var E=D.ep,tb=[].slice.call(document.querySelectorAll('.st button')),pn=['p0','p1','p2'];put('last',E.n);var seen=get('st'+E.n,[]);
var mark=function(i){if(seen.indexOf(i)<0){seen.push(i);put('st'+E.n,seen)}paint()},paint=function(){tb.forEach(function(b,i){b.classList.toggle('dn',seen.indexOf(i)>=0&&b.getAttribute('aria-selected')!=='true')})};
var step=function(i,k){tb.forEach(function(b,j){b.setAttribute('aria-selected',i===j)});pn.forEach(function(p,j){$(p).hidden=i!==j});if(i!==0)vd.pause();if(i===1)mark(1);paint();put('step',['','#raji','#ikhtabir'][i]);if(k){try{history.replaceState(null,'',['#','#raji','#ikhtabir'][i])}catch(e){}scrollTo({top:0})}};
var vd=$('vd');$('pl').onclick=function(){vd.controls=true;$('pl').hidden=true;var p=vd.play();p&&p.catch&&p.catch(function(){$('pl').hidden=false;vd.controls=false})};
vd.addEventListener('play',function(){$('pl').hidden=true;vd.controls=true;if(!vd.h){vd.h=1;hit('mushahada-'+E.n)}});vd.addEventListener('error',function(){toast('تعذر تحميل المقطع فتأكد من الاتصال')});
vd.addEventListener('ended',function(){mark(0);hit('itmam-'+E.n);if(document.fullscreenElement)document.exitFullscreen().catch(function(){});try{vd.webkitExitFullscreen&&vd.webkitDisplayingFullscreen&&vd.webkitExitFullscreen()}catch(e){}vd.currentTime=0;vd.controls=false;$('pl').hidden=false});
tb.forEach(function(b,i){b.onclick=function(){step(i,1)}});[].forEach.call(document.querySelectorAll('[data-step]'),function(b){b.onclick=function(){step(+b.dataset.step,1)}});
var shuf=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a};
var Q;var start=function(l,re){Q={l:l,k:0,ok:0,bad:[],re:re};drawQ()};
var drawQ=function(){var q=E.q[Q.l[Q.k]];Q.o=shuf([0,1,2]);$('qz').innerHTML='<div class="card"><div class="qh"><h3>'+(Q.re?'أعد ما أخطأت فيه':'اختبر نفسك')+'</h3><span>السؤال '+AR(Q.k+1)+' من '+AR(Q.l.length)+'</span></div><div class="pb"><i style="width:'+(100*(Q.k+1)/Q.l.length)+'%"></i></div><p class="q1" id="q1" tabindex="-1">'+q.q+'</p>'+'<div class="ops">'+Q.o.map(function(o){return'<button class="op" data-o="'+o+'">'+'<span>'+q.o[o]+'</span></button>'}).join('')+'</div><div id="wy" aria-live="polite"></div></div><button class="b1 big" id="nq" hidden>'+(Q.k+1<Q.l.length?'السؤال التالي':'اعرف نتيجتك')+'</button>';
[].forEach.call(document.querySelectorAll('.op'),function(b){b.onclick=function(){var o=+b.dataset.o,g=o===0;if(g)Q.ok++;else Q.bad.push(Q.l[Q.k]);[].forEach.call(document.querySelectorAll('.op'),function(x){x.disabled=true;if(+x.dataset.o===0){x.classList.add('g');x.innerHTML+=sv(OK,20)}});if(!g){b.classList.add('r2');b.innerHTML+=sv(NO,20)}
$('wy').innerHTML='<div class="why"><b>'+(g?'أحسنت':'الصواب: '+q.o[0])+'</b>'+q.w+'<small>المصدر: '+q.s+'</small></div>';$('nq').hidden=false;var r=$('nq').getBoundingClientRect();if(r.bottom>innerHeight-10)scrollBy({top:r.bottom-innerHeight+20,behavior:'smooth'})}});
$('nq').onclick=function(){Q.k++;if(Q.k<Q.l.length){drawQ();scrollTo({top:0});$('q1').focus({preventScroll:true})}else fin()}};
var fin=function(){var n=Q.l.length,f=Q.ok===n;if(!Q.re){mark(2);if(done.indexOf(E.n)<0){done.push(E.n);put('done',done)}hit('ikhtibar-'+E.n)}
$('qz').innerHTML='<div class="res"><div class="moon">'+moon(done.length)+'</div><div class="sc"></div><h2>'+(f?'ما شاء الله':'أحسنت')+'</h2><p>أصبت في '+AR(Q.ok)+' من '+AR(n)+'</p></div><p class="gr">'+E.fin+'</p><div class="bts">'+(Q.bad.length?'<button class="b1" id="rb">أعد ما أخطأت فيه</button><button class="b2" id="ra">أعد الاختبار</button>':'<button class="b1" data-do="share" data-t="'+E.share.replace(/"/g,'&quot;')+'">شارك الحلقة</button><button class="b2" id="ra">أعد الاختبار</button>')+'</div>'+(Q.bad.length?'<div class="card"><h3>راجع أخطاءك</h3>'+Q.bad.map(function(i){return'<p class="l"><b>'+E.q[i].q+'</b><br><span class="sw">'+E.q[i].o[0]+'</span></p>'}).join('')+'</div>':'')+$('nxT').innerHTML;var bad=Q.bad;$('rb')&&($('rb').onclick=function(){start(shuf(bad),1);scrollTo({top:0})});$('ra').onclick=function(){start(all());scrollTo({top:0})};scrollTo({top:0})};
var all=function(){return shuf(E.q.map(function(_,i){return i}))};start(all());
goHash=function(){var h=location.hash.slice(1);if(h==='ikhtabir')step(2);else if(h==='raji')step(1);else if(/^[rt]\d/.test(h)&&$(h)){step(1);var c=$(h);setTimeout(function(){c.scrollIntoView({block:'center'});c.classList.add('hit');setTimeout(function(){c.classList.remove('hit')},2600)},60)}else step(0)};goHash();addEventListener('hashchange',goHash)}
})();
