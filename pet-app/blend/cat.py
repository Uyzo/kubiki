import sys; from fur import *
def look(d):  # базис: полюс Z смотрит по d, X — вправо по экрану
    z=nrm(V(*d)); x=nrm(np.cross(V(0,0,1),z)); y=np.cross(z,x); return np.stack([x,y,z],1)
def build(n=140000,res=.028,seed=1,coat='ginger'):
    b=Body(); J=b.joint
    J('hip',(0,.5,.8)); J('chest',(0,0,1.6),'hip'); J('neck',(0,-.25,2.55),'chest'); J('head',(0,-.35,3.25),'neck'); J('earL',(.33,-.42,4.0),'head'); J('earR',(-.33,-.42,4.0),'head'); J('legs',(0,-.5,.3)); 
    tp=[V(.35,1.05,.32),V(.85,1.15,.22),V(1.25,.85,.2),V(1.42,.35,.19),V(1.36,-.15,.18),V(1.1,-.55,.17),V(.78,-.78,.17)]
    for i in range(6): J(f't{i}',tp[i],'hip' if i==0 else f't{i-1}')
    # корпус
    b.ell('hip',(0,.62,.72),(.74,.72,.68),.2); b.cone('chest',(0,.45,1.05),(0,-.14,2.05),.70,.56,.25); b.ell('chest',(0,-.24,1.85),(.60,.52,.72),.2); b.cone('neck',(0,-.18,2.4),(0,-.40,3.2),.47,.41,.22)
    for s in(1,-1):
        b.ell('hip',(s*.60,.30,.66),(.34,.70,.60),.16,rx(-.25)); b.ell('legs',(s*.74,-.36,.13),(.19,.44,.135),.1)
        b.cone('chest',(s*.36,-.38,1.75),(s*.31,-.52,1.05),.27,.19,.16); b.cone('legs',(s*.31,-.52,1.05),(s*.27,-.66,.25),.185,.145,.08); b.ell('legs',(s*.27,-.80,.13),(.185,.27,.135),.07)
        for u in(-1.5,-.5,.5,1.5): b.ell('legs',(s*.27+u*.085,-.99+.03*abs(u),.095),(.055,.10,.085),.025)
        for u in(-1.5,-.5,.5,1.5): b.ell('legs',(s*.74+u*.085,-.74+.03*abs(u),.09),(.055,.10,.08),.025)
    b.chain([f't{i}' for i in range(6)],tp,[.20,.19,.18,.17,.165,.155,.12],.08)
    # голова
    H='head'; b.ell(H,(0,-.52,3.66),(.49,.50,.43),.12); b.ell(H,(0,-.40,3.40),(.42,.42,.36),.14)
    for s in(1,-1):
        b.ell(H,(s*.33,-.66,3.43),(.28,.27,.25),.10); b.ell(H,(s*.098,-1.02,3.365),(.128,.135,.098),.05); b.ell(H,(s*.20,-.86,3.82),(.15,.12,.08),.10)
        # ухо: вытянутый треугольник-раковина
        E_='earL' if s>0 else 'earR'; a=V(s*.33,-.40,3.98); c=V(s*.50,-.36,4.44); u=nrm(c-a); w=nrm(V(s*.35,-1,.1)-(V(s*.35,-1,.1)@u)*u); R=np.stack([np.cross(u,w),w,u],1)
        b.ell(E_,a+u*.12,(.27,.12,.30),.07,R); b.ell(E_,a+u*.34,(.175,.075,.27),.06,R); b.ell(E_,a+u*.16+w*.16,(.195,.15,.28),.03,R,cut=True); b.ell(E_,a+u*.32+w*.11,(.11,.085,.22),.03,R,cut=True)
    b.cone(H,(0,-.88,3.70),(0,-1.10,3.52),.15,.082,.10); b.ell(H,(0,-1.0,3.42),(.16,.17,.14),.08); b.ell(H,(0,-.98,3.235),(.115,.125,.08),.05); b.ell(H,(0,-.75,3.24),(.22,.28,.14),.1)
    ec=[V(s*.212,-.835,3.64) for s in(1,-1)]; er=.152; eR=[look((s*.13,-1,.02)) for s in(1,-1)]
    # разрез глаз: миндалина с подъёмом к виску
    for i,s in enumerate((1,-1)):
        R=look((s*.34,-1,.0))@rz(s*.34); b.ell(None,ec[i]+R[:,2]*.13,(.138,.100,.20),.016,R,cut=True)
    MP=[V(0,-1.17,3.44),V(0,-1.165,3.335),V(.075,-1.135,3.292),V(.145,-1.05,3.292),V(.20,-.96,3.325)]
    for i in range(4):
        for s in(1,-1): b.cone(None,MP[i]*V(s,1,1),MP[i+1]*V(s,1,1),.007,.007,.012,cut=True)
    md=lambda p:np.min([np.linalg.norm((q:=p*V(0,1,1)+np.abs(p)*V(1,0,0))-a-np.clip(((q-a)@(c-a))/((c-a)@(c-a)),0,1)[:,None]*(c-a),axis=1) for a,c in zip(MP[:-1],MP[1:])],0); b.md=md
    b.mesh((-1.75,-1.45,-.08),(1.75,1.5,4.9),res)
    ed=lambda p:np.minimum(*[np.linalg.norm(p-e,axis=1) for e in ec])-er
    nose=lambda p:np.linalg.norm((p-V(0,-1.165,3.487))/V(.085,.06,.05),axis=1)
    def inear(p):
        o=np.zeros(len(p))
        for s in(1,-1):
            a=V(s*.33,-.40,3.98); c=V(s*.50,-.36,4.44); u=nrm(c-a); w=nrm(V(s*.35,-1,.1)-(V(s*.35,-1,.1)@u)*u); q=p-a; h=q@u; o=np.maximum(o,((q@w)>-.045)&((q@w)<.10)&(h>.02)&(h<.50)&(np.abs(q@np.cross(u,w))<.21*(1-h/.58)+.02))
        return o
    b.inear=inear
    dens=lambda p:np.where((ed(p)<.026)|(nose(p)<1)|(md(p)<.010),0,1)*np.where(p[:,2]>3.05,4.2,1)*np.where(inear(p)>0,.12,1)*np.where(p[:,2]<.45,1.2,1)
    def flow(r,n):
        x,y,z=r.T; h=ss(3.0,3.35,z+.25*(-y-.5)); f=r-V(0,-1.25,3.50); f[:,2]+=.05; ew=np.exp(-np.maximum(ed(r),0)/.07); near=np.where((x>0)[:,None],ec[0],ec[1]); f=nrm(f)+1.1*ew[:,None]*nrm(r-near)
        bd=np.stack([.10*np.sign(x),.25+0*x,-1+0*x],1); th=(y>-.35)&(z<1.3)&(np.abs(x)>.35); bd=np.where(th[:,None],np.stack([.1*np.sign(x),-.9+0*x,-.75+0*x],1),bd)
        i=np.argmin(np.stack([np.linalg.norm(r-(tp[k]+tp[k+1])/2,axis=1) for k in range(6)]),0); td=np.stack([tp[k+1]-tp[k] for k in range(6)])[i]; tw=(b.f(r)[1][:,-6:].min(1)<.03); bd=np.where(tw[:,None],nrm(td),bd)
        paw=(z<.3)&(y<-.45); bd=np.where(paw[:,None],V(0,-1,-.3),bd); f=f*h[:,None]+bd*(1-h)[:,None]; e=ss(3.98,4.12,z)*ss(.14,.22,np.abs(x)); return f*(1-e)[:,None]+e[:,None]*np.stack([np.sign(x)*.3,0*x+.05,0*x+1],1)
    def length(r):
        x,y,z=r.T; dn=np.linalg.norm(r-V(0,-1.15,3.42),axis=1); face=.045+.17*ss(.18,.75,dn); h=ss(3.0,3.3,z+.25*(-y-.5)); L=.19*(1-h)+face*h; L+=.10*np.exp(-((x/.45)**2+((y+.75)/.35)**2+((z-2.35)/.55)**2)); L+=.12*np.exp(-(((np.abs(x)-.45)/.15)**2+((y+.55)/.25)**2+((z-3.32)/.2)**2))
        L=np.where((z<1.25)&(y<-.38),.10+.06*ss(.4,1.2,z),L); L=np.where((z<.3)&(y<-.5),.065,L); L=np.where((z>3.90+.25*ss(.30,.15,np.abs(x)))&(y>-.75),.070,L); L=np.where(inear(r)>0,.17,L); L=np.minimum(L,.022+.5*np.maximum(md(r),0)); L=np.minimum(L,.03+.75*np.maximum(ed(r),0)); L=np.minimum(L,.03+.5*np.maximum(nose(r)-1,0)*.09+.0); tw=b.f(r)[1][:,-6:].min(1)<.03; return np.where(tw&(z<.6),.23,L)
    C_=dict(ginger=(V(.55,.21,.05),V(.17,.034,.005),V(.92,.76,.58)),grey=(V(.19,.155,.125),V(.012,.010,.009),V(.80,.70,.60)),black=(V(.014,.012,.011),V(.008,.007,.006),V(.03,.026,.024)),snow=(V(.86,.78,.70),V(.80,.70,.61),V(.93,.88,.82)))[coat]
    def color(r,rng=None):
        x,y,z=r.T; ax=np.abs(x); base,dark,lite=C_; n=0 if rng is None else rng.normal(size=len(r))*.25; c=np.tile(base,(len(r),1)); w=.5*np.sin(5.1*z+2*x)+.4*np.sin(7.3*y+1.3*z)
        body=ss(.15,.75,np.sin(11*(y*.55+z*.30)+w+2.2*ax+n))*ss(3.0,2.75,z)*np.maximum(ss(-.45,-.15,y),ss(.30,.42,ax)); legs=ss(.25,.8,np.sin(15*z+n+.6*np.sin(9*x)))*ss(1.5,1.2,z)*ss(.35,.5,z)*ss(-.3,-.5,y)
        m=ss(.0,.6,np.sin(ax*30+1.2+n*.5))*ss(3.76,3.86,z)*ss(.40,.30,ax)*(z<4.15); ch=ss(.25,.75,np.sin(20*(z-.55*ax)+n*.6))*ss(.30,.40,ax)*ss(3.85,3.70,z)*ss(3.1,3.25,z)
        crown=ss(.2,.7,np.sin(ax*22+n*.5))*ss(-.5,-.2,y)*ss(3.6,3.8,z)*(z<4.1); tw=b.f(r)[1][:,-6:].min(1)<.04; i=np.argmin(np.stack([np.linalg.norm(r-tp[k],axis=1) for k in range(7)]),0); s_=i+0.; dd=np.stack([tp[min(k+1,6)]-tp[max(k-1,0)] for k in range(7)])[i]; s_=s_+((r-np.array(tp)[i])*nrm(dd)).sum(1)/.52; tail=ss(.1,.6,np.sin(s_*6.0+n))*tw
        d=np.clip(body*(1-tw)+legs*.7+m+ch*.8+crown+tail,0,1); c=mix(c,dark,d*.85)
        under=ss(1.0,.55,np.linalg.norm((r-V(0,-.72,2.15))/V(.55,.45,.95),axis=1)); muz=ss(1.05,.75,np.linalg.norm((r-V(0,-1.12,3.33))/V(.27,.24,.17),axis=1)+0*x); eye=np.exp(-np.maximum(ed(r),0)/.045)*ss(3.72,3.80,z)*.35+np.exp(-np.maximum(ed(r),0)/.04)*ss(3.60,3.52,z)*.8; paw=ss(.30,.18,z)*(y<-.4); c=mix(c,lite,np.clip(under*.85+muz*.95+eye*.75+paw*.55,0,1)); c=mix(c,lite*.95,inear(r)*.9)
        lid=(ed(r)<.032); return c
    b.color=color; b.lidc=C_[0]*.62+C_[2]*.38 if coat=='ginger' else C_[0]*.95; b.iris=dict(ginger=(.55,.40,.06),grey=(.30,.42,.10),black=(.72,.45,.04),snow=(.16,.38,.62))[coat]; b.fur(n,dens,flow,length,color,seed=seed,rad=lambda r:np.where(r[:,2]>3.0,.0048,.0062),clump=.20,per=30,rough=.13,lift=lambda r:np.where(r[:,2]>3.1,.36,.42))
    # усы
    t=np.linspace(0,1,5); wh=[]; rng=np.random.default_rng(3)
    for s in(1,-1):
        for i in range(9):
            a=V(s*(.12+.022*(i%3)),-1.09+.02*(i%3),3.41-.030*(i//3)); d=nrm(V(s*1,-.22+.1*(i%3),.18-.17*(i//3)+rng.normal()*.05)); l=.95-.08*(i//3)+rng.normal()*.06; wh.append(a+d*(l*t)[:,None]+V(0,.16,-.22)*(t**2)[:,None])
        for i in range(3): a=V(s*(.17+.03*i),-.87,3.86); d=nrm(V(s*(.25+.2*i),-.45,.9)); wh.append(a+d*(.42*t)[:,None]+V(s*.1,.05,-.1)*(t**2)[:,None])
    b.whisk=np.array(wh); b.ec,b.er,b.eR,b.ed0,b.nose=ec,er,eR,ed,nose; return b
def warp(p,hs=1.30,bz=.80,bx=.96,hy=-.35):
    q=p.copy(); z=p[...,2]; w=ss(2.45,3.2,z+.25*np.minimum(0,-p[...,1]-.5)*0); zz=np.where(z<3.0,z*bz,3.0*bz+(z-3.0)*(bz*.4+.6)); body=np.stack([p[...,0]*bx,p[...,1],zz],-1); c=V(0,hy,3.1); hd=(p-c)*hs+V(0,hy,3.1*bz-.02); return body*(1-w[...,None])+hd*w[...,None]
def grow(b,**k):
    f=lambda p:warp(p,**k); hs=k.get('hs',1.30); b.v0=b.v.copy(); b.v=f(b.v); b.hair['P0']=b.hair['P']; b.hair['P']=f(b.hair['P'].astype(float)).astype('f4'); b.whisk=f(b.whisk); b.ec0=b.ec; b.ec=[f(e[None])[0] for e in b.ec]; b.er*=hs; b.rest0=dict(b.rest); b.rest={j:f(np.array(c)[None])[0] for j,c in b.rest.items()}; b.hair['R']=b.hair['R']*1.0; return b
def lidcol(b):   # цвет века как у шерсти рядом с глазом, чтобы закрытый глаз не выглядел пятном
    if getattr(b,'lc',None) is None: P=b.hair['P0']; P=P[:,0] if P.ndim==3 else P; d=np.min([np.linalg.norm(P-e,axis=1) for e in b.ec0],0); r=b.er/1.30; k=(d<r*1.75)&(d>r*1.05); b.lc=np.median(np.asarray(b.hair['col'])[k][:,:3],0)
    return b.lc
def lid(b,i,T,Mh,blink,hm,low=0):   # верхнее и нижнее веко: полусферы чуть больше глаза; сомкнутые дают тёмную дугу, как у спящей кошки
    n=30; u=uvsphere(V(0,0,0),1.,n=n); vv=u[2]; f=u[1][(vv[:,2]>-.02)[u[1]].all(1)]; sg=1-2*i; Rl=b.eR[i]@(rx(2.12-.05*blink) if low else rz(-sg*.10*(1-blink))@rx(-(2.15-1.16*blink)))
    P=b.ec[i]+(vv@Rl.T)*b.er*(1.045 if low else 1.06); rng=np.random.default_rng(5+i+7*low); c0=np.clip(lidcol(b),1e-4,1); edge=ss(.20 if low else .30,.08,vv[:,2]); col=np.clip(mix(np.tile(c0**.8*.55,(len(vv),1)),V(.022,.013,.011),edge),0,1); addmesh(f'lid{i}{low}',T(P),f,pbr(f'lid{i}{low}',attr='col',rough=.6),col)
    a=rng.normal(size=(12000,3)); a=nrm(a); a=a[a[:,2]>.17]; t=np.linspace(0,1,4); r=b.ec[i]+(a@Rl.T)*b.er*1.06; d=nrm((a*.5+V(0,-1. if low else 1.,0))@Rl.T); H=r[:,None]+d[:,None]*(.06*t)[None,:,None]; addhair(f'lh{i}{low}',T(H.reshape(-1,3)).reshape(H.shape),np.tile(.0055*(1-.7*t),(len(H),1)),np.clip(c0*(.5+.5*ss(.15,.45,a[:,2]))[:,None]*rng.uniform(.8,1.2,(len(H),1)),0,1),hm)
def scene(b,pose=None,iris=None,blink=0):
    iris=iris or b.iris
    M=b.mats(pose or {}); v=b.skin(b.v,b.W,M); x,y,z=b.v0.T; col=b.color(b.v0)*.55; rim=ss(.040,.022,b.ed0(b.v0)); col=mix(col,V(.025,.014,.012),rim); col=mix(col,V(.50,.17,.14),(b.nose(b.v0)<1.03)*1.); col=mix(col,V(.70,.36,.30),b.inear(b.v0)*.85); mouth=b.md(b.v0)<.017; col=mix(col,V(.09,.03,.03),mouth*1.)
    addmesh('skin',v,b.fc,pbr('skin',attr='col',rough=.55,sss=.15,spec=.35),np.clip(col,0,1)); h=b.hair; hm=hairmat(); addhair('fur',b.skin(h['P'],h['W'],M),h['R'],h['col'],hm)
    Mh=M[b.joints.index('head')]; T=lambda p:p@Mh[:3,:3].T+Mh[:3,3]; t=np.linspace(0,1,5); addhair('wh',T(b.whisk),np.tile(.0065*(1-.8*t),(len(b.whisk),1)),np.full((len(b.whisk),3),.93),hm)
    for i in(0,1): lid(b,i,T,Mh[:3,:3],blink,hm); lid(b,i,T,Mh[:3,:3],blink,hm,1); eye(T(b.ec[i]),b.er,Mh[:3,:3]@b.eR[i],iris,(.36,.56),name=f'eye{i}')
CAM=((-3,-22,4.4),(0.05,0,2.1)); ORTHO=4.7
def make(coat='ginger',n=200000): return grow(build(n,coat=coat))
def idle(u):   # петля 4 с: дыхание, хвост, ухо, наклон головы, моргание
    w=2*np.pi*u; br=.5-.5*np.cos(2*w); tw=np.exp(-((u-.30)/.022)**2)-.6*np.exp(-((u-.345)/.02)**2)+.5*np.exp(-((u-.86)/.022)**2); bl=max(np.exp(-((u-.60)/.018)**2),0.); bl=1. if bl>.75 else bl
    pose={'chest':(rx(.012*br),V(0,0,.012*br),(1+.022*br,1+.028*br,1+.006*br)),'neck':(rz(.05*np.sin(w))@ry(.03*np.sin(w+.6)),V(0,0,0)),'head':(ry(.06*np.sin(w))@rx(.02*np.sin(2*w)),V(0,0,0)),'earL':(rz(-.28*tw)@ry(.10*tw),V(0,0,0)),'earR':(ry(-.04*np.sin(2*w)),V(0,0,0))}
    for k in range(6): pose[f't{k}']=(rz((.015+.045*k)*np.sin(w-.55*k))@rx(-.02*k*max(0,np.sin(w-.5*k-1))),V(0,0,0))
    return pose,bl
ANCHORS={}
if __name__=='__main__':
    a=sys.argv; view=a[5] if len(a)>5 else 'full'; bl=float(a[6]) if len(a)>6 else 0; b=make(n=int(a[4])); cam=CAM if view=='full' else (((-2,-22,4.0),(0,-.5,3.2)),2.3); reset(int(a[2]),int(a[3]),*(cam if view!='full' else (CAM,5.0))); p={}
    if len(a)>7: p,bl=idle(float(a[7]))
    scene(b,p,blink=bl); render(a[1])
