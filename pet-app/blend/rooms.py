"""Комнаты-фоны: всё процедурно, рендер в Blender Cycles. python rooms.py <сцена> <day|night> <out.png> [масштаб%] [сэмплы]
Единица = 10 см, камера как у зверей: (0,-22,4.4) смотрит на (0,0,2.1); картинка 400x700, лапы на y=0.84."""
import bpy, numpy as np, sys, time, os, mathutils
V=lambda *a:np.array(a,float)
def nrm(a): return a/(np.linalg.norm(a,axis=-1,keepdims=True)+1e-9)
def ss(a,b,x): t=np.clip((np.asarray(x,float)-a)/(b-a),0,1); return t*t*(3-2*t)
RNG=np.random.default_rng(7)
# ---- камера и пересчёт «точка картинки -> мир»
CAM=V(0,-22,4.4); TGT=V(0,0,2.1); TW=5.7/np.linalg.norm(TGT-CAM); TH=TW*1.75; SH=.0525
F=nrm(TGT-CAM); UP=nrm(V(0,0,1)-F*F[2]); RT=V(1,0,0)
def ray(ix,iy): return F+RT*((ix-.5)*TW)+UP*((.5-iy)*TH+SH)
def at(ix,iy,y):  # точка картинки на плоскости глубины y
    d=ray(ix,iy); return CAM+d*((y-CAM[1])/d[1])
def gr(ix,iy,z=0): d=ray(ix,iy); return CAM+d*((z-CAM[2])/d[2])
def hw(y): return .5*TW*(np.asarray(y)+22)*1.0  # половина ширины кадра на глубине y
sc=None
def link(o): bpy.context.scene.collection.objects.link(o); return o
def setup(scale=25,samples=32,blur=.2,focus=(0,-.6,.6),expo=0.,look='AgX - Medium High Contrast'):
    global sc
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; r=sc.render; r.engine='CYCLES'; cy=sc.cycles
    cy.samples=samples; cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'; cy.max_bounces=5; cy.diffuse_bounces=3; cy.glossy_bounces=2; cy.transmission_bounces=3; cy.transparent_max_bounces=16
    cy.use_adaptive_sampling=True; cy.adaptive_threshold=.02; cy.caustics_reflective=False; cy.caustics_refractive=False; cy.sample_clamp_indirect=4
    th=int(os.environ.get('THREADS','0')); r.threads_mode='FIXED' if th else 'AUTO'; r.threads=th or 4
    r.resolution_x=1080; r.resolution_y=1890; r.resolution_percentage=scale
    sc.view_settings.view_transform='AgX'; sc.view_settings.look=look; sc.view_settings.exposure=expo
    r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGB'
    c=bpy.data.cameras.new('c'); o=link(bpy.data.objects.new('c',c)); sc.camera=o; o.location=CAM; o.rotation_euler=mathutils.Vector(F).to_track_quat('-Z','Y').to_euler()
    c.lens_unit='FOV'; c.sensor_fit='VERTICAL'; c.angle=2*np.arctan(TH/2); c.shift_y=SH/TH; c.clip_end=3000
    c.dof.use_dof=True; c.dof.focus_distance=float(np.dot(V(*focus)-CAM,F)); c.dof.aperture_fstop=c.lens*1e-3/blur
    return sc
def render(path): sc.render.filepath=path; t=time.time(); bpy.ops.render.render(write_still=True); print('render',path,round(time.time()-t,1),'s',flush=True)
# ---- ноды: короткая запись
class NT:
    def __init__(s,nt): s.nt=nt
    def n(s,ty,ins=None,**kw):
        q=s.nt.nodes.new('ShaderNode'+ty)
        for k,v in kw.items(): setattr(q,k,v)
        for k,v in (ins or {}).items(): s.set(q.inputs[k],v)
        return q
    def set(s,sock,v):
        if isinstance(v,bpy.types.NodeSocket): s.nt.links.new(v,sock)
        elif isinstance(v,bpy.types.Node): s.nt.links.new(v.outputs[0],sock)
        elif isinstance(v,(tuple,list,np.ndarray)) and len(v)==3 and sock.type=='RGBA': sock.default_value=(*v,1)
        else: sock.default_value=v
    def attr(s,name): return s.n('Attribute',attribute_name=name)
    def math(s,op,a,b=0.,c=None,clamp=False):
        q=s.n('Math',operation=op,use_clamp=clamp); s.set(q.inputs[0],a); s.set(q.inputs[1],b)
        if c is not None: s.set(q.inputs[2],c)
        return q.outputs[0]
    def mapr(s,v,a,b,c,d): return s.n('MapRange',{0:v,1:a,2:b,3:c,4:d}).outputs[0]
    def mixc(s,f,a,b,mode='MIX'):
        q=s.n('Mix',data_type='RGBA',blend_type=mode); s.set(q.inputs[0],f); s.set(q.inputs[6],a); s.set(q.inputs[7],b); return q.outputs[2]
    def noise(s,vec,scale,detail=4.,rough=.55,dist=0.): return s.n('TexNoise',{'Vector':vec,'Scale':scale,'Detail':detail,'Roughness':rough,'Distortion':dist}).outputs[0]
    def mp(s,vec,scale=(1,1,1),loc=(0,0,0),rot=(0,0,0)): return s.n('Mapping',{'Vector':vec,'Scale':scale,'Location':loc,'Rotation':rot}).outputs[0]
    def ramp(s,f,pts):
        q=s.n('ValToRGB'); s.set(q.inputs[0],f); e=q.color_ramp.elements
        while len(e)<len(pts): e.new(.5)
        for i,(p,c) in enumerate(pts): e[i].position=p; e[i].color=(*c,1)
        return q.outputs[0]
    def bump(s,h,st=.2,d=.05): return s.n('Bump',{'Height':h,'Strength':st,'Distance':d}).outputs[0]
    def geo(s): return s.n('NewGeometry').outputs['Position']
def mat(name,build):
    m=bpy.data.materials.new(name); m.use_nodes=True; m.node_tree.nodes.clear(); N=NT(m.node_tree); o=N.n('OutputMaterial'); r=build(N); N.set(o.inputs[0],r); return m
def P(N,col,rough=.5,bump=None,**k):
    d={'Base Color':col,'Roughness':rough}; d.update({a.replace('_',' '):b for a,b in k.items()})
    if bump is not None: d['Normal']=bump
    return N.n('BsdfPrincipled',d)
def pbr(name,col,rough=.5,**k): return mat(name,lambda N:P(N,col,rough,**k))
def emit(name,col,e): return mat(name,lambda N:N.n('Emission',{'Color':col,'Strength':e}))
def leafmat(name,rough=.45,trans=.35,spec=.4,tint=(1.15,1.25,.5),attr='col'):
    def b(N):
        c=N.attr(attr).outputs[0]; p=P(N,c,rough,Specular_IOR_Level=spec); t=N.n('BsdfTranslucent',{'Color':N.mixc(1.,c,tint,'MULTIPLY')}); return N.n('MixShader',{0:trans,1:p,2:t})
    return mat(name,b)
# ---- геометрия
def mesh(name,v,f,m,col=None,uvw=None,smooth=True):
    me=bpy.data.meshes.new(name); me.vertices.add(len(v)); me.vertices.foreach_set('co',np.asarray(v,'f4').ravel()); f=np.asarray(f); k=f.shape[1]; me.loops.add(f.size); me.loops.foreach_set('vertex_index',f.ravel().astype('i4')); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start',np.arange(0,f.size,k,dtype='i4')); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth',np.full(len(f),smooth))
    if col is not None: a=me.attributes.new('col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.c_[col,np.ones(len(col))].astype('f4').ravel())
    if uvw is not None: a=me.attributes.new('uvw','FLOAT_VECTOR','POINT'); a.data.foreach_set('vector',np.asarray(uvw,'f4').ravel())
    if m: me.materials.append(m)
    return link(bpy.data.objects.new(name,me))
def inst(o,loc,rot=0.,s=1.):
    q=bpy.data.objects.new(o.name,o.data); q.location=loc; q.rotation_euler=(0,0,rot); q.scale=(s,)*3 if np.ndim(s)==0 else s; return link(q)
def hair(name,Pt,R,col,m):
    c=bpy.data.hair_curves.new(name); n,k=Pt.shape[:2]; c.add_curves([k]*n); c.attributes['position'].data.foreach_set('vector',Pt.astype('f4').ravel()); r=c.attributes.get('radius') or c.attributes.new('radius','FLOAT','POINT'); r.data.foreach_set('value',R.astype('f4').ravel()); a=c.attributes.new('col','FLOAT_COLOR','CURVE'); a.data.foreach_set('color',np.c_[col,np.ones(n)].astype('f4').ravel()); c.materials.append(m); return link(bpy.data.objects.new(name,c))
def hairmat(name='hair',rough=.5,radial=.7):
    def b(N): return N.n('BsdfHairPrincipled',{'Color':N.attr('col').outputs[0],'Roughness':rough,'Radial Roughness':radial},parametrization='COLOR')
    return mat(name,b)
def box(c,s,m,bev=.03,rot=(0,0,0)):
    x=V(*s)/2; v=np.array([[i,j,k] for i in(-1,1) for j in(-1,1) for k in(-1,1)])*x; f=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]
    o=mesh('box',v,f,m,smooth=True); o.location=c; o.rotation_euler=rot
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3; b.harden_normals=True
    else: o.data.polygons.foreach_set('use_smooth',np.zeros(6,bool))
    return o
def grid(a,b):  # индексы четырёхугольников сетки a x b
    i=np.arange(a-1)[:,None]; j=np.arange(b-1)[None]; q=i*b+j; return np.stack([q,q+b,q+b+1,q+1],-1).reshape(-1,4)
def lathe(prof,m,c=(0,0,0),n=64,name='lathe',ribs=0,ra=0):
    prof=np.array(prof,float); a=np.linspace(0,2*np.pi,n+1); r=prof[:,0][:,None]*(1+ra*np.cos(a*ribs)[None]); v=np.stack([r*np.cos(a),r*np.sin(a),np.repeat(prof[:,1][:,None],n+1,1)],-1).reshape(-1,3); o=mesh(name,v,grid(len(prof),n+1)[:,::-1],m); o.location=c; return o
