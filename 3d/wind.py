import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from teile import *
test='test' in sys.argv
for name,bb,hb in (('auto',4.9,1.8),('flach',4.8,2.1),('hoch',5.6,2.75)):
    s=leer(); pm=140 if test else 300; einst(s,int(bb*pm),int(hb*pm),40 if test else 96,alpha=True,belichtung=.1)
    if name=='auto': auto('#2c5a88',licht=5,rueck=3)
    if name=='flach': ww('320',fahrt=True)
    if name=='hoch': hoch()
    welt_hdr('studio.exr',.10,1.2)
    flaeche('oben',(2.4,-1.0,4.2),(2.4,0,1),9,520,'#e9f2ff',gy=.8); flaeche('vorn',(2.4,-9,1.6),(2.4,0,1),12,190,'#bcd4f5',gy=1.0); flaeche('bug',(9,-3,2),(4,0,1),3,260,'#ffffff',gy=3); flaeche('unten',(2.4,-6,-1.5),(2.4,0,.6),10,60,'#6f93dc',gy=1)
    kamera((bb/2-.14,-30,hb/2-.02),(bb/2-.14,0,hb/2-.02),50,ortho=max(bb,hb)); rendern(f'w_{name}{"_t" if test else ""}.png')
