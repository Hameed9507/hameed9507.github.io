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


/* ===== التنضيد: لا يتغير حرف من النص، وإنما تُحاط الكلمات المتلازمة بعنصر لا ينكسر ===== */
function glue(t){ return String(t); }
var HARAKAT=/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;
var PUNCT=/[«»()\[\]{}،؛:.؟!"'…\-–—]/g;
function bare(w){ return w.replace(HARAKAT,'').replace(PUNCT,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي'); }
/* كلمات قصيرة لا يُختم بها سطر: تلتصق بما بعدها */
var BEFORE=('في من علي عن الي ان ما لا لم لن قد ثم او اي ام الا اذا لو مع يا بل كما كي ص ابن بن ابو ابي ابا عبد ذو ذي الذي التي الذين لان بان لكن حتي كل بعض غير عند بين نحو مثل لما اذ').split(' ');
/* حروف الجر: الكلمة القصيرة قبلها لا تنفرد في آخر السطر («ويقع على وجوه») */
var PREP=('في من علي عن الي').split(' ');
/* ألفاظ تلتصق بما قبلها: «رحمه الله»، «عز وجل»، «رضي الله عنه»، «ﷺ» */
var AFTER=('عز جل الله تعالي وتعالي وجل وعلا عنه عنها عنهما عنهم السلام وسلم ﷺ بن به بها بهم له لها لهم لك بك لي بي لنا بنا فيه فيها منه منها').split(' ');
function isNum(w){ return /^[«(\[]?[٠-٩\d]+[٠-٩\d–\-\/هـ]*[)\]»،؛:.]*$/.test(w); }
function endsPunct(w){ return /[،؛:.؟!»)\]–]$/.test(w); }
function joinNext(a,b){
  if(endsPunct(a)) return false;
  var x=bare(a), y=bare(b), x2=x.replace(/^[وف]/,'');
  if(AFTER.indexOf(y)>=0 || b==='ﷺ' || isNum(b)) return true;
  if(PREP.indexOf(y)>=0 && /^[وف]/.test(x) && x.length>=3 && x.length<=5 && !/^[«﴿(]/.test(a)) return true;
  if(BEFORE.indexOf(x)>=0 || BEFORE.indexOf(x2)>=0) return true;
  if(x.length && x.length<=2 && ['هو','هي','هم','ها','هن'].indexOf(x2)<0 && AFTER.indexOf(x)<0 && AFTER.indexOf(x2)<0) return true;
  return false;
}
var SKIP='script,style,svg,.nw,.aud-time,.vn,.ref,textarea,input';
function protectText(n){
  var t=n.nodeValue, orn=/[\uFD3E\uFD3F]/.test(t); if(!orn && !/\S\s+\S/.test(t)) return;
  var parts=t.split(/(\s+)/); /* كلمة، فراغ، كلمة... */
  var words=[]; for(var i=0;i<parts.length;i+=2) words.push(parts[i]);
  var J=[]; for(i=0;i<words.length-1;i++) J.push(!!(words[i]&&words[i+1]&&joinNext(words[i],words[i+1])));
  /* حرف الجر مع اسم نكرة وصفته لا تفترق: «على وجه مخصوص» */
  for(i=0;i<J.length-1;i++){ var p0=bare(words[i]), p1=bare(words[i+1]||''), p2=bare(words[i+2]||'');
    if(PREP.indexOf(p0)>=0 && J[i] && p2 && !endsPunct(words[i+1]) && !/^ال/.test(p1) && !/^(ال|و|ف)/.test(p2) && BEFORE.indexOf(p2)<0 && AFTER.indexOf(p2)<0 && (p0+p1+p2).length<=14) J[i+1]=true; }
  /* السلسلة الطويلة (كالنسب) تُقسم قبل «بن» أو بعد لفظ الجلالة، لا بعد أداة */
  for(i=0;i<J.length;){ if(!J[i]){i++;continue;} var a=i; while(i<J.length&&J[i]) i++;
    var len=0; for(var k=a;k<=i;k++) len+=bare(words[k]).length;
    if(len>24){ var cut=-1; for(k=a;k<i;k++){ var nx=bare(words[k+1]); if(nx==='بن'||(bare(words[k])==='الله'&&BEFORE.indexOf(nx)>=0)) cut=k; } if(cut>=0) J[cut]=false; } }
  /* آخر كلمتين في الفقرة لا تفترقان إذا قصرتا */
  var last=words.length-1; if(!words[last]) last--;
  if(last>=1 && !n.nextSibling && bare(words[last]+words[last-1]).length<=13 && !endsPunct(words[last-1])) J[last-1]=true;
  if(J.indexOf(true)<0 && !orn) return;
  var f=document.createDocumentFragment(), i0=0;
  function flush(a,b){ /* الكلمات a..b متلازمة */
    var s=''; for(var k=a;k<=b;k++){ s+=parts[2*k]; if(k<b) s+=parts[2*k+1]; }
    if(!s) return;
    if(a===b && !/[\uFD3E\uFD3F]/.test(s)){ f.appendChild(document.createTextNode(s)); return; } /* قوس الآية لا ينفصل عن كلمته */
    var sp=document.createElement('span'); sp.className='nw'; sp.textContent=s; f.appendChild(sp);
  }
  for(i=0;i<words.length;i++){
    if(i<words.length-1 && J[i]) continue;
    flush(i0,i); if(i<words.length-1) f.appendChild(document.createTextNode(parts[2*i+1])); i0=i+1;
  }
  /* في الحاوية المرنة يبقى النص عنصرًا واحدًا حتى لا تتباعد كلماته */
  var par=n.parentNode, d=getComputedStyle(par).display;
  if(/flex|grid/.test(d)){ var box=document.createElement('span'); box.className='tw'; box.appendChild(f); par.replaceChild(box,n); }
  else par.replaceChild(f,n);
}
function protect(root){
  if(!root) return;
  /* رقم الآية والمرجع يلتصقان بالكلمة قبلهما */
  [].forEach.call(root.querySelectorAll('.vn,.ref'),function(el){
    if(el.closest('.q.blk')&&el.classList.contains('ref')) return;
    if(el.parentNode.classList&&el.parentNode.classList.contains('nw')) return;
    var p=el.previousSibling, tail; while(p&&p.nodeType===3&&!p.nodeValue){ var e0=p; p=p.previousSibling; e0.parentNode.removeChild(e0); }
    if(p&&p.nodeType===3){ var m=p.nodeValue.match(/(\S+\s*)$/); if(!m) return;
      var keep=p.nodeValue.slice(0,p.nodeValue.length-m[1].length), grab=m[1], mw;
      /* وما قبلها من أداة تلازمها: «مَا لَمْ يَعْلَمْ (٥)» */
      while((mw=keep.match(/(\S+)(\s+)$/)) && joinNext(mw[1],grab.trim().split(/\s+/)[0])){ grab=mw[0]+grab; keep=keep.slice(0,keep.length-mw[0].length); }
      p.nodeValue=keep; tail=document.createTextNode(grab); }
    else if(p&&p.nodeType===1&&p.classList.contains('nw')){ tail=p; }
    else if(p&&p.nodeType===1&&p.classList.contains('q')&&el.classList.contains('ref')){ tail=null; }
    else return;
    var sp=document.createElement('span'); sp.className='nw'; el.parentNode.insertBefore(sp,el);
    if(tail){ if(tail.parentNode) tail.parentNode.removeChild(tail); sp.appendChild(tail); }
    sp.appendChild(el);
    /* قوس الآية الخاتم وما يلاصقه من علامة لا ينفصل */
    var nx=sp.nextSibling; if(nx&&nx.nodeType===1&&nx.classList.contains('nw')&&/^[\uFD3E\uFD3F]/.test(nx.textContent)&&!/\s/.test(nx.textContent.charAt(0))){ sp.appendChild(document.createTextNode(nx.textContent)); nx.parentNode.removeChild(nx); }
    else if(nx&&nx.nodeType===3){ var mm=nx.nodeValue.match(/^[^\s]+/); if(mm){ nx.nodeValue=nx.nodeValue.slice(mm[0].length); sp.appendChild(document.createTextNode(mm[0])); } }
  });
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode; return (p.closest&&p.closest(SKIP))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
  var list=[],n; while((n=w.nextNode())) list.push(n);
  list.forEach(protectText);
}
/* المتن: يُكسر السطر عند تمام المعنى (بعد الفاصلة والنقطتين والنقطة، وبعد الجملة المعترضة بين شرطتين)، لا في وسط العبارة */
var BND=/([،؛:.؟!»]+|–\s*:?)(\s+)/g;
function units(box){
  var kids=[].slice.call(box.childNodes), cur=[], dash=0;
  function wc(){ return cur.map(function(x){return x.textContent}).join('').trim().split(/\s+/).filter(Boolean).length; }
  function flush(force){
    if(!cur.length) return true;
    var txt=cur.map(function(x){return x.textContent}).join('');
    if(!txt.trim()){ cur=[]; return true; }
    if(!force && wc()<2) return false;
    var s=document.createElement('span'); s.className='mu'; box.insertBefore(s,cur[0]);
    cur.forEach(function(x){ s.appendChild(x); }); cur=[]; return true;
  }
  kids.forEach(function(k){
    if(k.nodeType===1){
      var cs=k.classList;
      if(k.tagName==='BR' || cs.contains('blk') || cs.contains('lab') || cs.contains('dl')){ flush(true); if(cs.contains('lab')||cs.contains('dl')) units(k); return; }
      if((k.tagName==='B'||k.tagName==='STRONG') && /[،؛:.؟–]\s/.test(k.textContent)){ flush(true); units(k); return; }
      cur.push(k); return;
    }
    if(k.nodeType!==3){ cur.push(k); return; }
    var t=k.nodeValue, last=0, m, pieces=[];
    BND.lastIndex=0;
    while((m=BND.exec(t))){
      var isDash=m[1].charAt(0)==='–';
      if(isDash){ dash++; if(dash%2===1) continue; }
      else if(dash%2===1) continue; /* داخل الجملة المعترضة */
      pieces.push({s:t.slice(last,m.index+m[1].length),cut:true}); pieces.push({s:m[2],sp:true}); last=m.index+m[0].length;
    }
    if(!pieces.length){ cur.push(k); return; }
    pieces.push({s:t.slice(last)});
    var frag=[]; pieces.forEach(function(p){ if(p.s){ var tn=document.createTextNode(p.s); frag.push({n:tn,p:p}); } });
    frag.forEach(function(o){ box.insertBefore(o.n,k); }); box.removeChild(k);
    var pendingCut=false;
    frag.forEach(function(o){
      if(o.p.sp){ if(pendingCut && flush(false)){ pendingCut=false; return; } pendingCut=false; cur.push(o.n); return; }
      cur.push(o.n); if(o.p.cut) pendingCut=true;
    });
  });
  /* الوحدة الأخيرة إن كانت كلمة واحدة تلحق بما قبلها، فلا تنفرد بسطر */
  if(cur.length && wc()<2){ var pv=cur[0].previousSibling; while(pv&&pv.nodeType===3&&!pv.nodeValue.trim()) pv=pv.previousSibling;
    if(pv&&pv.nodeType===1&&pv.classList.contains('mu')){ var mid=[]; var x=pv.nextSibling; while(x&&x!==cur[0]){ mid.push(x); x=x.nextSibling; } mid.concat(cur).forEach(function(y){ pv.appendChild(y); }); cur=[]; } }
  flush(true);
}
/* النقول الطويلة: كل جملة تامة وكل قسم معدود («الأول:»، «النوع الثاني:»، «وأما») يبدأ سطرًا، دون تغيير حرف */
var ORD='(?:(?:النوع|القسم|الوجه)\\s+)?(?:الأول|الثاني|الثالث|الرابع|الخامس|السادس|السابع|الثامن|التاسع|العاشر)\\s*:';
var SEGRE=new RegExp('(\\s+)(?=(?:'+ORD+'|(?:وأما|فأما|أما)\\s))','g');
function segQuote(q){
  if(q.getAttribute('data-sg') || q.children.length || !q.parentNode) return; q.setAttribute('data-sg','1');
  var t=q.textContent; if(t.length<70) return;
  var cuts=[], depth=0, m;
  for(var i=0;i<t.length;i++){ var ch=t[i];
    if(ch==='﴿') depth++; else if(ch==='﴾') depth=Math.max(0,depth-1);
    else if(depth===0 && ch==='.' && t[i+1]===' ' && i>0) cuts.push(i+1);
  }
  SEGRE.lastIndex=0; while((m=SEGRE.exec(t))){ if(m.index>0) cuts.push(m.index); }
  cuts=cuts.sort(function(x,y){return x-y}).filter(function(c,k,arr){ return k===0||c!==arr[k-1]; });
  /* لا قطع داخل الآيات، ولا قطعة قصيرة جدًا */
  var parts=[], last=0;
  cuts.forEach(function(c){ var inQ=(t.slice(0,c).split('﴿').length-1)>(t.slice(0,c).split('﴾').length-1); if(inQ) return; var piece=t.slice(last,c).trim(); if(piece.length<18) return; parts.push(piece); last=c; });
  var tail=t.slice(last).trim(); if(parts.length && tail.length<18){ parts[parts.length-1]+=' '+tail; } else parts.push(tail);
  if(parts.length<2) return;
  q.textContent=''; parts.forEach(function(pt,k){ var s=document.createElement('span'); s.className='lq'; s.textContent=pt+(k<parts.length-1?' ':''); q.appendChild(s); });
}
function sumWrap(w){ /* «خلاصة كلام الشيخ»: النص بعد العنوان كتلة تُرتب أسطرها */
  var t=w.nextSibling; if(!t||t.nodeType!==3||t.nodeValue.trim().length<40) return;
  var sp=document.createElement('span'); sp.className='qx'; w.parentNode.insertBefore(sp,t); sp.appendChild(t);
}
function typeset(root){
  root=root||document.body;
  [].forEach.call(root.querySelectorAll('.who'),sumWrap);
  [].forEach.call(root.querySelectorAll('.quote'),segQuote);
  [].forEach.call(root.querySelectorAll('.matn'),function(m){ if(!m.getAttribute('data-ts')){ m.setAttribute('data-ts','1'); units(m); } });
  protect(root);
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

/* قياس مجهول الهوية: لا يُحسب شيء في النسخة التجريبية */
function gc(p,t){ try{ if(location.protocol!=='file:' && !/\/tajriba\//.test(location.pathname) && window.goatcounter && window.goatcounter.count) window.goatcounter.count({path:p,title:t,event:true}); }catch(_){} }
function gcLater(p,t){ if(window.goatcounter && window.goatcounter.count) return gc(p,t); window.addEventListener('load',function(){ setTimeout(function(){ gc(p,t); },400); }); }
/* عدد المسائل التي تستحق نظرة بلفظ عربي سليم */
function needLook(c){
  if(c===1) return 'مسألة واحدة تستحق نظرة';
  if(c===2) return 'مسألتان تستحقان نظرة';
  var W=['','','','ثلاث','أربع','خمس','ست','سبع','ثماني','تسع','عشر'];
  return c<=10 ? W[c]+' مسائل تستحق نظرة' : ar(c)+' مسألة تستحق نظرة';
}

/* فهرس الدروس */
function renderIndex(el, here){
  var h='';
  GROUPS.forEach(function(g){
    h+='<section class="group"><h2>'+g.t+'</h2><ul class="lessons">';
    g.l.forEach(function(n){
      var L=LESSONS[n], st=S.l[n]||{}, cls='lesson', s='يُضاف قريبًا';
      if(L.url){ s = st.done ? ('أتممته، <span class="zbest">أفضل نتيجة <span>'+ar(st.score)+' من '+ar(st.total||10)+'</span></span>'+(st.fixed?'<span class="zfx">تم تصحيح <span>جميع الأخطاء</span></span>':'')) : (st.sec ? ('وصلت إلى '+SEC_NAMES[st.sec]) : 'متاح'); if(st.done) cls+=' done'; }
      else cls+=' soon';
      if(here===n) cls+=' here';
      if(L.url && PREV && PREV.n===n && !st.done) s='<span class="stop">هنا توقفت</span>';
      var inner='<span class="n">'+ar(n)+'</span><span class="t">'+L.t+'</span><span class="s">'+s+'</span>'+(L.url?'<span class="chev" aria-hidden="true">‹</span>':'');
      var look=(L.url && st.done && !st.fixed && st.wrong && st.wrong.length) ? '<a class="zlook" href="'+BASE+L.url+'?akhta#ikhtibar">'+needLook(st.wrong.length)+'</a>' : '';
      h+= L.url ? '<li><a class="'+cls+'" href="'+BASE+L.url+'">'+inner+'</a>'+look+'</li>' : '<li><div class="'+cls+'" aria-disabled="true">'+inner+'</div></li>';
    });
    h+='</ul></section>';
  });
  var T=S.l[13]||{}, tc='lesson'+(T.done?' done':'')+(here===13?' here':''), ts=T.done?('أتممته، <span class="zbest">أفضل نتيجة <span>'+ar(T.score)+' من '+ar(T.total||24)+'</span></span>'+(T.fixed?'<span class="zfx">تم تصحيح <span>جميع الأخطاء</span></span>':'')):'٢٤ سؤالًا من الدروس كلها';
  h+='<section class="group"><h2>بعد الدروس</h2><ul class="lessons"><li><a class="'+tc+'" href="'+BASE+'shamil/"><span class="n">✓</span><span class="t">الاختبار الشامل</span><span class="s">'+ts+'</span><span class="chev" aria-hidden="true">‹</span></a></li></ul></section>';
  el.innerHTML=h;
}

/* الرئيسية */
function home(){
  var idx=document.getElementById('index'); if(idx) renderIndex(idx);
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
    var topb=document.querySelector('.top');
    if(topb && !document.getElementById('share-site')){
      var sbt=document.createElement('button'); sbt.type='button'; sbt.className='thm shr'; sbt.id='share-site';
      sbt.setAttribute('aria-label','شارك الموقع'); sbt.title='شارك الموقع';
      sbt.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5"/></svg>';
      topb.appendChild(sbt);
    }
    var ssb=document.getElementById('share-site');
    if(ssb) ssb.addEventListener('click',function(){
      var u=/^https?:$/.test(location.protocol)?location.origin+location.pathname.replace(/index\.html$/,''):'https://hameed9507.github.io/usul/';
      var msg='من ربك؟ وما دينك؟ ومن نبيك؟\n\nقد تحفظ أجوبتها منذ صغرك\nولكن هل تعرف أدلتها؟\n\nتعلّمها في موقع «ثلاثة الأصول»\nوابدأ اليوم ولو بدقائق 👇🏻\n\n'+u;
      if(navigator.share){ navigator.share({text:msg}).catch(function(){}); }
      else window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener');
      try{ if(!/\/tajriba\//.test(location.pathname) && window.goatcounter && window.goatcounter.count) window.goatcounter.count({path:'musharaka/mawqi',title:'مشاركة الموقع',event:true}); }catch(_){}
    });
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
  var curSec='sharh', posSeg=null;
  function showPos(){ if(!pos) return; var id=posSeg||st.seg; var k=segs.map(function(x){return x.id}).indexOf(id); pos.textContent = (curSec==='sharh' && k>-1) ? ('المقطع '+ar(k+1)+' من '+ar(segs.length)) : ''; pos.style.display=pos.textContent?'':'none'; if(fihLis) fihLis.forEach(function(li){ li.classList.toggle('now', curSec==='sharh' && li.getAttribute('data-seg')===id); }); }
  /* العداد يبدأ بالمقطع الظاهر على الشاشة لا بآخر مقطع محفوظ */
  function visibleSeg(){ var lim=window.innerHeight*0.4, r=null; segs.forEach(function(sg){ if(sg.offsetParent!==null && sg.getBoundingClientRect().top<=lim) r=sg.id; }); return r || (segs[0]&&segs[0].id); }
  /* فهرس الدرس: عناوين المقاطع كما هي، ويُبرز المقطع الذي أنت فيه */
  var fih=document.getElementById('fihris'), fihLis=null;
  if(fih && segs.length){
    var fol=fih.querySelector('ol'), nS=segs.length;
    fih.querySelector('summary').innerHTML='فهرس الدرس<span class="fc">'+ar(nS)+(nS>10?' مقطعًا':' مقاطع')+'</span>';
    fihLis=segs.map(function(sg,k){ var li=document.createElement('li'); li.setAttribute('data-seg',sg.id); li.innerHTML='<a href="#'+sg.id+'" data-go="'+sg.id+'"><span class="n">'+ar(k+1)+'</span><span>'+segTitle(sg)+'</span></a>'; fol.appendChild(li); return li; });
    fih.addEventListener('click',function(e){ if(e.target.closest('a')) fih.open=false; });
  }
  if(segs.length){ posSeg=visibleSeg(); showPos(); window.addEventListener('load',function(){ if(!body.classList.contains('whole-on')){ posSeg=visibleSeg(); showPos(); } }); }
  if('IntersectionObserver' in window && segs.length){
    var so=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting && !TEST){
      posSeg=e.target.id; st.seg=e.target.id; S.last={n:N,sec:'sharh',seg:e.target.id,segt:segTitle(e.target)}; save(S); showPos(); } }); },{rootMargin:'-30% 0px -60% 0px'});
    segs.forEach(function(sg){so.observe(sg)});
  }

  /* المتن متصلًا: العداد يتبع الصوت ويُبرز العبارة الجارية */
  var wholeBox=document.querySelector('.whole .aud'), wps=[].slice.call(document.querySelectorAll('.whole .matn')), userScrolled=false;
  var REDUCE=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(wholeBox && wps.length && segs.length){
    var nrm=function(s){ return s.replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[^\u0621-\u064A]/g,''); };
    var segTx=segs.map(function(sg){ return nrm([].map.call(sg.querySelectorAll('.matn'),function(p){return p.textContent}).join('')); });
    var ptr=0;
    wps.forEach(function(p){
      var tx=nrm(p.textContent), ks=[];
      segTx.forEach(function(x,k){ if(x && tx.indexOf(x)>-1) ks.push(k); });
      var ge=ks.filter(function(k){return k>=ptr}); if(ge.length) ks=ge;
      if(!ks.length && tx){ for(var k=ptr;k<segTx.length;k++){ if(segTx[k].indexOf(tx)>-1){ ks=[k]; break; } } }
      p._k=ks; if(ks.length) ptr=Math.max.apply(null,ks);
    });
    var mark=function(){ userScrolled=true; };
    window.addEventListener('wheel',mark,{passive:true}); window.addEventListener('touchmove',mark,{passive:true});
    window.addEventListener('keydown',function(e){ if(/^(PageUp|PageDown|ArrowUp|ArrowDown|Home|End| )$/.test(e.key)) mark(); });
    wholeBox.addEventListener('click',function(){ userScrolled=false; },true);
    document.addEventListener('usul-aud',function(e){
      var d=e.detail; if(!d || d.box!==wholeBox) return;
      var sg=segs[d.li]; if(!sg) return;
      posSeg=sg.id; if(!TEST){ st.seg=sg.id; S.last={n:N,sec:'sharh',seg:sg.id,segt:segTitle(sg)}; save(S); }
      showPos();
      var on=null; wps.forEach(function(p){ var hit=p._k.indexOf(d.li)>-1; p.classList.toggle('now',hit); if(hit&&!on) on=p; });
      if(on && !REDUCE && body.classList.contains('whole-on') && !userScrolled){ /* من فعّل تقليل الحركة لا تتحرك صفحته وحدها، ويبقى الإبراز والعداد */
        var r=on.getBoundingClientRect(), bar=document.querySelector('.steps'), off=(bar?bar.offsetHeight:0)+(pos?pos.offsetHeight:0)+12;
        if(r.top<off || r.top>window.innerHeight*0.55) window.scrollTo({top:Math.max(0,r.top+window.pageYOffset-off),behavior:REDUCE?'auto':'smooth'});
      }
    });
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
    if(!on){ wps.forEach(function(p){ p.classList.remove('now'); }); setTimeout(function(){ posSeg=visibleSeg(); showPos(); },50); }
  });

  /* عرض للطلاب */
  var pb=document.getElementById('present-btn');
  if(pb) pb.addEventListener('click',function(){
    var on=body.classList.toggle('present'); pb.setAttribute('aria-pressed',on);
    setChip(pb,'screen', on ? 'إنهاء العرض' : 'عرض للطلاب');
    showCard(0);
  });

  /* زر الدرس التالي ظاهر دائمًا في آخر الدرس */
  (function(){
    var nx=body.getAttribute('data-next'), q=document.getElementById('ikhtibar'); if(!nx||!q||TEST) return;
    var lb = body.getAttribute('data-next-label') ? body.getAttribute('data-next-label').replace(/^(انتقل إلى |الدرس التالي: )/,'') : (LESSONS[N+1] ? LESSONS[N+1].t : '');
    var d=document.createElement('div'); d.className='nextl'; d.id='nextl';
    var zl=(window.ZD&&window.ZD.L)||[], nq=''; zl.forEach(function(e){ if(e.n===N+1) nq=e.s||''; });
    var tz = N===12 ? '<div class="tz"><small>بعد الدروس</small><p>اختبر نفسك في دروس ثلاثة الأصول كلها</p></div>'
                    : (nq ? '<div class="tz"><small>في الدرس القادم</small><p>'+nq+'</p></div>' : '');
    d.innerHTML=tz+'<a class="btn btn-main" href="'+nx+'"><span><small>'+(N===12?'بعد الدروس':'الدرس التالي')+'</small>'+lb+'</span><span class="arr" aria-hidden="true">←</span></a>'+
      '<a class="skipl" href="'+nx+'">'+(N===12?'أكمل الاختبار لاحقًا وانتقل إلى الاختبار الشامل':'أكمل الاختبار لاحقًا وانتقل إلى الدرس التالي')+'</a>';
    q.parentNode.insertBefore(d,q.nextSibling);
  })();

  /* مشاركة الدرس */
  var sb=document.getElementById('share-btn');
  if(sb) sb.addEventListener('click',function(){
    var q=body.getAttribute('data-share'), url=location.href.split('#')[0];
    var msg=TEST ? q+'\n\n'+url : q+'\nتعرّف على جوابه في «ثلاثة الأصول» 👇🏻\n\n'+url;
    if(navigator.share){ navigator.share({text:msg}).catch(function(){}); }
    else window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener');
  });

  /* ملاحظة على فقرة */
  document.addEventListener('click',function(e){
    var b=e.target.closest('.fb'); if(!b) return;
    var where='ثلاثة الأصول · الدرس '+ar(N)+' · '+b.getAttribute('data-where');
    if(FEEDBACK_PREFILL){ window.open(FEEDBACK_PREFILL.replace('{WHERE}',encodeURIComponent(where)),'_blank','noopener'); return; }
    copy(where,'نُسخ موضع الفقرة، ألصقه في ملاحظتك');
    setTimeout(function(){window.open(FEEDBACK_URL,'_blank','noopener')},500);
  });

  /* بطاقات تذكّر */
  /* وقفات التذكّر: الجواب نص الشيخ، ويُحسب فتح كل وقفة مرة واحدة دون هوية */
  [].forEach.call(document.querySelectorAll('.waqfa'),function(w,k){
    var b=w.querySelector('.wshow'), a=w.querySelector('.wa'); if(!b||!a) return;
    b.addEventListener('click',function(){ a.hidden=false; w.classList.add('open'); b.setAttribute('aria-expanded','true'); if(!w._gc){ w._gc=1; gc('waqfa/d'+N+'-'+(k+1),'فتح وقفة '+(k+1)+' · الدرس '+N); } });
  });
  var cards=[].slice.call(document.querySelectorAll('.card'));
  cards.forEach(function(c){
    c.querySelector('.show').addEventListener('click',function(){c.classList.add('open'); if(!lesson._card){ lesson._card=1; gc('tadhakkur/d'+N,'أظهر جواب بطاقة تذكّر · الدرس '+N); }});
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
  var backq=document.getElementById('backq'), backTo=null, qBackLabel='';
  function goTo(id, fromQuiz){
    var el=document.getElementById(id); if(!el) return;
    if(body.classList.contains('whole-on')) wb.click();
    var det=el.closest('details'); if(det) det.open=true;
    var bar=document.querySelector('.steps'), off=(bar?bar.offsetHeight:0)+(pos&&pos.offsetHeight||0)+14;
    var y=el.getBoundingClientRect().top+window.pageYOffset-off;
    var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:Math.max(0,y),behavior:reduce?'auto':'smooth'});
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    setTimeout(function(){el.classList.remove('flash')},1900);
    if(fromQuiz && backq){ backTo=null; backq.textContent=qBackLabel||'عُد إلى سؤالك'; backq.classList.add('on'); }
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-go]'); if(!a) return; e.preventDefault();
    var card=a.closest('.card');
    goTo(a.getAttribute('data-go'), a.hasAttribute('data-fromquiz'));
    if(card && backq){ backTo=card; var ci2=cards.indexOf(card); backq.textContent='عُد إلى البطاقة '+ar(ci2+1); backq.classList.add('on'); }
  });
  if(backq) backq.addEventListener('click',function(){
    backq.classList.remove('on');
    if(backTo==='hist'){ history.back(); return; }
    var tg=backTo||box; backTo=null; if(!tg) return;
    var bar=document.querySelector('.steps'), off=(bar?bar.offsetHeight:0)+(pos&&pos.offsetHeight||0)+16;
    window.scrollTo({top:tg.getBoundingClientRect().top+window.pageYOffset-off,behavior:REDUCE?'auto':'smooth'});
  });
  /* الوصول من رابط فيه موضع عبارة (من الاختبار الشامل مثلًا): افتحها وأبرزها */
  (function(){
    var h=''; try{ h=decodeURIComponent((location.hash||'').slice(1)); }catch(_){}
    if(!h || /^(sharh|muraja|ikhtibar)$/.test(h)) return;
    var el=document.getElementById(h); if(!el || el.classList.contains('sec')) return;
    var fromTest=/\/shamil\//.test(document.referrer);
    window.addEventListener('load',function(){ setTimeout(function(){
      goTo(h,false);
      if(fromTest && backq){ backTo='hist'; backq.textContent='عُد إلى الاختبار الشامل'; backq.classList.add('on'); }
    },80); });
  })();

  /* الاختبار */
  var Q=window.QUIZ||[], box=document.getElementById('quiz'); if(!box||!Q.length) return;
  var order, i, answers, picked, wrongOnly=false;
  function qstate(a,dn){ body.classList.toggle('qactive',!!a); body.classList.toggle('qdone',!!dn); }
  function shuffle(a){a=a.slice();for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1));var t=a[k];a[k]=a[j];a[j]=t}return a}
  function persist(){ st.qa={order:order,i:i,answers:answers,picked:picked,wrongOnly:wrongOnly}; save(S); }
  function start(only){
    order = only ? only : Q.map(function(_,k){return k});
    wrongOnly=!!only; i=0; answers={}; picked={};
    qstate(false,false); persist(); draw();
  }
  function resume(){
    var q=st.qa; if(!q||!q.order||q.i>=q.order.length) return false;
    order=q.order; i=q.i; answers=q.answers||{}; picked=q.picked||{}; wrongOnly=!!q.wrongOnly;
    qstate(Object.keys(answers).length>0,false); draw(); return true;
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
    box.innerHTML=h; typeset(box);
    var qhc=document.getElementById('qhc'); if(qhc) qhc.textContent='السؤال '+ar(i+1)+' من '+ar(order.length);
    var bs=[].slice.call(box.querySelectorAll('.opt'));
    bs.forEach(function(b){b.addEventListener('click',function(){pick(b,k)})});
    if(k in answers){ var pb=bs.filter(function(b){return b.textContent.replace(/\u00A0/g,' ')===String(picked[k]).replace(/\u00A0/g,' ')})[0]||bs[0]; show(pb,k); }
  }
  function pick(b,k){
    answers[k]=b.getAttribute('data-ok')==='1'; picked[k]=b.textContent; qstate(true,false); persist(); show(b,k);
    var nav=box.querySelector('.qnav'); if(!nav) return;
    var r=nav.getBoundingClientRect(), vh=window.innerHeight;
    if(r.bottom>vh-12) window.scrollBy({top:r.bottom-vh+20,behavior:REDUCE?'auto':'smooth'}); /* أقل مسافة تكشف التصحيح والزر */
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
    typeset(document.getElementById('fbk'));
    document.getElementById('qnext').addEventListener('click',function(){
      i++; persist(); draw();
      var bar=document.querySelector('.steps'), off=(bar?bar.offsetHeight:0)+10, tp=box.getBoundingClientRect().top;
      if(tp<off) window.scrollTo({top:tp+window.pageYOffset-off,behavior:REDUCE?'auto':'smooth'});
    });
    qBackLabel='عُد إلى السؤال '+ar(i+1); var bq=document.getElementById('backq'); if(bq && !backTo) bq.textContent=qBackLabel;
  }
  function finish(){
    var wrong=order.filter(function(k){return !answers[k]});
    if(!wrongOnly){
      var score=order.length-wrong.length;
      st.done=true; st.score=Math.max(score, st.score||0); st.last=score; st.total=order.length; st.wrong=wrong; st.fixed=false; save(S);
      gc(TEST?'itmam/shamil':'itmam/d'+N, TEST?'أتم الاختبار الشامل':'أتم اختبار الدرس '+N);
    }else if(!wrong.length && st.done){ st.fixed=true; save(S); }
    var total=Q.length, sc=wrongOnly ? (total-wrong.length) : (order.length-wrong.length);
    var h='<div class="result"><svg class="tick" viewBox="0 0 44 44" fill="none" aria-hidden="true"><circle cx="22" cy="22" r="20" stroke="var(--line)" stroke-width="2"/><path d="M13 23l6 6 12-13" stroke="var(--ok)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    if(wrongOnly && !wrong.length && st.done){
      // تبقى النتيجة الأصلية، ويظهر تحتها أن الأخطاء صُحّحت كلها (ملاحظة ١٢ ديسمبر)
      h+='<div class="big">'+(TEST?'أتممت الاختبار الشامل':'أتممت الاختبار')+'</div>'+
        '<p>الإجابات الصحيحة '+ar(st.last!=null?st.last:st.score)+' من '+ar(st.total||total)+'</p><p class="zfx">تم تصحيح جميع الأخطاء</p>';
    }else if(!wrongOnly){
      h+='<div class="big">'+(wrong.length? (TEST?'أتممت الاختبار الشامل':'أتممت الاختبار') : 'ما شاء الله، أحسنت')+'</div>'+
        '<p>الإجابات الصحيحة '+ar(order.length-wrong.length)+' من '+ar(order.length)+'</p>';
      if(TEST && wrong.length){
        var by={}; wrong.forEach(function(k){ var n=Q[k].l; (by[n]=by[n]||[]).push(k); });
        var ls=Object.keys(by).map(Number).sort(function(a,b){return a-b});
        h+='<p class="revh">راجع هذه الدروس</p><div class="revl">'+ls.map(function(n){
          var q=Q[by[n][0]], href=(q.a && q.a.indexOf('/')>-1) ? q.a : BASE+LESSONS[n].url, c=by[n].length;
          return '<a class="revb" href="'+href+'"><span class="rn">'+ar(n)+'</span><span class="rt">'+LESSONS[n].t+'<small>'+(c===1?'سؤال واحد يحتاج إلى مراجعة':'سؤالان يحتاجان إلى مراجعة')+'</small></span><span class="arr" aria-hidden="true">←</span></a>';
        }).join('')+'</div>';
      }
    }else{
      h+='<div class="big">'+(wrong.length?'بقي ما تحتاج إلى مراجعته':'أحسنت، صوّبت ما أخطأت فيه')+'</div>';
    }
    h+='<p class="saved">تقدّمك محفوظ على هذا الجهاز</p><div class="row">';
    if(wrong.length) h+='<button class="btn btn-main" id="rw">راجع ما أخطأت فيه ('+ar(wrong.length)+')</button>';
    var next=body.getAttribute('data-next');
    if(!next && !TEST) h+='<span class="btn btn-quiet" aria-disabled="true">الدرس التالي قريبًا</span>';
    h+='<button class="btn btn-quiet" id="again">أعد الاختبار كاملًا</button></div></div>';
    box.innerHTML=h; typeset(box);
    var rw=document.getElementById('rw'); if(rw) rw.addEventListener('click',function(){start(wrong)});
    document.getElementById('again').addEventListener('click',function(){start()});
    st.qa=null; save(S);
    var qhc=document.getElementById('qhc'); if(qhc) qhc.textContent='';
    var wasActive=body.classList.contains('qactive'); qstate(false,true);
    var nl=document.getElementById('nextl'); if(nl&&wasActive){ nl.classList.remove('nin'); void nl.offsetWidth; nl.classList.add('nin'); }
    renderIndex(side,N);
  }
  var wantFix=/[?&]akhta\b/.test(location.search) && st.wrong && st.wrong.length && !st.fixed;
  if(/[?&]akhta\b/.test(location.search) && history.replaceState){ try{ history.replaceState(null,'',location.pathname+location.hash); }catch(_){} }
  if(wantFix){ start(st.wrong.slice()); window.addEventListener('load',function(){ setTimeout(function(){ var bar=document.querySelector('.steps'), off=(bar?bar.offsetHeight:0)+10, sec=document.getElementById('ikhtibar')||box; window.scrollTo({top:sec.getBoundingClientRect().top+window.pageYOffset-off}); },80); }); }
  else if(!resume()) start();
  // ظهور هادئ لفاصل المراجعة وترويسة الاختبار مرة واحدة
  var rv=[].slice.call(document.querySelectorAll('.chap,.qhd'));
  if('IntersectionObserver' in window && rv.length){
    var ro=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('seen'); ro.unobserve(e.target); } }); },{threshold:.4});
    rv.forEach(function(el){ el.classList.add('rv'); ro.observe(el); });
  }
}


