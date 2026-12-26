import re
W=396
def curve(ts,tc,bs,bc): # نقاط التحكم للمنحنيين
  return f'M0 {ts}Q{W/2} {2*tc-ts} {W} {ts}V{bs}Q{W/2} {2*bc-bs} 0 {bs}Z',f'M0 {ts}Q{W/2} {2*tc-ts} {W} {ts}',f'M0 {bs}Q{W/2} {2*bc-bs} {W} {bs}'
p,a,b=curve(207,229,468,446)
SEC=f'''<section class="pg" id="intro"><div class="card i7"><svg viewBox="0 0 396 688"><defs><linearGradient id="i7t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3EBE7"/><stop offset="1" stop-color="#FFFDF8"/></linearGradient><linearGradient id="i7b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF8"/><stop offset="1" stop-color="#FFF0CB"/></linearGradient><linearGradient id="i7n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#053F4B"/><stop offset=".5" stop-color="#07495640"/><stop offset=".5" stop-color="#074956"/><stop offset="1" stop-color="#043641"/></linearGradient><linearGradient id="i7g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D79A2E"/><stop offset=".5" stop-color="#FFDE8E"/><stop offset="1" stop-color="#D79A2E"/></linearGradient><filter id="i7f" x="-10%" y="-10%" width="120%" height="130%"><feGaussianBlur stdDeviation="7"/></filter></defs><rect width="396" height="230" fill="url(#i7t)"/><rect y="440" width="396" height="248" fill="url(#i7b)"/><path d="{p}" transform="translate(0 9)" fill="#3E2C08" opacity=".34" filter="url(#i7f)"/><path d="{p}" fill="#053F4B"/><path d="{a}" fill="none" stroke="url(#i7g)" stroke-width="2.4"/><path d="{b}" fill="none" stroke="url(#i7g)" stroke-width="2.4"/></svg>
<div class="a" style="top:12px"><div class="bs">بسم الله الرحمن الرحيم</div><div class="hm">الحمد لله رب العالمين<br>والصلاة والسلام على رسول الله<br>وعلى آله وصحبه أجمعين</div><div class="bd"><i></i>أما بعد<i></i></div></div>
<div class="a q" style="top:233px"><p>كم مرة قلت في صلاتك</p><b>«وتعالى جَدُّك»؟</b><p>وكم مرة قلت</p><b>«التحيات لله»؟</b></div>
<div class="a k" style="top:473px">كلمات نرددها في صلاتنا<br>وربما غاب عنا معنى بعضها.<div class="sp"></div>هذا الكتاب يرافقك<br>من تكبيرة الإحرام إلى السلام<br>لتعرف معنى ما تقول<br>وتستحضره وأنت بين يدي ربك.</div></div><div class="ft" data-n="2"></div></section>'''
CSS='''.i7 svg{position:absolute;inset:0;width:396px;height:688px}.i7 .a{position:absolute;left:0;right:0;text-align:center;white-space:nowrap}
.i7 .bs{font:700 35px/1.5 Amiri;color:#053F4B}.i7 .hm{font:700 25.5px/1.42 Amiri;color:#0A4C58}.i7 .bd{font:700 19px/1.4 Naskh;color:#053F4B;display:flex;justify-content:center;align-items:center;gap:12px}.i7 .bd i{width:52px;height:1.5px;background:linear-gradient(90deg,transparent,#E2AE45)}.i7 .bd i:last-child{transform:scaleX(-1)}
.i7 .q p{margin:0;font:700 21px/1.4 Naskh;color:#F3FAF8}.i7 .q b{display:block;font:700 46px/70px Amiri;color:#FFD77A;text-shadow:0 1.5px 2px rgba(0,0,0,.32)}
.i7 .k{font:700 21.5px/1.5 Naskh;color:#053F4B}.i7 .q b:first-of-type{margin-top:17px}.i7 .sp:after{content:"";position:absolute;left:50%;width:6px;height:6px;margin:-2.3px 0 0 -3px;border-radius:50%;background:#E2AE45;box-shadow:0 0 0 4px #FFFAEE}.i7 .sp{width:130px;height:1.5px;margin:5px auto 4px;background:linear-gradient(90deg,transparent,#E2AE45,transparent)}
'''
def apply(t):
  t,n=re.subn(r'<section class="pg" id="intro">.*?</section>',lambda m:SEC,t,count=1,flags=re.S);assert n==1
  return t.replace('</style>',CSS+'</style>',1)
