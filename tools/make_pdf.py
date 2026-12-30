"""Rebuild James_Chang_Portfolio.pdf from the site pages.
Usage: python tools/make_pdf.py   (needs playwright + Microsoft Edge, pypdf)
"""
import sys, tempfile, pathlib
from pypdf import PdfWriter, PdfReader
from playwright.sync_api import sync_playwright
SITE=pathlib.Path(__file__).resolve().parent.parent
root=SITE.as_uri()+'/'
live='https://geckoai-web.github.io/GeckoAI/'
pages=['index.html','project-vision.html','project-monitoring.html','project-topoforge.html','project-bionic-tail.html']
names=['Overview','01 GeckoAI Vision','02 Smart Production Monitoring','03 TopoForge','04 Bionic Cable-Driven Tail']
out=str(SITE/'James_Chang_Portfolio.pdf'); tmp=tempfile.mkdtemp()
PREP = """async (live)=>{
  document.querySelectorAll('video').forEach(v=>{const im=document.createElement('img');im.src=v.getAttribute('poster');im.alt=v.getAttribute('aria-label')||'';im.style.cssText='display:block;width:100%;height:auto;border-radius:14px';v.replaceWith(im);});
  document.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href'); if(/^(https?:|mailto:|#)/.test(h))return; a.href=live+h;});
  const imgs=[...document.images]; imgs.forEach(i=>i.loading='eager');
  await Promise.all(imgs.map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;})));
  for(const i of imgs){
    if(!i.naturalWidth) continue;
    const w=Math.min(i.naturalWidth,1100), h=Math.round(i.naturalHeight*w/i.naturalWidth);
    const c=document.createElement('canvas'); c.width=w; c.height=h;
    const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,w,h); g.drawImage(i,0,0,w,h);
    const png=/\\.png($|\\?)/i.test(i.src) && i.closest('.brand');
    i.src=c.toDataURL(png?'image/png':'image/jpeg',0.62);
  }
  await Promise.all(imgs.map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;})));
}"""
w=PdfWriter()
with sync_playwright() as p:
    b=p.chromium.launch(channel='msedge', args=['--allow-file-access-from-files'])
    for f,n in zip(pages,names):
        pg=b.new_page(viewport={'width':1280,'height':900})
        pg.goto(root+f); pg.evaluate(PREP, live); pg.wait_for_timeout(400)
        path=f"{tmp}/part_{f[:-5]}.pdf"
        pg.pdf(path=path, format='A4', scale=0.62, print_background=True, margin={'top':'0','bottom':'0','left':'0','right':'0'})
        start=len(w.pages); w.append(PdfReader(path)); w.add_outline_item(n, start)
        print(f, len(w.pages)-start, 'pages')
    b.close()
w.add_metadata({'/Title':'James Chang — Engineering Portfolio','/Author':'James Chang'})
w.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
w.page_mode='/UseOutlines'
raw=tmp+'/merged.pdf'
with open(raw,'wb') as fh: w.write(fh)
import fitz  # PyMuPDF: pack objects into compressed object streams (no image re-encoding)
fitz.open(raw).save(out, garbage=3, deflate=True, use_objstms=1)
import os
print('total', len(w.pages), 'pages,', os.path.getsize(out)//1024, 'KB')
