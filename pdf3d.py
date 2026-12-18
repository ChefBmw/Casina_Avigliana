import re
from playwright.sync_api import sync_playwright
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A3,landscape
from reportlab.lib.utils import ImageReader
s=open('/home/claude/casa3d.html').read()
views=[('top','Vista dall\'alto con misure delle stanze','0','1.5708','.6',False),
 ('mob','Vista dall\'alto con misure dei mobili','0','1.5708','.6',True),
 ('a','Vista 3D','.35','.95','1',False),
 ('b','Vista 3D dal lato opposto','3.5','.95','1',False),
 ('c','Vista 3D con muri interi (si vede l\'arco)','3.14','.95','.45',False)]
# viste senza misure: (nome,titolo,yaw,pitch,dist,muri interi)
extra=[('n1','Senza misure - da sud','.35','.85','1',False),
 ('n2','Senza misure - da ovest','1.92','.85','1',False),
 ('n3','Senza misure - da nord','3.49','.85','1',False),
 ('n4','Senza misure - da est','5.06','.85','1',False),
 ('f1','Senza misure, muri interi - da sud','.35','1.0','1',True),
 ('f2','Senza misure, muri interi - da ovest','1.92','1.0','1',True),
 ('f3','Senza misure, muri interi - da nord','3.49','1.0','1',True),
 ('f4','Senza misure, muri interi - da est','5.06','1.0','1',True)]
extra+=[('k1','Cucina e living (come da foto)','1.0','.5','1;PX=-.9;PZ=2.6;ZF=2.4',True),
 ('k2','Cucina e living, altra angolazione','.85','.5','1;PX=-.9;PZ=2.6;ZF=2.4',True)]
views=views[:5]+[e for e in extra if e[0].startswith('k')]+[e for e in extra if not e[0].startswith('k')]
with sync_playwright() as p:
    br=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for n,t,y,pi,d,m in views:
        h=s.replace('yaw=.35;pitch=.95;dist=1','yaw=%s;pitch=%s;dist=%s'%(y,pi,d)).replace('showMob=true','showMob=%s'%str(m).lower())
        if n=='c': h=h.replace('let low=true','let low=false')
        if n in [e[0] for e in extra]:
            h=h.replace('showMob=false,showRoom=true','showMob=false,showRoom=false').replace('showMob=true,showRoom=true','showMob=false,showRoom=false')
            if m: h=h.replace('let low=true','let low=false')
            if n.startswith('k'): h=h.replace('CUT=false','CUT=true')
        open('v.html','w').write(h)
        g=br.new_page(viewport={'width':1400,'height':990},device_scale_factor=2)
        g.goto('file:///tmp/o/v.html');g.wait_for_timeout(3500)
        texts=g.evaluate("""()=>{for(const e of document.body.querySelectorAll('*'))
          if(e.tagName==='BUTTON'||(e.children.length===0&&/Trascina/.test(e.textContent)))e.style.visibility='hidden'}""")
        g.screenshot(path=n+'.png');g.close()
        from PIL import Image,ImageChops
        im=Image.open(n+'.png').convert('RGB')
        x0,y0,x1,y1=ImageChops.difference(im,Image.new('RGB',im.size,im.getpixel((5,im.size[1]//2)))).point(lambda v:255 if v>8 else 0).getbbox()
        im.crop((max(x0-20,0),max(y0-20,0),min(x1+20,im.width),min(y1+20,im.height))).save(n+'.png')
W,H=landscape(A3); c=canvas.Canvas('Pianta_3D_Casina_Avigliana.pdf',pagesize=(W,H))
for n,t,*_ in views:
    c.setFont('Helvetica-Bold',14);c.drawString(30,H-30,'Casina Avigliana - '+t)
    c.drawImage(ImageReader(n+'.png'),30,30,W-60,H-75,preserveAspectRatio=True)
    c.setFont('Helvetica',9);c.drawString(30,16,'Non in scala. Spessori, porte, balconi e scala sono stimati.')
    c.showPage()
c.save()
