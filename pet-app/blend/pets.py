"""Кадры питомцев для игры: python pets.py <зверь> <окрас> <клип> <с> <по> <папка> [размер] [сэмплы]. Клипы и кадры — CLIPS."""
import sys,os,importlib; from fur import *
CLIPS=dict(idle=(48,12),sleep=(30,8),joy=(20,13),eat=(16,12),sad=(30,8))
FRAME=dict(cat=((0.10,0,2.12),5.0),dog=((0.12,0,2.22),5.0),giraffe=((-.10,0,2.02),4.85))
NECK=dict(cat=(('neck',),2.30,.12),dog=(('neck',),2.60,.12),giraffe=(('neck1','neck2','neck3'),None,.0))
def add(p,j,R):
    q=tuple(p.get(j,())); p[j]=(R@(q[0] if q else np.eye(3)),q[1] if len(q)>1 else np.zeros(3),q[2] if len(q)>2 else 1.)
def clip(A,kind,name,i):
    n=CLIPS[name][0]; u=i/n; w=2*np.pi*u; s=np.sin
    if name=='idle': return A.idle(u)
    p,_=A.idle(.0); nk=[j for j in('neck','neck1','neck2','neck3') if j in p or j in A.B.joints]; k=1/len(nk); H=lambda a,b=0,c=0:([add(p,j,rx(a*.45*k)@ry(c*.4*k)) for j in nk],add(p,'head',rx(a*.55)@ry(c*.6)@rz(b)))
    br=.5-.5*np.cos(w); ch='chest' if 'chest' in A.B.joints else 'belly'
    ears=lambda l,r:(add(p,'earL',ry(l)),add(p,'earR',ry(-r)))
    tails=[j for j in A.B.joints if len(j)==2 and j[0]=='t']
    def tail(a,f=1,ph=.5): [add(p,j,rz((.3+.7*q/len(tails))*a*s(f*w-ph*q))) for q,j in enumerate(tails)]
    p[ch]=(np.eye(3),V(0,0,.012*br),(1+.02*br,1+.026*br,1+.006*br)); down={'cat':.42,'dog':.36,'giraffe':.30}[kind]
    if name=='sleep': H(down+.03*br,0,.10); ears(.10,.10); return p,1.
    if name=='sad': H(down*.55+.02*br,.05*s(w),.03*s(w)); ears(.30 if kind!='dog' else .05,.30 if kind!='dog' else .05); return p,.42 if .45<u<.55 else .30
    if name=='joy':
        H(-.07+.05*s(2*w),.05*s(w),.13*s(w)); ears(.08*s(2*w),.08*s(2*w)); tail({'cat':.10,'dog':.20,'giraffe':.16}[kind],2 if kind=='dog' else 1); 
        if 'jaw' in A.B.joints: add(p,'jaw',rx(.06+.05*s(2*w)))
        return p,{'cat':.06,'dog':0.,'giraffe':.08}[kind]
    if name=='eat':
        H(down*.45+.10*s(2*w),.02*s(w)); ears(.05*s(2*w),.05*s(2*w))
        if 'jaw' in A.B.joints: add(p,'jaw',rx(-.10+.14*max(0,s(4*w))))
        return p,{'cat':.16,'dog':.12,'giraffe':.15}[kind]
