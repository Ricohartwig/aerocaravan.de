from teile import *
rng=np.random.default_rng(7)
def dunst(k,farbe_aus,nah,fern,dunstfarbe,max_=1.0):
    """mischt je nach Entfernung Dunst in den Stoff; k = N(mat)"""
    out=[x for x in k.n if x.type=='OUTPUT_MATERIAL'][0]; b=k.n['Principled BSDF']
    c=k.neu('ShaderNodeCameraData'); d=k.rechne('DIVIDE',k.rechne('SUBTRACT',c.outputs['View Distance'],nah),fern-nah)
    d=k.rechne('MINIMUM',k.rechne('MAXIMUM',d,0),max_); lp=k.neu('ShaderNodeLightPath'); d=k.rechne('MULTIPLY',d,k.rechne('MAXIMUM',lp.outputs['Is Camera Ray'],lp.outputs['Is Glossy Ray']))
    e=k.neu('ShaderNodeEmission'); e.inputs[0].default_value=srgb(dunstfarbe); m=k.neu('ShaderNodeMixShader')
    k.l.new(d,m.inputs[0]); k.l.new(b.outputs[0],m.inputs[1]); k.l.new(e.outputs[0],m.inputs[2]); k.l.new(m.outputs[0],out.inputs[0])
def himmel(stufen,hdr,staerke,dreh=0,sterne=0,sicht=1.0,glut=None):
    """stufen=[(höhe 0..1, farbe)] für die Kamera, HDR fürs Licht"""
    w=welt_hdr(hdr,staerke,dreh); t=w.node_tree; n=t.nodes; l=t.links; bg=n['Background']; out=[x for x in n if x.type=='OUTPUT_WORLD'][0]
    c=n.new('ShaderNodeTexCoord'); x=n.new('ShaderNodeSeparateXYZ'); l.new(c.outputs['Generated'],x.inputs[0]); r=n.new('ShaderNodeValToRGB'); l.new(x.outputs[2],r.inputs[0])
    cr=r.color_ramp; cr.interpolation='B_SPLINE'
    while len(cr.elements)<len(stufen): cr.elements.new(.5)
    for e,(p,f) in zip(cr.elements,stufen): e.position=p; e.color=srgb(f)
    b2=n.new('ShaderNodeBackground'); b2.inputs[1].default_value=sicht
    if sterne:
        v=n.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value=190; l.new(c.outputs['Generated'],v.inputs[0])
        s=n.new('ShaderNodeMapRange'); s.inputs[1].default_value=.045; s.inputs[2].default_value=.0; s.inputs[3].default_value=0; s.inputs[4].default_value=sterne; l.new(v.outputs['Distance'],s.inputs[0])
        nz=n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=9; l.new(c.outputs['Generated'],nz.inputs[0]); mu=n.new('ShaderNodeMath'); mu.operation='MULTIPLY'; l.new(s.outputs[0],mu.inputs[0]); 
        pw=n.new('ShaderNodeMath'); pw.operation='POWER'; pw.inputs[1].default_value=3; l.new(nz.outputs[0],pw.inputs[0]); l.new(pw.outputs[0],mu.inputs[1])
        ad=n.new('ShaderNodeMix'); ad.data_type='RGBA'; ad.blend_type='ADD'; ad.inputs[0].default_value=1; l.new(r.outputs[0],ad.inputs[6]); l.new(mu.outputs[0],ad.inputs[7]); l.new(ad.outputs[2],b2.inputs[0])
    else: l.new(r.outputs[0],b2.inputs[0])
    if glut:
        ri,fa,st=glut; so=b2.inputs[0].links[0].from_socket; ri=Vector(ri).normalized(); acc=so
        for po,anteil in ((60,.55),(700,1.0)):
            vm=n.new('ShaderNodeVectorMath'); vm.operation='DOT_PRODUCT'; vm.inputs[1].default_value=ri; l.new(c.outputs['Generated'],vm.inputs[0])
            q1=n.new('ShaderNodeMath'); q1.operation='MAXIMUM'; q1.inputs[1].default_value=0; l.new(vm.outputs['Value'],q1.inputs[0]); q2=n.new('ShaderNodeMath'); q2.operation='POWER'; q2.inputs[1].default_value=po; l.new(q1.outputs[0],q2.inputs[0]); q3=n.new('ShaderNodeMath'); q3.operation='MULTIPLY'; q3.inputs[1].default_value=st*anteil; l.new(q2.outputs[0],q3.inputs[0])
            ad=n.new('ShaderNodeMix'); ad.data_type='RGBA'; ad.blend_type='ADD'; ad.clamp_factor=False; l.new(q3.outputs[0],ad.inputs[0]); l.new(acc,ad.inputs[6]); ad.inputs[7].default_value=srgb(fa); acc=ad.outputs[2]
        l.new(acc,b2.inputs[0])
    lp=n.new('ShaderNodeLightPath'); m=n.new('ShaderNodeMixShader'); gm=n.new('ShaderNodeMath'); gm.operation='MULTIPLY_ADD'; l.new(lp.outputs['Is Glossy Ray'],gm.inputs[0]); gm.inputs[1].default_value=.55; l.new(lp.outputs['Is Camera Ray'],gm.inputs[2]); l.new(gm.outputs[0],m.inputs[0]); l.new(bg.outputs[0],m.inputs[1]); l.new(b2.outputs[0],m.inputs[2]); l.new(m.outputs[0],out.inputs[0])
