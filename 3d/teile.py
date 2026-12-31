import bpy, bmesh, math, os, numpy as np
from mathutils import Vector, Matrix
D=os.path.dirname(os.path.abspath(__file__))+'/'
def leer():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; return s
def einst(s,w,h,samples=96,alpha=False,blick='AgX - Medium High Contrast',belichtung=0):
    c=s.cycles; c.samples=samples; c.use_adaptive_sampling=True; c.adaptive_threshold=.02; c.use_denoising=True
    c.max_bounces=8; c.diffuse_bounces=3; c.glossy_bounces=4; c.transmission_bounces=6; c.transparent_max_bounces=12; c.caustics_reflective=False; c.caustics_refractive=False
    c.sample_clamp_indirect=6
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100
    s.render.film_transparent=alpha; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA' if alpha else 'RGB'
    s.view_settings.view_transform='AgX'
    try: s.view_settings.look=blick
    except Exception as e: print('look',e,[x.identifier for x in type(s.view_settings).bl_rna.properties['look'].enum_items])
    s.view_settings.exposure=belichtung; s.render.use_persistent_data=True
# ---------- Knoten-Helfer
class N:
    def __init__(s,mat): s.t=mat.node_tree; s.n=s.t.nodes; s.l=s.t.links
    def neu(s,typ,**k):
        x=s.n.new(typ)
        for a,b in k.items(): setattr(x,a,b)
        return x
    def rechne(s,op,a,b=None,c=None):
        m=s.neu('ShaderNodeMath',operation=op)
        for i,v in enumerate((a,b,c)):
            if v is None: continue
            if isinstance(v,(int,float)): m.inputs[i].default_value=v
            else: s.l.new(v,m.inputs[i])
        return m.outputs[0]
    def mische(s,f,a,b):
        m=s.neu('ShaderNodeMix',data_type='RGBA')
        for so,v in ((m.inputs[0],f),(m.inputs[6],a),(m.inputs[7],b)):
            if isinstance(v,(int,float)): so.default_value=v
            elif isinstance(v,tuple): so.default_value=v if len(v)==4 else (*v,1)
            else: s.l.new(v,so)
        return m.outputs[2]
    def obj(s):
        c=s.neu('ShaderNodeTexCoord'); x=s.neu('ShaderNodeSeparateXYZ'); s.l.new(c.outputs['Object'],x.inputs[0]); return c.outputs['Object'],x.outputs
    def normale(s):
        c=s.neu('ShaderNodeTexCoord'); x=s.neu('ShaderNodeSeparateXYZ'); s.l.new(c.outputs['Normal'],x.inputs[0]); return x.outputs
    def bild(s,datei,u,v):
        k=s.neu('ShaderNodeCombineXYZ')
        for i,w in ((0,u),(1,v)): s.l.new(w,k.inputs[i])
        t=s.neu('ShaderNodeTexImage',interpolation='Cubic',extension='CLIP'); t.image=bpy.data.images.load(D+datei,check_existing=True); t.image.colorspace_settings.name='Non-Color'
        s.l.new(k.outputs[0],t.inputs[0]); x=s.neu('ShaderNodeSeparateColor'); s.l.new(t.outputs[0],x.inputs[0]); return x.outputs
def srgb(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
def stoff(name,farbe='#ffffff',rauh=.4,metall=0,lack=0,emit=None,staerke=0,trans=0,alpha=1):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=srgb(farbe) if isinstance(farbe,str) else farbe
    b.inputs['Roughness'].default_value=rauh; b.inputs['Metallic'].default_value=metall
    b.inputs['Coat Weight'].default_value=lack; b.inputs['Coat Roughness'].default_value=.04
    b.inputs['Transmission Weight'].default_value=trans; b.inputs['Alpha'].default_value=alpha
    if emit: b.inputs['Emission Color'].default_value=srgb(emit); b.inputs['Emission Strength'].default_value=staerke
    return m
def ding(name,v,f,mat=None,glatt=True):
    me=bpy.data.meshes.new(name); v=np.asarray(v,np.float32); f=np.asarray(f,np.int32)
    me.vertices.add(len(v)); me.vertices.foreach_set('co',v.ravel()); k=f.shape[1]
    me.loops.add(len(f)*k); me.loops.foreach_set('vertex_index',f.ravel())
    me.polygons.add(len(f)); me.polygons.foreach_set('loop_start',np.arange(0,len(f)*k,k,dtype=np.int32))
    me.update(calc_edges=True); me.validate()
    if glatt: me.polygons.foreach_set('use_smooth',np.ones(len(f),bool))
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o)
    if mat: me.materials.append(mat)
    return o
