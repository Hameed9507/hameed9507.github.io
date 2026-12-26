import asyncio,sys
from playwright.async_api import async_playwright
async def main(sf):
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=await b.new_page(viewport={'width':432,'height':900},device_scale_factor=sf)
    pg.on('pageerror',lambda e:print('ERR',e))
    await pg.goto('http://localhost:8766/book6.html'); await pg.wait_for_function("document.title.startsWith('ok')"); print(await pg.title())
    for i in ['cover','intro','index','takbir','ist1','ist2','fat1','fat2','fatiha','fatiha4','ruku','raf','sujud','jalsa','tash1','tash2','tash3','sal1','sal2','dua1','dua2','slm','end']: await pg.locator('#'+i).screenshot(path=f'p_{i}.png')
    print(await pg.evaluate("[...document.querySelectorAll('#index .dr,#s,#road,#homes,#qb,#qrb,#refs h4,.card h2')].map(e=>{const q0=e=>e.closest('.pg').id,r=e.getBoundingClientRect(),q=e.closest('.pg').getBoundingClientRect();return [e.dataset.l||e.id||(e.dataset.r?'r'+e.dataset.r:'h2'),q0(e),r.x-q.x,r.y-q.y,r.width,r.height]})"))
    await b.close()
asyncio.run(main(float(sys.argv[1])))