def sonne(richtung,staerke,farbe,groesse=2):
    l=bpy.data.lights.new('sonne','SUN'); l.energy=staerke; l.color=srgb(farbe)[:3]; l.angle=math.radians(groesse); o=bpy.data.objects.new('sonne',l); bpy.context.scene.collection.objects.link(o)
    o.rotation_euler=(-Vector(richtung)).to_track_quat('-Z','Y').to_euler(); return o
def rausch(x,y,s,seed=0):
    """glattes Rauschen"""
    r=np.random.default_rng(seed); g=r.random((64,64)); u=(x/s)%64; v=(y/s)%64; i=np.floor(u).astype(int); j=np.floor(v).astype(int); fu=u-i; fv=v-j; fu=fu*fu*(3-2*fu); fv=fv*fv*(3-2*fv); i1=(i+1)%64; j1=(j+1)%64; i%=64; j%=64
    return (g[i,j]*(1-fu)+g[i1,j]*fu)*(1-fv)+(g[i,j1]*(1-fu)+g[i1,j1]*fu)*fv-.5
def gelaende(x0,x1,y0,y1,nx,ny,hoehe,mat,name='wiese'):
    X,Y=np.meshgrid(np.linspace(x0,x1,nx),np.linspace(y0,y1,ny),indexing='ij'); Z=hoehe(X,Y)
    v=np.stack([X,Y,Z],-1).reshape(-1,3); i=np.arange(nx*ny).reshape(nx,ny); f=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4); return ding(name,v,f,mat)
