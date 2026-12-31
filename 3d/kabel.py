import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from teile import *
from bpy_extras.object_utils import world_to_camera_view as wc
import json
K1=[(5.38,-.95,.88),(5.38,-1.10,.80),(5.36,-1.18,.35),(5.2,-1.35,.03),(4.9,-1.75,.025),(4.45,-1.8,.025)]; K2=[(4.15,-1.8,.025),(3.8,-1.85,.025),(3.45,-1.6,.025),(3.28,-1.2,.05),(3.26,-1.06,.30),(3.26,-1.03,.62)]
def linie(pts):
    m=stoff('x'); o=rohr('k',pts,0,m); bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); me=o.evaluated_get(dg).to_mesh(); return [Vector(v.co) for v in me.vertices]
aus={}
for name,(W,Hh),cam in (('quer',(2080,1170),((7.4,-13.4,1.95),(2.75,.2,2.15),35)),('hoch',(960,1500),((7.0,-9.8,1.9),(2.35,.1,2.35),33))):
    s=leer(); s.render.resolution_x=W; s.render.resolution_y=Hh; kamera(*cam); bpy.context.view_layer.update()
    P=linie(K1)+linie(K2); q=[wc(s,s.camera,p) for p in P]; pts=[(round(a.x*W,1),round((1-a.y)*Hh,1)) for a in q]
    d='M'+' L'.join(f'{x} {y}' for x,y in pts[::3]+[pts[-1]]); aus[name]=d
    r=[wc(s,s.camera,Vector(v)) for v in ((0,-1,1.98),(3.6,-1,1.98),(9.3,-1,.5))]; print(name,len(pts),[(round(a.x*W),round((1-a.y)*Hh)) for a in r])
# Technik-Kamera: Radpunkt und Tiefen
s=leer(); s.render.resolution_x=1800; s.render.resolution_y=1125; kamera((7.6,-11.6,3.7),(2.45,-.05,1.0),66); punkte('technik',1800,1125,akku=(1.55,-.60,.72),wechselrichter=(1.02,-.78,.70),heizung=(3.55,.25,.66),induktion=(2.02,.64,1.37),solar=(1.76,-.3,2.08),anschluss=(3.50,-1.06,.70),rad=(1.88,-1.0,.32))
json.dump(aus,open('aus/kabel.json','w')); print(aus)
