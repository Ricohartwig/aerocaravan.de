import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from teile import *
# aufruf: studio.py nr stufe(0..5|n) [test]
nr=sys.argv[1]; stufen=sys.argv[2].split(','); test='test' in sys.argv
for st in stufen:
    s=leer(); W,Hh=(800,500) if test else (1080,675) if st in '1234' else (1440,900); nacht=st=='n'
    einst(s,W,Hh,(20 if st in '1234' else 36),alpha=True,belichtung=.0)
    off=1.0 if nacht else int(st)/5
    A,L,H,_,_=MASSE[nr]; g=ww(nr,offen=off,licht=1.5 if nacht else 0); g.location=(-(L)/2,0,0)
    bo=quader('bd',(0,0,-.05),(80,80,.1),stoff('b','#9aa4b0',.5),0); bo.is_shadow_catcher=True
    if nacht:
        welt_hdr('night.exr',.35); flaeche('mond',(-6,-9,9),(0,0,1),8,420,'#7fa4e6'); flaeche('kante',(3,9,5),(0,0,1.2),8,500,'#5f86d8',gy=2); flaeche('vorn',(9,-6,3),(0,0,1),5,120,'#6f93dc')
    else:
        welt_hdr('studio.exr',.35,1.2); flaeche('oben',(0,-1.5,6.5),(0,0,1),10,820,'#fff6ea',gy=5); flaeche('links',(-9,-7,4),(0,0,1.1),6,520,'#dfeaff'); flaeche('rechts',(8,-8,5),(1,0,1),10,430,'#ffe9d2'); flaeche('kante',(-2,9,4.5),(0,0,1.4),9,420,'#cfe0ff',gy=2)
    kamera((6.6,-12.2,1.75),(.05,0,1.18),72)
    if st=='0': punkte('st_'+nr,1440,900,linie_l=(-4,-1.05,2.0),linie_r=(4,-1.05,2.0),oben=(-L/2,-1.0,H),unten=(-L/2,-1.0,0))
    rendern(f'st_{nr}_{st}{"_t" if test else ""}.png')
