import re
t=open('book/book5.html').read()
exec(re.search(r"AR=lambda.*?\nrf=.*?\n",open('b2.py').read(),re.S).group(0));nb='\u00a0'
g=lambda k,j:f'<div class="m" data-g="{k},{j}"></div>'
sep='<div class="sep"></div>'
P='<section class="pg" id="sal1"><div class="card">'+hd('الصلاة على النبي صلى الله عليه وسلم',9)+'<div class="say" data-say="8"></div><div class="in">'+g(8,0)+'</div></div>'+foot(18,8)
P+='<section class="pg" id="sal2"><div class="card"><div class="in">'+g(8,1)+sep+g(8,2)+'<div class="kh" data-k="8"></div>'+rf([f'شروط الصلاة للشيخ محمد بن عبد الوهاب ص{nb}١١'],['تفسير أبي العالية الذي علقه البخاري في تفسير سورة الأحزاب'],['معنى حميد مجيد من الموسوعة الحديثية بالدرر السنية'],['«لتخشع» من أسرار الصلاة لابن القيم'])+'</div></div>'+foot(19,8)
P+='<section class="pg" id="dua1"><div class="card">'+hd('الدعاء قبل السلام',10)+'<canvas data-sc="dua" data-w="1" data-z="0.64" style="height:108px"></canvas><div class="say" data-say="9"></div><div class="in">'+g(9,0)+sep+g(9,1)+'<canvas id="fork" style="height:122px;border-radius:18px"></canvas></div></div>'+foot(20,9)
P+='<section class="pg" id="dua2"><div class="card"><div class="in">'+g(9,2)+sep+g(9,3)+'<div class="kh" data-k="9"></div>'+rf([f'فتح الباري ج{nb}٢ ص{nb}٣١٩','موسوعة الأحاديث النبوية'],[f'الشرح الممتع لابن عثيمين ج{nb}٣ ص{nb}١٨٥ إلى{nb}١٨٨'],[f'«لتخشع» من الصلاة وأحكام تاركها لابن القيم ص{nb}١٥٣'])+'</div></div>'+foot(21,9)
P+=f'<section class="pg one" id="slm"><div class="card">{hd("السلام",11)}<canvas data-sc="salam" data-w="1" data-z="0.88" style="height:160px"></canvas><div class="say" data-say="10"></div><div class="in"><div class="m one" data-g="10,0"></div><div class="kh" data-k="10"></div>'+rf([f'حديث جابر بن سمرة رضي الله عنه في صحيح مسلم{nb}(٤٣١)'],[f'«لتخشع» من الصلاة وأحكام تاركها لابن القيم ص{nb}١٥٣'])+'</div></div>'+foot(22,10)
def r(x,y):
  global t
  assert x in t,x; t=t.replace(x,y,1)
