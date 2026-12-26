import re
t=open('book/book3.html').read()
sec=lambda i:re.search(rf'<section class="pg" id="{i}">.*?</section>\n?',t,re.S).group(0)
foot=lambda n,c:f'<div class="ft" data-n="{n}" data-c="{c}"></div></section>\n'
def say(k,cls=''):return f'<div class="say {cls}" data-say="{k}"></div>'
ist1='<section class="pg" id="ist1"><div class="card"><div class="hh"><h2>دعاء الاستفتاح</h2><span class="bdg">٢ من ١١</span></div><canvas data-sc="istiftah" data-z="0.83" style="height:178px"></canvas>'+say(1)+'<div class="in"><div class="m" data-si="0"></div><div class="sep"></div><div class="m" data-si="1"></div></div></div>'+foot(5,1)
f1='<section class="pg" id="fat1"><div class="card"><div class="hh"><h2>الفاتحة</h2><span class="bdg">٣ من ١١</span></div><canvas data-sc="fatiha" data-z="0.95" style="height:184px"></canvas>'+say(2)+'<div class="in"><div class="m" data-f="0"></div></div></div>'+foot(7,2)
f2='<section class="pg" id="fat2"><div class="card"><div class="hh cont"><h2>الفاتحة</h2></div><div class="in" style="padding-bottom:14px"><div class="m" data-f="1"></div><canvas id="rain" style="height:164px;border-radius:18px"></canvas><div class="sep"></div><div class="m" data-f="2"></div><div class="sep"></div><div class="m" data-f="3"></div></div></div>'+foot(8,2)
S={i:sec(i) for i in ['cover','intro','index','takbir','ist2','fatiha','fatiha4','tash3','refs','end']}
a=t.index('<section');b=t.rindex('</section>')+10
t=t[:a]+S['cover']+S['intro']+S['index']+S['takbir']+ist1+S['ist2']+f1+f2+S['fatiha']+S['fatiha4']+S['tash3']+S['refs']+S['end']+t[b:]
def r(x,y):
  global t
  assert x in t,x; t=t.replace(x,y,1)
r('اضغط على أي باب لتصل إلى صفحته<br>واضغط على رسم المصلي لترى حركته في الموقع','اضغط على أي باب لتصل إلى صفحته')
r('</style>','''.say.s b{font-size:32px;line-height:1.5}.say .pre{display:block;font:700 18px/1.5 Naskh;color:#DCEDE8}
#fat2 .m i{font-size:32px;line-height:1.62}#fat2 .m span{font-size:22.5px;line-height:1.5}#ist1 .m i{line-height:1.45}#ist1 .m span{line-height:1.5}#ist1 .m i+span{margin-top:0}
</style>''')
r('const RF=','''document.querySelectorAll('[data-say]').forEach(x=>{const c=C[+x.dataset.say];x.className='say'+(c.say.length>1?' s':'');x.innerHTML=(c.pre?`<span class="pre">${c.pre}</span>`:'')+c.say.map(z=>`<b>${z}</b>`).join('')+`<small>${c.src}</small>`});
function rain(id){const{g,W,H}=sky(id);
 const hill=(y,a,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(W*.3,y-a,W*.6,y);g.quadraticCurveTo(W*.85,y+a*.6,W,y-a*.3);g.lineTo(W,H);g.lineTo(0,H);g.fill()};
 hill(H*.62,16,'#D9E3BD');hill(H*.76,10,'#B9D59A');
 const cl=(x,y,k,c)=>{g.fillStyle=c;for(const[a,b,q]of[[-34,4,15],[-14,-6,20],[12,-9,23],[36,3,16]]){g.beginPath();g.arc(x+a*k,y+b*k,q*k,0,7);g.fill()}rr(g,x-48*k,y+2*k,99*k,17*k,8*k);g.fill()};
 g.strokeStyle='#5BB4CB';g.lineWidth=2;g.lineCap='round';for(let i=0;i<46;i++){const x=W*.2+((i*61)%100)/100*W*.62,y=48+((i*37)%100)/100*(H*.5);g.globalAlpha=.75;g.beginPath();g.moveTo(x,y);g.lineTo(x-2.5,y+9);g.stroke()}g.globalAlpha=1;
 cl(W*.34,34,.85,'#C3D9DC');cl(W*.66,32,.95,'#B3CED3');cl(W*.5,28,1.05,'#D6E6E7');
 tree(g,W*.145,H-26,.8,0);tree(g,W*.865,H-24,.74,0);
 for(let i=0;i<13;i++){const x=W*.29+i*W*.034,y=H-9-(i%2)*5,h=40+((i*7)%5)*2.4;g.strokeStyle='#7E9B3F';g.lineWidth=2.4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+1,y-h*.6,x+3,y-h);g.stroke();g.beginPath();g.moveTo(x+.6,y-h*.3);g.quadraticCurveTo(x+7,y-h*.45,x+10,y-h*.36);g.stroke();g.fillStyle='#D9A534';for(let k=0;k<4;k++)for(const s of[-1,1]){g.beginPath();g.ellipse(x+3+s*2.7,y-h-k*4.4+2,2.2,3.7,s*.5,0,7);g.fill()}g.beginPath();g.ellipse(x+3,y-h-17,2,4,0,0,7);g.fill()}
}
const RF=''')
r("const c1=document.getElementById('c1');","document.querySelectorAll('[data-sc]').forEach(c=>{c.id='s';SC[c.dataset.sc](9);c.id=''});rain('rain');const c1=document.getElementById('c1');")
import re as _r
t=_r.sub(r'<div class="hh cont"><h2>(دعاء الاستفتاح|الفاتحة|التشهد)</h2></div>','',t)
r('</style>','''.card>.in:first-child{padding-top:14px}#fatiha4 .in:first-child{padding-top:10px}
#fatiha4 .m i{line-height:1.72}#fatiha4 .m span{line-height:1.5}#fatiha4 .kh{padding:6px 10px 8px}#fatiha4 .kh p{line-height:1.48}
#fat2 .m i{font-size:33px;line-height:1.7}#fat2 .m span{font-size:23.5px;line-height:1.55}
</style>''')
r('id="rain" style="height:164px','id="rain" style="height:178px');r('height:216px;border-radius:18px','height:234px;border-radius:18px')
open('book/book4.html','w').write(t)
s=open('r3.py').read().replace('book3.html','book4.html');s=re.sub(r"for i in \[[^\]]*\]","for i in ['cover','intro','index','takbir','ist1','ist2','fat1','fat2','fatiha','fatiha4']",s);open('r5.py','w').write(s)