/* الاستماع إلى المتن: مشغّل واحد، ويتوقف عند نهاية المقطع */
function audio(){
  var boxes=[].slice.call(document.querySelectorAll('.aud')); if(!boxes.length) return;
  var A=new Audio(); A.preload='none'; var cur=null, list=[], li=0;
  var PLAY='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8.5 5.2c-.7-.4-1.5.1-1.5.9v11.8c0 .8.8 1.3 1.5.9l10-5.9c.7-.4.7-1.4 0-1.8z"/></svg><span>استمع</span>';
  var PAUSE='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="3.6" height="14" rx="1.4"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.4"/></svg><span>إيقاف</span>';
  var AGAIN='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>';
  boxes.forEach(function(b){ var pb=b.querySelector('.aud-b'); pb.innerHTML=PLAY; pb.setAttribute('aria-label','استمع: '+(b.getAttribute('data-title')||'المقطع')); b.querySelector('.aud-r').innerHTML=AGAIN; });
  function ui(){ boxes.forEach(function(b){ var on=(b===cur && !A.paused), pb=b.querySelector('.aud-b'); b.classList.toggle('on',on); var want=on?'on':'off'; if(pb.getAttribute('data-st')!==want){ pb.innerHTML=on?PAUSE:PLAY; pb.setAttribute('data-st',want); } pb.setAttribute('aria-label',on?'إيقاف':'استمع: '+(b.getAttribute('data-title')||'المقطع')); }); }
  function mmss(t){ t=Math.max(0,Math.floor(t||0)); return ar(Math.floor(t/60))+':'+ar(('0'+(t%60)).slice(-2)); }
  boxes.forEach(function(b){ var t=b.querySelector('.aud-t'); var tm=document.createElement('span'); tm.className='aud-time'; t.appendChild(tm);
    var er=document.createElement('span'); er.className='aud-err'; er.innerHTML='تعذّر تحميل الصوت <button class="aud-retry" type="button">أعد المحاولة</button>'; t.appendChild(er);
    er.querySelector('button').addEventListener('click',function(){ b.classList.remove('err'); var keep=li; load(b); li=keep; A.src=list[li]; A.play().catch(function(){}); }); });
  function prog(){ if(!cur) return; var bar=cur.querySelector('.aud-p i'); var d=A.duration||0, part=d?A.currentTime/d:0; var n=list.length||1; bar.style.width=((li+part)/n*100)+'%';
    var tm=cur.querySelector('.aud-time'); if(tm && isFinite(d) && d>0) tm.textContent=mmss(A.currentTime)+' / '+mmss(d)+(n>1?' · '+ar(li+1)+' من '+ar(n):''); }
  function load(b){ cur=b; list=(b.getAttribute('data-list')||b.getAttribute('data-src')).split('|'); li=0; A.src=list[0]; }
  function emit(){ try{ document.dispatchEvent(new CustomEvent('usul-aud',{detail:{box:cur,li:li,n:list.length}})); }catch(_){} }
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
  A.addEventListener('play',function(){ ui(); emit(); }); A.addEventListener('pause',ui); A.addEventListener('timeupdate',prog); A.addEventListener('loadedmetadata',prog);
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

/* لمسات ذهبية: الغلاف أول زيارة، وخط عند الانتقال، ولمعة على الإطارات. لا شيء منها مع تقليل الحركة */
function haraka(){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var H=document.documentElement, B=document.body;
  /* ١ الغلاف ينفتح في أول زيارة فقط، ويُتذكّر على الجهاز */
  var bk=document.querySelector('.books .bk.bk-s');
  if(bk){ try{ if(!localStorage.getItem(KEY+'-cover')){
    var l=document.createElement('i'); l.className='leaf'; l.setAttribute('aria-hidden','true'); bk.insertBefore(l,bk.firstChild);
    H.classList.add('cov-open'); localStorage.setItem(KEY+'-cover','1');
    setTimeout(function(){ H.classList.remove('cov-open'); if(l.parentNode) l.parentNode.removeChild(l); },1200);
  } }catch(e){} }
  /* ٢ خط ذهبي رفيع أعلى الشاشة عند الوصول من صفحة أخرى في الموقع */
  var nt=''; try{ nt=(performance.getEntriesByType('navigation')[0]||{}).type||'' }catch(e){}
  var fromSite=document.referrer && document.referrer.indexOf(location.origin)===0;
  if(fromSite && nt!=='reload' && nt!=='back_forward' && !B.classList.contains('present')){
    var d=document.createElement('div'); d.className='navline'; d.setAttribute('aria-hidden','true'); d.innerHTML='<i></i>'; B.appendChild(d);
    setTimeout(function(){ if(d.parentNode) d.parentNode.removeChild(d); },500);
  }
  /* ٣ لمعة تمر مرة واحدة على إطار البطاقة أو خط العنوان حين يظهر، في أول فتح للصفحة فقط، وتُتذكّر على الجهاز */
  if(!('IntersectionObserver' in window)) return;
  try{ var GK=KEY+'-glint', seenP=JSON.parse(localStorage.getItem(GK)||'[]'), pg=location.pathname.replace(/index\.html$/,'');
    if(seenP.indexOf(pg)>-1) return; seenP.push(pg); localStorage.setItem(GK,JSON.stringify(seenP)); }catch(e){ return; }
  var cards=[].slice.call(document.querySelectorAll('.lesson,.sum-r li,.cards .card')), heads=[].slice.call(document.querySelectorAll('.group h2,.lhead h2'));
  cards.forEach(function(el){ el.classList.add('gl-host'); var g=document.createElement('span'); g.className='gl'; g.setAttribute('aria-hidden','true'); el.appendChild(g); });
  heads.forEach(function(el){ el.classList.add('gl-h'); });
  var q=0, tq=null;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting || B.classList.contains('present')) return;
      io.unobserve(e.target);
      var t=e.target, g=t.classList.contains('gl-h') ? t : t.querySelector('.gl');
      if(g) setTimeout(function(){ g.classList.add('go'); },(q++)*70);
      clearTimeout(tq); tq=setTimeout(function(){ q=0 },200);
    });
  },{threshold:.6});
  cards.concat(heads).forEach(function(el){ io.observe(el) });
}

