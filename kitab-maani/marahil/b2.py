import re
t=open('book/book4.html').read()
AR=lambda n:''.join('٠١٢٣٤٥٦٧٨٩'[int(c)] for c in str(n))
foot=lambda n,c:f'<div class="ft" data-n="{n}" data-c="{c}"></div></section>\n'
hd=lambda ti,k:f'<div class="hh"><h2>{ti}</h2><span class="bdg">{AR(k)} من ١١</span></div>'
rf=lambda *L:'<div class="rfs">'+'<b>المراجع</b><i>|</i>'+'<br>'.join('<i>-</i>'.join(x) for x in L)+'</div>'
nb='\u00a0'
def one(id,ti,k,sc,z,h,pg,refs):
  return f'<section class="pg one" id="{id}"><div class="card">{hd(ti,k+1)}<canvas data-sc="{sc}" data-z="{z}" style="height:{h}px"></canvas><div class="say" data-say="{k}"></div><div class="in"><div class="m one" data-g="{k},0"></div><div class="kh" data-k="{k}"></div>{refs}</div></div>'+foot(pg,k)
T='طبعة مكتبة الثقافة بالمدينة المنورة'
P=one('ruku','الركوع',3,'ruku',1.05,196,11,rf([f'الصلاة وأحكام تاركها لابن القيم ص{nb}١٤٥'],[T]))
P+=f'<section class="pg" id="raf"><div class="card">{hd("الرفع من الركوع",5)}<canvas data-sc="raf" data-w="1" data-z="0.66" style="height:126px"></canvas><div class="say" data-say="4"></div><div class="in"><div class="m" data-g="4,0"></div><div class="sep"></div><div class="m" data-g="4,1"></div><div class="kh" data-k="4"></div><div class="nt2" data-nt="4"></div>'+rf([f'شرح النووي على صحيح مسلم ج{nb}٤ ص{nb}١٩٣'],[f'مجموع فتاوى الشيخ ابن باز ج{nb}١١ ص{nb}٨٥ إلى{nb}٨٧','أسرار الصلاة لابن القيم'])+'</div></div>'+foot(12,4)
P+=one('sujud','السجود',5,'sujud',1.05,196,13,rf([f'الصلاة وأحكام تاركها لابن القيم ص{nb}١٤٩'],[T]))
P+=one('jalsa','الجلسة بين السجدتين',6,'jalsa',1.05,196,14,rf(['موسوعة الأحاديث النبوية','أسرار الصلاة لابن القيم']))
P+=f'<section class="pg" id="tash1"><div class="card">{hd("التشهد",8)}<canvas data-sc="tashahhud" data-z="0.9" style="height:158px"></canvas><div class="say" data-say="7"></div><div class="in"><div class="m" data-g="7,0"></div></div></div>'+foot(15,7)
P+='<section class="pg" id="tash2"><div class="card"><div class="in"><div class="m" data-g="7,1"></div><div class="sep"></div><div class="m" data-g="7,2"></div><canvas id="tamr" style="height:178px;border-radius:18px"></canvas><div class="sep"></div><div class="m" data-g="7,3"></div></div></div>'+foot(16,7)
t=t.replace("SC[c.dataset.sc](9);","window.WD=c.dataset.w?2000:0;SC[c.dataset.sc](9);window.WD=0;")
def r(x,y):
  global t
  assert x in t,x; t=t.replace(x,y,1)
