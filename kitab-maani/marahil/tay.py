import re,math
W,H=360,178
def leafpage(s): # صفحة مصحف: s=1 يمين، -1 يسار
  cx=118;f=lambda x,y:f'{cx+s*x:.1f} {y:.1f}'
  p=f'M{f(0,74)}C{f(16,60)} {f(44,58)} {f(66,66)}L{f(72,104)}C{f(48,96)} {f(18,98)} {f(0,112)}Z'
  under=f'M{f(0,79)}C{f(16,65)} {f(46,63)} {f(69,71)}L{f(75,109)}C{f(50,101)} {f(18,103)} {f(0,117)}Z'
  cov=f'M{f(0,84)}C{f(16,70)} {f(48,68)} {f(72,75)}L{f(79,115)}C{f(52,107)} {f(18,109)} {f(0,123)}Z'
  fr=f'M{f(8,77)}C{f(22,68)} {f(42,67)} {f(60,72)}L{f(64,96)}C{f(46,91)} {f(24,92)} {f(8,101)}Z'
  li=''.join(f'<path d="M{f(13,80+i*4.6)}C{f(25,74.5+i*4.5)} {f(42,73.5+i*4.4)} {f(56.5+i*.7,77+i*4.2)}" stroke="#9FB9B4" stroke-width="1.5" fill="none" stroke-linecap="round"/>' for i in range(5))
  return f'<path d="{cov}" fill="#0C5C66"/><path d="{cov}" fill="none" stroke="#E2AE45" stroke-width="1.2"/><path d="{under}" fill="#E9DDBD"/><path d="{p}" fill="#FFFDF4"/><path d="{p}" fill="url(#pg{"R" if s>0 else "L"})"/><path d="{fr}" fill="none" stroke="#E2AE45" stroke-width="1.8"/>{li}'
def coin(x,y,r,rot=0,sq=1):
  return f'<g transform="translate({x} {y}) rotate({rot}) scale(1 {sq})"><circle r="{r}" cy="1.6" fill="#B87E1E"/><circle r="{r}" fill="#F0BF4F"/><circle r="{r*.68}" fill="none" stroke="#C48A27" stroke-width="1.5"/><path d="M{-r*.5} {-r*.62}A{r*.8} {r*.8} 0 0 1 {r*.2} {-r*.78}" stroke="#FFF0BE" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>'
heart='M0 7C-13 -2 -10 -13 -3.500 -12.500C-1.500 -12.300 0 -10.500 0 -9C0 -10.500 1.500 -12.300 3.500 -12.500C10 -13 13 -2 0 7Z'
SVG=f'''<svg class="tay" viewBox="0 0 {W} {H}"><defs><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDEFEA"/><stop offset="1" stop-color="#FBF1D3"/></linearGradient><radialGradient id="tg"><stop offset="0" stop-color="#FFE08C" stop-opacity=".85"/><stop offset="1" stop-color="#FFE08C" stop-opacity="0"/></radialGradient><linearGradient id="pgR" x1="0" x2="1"><stop offset="0" stop-color="#CDBB8C" stop-opacity=".55"/><stop offset=".22" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="pgL" x1="1" x2="0"><stop offset="0" stop-color="#CDBB8C" stop-opacity=".55"/><stop offset=".22" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="bx" x1="0" x2="1"><stop offset="0" stop-color="#6FAAA3"/><stop offset=".5" stop-color="#8CC4BC"/><stop offset="1" stop-color="#5E9A93"/></linearGradient></defs>
<rect width="{W}" height="{H}" fill="url(#tb)"/><circle cx="118" cy="82" r="86" fill="url(#tg)"/>
<rect y="142" width="{W}" height="36" fill="#BC8553"/><rect y="142" width="{W}" height="4" fill="#A26C3E"/><path d="M0 160H{W}" stroke="#A8744A" stroke-width="1.5"/>
<ellipse cx="118" cy="164" rx="66" ry="6" fill="#5A3412" opacity=".28"/><ellipse cx="262" cy="164" rx="50" ry="6" fill="#5A3412" opacity=".28"/>
<path d="M64 106L162 163H176L78 100Z" fill="#7A4622"/><path d="M172 106L74 163H60L158 100Z" fill="#93592E"/><path d="M172 106L74 163" stroke="#B57A48" stroke-width="1.6"/><circle cx="118" cy="134" r="3.6" fill="#E2AE45"/>
{leafpage(1)}{leafpage(-1)}<path d="M118 74V123" stroke="#B9A673" stroke-width="1.4"/>
{coin(262,30,11,-14)}{coin(248,57,10,18)}{coin(273,64,10,8,.82)}
<path d="M222 92H302L308 163H216Z" fill="url(#bx)"/><path d="M222 92H302L303 101H221Z" fill="#4C857F" opacity=".5"/><rect x="214" y="82" width="96" height="13" rx="5" fill="#0C5C66"/><rect x="214" y="82" width="96" height="5" rx="2.500" fill="#2C7A83"/><rect x="238" y="85.500" width="48" height="5" rx="2.500" fill="#032B34"/>
<g transform="translate(262 133) scale(1.55)"><path d="{heart}" fill="#FFD77A"/></g></svg>'''
def apply(t):
  t,n=re.subn(r'<canvas id="tamr"[^>]*></canvas>',lambda m:SVG,t);assert n==1
  t=t.replace("tamr('tamr');",'')
  return t.replace('</style>','.tay{display:block;width:100%;border-radius:18px;margin:4px 0}</style>',1)
if __name__=='__main__': open('book/try.html','w').write(apply(open('book/book6.html').read()))