def npz(datei,mat): d=np.load(D+datei); return ding(datei[:-4],d['v'],d['f'][:,::-1],mat)
def bm_ding(name,bm,mat,glatt=False):
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o)
    if mat: me.materials.append(mat)
    if glatt: me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool))
    return o
def quader(name,m,g,mat,fase=.01,seg=3):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=g,verts=bm.verts)
    if fase: bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(fase,min(g)*.49),segments=seg,affect='EDGES',profile=.5)
    o=bm_ding(name,bm,mat,True); o.location=m; return o
def zyl(name,m,r,l,mat,achse='y',seg=64,fase=.004):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r,depth=l)
    e=[x for x in bm.edges if len(x.link_faces)==2 and abs(x.link_faces[0].normal.dot(x.link_faces[1].normal))<.5]
    if fase: bmesh.ops.bevel(bm,geom=e,offset=fase,segments=2,affect='EDGES')
    o=bm_ding(name,bm,mat,True); o.location=m
    o.rotation_euler={'y':(math.pi/2,0,0),'x':(0,math.pi/2,0),'z':(0,0,0)}[achse]; return o
def platte(name,b,h,d,r,mat,seg=10,fase=.006):
    """abgerundetes Rechteck in xz, Dicke entlang -y"""
    pts=[]
    for cx,cz,a0 in ((b/2-r,h/2-r,0),(-b/2+r,h/2-r,90),(-b/2+r,-h/2+r,180),(b/2-r,-h/2+r,270)):
        for i in range(seg+1): a=math.radians(a0+90*i/seg); pts.append((cx+r*math.cos(a),cz+r*math.sin(a)))
    bm=bmesh.new(); vs=[bm.verts.new((x,0,z)) for x,z in pts]; f=bm.faces.new(vs)
    e=bmesh.ops.extrude_face_region(bm,geom=[f]); nv=[x for x in e['geom'] if isinstance(x,bmesh.types.BMVert)]
    bmesh.ops.translate(bm,vec=(0,-d,0),verts=nv); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    if fase:
        ed=[x for x in bm.edges if all(abs(v.co.y+d)<1e-5 for v in x.verts)]
        bmesh.ops.bevel(bm,geom=ed,offset=fase,segments=3,affect='EDGES')
    return bm_ding(name,bm,mat,True)
def dreh(name,prof,mat,seg=96):
    """Drehkörper um y; prof = [(r,y)]"""
    n=len(prof); v=[];f=[]
    for i in range(seg):
        a=2*math.pi*i/seg
        for r,y in prof: v.append((r*math.cos(a),y,r*math.sin(a)))
    for i in range(seg):
        for j in range(n-1): a=i*n+j; b=((i+1)%seg)*n+j; f.append((a,a+1,b+1,b))
    return ding(name,v,f,mat)
def rohr(name,pts,r,mat,seg=16):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=4; s=c.splines.new('NURBS'); s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=(*q,1)
    s.use_endpoint_u=True; s.order_u=min(4,len(pts)); s.resolution_u=seg
    o=bpy.data.objects.new(name,c); bpy.context.scene.collection.objects.link(o); c.materials.append(mat); return o
def gruppe(name,objs):
    e=bpy.data.objects.new(name,None); bpy.context.scene.collection.objects.link(e)
    for o in objs:
        if o.parent is None: o.parent=e
    return e
def rad(r,b,mats,seite=-1):
    """Rad, Nabe im Ursprung, Außenseite zeigt nach y*seite"""
    gummi,fel=mats; R=r*.70
    p=[(R,-b*.44),(R*1.05,-b*.5),(r*.93,-b*.5),(r*.985,-b*.42),(r,-b*.3),(r,b*.3),(r*.985,b*.42),(r*.93,b*.5),(R*1.05,b*.5),(R,b*.44)]
    a=dreh('reifen',p,gummi)
    q=[(.0,-b*.33),(R*.25,-b*.34),(R*.8,-b*.40),(R*.95,-b*.42),(R,-b*.46),(R,b*.3)]
    s=dreh('felge',q,fel); g=gruppe('rad',[a,s])
    if seite>0: g.rotation_euler[2]=math.pi
    return g
