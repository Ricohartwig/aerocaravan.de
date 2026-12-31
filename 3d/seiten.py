import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from teile import *
def licht(cx):
    welt_hdr('studio.exr',.12,1.2)
    flaeche('oben',(cx,-1.0,4.2),(cx,0,1),9,560,'#fff1dc',gy=.8); flaeche('vorn',(cx,-9,1.6),(cx,0,1),12,230,'#d8e4f5',gy=1.0); flaeche('bug',(9,-3,2),(4,0,1),3,260,'#ffffff',gy=3)
for nr in ('320','270','290','380','442'):
    A,L,H,_,_=MASSE[nr]; s=leer(); pm=240; bb=L+.3; hb=2.2; einst(s,int(bb*pm),int(hb*pm),44,alpha=True,belichtung=.1)
    ww(nr,fahrt=False); licht(L/2); kamera((bb/2-.15,-30,hb/2-.02),(bb/2-.15,0,hb/2-.02),50,ortho=max(bb,hb)); rendern(f'seite_{nr}.png')
for nr in ('320','442'):
    A,L,H,_,_=MASSE[nr]; s=leer(); pm=260; bb=2.4; hb=2.2; einst(s,int(bb*pm),int(hb*pm),44,alpha=True,belichtung=.1)
    ww(nr); welt_hdr('studio.exr',.14,1.2); flaeche('oben',(3,0,5),(3,0,1),5,420,'#fff1dc'); flaeche('vorn',(13,-3,2.5),(3,0,1),6,420,'#d8e4f5')
    kamera((30,0,hb/2-.02),(0,0,hb/2-.02),50,ortho=max(bb,hb)); rendern(f'front_{nr}.png')
