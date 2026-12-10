/* ثلاثة الأصول: منطق الموقع المشترك */
(function(){
"use strict";
var BASE = document.documentElement.getAttribute('data-base') || './';
var FEEDBACK_URL = 'https://forms.gle/aD7tdsUDp1bom9Nc7'; // مؤقت: نموذج «أرحنا بها»
var FEEDBACK_PREFILL = ''; // رابط التعبئة المسبقة لنموذج الموقع، وفيه {WHERE} مكان الموضع
var KEY = 'usul-tajriba-v1';
var AR = '٠١٢٣٤٥٦٧٨٩';
function ar(n){return String(n).replace(/\d/g,function(d){return AR[d]})}

var GROUPS = [
 {t:'المقدمات', l:[1,2]},
 {t:'الأصل الأول: معرفة العبد ربه', l:[3,4]},
 {t:'الأصل الثاني: معرفة الدين', l:[5,6,7,8]},
 {t:'الأصل الثالث: معرفة النبي ﷺ', l:[9,10,11,12]}
];
/* p: صفحات المتن في «متون طالب العلم، المستوى الثاني» */
var LESSONS = {
 1:{t:'المقدمة والمسائل الأربع', url:'d1/', p:'١٩–٢٠'},
 2:{t:'المسائل الثلاث والحنيفية', url:'d2/', p:'٢١–٢٣'},
 3:{t:'معرفة العبد ربه', url:'d3/', p:'٢٤–٢٧'},
 4:{t:'أنواع العبادة وأدلتها', url:'d4/', p:'٢٧–٣١'},
 5:{t:'معرفة الدين ومراتبه وأركان الإسلام', url:'d5/', p:'٣٢–٣٥'},
 6:{t:'الإيمان وأركانه (١)', url:'d6/', p:'٣٦'},
 7:{t:'الإيمان وأركانه (٢)', url:'d7/', p:'٣٦'},
 8:{t:'الإحسان وحديث جبريل', url:'d8/', p:'٣٧–٤٠'},
 9:{t:'معرفة النبي ﷺ', url:'d9/', p:'٤١–٤٣'},
 10:{t:'الهجرة ووفاة النبي ﷺ', url:'d10/', p:'٤٣–٤٦'},
 11:{t:'البعث والحساب', url:'d11/', p:'٤٦'},
 12:{t:'دعوة الرسل والطاغوت والخاتمة', url:'d12/', p:'٤٧–٤٩'}
};
var SEC_NAMES = {sharh:'الشرح', muraja:'المراجعة', ikhtibar:'الاختبار'};
function ico(d,sz){return '<svg viewBox="0 0 24 24" width="'+(sz||20)+'" height="'+(sz||20)+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'}
var I = {
  book:'<path d="M12 6.5C10 5 7.5 4.6 4 5v13c3.5-.4 6 0 8 1.5 2-1.5 4.5-1.9 8-1.5V5c-3.5-.4-6 0-8 1.5Z"/><path d="M12 6.5v13"/>',
  cards:'<rect x="7" y="4" width="12" height="14" rx="2"/><path d="M5 8v10a2 2 0 0 0 2 2h9"/>',
  check:'<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 3h6v4H9z"/><path d="m9 14 2 2 4-4"/>',
  screen:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  share:'<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  lines:'<path d="M6 6h12M6 10h12M6 14h12M6 18h8"/>'
};
function setChip(b,icon,label){ b.innerHTML=ico(I[icon],19)+'<span>'+label+'</span>'; }


/* الكلمة الرابطة تلتصق بما بعدها، فلا يُختم بها سطر */
var GLUE=/(^|[\s«(])([وف]?(?:في|من|على|عن|إلى|أن|إن|ما|لا|لم|لن|قد|ثم|أو|أي|أم|إلا|إذا|لو|مع|يا|بل|كما|التي|الذي|هو|هي))\s+/g;
function glue(t){ return String(t).replace(GLUE,function(m,a,w){return a+w+'\u00A0'}).replace(/\s+ﷺ/g,'\u00A0ﷺ'); }
function glueNodes(root){
  if(!root) return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentNode.closest('.q,script,style')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
  var n; while((n=w.nextNode())){ var v=glue(n.nodeValue); if(v!==n.nodeValue) n.nodeValue=v; }
}

/* حفظ التقدم في المتصفح، مع تحمّل غيابه */
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
var S = load(); S.l = S.l || {};
var PREV = S.last ? JSON.parse(JSON.stringify(S.last)) : null;

function toast(msg){
  var t=document.querySelector('.toast'); if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}
  t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){t.classList.remove('on')},2600);
}
function copy(text,msg){
  if(navigator.clipboard){navigator.clipboard.writeText(text).then(function(){toast(msg)},function(){toast(text)})}else{toast(text)}
}

/* فهرس الدروس */
function renderIndex(el, here){
  var h='';
  GROUPS.forEach(function(g){
    h+='<section class="group"><h2>'+g.t+'</h2><ul class="lessons">';
    g.l.forEach(function(n){
      var L=LESSONS[n], st=S.l[n]||{}, cls='lesson', s='يُضاف قريبًا';
      if(L.url){ s = st.done ? ('أتممته، '+ar(st.score)+' من '+ar(st.total||10)) : (st.sec ? ('وصلت إلى '+SEC_NAMES[st.sec]) : 'متاح'); if(st.done) cls+=' done'; }
      else cls+=' soon';
      if(here===n) cls+=' here';
      if(L.url && PREV && PREV.n===n && !st.done) s='<span class="stop">هنا توقفت</span>';
      var inner='<span class="n">'+ar(n)+'</span><span class="t">'+L.t+'</span><span class="s">'+s+'</span>'+(L.url?'<span class="chev" aria-hidden="true">‹</span>':'');
      h+= L.url ? '<li><a class="'+cls+'" href="'+BASE+L.url+'">'+inner+'</a></li>' : '<li><div class="'+cls+'" aria-disabled="true">'+inner+'</div></li>';
    });
    h+='</ul></section>';
  });
  var T=S.l[13]||{}, tc='lesson'+(T.done?' done':'')+(here===13?' here':''), ts=T.done?('أتممته، '+ar(T.score)+' من '+ar(T.total||24)):'٢٤ سؤالًا من الدروس كلها';
  h+='<section class="group"><h2>بعد الدروس</h2><ul class="lessons"><li><a class="'+tc+'" href="'+BASE+'shamil/"><span class="n">✓</span><span class="t">الاختبار الشامل</span><span class="s">'+ts+'</span><span class="chev" aria-hidden="true">‹</span></a></li></ul></section>';
  el.innerHTML=h;
}

/* الرئيسية */
function home(){
  var idx=document.getElementById('index'); if(idx) renderIndex(idx);
  var bks=document.querySelector('.books');
  if(bks){ var seen=false; try{seen=sessionStorage.getItem('usul-books')}catch(e){}
    if(!seen){ bks.classList.add('enter'); try{sessionStorage.setItem('usul-books','1')}catch(e){} } }
  var cta=document.getElementById('cta'); if(!cta) return;
  var ilink='<a class="ilink" href="#index">فهرس الدروس</a>';
  var last=S.last, first=null;
  for(var n=1;n<=12;n++){ if(LESSONS[n].url){first=n;break} }
  if(false){
    var L=LESSONS[last.n], short=L.t.replace(/ وحديث جبريل$/,'');
    var qa=S.l[last.n]&&S.l[last.n].qa, done=S.l[last.n]&&S.l[last.n].done;
    var small = (last.sec==='ikhtibar'&&qa&&qa.order) ? 'توقفت عند السؤال '+ar(Math.min(qa.i+1,qa.order.length))+' من '+ar(qa.order.length)+' في اختبار'
              : last.sec==='ikhtibar' ? 'توقفت عند اختبار' : last.sec==='muraja' ? 'توقفت عند مراجعة' : 'توقفت عند شرح';
    if(done && !(qa&&qa.order)) small='أتممت';
    var segt = (last.sec==='sharh' && last.segt) ? '<small class="segt">'+last.segt+'</small>' : '';
    var hash = (last.sec==='sharh' && last.seg) ? '#'+last.seg : (last.sec?'#'+last.sec:'');
    var book='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"><path d="M12 6.5C10 5 7.5 4.6 4 5v13c3.5-.4 6 0 8 1.5 2-1.5 4.5-1.9 8-1.5V5c-3.5-.4-6 0-8 1.5Z"/><path d="M12 6.5v13"/></svg>';
    cta.innerHTML='<div class="mark"><span class="rib" aria-hidden="true">'+book+'</span><span class="tx"><small class="lead">'+small+'</small><strong>درس '+short+'</strong>'+segt+'<small>الدرس '+ar(last.n)+' من ١٢</small><small>تقدّمك محفوظ على هذا الجهاز</small></span>'+
      '<a class="btn btn-main" href="'+BASE+L.url+hash+'">تابع الدرس</a></div>'+ilink;
  }else{
    var lbl = first===1 ? 'ابدأ الدرس الأول' : 'ابدأ الدرس التجريبي';
    cta.innerHTML='<a class="btn btn-main" href="'+BASE+LESSONS[first].url+'">'+lbl+'</a>'+ilink+
      '<span class="where">الدرس '+ar(first)+': '+LESSONS[first].t+'</span>';
  }
}

/* الدرس */
function lesson(){
  var body=document.body, N=+body.getAttribute('data-lesson'); if(!N) return;
  var side=document.getElementById('side-index'); if(side) renderIndex(side,N);
  var st=S.l[N]=S.l[N]||{};
  var TEST=(N===13);
  function remember(sec){ if(TEST) return; st.sec=sec; curSec=sec; var L0={n:N,sec:sec}; if(sec==='sharh'&&st.seg){L0.seg=st.seg; var sg=document.getElementById(st.seg); if(sg) L0.segt=segTitle(sg);} S.last=L0; save(S); if(typeof showPos==='function') showPos(); }
  remember(st.sec||'sharh');

  /* أيقونات المراحل والأدوات */
  var SI={sharh:'book',muraja:'cards',ikhtibar:'check'};
  [].forEach.call(document.querySelectorAll('.steps a'),function(a){ var id=a.getAttribute('href').slice(1); if(SI[id]) a.innerHTML=ico(I[SI[id]],18)+'<span>'+SEC_NAMES[id]+'</span>'; });
  var wb0=document.getElementById('whole-btn'), pb0=document.getElementById('present-btn'), sb0=document.getElementById('share-btn');
  if(wb0){ setChip(wb0,'lines','قراءة المتن متصلًا'); wb0.classList.add('lead'); }
  if(pb0) setChip(pb0,'screen','عرض للطلاب');
  if(sb0) setChip(sb0,'share',sb0.textContent.trim()||'شارك الدرس');

  /* موضع الطالب: المقطع كذا من كذا */
  var segs=[].slice.call(document.querySelectorAll('#sharh .seg'));
  var stepsBar=document.querySelector('.steps'), pos=null;
  if(stepsBar && segs.length){ pos=document.createElement('p'); pos.className='pos'; pos.setAttribute('aria-live','polite'); stepsBar.insertAdjacentElement('afterend',pos);
    var fixTop=function(){ pos.style.top=stepsBar.offsetHeight+'px'; }; fixTop(); window.addEventListener('resize',fixTop); }
  function segTitle(sg){ var a=sg.querySelector('.aud'); var h=sg.querySelector('.seg-h'); return (a&&a.getAttribute('data-title'))||(h&&h.textContent)||''; }
  var curSec='sharh';
  function showPos(){ if(!pos) return; pos.textContent = (curSec==='sharh' && st.seg && segs.length) ? ('المقطع '+ar(segs.map(function(x){return x.id}).indexOf(st.seg)+1)+' من '+ar(segs.length)) : ''; pos.style.display=pos.textContent?'':'none'; }
  if('IntersectionObserver' in window && segs.length){
    var so=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting && !TEST){
      st.seg=e.target.id; S.last={n:N,sec:'sharh',seg:e.target.id,segt:segTitle(e.target)}; save(S); showPos(); } }); },{rootMargin:'-30% 0px -60% 0px'});
    segs.forEach(function(sg){so.observe(sg)});
  }

  /* شريط الأقسام وتتبع موضع القراءة */
  var links=[].slice.call(document.querySelectorAll('.steps a'));
  var secs=['sharh','muraja','ikhtibar'].map(function(id){return document.getElementById(id)});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){
        links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)});
        remember(e.target.id);
      }});
    },{rootMargin:'-45% 0px -50% 0px'});
    secs.forEach(function(s){s&&io.observe(s)});
  }

  /* قراءة المتن متصلًا */
  var wb=document.getElementById('whole-btn');
  if(wb) wb.addEventListener('click',function(){
    var on=body.classList.toggle('whole-on'); wb.setAttribute('aria-pressed',on);
    setChip(wb, on?'book':'lines', on ? 'عرض الشرح مع المتن' : 'قراءة المتن متصلًا');
  });

  /* عرض للطلاب */
  var pb=document.getElementById('present-btn');
  if(pb) pb.addEventListener('click',function(){
    var on=body.classList.toggle('present'); pb.setAttribute('aria-pressed',on);
    setChip(pb,'screen', on ? 'إنهاء العرض' : 'عرض للطلاب');
    showCard(0);
  });

  /* مشاركة الدرس */
  var sb=document.getElementById('share-btn');
  if(sb) sb.addEventListener('click',function(){
    var q=body.getAttribute('data-share'), url=location.href.split('#')[0];
    if(navigator.share){ navigator.share({title:document.title,text:q,url:url}).catch(function(){}); }
    else copy(q+'\n'+url,'نُسخ السؤال والرابط');
  });

  /* ملاحظة على فقرة */
  document.addEventListener('click',function(e){
    var b=e.target.closest('.fb'); if(!b) return;
    var where='ثلاثة الأصول · الدرس '+ar(N)+' · '+b.getAttribute('data-where');
    if(FEEDBACK_PREFILL){ window.open(FEEDBACK_PREFILL.replace('{WHERE}',encodeURIComponent(where)),'_blank','noopener'); return; }
    copy(where,'نُسخ موضع الفقرة، الصقه في ملاحظتك');
    setTimeout(function(){window.open(FEEDBACK_URL,'_blank','noopener')},500);
  });

  /* بطاقات تذكّر */
  var cards=[].slice.call(document.querySelectorAll('.card'));
  cards.forEach(function(c){
    c.querySelector('.show').addEventListener('click',function(){c.classList.add('open')});
  });
  var ci=0, pp=document.getElementById('pprev'), pn=document.getElementById('pnext'), cc=null;
  if(pp&&pn){ var pnav=pp.parentNode; pnav.insertBefore(pp,pn);
    pp.innerHTML='<span aria-hidden="true">→</span> السابقة'; pn.innerHTML='التالية <span aria-hidden="true">←</span>'; pp.setAttribute('aria-label','البطاقة السابقة'); pn.setAttribute('aria-label','البطاقة التالية');
    cc=document.createElement('p'); cc.className='ccount'; cc.setAttribute('aria-live','polite'); pnav.insertAdjacentElement('afterend',cc); }
  function showCard(i){ if(!cards.length) return; ci=Math.max(0,Math.min(cards.length-1,i));
    cards.forEach(function(c,k){c.classList.toggle('cur',k===ci); if(k===ci) c.classList.remove('open')});
    if(pp) pp.disabled=(ci===0); if(pn) pn.disabled=(ci===cards.length-1);
    if(cc) cc.textContent='البطاقة '+ar(ci+1)+' من '+ar(cards.length); }
  if(pp) pp.addEventListener('click',function(){showCard(ci-1)});
  if(pn) pn.addEventListener('click',function(){showCard(ci+1)});

  /* الانتقال إلى موضع في الدرس مع إبراز قصير */
  var backq=document.getElementById('backq');
  function goTo(id, fromQuiz){
    var el=document.getElementById(id); if(!el) return;
    if(body.classList.contains('whole-on')) wb.click();
    var det=el.closest('details'); if(det) det.open=true;
    var bar=document.querySelector('.steps'), off=(bar?bar.offsetHeight:0)+14;
    var y=el.getBoundingClientRect().top+window.pageYOffset-off;
    var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:Math.max(0,y),behavior:reduce?'auto':'smooth'});
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    setTimeout(function(){el.classList.remove('flash')},1900);
    if(fromQuiz){ backq.classList.add('on'); }
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-go]'); if(!a) return; e.preventDefault();
    goTo(a.getAttribute('data-go'), a.hasAttribute('data-fromquiz'));
  });
  if(backq) backq.addEventListener('click',function(){
    backq.classList.remove('on');
    var bar=document.querySelector('.steps'), off=(bar?bar.offsetHeight:0)+10;
    window.scrollTo({top:box.getBoundingClientRect().top+window.pageYOffset-off,behavior:'smooth'});
  });

  /* الاختبار */
  var Q=window.QUIZ||[], box=document.getElementById('quiz'); if(!box||!Q.length) return;
  var order, i, answers, picked, wrongOnly=false;
  function shuffle(a){a=a.slice();for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1));var t=a[k];a[k]=a[j];a[j]=t}return a}
  function persist(){ st.qa={order:order,i:i,answers:answers,picked:picked,wrongOnly:wrongOnly}; save(S); }
  function start(only){
    order = only ? only : Q.map(function(_,k){return k});
    wrongOnly=!!only; i=0; answers={}; picked={};
    persist(); draw();
  }
  function resume(){
    var q=st.qa; if(!q||!q.order||q.i>=q.order.length) return false;
    order=q.order; i=q.i; answers=q.answers||{}; picked=q.picked||{}; wrongOnly=!!q.wrongOnly;
    draw(); return true;
  }
  function draw(){
    if(i>=order.length) return finish();
    var k=order[i], q=Q[k];
    var opts=shuffle(q.o.map(function(t,j){return {t:t,ok:j===0}}));
    var h='<div class="qn"><span>السؤال '+ar(i+1)+' من '+ar(order.length)+'</span>'+(q.l?'<span>من الدرس '+ar(q.l)+'</span>':'')+(wrongOnly?'<span>مراجعة ما أخطأت فيه</span>':'')+'</div>'+
      '<div class="bar"><i style="width:'+(i/order.length*100)+'%"></i></div>'+
      '<p class="qt">'+glue(q.q)+'</p><div class="opts">';
    opts.forEach(function(o){h+='<button class="opt" data-ok="'+(o.ok?1:0)+'">'+glue(o.t)+'</button>'});
    h+='</div><div id="fbk"></div>';
    box.innerHTML=h;
    var bs=[].slice.call(box.querySelectorAll('.opt'));
    bs.forEach(function(b){b.addEventListener('click',function(){pick(b,k)})});
    if(k in answers){ var pb=bs.filter(function(b){return b.textContent.replace(/\u00A0/g,' ')===String(picked[k]).replace(/\u00A0/g,' ')})[0]||bs[0]; show(pb,k); }
  }
  function pick(b,k){
    answers[k]=b.getAttribute('data-ok')==='1'; picked[k]=b.textContent; persist(); show(b,k);
  }
  function show(b,k){
    var q=Q[k], ok=answers[k];
    [].forEach.call(box.querySelectorAll('.opt'),function(x){x.disabled=true; if(x.getAttribute('data-ok')==='1') x.classList.add('right')});
    if(!ok) b.classList.add('wrong');
    box.querySelector('.bar i').style.width=((i+1)/order.length*100)+'%';
    document.getElementById('fbk').innerHTML=
      '<div class="fbk '+(ok?'ok':'bad')+'"><b><span class="sym" aria-hidden="true">'+(ok?'✓':'✗')+'</span>'+(ok?'إجابة صحيحة':'ليست هذه، والجواب الصحيح')+'</b>'+(ok?'':'<strong class="ra">'+glue(q.o[0])+'</strong>')+'<span>'+glue(q.w)+'</span></div>'+
      '<div class="qnav"><button class="btn btn-main" id="qnext">'+(i+1<order.length?'السؤال التالي':'عرض النتيجة')+'</button>'+
      (q.a.indexOf('/')>=0 ? '<a class="btn btn-line" href="'+q.a+'">اقرأ العبارة في الدرس '+ar(q.l)+'</a>' : '<a href="#" class="btn btn-line" data-go="'+q.a+'" data-fromquiz>اقرأ العبارة في الدرس</a>')+'</div>';
    document.getElementById('qnext').addEventListener('click',function(){
      i++; persist(); draw();
      var bar=document.querySelector('.steps'), off=(bar?bar.offsetHeight:0)+10;
      window.scrollTo({top:box.getBoundingClientRect().top+window.pageYOffset-off,behavior:'smooth'});
    });
    var bq=document.getElementById('backq'); if(bq) bq.textContent='عُد إلى السؤال '+ar(i+1);
  }
  function finish(){
    var wrong=order.filter(function(k){return !answers[k]});
    if(!wrongOnly){
      var score=order.length-wrong.length;
      st.done=true; st.score=Math.max(score, st.score||0); st.total=order.length; st.wrong=wrong; save(S);
    }
    var total=Q.length, sc=wrongOnly ? (total-wrong.length) : (order.length-wrong.length);
    var h='<div class="result"><svg class="tick" viewBox="0 0 44 44" fill="none" aria-hidden="true"><circle cx="22" cy="22" r="20" stroke="var(--line)" stroke-width="2"/><path d="M13 23l6 6 12-13" stroke="var(--ok)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    if(!wrongOnly){
      h+='<div class="big">'+(wrong.length? (TEST?'أتممت الاختبار الشامل':'أتممت الدرس') : 'ما شاء الله، أحسنت')+'</div>'+
        '<p>أجبت عن '+ar(order.length-wrong.length)+' من '+ar(order.length)+'</p>';
      if(TEST && wrong.length){
        var ls=[]; wrong.forEach(function(k){ var n=Q[k].l; if(ls.indexOf(n)<0) ls.push(n); }); ls.sort(function(a,b){return a-b});
        h+='<p>راجع هذه الدروس<br><span style="white-space:nowrap">'+ls.map(function(n){return '<a href="'+BASE+LESSONS[n].url+'">'+ar(n)+'</a>'}).join('، ')+'</span></p>';
      }
    }else{
      h+='<div class="big">'+(wrong.length?'بقي ما تحتاج إلى مراجعته':'أحسنت، صوّبت ما أخطأت فيه')+'</div>';
    }
    h+='<p class="saved">تقدّمك محفوظ على هذا الجهاز</p><div class="row">';
    if(wrong.length) h+='<button class="btn btn-main" id="rw">راجع ما أخطأت فيه ('+ar(wrong.length)+')</button>';
    var next=body.getAttribute('data-next');
    if(next) h+='<a class="btn btn-line" href="'+next+'">'+(body.getAttribute('data-next-label')||'انتقل إلى الدرس التالي')+'</a>';
    else if(!TEST) h+='<span class="btn btn-quiet" aria-disabled="true">الدرس التالي قريبًا</span>';
    h+='<button class="btn btn-quiet" id="again">أعد الاختبار كاملًا</button></div></div>';
    box.innerHTML=h;
    var rw=document.getElementById('rw'); if(rw) rw.addEventListener('click',function(){start(wrong)});
    document.getElementById('again').addEventListener('click',function(){start()});
    st.qa=null; save(S);
    renderIndex(side,N);
  }
  if(!resume()) start();
}