def felgenstoff(R,hell='#c9d0d6'):
    m=stoff('felge',hell,.28,.9); k=N(m); _,o=k.obj(); b=k.n['Principled BSDF']
    u=k.rechne('MULTIPLY_ADD',o[0],.5/R,.5); v=k.rechne('MULTIPLY_ADD',o[2],.5/R,.5); t=k.bild('m_felge.png',u,v)
    k.l.new(k.mische(t[0],srgb('#0c0e11'),srgb(hell)),b.inputs['Base Color']); k.l.new(t[0],b.inputs['Metallic'])
    return m
# ---------- E-SUV
def auto(farbe='#2f5f86',licht=0,rueck=0):
    lack=stoff('lack',farbe,.35,.55,1); glas=None
    def stoffe(m,kabine):
        k=N(m); b=k.n['Principled BSDF']; _,o=k.obj(); nr=k.normale()
        us=k.rechne('DIVIDE',o[0],4.8); vs=k.rechne('DIVIDE',o[2],1.75); uq=k.rechne('MULTIPLY_ADD',o[1],.5,.5)
        S=k.bild('m_seite.png',us,vs); V=k.bild('m_vorn.png',uq,vs); H=k.bild('m_heck.png',uq,vs)
        ist_s=k.rechne('GREATER_THAN',k.rechne('ABSOLUTE',nr[1]),.42)
        vorn=k.rechne('GREATER_THAN',o[0],3.95 if not kabine else 2.3); hint=k.rechne('LESS_THAN',o[0],.55 if not kabine else 1.2)
        if not kabine:
            pl=k.rechne('MAXIMUM',k.rechne('MULTIPLY',S[0],ist_s),k.rechne('MAXIMUM',k.rechne('MULTIPLY',V[0],vorn),k.rechne('MULTIPLY',H[0],hint)))
            unterseite=k.rechne('LESS_THAN',nr[2],-.6); pl=k.rechne('MAXIMUM',pl,unterseite)
            fu=k.rechne('MULTIPLY',S[1],ist_s)
            f=k.mische(pl,srgb(farbe),srgb('#0d0f12')); f=k.mische(fu,f,srgb('#05070a')); f=k.mische(k.rechne('MULTIPLY',H[1],hint),f,srgb('#6a0503')); k.l.new(f,b.inputs['Base Color'])
            k.l.new(k.rechne('MULTIPLY_ADD',pl,.35,.32),b.inputs['Roughness']); k.l.new(k.rechne('SUBTRACT',1,pl),b.inputs['Coat Weight']); k.l.new(k.rechne('MULTIPLY',k.rechne('SUBTRACT',1,pl),.55),b.inputs['Metallic'])
            lv=k.rechne('MULTIPLY',V[1],k.rechne('GREATER_THAN',o[0],4.17)); lh=k.rechne('MULTIPLY',H[1],hint)
            k.l.new(k.mische(lh,srgb('#eaf2ff'),srgb('#ff0f06')),b.inputs['Emission Color'])
            k.l.new(k.rechne('ADD',k.rechne('MULTIPLY',lv,licht+.6),k.rechne('MULTIPLY',lh,rueck*.09+.05)),b.inputs['Emission Strength'])
        else:
            T=k.bild('m_dach.png',us,uq); oben=k.rechne('GREATER_THAN',nr[2],.80)
            gl=k.rechne('MAXIMUM',k.rechne('MULTIPLY',S[2],ist_s),k.rechne('MULTIPLY',T[2],oben))
            sch=k.rechne('MULTIPLY',k.rechne('MULTIPLY',V[2],vorn),k.rechne('GREATER_THAN',nr[0],.18)); hs=k.rechne('MULTIPLY',k.rechne('MULTIPLY',H[2],hint),k.rechne('LESS_THAN',nr[0],-.18))
            gl=k.rechne('MAXIMUM',gl,k.rechne('MAXIMUM',sch,hs))
            f=k.mische(gl,srgb('#0a0c10') ,srgb('#04070b')); f=k.mische(gl,srgb(farbe),srgb('#04070b')); k.l.new(f,b.inputs['Base Color'])
            k.l.new(k.rechne('MULTIPLY_ADD',gl,-.27,.32),b.inputs['Roughness']); k.l.new(k.rechne('MULTIPLY',k.rechne('SUBTRACT',1,gl),.55),b.inputs['Metallic'])
    m1=stoff('lack',farbe,.35,.55,1); stoffe(m1,False); m2=stoff('kabine',farbe,.3,.5,1); stoffe(m2,True)
    teile=[npz('n_auto.npz',m1),npz('n_kabine.npz',m2)]
    gummi=stoff('gummi','#0b0c0e',.75); fel=felgenstoff(.36*.70); dunkel=stoff('dunkel','#050608',.8)
    for x in (.98,3.74):
        for s in (-1,1):
            r=rad(.36,.235,(gummi,fel),s); r.location=(x,s*.815,.36); teile.append(r)
        teile.append(quader('achse',(x,0,.42),(.72,1.3,.34),dunkel,.05))
    teile.append(quader('boden',(2.35,0,.27),(3.9,1.5,.16),dunkel,.03))
    # Spiegel
    for s in (-1,1):
        o=quader('spiegel',(3.02,s*1.0,1.10),(.13,.20,.13),m1,.05,5); teile.append(o)
        teile.append(quader('spfuss',(3.05,s*.90,1.06),(.07,.14,.03),dunkel,.01))
    stahl=stoff('stahl','#3a4048',.35,.9)
    teile.append(rohr('haken',[(.25,0,.33),(.05,0,.33),(-.07,0,.34),(-.08,0,.42)],.022,stahl))
    k=bpy.ops; bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=24,v_segments=16,radius=.028); o=bm_ding('kugel',bm,stahl,True); o.location=(-.08,0,.45); teile.append(o)
    return gruppe('auto',teile)