(function(){ try{ var any=S.last || Object.keys(S.l).some(function(n){ return S.l[n] && (S.l[n].sec||S.l[n].done); });
  if(any && !sessionStorage.getItem(KEY+'-awda')){ sessionStorage.setItem(KEY+'-awda','1'); gcLater('awda','عودة زائر له تقدم محفوظ'); } }catch(_){} })();
/* تخطيط الأسطر في النقول والأسئلة: تُختار مواضع الكسر حتى تتقارب أطوال الأسطر
   ويقع الكسر بعد الفاصلة والنقطتين أو قبل واو العطف وفائه، ولا يتغير حرف من النص */
var LBSEL='.quote,.qx,.wq,.qq,.qt,.mark .tx';
function lbAtoms(el){
  var nodes=[].slice.call(el.childNodes), out=[], cur=null;
  function open(){ if(!cur){ cur=document.createElement('span'); cur.className='u'; out.push(cur); } return cur; }
  nodes.forEach(function(n){
    if(n.nodeType===3){
      n.nodeValue.split(/(\s+)/).forEach(function(p){ if(!p) return;
        if(/^\s+$/.test(p)){ if(cur){ cur=null; out.push(document.createTextNode(' ')); } }
        else open().appendChild(document.createTextNode(p)); });
    } else if(n.nodeType===1 && n.tagName!=='BR'){ open().appendChild(n); }
  });
  if(out.length && out[out.length-1].nodeType===3) out.pop();
  el.textContent=''; out.forEach(function(x){ el.appendChild(x); });
}
function lbTargets(){
  var a=[];
  [].forEach.call(document.querySelectorAll(LBSEL),function(el){
    var lq=el.querySelectorAll(':scope > .lq');
    if(lq.length){ [].forEach.call(lq,function(x){ a.push(x); }); return; }
    if(el.classList.contains('quote') && getComputedStyle(el).display!=='block'){
      /* نقل يبدأ فقرته وحده («الأولى: …») أو بعد عنوان قصير («العقل:») */
      if(!el.parentNode || el.parentNode.tagName!=='P') return;
      var pv=el.previousSibling; while(pv&&pv.nodeType===3&&!pv.nodeValue.trim()) pv=pv.previousSibling;
      var nx=el.nextSibling; while(nx&&nx.nodeType===3&&!nx.nodeValue.trim()) nx=nx.nextSibling;
      if(nx && !(nx.nodeType===1 && nx.classList.contains('src'))) return;
      if(pv && !/:\s*$/.test(pv.textContent)) return;
      el.classList.add('qb');
    }
    if(el.querySelector('.q,.blk,button,a,input')) return;
    a.push(el);
  });
  return a;
}
/* كلمات أولها واو أو فاء من أصلها لا للعطف */
var VROOT=/^(واحد|وجه|وجو|وقت|وصف|ولد|وراء|وسط|واجب|وجب|وجود|وحد|وحي|وزن|وصل|وعد|وكيل|ولي|وقع|وفا|وضع|ورد|وطن|فرض|فعل|فقه|فضل|فتن|فرق|فقر|فوق|فلان|فيه|فيما|فيها)/;
function lbPen(t1,t2){
  var b1=bare(t1), b2=bare(t2);
  if(/[،؛:.؟!]»?$/.test(t1)) return 0;
  if(BEFORE.indexOf(b1)>=0 || PREP.indexOf(b1)>=0) return 60;
  /* المضاف والمضاف إليه: «بإراقة الدم»، «تعظيم المذبوح» */
  if(/^ال/.test(b2) && !/^ال/.test(b1) && !/^ال/.test(b1.replace(/^[وفبلك]/,'')) && ['الذي','التي','الذين','الا'].indexOf(b2)<0) return 26;
  if(b2==='الا' || b2==='الله') return 20;
  /* الموصوف وصفته: «رجلًا واحدًا» */
  var tn=/(ًا?|ٌ|ٍ)[»،؛:.]*$/; if(tn.test(t1) && tn.test(t2)) return 25;
  if(/^[وف]/.test(b2) && b2.length>=4 && !VROOT.test(b2)) return 2;
  if(PREP.indexOf(b2)>=0) return b1.length<=3?15:3; /* شبه الجملة يبدأ سطرًا */
  if(['الذي','التي','الذين'].indexOf(b2)>=0) return 10; /* الموصول يلازم ما قبله */
  if(['لان','لكن','حتي','اذا','ثم','مثل','بحيث','فهذا','فهذه','وهذا','وهذه'].indexOf(b2)>=0) return 3;
  return 12;
}
function lbLay(el){
  if(!el.offsetParent) return;
  var cs=getComputedStyle(el), W=el.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  var key=Math.round(W)+'|'+cs.fontSize; if(el.getAttribute('data-lbk')===key) return;
  [].forEach.call(el.querySelectorAll(':scope > br.lb'),function(b){ b.parentNode.removeChild(b); });
  if(!el.querySelector(':scope > .u')) lbAtoms(el);
  var us=[].slice.call(el.querySelectorAll(':scope > .u')), n=us.length;
  el.setAttribute('data-lbk',key); if(n<2||W<=40) return;
  var probe=document.createElement('span'); probe.textContent='\u00a0'; el.appendChild(probe);
  var sw=probe.getBoundingClientRect().width; el.removeChild(probe);
  var w=us.map(function(u){ return u.getBoundingClientRect().width; }), tx=us.map(function(u){ return u.textContent; });
  var lim=W-3, pre=[0]; for(var i=0;i<n;i++) pre.push(pre[i]+w[i]);
  function lw(a,b){ return pre[b]-pre[a]+sw*(b-a-1); }
  /* أقل عدد للأسطر كما يرصفها المتصفح */
  var L=1, x=0; for(i=0;i<n;i++){ var add=(x?sw:0)+w[i]; if(x && x+add>lim){ L++; x=w[i]; } else x+=add; }
  if(L<2){ el.classList.add('lbx'); return; }
  var INF=1e9, dp=[], bk=[];
  for(var k=0;k<=L;k++){ dp.push([]); bk.push([]); for(var j=0;j<=n;j++){ dp[k].push(INF); bk[k].push(-1); } }
  dp[0][0]=0;
  for(k=1;k<=L;k++) for(j=1;j<=n;j++) for(var a=j-1;a>=0;a--){
    var len=lw(a,j); if(len>lim) break; if(dp[k-1][a]>=INF) continue;
    var sl=(W-len)/W, c=sl*sl*100 + (j-a===1?25:0) + (j<n?lbPen(tx[j-1],tx[j]):0);
    if(dp[k-1][a]+c<dp[k][j]){ dp[k][j]=dp[k-1][a]+c; bk[k][j]=a; }
  }
  var best=L; if(L+1<=n){ /* سطر زائد إن كان أتمّ للمعنى */
    dp.push([]); bk.push([]); for(j=0;j<=n;j++){ dp[L+1].push(INF); bk[L+1].push(-1); }
    for(j=1;j<=n;j++) for(a=j-1;a>=0;a--){ len=lw(a,j); if(len>lim) break; if(dp[L][a]>=INF) continue;
      sl=(W-len)/W; c=sl*sl*100+(j-a===1?25:0)+(j<n?lbPen(tx[j-1],tx[j]):0);
      if(dp[L][a]+c<dp[L+1][j]){ dp[L+1][j]=dp[L][a]+c; bk[L+1][j]=a; } }
    if(dp[L+1][n]+18<dp[L][n]) best=L+1; }
  if(dp[best][n]>=INF) return;
  var cuts=[], j2=n; for(k=best;k>1;k--){ j2=bk[k][j2]; cuts.push(j2); }
  cuts.forEach(function(c){ var br=document.createElement('br'); br.className='lb'; el.insertBefore(br,us[c]); });
  el.classList.add('lbx');
}
function layoutLines(){ lbTargets().forEach(function(el){ try{ lbLay(el); }catch(e){} }); }
function lines(){
  if(/[?&]nolb\b/.test(location.search)) return;
  layoutLines();
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ [].forEach.call(document.querySelectorAll('[data-lbk]'),function(e){ e.removeAttribute('data-lbk'); }); layoutLines(); });
  var tm; window.addEventListener('resize',function(){ clearTimeout(tm); tm=setTimeout(layoutLines,150); });
  document.addEventListener('click',function(){ setTimeout(layoutLines,40); });
  document.addEventListener('toggle',function(){ setTimeout(layoutLines,20); },true);
}
document.addEventListener('DOMContentLoaded',function(){ home(); lesson(); audio(); resumeMark(); themeBtn(); typeset(document.body); lines(); document.documentElement.classList.add('ts'); haraka(); });
})();