def collar(A,kind,M,col=(.02,.20,.18)):
    """Ошейник: полоса по сечению шеи, чуть утоплена в шерсть; возвращает точку для медальона."""
    b=A.B; j,z,tilt=NECK[kind]
    if kind=='giraffe': a=A.ANCHORS; c=(a['neckL']+a['neckR'])/2; ax=nrm(np.cross(a['neckL']-a['neckR'],a['neck']-c)); ax=ax*np.sign(ax[2]); 
    else: ax=nrm(V(0,-tilt*1.6,1)); bad=sum(b.W[:,b.joints.index(q)] for q in('earL','earR','jaw') if q in b.joints); q=b.v[(np.abs((b.v-V(0,-.3,z))@ax)<.06)&(bad<.15)]; c=V(0,(q[:,1].min()+q[:,1].max())/2,z)
    d=(b.v-c)@ax; e1=nrm(np.cross(V(0,-1,0),ax)); e2=np.cross(ax,e1); bad=sum(b.W[:,b.joints.index(q)] for q in('earL','earR','jaw') if q in b.joints); near=(np.abs(d)<.09)&(np.linalg.norm(b.v-c,axis=1)<1.25)&(bad<.15); q=b.v[near]-c; an=np.arctan2(q@e2,q@e1); r=np.hypot(q@e1,q@e2); m=72; th=np.linspace(-np.pi,np.pi,m,endpoint=False)
    rr=np.array([np.percentile(r[np.abs((an-t+np.pi)%(2*np.pi)-np.pi)<.16],85) if (np.abs((an-t+np.pi)%(2*np.pi)-np.pi)<.16).any() else np.nan for t in th]); rr=np.where(np.isnan(rr),np.nanmean(rr),rr); rr=np.real(np.fft.ifft(np.fft.fft(rr)*(np.abs(np.fft.fftfreq(m)*m)<5))); off={'cat':.10,'dog':.15,'giraffe':.035}[kind]; h={'cat':.095,'dog':.115,'giraffe':.085}[kind]; tk=.03
    prof=[(-h,0),(-h*.8,tk),(h*.8,tk),(h,0),(h*.8,-tk),(-h*.8,-tk)]; P=np.array([[c+ax*x+(e1*np.cos(t)+e2*np.sin(t))*(rr[i]+off+y) for x,y in prof] for i,t in enumerate(th)]); k=len(prof); F=np.array([[i*k+a,((i+1)%m)*k+a,((i+1)%m)*k+(a+1)%k,i*k+(a+1)%k] for i in range(m) for a in range(k)])
    W=b.W[cKDTree(b.v).query(P.reshape(-1,3))[1]].reshape(m,k,-1).mean((0,1)); W=np.tile(W,(m*k,1)); o=addmesh('collar',b.skin(P.reshape(-1,3),W,M),F,pbr('collar',col,rough=.45,coat=.2)); o.data.polygons.foreach_set('use_smooth',np.ones(len(F),bool)); mo=o.modifiers.new('s','SUBSURF'); mo.render_levels=2
    fr=int(np.argmax([(c+(e1*np.cos(t)+e2*np.sin(t)))@nrm(V(-.13,-1,0)) if kind!='giraffe' else (c+(e1*np.cos(t)+e2*np.sin(t)))@nrm(V(-.13,-1,0)) for t in th])); pt=P[fr,1]*.5+P[fr,2]*.5-ax*h*1.0; return b.skin(pt[None],W[:1],M)[0]
def project(p):
    from bpy_extras.object_utils import world_to_camera_view as wc; import mathutils; sc=bpy.context.scene; bpy.context.view_layer.update(); q=wc(sc,sc.camera,mathutils.Vector(p)); return round(q.x,4),round(1-q.y,4)
if __name__=='__main__':
    kind,coat,name,a,z,out=sys.argv[1:7]; size=int(sys.argv[7]) if len(sys.argv)>7 else 480; smp=int(sys.argv[8]) if len(sys.argv)>8 else 24
    A=importlib.import_module(kind); A.B=A.make(coat); os.makedirs(out,exist_ok=True); look_,o=FRAME[kind]
    for i in range(int(a),min(int(z),CLIPS[name][0])):
        t=time.time(); reset(size,smp,((-3,-22,4.4),look_),o); p,bl=clip(A,kind,name,i); A.scene(A.B,p,blink=bl); pt=collar(A,kind,A.B.mats(p)); f=f'{out}/{kind}_{coat}_{name}_{i:02d}'
        import json; json.dump(dict(tag=project(pt)),open(f+'.json','w')); render(f+'.png')