r('<section class="pg" id="refs">',P+'<section class="pg" id="refs">')
r('data-n="26" style="bottom:4px"','data-n="23" style="bottom:4px"')
r('</style>','''#sal1 .hh h2{font-size:23.5px;line-height:1.75}#sal1 .say{padding-top:16px}#sal1 .say b{font-size:29px;line-height:1.56}
#dua1 .say b{font-size:26.5px;line-height:1.5;white-space:nowrap}#dua1 .say{padding-top:9px}
#jalsa .say{padding-bottom:44px!important}#jalsa canvas{height:184px!important}#dua1 .m i{font-size:28.5px;line-height:1.42}#dua1 .m span{font-size:21.5px;line-height:1.42}#dua1 .m i+span{margin-top:0}#dua1 .in{padding:8px 18px 12px}
.rfs,.one .rfs,#fatiha4 .rfs{text-align:center;font:700 11px/1.55 Naskh;color:#6E8583;white-space:nowrap}
.rfs b{display:block;color:#4F7F80;font-size:11.5px}.rfs i{color:#C9A05A;padding:0 5px}
.say .tk,.one .say .tk{font-size:11px;line-height:1.45;text-align:left;opacity:.66}.say .tk em{font-style:normal;font-size:10px;display:block}
#sal2 .m span{font-size:24px}#slm .m.one span{font-size:23.5px;line-height:1.46}#slm .kh{padding:6px 10px 8px}#slm .kh p{font-size:27.5px;line-height:1.46}#slm .say b{font-size:33px;line-height:1.4}#slm .say{padding-top:8px;padding-bottom:33px!important}
</style>''')
r('const RF=','''function fork(id){const{g,W,H}=sky(id);
 g.fillStyle='#CFE0B4';g.beginPath();g.moveTo(0,H*.42);g.quadraticCurveTo(W*.5,H*.3,W,H*.42);g.lineTo(W,H);g.lineTo(0,H);g.fill();
 const b=[W*.5,H+16],m=[W*.5,H*.8],R=[W*.79,H*.5],L=[W*.2,H*.55];
 const way=(E,c,w,cx)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(m[0],m[1]);g.quadraticCurveTo(cx,H*.62,E[0],E[1]);g.stroke()};
 for(const[k,w]of[[0,31],[1,25]]){way(L,k?'#C4BBA6':'#A39A86',w,W*.44);way(R,k?'#F0D190':'#C99A4A',w,W*.56)}
 const G=g.createRadialGradient(W*.84,H*.34,4,W*.84,H*.34,84);G.addColorStop(0,'rgba(255,214,110,.75)');G.addColorStop(1,'rgba(255,214,110,0)');g.fillStyle=G;g.fillRect(W*.5,0,W*.5,H);
 mosque(g,W*.82,H*.53,.64,1);
 for(const[x,y,s]of[[.66,.42,.3],[.72,.88,.4],[.94,.86,.46]]){g.fillStyle='#7A4A26';g.fillRect(W*x-3*s*2,H*y-14*s*2,6*s*2,16*s*2);g.fillStyle='#4E9A5E';g.beginPath();g.arc(W*x,H*y-26*s*2,17*s*2,0,7);g.fill()}
 g.fillStyle='rgba(20,40,40,.14)';g.beginPath();g.ellipse(W*.13,H*.56,22,5,0,0,7);g.ellipse(W*.27,H*.47,28,5,0,0,7);g.fill();
 phone(g,W*.13,H*.37,1);money(g,W*.27,H*.36,1)}
const RF=''')
r("tamr('tamr');","tamr('tamr');fork('fork');")
r('// شريط الأبواب',r'''document.querySelectorAll('.tk').forEach(e=>{e.innerHTML=e.innerHTML.replace(/ (وصححه|وقال)(.*)$/,'<em>$1$2</em>')});
document.querySelectorAll('.rfs').forEach(e=>{const L=e.innerHTML.replace(/^.*?<\/b>(<i>\|<\/i>)?/,'').split(/<br>|<i>-<\/i>/).map(x=>x.trim()).filter(Boolean);
 const c=document.createElement('span');e.appendChild(c);const w=a=>{c.innerHTML=a.join('<i>-</i>');return c.getBoundingClientRect().width};
 if(!L.length)return;let B=null;for(let m=0;m<1<<(L.length-1);m++){const R=[[L[0]]];for(let i=1;i<L.length;i++)(m>>(i-1)&1)?R.push([L[i]]):R[R.length-1].push(L[i]);const z=R.map(w),M=Math.max(...z);if(M>352&&R.some(a=>a.length>1))continue;const q=[R.length,M-Math.min(...z)];if(!B||q[0]<B.q[0]||q[0]==B.q[0]&&q[1]<B.q[1])B={q,R}}
 e.innerHTML='<b>المراجع</b>'+B.R.map(x=>x.join('<i>-</i>')).join('<br>')});
// شريط الأبواب''')

