"""Звери с шерстью: форма из SDF -> сетка, веса, волосы (numpy), рендер в Blender Cycles. Единица = 10 см, зверь смотрит в -Y."""
import numpy as np, time, sys
from numba import njit, prange
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree
V=lambda *a:np.array(a,float)
def ss(a,b,x):
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def nrm(a): return a/(np.linalg.norm(a,axis=-1,keepdims=True)+1e-9)
def mix(a,b,t): t=np.asarray(t); return a+(np.asarray(b)-a)*(t[...,None] if np.ndim(a)>np.ndim(t) or np.ndim(b)==1 else t)
def rx(a): c,s=np.cos(a),np.sin(a); return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def ry(a): c,s=np.cos(a),np.sin(a); return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def rz(a): c,s=np.cos(a),np.sin(a); return np.array([[c,-s,0],[s,c,0],[0,0,1]])
# ---- примитивы: строка = тип, сустав, k (сглаживание), знак, 13 чисел
E=0;C=1
@njit(fastmath=True,cache=True)
def _prim(ty,q,x,y,z):
    if ty==0: # эллипсоид с поворотом: c(3) r(3) R(9)
        dx,dy,dz=x-q[0],y-q[1],z-q[2]
        a=(q[6]*dx+q[9]*dy+q[12]*dz)/q[3]; b=(q[7]*dx+q[10]*dy+q[13]*dz)/q[4]; c=(q[8]*dx+q[11]*dy+q[14]*dz)/q[5]
        k0=np.sqrt(a*a+b*b+c*c); k1=np.sqrt((a/q[3])**2+(b/q[4])**2+(c/q[5])**2)
        return k0*(k0-1)/max(k1,1e-6)
    ax,ay,az=q[0],q[1],q[2]; bx,by,bz=q[3]-ax,q[4]-ay,q[5]-az; px,py,pz=x-ax,y-ay,z-az
    t=min(1.,max(0.,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)))
    return np.sqrt((px-t*bx)**2+(py-t*by)**2+(pz-t*bz)**2)-(q[6]+(q[7]-q[6])*t)
@njit(fastmath=True,cache=True)
def _smin(a,b,k):
    h=min(1.,max(0.,.5+.5*(b-a)/k)); return b*(1-h)+a*h-k*h*(1-h)
@njit(parallel=True,fastmath=True,cache=True)
def field(P,T,J,K,G,Q,nj):
    n=P.shape[0]; D=np.empty(n); W=np.full((n,nj),9.)
    for i in prange(n):
        x,y,z=P[i,0],P[i,1],P[i,2]; d=9.
        for m in range(T.shape[0]):
            v=_prim(T[m],Q[m],x,y,z)
            if G[m]>0:
                if J[m]>=0 and v<W[i,J[m]]: W[i,J[m]]=v
                d=_smin(d,v,K[m])
            else: d=-_smin(-d,v,K[m])
        D[i]=d
    return D,W