def tubes(paths,rads,m,col=None,name='tube',n=8,uv=False):
    vs=[];fs=[];us=[];k=0
    for p,r in zip(paths,rads):
        p=np.asarray(p,float); r=np.broadcast_to(r,len(p)); t=nrm(np.gradient(p,axis=0)); ref=V(0,1,.13) if abs(t[0][2])>.7 else V(0,0,1); a=nrm(np.cross(t,ref)); b=np.cross(t,a); th=np.linspace(0,2*np.pi,n+1)
        v=p[:,None]+r[:,None,None]*(a[:,None]*np.cos(th)[None,:,None]+b[:,None]*np.sin(th)[None,:,None]); vs.append(v.reshape(-1,3)); fs.append(grid(len(p),n+1)+k); k+=len(p)*(n+1)
        l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]; us.append(np.stack(np.broadcast_arrays(l[:,None],(th*r.mean())[None],np.full((1,1),RNG.random()*90)),-1).reshape(-1,3))
    return mesh(name,np.concatenate(vs),np.concatenate(fs),m,None if col is None else np.concatenate([np.repeat(np.asarray(c,float)[None],len(v),0) for c,v in zip(col,vs)]),np.concatenate(us))
def frame3(d,roll):  # оси: d — вдоль, s — вбок, u — нормаль
    d=nrm(d); s=np.cross(d,V(0,0,1)); bad=np.linalg.norm(s,axis=1)<1e-3; s[bad]=V(1,0,0); s=nrm(s); u=np.cross(s,d); c,sn=np.cos(roll)[:,None],np.sin(roll)[:,None]; return d,s*c+u*sn,u*c-s*sn
def leaves(name,pos,d,roll,L,W,m,col,na=7,nb=5,bend=.35,fold=.25,shape=(.75,1.),wave=0.,tipn=0):
    """листья/лепестки: сетка na x nb, изгиб вдоль, складка по жилке; col (n,3)"""
    n=len(pos); t=np.linspace(0,1,na); s=np.linspace(-1,1,nb); w=np.sin(np.pi*t**shape[0])**shape[1]; w[0]=.02+tipn*.0; w[-1]=.01 if not tipn else tipn
    D,S,U=frame3(np.asarray(d,float),np.asarray(roll,float)); L=np.broadcast_to(L,n)[:,None,None,None]; W=np.broadcast_to(W,n)[:,None,None,None]; bd=np.broadcast_to(bend,n)[:,None,None,None]
    T=t[None,:,None,None]; Q=(s[None,:]*w[:,None])[None,:,:,None]; bs=np.where(np.abs(bd)<1e-3,1e-3,bd)*2; B=np.sin(bs*T)/bs; H=-(1-np.cos(bs*T))/bs
    wv=wave*np.sin(T*17+np.sign(Q)*1.3)*np.abs(Q)*W
    v=pos[:,None,None]+D[:,None,None]*L*B+U[:,None,None]*(L*H+np.abs(Q)*W*fold+wv)+S[:,None,None]*Q*W
    f=(grid(na,nb)[None]+np.arange(n)[:,None,None]*na*nb).reshape(-1,4); c=np.repeat(np.asarray(col),na*nb,0)
    tt=np.broadcast_to(t[None,:,None],(n,na,nb)); qq=np.broadcast_to(s[None,None],(n,na,nb)); rr=np.broadcast_to(RNG.random(n)[:,None,None]*50,(n,na,nb))
    return mesh(name,v.reshape(-1,3),f,m,c,np.stack([tt,qq,rr],-1).reshape(-1,3))
def rnddir(n,up=0.): d=RNG.normal(size=(n,3)); d=nrm(d); d[:,2]+=up; return nrm(d)
def jit(c,n,h=.12,v=.2):  # разброс цвета
    c=np.asarray(c,float); return np.clip(c*(1+RNG.normal(size=(n,3))*h)*(1+RNG.normal(size=(n,1))*v),.002,.98)
def area(loc,to,sz,e,col=(1,1,1),spread=None):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=sz; l.color=col
    if spread: l.spread=np.radians(spread)
    q=link(bpy.data.objects.new('l',l)); q.location=loc; q.rotation_euler=(mathutils.Vector(to)-mathutils.Vector(loc)).to_track_quat('-Z','Y').to_euler(); q.visible_camera=False; return q
def sun(frm,e,col=(1,1,1),ang=2.):
    l=bpy.data.lights.new('s','SUN'); l.energy=e; l.color=col; l.angle=np.radians(ang); q=link(bpy.data.objects.new('s',l)); q.rotation_euler=(-mathutils.Vector(frm)).to_track_quat('-Z','Y').to_euler(); return q
def point(loc,e,col,r=.2):
    l=bpy.data.lights.new('p','POINT'); l.energy=e; l.color=col; l.shadow_soft_size=r; q=link(bpy.data.objects.new('p',l)); q.location=loc; return q
def world(build):
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes.clear(); N=NT(w.node_tree); o=N.n('OutputWorld'); N.set(o.inputs[0],build(N))
def sky(low,mid,top,e=1.,cloud=None,ccol=(1,1,1),cs=9.,thr=(.52,.72),stars=0,light=None,moon=None,seed=0.):
    """небо: видно только 0..10 градусов над горизонтом, поэтому градиент сжат"""
    def b(N):
        d=N.n('TexCoord').outputs['Generated']; z=N.n('SeparateXYZ',{0:d}).outputs[2]; c=N.ramp(N.math('MULTIPLY',z,4.),[(0,low),(.28,mid),(.75,top)])
        if cloud:
            v=N.mp(d,(cs,cs,cs*2.6),(seed,0,seed*.3)); k=N.noise(v,1.,9.,.56,.25); k2=N.noise(N.mp(v,(1,1,1),(.0,.0,.16)),1.,9.,.56,.25); m=N.mapr(k,*thr,0,1); m.node.interpolation_type='SMOOTHSTEP' if hasattr(m.node,'interpolation_type') else 'LINEAR'
            sh=N.mapr(N.math('SUBTRACT',k,k2),-.06,.06,.0,1.); cc=N.mixc(sh,tuple(np.array(ccol)*np.array([.72,.77,.86])),ccol); m=N.math('MULTIPLY',m,cloud); m=N.math('MULTIPLY',m,N.mapr(z,.0,.05,.25,1)); c=N.mixc(m,c,cc)
        if stars: 
            s=N.n('TexVoronoi',{'Vector':d,'Scale':90.}); q=N.mapr(s.outputs[0],.0,.05,1.,0.); r=N.n('SeparateXYZ',{0:s.outputs[1]}).outputs[0]; q=N.math('MULTIPLY',q,N.mapr(r,.55,1.,0.,stars)); c=N.mixc(1.,c,N.n('CombineXYZ',{0:q,1:q,2:q}).outputs[0],'ADD')
        if moon is not None:
            m=nrm(moon); dt=N.n('VectorMath',{0:d,1:m},operation='DOT_PRODUCT').outputs[1]; a=N.math('ARCCOSINE',dt); disc=N.mapr(a,.0125,.0135,1.,0.); glow=N.math('POWER',N.mapr(a,.0,.16,1.,0.),3.); mott=N.mapr(N.noise(d,140.,3.),.35,.65,.55,1.)
            c=N.mixc(1.,c,N.mixc(N.math('MULTIPLY',glow,.16),(0,0,0),(.5,.6,.9)),'ADD'); c=N.mixc(disc,c,N.mixc(mott,(.9,.85,.7),(2.4,2.3,2.)))
        cam=N.n('Background',{0:c,1:e}); lit=N.n('Background',{0:light[0],1:light[1]}) if light else cam; return N.n('MixShader',{0:N.n('LightPath').outputs['Is Camera Ray'],1:lit,2:cam})
    world(b)
# ---- повторяемые вещи
def woodmat(name,c1,c2,rough=.38,coat=.15,scale=1.,attr=True,bump=.12,knots=0.):
    def b(N):
        u=N.attr('uvw').outputs[1]; g=N.noise(N.mp(u,(.35*scale,5*scale,1)),1.6,6.,.6,.6); fine=N.noise(N.mp(u,(1.2*scale,38*scale,1)),1.5,3.,.6); w=N.n('TexWave',{'Vector':N.mp(u,(.10*scale,1.1*scale,1)),'Scale':1.6,'Distortion':7.,'Detail':3.,'Detail Scale':1.1},wave_type='BANDS',bands_direction='Y').outputs[0]
        k=N.math('ADD',N.math('MULTIPLY',g,.55),N.math('MULTIPLY',w,.3)); k=N.math('ADD',k,N.math('MULTIPLY',fine,.3)); c=N.ramp(N.mapr(k,.3,.85,0,1),[(0,c1),(.55,tuple((np.array(c1)+c2)/2)),(1,c2)])
        if attr: c=N.mixc(1.,c,N.attr('col').outputs[0],'MULTIPLY')
        return P(N,c,N.mapr(g,.3,.7,rough-.07,rough+.1),N.bump(N.math('ADD',fine,N.math('MULTIPLY',g,.5)),bump,.03),Coat_Weight=coat,Coat_Roughness=.18)
    return mat(name,b)
