import sys; sys.path.insert(0,'/home/claude/render')
from teile import *
was=[a for a in sys.argv[1:] if a in('moto','bikes','glas','front')] or ['moto','bikes','glas']
PM=380
def licht(cx):
    welt_hdr('studio.exr',.16,1.2)
    flaeche('oben',(cx,-1.4,4.0),(cx,0,.6),6,420,'#fff1dc',gy=1.2); flaeche('vorn',(cx,-8,1.4),(cx,0,.7),9,240,'#dbe6f6',gy=1.2); flaeche('bug',(7,-3,2),(1.5,0,.7),3,220,'#ffffff',gy=3)
def strich(n,a,b,r,m): return rohr(n,[a,b],r,m)
def kugel(n,ort,mass,mat,dreh_=0):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=48,v_segments=28,radius=.5); bmesh.ops.scale(bm,vec=mass,verts=bm.verts)
    o=bm_ding(n,bm,mat,True); o.location=ort; o.rotation_euler[1]=dreh_; return o
def reifen(x,z,r,b,gum,fel,sp,scheibe=None,n=12,y=0,sr=.004):
    p=[]; ri=r-b*.62
    for i in range(25): a=math.radians(-118+236*i/24); p.append((ri+(r-ri)*(.5+.5*math.cos(a)) if False else r-b*.5+b*.5*math.cos(a),b*.5*math.sin(a)))
    o=dreh('mreif',p,gum); o.location=(x,y,z); R=r-b*.74
    o=dreh('mfelg',[(R-.012,-b*.30),(R+.012,-b*.36),(R+.012,b*.36),(R-.012,b*.30),(R-.012,-b*.30)],fel); o.location=(x,y,z)
    for i in range(n):
        a=2*math.pi*i/n
        for s in(-1,1): strich('sp',(x+.03*math.cos(a+s*.5),y+s*.035,z+.03*math.sin(a+s*.5)),(x+R*math.cos(a+s*.18),y,z+R*math.sin(a+s*.18)),sr,sp)
    zyl('nabe',(x,y,z),.036,.11,sp)
    if scheibe:
        o=dreh('bs',[(scheibe-.045,-.002),(scheibe,-.002),(scheibe,.002),(scheibe-.045,.002),(scheibe-.045,-.002)],stoff('bsm','#7d858c',.38,.9)); o.location=(x,y-.062,z); [setattr(q,'use_smooth',False) for q in o.data.polygons]
