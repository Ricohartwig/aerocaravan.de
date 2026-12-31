import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from land import *
mobil='mobil' in sys.argv; test='test' in sys.argv
s=leer()
W,Hh=(1000,1450) if mobil else (2400,1350)
if test: W//=2; Hh//=2
einst(s,W,Hh,40 if test else 56)
DU='#e9a07c'  # Dunst am Horizont
himmel([(0,'#ffcf8c'),(.045,'#fdb67e'),(.10,'#e0987f'),(.165,'#a88088'),(.25,'#5d638a'),(.42,'#2f4a7c'),(.8,'#182f5c')],'sunset.exr',.6,2.2,sicht=1.2,glut=((.78,1,.035) if not mobil else (1,.42,.04),'#ffb45e',.9))
welt=bpy.data.objects.new('welt',None); s.collection.objects.link(welt)
def hh(x,y):
    r=np.abs(y-1.2); b=np.clip((r-4.6)/5,0,1); b=b*b*(3-2*b)
    return -.03+b*(rausch(x,y,9,2)*1.1+rausch(x,y,2.2,3)*.22)+np.clip(y-14,0,400)*.018
wi=wiesenstoff('#58683a','#8a8347','#3c4a2a',1,(30,420,DU,.93)); w=gelaende(-160,260,-26,330,520,360,hh,wi); w.parent=welt
# Straße
st=stoff('asphalt','#4a4d55',.62); k=N(st); b=k.n['Principled BSDF']; co,o=k.obj(); nz=k.neu('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=60; nz.inputs['Detail'].default_value=4; k.l.new(co,nz.inputs[0]); n3=k.neu('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value=.5; k.l.new(co,n3.inputs[0])
f=k.mische(k.rechne('MULTIPLY_ADD',nz.outputs[0],1.4,-.2),srgb('#3b3e46'),srgb('#5d6068')); f=k.mische(k.rechne('MULTIPLY',n3.outputs[0],.5),f,srgb('#34363d'))
y=o[1]; x=o[0]
rand=k.rechne('MAXIMUM',k.rechne('LESS_THAN',k.rechne('ABSOLUTE',k.rechne('ADD',y,1.55)),.06),k.rechne('LESS_THAN',k.rechne('ABSOLUTE',k.rechne('SUBTRACT',y,5.0)),.06)); mitte=k.rechne('MULTIPLY',k.rechne('LESS_THAN',k.rechne('ABSOLUTE',k.rechne('SUBTRACT',y,1.75)),.06),k.rechne('LESS_THAN',k.rechne('PINGPONG',k.rechne('ADD',x,3),6),2)); li=k.rechne('MAXIMUM',rand,mitte)
k.l.new(k.mische(li,f,srgb('#e6e4dd')),b.inputs['Base Color'])
q=quader('strasse',(0,1.7,-.02),(900,7.4,.05),st,0); q.parent=welt
gr=wiesenstoff('#6d7a40','#a39a55','#4c5a30',2); hal=halme(150000 if not test else 60000,(-12,26,-9.5,-2.15),hh,.26,gr); hal.parent=welt
hal=halme(90000 if not test else 40000,(-20,50,5.6,13),hh,.22,gr,seed=4); hal.parent=welt
# Leitpfosten
wp=stoff('pf','#e9e9e6',.5); sp=stoff('ps','#101216',.5)
for i in range(-3,9):
    p=quader('pf',(i*25+7,6.0,.42),(.10,.05,.95),wp,.02); p.parent=welt; p=quader('ps',(i*25+7,5.99,.72),(.105,.055,.20),sp,.004); p.parent=welt
tm=tannenstoff('#1f3127','#33452f',(40,330,DU,.92)); vs=[tanne(tm,i,h) for i,h in enumerate((9,11,7.5,10))]
r=np.random.default_rng(3)
for i in range(560):
    y_=r.uniform(70,260); x_=r.uniform(-150,250); d=rausch(np.array([x_]),np.array([y_]),30,9)[0]
    if d<-.02: continue
    setze(vs[i%4],x_,y_,float(hh(np.array([x_]),np.array([y_]))[0]),r.uniform(.7,1.25),r.uniform(0,6),welt)
for x_,y_,sc in ((-20,34,1.0),(-24,38,.8),(38,30,.95),(42,33,1.15),(47,31,.8),(66,44,1.1)): setze(vs[int(sc*10)%4],x_,y_,0,sc,1,welt)
for y_,h_,u,o_,sd in ((430,44,'#d98f7c','#8d6f8c',3),(760,104,'#e39c80','#7c6c93',11),(1200,185,'#eba981','#8a7a9e',21)): berge(y_,h_,bergstoff(u,o_,0,h_*1.0),sd)
# Fahrzeuge
a=auto('#264f78',licht=9,rueck=5); a.location=(4.59+.08,0,0); c=ww('320',licht=0,fahrt=True)
# Zwei-Meter-Linie
g=stoff('linie','#ffc02e',.4,emit='#ffa800',staerke=2.4)
ln=quader('linie',(0,-1.13,2.0),(600,.012,.014),g,0); ln.visible_shadow=False
# Licht
sonne((.95,-.34,.17) if not mobil else (.75,-.75,.17),3.4,'#ffb479',1.2); sonne((-.4,1,.2),2.2,'#ff9a6a',3); flaeche('fuell',(2,-18,9),(4,0,1),14,500,'#a9bfe6')
# Fahrt
s.frame_set(1); v=.62
welt.location=(v/2,0,0); welt.keyframe_insert('location',frame=0); welt.location=(-v/2,0,0); welt.keyframe_insert('location',frame=2)
def linear(o):
    ac=o.animation_data.action
    try: kurven=ac.fcurves
    except AttributeError: kurven=[fc for ly in ac.layers for st_ in ly.strips for bag in st_.channelbags for fc in bag.fcurves]
    for fc in kurven:
        for kp in fc.keyframe_points: kp.interpolation='LINEAR'
linear(welt)
for o_ in [x for x in bpy.data.objects if x.name.startswith('rad') and x.type=='EMPTY']:
    r0=o_.rotation_euler[1]; w=.55; sg=1
    o_.rotation_mode='ZYX' if False else 'XYZ'
    if abs(o_.rotation_euler[2])>1: sg=-1
    o_.rotation_euler[1]=-w*sg; o_.keyframe_insert('rotation_euler',frame=0); o_.rotation_euler[1]=w*sg; o_.keyframe_insert('rotation_euler',frame=2); linear(o_)
s.frame_set(1); s.render.use_motion_blur=True; s.render.motion_blur_shutter=1.0
if mobil: kamera((-7.6,-6.9,1.4),(3.3,.15,2.35),40,schaerfe=9.4,blende=5.6)
else: kamera((11.8,-17.6,1.2),(4.15,0,2.55),50,schaerfe=18.6,blende=4)
punkte('held_m' if mobil else 'held',W*(2 if test else 1),Hh*(2 if test else 1),dach=(1.6,-1.0,1.98),boden=(-.15,-1.0,0),oben=(-.15,-1.0,1.98),linie_l=(0,-1.13,2.0),linie_r=(9.3,-1.13,2.0),front=(9.3,0,.6),heck=(0,0,.6))
rendern(('held_m' if mobil else 'held')+('_t' if test else '')+'.png')