/* الاستماع إلى المتن: مشغّل واحد، ويتوقف عند نهاية المقطع */
function audio(){
  var boxes=[].slice.call(document.querySelectorAll('.aud')); if(!boxes.length) return;
  var A=new Audio(); A.preload='none'; var cur=null, list=[], li=0;
  var PLAY='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8.5 5.2c-.7-.4-1.5.1-1.5.9v11.8c0 .8.8 1.3 1.5.9l10-5.9c.7-.4.7-1.4 0-1.8z"/></svg><span>استمع</span>';
  var PAUSE='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="3.6" height="14" rx="1.4"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.4"/></svg><span>إيقاف</span>';
  var AGAIN='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>';
  boxes.forEach(function(b){ var pb=b.querySelector('.aud-b'); pb.innerHTML=PLAY; pb.setAttribute('aria-label','استمع إلى المقطع'); b.querySelector('.aud-r').innerHTML=AGAIN; });
  function ui(){ boxes.forEach(function(b){ var on=(b===cur && !A.paused), pb=b.querySelector('.aud-b'); b.classList.toggle('on',on); var want=on?'on':'off'; if(pb.getAttribute('data-st')!==want){ pb.innerHTML=on?PAUSE:PLAY; pb.setAttribute('data-st',want); } pb.setAttribute('aria-label',on?'إيقاف':'استمع إلى المقطع'); }); }
  function mmss(t){ t=Math.max(0,Math.floor(t||0)); return ar(Math.floor(t/60))+':'+ar(('0'+(t%60)).slice(-2)); }
  boxes.forEach(function(b){ var t=b.querySelector('.aud-t'); var tm=document.createElement('span'); tm.className='aud-time'; t.appendChild(tm);
    var er=document.createElement('span'); er.className='aud-err'; er.innerHTML='تعذّر تحميل الصوت <button class="aud-retry" type="button">أعد المحاولة</button>'; t.appendChild(er);
    er.querySelector('button').addEventListener('click',function(){ b.classList.remove('err'); var keep=li; load(b); li=keep; A.src=list[li]; A.play().catch(function(){}); }); });
  function prog(){ if(!cur) return; var bar=cur.querySelector('.aud-p i'); var d=A.duration||0, part=d?A.currentTime/d:0; var n=list.length||1; bar.style.width=((li+part)/n*100)+'%';
    var tm=cur.querySelector('.aud-time'); if(tm && isFinite(d) && d>0) tm.textContent=mmss(A.currentTime)+' / '+mmss(d)+(n>1?' · '+ar(li+1)+' من '+ar(n):''); }
  function load(b){ cur=b; list=(b.getAttribute('data-list')||b.getAttribute('data-src')).split('|'); li=0; A.src=list[0]; }
  boxes.forEach(function(b){
    b.querySelector('.aud-b').addEventListener('click',function(){
      if(cur!==b){ if(cur){A.pause(); cur.querySelector('.aud-p i').style.width='0'} load(b); A.play().catch(function(){}); }
      else if(A.paused) A.play(); else A.pause();
    });
    b.querySelector('.aud-r').addEventListener('click',function(){
      if(cur!==b){ if(cur){A.pause(); cur.querySelector('.aud-p i').style.width='0'} load(b); }
      else { li=0; if(A.src.indexOf(list[0].replace('../',''))<0) A.src=list[0]; }
      A.currentTime=0; A.play();
    });
  });
  A.addEventListener('play',ui); A.addEventListener('pause',ui); A.addEventListener('timeupdate',prog); A.addEventListener('loadedmetadata',prog);
  A.addEventListener('error',function(){ if(cur && A.getAttribute('src')){ cur.classList.add('err'); ui(); } });
  A.addEventListener('playing',function(){ if(cur) cur.classList.remove('err'); });
  A.addEventListener('ended',function(){ if(li+1<list.length){ li++; A.src=list[li]; A.play(); } else { ui(); prog(); } });
}

