import pymupdf,io,ast,asyncio,cv2,sys
from PIL import Image
from playwright.async_api import async_playwright
N=['cover', 'intro', 'index', 'takbir', 'ist1', 'ist2', 'fat1', 'fat2', 'fatiha', 'fatiha4', 'ruku', 'raf', 'sujud', 'jalsa', 'tash1', 'tash2', 'tash3', 'sal1', 'sal2', 'dua1', 'dua2', 'slm', 'end'];OUT='معاني ما تقوله في صلاتك.pdf'
async def f():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');g=await b.new_page(viewport={'width':432,'height':768})
    await g.goto('http://localhost:8766/book6.html');await g.wait_for_function("document.title.startsWith('ok')")
    global TX;TX=await g.evaluate("""()=>{const o=[];for(const p of document.querySelectorAll('.pg')){const q=p.getBoundingClientRect(),w=document.createTreeWalker(p,4);while(w.nextNode()){const n=w.currentNode;if(!n.data.trim())continue;const r=document.createRange();let cur='',box=null;const push=()=>{if(cur.trim())o.push([p.id,cur.trim(),box.left-q.left,box.top-q.top,box.right-box.left,box.bottom-box.top]);cur='';box=null};for(let i=0;i<n.data.length;i++){r.setStart(n,i);r.setEnd(n,i+1);const c=r.getBoundingClientRect();if(box&&c.height&&c.top>box.top+8)push();if(c.width||c.height)box=box?{left:Math.min(box.left,c.left),right:Math.max(box.right,c.right),top:box.top,bottom:box.bottom}:{left:c.left,right:c.right,top:c.top,bottom:c.bottom};cur+=n.data[i]}push()}}return o}""");await b.close()
asyncio.run(f())
import re
F='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';ft=pymupdf.Font(fontfile=F)
d=pymupdf.open()
for n in N:d.new_page(width=432,height=768)
def vis(t):
  t=re.sub('[\u064B-\u065F\u0670]','',t).replace('\u00a0',' ')
  t=t[::-1];return re.sub('[٠-٩]+',lambda m:m.group(0)[::-1],t).translate(str.maketrans('«»()','»«)('))
for pg,t,x,y,w,h in TX:
  if pg not in N:continue
  v=vis(t);k=min(16,w/max(ft.text_length(v,1),.1));d[N.index(pg)].insert_text((x,y+h*.68),v,fontname='djv',fontfile=F,fontsize=k,render_mode=3)
for p,n in zip(d,N):
  im=Image.open(f'p_{n}.png').convert('RGB');b=io.BytesIO();im.save(b,'JPEG',quality=92,subsampling=0);p.insert_image(p.rect,stream=b.getvalue(),keep_proportion=False,overlay=True)
S='https://hameed9507.github.io/maani/#'
U={}
for k,pg,x,y,w,h in ast.literal_eval(open('o10.txt').read().strip().split('\n')[1]):
  if pg not in N:continue
  r=pymupdf.Rect(x,y,x+w,y+h);P=d[N.index(pg)]
  if k in('qb','qrb'):P.insert_link({'kind':2,'from':r,'uri':'https://hameed9507.github.io/maani/#ikhtibar'})
  elif k=='h2':P.insert_link({'kind':1,'from':r,'page':2,'to':pymupdf.Point(0,0)})
  elif re.fullmatch(r'p\d+',k):P.insert_link({'kind':1,'from':r,'page':int(k[1:])-1,'to':pymupdf.Point(0,0)})
for P in list(d)[3:22]:P.insert_link({'kind':1,'from':pymupdf.Rect(18,712,414,758),'page':2,'to':pymupdf.Point(0,0)})
TT=[('المقدمة',2),('الفهرس',3),('تكبيرة الإحرام',4),('دعاء الاستفتاح',5),('الفاتحة',7),('الركوع',11),('الرفع من الركوع',12),('السجود',13),('الجلسة بين السجدتين',14),('التشهد',15),('الصلاة على النبي صلى الله عليه وسلم',18),('الدعاء قبل السلام',20),('السلام',22),('في صلاتك القادمة',23)]
d.set_toc([[1,a,b] for a,b in TT])
d.set_metadata({'title':'معاني ما تقوله في صلاتك','author':'حميد بن علي هزازي'})
c=d.pdf_catalog();d.xref_set_key(c,'ViewerPreferences','<</Direction/R2L>>');d.xref_set_key(c,'Lang','(ar)');d.xref_set_key(c,'PageMode','/UseNone')
d.subset_fonts();d.save(OUT,garbage=4,deflate=True)
d=pymupdf.open(OUT)
print({(round(p.rect.width),round(p.rect.height)) for p in d},[len(p.get_links()) for p in d])

import pypdfium2 as Q,subprocess
q=Q.PdfDocument(OUT);W={'التحيات':[1,14],'الركوع':[2,10,11],'يتصاغر':[10],'خاتمة':[16],'طريقتنا':[22],'المغضوب':[9],'المحيا':[19],'الدجال':[19,20],'الترمذي':[21],'المراجع':[3,5,9,10,11,12,13,16,18,20,21,22],'اختبر نفسك':[2,22]}
for w,e in W.items():
  a=[i for i in range(len(q)) if q[i].get_textpage().search(w).get_next()];b=[i for i,p in enumerate(d) if p.search_for(w)]
  print(w,e,'pdfium',a,'mupdf',b)


d[22].get_pixmap(dpi=110).save('q.png');print('QR',cv2.QRCodeDetector().detectAndDecode(cv2.imread('q.png'))[0])
print('index',[(l['page']+1) for l in d[2].get_links()]);print('uris',[(i+1,l['uri']) for i,P in enumerate(d) for l in P.get_links() if l.get('uri')]);print('back',[i+1 for i,P in enumerate(d) if any(l.get('page')==2 for l in P.get_links())])
for a in range(0,23,4):
  S=Image.new('RGB',(4*630,1110),'white')
  for j,q0 in enumerate(list(d)[a:a+4]):
    x=q0.get_pixmap(dpi=104);S.paste(Image.frombytes('RGB',(x.width,x.height),x.samples).resize((620,1102),1),(j*630,0))
  S.save(f'fin{a//4}.png')
