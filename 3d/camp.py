import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from land import *
mobil='mobil' in sys.argv; test='test' in sys.argv; stufen=[x for x in sys.argv[1:] if x in 'abcd']
LAGE={
 'a':dict(sky=[(0,'#ffd595'),(.05,'#ffc083'),(.12,'#e6a68a'),(.22,'#a59aa6'),(.38,'#6c86b0'),(.8,'#3c619b')],hdr=('sunset.exr',.75,2.2),sicht=1.25,glut=((-.9,1,.10),'#ffb45e',1.0),sonne=[((-.80,-.50,.30),3.5,'#ffb878',1.5)],licht=.0,du='#eebb94',b=('#d9a08a','#947f94'),bel=0),
 'b':dict(sky=[(0,'#e9925c'),(.045,'#b9706a'),(.11,'#5f5680'),(.22,'#2c3f73'),(.42,'#16284f'),(.8,'#0b1835')],hdr=('night.exr',.55,1),sicht=.95,glut=((-.9,1,.02),'#ff8a3c',.45),sonne=[((-.7,.6,.4),.35,'#8fb2ff',8)],licht=1.5,du='#6c5a78',b=('#4a4468','#2b3157'),bel=.15),
 'c':dict(sky=[(0,'#1c3560'),(.10,'#12264b'),(.3,'#0a1935'),(.8,'#050d20')],hdr=('night.exr',.28,1),sicht=1.0,glut=None,sonne=[((.5,-.35,.75),.42,'#8fb2ff',2)],licht=.55,du='#16294c',b=('#142647','#0f1f3d'),bel=.35,sterne=14),
 'd':dict(sky=[(0,'#ffdca6'),(.05,'#ffc18f'),(.13,'#ee9f97'),(.25,'#9c98c2'),(.45,'#5f88c6'),(.8,'#3f6db3')],hdr=('dawn.exr',.7,.6),sicht=1.25,glut=((.75,1,.07),'#ffc271',1.0),sonne=[((.85,-.15,.25),3.3,'#ffc890',1.5)],licht=.25,du='#f3cdb4',b=('#e2b3a6','#a898b4'),bel=.05)}