def wiesenstoff(a,b_,c,sk=1.0,dst=None):
    m=stoff('wiese',a,.95); k=N(m); b=k.n['Principled BSDF']; co,_=k.obj()
    n1=k.neu('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=.25*sk; n1.inputs['Detail'].default_value=6; k.l.new(co,n1.inputs[0]); n2=k.neu('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=9*sk; n2.inputs['Detail'].default_value=5; k.l.new(co,n2.inputs[0])
    f=k.mische(k.rechne('MULTIPLY_ADD',n1.outputs[0],3,-1.0),srgb(a),srgb(b_)); f=k.mische(k.rechne('MULTIPLY_ADD',n2.outputs[0],1.6,-.55),f,srgb(c)); k.l.new(f,b.inputs['Base Color'])
    b.inputs['Specular IOR Level'].default_value=.15
    if dst: dunst(k,None,*dst)
    return m
def halme(n,bereich,hoehe,h,mat,meide=None,seed=1):
    r=np.random.default_rng(seed); x=r.uniform(bereich[0],bereich[1],n); y=r.uniform(bereich[2],bereich[3],n)
    if meide is not None: k=~meide(x,y); x=x[k]; y=y[k]
    n=len(x); z=hoehe(x,y); a=r.uniform(0,2*np.pi,n); l=h*r.uniform(.45,1.25,n)*(1+.8*rausch(x,y,.7,5)); w=.004+.004*r.random(n); lx,ly=r.normal(0,.35,(2,n))*l
    p0=np.stack([x-w*np.cos(a),y-w*np.sin(a),z-.02],-1); p1=np.stack([x+w*np.cos(a),y+w*np.sin(a),z-.02],-1); pm0=np.stack([x-w*.8*np.cos(a)+lx*.35,y-w*.8*np.sin(a)+ly*.35,z+l*.6],-1); pm1=np.stack([x+w*.8*np.cos(a)+lx*.35,y+w*.8*np.sin(a)+ly*.35,z+l*.6],-1); t=np.stack([x+lx,y+ly,z+l],-1)
    v=np.stack([p0,p1,pm1,pm0,t],1).reshape(-1,3); b=np.arange(n)[:,None]*5; f=np.concatenate([b+np.array([[0,1,2]]),b+np.array([[0,2,3]]),b+np.array([[3,2,4]])]); return ding('halme',v,f,mat,False)
def tanne(mat,seed=0,h=9):
    r=np.random.default_rng(seed); v=[];f=[]
    def kegel(zu,zo,ru,n,haeng):
        b=len(v); v.append((0,0,zo))
        for i in range(n):
            a=2*math.pi*i/n+r.uniform(-.12,.12); rr=ru*(1 if i%2 else .55)*r.uniform(.78,1.18); v.append((rr*math.cos(a),rr*math.sin(a),zu-haeng*rr*(1 if i%2 else .2)+r.uniform(-.05,.05)))
        for i in range(n): f.append((b,b+1+i,b+1+(i+1)%n))
    lagen=int(h*2.6)
    for i in range(lagen):
        t=i/(lagen-1); z=h*(.10+.86*t); ru=h*.19*(1-t)**.85+.06; kegel(z-.10*h*(1-t)*.5,z+h*.085*(1-t*.5),ru,int(26-10*t)//2*2,.42)
    b=len(v)
    for i in range(8): a=2*math.pi*i/8; v.append((.13*math.cos(a),.13*math.sin(a),-.3)); 
    v.append((0,0,h*.7))
    for i in range(8): f.append((b+8,b+i,b+(i+1)%8))
    o=ding('tanne',v,f,mat,False); o.hide_render=True; o.hide_viewport=True; return o
def tanne_fein(mat,seed=0,h=10):
    r=np.random.default_rng(seed); V=[];F=[]; nv=0
    zs=np.linspace(.09*h,.985*h,int(h*9))
    for z in zs:
        t=(z-.09*h)/(.9*h); L0=h*.20*(1-t)**.8+.10
        for j in range(int(9-4*t)):
            a=r.uniform(0,2*math.pi); L=L0*r.uniform(.65,1.12); d=np.array([math.cos(a),math.sin(a)]); q=np.array([-d[1],d[0]]); m=max(5,int(L*11)); u=np.linspace(.12,1,m)
            hz=z+.10*L*u-.42*L*u**2+r.normal(0,.02); px=d[0]*L*u; py=d[1]*L*u; b=.16*L*(1.12-u)**.7+.05
            for si in (-1,1):
                for k_ in range(m-1):
                    s=b[k_]*r.uniform(.7,1.3); p0=(px[k_],py[k_],hz[k_]); p1=(px[k_+1],py[k_+1],hz[k_+1]); fx=.5*L/m+s*.55
                    p2=(px[k_]+q[0]*si*s+d[0]*fx,py[k_]+q[1]*si*s+d[1]*fx,hz[k_]-s*r.uniform(.15,.55))
                    V+= [p0,p1,p2]; F.append((nv,nv+1,nv+2)); nv+=3
    for i in range(8):
        a=2*math.pi*i/8; V.append((.16*math.cos(a),.16*math.sin(a),-.4))
    V.append((0,0,h*.97))
    for i in range(8): F.append((nv+8,nv+i,nv+(i+1)%8))
    o=ding('tannef',V,F,mat,False); o.hide_render=True; o.hide_viewport=True; return o
def setze(vorl,x,y,z,s,dreh,eltern=None):
    o=bpy.data.objects.new('t',vorl.data); bpy.context.scene.collection.objects.link(o); o.location=(x,y,z); o.scale=(s*.95,s*.95,s); o.rotation_euler[2]=dreh; o.parent=eltern; return o
def tannenstoff(a,b_,dst):
    m=stoff('tannen',a,.9); k=N(m); b=k.n['Principled BSDF']; oi=k.neu('ShaderNodeObjectInfo'); _,o=k.obj(); f=k.mische(oi.outputs['Random'],srgb(a),srgb(b_)); k.l.new(f,b.inputs['Base Color']); b.inputs['Specular IOR Level'].default_value=.1; dunst(k,None,*dst); return m
def berge(radius,h,mat,seed,n=1600,fuss=-6):
    """Bergkette als Ring um die Szene"""
    a=np.linspace(0,2*np.pi,n)-np.pi; x=radius*(a+4); z=0
    for i,(s,am) in enumerate(((radius*.62,1),(radius*.23,.42),(radius*.09,.16),(radius*.033,.06),(radius*.012,.02))): z=z+am*rausch(x+1e4,x*0+i*7.3+seed*3.1,s,seed+i)
    z=h*(.55+z*.9); v=np.concatenate([np.stack([radius*np.sin(a),radius*np.cos(a),z],-1),np.stack([radius*np.sin(a),radius*np.cos(a),x*0+fuss],-1)]); i=np.arange(n-1); f=np.stack([i,i+n,i+n+1,i+1],-1); return ding('berg',v,f,mat,False)
def leucht(farbe): 
    m=bpy.data.materials.new('l'); m.use_nodes=True; k=N(m); out=[x for x in k.n if x.type=='OUTPUT_MATERIAL'][0]; e=k.neu('ShaderNodeEmission'); e.inputs[0].default_value=srgb(farbe); k.l.new(e.outputs[0],out.inputs[0]); return m
def bergstoff(unten,oben,z0,z1):
    m=leucht(unten); k=N(m); e=[x for x in k.n if x.type=='EMISSION'][0]; _,o=k.obj(); t=k.rechne('MINIMUM',k.rechne('MAXIMUM',k.rechne('DIVIDE',k.rechne('SUBTRACT',o[2],z0),z1-z0),0),1); k.l.new(k.mische(t,srgb(unten),srgb(oben)),e.inputs[0]); return m