def bogen(cx,cz,r,a0,a1,y=0): return [(cx+r*math.cos(math.radians(a)),y,cz+r*math.sin(math.radians(a))) for a in np.linspace(a0,a1,14)]
def moto():
    gum=stoff('gum','#0c0d0f',.7); fel=stoff('mf','#15181c',.3,.6,.3); st=stoff('chrom','#cfd5da',.16,1); dk=stoff('dk','#14181d',.42,.3); mot=stoff('mot','#6d747b',.32,.9); lack=stoff('lack','#f2a90a',.22,0,1); led=stoff('led','#3a2417',.6); rot=stoff('rl','#8c0d08',.25,0,1,'#ff2410',.5); glas=stoff('sw','#f4f6f8',.12,.2,1,'#fff3d8',.35); schw=stoff('sch','#0b0c0e',.5)
    HX,VX=.37,1.83; r=.325
    reifen(HX,r,r,.15,gum,fel,st,.11,14); reifen(VX,r,r,.12,gum,fel,st,.145,14); quader('sattel',(1.735,-.075,.42),(.06,.03,.10),dk,.012)
    for s in(-1,1):
        rohr('schw',[(HX,s*.105,r),(.62,s*.12,.36),(.93,s*.11,.43)],.026,dk)
        strich('gabel',(VX,s*.095,r),(1.665,s*.095,.66),.029,dk); strich('gabelo',(1.68,s*.095,.63),(1.52,s*.095,.985),.021,st)
        rohr('rahm',[(1.49,s*.03,.93),(1.20,s*.13,.80),(.92,s*.13,.72),(.86,s*.12,.44)],.021,dk); rohr('rahmu',[(1.50,s*.03,.86),(1.40,s*.11,.62),(1.27,s*.13,.36),(.95,s*.12,.31)],.019,dk)
        rohr('heckr',[(.95,s*.12,.76),(.70,s*.12,.80),(.40,s*.10,.83)],.016,dk)
        strich('fb',(.60,s*.115,.40),(.72,s*.115,.80),.030,st); rohr('fed',[(.61+i*.006,s*.115+.034*math.cos(i*1.0)*0,.44+i*.018) for i in range(18)],.036,dk)
    quader('mk',(1.03,0,.46),(.40,.30,.25),mot,.05,5); zyl('deck',(.98,-.165,.45),.105,.05,mot,'y',fase=.012); zyl('deck2',(1.14,-.16,.43),.07,.04,dk,'y',fase=.01)
    for i in range(7):
        o=quader('rippe',(1.105+i*.010,0,.60+i*.030),(.215,.25,.012),mot,.004); o.rotation_euler[1]=.30
    o=quader('zyl',(1.13,0,.69),(.165,.20,.24),mot,.02); o.rotation_euler[1]=.30; o=quader('kopf',(1.175,0,.825),(.19,.21,.055),dk,.02); o.rotation_euler[1]=.30
    t=kugel('tank',(1.245,0,.955),(.60,.31,.27),lack,.12); kugel('tank2',(1.36,0,.985),(.36,.32,.25),lack,.2); zyl('deckel',(1.29,0,1.092),.035,.02,st,'z')
    quader('emblem',(1.27,-.158,.955),(.13,.006,.028),schw,.002)
    rohr('sitz',[(1.02,0,.905),(.90,0,.895),(.72,0,.905),(.54,0,.93),(.42,0,.945)],.062,led); quader('sitzb',(.72,0,.885),(.60,.20,.06),led,.028,5)
    quader('seit',(.86,-.125,.70),(.20,.02,.14),lack,.03); quader('seitb',(.80,0,.70),(.26,.2,.16),dk,.03)
    for m_,cx,a0,a1,rr in((dk,HX,62,150,.375),(lack,VX,45,128,.36)):
        v=[];f=[]
        for p in bogen(cx,r,rr,a0,a1):
            for k in range(9): w=math.radians(-90+22.5*k); v.append((p[0]+ (p[0]-cx)/rr*.02*math.cos(w),.075*math.sin(w),p[2]+(p[2]-r)/rr*.02*math.cos(w)))
        for i in range(13):
            for k in range(8): a=i*9+k; f.append((a,a+1,a+10,a+9))
        o=ding('kot',v,f,m_); mo=o.modifiers.new('d','SOLIDIFY'); mo.thickness=.008
    strich('halt',(.40,-.05,.83),(.22,-.05,.62),.012,dk); quader('kz',(.185,0,.60),(.012,.18,.14),dk,.004); quader('rl',(.355,0,.865),(.06,.13,.05),rot,.015)
    zyl('lampe',(1.632,0,.93),.095,.12,schw,'x',fase=.035); zyl('glas',(1.697,0,.93),.084,.022,glas,'x',fase=.008); strich('lh',(1.535,-.095,.95),(1.62,-.10,.93),.014,schw); strich('lh',(1.565,-.095,.87),(1.62,-.10,.90),.012,schw)
    zyl('tacho',(1.575,0,1.055),.045,.05,schw,'x',fase=.01); strich('br',(1.53,-.10,.985),(1.53,-.10,1.05),.016,schw); strich('br2',(1.565,-.11,.89),(1.505,-.11,.89),.026,dk)
    rohr('lenk',[(1.40,-.38,1.10),(1.47,-.26,1.115),(1.535,-.10,1.05),(1.535,.10,1.05),(1.47,.26,1.115),(1.40,.38,1.10)],.013,st)
    for s in(-1,1): strich('griff',(1.39,s*.395,1.098),(1.455,s*.28,1.112),.019,schw); rohr('sph',[(1.45,s*.28,1.12),(1.46,s*.31,1.2),(1.45,s*.33,1.25)],.006,schw); kugel('spg',(1.45,s*.34,1.27),(.03,.12,.085),schw)
    rohr('krue',[(1.21,-.10,.72),(1.36,-.13,.66),(1.375,-.15,.42),(1.22,-.17,.29),(.95,-.17,.275),(.78,-.17,.29)],.024,st)
    o=zyl('topf',(.56,-.185,.375),.052,.46,dk,'x',fase=.012); o.rotation_euler[1]=math.pi/2+.36
    o=zyl('topfe',(.345,-.185,.455),.045,.03,st,'x',fase=.008); o.rotation_euler[1]=math.pi/2+.36
    strich('raste',(.93,-.12,.36),(.93,-.27,.36),.014,schw); rohr('kette',[(HX,-.075,r+.075),(.92,-.075,.50)],.008,mot); rohr('kette',[(HX,-.075,r-.075),(.92,-.075,.40)],.008,mot)
    for s in(-1,1): pass