class Body:
    def __init__(s): s.joints=[]; s.rest={}; s.par={}; s.pr=[]
    def joint(s,n,p,par=None): s.joints.append(n); s.rest[n]=np.array(p,float); s.par[n]=par
    def ell(s,j,c,r,k=.1,R=None,cut=False):
        R=np.eye(3) if R is None else R; q=np.zeros(15); q[:3]=c; q[3:6]=r; q[6:15]=R.reshape(-1)   # столбцы R — оси
        s.pr.append((0,s.joints.index(j) if j else -1,k,-1 if cut else 1,q))
    def cone(s,j,a,b,ra,rb,k=.1,cut=False):
        q=np.zeros(15); q[:3]=a; q[3:6]=b; q[6]=ra; q[7]=rb; s.pr.append((1,s.joints.index(j) if j else -1,k,-1 if cut else 1,q))
    def chain(s,j,pts,rad,k=.1):
        for i in range(len(pts)-1): s.cone(j if isinstance(j,str) else j[i],pts[i],pts[i+1],rad[i],rad[i+1],k)
    def pack(s):
        s.T=np.array([p[0] for p in s.pr]);s.J=np.array([p[1] for p in s.pr]);s.K=np.array([p[2] for p in s.pr],float);s.G=np.array([p[3] for p in s.pr],float);s.Q=np.array([p[4] for p in s.pr])
    def f(s,p): return field(np.ascontiguousarray(p,float),s.T,s.J,s.K,s.G,s.Q,len(s.joints))
    def mesh(s,lo,hi,res,extra=None,smooth=.6):
        s.pack(); lo,hi=V(*lo),V(*hi); B=8; n=(np.ceil((hi-lo)/res/B).astype(int))*B+1
        cs=[lo[i]+res*np.arange(0,n[i],B) for i in range(3)]; cen=np.stack(np.meshgrid(*[c[:-1]+res*B/2 for c in cs],indexing='ij'),-1)
        d=s.f(cen.reshape(-1,3))[0].reshape(cen.shape[:3]); D=np.repeat(np.repeat(np.repeat(np.sign(d),B,0),B,1),B,2).astype('f4')*.5
        D=np.pad(D,((0,1),)*3,mode='edge'); act=np.argwhere(np.abs(d)<res*B*1.6+.1)
        o=np.stack(np.meshgrid(*[np.arange(B+1)]*3,indexing='ij'),-1).reshape(-1,3)
        for ch in np.array_split(act,max(1,len(act)//400)):
            idx=(ch[:,None]*B+o[None]).reshape(-1,3); p=lo+idx*res; v=s.f(p)[0]
            if extra is not None: v=extra(p,v)
            D[idx[:,0],idx[:,1],idx[:,2]]=v
        D=gaussian_filter(D,smooth); v,f,_,_=marching_cubes(D,0,spacing=(res,)*3); v=v+lo
        import scipy.sparse as sp; from scipy.sparse.csgraph import connected_components
        e=np.concatenate([f[:,[0,1]],f[:,[1,2]]]); nc,l=connected_components(sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(v),)*2)); keep=l==np.bincount(l).argmax()
        idx=-np.ones(len(v),int); idx[keep]=np.arange(keep.sum()); f=idx[f[keep[f[:,0]]]]; v=v[keep]; a,b,c=[v[f[:,i]] for i in range(3)]; fn=np.cross(b-a,c-a)
        if np.einsum('ij,ij->',a,fn)<0: f=f[:,::-1]; fn=-fn
        s.v,s.fc=v,f; s.area=np.linalg.norm(fn,axis=1)/2; s.vn=nrm(np.stack([sum(np.bincount(f[:,k],fn[:,i],len(v)) for k in range(3)) for i in range(3)],1)); s.W=s.weights(v); return s
    def weights(s,p,soft=.07):
        W=s.f(p)[1]; w=np.exp(-np.maximum(W,-.05)/soft); return w/(w.sum(1,keepdims=True)+1e-12)
    # волосы: n штук; dens(cen)->плотность, flow(r,n)->направление, length(r), color(r)
    def fur(s,n,dens,flow,length,color,lift=.45,seed=0,K=5,rad=.012,clump=.33,per=40,rough=.14,tipk=.8,droop=.2):
        rng=np.random.default_rng(seed); cen=s.v[s.fc].mean(1); pr=dens(cen)*s.area; fi=rng.choice(len(s.fc),n,p=pr/pr.sum()); u=rng.random((n,2)); fl=u.sum(1)>1; u[fl]=1-u[fl]; bc=np.stack([1-u.sum(1),u[:,0],u[:,1]],1)
        mx=lambda A:np.einsum('nk,nk...->n...',bc,A[s.fc[fi]]); r=mx(s.v); N=nrm(mx(s.vn)); W=mx(s.W); d=flow(r,N); d=d-(d*N).sum(1)[:,None]*N; d=nrm(d); L=length(r)*rng.uniform(.62,1.12,n); lf=lift(r) if callable(lift) else np.full(n,lift)
        dr=nrm(d+N*lf[:,None]+rng.normal(size=r.shape)*rough); t=np.linspace(0,1,K)
        P=r[:,None]+dr[:,None]*(L[:,None]*t[None])[...,None]+(-N*lf[:,None]*.55+d*.15+V(0,0,-1)*droop)[:,None]*(L[:,None]*t[None]**2)[...,None]
        ci=rng.choice(n,max(200,n//per),replace=False); _,near=cKDTree(r[ci]).query(r); pull=(P[ci,-1][near]-P[:,-1])*clump; pl=np.linalg.norm(pull,axis=1); pull*=np.minimum(1,L*.45/(pl+1e-6))[:,None]; P+=pull[:,None]*(t[None]**1.6)[...,None]
        R=(rad(r)[:,None] if callable(rad) else rad)*(1-tipk*t**1.6)[None]*rng.uniform(.7,1.25,(n,1)); col=np.clip(color(r,rng)*rng.uniform(.82,1.14,(n,1)),.002,1)
        s.hair=dict(P=P.astype('f4'),R=R.astype('f4'),col=col.astype('f4'),W=W.astype('f4'),L=L); return s
    # поза: сустав -> (R, сдвиг) вокруг точки сустава, по дереву
    def mats(s,pose):
        M={}
        for j in s.joints:
            q=tuple(pose.get(j,())); R=q[0] if len(q)>0 else np.eye(3); o=q[1] if len(q)>1 else np.zeros(3); S=q[2] if len(q)>2 else 1.
            A=np.eye(4); c=s.rest[j]; L=R*S if np.ndim(S)==0 else R@np.diag(S); A[:3,:3]=L; A[:3,3]=c+o-L@c; M[j]=A if s.par[j] is None else M[s.par[j]]@A
        return np.stack([M[j] for j in s.joints])
    @staticmethod
    def skin(P,W,M):
        A=np.einsum('nj,jab->nab',W,M[:,:3]); return np.einsum('nab,n...b->n...a',A[:,:,:3],P)+(A[:,:,3] if P.ndim==2 else A[:,None,:,3])
# ---------- Blender ----------
import bpy
def reset(size=512,samples=48,cam=((0,-22,3.4),(0,0,2.35)),ortho=5.4,world=.55,threads=0):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'; cy=sc.cycles; cy.samples=samples; cy.use_denoising=True; cy.max_bounces=5; cy.transparent_max_bounces=12; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03
    import os; th=int(os.environ.get('THREADS','0')); sc.render.threads_mode='FIXED' if th else 'AUTO'; sc.render.threads=th or 4
    sc.render.resolution_x=sc.render.resolution_y=size; sc.render.film_transparent=True; sc.view_settings.view_transform='AgX' if True else 'Standard'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.1
    sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); sc.collection.objects.link(o); sc.camera=o; import mathutils; o.location=cam[0]; o.rotation_euler=(mathutils.Vector(cam[1])-mathutils.Vector(cam[0])).to_track_quat('-Z','Y').to_euler(); c.type='PERSP'; c.lens_unit='FOV'; d=np.linalg.norm(V(*cam[0])-V(*cam[1])); c.angle=2*np.arctan(ortho/2/d); c.clip_end=200
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(1,.97,.93,1); b.inputs[1].default_value=world
    def area(loc,to,sz,e,col=(1,1,1)):
        l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=sz; l.color=col; q=bpy.data.objects.new('l',l); q.location=loc; q.rotation_euler=(mathutils.Vector(to)-mathutils.Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(q)
    area((-7,-9,9),(0,0,2.5),4.5,1500,(1,.93,.83)); area((8,-7,4),(0,0,2.3),6,420,(1,.95,.9)); area((3,8,8),(0,0,3),4,1500,(1,.96,.9)); area((-6,7,5),(0,0,3),3,700,(.9,.95,1))
    return sc
def mat(name,build):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); out=nt.nodes.new('ShaderNodeOutputMaterial'); build(nt,out); return m
def pbr(name,col=None,attr=None,rough=.5,coat=0,sss=0,spec=.5):
    def b(nt,out):
        p=nt.nodes.new('ShaderNodeBsdfPrincipled'); nt.links.new(p.outputs[0],out.inputs[0]); p.inputs['Roughness'].default_value=rough; p.inputs['Coat Weight'].default_value=coat; p.inputs['Coat Roughness'].default_value=.05; p.inputs['Subsurface Weight'].default_value=sss; p.inputs['Subsurface Radius'].default_value=(.08,.03,.02); p.inputs['Specular IOR Level'].default_value=spec
        if attr: a=nt.nodes.new('ShaderNodeAttribute'); a.attribute_name=attr; nt.links.new(a.outputs[0],p.inputs['Base Color'])
        else: p.inputs['Base Color'].default_value=(*col,1)
    return mat(name,b)
def hairmat(rough=.42,radial=.55,coat=.0):
    def b(nt,out):
        p=nt.nodes.new('ShaderNodeBsdfHairPrincipled'); p.parametrization='COLOR'; a=nt.nodes.new('ShaderNodeAttribute'); a.attribute_name='col'; nt.links.new(a.outputs[0],p.inputs['Color']); p.inputs['Roughness'].default_value=rough; p.inputs['Radial Roughness'].default_value=radial; p.inputs['Random Roughness'].default_value=.2; nt.links.new(p.outputs[0],out.inputs[0])
    return mat('hair',b)
def addmesh(name,v,f,m,col=None,smooth=True):
    me=bpy.data.meshes.new(name); me.vertices.add(len(v)); me.vertices.foreach_set('co',np.asarray(v,'f4').ravel()); f=np.asarray(f); k=f.shape[1]; me.loops.add(f.size); me.loops.foreach_set('vertex_index',f.ravel().astype('i4')); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start',np.arange(0,f.size,k,dtype='i4')); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth',np.full(len(f),smooth))
    if col is not None: a=me.attributes.new('col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.c_[col,np.ones(len(col))].astype('f4').ravel())
    o=bpy.data.objects.new(name,me); me.materials.append(m); bpy.context.scene.collection.objects.link(o); return o
def addhair(name,P,R,col,m):
    c=bpy.data.hair_curves.new(name); n,k=P.shape[:2]; c.add_curves([k]*n); c.attributes['position'].data.foreach_set('vector',P.astype('f4').ravel()); r=c.attributes.get('radius') or c.attributes.new('radius','FLOAT','POINT'); r.data.foreach_set('value',R.astype('f4').ravel()); a=c.attributes.new('col','FLOAT_COLOR','CURVE'); a.data.foreach_set('color',np.c_[col,np.ones(n)].astype('f4').ravel())
    o=bpy.data.objects.new(name,c); c.materials.append(m); bpy.context.scene.collection.objects.link(o); return o
def uvsphere(c,r,R=np.eye(3),n=48):
    th=np.linspace(0,np.pi,n+1); ph=np.linspace(0,2*np.pi,2*n,endpoint=False); T,PH=np.meshgrid(th,ph,indexing='ij'); u=np.stack([np.sin(T)*np.cos(PH),np.sin(T)*np.sin(PH),np.cos(T)],-1).reshape(-1,3) # полюс +Z
    f=[]; m=2*n
    i=np.arange(n)[:,None]; j=np.arange(m)[None]; a=i*m+j; b=i*m+(j+1)%m; f=np.stack([a,a+m,b+m,b],-1).reshape(-1,4); return c+(u*r)@R.T,f,u
# глаз: шар с радужкой (зрачок в полюсе), сверху прозрачная роговица
def eye(c,r,R,iris,pupil=(.30,.52),edge=(.05,.03,.02),iris_r=.80,sclera=None,name='eye'):
    v,f,u=uvsphere(V(*c),r,R,64); a=np.arccos(np.clip(u[:,2],-1,1))/(np.pi/2); x,y=u[:,0],u[:,1]; rr=np.hypot(x,y); an=np.arctan2(y,x); front=u[:,2]>0
    pd=np.hypot(x/pupil[0],y/pupil[1]); ir=np.array(iris,float); fib=.5+.5*np.sin(an*37+3*np.sin(an*11))*np.sin(an*23+1.7); k=ss(1.0,1.9,pd)
    c1=ir*(.62+.55*k[:,None])*(.86+.28*fib[:,None]); inner=np.array([ir[0]*1.0,ir[1]*1.12,ir[2]*.8]); c1=mix(c1,inner*.9,ss(1.7,1.05,pd)*.35)
    col=mix(c1,np.array([.004,.004,.006]),ss(1.08,.96,pd)); ring=ss(iris_r-.12,iris_r+.02,rr); col=mix(col,np.array(edge),ring*.93); col=mix(col,np.array(sclera if sclera is not None else edge),ss(iris_r,iris_r+.06,rr)); col[~front]=edge
    addmesh(name,v,f,pbr(name+'m',attr='col',rough=.25,coat=0,spec=.3),np.clip(col,0,1))
    v2,f2,_=uvsphere(V(*c),r*1.035,R,40)
    def b(nt,out):
        g=nt.nodes.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value=.02; t=nt.nodes.new('ShaderNodeBsdfTransparent'); fr=nt.nodes.new('ShaderNodeFresnel'); fr.inputs[0].default_value=1.45; m=nt.nodes.new('ShaderNodeMixShader'); nt.links.new(fr.outputs[0],m.inputs[0]); nt.links.new(t.outputs[0],m.inputs[1]); nt.links.new(g.outputs[0],m.inputs[2]); nt.links.new(m.outputs[0],out.inputs[0])
    addmesh(name+'c',v2,f2,mat(name+'cm',b))
def render(path): bpy.context.scene.render.filepath=path; t=time.time(); bpy.ops.render.render(write_still=True); print('render',round(time.time()-t,1),'s',flush=True)