for S in stufen:
    G=LAGE[S]; s=leer(); W,Hh=(832,1300) if mobil else (2080,1170)
    if test: W//=2; Hh//=2
    einst(s,W,Hh,32 if test else 36,belichtung=G['bel']); nacht=S in 'bc'
    himmel(G['sky'],*G['hdr'],sterne=G.get('sterne',0),sicht=G['sicht'],glut=G['glut'])
    def hh(x,y):
        ufer=np.clip((y-6.5-2.5*rausch(x,y*0,14,8))/4,0,1); ufer=ufer*ufer*(3-2*ufer)
        fern=np.clip((y-150)/25,0,1); vorn=np.clip((np.hypot(x-4,y+1)-6.5)/6,0,1)
        return (rausch(x,y,7,2)*.7*vorn+rausch(x,y,1.6,3)*.10*vorn)*(1-ufer) -1.25*ufer*(1-fern)+fern*(1+rausch(x,y,40,6)*5+np.clip(y-175,0,500)*.05)
    DU=G['du']
    wi=wiesenstoff('#4d6035','#7c7a42','#35452a',1,(45,420,DU,.9)); gelaende(-60,70,-20,40,420,300,hh,wi); gelaende(-420,460,140,420,260,120,hh,wi)
    # See
    m=stoff('see','#0a1a24',.045); k=N(m); b=k.n['Principled BSDF']; co,_=k.obj(); mp=k.neu('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.35,1.6,1); k.l.new(co,mp.inputs[0]); nz=k.neu('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=1.3; nz.inputs['Detail'].default_value=4; k.l.new(mp.outputs[0],nz.inputs[0]); bp=k.neu('ShaderNodeBump'); bp.inputs['Strength'].default_value=.06; k.l.new(nz.outputs[0],bp.inputs['Height']); k.l.new(bp.outputs[0],b.inputs['Normal']); dunst(k,None,60,320,DU,.45)
    q=quader('see',(0,300,-.62),(1600,600,.02),m,0)
    gr=wiesenstoff('#5f7038','#93914b','#42552b',2); hal=halme(170000 if not test else 70000,(-9,18,-11,9),hh,.16,gr,meide=lambda x,y:(x>.1)&(x<9.2)&(np.abs(y)<.95)); halme(12000,(-14,24,7,12),hh,.55,gr,seed=9)
    tm=tannenstoff('#1c2f26','#2f4430',(50,420,DU,.9)); vs=[tanne(tm,i,h) for i,h in enumerate((9,11,7.5,10))]; r=np.random.default_rng(5)
    for i in range(620):
        y_=r.uniform(172,330); x_=r.uniform(-300,330); setze(vs[i%4],x_,y_,float(hh(np.array([x_]),np.array([y_]))[0]),r.uniform(.9,1.6),r.uniform(0,6))
    vf=[tanne_fein(tm,i+3,h) for i,h in enumerate((9.5,11,8))]
    for x_,y_,sc,i in ((13.2,10.5,.95,0),(15.6,8.2,1.15,1),(18.5,11,1.0,2),(21,7.5,1.25,0),(25,12,1.1,1),(-13.5,13,.78,2),(-16.5,11,.95,0),(-20,14,1.05,1),(-25,10,1.1,2)): setze(vf[i],x_,y_,-.35,sc,i*1.3+x_)
    for y_,h_,sd in ((520,70,3),(900,170,11),(1400,300,21)): berge(y_,h_,bergstoff(G['b'][0],G['b'][1],0,h_),sd)
    a=auto('#264f78',licht=0,rueck=0); a.location=(4.67,0,0); ww('320',offen=1,licht=G['licht'])
    # Kabel mit Schutzschalter
    gelb=stoff('kabel','#ffb300',.45,0,.3,'#ff9d00',.9 if nacht else .25)
    rohr('k1',[(5.38,-.95,.88),(5.38,-1.10,.80),(5.36,-1.18,.35),(5.2,-1.35,.03),(4.9,-1.75,.025),(4.45,-1.8,.025)],.016,gelb); rohr('k2',[(4.15,-1.8,.025),(3.8,-1.85,.025),(3.45,-1.6,.025),(3.28,-1.2,.05),(3.26,-1.06,.30),(3.26,-1.03,.62)],.016,gelb)
    quader('schutz',(4.3,-1.8,.075),(.30,.17,.14),stoff('sch','#ffb300',.4,0,.4,'#ff9d00',.35 if nacht else 0),.03,5); quader('schd',(4.3,-1.8,.15),(.18,.09,.02),stoff('schd','#15181c',.4),.006)
    quader('stecker',(5.38,-.975,.88),(.09,.07,.09),stoff('stk','#15181c',.4),.02); quader('dose',(3.26,-1.035,.66),(.13,.05,.13),stoff('dose','#d5dade',.4),.02)
    # Campingplatz
    holz=stoff('holz','#a77b4e',.55); alu=stoff('alu','#aab2b8',.35,.8); tuch=stoff('tuch','#d9d2c3',.9)
    tx,ty=.95,-2.75
    quader('tisch',(tx,ty,.62),(1.05,.62,.035),holz,.01)
    for u in (-.45,.45):
        for v_ in (-.24,.24): quader('tb',(tx+u,ty+v_,.31),(.03,.03,.62),alu,.005)
    for sx,dr in ((-.95,.35),(1.05,-.5+math.pi)):
        teile=[quader('sitz',(0,0,.40),(.50,.50,.03),tuch,.012),quader('lehne',(-.25,0,.70),(.03,.50,.52),tuch,.012)]; teile[1].rotation_euler[1]=-.22
        for u in (-.22,.24):
            for v_ in (-.25,.25): teile.append(quader('sb',(u,v_,.20),(.025,.025,.42),alu,.004))
        e=gruppe('stuhl',teile); e.location=(tx+sx,ty-.05,0); e.rotation_euler[2]=dr
    zyl('becher',(tx-.2,ty+.05,.69),.042,.10,stoff('be','#e9e6df',.4),'z'); zyl('becher',(tx+.18,ty-.1,.69),.042,.10,stoff('be2','#274d76',.4),'z')
    zyl('laterne',(tx+.02,ty+.12,.72),.055,.16,stoff('lat','#ffd9a0',.4,0,0,'#ffa64a',9*G['licht']+(.3 if S=='d' else 0)),'z')
    # Lichterkette
    p0=Vector((.55,-.9,2.18)); p1=Vector((-2.4,-3.3,2.35)); wb=stoff('birne','#fff1d6',.3,0,0,'#ffae52',16*G['licht']+.2); 
    pt=[p0.lerp(p1,t)-Vector((0,0,.32*4*t*(1-t))) for t in np.linspace(0,1,14)]; rohr('draht',[tuple(p) for p in pt],.006,stoff('dr','#15181c',.6)); zyl('mast',(-2.4,-3.3,1.17),.022,2.36,alu,'z')
    for p in pt[1:-1]:
        bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=16,v_segments=12,radius=.036); o=bm_ding('birne',bm,wb,True); o.location=p-Vector((0,0,.045))
    if G['licht']>.3:
        l=bpy.data.lights.new('innen','POINT'); l.energy=60*G['licht']; l.color=srgb('#ffb566')[:3]; l.shadow_soft_size=.3; o=bpy.data.objects.new('innen',l); s.collection.objects.link(o); o.location=(2.4,-1.9,1.7); o.visible_glossy=False
        l=bpy.data.lights.new('lat','POINT'); l.energy=26*G['licht']; l.color=srgb('#ffa64a')[:3]; l.shadow_soft_size=.1; o=bpy.data.objects.new('lat',l); s.collection.objects.link(o); o.location=(tx,ty+.1,.95); o.visible_glossy=False
        for t in (.25,.6): 
            l=bpy.data.lights.new('ke','POINT'); l.energy=14*G['licht']; l.color=srgb('#ffb566')[:3]; l.shadow_soft_size=.4; o=bpy.data.objects.new('ke',l); s.collection.objects.link(o); o.location=p0.lerp(p1,t)-Vector((0,0,.4)); o.visible_glossy=False
    for x in G['sonne']: sonne(*x)
    if nacht: flaeche('kante',(9,6,5.5),(6,0,1.1),6,900 if S=='b' else 520,'#6f9bff',gy=2.5); flaeche('vorn',(13,-9,4),(7,0,.8),6,260 if S=='b' else 150,'#5f86d8')
    if mobil: kamera((7.0,-9.8,1.9),(2.35,.1,2.35),33,schaerfe=9.4,blende=5.6)
    else: kamera((7.4,-13.4,1.95),(2.75,.2,2.15),35,schaerfe=13.2,blende=4)
    if S==stufen[0]: punkte('camp'+('_m' if mobil else ''),W*(2 if test else 1),Hh*(2 if test else 1),schutz=(4.3,-1.8,.1),auto=(5.38,-.97,.88),dose=(3.26,-1.03,.66),dach=(1.6,-.9,2.3))
    rendern(f'camp{"_m" if mobil else ""}_{S}{"_t" if test else ""}.png')
