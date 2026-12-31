"""Erzeugt glatte Karosserie-Netze aus Seitenriss, Grundriss und Vorderansicht (Meter, x nach vorn, z hoch)."""
import numpy as np
from skimage import measure
from scipy.interpolate import CubicSpline
from scipy.ndimage import gaussian_filter

def kurve(p, n=16, zu=True):
    """Catmull-Rom durch die Punkte; ein drittes Element 0 = Ecke bleibt"""
    P=[np.array(q[:2],float) for q in p]; E=[len(q)>2 and q[2]==0 for q in p]; m=len(P); out=[]
    rng=range(m if zu else m-1)
    for i in rng:
        p0,p1,p2,p3=P[(i-1)%m],P[i],P[(i+1)%m],P[(i+2)%m]
        t1=(p2-p0)*.5; t2=(p3-p1)*.5
        L=np.linalg.norm(p2-p1)
        def kap(t,a,b):
            l=np.linalg.norm(t); return t*min(1,1.0*L/(l+1e-9)) if l>0 else t
        t1=kap(t1,0,0); t2=kap(t2,0,0)
        if E[i]: t1=(p2-p1)*.6
        if E[(i+1)%m]: t2=(p2-p1)*.6
        for k in range(n):
            t=k/n; h=(2*t**3-3*t**2+1,t**3-2*t**2+t,-2*t**3+3*t**2,t**3-t**2)
            out.append(h[0]*p1+h[1]*t1+h[2]*p2+h[3]*t2)
    return np.array(out)

def sdf2(poly, U, V):
    a=poly; b=np.roll(poly,-1,0); keep=np.linalg.norm(b-a,axis=1)>1e-7; a=a[keep]; b=b[keep]
    d=np.full(U.shape,1e9); s=np.zeros(U.shape,bool)
    for (ax,ay),(bx,by) in zip(a,b):
        ex,ey=bx-ax,by-ay; wx,wy=U-ax,V-ay
        t=np.clip((wx*ex+wy*ey)/(ex*ex+ey*ey),0,1)
        d=np.minimum(d,(wx-t*ex)**2+(wy-t*ey)**2)
        c=((ay>V)!=(by>V))
        if abs(by-ay)>1e-12: s^=c&(U<(bx-ax)*(V-ay)/(by-ay)+ax)
    d=np.sqrt(d); return np.where(s,-d,d)

class Gitter:
    def __init__(s,x,y,z,h):
        s.h=h; s.x=np.arange(x[0],x[1]+h,h,dtype=np.float32); s.y=np.arange(y[0],y[1]+h,h,dtype=np.float32); s.z=np.arange(z[0],z[1]+h,h,dtype=np.float32)
    def seite(s,p): U,V=np.meshgrid(s.x,s.z,indexing='ij'); return sdf2(p,U,V).astype(np.float32)[:,None,:]
    def grund(s,p): U,V=np.meshgrid(s.x,s.y,indexing='ij'); return sdf2(p,U,V).astype(np.float32)[:,:,None]
    def vorn(s,p): U,V=np.meshgrid(s.y,s.z,indexing='ij'); return sdf2(p,U,V).astype(np.float32)[None,:,:]
    def rad(s,cx,cz,r): return (np.sqrt((s.x[:,None]-cx)**2+(s.z[None,:]-cz)**2)-r).astype(np.float32)[:,None,:]
    @property
    def Y(s): return s.y[None,:,None]
    @property
    def X(s): return s.x[:,None,None]
    @property
    def Z(s): return s.z[None,None,:]

def rund(r,*d):
    """Schnittmenge mit Rundung r"""
    m=d[0]; q=0
    for a in d[1:]: m=np.maximum(m,a)
    for a in d: q=q+np.maximum(a+r,0)**2
    return np.minimum(m,-r)+np.sqrt(q)

def weichmin(a,b,k):
    h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)

def netz(g,d,glatt=0.7):
    d=np.broadcast_to(d,(len(g.x),len(g.y),len(g.z))).astype(np.float32)
    if glatt: d=gaussian_filter(d,glatt)
    v,f,n,_=measure.marching_cubes(d,0,spacing=(g.h,)*3)
    v=v+np.array([g.x[0],g.y[0],g.z[0]])
    return v.astype(np.float32),f.astype(np.int32)

def spiegel(half):
    """halbe Umrisspunkte (u, v>=0) zu geschlossenem Umriss"""
    a=[(u,v)+tuple(r) for u,v,*r in half]
    return a+[(u,-v)+tuple(r) for u,v,*r in reversed(half) if abs(v)>1e-6]

