"""Bristle-brush engine: strokes are laid one by one on an RGBA (straight colour, coverage alpha) canvas."""
import numpy as np, numba as nb
from numba import njit

@njit(cache=True)
def _h(i,s):
    x=(i*374761393+s*668265263)&0xffffffff
    x=((x^(x>>13))*1274126177)&0xffffffff
    return ((x^(x>>16))&0xffff)/65535.0
@njit(cache=True)
def _n(x,s):
    i=int(np.floor(x)); f=x-i; f=f*f*(3-2*f)
    return _h(i,s)*(1-f)+_h(i+1,s)*f
@njit(cache=True)
def _bil(F,x,y):
    h,w=F.shape
    if x<0:x=0.
    if y<0:y=0.
    if x>w-1.001:x=w-1.001
    if y>h-1.001:y=h-1.001
    i=int(x);j=int(y);a=x-i;b=y-j
    return (F[j,i]*(1-a)+F[j,i+1]*a)*(1-b)+(F[j+1,i]*(1-a)+F[j+1,i+1]*a)*b

@njit(cache=True)
def paint(C,A,grain,px,py,pn,wid,ca,cb,opa,dry,tap,seed,brs,lift):
    """C HxWx3, A HxW ; px,py [n,m] path points, pn number of points ; wid half width; lift = tone change across bristles"""
    H,W=A.shape
    M=1700
    D=np.empty((M,M),np.float32);S=np.empty((M,M),np.float32);T=np.empty((M,M),np.float32)
    for k in range(px.shape[0]):
        m=pn[k]
        if m<2: continue
        hw=wid[k]; pad=hw+2
        x0=1e9;x1=-1e9;y0=1e9;y1=-1e9
        for i in range(m):
            x0=min(x0,px[k,i]);x1=max(x1,px[k,i]);y0=min(y0,py[k,i]);y1=max(y1,py[k,i])
        X0=max(0,int(x0-pad));Y0=max(0,int(y0-pad));X1=min(W-1,int(x1+pad)+1);Y1=min(H-1,int(y1+pad)+1)
        w_=X1-X0+1;h_=Y1-Y0+1
        if w_<=0 or h_<=0 or w_>M or h_>M: continue
        for j in range(h_):
            for i in range(w_): D[j,i]=1e9
        L=0.
        for i in range(m-1): L+=np.hypot(px[k,i+1]-px[k,i],py[k,i+1]-py[k,i])
        if L<1: continue
        s0=0.
        for q in range(m-1):
            ax=px[k,q];ay=py[k,q];dx=px[k,q+1]-ax;dy=py[k,q+1]-ay
            l=np.hypot(dx,dy)
            if l<1e-6: continue
            ux=dx/l;uy=dy/l
            bx0=max(X0,int(min(ax,ax+dx)-pad));bx1=min(X1,int(max(ax,ax+dx)+pad)+1)
            by0=max(Y0,int(min(ay,ay+dy)-pad));by1=min(Y1,int(max(ay,ay+dy)+pad)+1)
            for y in range(by0,by1+1):
                for x in range(bx0,bx1+1):
                    rx=x-ax;ry=y-ay
                    p=rx*ux+ry*uy
                    pc=min(max(p,0.),l)
                    ex=rx-pc*ux;ey=ry-pc*uy
                    d=ex*ex+ey*ey
                    if d<D[y-Y0,x-X0]:
                        D[y-Y0,x-X0]=d;S[y-Y0,x-X0]=(s0+pc)
                        T[y-Y0,x-X0]=-rx*uy+ry*ux
            s0+=l
        sd=seed[k];op=opa[k];dr=dry[k];tp=tap[k];bw=brs[k];lf=lift[k]
        for y in range(h_):
            for x in range(w_):
                d2=D[y,x]
                if d2>pad*pad: continue
                d=np.sqrt(d2);s=S[y,x]/L
                # width profile: quick press, long lift
                prof=min(1.,(s/0.16+0.10))**0.5 if s<0.16 else 1.
                if s>1-0.75*tp: 
                    u=(s-(1-0.75*tp))/(0.75*tp+1e-6); prof*=1-(0.92*tp)*u**1.5
                h=hw*prof
                t=T[y,x]
                r=d/(h+1e-6)
                # ragged edge
                rag=0.10*(_n(S[y,x]/9.+31,sd+7)-.5)*min(1.,hw/6.)
                e=(1.0+rag-r)*h+0.5
                if e<=0: continue
                if e>1.3: e=1.
                else: e=e/1.3
                tb=t/bw
                b=0.65*_n(tb+50+0.6*_n(S[y,x]/60.,sd+3),sd)+0.35*_n(tb*2.3+S[y,x]/140.+90,sd+1)
                g=grain[(Y0+y)%grain.shape[0],(X0+x)%grain.shape[1]]
                # paint runs out towards the end and on the outer bristles
                load=1.15-dr*(0.25+1.15*s*s)-dr*0.35*abs(t/(h+1e-6))**3
                v=(load+0.55*(b-.5)+0.55*(g-.5)*(0.35+dr)-0.42)/0.22
                if v<=0: continue
                if v>1: v=1.
                a=op*e*v
                if a<=0.003: continue
                m2=t/(hw+1e-6)*0.5+0.5
                m2=min(max(m2+0.5*(b-.5),0.),1.)
                ton=lf*(b-.5)
                Y=Y0+y;X=X0+x
                a0=A[Y,X];an=a+a0*(1-a)
                f=a/an
                for c in range(3):
                    col=ca[k,c]*(1-m2)+cb[k,c]*m2+ton
                    C[Y,X,c]=C[Y,X,c]*(1-f)+col*f
                A[Y,X]=an

