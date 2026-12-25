"""Собака (золотистый ретривер), сидит лицом к -Y. Единица = 10 см. Движок — fur.py; здесь анатомия, шерсть, морда, поза."""
import sys; from fur import *
PAL=dict(  # base, dark (уши/спина), lite (грудь, очёсы, морда), нос, губы/веки, язык, радужка
 golden=dict(base=V(.40,.148,.034),dark=V(.25,.073,.013),lite=V(.68,.385,.155),nose=V(.004,.0035,.0035),lip=V(.022,.014,.012),iris=(.115,.040,.009)),
 black=dict(base=V(.014,.013,.013),dark=V(.008,.0075,.008),lite=V(.024,.021,.020),nose=V(.010,.009,.010),lip=V(.014,.011,.011),iris=(.17,.065,.018)),
 chocolate=dict(base=V(.085,.034,.015),dark=V(.050,.019,.009),lite=V(.135,.060,.028),nose=V(.060,.024,.015),lip=V(.045,.018,.012),iris=(.30,.14,.035)),
 cream=dict(base=V(.82,.62,.38),dark=V(.66,.42,.20),lite=V(.93,.82,.64),nose=V(.014,.011,.011),lip=V(.025,.016,.014),iris=(.18,.07,.018)))
CAM=((-3,-22,4.4),(0.05,0,2.1)); ORTHO=4.7; FACE=((-2,-22,4.0),(0,-.5,3.48)); FORTHO=2.35
def look(d):
    z=nrm(V(*d)); x=nrm(np.cross(V(0,0,1),z)); y=np.cross(z,x); return np.stack([x,y,z],1)
def polyd(P,q):  # расстояние от точек q до ломаной P
    return np.min([np.linalg.norm(q-a-np.clip(((q-a)@(c-a))/((c-a)@(c-a)),0,1)[:,None]*(c-a),axis=1) for a,c in zip(P[:-1],P[1:])],0)
# ---- опорные точки
EC=V(.260,-.884,3.842); ER=.128; NOSE=V(0,-1.60,3.535)
TP=[V(.35,1.10,.34),V(.82,1.15,.28),V(1.18,.90,.24),V(1.42,.54,.22),V(1.58,.16,.20),V(1.72,-.18,.18),V(1.90,-.46,.16)]
UL=[V(0,-1.60,3.36),V(0,-1.585,3.285),V(.11,-1.56,3.222),V(.225,-1.45,3.175),V(.29,-1.25,3.170),V(.345,-1.05,3.225),V(.40,-.84,3.355)]   # край верхней губы
LL=[V(0,-1.45,3.035),V(.13,-1.42,3.04),V(.235,-1.28,3.06),V(.305,-1.08,3.115),V(.365,-.93,3.215),V(.42,-.86,3.345)]   # край нижней губы
EAR=V(.505,-.36,4.02); EART=V(.755,-.62,3.10)
ANCHORS=dict(head=V(0,-.45,4.365),eyeL=V(EC[0],EC[1]-ER,EC[2]),eyeR=V(-EC[0],EC[1]-ER,EC[2]),nose=V(0,-1.74,3.55),neck=V(0,-1.02,2.72),neckL=V(.72,-.30,2.80),neckR=V(-.72,-.30,2.80),back=V(0,.62,2.1))
def earR(s):
    a=EAR*V(s,1,1); u=nrm((EART-EAR)*V(s,1,1)); w=V(s*.62,-.78,.1); w=nrm(w-(w@u)*u); return a,np.stack([np.cross(u,w),w,u],1)