# ------------------------------------------------------------------ E-SUV, ohne Marke
def auto(h=.012):
    g=Gitter((-.06,4.78),(-1.05,1.05),(.1,1.72),h)
    unten=kurve([(.16,.27,0),(.06,.42),(.015,.62),(.0,.80),(.045,.985),(.20,1.05),(.8,1.075),(1.6,1.07),(2.5,1.045),(3.15,1.02),(3.6,.985),(4.05,.915),(4.40,.815),(4.60,.70),(4.69,.56),(4.70,.42),(4.63,.27),(4.5,.205,0),(.35,.215,0)])
    plan=kurve(spiegel([(-.0,0),(.0,.60),(.05,.76),(.25,.875),(.8,.935),(1.6,.945),(3.2,.945),(3.9,.925),(4.3,.86),(4.55,.72),(4.68,.48),(4.71,0)]))
    fr=kurve([(.80,.2,0),(.90,.33),(.945,.52),(.95,.70),(.93,.86),(.885,1.0),(.80,1.09,0),(-.80,1.09,0),(-.885,1.0),(-.93,.86),(-.95,.70),(-.945,.52),(-.90,.33),(-.80,.2,0)])
    k=rund(.075,g.seite(unten),g.grund(plan),g.vorn(fr))
    # Schulter: leichte Hohlkehle unter der Gürtellinie, Motorhaube mit Mittelwölbung
    ay=np.abs(g.Y)
    k=k+.012*np.exp(-((g.Z-.80-.03*(g.X-2)/2.5)/.045)**2)*np.clip((ay-.75)*8,0,1)
    k=k+.016*np.exp(-((ay-.52)/.10)**2)*np.clip((g.X-3.1)*2,0,1)*np.clip((g.Z-.72)*8,0,1)
    k=k-.022*np.exp(-((ay-.74)/.12)**2)*np.clip((g.X-3.0)*2,0,1)*np.clip((g.Z-.72)*8,0,1)
    # Türflächen unten eingezogen
    k=k+.030*np.exp(-((g.Z-.46)/.10)**2)*np.clip((ay-.75)*8,0,1)*np.clip((g.X-1.45)*4,0,1)*np.clip((3.25-g.X)*4,0,1)
    for cx in (.98,3.74):
        r=g.rad(cx,.365,.405)
        # ausgestellte Radläufe
        wulst=np.exp(-((r-.02)/.055)**2)*np.clip((ay-.7)*6,0,1)*(g.Z<.95)
        k=k-.020*wulst
        k=np.maximum(k,-rund(.02,r,.56-ay+0*r))
    v,f=netz(g,k); np.savez('n_auto.npz',v=v,f=f)
    kab=kurve([(.10,.98,0),(.20,1.10),(.42,1.33),(.62,1.485),(.86,1.565),(1.3,1.612),(1.85,1.625),(2.30,1.598),(2.62,1.52),(3.0,1.335),(3.35,1.13),(3.62,.95,0)])
    kp=kurve(spiegel([(.08,0),(.10,.55),(.22,.72),(.6,.815),(1.4,.84),(2.4,.835),(2.95,.80),(3.35,.70),(3.58,.50),(3.66,0)]))
    kf=kurve([(.90,.95,0),(.845,1.08),(.765,1.28),(.675,1.46),(.565,1.585),(.40,1.64),(0,1.655),(-.40,1.64),(-.565,1.585),(-.675,1.46),(-.765,1.28),(-.845,1.08),(-.90,.95,0)])
    d=rund(.06,g.seite(kab),g.grund(kp),g.vorn(kf))
    v,f=netz(g,d); np.savez('n_kabine.npz',v=v,f=f)

# ------------------------------------------------------------------ Hubdach-Wohnwagen
def flach(name,A,H,h=.012):
    D=H-.14
    g=Gitter((-.05,A+.06),(-1.08,1.08),(.34,D+.06),h)
    s=kurve([(.06,.42,0),(.0,.62),(.0,1.2),(.02,D-.12),(.14,D-.01),(.6,D),(A-.85,D),(A-.48,D-.03),(A-.26,D-.20),(A-.08,1.22),(A,.95),(A-.02,.66),(A-.16,.42,0)])
    p=kurve([(.0,-1.015,0),(A-.10,-1.015),(A+.01,-.86),(A+.02,0),(A+.01,.86),(A-.10,1.015),(.0,1.015,0)])
    k=rund(.075,g.seite(s),g.grund(p))
    rx=A*.44; ay=np.abs(g.Y)
    k=np.maximum(k,-rund(.02,g.rad(rx,.33,.385),.70-ay+0*g.Z))
    v,fc=netz(g,k); np.savez(f'n_{name}.npz',v=v,f=fc)
    # Dachhaube
    g=Gitter((.02,A-.26),(-.98,.98),(-.02,.24),.01)
    s=kurve([(.10,.0,0),(.10,.09),(.20,.145),(.7,.165),(A-.95,.165),(A-.55,.13),(A-.36,.06),(A-.33,.0,0)])
    p=kurve([(.10,-.92,0),(A-.5,-.92),(A-.34,-.80),(A-.33,0),(A-.34,.80),(A-.5,.92),(.10,.92,0)])
    v,fc=netz(g,rund(.05,g.seite(s),g.grund(p))); np.savez(f'n_{name}_dach.npz',v=v,f=fc)

def hoch(A=4.2,H=2.59,h=.014):
    g=Gitter((-.05,A+.06),(-1.18,1.18),(.34,H+.06),h)
    s=kurve([(.06,.42,0),(.0,.6),(.0,1.4),(.0,H-.22),(.10,H-.04),(.3,H),(A-.75,H),(A-.38,H-.03),(A-.20,H-.22),(A-.08,1.7),(A,1.1),(A-.02,.6),(A-.14,.42,0)])
    p=kurve([(.0,-1.10,0),(A-.08,-1.10),(A+.01,-.95),(A+.01,0),(A+.01,.95),(A-.08,1.10),(.0,1.10,0)])
    k=rund(.06,g.seite(s),g.grund(p)); ay=np.abs(g.Y)
    k=np.maximum(k,-rund(.02,g.rad(A*.44,.33,.385),.78-ay+0*g.Z))
    v,fc=netz(g,k); np.savez('n_hoch.npz',v=v,f=fc)

if __name__=='__main__':
    import time; t=time.time()
    auto(); print('auto',time.time()-t)
    for n,A,H in (('270',2.99,1.98),('290',3.47,1.98),('320',3.64,1.98),('380',4.28,2.0),('442',4.88,2.0)): flach(n,A,H)
    hoch(); print('fertig',time.time()-t)