/* علامة «تابع»: لمن بدأ درسًا، تفتح نافذة صغيرة بآخر موضع */
function resumeMark(){
  var last=PREV, top=document.querySelector('.top'); if(!top||!last||!LESSONS[last.n]||!LESSONS[last.n].url) return;
  var L=LESSONS[last.n], st=S.l[last.n]||{}, qa=st.qa;
  var where = (last.sec==='ikhtibar'&&qa&&qa.order) ? 'السؤال '+ar(Math.min(qa.i+1,qa.order.length))+' من '+ar(qa.order.length)+' في الاختبار'
            : last.sec==='ikhtibar' ? 'الاختبار' : last.sec==='muraja' ? 'المراجعة' : (last.segt ? 'الشرح: '+last.segt : 'الشرح');
  var hash = (last.sec==='sharh' && last.seg) ? '#'+last.seg : (last.sec?'#'+last.sec:'');
  var rib='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>';
  var w=document.createElement('div'); w.className='rmk';
  w.innerHTML='<button class="rmk-b" type="button" aria-expanded="false" aria-controls="rmk-p">'+rib+'<span>تابع الدرس</span></button>'+
    '<div class="rmk-p" id="rmk-p" role="dialog" aria-label="آخر موضع وصلت إليه" hidden>'+
      '<small>توقفت عند '+where+'</small><strong>'+L.t+'</strong><small>الدرس '+ar(last.n)+' من ١٢</small>'+
      '<a class="btn btn-main" href="'+BASE+L.url+hash+'">تابع من حيث توقفت</a></div>';
  top.appendChild(w);
  var b=w.querySelector('.rmk-b'), pnl=w.querySelector('.rmk-p');
  function set(on){ pnl.hidden=!on; b.setAttribute('aria-expanded',on); }
  b.addEventListener('click',function(e){ e.stopPropagation(); set(pnl.hidden); });
  document.addEventListener('click',function(e){ if(!w.contains(e.target)) set(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') set(false); });
}

/* الوضع الليلي: يتبع إعداد الجهاز، ويمكن تبديله ويُحفظ الاختيار */
function themeBtn(){
  var top=document.querySelector('.top'); if(!top) return;
  var H=document.documentElement, mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
  function dark(){ var t=H.getAttribute('data-theme'); return t ? t==='dark' : !!(mq&&mq.matches); }
  var b=document.createElement('button'); b.type='button'; b.className='thm';
  b.innerHTML='<svg class="moon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>'+
              '<svg class="sun" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>';
  function lab(){ b.setAttribute('aria-label', dark()?'الوضع النهاري':'الوضع الليلي'); b.title=b.getAttribute('aria-label'); }
  b.addEventListener('click',function(){ var t=dark()?'light':'dark'; H.setAttribute('data-theme',t); try{localStorage.setItem('usul-theme',t)}catch(e){} lab(); });
  if(mq&&mq.addEventListener) mq.addEventListener('change',lab);
  lab(); top.appendChild(b);
}

document.addEventListener('DOMContentLoaded',function(){ glueNodes(document.body); home(); lesson(); audio(); resumeMark(); themeBtn(); glueNodes(document.getElementById('index')); glueNodes(document.getElementById('side-index')); });
})();
