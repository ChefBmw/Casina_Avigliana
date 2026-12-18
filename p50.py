import math,json,re
from playwright.sync_api import sync_playwright
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A3
from reportlab.lib.units import mm
with sync_playwright() as p:
    br=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=br.new_page(); g.goto('file:///home/claude/casa3d.html'); g.wait_for_timeout(1500)
    data,dims,mob=g.evaluate('[data,dims,mob]')
boxes=[]
for i in range(0,len(data),216):
    b=data[i:i+216]; xs=b[0::6]; ys=b[1::6]; zs=b[2::6]
    boxes.append((min(xs)+4.6,min(zs)+4.9,max(xs)+4.6,max(zs)+4.9,min(ys),max(ys),tuple(b[3:6])))
WALL=(.96,.94,.90); EXT=(.80,.72,.62)
is_wall=lambda c:any(all(abs(a-b)<.005 for a,b in zip(c,k)) for k in (WALL,EXT))
W,H=A3; S=20*mm
X0,Y0=40*mm,360*mm
X=lambda x:X0+x*S; Y=lambda z:Y0-z*S
c=canvas.Canvas('Pianta_Casina_Avigliana_arredata_1-50_A3.pdf',pagesize=A3)
def rect(x1,z1,x2,z2,fill,stroke=.25):
    c.setFillColorRGB(*fill); c.setStrokeColorRGB(.3,.3,.3); c.setLineWidth(stroke)
    c.rect(X(x1),Y(z2),(x2-x1)*S,(z2-z1)*S,stroke=1 if stroke else 0,fill=1)
def plan(title,extra):
    for i in range(278):
        c.setStrokeColorRGB(.95,.72,.52); c.setLineWidth(.5 if i%10==0 else .25 if i%5==0 else .06)
        c.line((10+i)*mm,30*mm,(10+i)*mm,400*mm)
    for i in range(371):
        c.setLineWidth(.5 if i%10==0 else .25 if i%5==0 else .06)
        c.line(10*mm,(30+i)*mm,287*mm,(30+i)*mm)
    floors=[b for b in boxes if b[5]<=.001]
    for x1,z1,x2,z2,*_,col in floors: rect(x1,z1,x2,z2,(.83,.81,.77),0)
    # pavimento 120x60 a 45 gradi
    c.saveState(); path=c.beginPath()
    for x1,z1,x2,z2,*_ in floors:
        if x1<.001 or z2<-.3 or z1>9.9: continue
        x1=max(x1,.85 if z1<3.83 else 2.37); z1=max(z1,-.33); z2=min(z2,10.03)
        path.rect(X(x1),Y(z2),(x2-x1)*S,(z2-z1)*S)
    c.clipPath(path,stroke=0,fill=0,fillMode=1)
    c.setStrokeColorRGB(.55,.52,.48); c.setLineWidth(.35)
    r=math.sqrt(2)
    for k in range(-40,40):   # X-Z = k*0,60*radice(2)
        d=k*.6*r; c.line(X(-3),Y(-3-d),X(14),Y(14-d))
    for k in range(-20,30):   # X+Z = k*1,20*radice(2)
        s=k*1.2*r; c.line(X(-3),Y(s+3),X(14),Y(s-14))
    c.restoreState()
    for x1,z1,x2,z2,y1,y2,col in sorted([b for b in boxes if b[5]>.001],key=lambda b:b[5]):
        if is_wall(col):
            if y2<.98: rect(x1,z1,x2,z2,(.80,.88,.95),.5)      # finestra
            else: rect(x1,z1,x2,z2,(.25,.25,.25),0)
        elif all(abs(a-b)<.004 for a,b in zip(col,(.123,.456,.789))):
            c.drawImage('rug.jpg',X(x1),Y(z2),(x2-x1)*S,(z2-z1)*S)
        elif all(abs(a-b)<.004 for a,b in zip(col,(.234,.567,.891))):
            c.drawImage('rug2.jpg',X(x1),Y(z2),(x2-x1)*S,(z2-z1)*S)
        else: rect(x1,z1,x2,z2,tuple(min(1,v) for v in col))
    c.setDash(4,3); c.setStrokeColorRGB(.25,.25,.25); c.setLineWidth(1.2)
    c.line(X(4.97),Y(5.78),X(6.71),Y(5.78)); c.line(X(4.97),Y(5.68),X(6.71),Y(5.68)); c.setDash()
    c.setFont('Helvetica',8); c.setFillColorRGB(.2,.2,.2); c.drawCentredString((X(4.97)+X(6.71))/2,Y(5.60),'arco 1,74 m')
    for txt,x1,z1,x2,z2,*col in dims+extra:
        color=col[0] if col else '#123a8c'
        rgb=[int(color[i:i+2],16)/255 for i in (1,3,5)]
        ax,ay,bx,by=X(x1),Y(z1),X(x2),Y(z2); an=math.atan2(by-ay,bx-ax)
        c.setStrokeColorRGB(*rgb); c.setLineWidth(.7); c.line(ax,ay,bx,by)
        for px,py,a in ((ax,ay,an),(bx,by,an+math.pi)):
            for k in (-.45,.45): c.line(px,py,px+6*math.cos(a+k),py+6*math.sin(a+k))
        c.setFont('Helvetica-Bold',8); w=c.stringWidth(txt,'Helvetica-Bold',8)
        mx,my=(ax+bx)/2,(ay+by)/2+(5 if txt.startswith('p') else -3)
        c.setFillColorRGB(1,1,1); c.rect(mx-w/2-1.5,my-1.5,w+3,9,stroke=0,fill=1)
        c.setFillColorRGB(*rgb); c.drawString(mx-w/2,my,txt)
    c.setFillColorRGB(0,0,0); c.setFont('Helvetica-Bold',13); c.drawString(10*mm,408*mm,'Casina Avigliana, Piano 1 - '+title)
    c.setFont('Helvetica',9)
    c.drawString(10*mm,22*mm,'Scala 1:50 (1 m = 2 cm). Stampa su A3 al 100%, senza "adatta alla pagina".')
    c.drawString(10*mm,17*mm,'Pavimento 120x60 a 45 gradi. Spessori, porte, balconi, scala e quasi tutti i mobili sono stimati.')
    c.setLineWidth(1.5); c.setStrokeColorRGB(0,0,0); c.line(230*mm,20*mm,270*mm,20*mm)
    for x in (230,250,270): c.line(x*mm,18*mm,x*mm,22*mm)
    c.drawCentredString(250*mm,14*mm,'2 m: controlla con il righello (4 cm)')
    c.showPage()
plan('arredata, misure delle stanze',[])
plan('arredata, misure dei mobili',mob)
c.save()