def boards(rects,m,z=0.,rot=0.,off=(0,0),tone=.16,name='boards',gap=.012,bev=.025,warm=.05):
    """rects: (x,y,lx,ly) — дощечки с фаской; длинная сторона = волокно"""
    R=np.array(rects,float); n=len(R); x0,y0=R[:,0]+gap,R[:,1]+gap; x1,y1=R[:,0]+R[:,2]-gap,R[:,1]+R[:,3]-gap; q=[]
    for i,zz in((0,-bev*1.2),(bev,0.)): q+=[np.stack([x0+i,y0+i,0*x0+zz],1),np.stack([x1-i,y0+i,0*x0+zz],1),np.stack([x1-i,y1-i,0*x0+zz],1),np.stack([x0+i,y1-i,0*x0+zz],1)]
    v=np.stack(q,1); f=np.array([[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]); f=(f[None]+np.arange(n)[:,None,None]*8).reshape(-1,4)
    lx=v[:,:,0]-x0[:,None]; ly=v[:,:,1]-y0[:,None]; al=R[:,2]>R[:,3]; r=RNG.random((n,2))*60; u=np.stack([np.where(al[:,None],lx,ly)+r[:,:1],np.where(al[:,None],ly,lx)+r[:,1:],np.repeat(r[:,:1]*3,8,1)],-1)
    c=np.clip(1+RNG.normal(size=(n,1))*tone,.55,1.45)*(1+RNG.normal(size=(n,1))*V(warm,0,-warm*1.5)); v=v.reshape(-1,3); cs,sn=np.cos(rot),np.sin(rot); v=np.c_[v[:,0]*cs-v[:,1]*sn+off[0],v[:,0]*sn+v[:,1]*cs+off[1],v[:,2]+z]
    return mesh(name,v,f,m,np.repeat(c,8,0),u.reshape(-1,3),smooth=False)
def rug(c,rad,n,L,col,seed=1,rough=.6,rim=0.,r=.012,curl=.5,ey=1.):
    """пушистый круглый ковёр из волос"""
    g=np.random.default_rng(seed); a=g.random(n)*2*np.pi; q=np.sqrt(g.random(n))*rad; p=np.stack([c[0]+q*np.cos(a),c[1]+q*np.sin(a)*ey,np.full(n,c[2]+.04)],1)
    nc=n//45; ci=g.choice(n,nc,replace=False); from scipy.spatial import cKDTree; _,k=cKDTree(p[ci]).query(p); lean=g.normal(size=(nc,2))*.55
    out=np.stack([np.cos(a),np.sin(a)],1)*(ss(.86,1.,q/rad)[:,None]*.9); d=np.c_[lean[k]+out+g.normal(size=(n,2))*.22,np.ones(n)]; d=nrm(d); K=6; t=np.linspace(0,1,K); l=L*g.uniform(.7,1.15,n)*(1-.35*ss(.93,1.,q/rad))
    Pt=p[:,None]+d[:,None]*(l[:,None]*t[None])[...,None]; Pt+=((p[ci][k]+nrm(np.c_[lean[k],np.ones(n)])*l[:,None]-p-d*l[:,None])*.55)[:,None]*(t**1.5)[None,:,None]
    ph=g.random(n)*6.28; w=.03*curl; Pt[...,0]+=w*np.sin(t*9+ph[:,None])*t; Pt[...,1]+=w*np.cos(t*9+ph[:,None])*t; Pt[...,2]=np.maximum(Pt[...,2],c[2]+.02)
    R=r*(1-.6*t**2)[None]*g.uniform(.7,1.2,(n,1)); C=np.asarray(col(q/rad,a,g) if callable(col) else np.tile(col,(n,1)),float)*g.uniform(.85,1.1,(n,1))*g.uniform(.9,1.08,nc)[k][:,None]
    b=pbr('rugbase',tuple(np.clip(C.mean(0)*.6,0,1)),.95); lathe([[0,.05],[rad*.97,.05],[rad*.985,.0]],b,c,96); hair('rug',Pt,R,np.clip(C,0,.97),hairmat('rugh',rough,.8))
def tree(name,h,crown,nl,lm,cols,bark,ls=.55,trunk=.5,seed=0,blobs=14,flat=.8,y0=.45):
    """дерево из ствола, веток и настоящих листиков-ромбов; для размытого фона"""
    g=np.random.default_rng(seed); bc=nrm(g.normal(size=(blobs,3)))*V(1,1,flat)*crown*g.uniform(.35,.8,(blobs,1)); bc[:,2]+=h; br=crown*g.uniform(.32,.52,blobs)
    paths=[np.stack([g.normal()*.02*h*np.linspace(0,1,6)**2+np.sin(np.linspace(0,3,6)+seed)*.02*h,np.zeros(6),np.linspace(-.2,h*.95,6)],1)]; rads=[np.linspace(trunk,trunk*.45,6)]
    for b in bc: s=V(0,0,h*g.uniform(y0,.8)); t=np.linspace(0,1,6)[:,None]; paths.append(s+(b-s)*t+V(0,0,-1)*crown*.12*np.sin(np.pi*t)); rads.append(np.linspace(trunk*.35,trunk*.06,6))
    T=tubes(paths,rads,bark,name=name+'t'); k=g.choice(blobs,nl,p=br**2/(br**2).sum()); d=nrm(g.normal(size=(nl,3))); p=bc[k]+d*br[k][:,None]*(.35+.75*g.random((nl,1))**.6+.12*g.normal(size=(nl,1)))*V(1,1,.8); q=nrm(d*.6+g.normal(size=(nl,3))*.7+V(0,0,.25)); a=nrm(np.cross(q,g.normal(size=(nl,3)))); b=np.cross(q,a); s=ls*g.uniform(.6,1.2,(nl,1))
    v=np.stack([p-a*s,p+b*s*.55,p+a*s,p-b*s*.55],1).reshape(-1,3); c=np.asarray(cols)[g.integers(0,len(cols),nl)]*g.uniform(.7,1.25,(nl,1)); f=np.arange(nl*4).reshape(-1,4)
    return T,mesh(name,v,f,lm,np.repeat(np.clip(c,.003,.97),4,0),smooth=False)
def put(tr,loc,rot=0.,s=1.):
    for o in tr: inst(o,loc,rot,s)
def hide(tr): 
    for o in tr: o.location=(0,-500,-500)
def grass(n,y0,y1,h,cols,m,hf=None,zf=None,w=.03,near=1.35,seed=3,side=1.25):
    """травинки: полоска из 4 колен, гуще вблизи"""
    g=np.random.default_rng(seed); u=g.random(n); a,b=(y0+22)**(1-near),(y1+22)**(1-near); y=(a+(b-a)*u)**(1/(1-near))-22; x=(g.random(n)*2-1)*hw(y)*side; p=np.stack([x,y,zf(x,y) if zf else 0*x],1)
    tuft=np.sin(x*2.1+np.sin(y*1.3)*2)*np.cos(y*1.7+np.sin(x*1.1)*2); H=h*g.uniform(.5,1.2,n)*(1+.22*tuft)*(hf(x,y) if hf else 1.); an=g.random(n)*2*np.pi+tuft; ln=np.abs(g.normal(size=n))*.45+.1; dx,dy=np.cos(an),np.sin(an); K=4; t=np.linspace(0,1,K)
    f=g.random(n)*np.pi; wx,wy=np.cos(f),np.sin(f)*.6; dist=(y+22)/22; W=w*g.uniform(.7,1.3,n)*dist**.7; wd=np.array([1,.95,.7,.08])
    c=np.stack([p[:,None,0]+(dx*ln*H)[:,None]*t**1.8,p[:,None,1]+(dy*ln*H)[:,None]*t**1.8,p[:,None,2]-.02+H[:,None]*(t-.28*np.minimum(ln,1.2)[:,None]*t**2.2)],-1); o=np.stack([wx,wy,0*wx],1)[:,None]*(W[:,None]*wd)[...,None]; v=np.stack([c-o,c+o],2).reshape(-1,3)
    i=np.arange(K-1)*2; q=np.stack([i,i+1,i+3,i+2],1); F_=(q[None]+np.arange(n)[:,None,None]*K*2).reshape(-1,4); pal=np.asarray(cols)[g.integers(0,len(cols),n)]*g.uniform(.75,1.25,(n,1))*(1+.12*tuft)[:,None]; sh=np.array([.45,.8,1.05,1.2]); C=(pal[:,None,None]*np.repeat(sh[None,:,None],2,2)[...,None]).reshape(-1,3)
    return mesh('grass',v,F_,m,np.clip(C,.002,.95))
def ground(col,y0=-9,y1=140,rough=.95,zf=None,m=None,nx=160,ny=260,name='ground',wide=1.6):
    y=np.linspace(0,1,ny)**2.2*(y1-y0)+y0; x=np.linspace(-1,1,nx); Y,X=np.meshgrid(y,x,indexing='ij'); X=X*hw(Y)*wide+0; Z=zf(X,Y) if zf else 0*X; return mesh(name,np.stack([X,Y,Z],-1).reshape(-1,3),grid(ny,nx)[:,::-1],m or pbr('gr',col,rough))
def flowers(p,h,col,pet=5,pl=.16,pw=.07,cen=(.8,.45,.03),cup=.35,stem=(.06,.14,.03),cr=.05,name='fl'):
    """цветы: лепестки по кругу, серединка, стебель с листиками"""
    n=len(p); H=h*RNG.uniform(.7,1.2,n); ln=RNG.normal(size=(n,2))*.12; tip=p+np.c_[ln*H[:,None],H]; ax=nrm(np.c_[ln*1.5+RNG.normal(size=(n,2))*.25+V(0,-.45),np.ones(n)]); t=np.linspace(0,1,5)
    tubes([p[i]+(tip[i]-p[i])*np.c_[t**1.4,t**1.4,t] for i in range(n)],[.016]*n,pbr(name+'s',stem,.6),n=5,name=name+'stem')
    D,S,U=frame3(ax,np.zeros(n)); an=np.arange(pet)/pet*2*np.pi; off=RNG.random(n)*6; A=an[None]+off[:,None]; r=S[:,None]*np.cos(A)[...,None]+U[:,None]*np.sin(A)[...,None]; dr=nrm(r+D[:,None]*cup); pos=np.repeat(tip[:,None],pet,1)+r*cr*.6
    d,s,u=dr.reshape(-1,3),None,None; N_=n*pet; dd=nrm(d); side=nrm(np.cross(np.repeat(D,pet,0),dd)); up=np.cross(dd,side); T=np.linspace(0,1,6); Q=np.linspace(-1,1,3); w=np.sin(np.pi*(T*.86+.08)**.8)*pw; v=pos.reshape(-1,3)[:,None,None]+dd[:,None,None]*(T*pl)[None,:,None,None]-np.repeat(D,pet,0)[:,None,None]*(T**2*pl*.35)[None,:,None,None]*.6+side[:,None,None]*(Q[None]*w[:,None])[None,...,None]+up[:,None,None]*(np.abs(Q)[None]*w[:,None]*.25)[None,...,None]
    C=np.repeat(np.repeat(jit(col,n,.05,.08),pet,0)[:,None],18,1); C=C*(np.repeat(np.linspace(.8,1.05,6),3)[None,:,None]); mesh(name,v.reshape(-1,3),(grid(6,3)[None]+np.arange(N_)[:,None,None]*18).reshape(-1,4),leafmat(name+'m',.6,.3,.2,(1,1,1)),np.clip(C.reshape(-1,3),0,.95))
    th=np.linspace(0,np.pi/2,5); ph=np.linspace(0,2*np.pi,9); cv=(np.sin(th)[:,None,None]*(np.cos(ph)[None,:,None]*S[:,None,None]+np.sin(ph)[None,:,None]*U[:,None,None])+np.cos(th)[:,None,None]*D[:,None,None]*.7)*cr*1.15+tip[:,None,None]; mesh(name+'c',cv.reshape(-1,3),(grid(5,9)[None]+np.arange(n)[:,None,None]*45).reshape(-1,4),mat(name+'cm',lambda N:P(N,cen,.8,N.bump(N.noise(N.geo(),90.),.8,.02))))
def wallholes(y,x0,x1,z0,z1,h,m,uv=None):  # стена с окном h=(xa,xb,za,zb)
    xa,xb,za,zb=h
    for a,b,c,d in((x0,xa,z0,z1),(xb,x1,z0,z1),(xa,xb,z0,za),(xa,xb,zb,z1)):
        if b>a and d>c: mesh('wall',[[a,y,c],[b,y,c],[b,y,d],[a,y,d]],[[0,1,2,3]],m)
def curtain(x0,x1,y,z0,z1,m,folds=7,amp=.22,seed=0,gather=0.,flare=.0):
    g=np.random.default_rng(seed); nx,nz=folds*24,60; u=np.linspace(0,1,nx); t=np.linspace(0,1,nz); U,T=np.meshgrid(u,t); ph=U*folds*2*np.pi+.9*np.sin(U*9+seed)+.35*np.sin(T*2.4+U*5); A=amp*(.55+.45*np.sin(U*7+seed*2)**2)*(1+.35*(1-T)); xm=(x0+x1)/2; k=1-gather*np.exp(-((T-.42)/.16)**2)+flare*(1-T); X=xm+(x0+(x1-x0)*U-xm)*k+.35*A*np.sin(2*ph); Y=y+A*np.sin(ph)+.03*np.sin(ph*3+T*9)
    return mesh('curtain',np.stack([X,Y,z0+(z1-z0)*T],-1).reshape(-1,3),grid(nz,nx),m)
def cloth(name,col,trans=.4,transp=0.,weave=22.):
    def b(N):
        g=N.geo(); w=N.math('ADD',N.n('TexWave',{'Vector':g,'Scale':weave,'Distortion':.6},bands_direction='X').outputs[0],N.n('TexWave',{'Vector':g,'Scale':weave,'Distortion':.6},bands_direction='Z').outputs[0]); p=P(N,col,.9,N.bump(w,.12,.01),Sheen_Weight=.2); s=N.n('MixShader',{0:trans,1:p,2:N.n('BsdfTranslucent',{'Color':col})})
        return N.n('MixShader',{0:transp,1:s,2:N.n('BsdfTransparent')}) if transp else s
    return mat(name,b)
def plant(c,h,n,L,W,seed=0,cols=((.035,.11,.03),(.05,.15,.035),(.025,.085,.03)),spread=1.,m=None):
    """комнатный куст: дуги-черенки и крупные листья"""
    g=np.random.default_rng(seed); ps=[];d=[];pa=[];c=V(*c)
    for i in range(n):
        a=i*2.4+g.normal()*.3; q=(i+.5)/n; e=.15+1.05*q; hh=h*(1.05-.62*q)*g.uniform(.85,1.1); r=spread*h*.42*np.sin(e)*g.uniform(.8,1.15); t=np.linspace(0,1,8)[:,None]; o=V(np.cos(a),np.sin(a),0); p=c+o*(.12+r*t**1.6)+V(0,0,1)*hh*(t-.18*q*t**3); pa.append(p); ps.append(p[-1]); d.append(nrm(p[-1]-p[-2]+o*.5+V(0,0,-.25+.2*g.normal())))
    tubes(pa,[np.linspace(.035,.018,8)]*n,pbr('stem',(.07,.14,.04),.5),n=6)
    def b(N):
        u=N.n('SeparateXYZ',{0:N.attr('uvw').outputs[1]}); t,q=u.outputs[0],N.math('ABSOLUTE',u.outputs[1]); v=N.math('ABSOLUTE',N.math('SINE',N.math('MULTIPLY',N.math('SUBTRACT',t,N.math('MULTIPLY',q,.22)),26.))); vein=N.math('MAXIMUM',N.mapr(v,.0,.16,1,0),N.mapr(q,.0,.06,1.,0)); c0=N.attr('col').outputs[0]; col=N.mixc(N.math('MULTIPLY',vein,.35),c0,(.16,.27,.08)); bp=N.bump(vein,-.35,.03)
        return N.n('MixShader',{0:.22,1:P(N,col,.28,bp,Specular_IOR_Level=.5),2:N.n('BsdfTranslucent',{'Color':N.mixc(1.,col,(1.6,2.,.6),'MULTIPLY')})})
    leaves('leaf',np.array(ps),np.array(d),g.normal(size=n)*.35,L*g.uniform(.75,1.15,n),W*g.uniform(.8,1.1,n),m or mat('leafp',b),np.asarray(cols)[g.integers(0,len(cols),n)]*g.uniform(.8,1.3,(n,1)),na=14,nb=9,bend=g.uniform(.25,.75,n),fold=.22,shape=(.62,.8),wave=.05)
# ================= СЦЕНЫ =================
WY=15.
def window(x0,x1,z0,z1,y,fm,depth=.7,bars=(1,2),w=.26,sill=True,wall=None,refl=.8):
    if wall:  # откосы
        for a in((x0,x0),(x1,x1)): mesh('rev',[[a[0],y,z0],[a[0],y+depth,z0],[a[0],y+depth,z1],[a[0],y,z1]],[[0,1,2,3]],wall)
        mesh('rev',[[x0,y,z0],[x1,y,z0],[x1,y+depth,z0],[x0,y+depth,z0]],[[0,1,2,3]],wall)
    ym=y+depth*.75; cx,cz=(x0+x1)/2,(z0+z1)/2
    for x in(x0+w/2,x1-w/2): box((x,ym,cz),(w,.3,z1-z0),fm)
    for z in(z0+w/2,z1-w/2): box((cx,ym+.002,z),(x1-x0-.02,.3,w),fm)
    for i in range(1,bars[0]+1): box((x0+(x1-x0)*i/(bars[0]+1),ym+.004,cz),(w*.8,.24,z1-z0-.1),fm)
    for i in range(1,bars[1]+1): box((cx,ym+.006,z0+(z1-z0)*i/(bars[1]+1)),(x1-x0-.1,.18,w*.5),fm,.02)
    if sill: box((cx,y-.12,z0-.09),(x1-x0+.5,1.1,.2),fm,.05)
    def gl(N): return N.n('MixShader',{0:N.math('MULTIPLY',N.n('Fresnel').outputs[0],refl),1:N.n('BsdfTransparent'),2:N.n('BsdfGlossy',{'Roughness':.02})})
    mesh('glass',[[x0,ym,z0],[x1,ym,z0],[x1,ym,z1],[x0,ym,z1]],[[0,1,2,3]],mat('glass',gl))
def lamp(c,on,shade=(.8,.68,.5),s=1.):
    c=V(*c); lathe([[0,0],[.42,0],[.46,.05],[.44,.1],[.2,.2],[.3,.45],[.42,.75],[.36,1.05],[.14,1.25],[.07,1.35],[.07,1.7],[0,1.7]],mat('ceram',lambda N:P(N,(.34,.42,.4),.22,N.bump(N.noise(N.geo(),6.),.15,.05),Coat_Weight=.5)),c,48).scale=(s,)*3
    def b(N):
        col=shade; g=N.geo(); w=N.noise(N.mp(g,(30,30,4)),1.,2.); p=N.n('MixShader',{0:.5,1:P(N,col,.9,N.bump(w,.2,.02)),2:N.n('BsdfTranslucent',{'Color':col})})
        if not on: return p
        z=N.n('SeparateXYZ',{0:N.n('TexCoord').outputs['Object']}).outputs[2]; e=N.mapr(N.math('ABSOLUTE',N.math('SUBTRACT',z,2.0)),0.,.75,1.,.35); return N.n('AddShader',{0:p,1:N.n('Emission',{'Color':(1,.47,.15),'Strength':N.math('MULTIPLY',e,1.5)})})
    lathe([[.78,1.45],[.52,2.65]],mat('shade',b),c,64).scale=(s,)*3; lathe([[.79,1.43],[.8,1.46],[.79,1.5]],pbr('trim',(.5,.38,.22),.6),c,64).scale=(s,)*3
    if on: point(c+V(0,0,2.75*s),210,(1,.56,.24),.35); point(c+V(0,-.1,1.35*s),110,(1,.56,.24),.35)
def outside(day,snow=False):
    """что видно за окном: небо и размытые деревья"""
    bk=pbr('bark',(.09,.065,.045),.9)
    if snow:
        m=pbr('snow',(.86,.9,.96),.7); ground(None,16,160,zf=lambda x,y:-1.5+.5*np.sin(x*.2)*np.cos(y*.13),m=m,name='snowg')
        f=[fir('fout%d'%i,9,3.,9000,snow=.65,seed=i) for i in range(2)]
        for i,(ix,y,s) in enumerate([(.06,52,1.25),(.2,75,1.5),(.33,60,1.1),(.42,90,1.7),(.13,105,2.1),(.29,120,2.3),(-.02,80,1.6),(.5,110,2.)]):
            for o in f[i%2]: inst(o,(at(ix,.5,y)[0],y,-2.),i*1.3,s)
        for q in f: hide(q)
    else:
        lm=leafmat('lout',.4,.45); t=[tree('tout%d'%i,9,5.5,26000,lm,((.10,.2,.03),(.16,.26,.05),(.07,.15,.03)),bk,.42,.5,i) for i in range(2)]
        for i,(ix,y,s) in enumerate([(.0,48,.9),(.3,64,1.05),(.17,95,1.4),(.45,90,1.3),(.55,60,.9)]): put(t[i%2],(at(ix,.5,y)[0],y,-6.),i*1.9,s)
        for q in t: hide(q)
        ground((.09,.16,.03),17,200,zf=lambda x,y:0*x-6)
def cozy(day):
    setup(blur=.2,expo=.35 if day else .35)
    wc=(.68,.56,.43)
    def wall(N):
        g=N.geo(); a=N.noise(g,.35,3.); b=N.noise(g,9.,6.,.6); c=N.mixc(N.mapr(a,.3,.7,0,1),wc,tuple(np.array(wc)*V(.92,.90,.87))); return P(N,c,.88,N.bump(N.math('ADD',b,N.math('MULTIPLY',N.noise(g,1.7,4.),1.6)),.22,.05),Specular_IOR_Level=.25)
    wm=mat('plaster',wall); x0,x1,z0,z1=-7.6,-1.15,2.3,14.; wallholes(WY,-16,16,0,18,(x0,x1,z0,z1),wm); fm=pbr('paint',(.78,.75,.7),.32)
    window(x0,x1,z0,z1,WY,fm,.8,(1,1),.3,wall=wm)
    mesh('side',[[16,-30,0],[16,WY,0],[16,WY,18],[16,-30,18]],[[0,1,2,3]],wm)  # слева окно за кадром: солнечный узор на стене
    for a,b,c,d in((-30,3.4,0,18),(9.6,WY,0,18),(3.4,9.6,0,7.6),(3.4,9.6,16.4,18),(6.35,6.65,7.6,16.4),(3.4,9.6,11.9,12.2)): mesh('side',[[-16,a,c],[-16,b,c],[-16,b,d],[-16,a,d]],[[0,1,2,3]],wm)
    mesh('ceil',[[-16,-30,18],[16,-30,18],[16,WY,18],[-16,WY,18]],[[0,1,2,3]],pbr('ceil',(.8,.78,.74),.9))
    box((0,WY-.09,.5),(32,.18,1.),fm,.06); box((0,WY-.16,.1),(32,.3,.2),fm,.06)
    # паркет ёлочкой
    w,k=.68,5; R=[]
    for i in range(-32,33):
        for j in range(-32,33):
            if (i-j)%(2*k)==0: R.append((i*w,j*w,k*w,w))
            if (i-j)%(2*k)==2*k-1: R.append((i*w,j*w,w,k*w))
    boards(R,woodmat('oak',(.17,.078,.03),(.46,.265,.125),.34,.25),0,np.pi/4,(.3,3),tone=.13); mesh('sub',[[-30,-30,-.03],[30,-30,-.03],[30,WY,-.03],[-30,WY,-.03]],[[0,1,2,3]],pbr('sub',(.04,.02,.01),.9))
    def rc(q,a,g): c=np.tile(V(.66,.60,.50),(len(q),1)); s=((q>.74)&(q<.80))[:,None]; return np.where(s,V(.30,.42,.40),c)
    rug((0,.3,0),2.85,260000,.42,rc,r=.012)
    # шторы: тюль и плотная
    zt=15.; sh=cloth('tulle',(.93,.90,.85),.55,.42,30.); curtain(-7.8,-3.2,WY-.75,.12,zt,sh,9,.2,2)
    curtain(-1.75,-.35,WY-.8,.1,zt,cloth('linen',(.50,.33,.21),.18,0,16.),4,.24,5,flare=.12); curtain(-7.2,-4.1,WY-1.,.1,zt,cloth('linen2',(.50,.33,.21),.18,0,16.),5,.24,8,flare=.1)
    # табурет с лампой слева, растение справа
    p=gr(.135,.725); wo=woodmat('walnut',(.09,.04,.018),(.24,.12,.055),.35,.2,1.4,attr=False)
    def tab(c,r,h):
        o=lathe([[0,h-.2],[r-.04,h-.2],[r,h-.16],[r,h-.05],[r-.05,h],[0,h]],wo,c,64); a=o.data.attributes.new('uvw','FLOAT_VECTOR','POINT'); co=np.empty(len(o.data.vertices)*3,'f4'); o.data.vertices.foreach_get('co',co); a.data.foreach_set('vector',co)
        tubes([np.array([c+V(np.cos(q)*r*.62,np.sin(q)*r*.62,h-.15),c+V(np.cos(q)*r*.8,np.sin(q)*r*.8,h*.5),c+V(np.cos(q)*r*.98,np.sin(q)*r*.98,0)]) for q in np.arange(3)*2.094+.5],[V(.1,.09,.06)]*3,wo,n=12)
    tab(p,1.05,1.75); lamp(p+V(0,0,1.75),not day,s=.92)
    q=gr(.905,.715); pot=mat('pot',lambda N:P(N,(.62,.55,.47),.55,N.bump(N.n('TexWave',{'Vector':N.geo(),'Scale':2.2,'Distortion':1.2},bands_direction='Z').outputs[0],.25,.06))); lathe([[0,0],[.72,0],[.8,.06],[.98,1.3],[1.0,1.55],[.93,1.6],[.88,1.5],[.86,1.3],[0,1.3]],pot,q); lathe([[0,1.38],[.88,1.36]],mat('soil',lambda N:P(N,(.035,.022,.014),.95,N.bump(N.noise(N.geo(),14.),1.,.2))),q)
    plant(q+V(0,0,1.3),2.15,32,1.12,.40,4,spread=1.35)
    outside(day)
    if day:
        sky((.95,.93,.88),(.75,.85,.97),(.45,.65,.95),1.5,light=((.8,.88,1.),1.1)); sun((-.8,-.33,.33),3.4,(1,.80,.55),2.2)
        area((-9,-13,14),(0,4,1),6,2900,(1,.9,.78)); area((9,-14,8),(0,4,2),9,700,(1,.92,.84)); area((-4.5,WY+1.2,8),(-1,0,1),6,900,(1,.95,.88)); area((-14,3,11),(6,15,5),4,900,(1,.82,.58))
    else:
        sky((.03,.05,.12),(.015,.03,.09),(.008,.015,.05),1.,light=((.12,.2,.5),.25)); area((-4.5,WY+1.2,9),(-1,0,1),6,130,(.35,.5,1.)); area((-9,-13,14),(0,2,1),6,1250,(1,.72,.47)); area((9,-14,8),(0,4,2),9,170,(.65,.7,1.))
GC=((.10,.17,.028),(.135,.205,.036),(.075,.135,.025),(.18,.22,.055),(.24,.22,.09))
def skylights(day,warm=(1,.88,.70),e=4.5,frm=(-.66,-.5,.6)):
    if day: sun(frm,e,warm,1.5)
    else: sun((-.5,-.55,.7),.75,(.66,.77,1.),3.); area((-8,-13,10),(0,0,1),6,1300,(1,.74,.5))
def garden(day):
    setup(blur=.3,expo=.25 if day else .55)
    zf=lambda x,y:.12*np.sin(x*.35+1)*np.sin(y*.28)*ss(2,10,np.hypot(x,y))+ss(20,60,y)*-.8
    ground((.045,.075,.018),zf=zf); calm=lambda x,y:.55+.75*ss(2.2,6.5,np.hypot(x*1.1,y*.55))+.5*ss(13,16.5,y)
    grass(210000,-8.5,19,.62,GC,leafmat('grassm',.42,.4,.35,(1.2,1.2,.45)),calm,zf,.026)
    # забор из старых досок
    fw=woodmat('fence',(.085,.052,.028),(.30,.195,.11),.75,0,1.,True,.35); g=np.random.default_rng(5); y=17.; x=-7.2; i=0
    while x<7.5:
        w=g.uniform(.98,1.12); h=3.9+g.normal()*.07; v=[];ch=.32
        pr=np.array([[0,-.3],[w,-.3],[w,h-ch],[w-ch,h],[ch,h],[0,h-ch]]); 
        a=np.c_[pr[:,0]+x,np.full(6,y),pr[:,1]]; b=a+V(0,.16,0); v=np.r_[a,b]; f=[[0,1,2,3],[0,3,4,5],[6,9,8,7],[6,11,10,9]]+[[k,k+6,(k+1)%6+6,(k+1)%6] for k in range(6)]
        r=g.random(3)*50; c=np.tile(np.clip(1+g.normal()*.16,.6,1.4)*V(1,1+g.normal()*.03,1+g.normal()*.05),(12,1)); o=mesh('pl',v,f,fw,c,np.stack([v[:,2]+r[0],v[:,0]-x+v[:,1]-y+r[1],np.full(12,r[2])],1),smooth=False); b=o.modifiers.new('b','BEVEL'); b.width=.03; b.segments=2; o.rotation_euler=(0,g.normal()*.004,0); x+=w+.13
    for z in(.95,2.9): L=np.linspace(-8,8,2); o=box((0,y+.26,z),(17,.2,.42),fw,.03); 
    # кусты, деревья
    lm=leafmat('leafg',.38,.45,.5); bk=pbr('bark',(.11,.08,.055),.9); T=[tree('t%d'%k,9,6,30000,lm,pal,bk,.42,.5,k,26) for k,pal in enumerate((((.09,.19,.025),(.15,.27,.04),(.06,.13,.02)),((.16,.25,.04),(.24,.32,.06),(.11,.19,.03)),((.05,.12,.03),(.08,.17,.04),(.04,.09,.025))))]
    for k,(ix,yy,s,z) in enumerate([(-.02,62,.95,-3),(.13,95,1.25,-4),(1.02,56,.8,-3),(.90,92,1.15,-5),(.32,130,1.3,-5),(.52,150,1.35,-6),(.72,135,1.2,-6),(.22,75,.7,-4),(.82,70,.62,-3.5)]): put(T[(k*2+k//3)%3],(at(ix,.5,yy)[0],yy,z),k*1.7,s)
    H=tree('bush',0,2.6,16000,lm,((.07,.16,.025),(.12,.22,.035)),bk,.2,.1,11,20,.8)
    for k,(xx,s) in enumerate([(-8,1.2),(-5.,.95),(5.6,1.),(8.6,1.3),(-1.8,.8),(2.2,.75)]): put(H,(xx,21+k%2*2,2.4),k*2.1,s)
    for q in T+[H]: hide(q)
    # цветы по краям
    g=np.random.default_rng(9)
    def bed(n,ix0,ix1,y0,y1): yy=g.uniform(y0,y1,n); ix=g.uniform(ix0,ix1,n); xx=(ix-.5)*2*hw(yy); return np.stack([xx,yy,zf(xx,yy)],1)
    L=np.r_[bed(26,-.04,.15,9,16),bed(22,.86,1.04,8,16),bed(16,.15,.85,15.2,16.4)]; flowers(L,1.25,(.86,.84,.80),12,.26,.052,(.75,.40,.02),.12,name='dais',cr=.09)
    flowers(np.r_[bed(20,-.04,.13,10,16.4),bed(24,.88,1.04,9,16.4)],1.55,(.80,.16,.26),6,.25,.13,(.55,.35,.05),.9,name='pink')
    flowers(np.r_[bed(26,-.03,.17,6,15),bed(18,.84,1.03,5,15)],.85,(.36,.24,.78),5,.17,.09,(.8,.6,.1),.4,name='viol')
    B=np.r_[bed(5,.0,.12,-4.6,0),bed(6,.88,1.,-4.6,2),bed(8,.03,.97,3,9)]; flowers(B,.5,(.88,.87,.84),13,.17,.03,(.78,.45,.02),.1,name='small',cr=.06)
    if day:
        sky((.88,.92,.95),(.46,.68,.95),(.20,.45,.88),1.25,cloud=1.,cs=7,thr=(.46,.66),light=((.62,.78,1.),.95),seed=1.7); skylights(1); area((-8,-14,11),(0,0,1),6,900,(1,.9,.75))
    else:
        sky((.10,.14,.27),(.03,.05,.14),(.012,.022,.075),1.,cloud=.12,ccol=(.2,.25,.4),light=((.18,.28,.6),.45),stars=2.5,seed=3.1); skylights(0)
        # гирлянда на заборе
        t=np.linspace(-6.5,6.5,121); z=3.75-.55*np.abs(np.sin((t+.3)*np.pi/4.2)); tubes([np.stack([t,0*t+16.8,z],1)],[.025],pbr('wire',(.02,.02,.02),.6)); bulbs([V(a,16.75,b-.1) for a,b in zip(t[::7],z[::7])],.11,9.,45)
def bulbs(ps,r,e,watt=0,col=(1,.55,.2)):
    m=emit('bulb',col,e); s=lathe([[.001,-1.25],[.55,-1.05],[.95,-.45],[1.,.1],[.7,.7],[.35,1.05],[.001,1.1]],m,(0,0,-999),14); s.scale=(r,)*3
    for p in ps:
        q=inst(s,p,0,r)
        if watt: point(V(*p)+V(0,-r*1.6,0),watt,col,r)
def fir(name,h,r,n,snow=0.,seed=0,cols=((.035,.10,.035),(.05,.13,.045),(.025,.075,.03)),nl=.24,w=.016):
    """ёлка: мутовки веток, на них хвоинки-волоски"""
    g=np.random.default_rng(seed); br=[]; z=.07*h
    while z<h*.985:
        q=1-z/h; k=int(5+9*q); a0=g.random()*6.28
        for i in range(k): a=a0+i*6.283/k+g.normal()*.16; br.append((z+g.normal()*.03*h*q,a,r*(q**.85)*g.uniform(.78,1.12)+.05*r,g.normal()*.08))
        z+=h*(.03+.045*q)
    B=np.array(br); K=len(B); pw=B[:,2]**1.6; k=g.choice(K,n,p=pw/pw.sum()); t=g.random(n)**.75; L=B[k,2]; a=B[k,1]; fan=g.choice([-1,-.75,-.5,-.25,0,0,.25,.5,.75,1],n)*(1-t)*.42*L; o=np.stack([np.cos(a),np.sin(a),0*a],1); sd=np.stack([-np.sin(a),np.cos(a),0*a],1)
    al=t*L; dz=lambda u,l:(.10*u/l-.42*(u/l)**1.6+.16*(u/l)**4)*l
    p=o*(al+np.abs(fan)*.5)[:,None]+sd*fan[:,None]; p[:,2]=B[k,0]+dz(np.minimum(al+np.abs(fan)*.4,L),L)-np.abs(fan)*.12; tw=nrm(o+sd*(np.sign(fan)*(np.abs(fan)>.01)*.8)[:,None]+V(0,0,-.2)); nd=nrm(tw*.75+nrm(g.normal(size=(n,3)))*.75+V(0,0,.12)); ln=nl*g.uniform(.7,1.2,n)*(h/4.)**.5
    Pt=np.stack([p,p+nd*ln[:,None]*.5,p+nd*ln[:,None]-V(0,0,.05)*ln[:,None]],1); C=np.asarray(cols)[g.integers(0,len(cols),n)]*g.uniform(.7,1.4,(n,1))*(.55+.6*t)[:,None]
    if snow: m=(nd[:,2]>.15)&(g.random(n)<snow*1.3); C[m]=V(.85,.89,.95)*g.uniform(.85,1.05,(m.sum(),1))
    W=w*(h/4.)**.5*np.array([1,.9,.35])[None]*g.uniform(.8,1.2,(n,1)); H=hair(name,Pt,W*(1.7 if snow else 1),np.clip(C,.003,.96),hairmat('needle',.45,.6))
    ps=[np.stack([np.cos(b[1])*np.linspace(0,b[2],6),np.sin(b[1])*np.linspace(0,b[2],6),b[0]+dz(np.linspace(0,b[2],6),b[2])],1) for b in B]; T=tubes([np.array([[0,0,-.1*h],[0,0,h*.5],[0,0,h*.99]])]+ps,[V(.028,.016,.003)*h]+[np.linspace(.007,.002,6)*h]*K,pbr('fbark',(.075,.045,.028),.9),n=6,name=name+'t'); H['br']=0; fir.last=B
    return H,T
def balls(ps,r,cols,name='ball'):
    ms=[mat(name+str(i),lambda N,c=c:P(N,c,.16,Metallic=.55,Coat_Weight=1.,Coat_Roughness=.04)) for i,c in enumerate(cols)]; th=np.linspace(0,np.pi,25); src=[lathe(np.c_[np.sin(th)+1e-4,-np.cos(th)],m,(0,0,-999),40) for m in ms]
    for i,p in enumerate(ps): inst(src[i%len(src)],p,0,r*RNG.uniform(.85,1.15))
def winter(day):
    setup(blur=.2,expo=.55 if day else .5)
    lg=woodmat('log',(.13,.062,.026),(.40,.225,.105),.5,.1,.8,True,.3); R,st=.82,1.42; y=WY+.1; g=np.random.default_rng(4)
    a,b=at(-.06,.5,14.4)[0],at(.385,.5,14.4)[0]; z0,z1=-.16+1.42*2,-.16+1.42*7; ps=[];rs=[];cs=[]
    for i in range(13):
        z=.55+i*st; 
        for (u,v) in(((-15,a-.1),(b+.1,15)) if z0<z<z1 else ((-15,15),)):
            x=np.arange(u,v+.01,(v-u)/max(2,int((v-u)/.6))); ps.append(np.stack([x,0*x+y,z+.02*np.sin(x*.9+i)],1)); rs.append(R*(1+.018*np.sin(x*1.1+i*2)+.01*np.sin(x*3.1+i))); cs.append(np.clip(1+g.normal()*.13,.7,1.3)*V(1,1+g.normal()*.02,1+g.normal()*.04))
    tubes(ps,rs,lg,cs,'logs',40); mesh('chink',[[-15,y+.1,0],[15,y+.1,0],[15,y+.1,z0-.3],[-15,y+.1,z0-.3]],[[0,1,2,3]],pbr('chink',(.10,.07,.045),.95)); mesh('chink2',[[b+.05,y+.1,0],[15,y+.1,0],[15,y+.1,19],[b+.05,y+.1,19]],[[0,1,2,3]],pbr('chink',(.10,.07,.045),.95))
    fm=woodmat('frame',(.20,.10,.045),(.50,.30,.15),.4,.2,1.,False); cas=pbr('cas',(.70,.62,.50),.45)
    window(a,b,z0,z1,WY-.55,cas,.9,(1,2),.24,sill=True,wall=cas,refl=.0)
    for x in(a-.22,b+.22): box((x,WY-.72,(z0+z1)/2),(.5,.22,z1-z0+.5),cas,.04)
    box(((a+b)/2,WY-.74,z1+.22),(b-a+1.1,.26,.5),cas,.04)
    # сугроб на наружном отливе
    x=np.linspace(a,b,60); t=np.linspace(0,1,14); X,T=np.meshgrid(x,t); Z=z0+(.32+.10*np.sin(X*1.9)+.07*np.sin(X*4.3+1)+.22*np.abs(np.cos((X-a)/(b-a)*2*np.pi))**6)*np.sin(np.pi*T)**.5; mesh('drift',np.stack([X,WY+.3+T*1.1,Z],-1).reshape(-1,3),grid(14,60),mat('snowm',lambda N:P(N,(.88,.91,.96),.6,N.bump(N.noise(N.geo(),40.),.3,.02),Subsurface_Weight=.3)))
    outside(day,True)
    Rr=[(i*1.32,j*11.+(i*4.1)%11-30,1.32,11.) for i in range(-14,14) for j in range(0,5)]; Rr=[q for q in Rr if q[1]<WY]
    boards(Rr,woodmat('plank',(.105,.05,.022),(.33,.185,.088),.42,.15,.8,True,.2,),0,0.,tone=.13,bev=.035); mesh('sub',[[-30,-30,-.05],[30,-30,-.05],[30,WY,-.05],[-30,WY,-.05]],[[0,1,2,3]],pbr('sub',(.02,.01,.006),.9)); box((0,WY-.8,.22),(32,.25,.45),lg if 0 else fm,.05)
    for xs in(-15,15): mesh('side',[[xs,-30,0],[xs,WY,0],[xs,WY,19],[xs,-30,19]],[[0,1,2,3]],pbr('sw',(.35,.21,.11),.7))
    mesh('ceil',[[-15,-30,19],[15,-30,19],[15,WY,19],[-15,WY,19]],[[0,1,2,3]],pbr('ce',(.4,.25,.14),.8))
    rug((0,.3,0),2.9,280000,.55,(.955,.94,.915),r=.012,curl=.8)
    # ёлочка
    q=gr(.90,.70); H=at(.9,.445,q[1])[2]-.75; q=q+V(0,0,.75); ft=fir('fir',H,1.62,60000,0,3,nl=.30,w=.014); 
    for o in ft: o.location=q
    lathe([[0,0],[.52,0],[.56,.05],[.68,.85],[.70,.95],[.66,.97],[.6,.85],[0,.8]],mat('bask',lambda N:P(N,N.mixc(N.n('TexWave',{'Vector':N.geo(),'Scale':3.,'Distortion':2.},bands_direction='Z').outputs[0],(.24,.14,.065),(.50,.34,.18)),.7,N.bump(N.n('TexWave',{'Vector':N.geo(),'Scale':3.,'Distortion':2.},bands_direction='Z').outputs[0],.6,.08))),q-V(0,0,.75))
    B=fir.last; f=np.array([V(np.cos(b[1])*b[2]*.93,np.sin(b[1])*b[2]*.93,b[0]-.27*b[2]) for b in B]); vis=np.where(f[:,1]<.35)[0]; g=np.random.default_rng(12); g.shuffle(vis); pts=f[vis]; sel=[]
    for p in pts:
        if all(np.linalg.norm(p-o)>.42 for o in sel): sel.append(p)
    sel=np.array(sel); balls([q+p+V(0,-.03,-.12) for p in sel[::2]],.135,((.45,.02,.02),(.75,.45,.12),(.62,.58,.52))); bulbs([q+p*1.02+V(0,-.05,.05) for p in sel[1::2]]+[q+p*.8+V(0,-.1,.0) for p in sel[::3]],.042,14. if day else 20.,0 if day else 6)
    lathe([[.001,-.16],[.12,0],[.001,.32]],pbr('gold',(.8,.52,.16),.2,Metallic=.9),q+V(0,0,H+.1),6)
    # гирлянда с хвоей под потолком
    x=np.linspace(-6,6,400); per=4.4; y=WY-1.; zt=at(0,.128,y)[2]; zc=zt-1.05*np.sin(((x+1.1)%per)/per*np.pi)**1.; c=np.stack([x,0*x+y,zc],1); g=np.random.default_rng(8); n=26000; k=g.integers(0,400,n); tn=np.gradient(c,axis=0); tn=nrm(tn); d=nrm(tn[k]*.8+nrm(g.normal(size=(n,3)))*1.); ln=g.uniform(.2,.42,n)[:,None]; p0=c[k]+g.normal(size=(n,3))*.06; hair('gar',np.stack([p0,p0+d*ln*.5,p0+d*ln-V(0,0,.02)],1),np.array([.016,.014,.005])[None]*np.ones((n,1)),np.asarray(((.02,.055,.02),(.03,.075,.028),(.015,.04,.016)))[g.integers(0,3,n)]*g.uniform(.7,1.4,(n,1)),mat('ndl',lambda N:P(N,N.attr('col').outputs[0],.6)))
    bulbs([V(*c[i])+V(0,-.2,-.12+.12*(i%2)) for i in range(5,400,15)],.062,16. if day else 20.,2 if day else 34)
    # поленница слева
    w=gr(.07,.69); lm=woodmat('blog',(.10,.06,.035),(.28,.19,.12),.85,0,1.2,False,.5); em=mat('cut',lambda N:P(N,N.mixc(N.n('TexWave',{'Vector':N.n('TexCoord').outputs['Object'],'Scale':3.2,'Distortion':1.6,'Detail':2.},wave_type='RINGS',rings_direction='Y').outputs[0],(.42,.26,.13),(.62,.43,.24)),.8)); g=np.random.default_rng(2)
    for row,k in((0,4),(1,3),(2,2)):
        for i in range(k):
            r=.43*g.uniform(.92,1.05); o=V((i-(k-1)/2)*.92,g.normal()*.12,.43+row*.78)+w; tubes([np.array([o+V(0,s,0) for s in(0,.8,1.6,2.4)])],[np.array([1,1.02,.99,1])*r],lm,n=24); th=np.linspace(0,2*np.pi,25)[:-1]; e=mesh('cap',np.r_[[[0,0,0]],np.stack([np.cos(th)*r*.995,0*th,np.sin(th)*r*.995],1)],np.array([[0,j+1,(j+1)%24+1] for j in range(24)]),em,smooth=False); e.location=o-V(0,.004,0); e.rotation_euler=(0,g.random()*6,0)
    if day:
        sky((.88,.91,.96),(.78,.86,.96),(.62,.76,.94),1.35,light=((.8,.88,1.),1.1)); area((-2.6,WY+1.6,8),(-.5,0,1),5,900,(.86,.93,1.)); area((-9,-13,14),(0,4,1),6,3900,(1,.90,.78)); area((9,-14,7),(0,4,2),8,900,(1,.82,.62))
    else:
        sky((.05,.08,.18),(.025,.045,.12),(.01,.02,.07),1.,light=((.15,.24,.55),.5),stars=3.); sun((.3,-.6,.6),.5,(.6,.72,1.)); area((-2.6,WY+1.6,8),(-.5,0,1),5,140,(.4,.55,1.)); area((-9,-13,14),(0,2,1),6,1300,(1,.76,.55)); area((9,-10,3),(0,4,2),5,520,(1,.48,.2))
def shore(x): return 13.2+.9*np.sin(x*.33+.6)+.35*np.sin(x*.9)
def beach(day):
    setup(blur=.24,expo=.15 if day else .55)
    g=np.random.default_rng(3); from scipy.ndimage import gaussian_filter as gf
    nx,ny=560,900; y=np.linspace(-8.5,19,ny); x=np.linspace(-1,1,nx); Y,X=np.meshgrid(y,x,indexing='ij'); X=X*(hw(Y)*1.35+.3)
    wx=X*.22+.5*np.sin(X*.55+Y*.25)+.3*np.sin(X*1.3-Y*.4); ph=Y*2.*np.pi/.62*(1+.0*Y)+wx*4.+.8*np.sin(X*.9+Y*.7); r=(.5+.5*np.sin(ph))**1.5; am=.075*(.55+.45*np.sin(X*.6+1.5)*np.cos(Y*.4+X*.2))*ss(12.8,9.5,Y-shore(X)+13.2)
    big=.10*np.sin(X*.5+.8)*np.sin(Y*.33+.4)*ss(12,8,Y); f=gf(g.normal(size=X.shape),5)*.10+gf(g.normal(size=X.shape),1.6)*.022; d=Y-shore(X); Z=am*r+big*.8+f*ss(1,-3,d)*.9+.02-.085*np.maximum(d+3.,0)
    def sand(N):
        q=N.geo(); g1=N.noise(q,55.,3.,.7); g2=N.n('TexVoronoi',{'Vector':q,'Scale':70.}).outputs[1]; v=N.n('SeparateXYZ',{0:g2}).outputs[0]; wet=N.attr('uvw').outputs[2]; big=N.noise(q,.5,3.); c=N.ramp(N.math('ADD',N.math('MULTIPLY',g1,.5),N.math('MULTIPLY',v,.5)),[(.15,(.40,.275,.155)),(.5,(.63,.475,.30)),(.9,(.80,.66,.46))]); c=N.mixc(N.mapr(big,.35,.65,0,.25),c,(.70,.56,.38)); c=N.mixc(N.math('MULTIPLY',wet,.85),c,(.23,.16,.10))
        return P(N,c,N.mapr(wet,.3,1.,.95,.12),N.bump(N.math('ADD',g1,v),N.mapr(wet,0,1,.45,.03),.02),Specular_IOR_Level=.4)
    wet=ss(-2.3,-.7,d+.25*np.sin(X*2.1)); mesh('sand',np.stack([X,Y,Z],-1).reshape(-1,3),grid(ny,nx)[:,::-1],mat('sand',sand),None,np.stack([X,Y,wet],-1).reshape(-1,3))
    # море: z=-.12, цвет и пена по расстоянию от берега
    ys=12+np.r_[np.linspace(0,30,520),np.geomspace(30.3,2500,260)]; xs=np.linspace(-1,1,260); YY,XX=np.meshgrid(ys,xs,indexing='ij'); XX=XX*hw(YY)*1.3; dd=YY-shore(XX); a=np.exp(-dd/60); WZ=-.12+.05*np.sin(dd*1.05+.7*np.sin(XX*.3))*ss(1,5,dd)*a+.17*np.exp(-((dd-8.5-.7*np.sin(XX*.42+1))/.75)**2)+.2*np.exp(-((dd-19-1.2*np.sin(XX*.3+2))/1.1)**2)
    fo=np.exp(-((dd-.55-.18*np.sin(XX*3))/.38)**2)+.8*np.exp(-((dd-8.0-.7*np.sin(XX*.42+1))/.7)**2)*ss(-.7,1.,np.sin(XX*.7+.5)+.5*np.sin(XX*1.9))+.8*np.exp(-((dd-18.2-1.2*np.sin(XX*.3+2))/1.0)**2)*ss(-.8,1.,np.sin(XX*.45+2.4)+.5*np.sin(XX*1.3+1))+.35*np.exp(-((dd-3.2-.4*np.sin(XX*.8))/.9)**2)
    def sea(N):
        q=N.geo(); u=N.n('SeparateXYZ',{0:N.attr('uvw').outputs[1]}); dist,foam=u.outputs[0],u.outputs[1]; ls=N.math('DIVIDE',N.math('LOGARITHM',N.math('ADD',N.math('MAXIMUM',dist,0.),1.),2.7183),6.)
        c=N.ramp(ls,[(.0,(.34,.55,.50)),(.32,(.07,.43,.43)),(.52,(.015,.27,.36)),(.8,(.008,.13,.27)),(1.,(.02,.10,.20))]) if day else N.ramp(ls,[(.0,(.10,.16,.2)),(.4,(.012,.05,.085)),(1.,(.004,.014,.04))])
        w=N.math('ADD',N.noise(N.mp(q,(.55,1.7,1)),1.,5.,.6,.4),N.math('MULTIPLY',N.noise(N.mp(q,(.09,.32,1)),1.,4.,.6,.4),2.5)); f=N.noise(N.mp(q,(1.3,2.6,1)),2.2,6.,.72,.8); fm=N.mapr(N.math('ADD',foam,N.math('MULTIPLY',N.math('SUBTRACT',f,.5),1.7)),.42,.72,0,1)
        p=P(N,N.mixc(fm,c,(.88,.92,.93)),N.mapr(fm,0,1,.09,.7),N.bump(N.math('ADD',w,N.math('MULTIPLY',fm,.4)),.45,.22),IOR=1.33); al=N.math('MAXIMUM',N.mapr(dist,.1,4.2,.12,1.),fm); return N.n('MixShader',{0:al,1:N.n('BsdfTransparent'),2:p})
    mesh('sea',np.stack([XX,YY,WZ],-1).reshape(-1,3),grid(len(ys),260)[:,::-1],mat('sea',sea),None,np.stack([dd,fo,0*dd],-1).reshape(-1,3))
    # дальний мыс
    th=np.linspace(0,1,80); hx=at(.60,.4,900)[0]+th*220; hz=np.maximum(0,26*np.sin(np.pi*np.minimum(th*1.02,1))**.7*(1+.25*np.sin(th*11)+.1*np.sin(th*31))); hc=(.17,.27,.30) if day else (.012,.022,.04)
    mesh('cape',np.r_[np.c_[hx,0*hx+900,0*hx-2],np.c_[hx,0*hx+900,hz]],np.array([[i,i+1,i+81,i+80] for i in range(79)]),pbr('cape',hc,1.))
    # пальмовые листья сверху слева
    lm=leafmat('palm',.32,.35,.5,(1.3,1.5,.4)); g=np.random.default_rng(6)
    for (ix,iy,yy),(jx,jy,jz),dr,L in(((-.22,.10,5.),(.40,.225,3.),1.0,.0),((-.20,.02,7.),(.30,.40,6.5),.7,0),((-.1,-.06,8.),(.62,.10,7.),.9,0)):
        a,b=at(ix,iy,yy),at(jx,jy,jz); t=np.linspace(0,1,60); c=a+(b-a)*t[:,None]; c[:,2]+=dr*np.sin(np.pi*t*.9)*1.2-.0; tubes([c],[np.linspace(.06,.012,60)],pbr('rach',(.22,.27,.07),.5),n=8); tn=nrm(np.gradient(c,axis=0)); k=np.repeat(np.arange(6,59),2); sg=np.tile([-1,1],53); up=V(0,0,1); sd=nrm(np.cross(tn[k],up)); d=nrm(sd*sg[:,None]*.75+tn[k]*(.55+.6*t[k][:,None])+V(0,0,-.32)+g.normal(size=(106,3))*.06)
        leaves('pl',c[k],d,g.normal(size=106)*.2-sg*.5,1.95*np.sin(np.pi*(t[k]*.82+.16))**.6*g.uniform(.9,1.1,106)+.15,.085,lm,np.array((.10,.20,.03))*g.uniform(.65,1.5,(106,1))*np.array([1,1,1]),na=12,nb=3,bend=g.uniform(.25,.6,106),fold=.5,shape=(.55,.6))
    # коряга, ракушки, камешки, трава на дюне
    dwm=woodmat('drift',(.17,.135,.105),(.50,.43,.35),.85,0,1.3,False,.6); q=gr(.80,.685); t=np.linspace(0,1,40); c=q+np.c_[-.9+4.2*t,.5*np.sin(t*4)+t*1.2,.20+.12*np.sin(t*5)+.9*t**2]; tubes([c,c[14]+np.c_[-.5*t[:20]*2,-.3*t[:20]*2,1.0*(t[:20]*2)**1.2],c[24]+np.c_[.5*t[:20],-.6*t[:20]*2,1.5*(t[:20]*2)]],[(.20+.12*np.sin(np.pi*t)+.03*np.sin(t*23))*ss(-.12,.06,t),np.linspace(.13,.03,20),np.linspace(.12,.025,20)],dwm,n=20)
    st=mat('starf',lambda N:P(N,(.72,.27,.10),.75,N.bump(N.n('TexVoronoi',{'Vector':N.geo(),'Scale':16.}).outputs[0],-.6,.05)))
    th=np.linspace(0,2*np.pi,121); rr=.13+.27*(.5+.5*np.cos(5*th))**1.7; rg=np.linspace(0,1,9); vv=np.stack([rg[:,None]*rr*np.cos(th),rg[:,None]*rr*np.sin(th),(.10*(1-rg[:,None]**2)**.6)*np.ones(121)*(.5+.5*rr/.4)],-1).reshape(-1,3); o=mesh('star',vv,grid(9,121)[:,::-1],st); o.location=gr(.265,.735)+V(0,0,.06); o.rotation_euler=(.12,0,.5)
    pm=[pbr('peb%d'%i,c,.5) for i,c in enumerate([(.62,.58,.52),(.33,.29,.26),(.78,.72,.64)])]; src=[lathe(np.c_[np.sin(np.linspace(0,np.pi,15))+1e-4,-np.cos(np.linspace(0,np.pi,15))],m,(0,0,-900),24) for m in pm]
    for i in range(46): ix,iy=(g.uniform(0,.24) if i%2 else g.uniform(.76,1)),g.uniform(.655,.98); r=g.uniform(.03,.085); inst(src[i%3],gr(ix,iy)+V(0,0,.05),g.random()*6,(r*1.4,r,r*.6))
    if day:
        sky((.86,.92,.95),(.42,.70,.93),(.13,.42,.84),1.3,cloud=1.,cs=7.,thr=(.47,.66),ccol=(1.12,1.1,1.08),light=((.55,.75,1.),1.),seed=6.3); sun((-.72,-.42,.50),5.2,(1,.88,.70),1.); area((-8,-14,11),(0,0,1),6,700,(1,.9,.75))
    else:
        mo=nrm(ray(.53,.20)); sky((.16,.19,.33),(.045,.07,.17),(.016,.028,.09),1.,cloud=.25,cs=7.,ccol=(.28,.33,.5),light=((.2,.3,.62),.45),stars=2.5,moon=mo,seed=6.3); sun(mo,.014,(.75,.85,1.),3.); sun((-.6,-.5,.6),.8,(.65,.75,1.)); area((-8,-13,10),(0,0,1),6,1100,(1,.74,.5))
def sakura(day):
    setup(blur=.3,expo=.3 if day else .55)
    zf=lambda x,y:.12*np.sin(x*.3+2)*np.sin(y*.25)*ss(2,10,np.hypot(x,y))+ss(9,60,y)*2.6; ground((.05,.075,.02),zf=zf); calm=lambda x,y:.6+.5*ss(2.2,6.5,np.hypot(x*1.1,y*.55)); gc=((.12,.19,.035),(.155,.23,.045),(.09,.155,.03),(.20,.25,.07),(.25,.25,.10))
    grass(230000,-8.5,46,.55,gc,leafmat('grassm',.42,.4,.35,(1.2,1.2,.45)),calm,zf,.026,1.1)
    g=np.random.default_rng(21); pc=np.array(((.93,.62,.70),(.95,.74,.79),(.90,.50,.61),(.95,.84,.86))); pm=leafmat('petal',.55,.42,.25,(1.03,.88,.93))
    n=1700; u=g.random(n); yy=-8+36*u**1.5; xx=(g.random(n)*2-1)*hw(yy)*1.1; keep=g.random(n)<.35+.65*ss(1.2,4,np.hypot(xx,(yy+.5)*.7)); xx,yy=xx[keep],yy[keep]; n=len(xx); a=g.random(n)*6.28; leaves('fallen',np.stack([xx,yy,zf(xx,yy)+calm(xx,yy)*.55*g.uniform(.45,.85,n)],1),np.stack([np.cos(a),np.sin(a),g.normal(size=n)*.3],1),g.normal(size=n)*.6,.17*g.uniform(.8,1.2,n),.062,pm,pc[g.integers(0,4,n)],5,3,.4,.3,(.8,.7),tipn=.35)
    # ветви: сверху справа
    segs=[];rad=[];tips=[]
    def grow(p,d,L,r,lv):
        m=10; pts=[p]; 
        for i in range(m): d=nrm(d+g.normal(size=3)*V(.13,.10,.13)+V(0,0,-.02 if lv<2 else -.05)); pts.append(pts[-1]+d*L/m)
        pts=np.array(pts); segs.append(pts); rad.append(np.linspace(r,r*.45,m+1)*(1+.08*np.sin(np.arange(m+1)*2.1)))
        if lv>=1: 
            for i in range(2 if lv>1 else 4,m+1): tips.append((pts[i],lv))
        if lv<3:
            for i in range(3,m+1,1 if lv==2 else 2 if lv==1 else 1):
                if g.random()<.85: nd=nrm(nrm(np.gradient(pts,axis=0)[i])*.8+g.normal(size=3)*V(.75,.5,.75)); grow(pts[i],nd,L*g.uniform(.32,.5),r*.45*(1-.05*i),lv+1)
    a,b=at(1.25,.02,7.5),at(.40,.17,5.5); grow(a,nrm(b-a),np.linalg.norm(b-a),.24,0); a,b=at(1.2,.20,9.),at(.72,.33,8.); grow(a,nrm(b-a),np.linalg.norm(b-a)*.9,.15,1)
    bk=mat('sbark',lambda N:P(N,N.ramp(N.noise(N.mp(N.attr('uvw').outputs[1],(3,1.2,1)),2.,5.,.65),[(.3,(.045,.028,.022)),(.7,(.16,.105,.085))]),.85,N.bump(N.noise(N.mp(N.attr('uvw').outputs[1],(5,1.5,1)),2.5,5.,.7),.9,.05))); tubes(segs,rad,bk,n=10)
    T=np.array([t[0] for t in tips]); print('tips',len(T)); k=g.integers(0,len(T),5200); c=T[k]+nrm(g.normal(size=(len(k),3)))*g.uniform(.05,.26,(len(k),1)); ax=nrm(c-T[k]+V(-.05,-.35,.0)+g.normal(size=c.shape)*.1); n=len(c); D,S,U=frame3(ax,g.random(n)*6); A=np.arange(5)/5*2*np.pi; r=(S[:,None]*np.cos(A)[None,:,None]+U[:,None]*np.sin(A)[None,:,None]); sz=g.uniform(.13,.18,n); cu=g.uniform(.2,.9,n)[:,None,None]; dd=nrm(r+D[:,None]*cu)
    dv=dd.reshape(-1,3); ds,su=np.cross(dv,V(0,0,1)),0; ds=nrm(ds); uu=np.cross(ds,dv); w=np.repeat(D,5,0); roll=np.arctan2(-(w*ds).sum(1),(w*uu).sum(1)); leaves('bloom',np.repeat(c,5,0)+r.reshape(-1,3)*.012,dv,roll,np.repeat(sz,5),np.repeat(sz,5)*.42,pm,np.repeat(pc[g.integers(0,4,n)]*g.uniform(.92,1.03,(n,1)),5,0),6,3,-.25,.25,(1.05,.75),tipn=.42)
    ce=lathe([[.001,-.4],[.8,0],[.001,.6]],pbr('cen',(.72,.28,.22),.7),(0,0,-900),8)
    for i in range(0,n,2): inst(ce,c[i]+D[i]*.012,0,.022)
    # деревья сзади
    lm=leafmat('pink',.55,.45,.2,(1.05,.85,.92)); B2=pbr('tb',(.07,.045,.038),.9); TT=[tree('s%d'%i,8.5,5.6,34000,lm,p,B2,.34,.55,i+3,30,.62,.3) for i,p in enumerate((((.86,.47,.57),(.92,.62,.70),(.94,.74,.79)),((.90,.58,.67),(.94,.72,.77),(.80,.38,.50))))]
    for i,(ix,yy,s) in enumerate([(.02,58,.80),(1.0,50,.92),(.24,98,1.1),(.78,90,1.15),(.52,135,1.3),(-.02,120,1.5),(1.02,130,1.5)]): X0=(ix-.5)*2*hw(yy); put(TT[i%2],(X0,yy,2.0),i*2.3,s)
    gl=leafmat('grn',.45,.4); H=tree('hed',0,3.2,20000,gl,((.07,.13,.03),(.11,.18,.04)),B2,.3,.1,31,20,.6)
    for i in range(11): put(H,(-28+i*5.6,72+(i%3)*3,2.6),i*1.7,1.05)
    for q in TT+[H]: hide(q)
    # летящие лепестки
    m=26; pp=np.array([at(g.uniform(.02,.98),g.uniform(.2,.66),g.uniform(-3,12)) for _ in range(m)]); leaves('fly',pp,rnddir(m),g.random(m)*6,.15,.058,pm,pc[g.integers(0,4,m)],5,3,.5,.3,(.8,.7),tipn=.35)
    if day:
        sky((.93,.92,.93),(.66,.80,.95),(.36,.60,.92),1.3,cloud=.8,cs=7,thr=(.48,.70),light=((.70,.82,1.),1.05),seed=4.4); skylights(1,(1,.90,.76),4.3); area((-7,-12,9),at(.8,.12,6),5,900,(1,.93,.86))
    else:
        sky((.17,.15,.30),(.05,.055,.16),(.018,.024,.085),1.,cloud=.15,ccol=(.25,.25,.42),light=((.22,.28,.6),.5),stars=2.5,seed=4.4); skylights(0); area((-5,-10,3),at(.8,.12,6),4,800,(1,.72,.55)); g=np.random.default_rng(3)
        for i in range(9): ix=(.03,.14,.27,.36,.62,.73,.85,.95,.5)[i]; yy=44+5*(i%3); p=at(ix,.375+.02*np.sin(i*2.2),yy); bulbs([p],.30,14.,0,(1,.55,.22)); point(p+V(0,1.5,.6),1100,(1,.6,.35),.6)
FR=dict(cozy=(272,176,92,92),garden=(284,168,92,92),winter=(272,176,92,92),beach=(284,168,92,92),sakura=(26,180,92,92))  # где игра вешает рисунок (x,y,w,h в 400x700)
if __name__=='__main__':
    a=sys.argv[1:]; t=time.time(); globals()[a[0]](a[1]=='day'); sc.render.resolution_percentage=int(a[3]) if len(a)>3 else 25; sc.cycles.samples=int(a[4]) if len(a)>4 else 24; print('build',round(time.time()-t,1)); render(a[2])