# نص ابن القيم من الطبعة المحققة (عطاءات العلم) ص ١٢٢ و١٣٢ و١٤٣
r("document.querySelectorAll('[data-k]').forEach(x=>x.innerHTML='<em>لتخشع</em><p>'+C[+x.dataset.k].kh+'</p>');","""const IQ={2:'«وليقف عند كل آية من الفاتحة<br>وقفة ينتظر جواب ربه له»',3:'«وتمام عبودية الركوع<br>أن يتصاغر العبد ويتضاءل»',7:'«فجعلت شهادة الحق خاتمة الصلاة<br>كما شرع أن تكون خاتمة الحياة»'};
document.querySelectorAll('[data-k]').forEach(x=>{const k=+x.dataset.k;x.innerHTML='<em>لتخشع</em><p>'+(IQ[k]||C[k].kh)+'</p>'+(IQ[k]?'<small>ابن القيم رحمه الله</small>':'')});""")
SM=lambda p:f'«لتخشع» من الكلام على مسألة السماع لابن القيم ص{nb}{p}'
r("['فتوى الشيخ ابن باز في معنى آمين','أسرار الصلاة لابن القيم']","['فتوى الشيخ ابن باز في معنى آمين'],['"+SM('١٢٢').replace(nb,'\\u00a0')+"']")
a=t.index('id="ruku"');b=t.index('</section>',a);x=t[a:b];y=x.replace(f'<br>طبعة مكتبة الثقافة بالمدينة المنورة',f'<i>-</i>طبعة مكتبة الثقافة بالمدينة المنورة<br>'+SM('١٣٢'));assert x!=y;t=t[:a]+y+t[b:]
a=t.index('id="tash3"');b=t.index('</section>',a);x=t[a:b];y=x.replace('«لتخشع» من أسرار الصلاة لابن القيم',SM('١٤٣'));assert x!=y;t=t[:a]+y+t[b:]
r('<small>اضغط على الرمز أو امسحه بكاميرا جوالك</small></div>','<small>اضغط على الرمز أو امسحه بكاميرا جوالك</small></div><div class="nq"><b>طريقتنا في النقل</b>ما جاء في فقرة «لتخشع» بين قوسين وتحته اسم ابن القيم<br>فهو نص كلامه رحمه الله<br>وما جاء فيها بلا قوسين فهو بصياغتنا ومعناه مستفاد من المراجع المذكورة<br>وكذلك معاني الكلمات صغناها بعبارة ميسرة.</div>')
r('</style>',""".kh small{display:block;font:700 13px/1.5 Naskh;color:#9A6A22;margin-top:1px}
#end .nq{position:absolute;left:14px;right:14px;bottom:40px;text-align:center;font:700 11.6px/1.6 Naskh;color:#51696A;white-space:nowrap}#ruku canvas{height:174px!important}#ruku .say{padding-bottom:40px!important}#ruku .kh p{line-height:1.46}#fatiha4 .m i{font-size:29.5px;line-height:1.66!important}#fatiha4 .m span{font-size:22px;line-height:1.44!important}#fatiha4 .kh{padding:5px 10px 6px!important}#fatiha4 .kh p{font-size:27px;line-height:1.46!important}#fatiha4 .in{padding-bottom:12px!important}#raf .in{padding-top:6px!important}#tash3 .sep+.m{padding-top:7px}#end .tc{bottom:141px;padding:10px 16px 6px}#end .et{top:6px;font-size:23.5px;line-height:1.44}#end .et h2{font-size:38px;line-height:1.4}#end .et hr{margin:4px auto 12px}#end .et .du{font-size:27.5px;line-height:1.4}#end .mq.up{bottom:355px}#end .mq.up .msj{width:120px}#end .nq b{display:block;font-size:13px;color:#0C5C66}
</style>""")
t=t.replace("['«لتخشع» من أسرار","['معنى «لتخشع» من أسرار")
t=re.sub(r'(?<!معنى )«لتخشع» من (أسرار|الصلاة)',r'معنى «لتخشع» من \1',t)
r("const NB=s=>s.replace(/<br>/g,' ')","const NB=s=>s.replace(/<br>/g,' ').replace(/^«لتخشع» من/,'معنى «لتخشع» من')")
r('<div class="credit">إعداد: حميد بن علي هزازي</div></section>','</section>')
r('وكذلك معاني الكلمات صغناها بعبارة ميسرة.</div>','وكذلك معاني الكلمات صغناها بعبارة ميسرة.</div><div class="by">إعداد: حميد بن علي هزازي</div>')
r('</style>',"#cover h1{top:64px}#cover .sub{top:256px}#cover .msj{top:328px}#cover .arc{top:552px}#end .by{position:absolute;left:0;right:0;bottom:37px;text-align:center;font:700 19px/1.5 Amiri;color:#053F4B}#end .nq{bottom:67px!important;line-height:1.52!important}#end .tc{bottom:163px!important;padding:8px 16px 4px!important}#end .et{top:3px!important;font-size:22.5px!important;line-height:1.42!important}#end .et h2{font-size:36px!important}#end .et .du{font-size:26.5px!important;line-height:1.38!important}#end .mq.up{bottom:371px!important}#end .mq.up .msj{width:112px!important}</style>")
r("cl(W*.34,34,.85,'#C3D9DC');cl(W*.66,32,.95,'#B3CED3');cl(W*.5,28,1.05,'#D6E6E7')","cl(W*.34,45,.85,'#C3D9DC');cl(W*.66,44,.95,'#B3CED3');cl(W*.5,41,1.05,'#D6E6E7')")
r("y=48+((i*37)%100)/100*(H*.5)","y=59+((i*37)%100)/100*(H*.45)")
import tay;t=tay.apply(t)
import intro7;t=intro7.apply(t)
open('book/book6.html','w').write(t)