# ---------- Wohnwagen
FENSTER_AUS='#0a1118'
def fensterstoff(licht):
    m=stoff('scheibe','#05090e',.06,0,1)
    if licht:
        k=N(m); b=k.n['Principled BSDF']; _,o=k.obj()
        # warmer Raum: oben heller, seitlich Vorhang
        h=k.rechne('MULTIPLY_ADD',o[2],1.6,.62); r=k.neu('ShaderNodeValToRGB'); k.l.new(h,r.inputs[0])
        r.color_ramp.elements[0].color=srgb('#7a3306'); r.color_ramp.elements[1].color=srgb('#ffbf5e'); r.color_ramp.elements[0].position=.15; r.color_ramp.elements[1].position=.95
        k.l.new(r.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=licht
    return m
def wohnwagen(nr,A,L,H,offen=0.0,licht=0.0,tuer=True,hecktuer=False,glasig=False,fahrt=False,akzent='#ffc02e'):
    De=H-.14
    haut=stoff('haut','#f4f5f3',.30,0,.6); k=N(haut); b=k.n['Principled BSDF']; _,o=k.obj(); nr_=k.normale()
    str_=k.rechne('MULTIPLY',k.rechne('GREATER_THAN',o[2],.785),k.rechne('LESS_THAN',o[2],.822)); sch=k.rechne('LESS_THAN',o[2],.765)
    f=k.mische(sch,srgb('#f2f3f1'),srgb('#7f8b97')); f=k.mische(str_,f,srgb(akzent)); k.l.new(f,b.inputs['Base Color'])
    if glasig:
        lw=k.neu('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.35; k.l.new(k.rechne('MULTIPLY_ADD',k.rechne('POWER',lw.outputs['Facing'],1.6),.55,.035),b.inputs['Alpha']); b.inputs['Emission Color'].default_value=srgb('#9cc6ff'); k.l.new(k.rechne('MULTIPLY',k.rechne('POWER',lw.outputs['Facing'],3),.9),b.inputs['Emission Strength'])
    dkl=stoff('rahmen','#20262d',.45); grau=stoff('grau','#8a939c',.4,.2); fens=fensterstoff(licht); gummi=stoff('gummi2','#0b0c0e',.75); fel=felgenstoff(.32*.70,'#b9c2ca'); stahl=stoff('stahl2','#9aa3ab',.35,.85); schw=stoff('schwarz','#0a0b0d',.8)
    rot=stoff('rot','#7a0a06',.25,0,1,'#ff1a08',1.2 if licht else .25); oran=stoff('orange','#c25a08',.3,0,1,'#ff8a1a',.8 if licht else .1)
    t=[npz(f'n_{nr}.npz',haut)]
    y0=1.0195
    def an_seite(o,x,z,s): 
        o.location=(x,s*(y0-.004),z)
        if s>0: o.rotation_euler[2]=math.pi
        t.append(o)
    def fenster(x,z,bb,hh,s):
        an_seite(platte('fr',bb+.05,hh+.05,.010,.075,dkl),x,z,s); an_seite(platte('fe',bb,hh,.024,.06,fens),x,z,s)
    fz=De-.38; fb=min(.92,A*.25)
    fenster(A*.08+fb/2,fz,fb,.44,-1); fenster(A*.08+fb/2,fz,fb,.44,1); fenster(A*.62,fz,fb*1.1,.44,1)
    if A>4: fenster(A*.36+fb*.46,fz,fb*.9,.44,-1)
    tx=A*.60+.29
    if tuer:
        an_seite(platte('tuerfuge',.640,De-.58,.007,.058,stoff('fuge','#3a424b',.7)),tx,(De+.44)/2-.02,-1); an_seite(platte('tuer',.605,De-.615,.014,.045,haut2:=stoff('tuerhaut','#eef0ee',.3,0,.6)),tx,(De+.44)/2-.02,-1)
        an_seite(platte('tfr',.40,.46,.020,.06,dkl),tx,fz,-1); an_seite(platte('tfe',.36,.42,.028,.05,fens),tx,fz,-1)
        an_seite(platte('griff',.10,.045,.030,.015,schw),tx-.22,1.02,-1); an_seite(platte('strt',.605,.036,.0165,.002,stoff('gelb',akzent,.35,0,.5),fase=0),tx,.8035,-1)
        an_seite(platte('leuchte',.26,.04,.045,.018,stoff('lampe','#e8e8e8',.3,emit='#ffc27a',staerke=licht*4)),tx,De-.09,-1)
        (None if fahrt else t.append(quader('stufe',(tx,-1.06,.36),(.42,.22,.03),schw,.01)))
    # Front- und Heckfenster
    x1,z1,x2,z2=A-.26,De-.20,A-.08,1.22; w=math.atan2(x2-x1,z1-z2)
    def vorn(o,ab): 
        o.rotation_euler=(-w,0,math.pi/2); o.location=((x1+x2)/2+.012+ab,0,(z1+z2)/2+.03); t.append(o)
    vorn(platte('vfr',1.36,.45,.012,.09,dkl),-.012); vorn(platte('vfe',1.30,.39,.026,.075,fens),-.012)
    def heck(o,z,y=0): o.rotation_euler=(0,0,-math.pi/2); o.location=(.012,y,z); t.append(o)
    if hecktuer:
        heck(platte('hf',1.31,De-.61,.008,.065,stoff('fuge2','#3a424b',.7)),(De+.46)/2); heck(platte('ht',1.28,De-.64,.016,.055,stoff('ht','#eef0ee',.3,0,.6)),(De+.46)/2)
        heck(platte('hfr',.98,.42,.022,.07,dkl),fz); heck(platte('hfe',.92,.36,.034,.06,fens),fz); heck(platte('hg',.16,.05,.035,.02,schw),1.0,.0)
    else:
        heck(platte('hfr',1.25,.46,.012,.08,dkl),fz); heck(platte('hfe',1.19,.40,.028,.07,fens),fz)
    for s in (-1,1):
        heck(platte('rl',.13,.30,.03,.03,rot),.95,s*.90); 
        an_seite(platte('ml',.07,.03,.018,.01,oran),A*.30,.70,s); an_seite(platte('ml',.07,.03,.018,.01,oran),A*.78,.70,s)
        # Leisten an Dachkante
        t.append(quader('keder',(A*.44,s*1.006,De-.055),(A*.80,.022,.028),grau,.008))
    heck(platte('hst',1.9,.10,.05,.03,grau),.56)
    # Räder
    rx=A*.44
    for s in (-1,1):
        r=rad(.32,.185,(gummi,fel),s); r.location=(rx,s*.885,.32); t.append(r)
        bg=[(rx+.40*math.cos(a),s*(y0-.006),.33+.40*math.sin(a)) for a in np.linspace(.20,math.pi-.20,26)]; t.append(rohr('bogen',bg,.022,dkl))
    t.append(quader('kasten',(rx,0,.45),(.82,1.38,.40),schw,.03)); t.append(quader('boden',(A/2,0,.44),(A-.3,1.8,.08),schw,.02))
    # Deichsel
    for s in (-1,1):
        p0=Vector((A-.55,s*.52,.40)); p1=Vector((L-.28,s*.03,.42)); d=p1-p0; o=quader('deichsel',(p0+p1)/2,(d.length,.045,.085),stahl,.008); o.rotation_euler[2]=math.atan2(d.y,d.x); t.append(o)
    t.append(quader('kupplung',(L-.17,0,.455),(.34,.075,.075),schw,.025,5)); t.append(quader('kugelk',(L-.03,0,.46),(.11,.10,.09),schw,.035,5))
    o=quader('hebel',(L-.25,0,.53),(.26,.03,.03),schw,.01); o.rotation_euler[1]=-.25; t.append(o)
    hz=.26 if fahrt else 0
    t.append(zyl('stuetze',(L-.50,.09,.40+hz*.8),.024,.62,stahl,'z'))
    r=zyl('stuetzrad',(L-.50,.09,.10+hz),.10,.05,gummi,'y',fase=.012); t.append(r)
    if not fahrt:
        for s in (-1,1):
            for xs in (.35,A-.55): t.append(quader('kurbel',(xs,s*.75,.22),(.05,.05,.44),stahl,.01)); t.append(quader('fuss',(xs,s*.75,.02),(.16,.16,.04),schw,.01))
    # Hubdach
    hub=.40*offen; dm=[npz(f'n_{nr}_dach.npz',haut)]; dm[0].location=(0,0,De-.012+hub)
    if offen>.02:
        st=stoff('balg','#c9ced1',.9); kk=N(st); bb=kk.n['Principled BSDF']; _,oo=kk.obj()
        fa=kk.rechne('SINE',kk.rechne('MULTIPLY',oo[2],math.pi*2/.10)); 
        if licht:
            bb.inputs['Emission Color'].default_value=srgb('#ff9f3c'); hh=kk.rechne('MULTIPLY_ADD',fa,.12,.5); kk.l.new(kk.rechne('MULTIPLY',hh,licht*.34),bb.inputs['Emission Strength'])
        xa,xb=.20,A-.52; ya=.86; n=40; v=[];f=[]
        zs=np.linspace(0,hub+.02,n)
        for z in zs:
            e=.014*math.sin(z/.10*2*math.pi)*(1 if offen>.6 else 1.6)
            ring=[]
            for cx,cy,a0 in ((xb-.10,ya-.10,0),(xa+.10,ya-.10,90),(xa+.10,-ya+.10,180),(xb-.10,-ya+.10,270)):
                for i in range(7): a=math.radians(a0+15*i); ring.append((cx+(.10+e)*math.cos(a),cy+(.10+e)*math.sin(a),De-.02+z))
            v+=ring
        m=28
        for i in range(n-1):
            for j in range(m): a=i*m+j; b_=i*m+(j+1)%m; f.append((a,b_,b_+m,a+m))
        t.append(ding('balg',v,f,st))
        fl=stoff('folie','#2b3a44',.2,0,.5) if not licht else fensterstoff(licht*.8)
        if offen>.6:
            hz=De-.02+hub*.52
            for s in (-1,1):
                for xm in (xa+(xb-xa)*.25,xa+(xb-xa)*.72):
                    o=platte('dfenster',(xb-xa)*.30,hub*.52,.008,.04,fl); o.location=(xm,s*(ya+.012),hz); o.rotation_euler[2]=math.pi if s>0 else 0; t.append(o)
    t+=dm
    g=gruppe('ww'+nr,t); return g
MASSE={'270':(2.99,3.95,1.98,False,True),'290':(3.47,4.42,1.98,True,False),'320':(3.64,4.59,1.98,True,True),'380':(4.28,5.31,2.0,True,False),'442':(4.88,5.91,2.0,True,False)}
def punkte(name,W,Hh,**p):
    from bpy_extras.object_utils import world_to_camera_view as wc
    import json; s=bpy.context.scene; bpy.context.view_layer.update(); r={}
    for k,v in p.items(): q=wc(s,s.camera,Vector(v)); r[k]=[round(q.x*W,1),round((1-q.y)*Hh,1)]
    json.dump({'b':W,'h':Hh,**r},open(D+'aus/'+name+'.json','w')); print(name,r)
def ww(nr,**k): A,L,H,tu,ht=MASSE[nr]; return wohnwagen(nr,A,L,H,tuer=tu,hecktuer=ht,**k)
def hoch():
    A=4.2; L=5.4; H=2.59
    haut=stoff('haut_h','#c9ced2',.45,0,.2); dkl=stoff('dk_h','#30363c',.5); f=stoff('fe_h','#0a0f14',.1,0,1); stahl=stoff('st_h','#9aa3ab',.35,.85); schw=stoff('sw_h','#0a0b0d',.8); gummi=stoff('gu_h','#0b0c0e',.75); fel=felgenstoff(.32*.70,'#b9c2ca')
    t=[npz('n_hoch.npz',haut)]; y0=1.104
    def an(o,x,z,s): o.location=(x,s*(y0-.004),z); o.rotation_euler[2]=math.pi if s>0 else 0; t.append(o)
    for x,b in ((.80,1.0),(2.1,.8)):
        an(platte('a',b+.05,.60,.01,.08,dkl),x,1.86,-1); an(platte('a',b,.55,.024,.07,f),x,1.86,-1)
    an(platte('a',.67,1.93,.007,.05,schw),3.05,1.50,-1); an(platte('a',.645,1.905,.014,.045,haut),3.05,1.50,-1); an(platte('a',.36,.5,.026,.05,f),3.05,1.95,-1)
    rx=A*.44
    for s in (-1,1):
        r=rad(.32,.185,(gummi,fel),s); r.location=(rx,s*.95,.32); t.append(r)
        p0=Vector((A-.55,s*.52,.40)); p1=Vector((L-.28,s*.03,.42)); d=p1-p0; o=quader('d',(p0+p1)/2,(d.length,.045,.085),stahl,.008); o.rotation_euler[2]=math.atan2(d.y,d.x); t.append(o)
    t.append(quader('k',(rx,0,.45),(.82,1.5,.40),schw,.03)); t.append(quader('b',(A/2,0,.44),(A-.3,1.95,.08),schw,.02))
    t.append(quader('kup',(L-.17,0,.455),(.40,.075,.075),schw,.025,5)); t.append(zyl('st',(L-.60,.09,.40),.024,.62,stahl,'z')); t.append(zyl('sr',(L-.60,.09,.10),.10,.05,gummi,'y',fase=.012))
    return gruppe('hoch',t)
# ---------- Licht und Kamera
def flaeche(name,ort,ziel,groesse,watt,farbe='#ffffff',gy=None):
    l=bpy.data.lights.new(name,'AREA'); l.energy=watt; l.color=srgb(farbe)[:3]; l.shape='RECTANGLE'; l.size=groesse; l.size_y=gy or groesse
    o=bpy.data.objects.new(name,l); bpy.context.scene.collection.objects.link(o); o.location=ort; o.rotation_euler=(Vector(ziel)-Vector(ort)).to_track_quat('-Z','Y').to_euler(); return o
def kamera(ort,ziel,mm=50,schaerfe=None,blende=8,ortho=None,schub=(0,0)):
    c=bpy.data.cameras.new('k'); o=bpy.data.objects.new('k',c); s=bpy.context.scene; s.collection.objects.link(o); s.camera=o
    o.location=ort; o.rotation_euler=(Vector(ziel)-Vector(ort)).to_track_quat('-Z','Y').to_euler(); c.lens=mm; c.shift_x,c.shift_y=schub; c.clip_end=5000
    if ortho: c.type='ORTHO'; c.ortho_scale=ortho
    if schaerfe is not None: c.dof.use_dof=True; c.dof.focus_distance=schaerfe; c.dof.aperture_fstop=blende
    return o
def welt_hdr(datei,staerke=1,dreh=0,sicht=None):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; n=w.node_tree.nodes; l=w.node_tree.links; bg=n['Background']
    e=n.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(D+'hdr/'+datei); m=n.new('ShaderNodeMapping'); c=n.new('ShaderNodeTexCoord'); m.inputs['Rotation'].default_value[2]=dreh
    l.new(c.outputs['Generated'],m.inputs[0]); l.new(m.outputs[0],e.inputs[0]); l.new(e.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=staerke
    return w
def rendern(datei):
    import time; t=time.time(); s=bpy.context.scene; s.render.filepath=D+'aus/'+datei; bpy.ops.render.render(write_still=True); print('BILD',datei,round(time.time()-t),'s',flush=True)