def rad_e(x0,y,farbe,um=1):
    """E-Bike, Länge rund 1,85 m; um=-1 fährt nach links"""
    X=lambda v: x0+(v if um>0 else 1.86-v)
    gum=stoff('gumb','#101113',.75); fel=stoff('bf','#1b1f24',.35,.6); st=stoff('bs','#c5ccd2',.2,1); lack=stoff('bl',farbe,.25,0,.9); dk=stoff('bdk','#12151a',.45,.2); led=stoff('bse','#17191c',.6)
    r=.355; h=X(.37); v=X(1.49)
    for x in(h,v): reifen(x,r,r,.055,gum,fel,st,.08,16,y,.0022)
    P=lambda a,z,dy=0:(X(a),y+dy,z)
    strich('ur',P(.80,.33),P(1.31,.80),.026,lack); strich('or',P(.66,.78),P(1.29,.88),.019,lack); strich('sr',P(.80,.33),P(.63,.86),.017,lack); strich('kopfr',P(1.315,.78),P(1.275,.93),.024,lack)
    for s in(-1,1): strich('ks',P(.80,.33,s*.04),P(.37,.355,s*.06),.010,lack); strich('ss',P(.655,.79,s*.02),P(.37,.355,s*.06),.009,lack); strich('ga',P(1.315,.76,s*.05),P(1.49,.355,s*.055),.016,dk)
    strich('akku',P(.90,.44),P(1.22,.735),.041,dk); zyl('motor',(X(.80),y,.33),.075,.13,dk,'y',fase=.015); zyl('kb',(X(.80),y-.08,.33),.085,.008,st,'y')
    strich('kurb',P(.80,.33,-.09),P(.92,.22,-.10),.010,dk); quader('ped',P(.93,.215,-.14),(.09,.08,.02),dk,.004); strich('kurb',P(.80,.33,.09),P(.68,.44,.10),.010,dk)
    strich('sst',P(.63,.86),P(.605,.98),.013,st); o=quader('sat',P(.60,1.0),(.26,.13,.045),led,.02,4)
    strich('vb',P(1.275,.93),P(1.262,1.0),.015,dk); rohr('lk',[P(1.18,1.05,-.32),P(1.24,1.05,-.2),P(1.27,1.02,0),P(1.24,1.05,.2),P(1.18,1.05,.32)],.012,dk); strich('gr',P(1.14,1.05,-.34),P(1.20,1.052,-.24),.016,led)
    rohr('ketb',[P(.37,.39,-.05),P(.80,.415,-.06)],.004,st); rohr('ketb',[P(.37,.32,-.05),P(.80,.245,-.06)],.004,st)
    for cx,a0,a1 in((.37,30,165),(1.49,35,170)):
        rohr('sb',[P(cx+(.385*math.cos(math.radians(a))),.355+.385*math.sin(math.radians(a))) for a in np.linspace(a0,a1,12)],.010,dk)
def bild(f,bb,hb,x0,fn,smp=64):
    s=leer(); einst(s,int(bb*PM),int(hb*PM),smp,alpha=True,belichtung=.12); fn(); licht(bb/2+x0); kamera((x0+bb/2,-30,hb/2-.02),(x0+bb/2,0,hb/2-.02),50,ortho=max(bb,hb)); rendern(f)
if 'moto' in was: bild('moto.png',2.3,1.4,-.05,moto)
if 'bikes' in was: bild('bikes.png',2.3,1.3,-.05,lambda:(rad_e(.30,.42,'#e9edf0',-1),rad_e(.02,0,'#2e6fb3')))
if 'glas' in was:
    for nr in('320','270'):
        A,L,H,_,_=MASSE[nr]; s=leer(); pm=240; bb=L+.3; hb=2.2; einst(s,int(bb*pm*1.4),int(hb*pm*1.4),72,alpha=True,belichtung=.25)
        ww(nr,glasig=True)
        for o in list(bpy.data.objects):
            if o.name.split('.')[0] in('fe','fr','tfe','tfr','tuer','tuerfuge','vfe','vfr','hfe','hfr','hf','ht','hg','strt','griff','leuchte','rl','ml','kasten','keder'): o.hide_render=True
        gelb=stoff('sg','#ffb300',.35,.2,.6,'#ff9d00',.35); 
        for y in(-.09,.09): quader('schiene',(A/2+.02,y,.515),(A-.44,.02,.07),gelb,.006)
        quader('schieneb',(A/2+.02,0,.49),(A-.44,.18,.02),gelb,.004); quader('stopp',(A-.36,0,.62),(.05,.24,.24),gelb,.02)
        licht(L/2); flaeche('h',(L/2,9,3),(L/2,0,1),8,320,'#8fb6ff',gy=2); kamera((bb/2-.15,-30,hb/2-.02),(bb/2-.15,0,hb/2-.02),50,ortho=max(bb,hb)); rendern(f'glas_{nr}.png')
