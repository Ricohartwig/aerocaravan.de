import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from teile import *
test='test' in sys.argv
s=leer(); W,Hh=(1800,1125) if not test else (1000,625); einst(s,W,Hh,48 if test else 110,alpha=True,belichtung=.25)
ww('380',glasig=True); A,L,H=4.28,5.31,2.0
for o in list(bpy.data.objects):
    if o.name.split('.')[0] in ('fe','fr','tfe','tfr','tuer','tuerfuge','vfe','vfr','hfe','hfr','strt','griff','leuchte','kasten'): o.hide_render=True
weiss=stoff('m','#c9d6e6',.5,alpha=.16); hell=stoff('mm','#dbe5f0',.45,alpha=.30)
akt=stoff('akt','#ffb300',.35,0,.6,'#ff9d00',.55); ger=stoff('ger','#e9eef4',.35,0,.5); blau=stoff('blau','#2a62a8',.35,.1,.5,'#2f7be0',.25); dkl=stoff('dk','#161c25',.4,0,.6)
# Möbel als Glas
quader('bett',(.95,0,.72),(1.45,1.86,.26),weiss,.04); quader('matr',(.95,0,.90),(1.40,1.80,.12),hell,.05); quader('kueche',(2.25,.66,.90),(1.05,.56,.85),weiss,.02); quader('bank',(3.55,.0,.70),(.75,1.7,.42),weiss,.04); quader('bad',(2.35,-.10,.5),(.01,.01,.01),weiss,0)
quader('boden2',(A/2,0,.49),(A-.35,1.9,.03),hell,.01)
# Technik
quader('akku',(1.55,-.55,.66),(.52,.27,.24),akt,.02); quader('pol',(1.42,-.55,.80),(.05,.05,.04),dkl,.008); quader('pol',(1.68,-.55,.80),(.05,.05,.04),dkl,.008)
quader('wr',(1.02,-.72,.70),(.32,.13,.38),blau,.02); quader('heiz',(3.55,.35,.66),(.52,.42,.26),ger,.03); 
for i in range(4): quader('lam',(3.81,.20+.1*i,.66),(.015,.05,.18),dkl,.004)
quader('kuehl',(2.55,.64,.78),(.46,.50,.58),ger,.03); quader('kg',(2.55,.385,.98),(.20,.02,.025),dkl,.005)
quader('koch',(2.02,.64,1.345),(.50,.36,.03),dkl,.01)
for u in (-.12,.12):
    o=dreh('ring',[(.075,.0),(.085,.004),(.095,0)],akt); o.rotation_euler=(math.pi/2,0,0); o.location=(2.02+u,.64,1.365)
for i in range(2):
    quader('sol',(1.15+i*1.22,0,H+.055),(1.16,1.25,.03),stoff('sol','#0d2a5c',.12,.3,1),.008)
    for g in range(1,6): quader('sg',(1.15+i*1.22-.58+g*.193,0,H+.072),(.006,1.22,.002),ger,0)
    quader('sgq',(1.15+i*1.22,0,H+.072),(1.14,.006,.002),ger,0)
quader('dose',(3.50,-1.03,.68),(.14,.05,.14),ger,.02)
r_=.013
for n,p in (('a',[(6.6,-1.7,.02),(4.95,-1.9,.02),(4.2,-1.95,.02),(3.62,-1.6,.02),(3.50,-1.25,.05),(3.50,-1.09,.35),(3.50,-1.06,.66)]),('b',[(3.50,-1.0,.68),(3.1,-.92,.58),(2.2,-.92,.55),(1.35,-.90,.56),(1.05,-.80,.60)]),('c',[(1.10,-.65,.62),(1.2,-.60,.56),(1.35,-.55,.58)]),('d',[(1.0,-.70,.88),(.55,-.88,1.3),(.45,-.90,1.7),(.6,-.70,1.98),(.7,-.3,2.04)]),('e',[(1.15,-.70,.55),(1.6,-.1,.52),(1.9,.35,.52),(2.0,.60,.9),(2.02,.64,1.3)]),('f',[(1.6,-.1,.52),(2.6,.0,.52),(3.2,.2,.52),(3.4,.33,.58)])): rohr('k'+n,p,r_ if n!='a' else .018,akt)
welt_hdr('studio.exr',.12,1.2); flaeche('oben',(2.2,-1.5,6),(2.2,0,1),8,380,'#dfeaff',gy=4); flaeche('kl',(-6,-6,3),(1,0,1),5,260,'#8fb6ff'); flaeche('kr',(10,-5,4),(3,0,1),5,220,'#cfe0ff'); flaeche('h',(2,9,4),(2,0,1),8,320,'#6f9bff',gy=2)
kamera((7.6,-11.6,3.7),(2.45,-.05,1.0),66)
punkte('technik',1800,1125,akku=(1.55,-.55,.80),wechselrichter=(1.02,-.72,.89),heizung=(3.55,.35,.79),kuehlschrank=(2.55,.40,.85),induktion=(2.02,.64,1.37),solar=(1.76,-.3,H+.08),anschluss=(3.50,-1.06,.70),deichsel=(4.6,0,.45))
if 'leer' in sys.argv:
    s.cycles.samples=60
    for o in bpy.data.objects:
        if o.name.split('.')[0] in ('akku','pol','wr','heiz','lam','koch','ring','sol','sg','sgq','dose','ka','kb','kc','kd','ke','kf'): o.hide_render=True
    rendern('technik_leer.png'); raise SystemExit
rendern('technik'+('_t' if test else '')+'.png')