class Dog(Body):
    def grad(s,p,e=.02):
        d=s.f(p)[0]; return d,nrm(np.stack([s.f(p+e*np.eye(3)[i])[0]-d for i in range(3)],1))
    # шерсть: волос растёт шагами, ложится по направлению, свисает и не входит в тело
    def coatfur(s,n,dens,flow,length,color,lift,rad,seed=0,K=7,clump=lambda r:.42,per=24,rough=.12,tipk=.8,wave=.075,droop=.5):
        rng=np.random.default_rng(seed); cen=s.v[s.fc].mean(1); pr=dens(cen)*s.area; fi=rng.choice(len(s.fc),n,p=pr/pr.sum()); u=rng.random((n,2)); fl=u.sum(1)>1; u[fl]=1-u[fl]; bc=np.stack([1-u.sum(1),u[:,0],u[:,1]],1)
        mx=lambda A:np.einsum('nk,nk...->n...',bc,A[s.fc[fi]]); r=mx(s.v); N=nrm(mx(s.vn)); W=mx(s.W); L=length(r)*rng.uniform(.6,1.12,n); d=flow(r,N); d=nrm(d-(d*N).sum(1)[:,None]*N)
        lf=lift(r); D=nrm(d+N*lf[:,None]+rng.normal(size=r.shape)*rough); P=np.empty((n,K,3)); P[:,0]=r; seg=(L/(K-1))[:,None]; g=np.clip(L/.5,0,1)[:,None]*droop
        for k in range(1,K):
            q=P[:,k-1]+D*seg; h=(L*.16*np.minimum(1,k/(K-1)*1.6)+.014)*lf/.4; sd,G=s.grad(q); q+=G*np.maximum(h-sd,0)[:,None]; P[:,k]=q; D=nrm(nrm(q-P[:,k-1])+V(0,0,-1)*g/(K-1)*2-N*(lf[:,None]*.55/(K-1)))
        t=np.linspace(0,1,K); ci=rng.choice(n,max(200,n//per),replace=False); _,near=cKDTree(r[ci]).query(r); pull=(P[ci,-1][near]-P[:,-1])*(clump(r)*ss(.05,.25,L))[:,None]; pl=np.linalg.norm(pull,axis=1); pull*=np.minimum(1,L*.45/(pl+1e-6))[:,None]; P+=pull[:,None]*(t[None]**1.4)[...,None]
        ph=rng.random(len(ci))[near]*6.28+rng.normal(size=n)*.35; side=nrm(np.cross(D,N)); amp=wave*L*ss(.12,.35,L); wv=np.sin(ph[:,None]+t[None]*(3.0+9*L[:,None]))-np.sin(ph)[:,None]; P+=(side*amp[:,None])[:,None]*(wv*t[None]**.7)[...,None]
        R=rad(r)[:,None]*(1-tipk*t**1.8)[None]*rng.uniform(.7,1.25,(n,1)); cv=rng.normal(size=len(ci))[near]; col=np.clip(color(r,rng,cv)*rng.uniform(.84,1.13,(n,1))*(1+.07*cv)[:,None],.002,1)
        s.hair=dict(P=P.astype('f4'),R=R.astype('f4'),col=col.astype('f4'),W=W.astype('f4'),L=L); return s
def anatomy(b,res):
    J=b.joint
    J('hip',(0,.5,.8)); J('chest',(0,0,1.6),'hip'); J('neck',(0,-.2,2.6),'chest'); J('head',(0,-.35,3.3),'neck'); J('jaw',(0,-.62,3.36),'head'); J('earL',EAR,'head'); J('earR',EAR*V(-1,1,1),'head'); J('legs',(0,-.5,.3))
    for i in range(6): J(f't{i}',TP[i],'hip' if i==0 else f't{i-1}')
    H='head'; sy=lambda p,s:np.array(p)*V(s,1,1)
    # корпус
    b.ell('hip',(0,.62,.78),(.84,.78,.74),.2); b.cone('chest',(0,.48,1.15),(0,-.10,2.05),.78,.60,.25); b.ell('chest',(0,-.26,1.90),(.69,.58,.70),.2); b.ell('chest',(0,-.50,1.92),(.40,.42,.56),.2); b.cone('neck',(0,-.12,2.45),(0,-.38,3.30),.52,.45,.22)
    for s in(1,-1):
        b.ell('hip',(s*.70,.30,.72),(.37,.76,.64),.16,rx(-.25)); b.ell('legs',(s*.90,-.44,.14),(.20,.46,.145),.1,rz(s*.12))
        b.cone('chest',(s*.44,-.36,1.85),(s*.37,-.52,1.10),.29,.20,.16); b.cone('legs',(s*.37,-.52,1.10),(s*.345,-.62,.28),.195,.148,.08); b.ell('legs',(s*.345,-.78,.15),(.195,.29,.15),.06)
        for u in(-1.5,-.5,.5,1.5):
            f=.035*abs(abs(u)-.5); b.ell('legs',(s*.345+u*.100,-1.00+f,.110),(.063,.125,.100),.022); b.ell('legs',(s*.95+u*.098,-.86+f,.105),(.062,.12,.095),.022)
    b.chain([f't{i}' for i in range(6)],TP,[.20,.18,.17,.155,.14,.11,.06],.08)
    # череп: широкий, с надбровьями, продольной ложбинкой и переходом ко лбу
    b.ell(H,(0,-.40,3.88),(.54,.62,.425),.12); b.ell(H,(0,-.30,3.60),(.42,.50,.43),.15)
    for s in(1,-1):
        b.ell(H,(s*.265,-.64,3.56),(.205,.34,.25),.14); b.ell(H,(s*.215,-.86,4.02),(.16,.13,.085),.10,rz(s*.25)@ry(s*.25)); b.ell(H,(s*.18,-.50,4.05),(.27,.38,.19),.12)
        b.ell(H,(s*.27,-.88,3.70),(.16,.14,.08),.08)
    # морда: спинка, губы-брыли, подушечки усов
    b.cone(H,(0,-.80,3.72),(0,-1.44,3.55),.225,.175,.09); b.cone(H,(0,-.75,3.48),(0,-1.36,3.40),.31,.22,.14)
    for s in(1,-1):
        b.ell(H,(s*.140,-1.42,3.355),(.170,.21,.160),.07,rz(-s*.2)); b.ell(H,(s*.195,-1.13,3.345),(.160,.37,.165),.09,rz(-s*.16)); b.ell(H,(s*.235,-.86,3.42),(.16,.24,.16),.1)
    # нижняя челюсть
    b.cone('jaw',(0,-.62,3.14),(0,-1.18,2.99),.25,.16,.10); b.ell('jaw',(0,-1.26,2.965),(.19,.20,.095),.06); b.ell('jaw',(0,-1.02,3.0),(.24,.30,.10),.08)
    # уши: висячие треугольники
    for s in(1,-1):
        E_='earL' if s>0 else 'earR'; a,R=earR(s); u=R[:,2]
        b.ell(E_,a-u*.02+V(-s*.03,0,0),(.23,.13,.13),.08,R); b.ell(E_,a+u*.26,(.30,.070,.32),.05,R); b.ell(E_,a+u*.55,(.235,.062,.33),.05,R); b.ell(E_,a+u*.80,(.15,.055,.20),.05,R)
    # вырезы: глаза, рот, губная борозда, ложбинка лба
    b.eR=[look((s*.09,-1,.03)) for s in(1,-1)]; b.ec=[sy(EC,s) for s in(1,-1)]; b.er=ER
    for i,s in enumerate((1,-1)):
        R=look((s*.42,-1,.0))@rz(-s*.10); b.ell(None,b.ec[i]+R[:,2]*.13,(.108,.078,.20),.016,R,cut=True)
    b.ell(None,(0,-1.16,3.135),(.275,.48,.085),.02,rx(.10),cut=True); b.ell(None,(0,-1.50,3.125),(.28,.18,.085),.02,cut=True)
    for i in range(3,len(UL)-1):
        for s in(1,-1): b.cone(None,sy(UL[i],s)-V(0,0,.02),sy(UL[i+1],s)-V(0,0,.02),.012,.012,.012,cut=True)
    b.cone(None,V(0,-1.64,3.44),V(0,-1.61,3.22),.012,.016,.03,cut=True); b.ell(None,(0,-1.60,3.175),(.075,.14,.060),.05,cut=True); b.cone(None,(0,-.98,4.12),(0,-.62,4.42),.03,.02,.10,cut=True)
    b.mesh((-1.55,-1.95,-.08),(2.0,1.7,4.7),res)
def nosemesh():
    n=Body(); n.joint('head',(0,0,0)); c=NOSE; H='head'
    n.ell(H,c+V(0,.02,.03),(.185,.115,.092),.03); n.ell(H,c+V(0,-.02,-.04),(.11,.10,.095),.05)
    for s in(1,-1):
        n.ell(H,c+V(s*.108,-.015,-.005),(.095,.105,.088),.03); n.ell(None,c+V(s*.082,-.12,-.012),(.036,.075,.030),.018,ry(s*.35),cut=True); n.cone(None,c+V(s*.10,-.10,-.028),c+V(s*.185,-.03,-.050),.017,.008,.014,cut=True)
    n.cone(None,c+V(0,-.128,.03),c+V(0,-.12,-.12),.006,.010,.018,cut=True)
    n.mesh(c-V(.24,.2,.2),c+V(.24,.2,.2),.007,smooth=.8); return c+V(0,.02,0)+(n.v-c-V(0,.02,0))*V(.88,.92,.90),n.fc
def clawmesh():
    v,f=[],[]
    for s in(1,-1):
        for u in(-1.5,-.5,.5,1.5):
            g=.035*abs(abs(u)-.5)
            for c in(V(s*.345+u*.104,-1.135+g,.085),V(s*.95+u*.102,-.99+g,.080)): q=uvsphere(c,V(.020,.055,.026),rx(.45),10); f.append(q[1]+sum(map(len,v))); v.append(q[0])
    return np.concatenate(v),np.concatenate(f)
def tonguemesh():
    from scipy.interpolate import make_interp_spline as sp
    cy=[(-.72,3.13),(-1.00,3.095),(-1.25,3.085),(-1.42,3.085),(-1.525,3.045),(-1.565,2.965),(-1.565,2.89)]; w=[.14,.165,.170,.165,.155,.135,.105]; x=np.linspace(0,1,7); u=np.linspace(0,1,60); C=sp(x,np.array(cy),3)(u); w=sp(x,w,3)(u)*np.sqrt(np.clip(1-((u-.80)/.2001).clip(0)**2,0,1)); T=nrm(np.gradient(C,axis=0)); Nn=np.stack([-T[:,1],T[:,0]],1); Nn*=np.sign(Nn[0,1]) ; h=.040*np.sqrt(np.clip(1-((u-.86)/.1401).clip(0)**2,0,1))+.002
    a=np.linspace(0,2*np.pi,48,endpoint=False); X=np.cos(a)[None]*w[:,None]; top=np.sin(a); H=np.sign(top)*np.abs(top)**.8*h[:,None]+.030*(np.cos(a)**2)[None]*(w/.165)[:,None]-.030*np.exp(-(X/.022)**2)*(top>0)*(w/.17)[:,None]
    v=np.stack([X,C[:,None,0]+Nn[:,None,0]*H,C[:,None,1]+Nn[:,None,1]*H],-1); m=48; i=np.arange(59)[:,None]; j=np.arange(m)[None]; A=i*m+j; B=i*m+(j+1)%m
    f=np.stack([A,A+m,B+m,B],-1).reshape(-1,4); cd=np.exp(-(X/.03)**2)*.35; e=np.repeat(u[:,None],m,1); col=mix(np.tile(V(.62,.20,.19),(X.size,1)),V(.40,.09,.09),cd.ravel()); col=mix(col,V(.74,.30,.28),(ss(.7,1,e)*.5).ravel()); return v.reshape(-1,3),f,col
def make(coat='golden',n=220000,res=.026,seed=1):
    b=Dog(); anatomy(b,res); p_=PAL[coat]; b.pal=p_; b.nosem=nosemesh(); b.claw=clawmesh(); b.tong=tonguemesh(); ec=b.ec
    ab=lambda p:np.c_[np.abs(p[:,0]),p[:,1:]]
    ed=lambda p:np.linalg.norm(ab(p)-EC,axis=1)-ER
    nd=lambda p:np.linalg.norm((p-NOSE-V(0,.02,0))/V(.182,.13,.112),axis=1)
    ih,ijw=b.joints.index('head'),b.joints.index('jaw')
    def lips(p,nz):   # край губ и полость рта: низ верхней губы, верх нижней челюсти
        w=b.f(p)[1]; x,y,z=ab(p).T; box=(y<-.80)&(x<.46)&(z<3.37)&(z>2.93); up=w[:,ih]<w[:,ijw]; return box&np.where(up,nz<-.82,nz>.22)&~((y<-1.0)&up&(z>3.27))
    lm=lips(b.v,b.vn[:,2]); ltree=cKDTree(b.v[lm]); m=lm*1.; e=np.concatenate([b.fc[:,[0,1]],b.fc[:,[1,2]],b.fc[:,[2,0]]]); dg=np.bincount(e[:,0],minlength=len(m))
    for _ in range(6): m=.5*m+.5*np.bincount(e[:,0],m[e[:,1]],len(m))/dg
    b.lipm=m
    ld=lambda p:np.minimum(ltree.query(p,distance_upper_bound=.6)[0].clip(0,.6),polyd(UL[3:],ab(p))); b.ed,b.nd,b.ld=ed,nd,ld
    ij=lambda *k:[b.joints.index(j) for j in k]
    near=lambda p,js,t:b.f(p)[1][:,js].min(1)<t
    ears=lambda p:near(p,ij('earL','earR'),.035)&(p[:,2]<4.3); tail=lambda p:near(p,ij(*[f't{i}' for i in range(6)]),.03)
    hd=lambda p:ss(3.0,3.4,p[:,2]+.45*(-p[:,1]-.55))       # 1 = голова
    dens=lambda p:np.where((ed(p)<.004)|(nd(p)<1)|(ld(p)<.020),0,1)*(1+4*hd(p))*np.where((p[:,2]<1.35)&(p[:,1]<-.35),2.3,1)*np.where((p[:,2]<.35)&(p[:,1]<-.35),1.5,1)*np.where(tail(p),2.0,1)
    def flow(r,n):
        x,y,z=r.T; ax=np.abs(x); s=np.sign(x); h=hd(r)[:,None]
        f=nrm(r-V(0,-1.95,3.66))*V(1.1,1,1); f[:,2]-=.45*ss(3.75,3.45,z)*ss(-1.5,-1.0,y); ew=np.exp(-np.maximum(ed(r),0)/.06); f=nrm(f)+.55*ew[:,None]*nrm(r-ec[0]*np.stack([s,0*s+1,0*s+1],1)); q=nrm(ec[0]*np.stack([s,0*s+1,0*s+1],1)-r); f=f-q*((f*q).sum(1).clip(0)*1.35*np.exp(-np.maximum(ed(r)-.03,0)/.10))[:,None]
        bd=np.stack([.16*s+0*x,.12+0*x,-1+0*x],1); th=ss(-.35,-.1,y)*ss(1.6,1.2,z)*ss(.35,.5,ax); bd=mix(bd,np.stack([.15*s,.55+0*x,-.75+0*x],1),th)
        lg=(y<-.35)&(z<1.35)&(ax<.62); bd=np.where(lg[:,None],np.stack([.12*s,.50*ss(-.62,-.45,y),-1+0*x],1),bd); paw=(z<.27)&(y<-.5); bd=np.where(paw[:,None],V(0,-1,-.35),bd)
        o=h*f+(1-h)*bd; tw=tail(r); i=np.argmin(np.stack([np.linalg.norm(r-(TP[k]+TP[k+1])/2,axis=1) for k in range(6)]),0); dq=np.stack([np.linalg.norm(r-(TP[k]+TP[k+1])/2,axis=1) for k in range(6)],1); wq=np.exp(-(dq/.24)**2)+1e-9; wq/=wq.sum(1,keepdims=True); td=nrm(wq@np.stack([nrm(TP[k+1]-TP[k]) for k in range(6)])); q=r-np.array(TP)[i]; q=q-(q*td).sum(1)[:,None]*td; o=np.where(tw[:,None],td+.95*nrm(q)*V(1,1,.6)+V(0,0,-.25),o)
        e=ears(r); a,R=earR(1); u=R[:,2]; o=np.where(e[:,None],np.stack([s*u[0],0*x+u[1],0*x+u[2]],1)+.35*np.stack([s*.2,0*x-.3,0*x],1),o); return o
    def length(r):
        x,y,z=r.T; ax=np.abs(x); h=hd(r); dn=np.linalg.norm((r-V(0,-1.6,3.42)),axis=1); face=.035+.075*ss(.25,.95,dn)+.10*ss(1.0,1.4,dn)*ss(3.9,3.6,z)
        L=.24+.36*np.exp(-((x/.60)**2+((y+.8)/.45)**2+((z-2.0)/.70)**2))+.18*np.exp(-((z-2.85)/.4)**2)*(y<.2)
        L=np.where((y<-.35)&(z<1.35)&(ax<.62),.10+.26*ss(-.62,-.42,y)*ss(.25,.6,z)+.10*ss(.9,1.3,z),L); L=np.where((z<.30)&(y<-.45),.048,L); L=L*(1-h)+face*h
        a,R=earR(1); hh=(ab(r)-a)@R[:,2]; L=np.where(ears(r),.13+.13*ss(.2,.85,hh),L); L=np.where(tail(r),.56,L)
        L=np.minimum(L,.024+.42*np.maximum(ld(r)-.01,0)); L=np.minimum(L,.022+.42*np.maximum(ed(r)-.01,0)); return np.minimum(L,.02+.07*np.maximum(nd(r)-1,0))
    base,dark,lite=p_['base'],p_['dark'],p_['lite']
    def color(r,rng=None,cv=0):
        x,y,z=r.T; ax=np.abs(x); n=(0 if rng is None else rng.normal(size=len(r))*.10)+cv*.06; c=np.tile(base,(len(r),1)); h=hd(r); w=.10*np.sin(4*z+3*x)+.10*np.sin(5*y-2*z+1)
        chest=np.exp(-((x/.50)**2+((y+.85)/.42)**2+((z-1.75)/.95)**2)); lf=((y<-.30)&(z<1.4)&(ax<.65))*(.35+.4*ss(-.6,-.42,y)); back=ss(-.2,.5,y)*ss(.9,1.8,z); paw=ss(.45,.15,z)*(y<-.3)
        c=mix(c,lite,np.clip(chest*.95+lf+paw*.75+n+w*.5,0,1)*(1-h)); c=mix(c,dark,np.clip(back*.55+n+w,0,1)*(1-h))
        muz=ss(1.1,.6,np.linalg.norm((r-V(0,-1.45,3.30))/V(.42,.62,.36),axis=1)); eyeb=np.exp(-((ab(r)-V(.20,-.92,4.05))**2/V(.10,.2,.06)**2).sum(1)); eyel=np.exp(-np.maximum(ed(r),0)/.05); cheek=np.exp(-(((ax-.42)/.2)**2+((z-3.38)/.2)**2))*h
        c=mix(c,lite,np.clip(muz*.50+eyeb*.8+eyel*.40+cheek*.45,0,1)*h); br=np.exp(-((x/.10)**2))*ss(-1.3,-.9,y)*ss(3.60,3.72,z)*.14; br=br+.05*np.exp(-((x/.40)**2+((z-4.25)/.25)**2))+.28*np.exp(-(polyd([V(.22,0,3.70),V(.33,0,3.52),V(.40,0,3.36)],ab(r)*V(1,0,1))/.05)**2)*(y<-.7)+.25*np.exp(-((ab(r)-V(.15,-.98,3.74))**2/V(.07,.14,.10)**2).sum(1)); c=mix(c,dark,np.clip(br+n*.5,0,1)*h)
        e=ears(r); c=np.where(e[:,None],mix(np.tile(dark,(len(r),1)),base,np.clip(.25+n+.35*w+.3*ss(3.5,3.1,z),0,1)),c); tw=tail(r); c=np.where(tw[:,None],mix(np.tile(base,(len(r),1)),lite,np.clip(.45+n+w,0,1)),c); return c
    b.color=color; b.lidc=mix(base,lite,.15)
    b.coatfur(n,dens,flow,length,color,lift=lambda r:np.where(ears(r),.30,np.where(tail(r),.36,.42-.10*hd(r))),rad=lambda r:np.where(hd(r)>.5,.0046,.0064),seed=seed,clump=lambda r:np.where(tail(r),.14,.42))
    t=np.linspace(0,1,5); wh=[]; rng=np.random.default_rng(3)
    for s in(1,-1):
        for i in range(8): a=V(s*(.20+.022*(i%4)),-1.50+.07*(i%4),3.42-.055*(i//4)); d=nrm(V(s,-.35+.15*(i%4),.02-.25*(i//4)+rng.normal()*.08)); l=.34+rng.normal()*.05; wh.append(a+d*(l*t)[:,None]+V(0,.10,-.14)*(t**2)[:,None])
        for i in range(0): a=V(s*(.20+.05*i),-.955,4.07); d=nrm(V(s*(.15+.2*i),-.7,.7)); wh.append(a+d*(.20*t)[:,None]+V(s*.03,.05,-.06)*(t**2)[:,None])
    b.whisk=np.array(wh); return grow(b)
HS,BZ,HC=1.12,.93,V(0,-.35,3.10)
def fh(p): return (np.asarray(p,float)-HC)*HS+V(0,-.35,HC[2]*BZ+.06)
def fb(p): return np.asarray(p,float)*V(1,1,BZ)
def grow(b):
    w=lambda W:W[:,[b.joints.index(j) for j in('head','jaw','earL','earR')]].sum(1); a=w(b.W)[:,None]; b.v0=b.v; b.v=fb(b.v)*(1-a)+fh(b.v)*a; P=b.hair['P'].astype(float); a=w(b.hair['W'])[:,None,None]; b.hair['P']=(fb(P)*(1-a)+fh(P)*a).astype('f4')
    b.whisk=fh(b.whisk); b.claw=(fb(b.claw[0]),b.claw[1]); b.nosem=(fh(b.nosem[0]),b.nosem[1]); b.tong=(fh(b.tong[0]),)+b.tong[1:]; b.ec=[fh(e) for e in b.ec]; b.er*=HS; b.rest={j:(fh if j in('head','jaw','earL','earR') else fb)(c) for j,c in b.rest.items()}; return b
ANCHORS={k:(fb if k[:4] in('neck','back') else fh)(c) for k,c in ANCHORS.items()}
def addhair2(name,P,R,col,m,L,tip=1.12):   # цвет по длине: корни темнее, концы светлее
    n,k=P.shape[:2]; rt=(1.05-.45*ss(.07,.25,L)+.22*ss(.40,.52,L))[:,None]; o=addhair(name,P,R,col,m); c=o.data; c.attributes.remove(c.attributes['col']); t=np.linspace(0,1,k); q=np.clip(col[:,None]*(rt+(tip-rt)*ss(0,.8,t)[None])[...,None],.001,1); a=c.attributes.new('col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.concatenate([q,np.ones((n,k,1))],-1).astype('f4').ravel()); return o
def skincol(c): return np.clip(c,1e-4,1)**.5*(.25+.36*ss(.02,.15,c.mean(1) if np.ndim(c)>1 else c.mean()))[...,None]
def lid(b,i,T,blink,hm,low=0):
    n=30; vv,F=(q:=uvsphere(V(0,0,0),1.,n=n))[2],q[1]; F=F[(vv[:,2]>-.02)[F].all(1)]; sg=1-2*i; Rl=b.eR[i]@(rz(sg*.10)@rx(2.12-.04*blink) if low else rz(-sg*.20*(1-blink))@rx(-(2.10-1.08*blink))); P=b.ec[i]+(vv@Rl.T)*b.er*(1.045 if low else 1.06); rng=np.random.default_rng(5+i); c0=b.lidc; edge=ss(.36,.12,vv[:,2])
    col=np.clip(mix(np.tile(np.clip(c0,1e-4,1)**.75*.55,(len(vv),1)),b.pal['lip'],edge),0,1); addmesh(f'lid{i}{low}',T(P),F,pbr(f'lid{i}{low}',attr='col',rough=.5),col)
    a=rng.normal(size=(14000,3)); a=nrm(a); a=a[a[:,2]>.20]; t=np.linspace(0,1,4); r=b.ec[i]+(a@Rl.T)*b.er*1.06; d=nrm((a*.5+V(0,-1. if low else 1.,0))@Rl.T); H=r[:,None]+d[:,None]*(.075*t)[None,:,None]; addhair(f'lh{i}{low}',T(H.reshape(-1,3)).reshape(H.shape),np.tile(.006*(1-.7*t),(len(H),1)),np.clip(c0*(.45+.55*ss(.2,.5,a[:,2]))[:,None]*rng.uniform(.8,1.2,(len(H),1)),0,1),hm)
def bumpmat(name,rough,coat,sss,scale,strength,col=None,attr=None):
    m=pbr(name,col=col,attr=attr,rough=rough,coat=coat,sss=sss,spec=.35); nt=m.node_tree; p=[q for q in nt.nodes if q.type=='BSDF_PRINCIPLED'][0]; v=nt.nodes.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value=scale; g=nt.nodes.new('ShaderNodeNewGeometry'); tc=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],v.inputs['Vector']); bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=strength; bp.inputs['Distance'].default_value=.01; nt.links.new(v.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],p.inputs['Normal']); return m
def scene(b,pose=None,blink=0):
    M=b.mats(pose or {}); v=b.skin(b.v,b.W,M); p=b.pal; col=skincol(b.color(b.v0)); x,y,z=b.v0.T; col*=(1-.5*(z<.30)*(y<-.8)*np.exp(-(np.minimum(np.abs((np.abs(x)-.345+.05)%.1-.05),1)/.016)**2)*((np.abs(x)<.50)))[:,None]; lip=p['lip']
    col=mix(col,lip,ss(.030,.006,b.ed(b.v0))); col=mix(col,lip,ss(1.12,1.0,b.nd(b.v0))); x,y,z=b.v0.T; dl=b.ld(b.v0); col=mix(col,lip,ss(.022,.008,dl)); col=mix(col,V(.10,.022,.022),b.lipm*ss(.24,.16,np.abs(x))*ss(-1.45,-1.36,y)); col=mix(col,lip,ss(.022,.010,np.abs(x))*(y<-1.5)*(z<3.46)*(z>3.1))
    addmesh('skin',v,b.fc,pbr('skin',attr='col',rough=.55,sss=.08,spec=.22),np.clip(col,0,1)); h=b.hair; hm=hairmat(); addhair2('fur',b.skin(h['P'],h['W'],M),h['R'],h['col'],hm,h['L'])
    def TT(j): Mh=M[b.joints.index(j)]; return lambda q:np.asarray(q)@Mh[:3,:3].T+Mh[:3,3]
    T=TT('head'); Mh=M[b.joints.index('head')]; t=np.linspace(0,1,5); addhair('wh',T(b.whisk),np.tile(.0024*(1-.8*t),(len(b.whisk),1)),np.full((len(b.whisk),3),.10)*V(1,.85,.7),hm)
    addmesh('nose',T(b.nosem[0]),b.nosem[1],bumpmat('nose',.36,.30,0,48,.16,col=p['nose'])); addmesh('claw',TT('legs')(b.claw[0]),b.claw[1],pbr('claw',col=(.02,.014,.011),rough=.35)); addmesh('tongue',TT('jaw')(b.tong[0]),b.tong[1],bumpmat('tongue',.34,.35,.25,90,.18,attr='col'),b.tong[2])
    for i in(0,1): lid(b,i,T,blink,hm); lid(b,i,T,blink,hm,1); eye(T(b.ec[i]),b.er,Mh[:3,:3]@b.eR[i],p['iris'],(.46,.46),name=f'eye{i}',edge=(.02,.010,.006),iris_r=.90)
def idle(u):
    tau=2*np.pi; br=.5-.5*np.cos(2*tau*u); s=1+.015*br; S=V(1+.012*br,1+.018*br,1+.006*br); tilt=.075*np.sin(tau*u); nod=.025*np.sin(tau*u+1.)-.012*br; tw=np.exp(-((u-.30)/.022)**2)-.5*np.exp(-((u-.345)/.02)**2)
    P=dict(chest=(np.eye(3),V(0,0,0),S),neck=(np.eye(3),V(0,0,0),1/S),head=(ry(tilt)@rx(nod)@rz(.05*np.sin(tau*u+.6)),V(0,0,0),1.),jaw=(rx(.03*np.sin(2*tau*u)),V(0,0,0),1.))
    P['earL']=(ry(-.05*np.sin(tau*u-.5)-.22*tw)@rx(-.10*tw),V(0,0,0),1.); P['earR']=(ry(-.05*np.sin(tau*u-.5)),V(0,0,0),1.)
    for i in range(6): P[f't{i}']=(rz((.05+.018*i)*np.sin(3*tau*u-.45*i)),V(0,0,0),1.)
    d=abs(u%1-.6); return P,float(ss(.040,.012,d))
if __name__=='__main__':
    t=time.time(); A=sys.argv; out,size,smp,n=A[1],int(A[2]),int(A[3]),int(A[4]); view=A[5] if len(A)>5 else 'full'; bl=float(A[6]) if len(A)>6 else 0; import os; b=make(os.environ.get('COAT','golden'),n); print('build',round(time.time()-t,1),len(b.v),flush=True)
    pose=None
    if os.environ.get('CAMX'): FACE,FORTHO=eval(os.environ['CAMX'])
    if len(A)>7: pose,b2=idle(float(A[7])); bl=max(bl,b2)
    cam,o={'full':(CAM,ORTHO),'face':(FACE,FORTHO)}[view]; reset(size,smp,cam,o); scene(b,pose,bl); render(out)