@njit(cache=True)
def trace(x0,y0,ln,step,fx,fy,sc,M,thr,wob,seed,m):
    """follow the flow field; sc = field px per canvas px; stop where mask M<thr"""
    n=len(x0);px=np.zeros((n,m),np.float32);py=np.zeros((n,m),np.float32);pn=np.zeros(n,np.int64)
    for k in range(n):
        x=x0[k];y=y0[k];st=step[k];tot=0.;i=0
        px[k,0]=x;py[k,0]=y;i=1
        bend=(_h(k,seed)-.5)*wob[k]
        while tot<ln[k] and i<m:
            u=_bil(fx,x*sc,y*sc);v=_bil(fy,x*sc,y*sc)
            a=np.arctan2(v,u)+bend*(0.6+tot/ln[k])
            x+=np.cos(a)*st;y+=np.sin(a)*st
            px[k,i]=x;py[k,i]=y;i+=1;tot+=st
            if _bil(M,x*sc,y*sc)<thr: break
        pn[k]=i
    return px,py,pn

def noise2(h,w,cell,rng,oct=1):
    from scipy.ndimage import zoom
    out=np.zeros((h,w),np.float32);amp=1.;tot=0
    for o in range(oct):
        c=max(cell/2**o,1.01); g=rng.random((int(h/c)+4,int(w/c)+4)).astype(np.float32)
        z=zoom(g,(c),order=3 if c>2 else 1)[:h,:w]
        if z.shape!=(h,w): z=np.pad(z,((0,h-z.shape[0]),(0,w-z.shape[1])),mode='edge')
        out+=amp*z;tot+=amp;amp*=.55
    return out/tot
def paper(rng,n=1024):
    from scipy.ndimage import gaussian_filter as g
    a=rng.standard_normal((n,n))
    p=g(a,1.6,mode='wrap')*1.6*1.8+g(a[::-1],3.5,mode='wrap')*3.5*1.2+g(a.T,.8,mode='wrap')*.6
    p=(p-p.mean())/p.std()
    return np.clip(.5+.22*p,0,1).astype(np.float32)