r('<section class="pg" id="tash3">',P+'<section class="pg" id="tash3">')
m=re.search(r'<section class="pg" id="tash3">.*?</section>',t,re.S).group(0)
t=t.replace(m,m.replace('data-k="7"></div>','data-k="7"></div>'+rf([f'شروط الصلاة للشيخ محمد بن عبد الوهاب ص{nb}١١'],['تعليق الشيخ ابن باز عليها','«لتخشع» من أسرار الصلاة لابن القيم']),1))
r('</style>','''.nt2{font:700 16.5px/1.5 Naskh;color:var(--ink);background:#E4F0EC;border-radius:12px;padding:3px 8px 6px}
#raf .hh{padding:7px 14px 9px;display:flex;align-items:center;justify-content:center;gap:14px}#raf .hh h2{font-size:27px;line-height:1.45}#tash3 canvas{height:142px!important}#raf .say{padding:7px 10px 6px}#raf .say b{font-size:31px;line-height:1.42}#raf .say small{margin-top:0}
#raf .m i{font-size:28px;line-height:1.5}#raf .m span{font-size:21.5px;line-height:1.45}#raf .m i+span{margin-top:0}#raf .kh{padding:3px 10px 5px}#raf .kh em{font-size:17px;line-height:1.3}#raf .kh p{font-size:26px;line-height:1.42}#raf .in{padding-bottom:8px;padding-top:1px}#raf .nt2{line-height:1.42;padding:2px 8px 5px}
#tash1 .say b{font-size:26.5px;line-height:1.55;white-space:nowrap}#tash1 .say{padding:10px 6px 9px}
#tash2 .m i{font-size:32px;line-height:1.55}#tash2 .m span{font-size:23.5px;line-height:1.55}
.one .in{padding-bottom:10px}.one .rfs{font-size:12.6px}
</style>''')
r('const RF=','''document.querySelectorAll('[data-g]').forEach(x=>{const[k,j]=x.dataset.g.split(',').map(Number),m=C[k].m[j];x.innerHTML=(m[0]?`<i>${m[0]}</i>`:'')+`<span>${m[1]}</span>`});
document.querySelectorAll('[data-nt]').forEach(x=>x.innerHTML=C[+x.dataset.nt].nt);
paper=function(g,x,y){g.save();g.translate(x,y);g.fillStyle='rgba(20,40,40,.12)';g.beginPath();g.ellipse(0,3,38,6,0,0,7);g.fill();g.rotate(-.05);g.fillStyle='#FFFEFA';rr(g,-31,-88,62,86,5);g.fill();g.strokeStyle='#E2D3AE';g.lineWidth=1.6;g.stroke();g.strokeStyle='#5E4A36';g.lineWidth=3;g.lineCap='round';for(const[q,w,s,a]of[[-72,20,1,.05],[-56,16,2,.2],[-41,21,3,.5],[-24,14,4,.9]]){g.globalAlpha=a;g.beginPath();for(let k=0;k<=24;k++){const u=k/24,X=-w+2*w*u,Y=q+5*Math.sin(u*19+s)*Math.sin(u*3.1);k?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}g.restore()};
function tamr(id){const{g,W,H}=sky(id),ty=H*.66;
 g.fillStyle='#D9E3BD';g.beginPath();g.moveTo(0,ty);g.quadraticCurveTo(W*.3,ty-30,W*.6,ty-8);g.quadraticCurveTo(W*.85,ty-24,W,ty-10);g.lineTo(W,H);g.lineTo(0,H);g.fill();
 const palm=(x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);g.lineCap='round';g.strokeStyle='#8A5A34';g.lineWidth=9;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(5,-40,0,-78);g.stroke();g.lineWidth=7;for(const[dx,dy,c]of[[-44,8,'#1F7A4D'],[44,8,'#1F7A4D'],[-40,-18,'#2B9159'],[40,-18,'#2B9159'],[-20,-36,'#36A467'],[20,-36,'#36A467'],[-28,28,'#1F7A4D'],[28,28,'#1F7A4D']]){g.strokeStyle=c;g.beginPath();g.moveTo(0,-78);g.quadraticCurveTo(dx*.55,-78+Math.min(dy,0)-14,dx,-78+dy);g.stroke()}g.fillStyle='#B4601E';for(const[a,b]of[[-9,-64],[-4,-58],[-11,-55],[9,-64],[5,-57],[12,-55]]){g.beginPath();g.ellipse(a,b,3.6,5,0,0,7);g.fill()}g.restore()};
 palm(W*.13,ty+4,.95);palm(W*.88,ty+2,.8);
 g.fillStyle='#C2814E';g.fillRect(0,ty+6,W,H);g.fillStyle='#A8683A';g.fillRect(0,ty+6,W,5);g.strokeStyle='rgba(80,42,16,.22)';g.lineWidth=1.5;for(const y of[.79,.9]){g.beginPath();g.moveTo(0,H*y);g.lineTo(W,H*y);g.stroke()}
 const cx=W*.45,cy=ty+22;g.fillStyle='rgba(50,25,5,.22)';g.beginPath();g.ellipse(cx,cy+17,78,9,0,0,7);g.fill();
 const D=[];for(const[n,y]of[[7,0],[6,-10],[5,-20],[3,-30],[1,-38]])for(let i=0;i<n;i++)D.push([cx+(i-(n-1)/2)*17+((i+n)%2?2:-2),cy-15+y,(i%2?.35:-.3)+(n%2?.1:-.1)]);
 for(const[x,y,a]of D){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#5E2C10';g.beginPath();g.ellipse(0,0,11.5,7.4,0,0,7);g.fill();g.fillStyle='#8B4A1F';g.beginPath();g.ellipse(-1,-1.4,9.2,4.8,0,0,7);g.fill();g.fillStyle='rgba(255,214,160,.6)';g.beginPath();g.ellipse(-3,-3,3.8,1.3,0,0,7);g.fill();g.restore()}
 g.fillStyle='#F7FBF8';g.beginPath();g.moveTo(cx-76,cy-13);g.quadraticCurveTo(cx-54,cy+17,cx-26,cy+17);g.lineTo(cx+26,cy+17);g.quadraticCurveTo(cx+54,cy+17,cx+76,cy-13);g.quadraticCurveTo(cx,cy+2,cx-76,cy-13);g.fill();g.strokeStyle='#2F8A8F';g.lineWidth=3.5;g.beginPath();g.moveTo(cx-68,cy-3);g.quadraticCurveTo(cx,cy+13,cx+68,cy-3);g.stroke();
 const gx=W*.71,gy=cy+17;g.fillStyle='rgba(50,25,5,.2)';g.beginPath();g.ellipse(gx,gy,25,5,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.moveTo(gx-22,gy-64);g.lineTo(gx+22,gy-64);g.lineTo(gx+17,gy);g.lineTo(gx-17,gy);g.fill();const q=g.createLinearGradient(0,gy-48,0,gy);q.addColorStop(0,'#BFEAF3');q.addColorStop(1,'#6CC3DA');g.fillStyle=q;g.beginPath();g.moveTo(gx-19,gy-47);g.lineTo(gx+19,gy-47);g.lineTo(gx+15,gy-4);g.lineTo(gx-15,gy-4);g.fill();g.fillStyle='#DDF5FA';g.beginPath();g.ellipse(gx,gy-47,19,4,0,0,7);g.fill();g.strokeStyle='rgba(90,150,165,.8)';g.lineWidth=2;g.beginPath();g.moveTo(gx-22,gy-64);g.lineTo(gx-17,gy);g.lineTo(gx+17,gy);g.lineTo(gx+22,gy-64);g.stroke();g.beginPath();g.ellipse(gx,gy-64,22,4.5,0,0,7);g.stroke();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=3;g.beginPath();g.moveTo(gx-12,gy-40);g.lineTo(gx-9.500,gy-12);g.stroke()}
const RF=''')
r("rain('rain');","rain('rain');tamr('tamr');")
r('// شريط الأبواب','''document.querySelectorAll('.say').forEach(x=>{const q=x.querySelector('small');if(!q)return;const L=q.innerHTML.split('<br>'),k=L.filter(z=>/^(رواه|وقال حديث)/.test(z)),o=L.filter(z=>!k.includes(z));q.remove();if(o.length)x.insertAdjacentHTML('beforeend','<small>'+o.join('<br>')+'</small>');x.insertAdjacentHTML('beforeend','<span class="tk">'+k.join(' ')+'</span>')});
// شريط الأبواب''')
r('</style>','''.say{position:relative;padding-bottom:25px!important}.say .tk{position:absolute;left:14px;bottom:6px;font:700 12.8px/1.3 Naskh;color:#DCEDE8;opacity:.74}
.one .say{padding-bottom:33px!important;padding-top:10px}
#raf .say{padding-top:10px;padding-bottom:22px!important}#raf .say b{line-height:1.46}
</style>''')
import intro3d;t=intro3d.apply(t)
open('book/book5.html','w').write(t)
