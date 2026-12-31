"""Klebe-Masken (Türfugen, Scheiben, Leuchten) als Projektion"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
from form import kurve
import math
def bild(w,h,ppm,fn,name,ss=3):
    """fn zeichnet je Kanal; Koordinaten in Metern, Ursprung unten links"""
    ks=[]
    for k in range(3):
        im=Image.new('L',(int(w*ppm*ss),int(h*ppm*ss)),0); d=ImageDraw.Draw(im)
        P=lambda pts:[(x*ppm*ss,(h-y)*ppm*ss) for x,y in pts]
        class Z:
            def flaeche(s,pts,f=255): d.polygon(P(pts),fill=f)
            def linie(s,pts,b,f=255): d.line(P(pts),fill=f,width=max(1,int(b*ppm*ss)),joint='curve')
            def kreis(s,x,y,r,f=255): d.ellipse([(x-r)*ppm*ss,(h-y-r)*ppm*ss,(x+r)*ppm*ss,(h-y+r)*ppm*ss],fill=f)
            def eck(s,x0,y0,x1,y1,r,f=255): d.rounded_rectangle([x0*ppm*ss,(h-y1)*ppm*ss,x1*ppm*ss,(h-y0)*ppm*ss],radius=r*ppm*ss,fill=f)
            def rahmen(s,x0,y0,x1,y1,r,b): d.rounded_rectangle([x0*ppm*ss,(h-y1)*ppm*ss,x1*ppm*ss,(h-y0)*ppm*ss],radius=r*ppm*ss,outline=255,width=int(b*ppm*ss))
        fn(k,Z()); ks.append(im.resize((int(w*ppm),int(h*ppm)),Image.LANCZOS))
    Image.merge('RGB',ks).save(name)

def auto_seite(k,z):
    if k==0: # schwarzer Kunststoff
        for cx in (.98,3.74): z.kreis(cx,.365,.452)
        z.flaeche([(.9,.1),(.9,.36),(3.8,.36),(3.8,.1)])
        z.flaeche(kurve([(.0,.1,0),(.0,.50,0),(.5,.50),(.8,.4,0),(.8,.1,0)])); z.flaeche(kurve([(3.95,.1,0),(4.0,.36,0),(4.35,.40),(4.8,.40,0),(4.8,.1,0)]))
    if k==1: # Fugen
        b=.0055
        z.linie(kurve([(1.10,1.10),(1.07,.98),(1.20,.80),(1.42,.62),(1.50,.40),(1.52,.37)],zu=False),b)
        z.linie([(2.02,1.10),(2.05,.75),(2.05,.37)],b)
        z.linie(kurve([(3.24,1.05),(3.18,.8),(3.14,.55),(3.12,.37)],zu=False),b)
        z.linie([(1.52,.372),(3.12,.372)],b)
        z.linie(kurve([(3.24,.985),(3.6,.955),(4.1,.87),(4.42,.76)],zu=False),b)
        z.rahmen(.62,.80,.80,.95,.03,.004)
        for x in (1.33,2.28): z.eck(x,.905,x+.23,.932,.013,150)
    if k==2: # Seitenscheiben
        z.flaeche(kurve([(3.27,1.105,0),(2.95,1.295),(2.58,1.465),(2.2,1.53),(1.6,1.54),(1.0,1.49),(.74,1.40),(.60,1.29,0),(.86,1.115,0)]))
        z.linie([(2.0,1.05),(1.96,1.6)],.055,90); z.linie([(1.12,1.05),(.98,1.6)],.035,90)
def auto_vorn(k,z):  # Ursprung y=-1
    if k==0:
        z.flaeche(kurve([(.36,.24),(.30,.34),(.42,.43),(1.58,.43),(1.70,.34),(1.64,.24)])); z.flaeche([(0,.1),(2,.1),(2,.26),(0,.26)])
    if k==1:
        for s in (-1,1):
            z.flaeche([(1+s*.46,.728),(1+s*.92,.775),(1+s*.92,.735),(1+s*.52,.692)])
        z.linie([(.55,.722),(1.45,.722)],.010)
    if k==2: # Frontscheibe
        z.flaeche(kurve([(.24,1.02,0),(.34,1.30),(.45,1.50),(.58,1.545),(1.42,1.545),(1.55,1.50),(1.66,1.30),(1.76,1.02,0)]))
def auto_heck(k,z):
    if k==0: z.flaeche([(0,.1),(2,.1),(2,.50),(0,.50)]); z.eck(.70,.70,1.30,.84,.02)
    if k==1:
        z.linie([(.1,.925),(1.9,.925)],.016)
        for s in (-1,1): z.flaeche([(1+s*.55,.945),(1+s*.95,.955),(1+s*.95,.885),(1+s*.62,.897)])
    if k==2: z.flaeche(kurve([(.30,1.12,0),(.40,1.36),(.50,1.47),(1.5,1.47),(1.60,1.36),(1.70,1.12,0)]))
def auto_dach(k,z):
    if k==2: z.eck(.95,.50,2.45,1.50,.12)
def felge(k,z):
    # 1 x 1, Mitte .5: helle Flächen
    if k==0:
        z.kreis(.5,.5,.5)
        for i in range(5):
            a=i*2*math.pi/5+.3
            pts=[]
            for r,w in ((.20,.10),(.43,.27),(.45,.10),(.45,-.10),(.43,-.27),(.20,-.10)): pts.append((.5+r*math.cos(a+w),.5+r*math.sin(a+w)))
            z.flaeche(pts,0)
    if k==1: z.kreis(.5,.5,.085)
if __name__=='__main__':
    bild(4.8,1.75,700,auto_seite,'m_seite.png'); bild(2,1.75,700,auto_vorn,'m_vorn.png'); bild(2,1.75,700,auto_heck,'m_heck.png'); bild(4.8,2,300,auto_dach,'m_dach.png'); bild(1,1,1024,felge,'m_felge.png')
