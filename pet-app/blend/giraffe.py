"""Жирафёнок лежит, подогнув ноги, шея вверх, морда к камере. Тот же движок, что у кошки (fur.py). Единица = 10 см «питомца»."""
import sys; from fur import *
def look(d):  # базис: полюс Z смотрит по d, X вправо, Y вверх
    z=nrm(V(*d)); x=nrm(np.cross(V(0,0,1),z)); y=np.cross(z,x); return np.stack([x,y,z],1)
def ax3(u,w):  # базис: Z вдоль u, Y ближе к w
    u=nrm(V(*u)); w=V(*w); w=nrm(w-(w@u)*u); return np.stack([np.cross(w,u),w,u],1)
TH=-.80; BR=rz(TH); B_=lambda *p:BR@V(*p)                       # корпус повёрнут к зрителю правым боком
HS=1.2; HO=V(-.50,-.86,3.10); HR=rz(-.26)@rx(.44); H_=lambda *p:HO+HR@V(*p)*HS # голова: вперёд = -Y, вверх = Z
toB=lambda p:p@BR; toH=lambda p:(p-HO)@HR/HS
CAM=((-3,-22,4.4),(-.16,0,1.90)); ORTHO=4.45
EC=[V(s*.240,-.265,.085) for s in(1,-1)]; ER=.146; ED=[V(s*.66,-.75,.42) for s in(1,-1)]
EA=[V(s*.27,.13,.10) for s in(1,-1)]; EU=[nrm(V(s*1,.16,.22)) for s in(1,-1)]; EW=[V(s*.25,-1,-.25) for s in(1,-1)]; EL=.80   # уши: корень, ось, куда раскрыто
OS=[(V(s*.115,.06,.24),V(s*.155,.16,.52)) for s in(1,-1)]
NP=np.array([B_(0,-.50,1.02),B_(0,-.80,1.55),V(-.60,-.72,2.02),V(-.54,-.70,2.50),H_(0,.10,-.10)]); NR=np.array([.44,.355,.28,.245,.24])
ND=np.array([B_(0,.55,1),B_(.12,.8,.5),B_(.32,1,.15),B_(.34,1,.05),HR@V(.35,1,.1)])
def _neck():
    from scipy.interpolate import CubicSpline
    s=np.linspace(0,1,5); t=np.linspace(0,1,41); return CubicSpline(s,NP)(t),np.interp(t,s,NR),nrm(np.stack([np.interp(t,s,ND[:,i]) for i in range(3)],1)),t
NC,NRR,NDD,NT=_neck(); NTan=nrm(np.gradient(NC,axis=0))
def neckc(p):  # (параметр вдоль шеи, косинус к загривку, расстояние до оси)
    i=cKDTree(NC).query(p)[1]; q=p-NC[i]; q=q-(q*NTan[i]).sum(1)[:,None]*NTan[i]; d=np.linalg.norm(q,axis=1); D=nrm(NDD[i]-(NDD[i]*NTan[i]).sum(1)[:,None]*NTan[i]); return NT[i],(q*D).sum(1)/(d+1e-6),d
TP=[B_(.02,1.02,1.06),B_(.16,1.20,.84),B_(.36,1.27,.55),B_(.60,1.20,.27),B_(.86,1.00,.13),B_(1.06,.74,.10)]
FL=[[V(.40,-.50,.62),V(.41,-1.10,.30),V(.36,-1.22,.17),V(.40,-.50,.10),V(.42,-.30,.09)],      # перед, видимая: подогнута
    [V(-.38,-.55,.60),V(-.34,-1.12,.27),V(-.32,-1.25,.17),V(-.30,-1.85,.13),V(-.30,-2.05,.10)]]  # дальняя: вытянута вперёд
BL=[[V(s*.50,.62,.62),V(s*.66,.12,.40),V(s*.68,.98,.17),V(s*.80,.10,.10),V(s*.82,-.10,.09)] for s in(1,-1)]
PAL=dict(classic=(V(.31,.108,.034),V(.145,.044,.014),V(.76,.54,.31),V(.82,.66,.46)),dark=(V(.16,.052,.020),V(.055,.018,.008),V(.80,.58,.35),V(.88,.74,.55)),pale=(V(.60,.32,.13),V(.42,.19,.065),V(.92,.79,.58),V(.95,.86,.70)))  # пятно, середина пятна, сетка, светлое
def seg(p,a,b): ab=b-a; t=np.clip((p-a)@ab/(ab@ab),0,1); return np.linalg.norm(p-a-t[:,None]*ab,axis=1),t
def noise(p,f,s=0): 
    a=p*f; return (np.sin(a[:,0]*1.0+1.7*np.sin(a[:,1]*.9+s)+s)+np.sin(a[:,1]*1.1+1.6*np.sin(a[:,2]*.8+2*s)+1.3*s)+np.sin(a[:,2]*.95+1.5*np.sin(a[:,0]*1.05+3*s)+.7*s))/3
def build(res=.026):
    b=Body(); J=b.joint
    J('hip',B_(0,.5,.6)); J('belly',B_(0,.2,.70),'hip'); J('neck1',NC[4],'hip'); J('neck2',NC[17],'neck1'); J('neck3',NC[28],'neck2'); J('head',NC[38],'neck3')
    J('earL',H_(*EA[0]),'head'); J('earR',H_(*EA[1]),'head'); J('legs',B_(0,-.8,.3),'hip')
    for i in range(5): J(f't{i}',TP[i],'hip' if i==0 else f't{i-1}')
    eB=lambda j,c,r,k,R=np.eye(3),**q:b.ell(j,B_(*c),r,k,BR@R,**q); eH=lambda j,c,r,k,R=np.eye(3),**q:b.ell(j,H_(*c),V(*r)*HS,k*HS,HR@R,**q); cH=lambda j,a,c,ra,rb,k,**q:b.cone(j,H_(*a),H_(*c),ra*HS,rb*HS,k*HS,**q)
    # корпус: холка выше крупа
    eB('belly',(0,.18,.68),(.60,.92,.60),.2); eB('hip',(0,.72,.74),(.50,.48,.52),.2); eB('hip',(0,-.42,.86),(.45,.50,.62),.22,rx(-.2)); b.cone('hip',B_(0,-.42,1.12),B_(0,.62,.96),.30,.27,.2)
    for i in range(40):
        j='neck1' if i<17 else 'neck2' if i<28 else 'neck3'
        if i%2==0: b.cone(j,NC[i],NC[i+2],NRR[i]*.93,NRR[i+2]*.93,.05); b.cone(j,NC[i]+NDD[i]*NRR[i]*.28,NC[i+2]+NDD[i+2]*NRR[i+2]*.28,NRR[i]*.80,NRR[i+2]*.80,.05)
    # ноги
    for k,(L,hind) in enumerate(((FL[0],0),(FL[1],0),(BL[0],1),(BL[1],1))):
        L=[B_(*q) for q in L]; s=1 if k%2==0 else -1
        if hind: eB('hip',(s*.44,.60,.58),(.26,.52,.50),.14,rx(-.25)); b.cone('hip',L[0],L[1],.30,.17,.12); b.cone('legs',L[1],L[2],.165,.095,.08)
        else: eB('hip',(s*.34,-.52,.74),(.20,.36,.44),.16); b.cone('hip',L[0],L[1],.20,.125,.10)
        kn=L[2]; b.ell('legs',kn,(.125,.125,.115) if not hind else (.11,.12,.115),.06); b.cone('legs',L[2],L[3],.085,.075,.05); b.ell('legs',L[3],(.10,.10,.09),.05); b.cone('legs',L[3],L[4],.085,.095,.04)
        d=nrm(L[4]-L[3]); d[2]*=.3; d=nrm(d); R=ax3(d,(0,0,1)); sd=R[:,0]
        for u in(1,-1): b.ell('legs',L[4]+d*.10+sd*u*.044-V(0,0,.005),(.052,.085,.12),.012,R)
    b.hoof=[(B_(*L[4]),nrm(B_(*(L[4]-L[3])))) for L in FL+BL]
    b.chain([f't{i}' for i in range(5)],TP,[.10,.065,.050,.045,.05,.03],.06)
    # голова
    H='head'; eH(H,(0,.02,.02),(.30,.33,.29),.12); eH(H,(0,-.24,.13),(.215,.26,.17),.12); eH(H,(0,-.17,.24),(.10,.15,.09),.10)
    cH(H,(0,-.25,.06),(0,-.92,-.10),.215,.130,.12); cH(H,(0,-.05,-.15),(0,-.90,-.235),.20,.10,.12)
    for s in(1,-1):
        eH(H,(s*.235,-.215,.110),(.160,.225,.180),.09); eH(H,(s*.27,-.30,-.04),(.08,.12,.06),.06); eH(H,(s*.16,-.12,-.13),(.15,.28,.19),.12); eH(H,(s*.095,-1.03,-.10),(.10,.15,.105),.06)   # орбита, щека, ноздря-подушка
        eH(H,(s*.080,-1.13,-.135),(.105,.115,.080),.06)   # верхняя губа, свисает
        i=0 if s>0 else 1; cH(H,OS[i][0],OS[i][1],.078,.050,.07); eH(H,OS[i][1],(.056,.056,.05),.03)
        R=ax3(EU[i],EW[i]); u,w=R[:,2],R[:,1]; a=EA[i]; Ej='earL' if i==0 else 'earR'
        cH(Ej,a-u*.06,a+u*.14,.085,.075,.07); eH(Ej,a+u*.36,(.185,.075,.29),.06,R); eH(Ej,a+u*.58,(.105,.045,.24),.06,R)
        eH(Ej,a+u*.38+w*.085,(.150,.092,.265),.03,R,cut=True); eH(Ej,a+u*.56+w*.05,(.080,.048,.19),.03,R,cut=True)
    eH(H,(0,-1.125,-.140),(.12,.13,.098),.06); eH(H,(0,-1.10,-.295),(.128,.132,.080),.035)
    for i,s in enumerate((1,-1)): R=look(ED[i])@rz(-s*.34); eH(None,EC[i]+R[:,2]*.13,(.136,.101,.20),.016,R,cut=True)
    for s in(1,-1): R=look((s*.55,-1,.35))@rz(-s*.75); eH(None,(s*.118,-1.135,-.075),(.058,.020,.074),.014,R,cut=True)
    MP=[H_(0,-1.25,-.232),H_(.07,-1.225,-.230),H_(.140,-1.13,-.200),H_(.190,-1.01,-.140),H_(.208,-.91,-.070)]; MM=[H_(*(toH(q[None])[0]*V(-1,1,1))) for q in MP]
    for M in(MP,MM):
        for i in range(4): b.cone(None,M[i],M[i+1],.018,.012,.018,cut=True)
    b.md=lambda p:np.min([seg(p,M[i],M[i+1])[0] for M in(MP,MM) for i in range(4)],0)
    b.mesh((-2.3,-2.6,-.06),(2.1,2.0,4.9),res); return b
def make(coat='classic',n=260000,seed=1):
    b=build(); P_,Pd,Pl,Pw=PAL[coat]; jx=b.joints.index; b.ec=[H_(*e) for e in EC]; b.er=ER*HS; b.eR=[HR@look(d)@rz(-s*.30) for d,s in zip(ED,(1,-1))]
    ed=lambda p:np.minimum(*[np.linalg.norm(p-e,axis=1) for e in b.ec])-b.er; b.ed0=ed
    nose=lambda p:np.min([np.linalg.norm(((toH(p)-V(s*.118,-1.135,-.075))@(look((s*.55,-1,.35))@rz(-s*.75)))/V(.068,.030,.094),axis=1) for s in(1,-1)],0); b.nose=nose
    def ear(p):  # доля «внутри уха», доля «ухо вообще»
        q=toH(p); o=np.zeros(len(p)); e=np.zeros(len(p))
        for i in(0,1):
            R=ax3(EU[i],EW[i]); l=(q-EA[i])@R; h=l[:,2]/EL; wd=.170*np.sqrt(np.clip(4*h*(1-h),0,1)); e=np.maximum(e,ss(.02,.12,h)*(np.abs(l[:,0])<.24)*(np.abs(l[:,1])<.2)); o=np.maximum(o,(l[:,1]>-.045+.0*h)*ss(.10,.17,h)*ss(1,.9,h)*ss(wd+.0,wd-.035,np.abs(l[:,0])))
        return o,e
    def earc(p):
        q=toH(p); return np.max([ss(.10,.0,np.abs(((q-EA[i])@ax3(EU[i],EW[i]))[:,0]))*ss(.75,.15,((q-EA[i])@EU[i])/EL) for i in(0,1)],0)
    b.ear=ear
    oss=lambda p:np.min([np.linalg.norm(toH(p)-o[1],axis=1) for o in OS],0); osb=lambda p:np.min([seg(toH(p),o[0]+(o[1]-o[0])*.25,o[1])[0] for o in OS],0)
    tw=lambda p:np.min([seg(p,TP[i],TP[i+1])[0] for i in range(5)],0); tt=lambda p:np.argmin(np.stack([seg(p,TP[i],TP[i+1])[0] for i in range(5)]),0)
    hoof=lambda p:np.max([ss(.005,.02,(p-c)@d)*(np.linalg.norm(p-c-d*.1,axis=1)<.19) for c,d in b.hoof],0)
    legs=[(B_(*L[i]),B_(*L[i+1])) for L in FL+BL for i in range(1,4)]
    def reg(p):  # маски: голова, нога (и сколько вниз по ней)
        W=b.f(p)[1]; q=toH(p); hd=ss(.10,-.02,W[:,jx('head')]-W[:,jx('neck3')])*ss(.35,.0,q[:,1]); hd=np.maximum(hd,(np.minimum(W[:,jx('earL')],W[:,jx('earR')])<.03)*1.); lg=ss(.05,-.03,W[:,jx('legs')]-np.minimum(W[:,jx('hip')],W[:,jx('belly')])); return hd,lg
    # пятна: семена по поверхности, клетки Вороного с кривыми границами
    rng=np.random.default_rng(11); cen=b.v[b.fc].mean(1); c=cen[rng.choice(len(cen),14000,p=b.area/b.area.sum())]; hd,lg=reg(c); nt=neckc(c)
    rr=np.full(len(c),.315); rr=np.where((nt[2]<.6)&(c[:,2]>1.5),.27-.05*nt[0],rr); rr=rr*(1-lg)+.15*lg; rr=rr*(1-hd)+.125*hd; rr=rr*rng.uniform(.85,1.15,len(c)); S=np.zeros((0,3)); Sr=[]
    for q,r_ in zip(c,rr):
        if len(S)==0 or (np.linalg.norm(S-q,axis=1)>(np.array(Sr)+r_)/2).all(): S=np.vstack([S,q]); Sr.append(r_)
    Sr=np.array(Sr); tr=cKDTree(S); tone=rng.uniform(-1,1,len(S)); print('seeds',len(S))
    def cells(p):
        q=p+np.stack([noise(p,5.5,1),noise(p,5.5,2),noise(p,5.5,3)],1)*.045+np.stack([noise(p,17,4),noise(p,17,5),noise(p,17,6)],1)*.012; d,i=tr.query(q,k=6); d1=d[:,0]; e=np.min([(d[:,k]**2-d1**2)/(2*np.linalg.norm(S[i[:,k]]-S[i[:,0]],axis=1)+1e-6) for k in range(1,6)],0); return e,Sr[i[:,0]],tone[i[:,0]],d1
    def color(r,rng=None):
        n=0 if rng is None else rng.normal(size=len(r)); hd,lg=reg(r); q=toH(r); lb=toB(r); e,sr,tn,d1=cells(r); x,y,z=q.T; ax=np.abs(x)
        w=np.clip(.075*sr,.008,.03)*(1+.5*hd); patch=ss(w-.006,w+.010,e+n*.004); inn=ss(w,sr*.5,e)
        pc=mix(np.tile(P_,(len(r),1)),Pd,np.clip(inn*.75+.12*tn,0,1)); pc=pc*(1+.13*tn+.10*noise(r,9,7))[:,None]; c=np.tile(Pl,(len(r),1))*(1+.05*noise(r,6,8))[:,None]
        fade=np.ones(len(r)); W=b.f(r)[1]; fade*=1-ss(.32,.10,r[:,2])*(1-lg)*(W[:,jx('head')]>.3); 
        low=np.min([seg(r,B_(*L[2]),B_(*L[4]))[0] for L in FL+BL],0); fade*=1-lg*ss(.17,.12,low)*.5
        mz=ss(-.45,-.90,y); fade*=1-hd*mz
        c=mix(c,pc,patch*fade)
        # морда: тёплый лоб и спинка носа, светлые губы, бледные веки
        br=hd*ss(.20,.05,ax)*ss(-1.0,-.62,y)*ss(.0,.10,z+.16*(-y)); c=mix(c,P_*1.05+Pl*.10,np.clip(br*.55,0,1)); c=mix(c,Pw*V(.93,.88,.82),hd*mz*ss(.9,.2,br)*.75); c=mix(c,Pw*V(.44,.34,.28),hd*ss(-.96,-1.18,y)*.75); c=mix(c,V(.07,.04,.03),hd*ss(.062,.026,b.md(r))*.85)
        ew=np.exp(-np.maximum(ed(r),0)/.040); c=mix(c,Pw,hd*np.clip(ew*1.1-.12,0,1)*.9)
        i_,e_=ear(r); c=mix(c,mix(np.tile(P_*.6+Pl*.45,(len(r),1)),Pd*.5,ss(.55,.75,ax)*0),e_*(1-i_)*.8); c=mix(c,Pw*1.03,i_*.95); c=mix(c,Pl*.45+P_*.25,i_*earc(r)*.6)
        o=osb(r); c=mix(c,P_*.75,ss(.13,.09,o)*(z>.25)*.8); c=mix(c,V(.018,.011,.008),ss(.17,.11,oss(r)+n*.01)*(z>.3))
        t,co,_=neckc(r); mn=(co>.955)*(W[:,jx('head')]>-.02)*(t>.06)*(t<.98); c=mix(c,P_*.75,mn*.8)
        tm=(tw(r)<.14)*(tt(r)>=1); c=mix(c,Pl*.7+P_*.3,tm*.6*(tt(r)<3)); c=mix(c,V(.014,.009,.007),tm*(tt(r)>=3)); c=mix(c,V(.05,.035,.028),hoof(r)); return np.clip(c,.003,.97)
    b.color=color; b.lidc=(Pl*.72+P_*.28)*.92
    dens=lambda p:np.where((ed(p)<.020)|(nose(p)<1)|(b.md(p)<.010)|(hoof(p)>.3),0,1)*np.where(p[:,2]>2.75,3.2,1)*np.where((p[:,2]<.02)|((tw(p)<.12)&(tt(p)>=3)),0,1)*np.where(ear(p)[0]>.4,.35,1)
    TD=np.stack([nrm(TP[i+1]-TP[i]) for i in range(5)])
    def flow(r,n):
        W=b.f(r)[1]; hd,lg=reg(r); q=toH(r); f=B_(0,1,-.35)[None]*np.ones((len(r),1)); t,co,d=neckc(r); i=np.clip((t*40).astype(int),0,40); nk=ss(.12,-.02,np.minimum(np.minimum(W[:,jx('neck1')],W[:,jx('neck2')]),W[:,jx('neck3')]))*(1-hd); f=f*(1-nk)[:,None]-NTan[i]*nk[:,None]
        h=nrm(q-V(0,-1.35,-.05)); ew=np.exp(-np.maximum(ed(r),0)/.05); h=h@HR.T+1.0*ew[:,None]*nrm(r-np.where((q[:,0]>0)[:,None],b.ec[0],b.ec[1])); f=f*(1-hd)[:,None]+h*hd[:,None]
        for k in(0,1): e=(ear(r)[1]>.3)*(np.sign(q[:,0])==(1,-1)[k]); f=np.where(e[:,None],HR@EU[k],f)
        o=(osb(r)<.12)&(q[:,2]>.3); f=np.where(o[:,None],HR@V(0,.2,1),f); l=np.argmin(np.stack([seg(r,a,c)[0] for a,c in legs]),0); ld=np.stack([nrm(c-a) for a,c in legs])[l]; f=f*(1-lg)[:,None]+ld*lg[:,None]
        tm=(tw(r)<.13); return np.where(tm[:,None],TD[tt(r)],f)
    def length(r):
        hd,lg=reg(r); q=toH(r); L=.062*(1-hd)+hd*(.016+.034*ss(-1.0,-.2,q[:,1])); L=L*(1-.35*lg); L=np.minimum(L,.014+.5*np.maximum(ed(r),0)); L=np.minimum(L,.012+.5*b.md(r)); L=np.minimum(L,.012+.03*np.maximum(nose(r)-1,0)); return np.where(ear(r)[0]>.4,.085,L)
    sets=[]
    def add(n,dens,flow,length,color,**k): b.fur(n,dens,flow,length,color,**k); sets.append(b.hair)
    add(n,dens,flow,length,color,seed=seed,rad=lambda r:np.where(r[:,2]>2.75,.0030,.0046),clump=.10,per=14,rough=.12,lift=.42,droop=.05,K=4)
    # грива: стоячая щётка по загривку
    def dm(p): t,co,d=neckc(p); return ((co>.972)&(t>.05)&(t<.97)&(d<.6)&(b.f(p)[1][:,jx('head')]>-.05)&(p[:,2]>1.2))*1.
    def mc(r,rng): return mix(np.tile(P_*.6,(len(r),1)),Pd*.4,rng.random(len(r)))
    add(16000,dm,lambda r,n:n*0+V(0,0,.6)-.0*n,lambda r:.12+.17*ss(.05,.3,neckc(r)[0])*ss(1.0,.85,neckc(r)[0]),mc,seed=3,rad=.0062,clump=.25,per=25,rough=.10,lift=2.6,droop=-.02,K=4)
    # кисточки на рожках и хвосте
    blk=lambda r,rng:np.tile(V(.020,.012,.009),(len(r),1))*rng.uniform(.6,1.8,(len(r),1))
    add(5000,lambda p:((oss(p)<.085)&(toH(p)[:,2]>.55))*1.,lambda r,n:n*0+HR@V(0,.25,1),lambda r:np.full(len(r),.15),blk,seed=4,rad=.0052,clump=.3,per=30,rough=.22,lift=1.1,droop=.12,K=4)
    add(15000,lambda p:((tw(p)<.09)&(tt(p)>=3))*1.,lambda r,n:TD[tt(r)],lambda r:np.where(tt(r)==3,.30,.40),blk,seed=5,rad=.0042,clump=.55,per=110,rough=.09,lift=.16,droop=.16)
    k=max(s['P'].shape[1] for s in sets)
    def rs(A):  # к одному числу точек на волос
        m=A.shape[1]; 
        if m==k: return A
        t=np.linspace(0,m-1,k); i=np.minimum(t.astype(int),m-2); f=(t-i).reshape((1,-1)+(1,)*(A.ndim-2)); return A[:,i]*(1-f)+A[:,i+1]*f
    b.hair={q:np.concatenate([rs(s[q]) if q in('P','R') else s[q] for s in sets]).astype('f4') for q in('P','R','col','W')}; b.v0=b.v; b.dk=np.repeat([False,False,True,True],[len(s['P']) for s in sets]); return b
def lid(b,i,T,blink,hm,bk):  # верхнее веко с длинными ресницами
    u=uvsphere(V(0,0,0),1.,n=26); vv=u[2]; keep=(vv[:,2]>-.02)[u[1]].all(1); f=u[1][keep]; Rl=b.eR[i]@rx(-1.22*(1-blink)-.88); rad=b.er*1.05; c0=b.lidc; rng=np.random.default_rng(5+i)
    edge=np.exp(-np.maximum(vv[:,2],0)/.07); col=np.clip(mix(np.tile(c0*.6,(len(vv),1)),V(.018,.011,.010),edge),0,1); addmesh(f'lid{i}',T(b.ec[i]+(vv@Rl.T)*rad),f,pbr(f'lid{i}',attr='col',rough=.5),col)
    a=nrm(rng.normal(size=(5000,3))); a=a[a[:,2]>.10]; t=np.linspace(0,1,4); r=b.ec[i]+(a@Rl.T)*rad; d=nrm((a+V(0,-1.6,0))@Rl.T); h=r[:,None]+d[:,None]*(.032*t)[None,:,None]; addhair(f'lh{i}',T(h.reshape(-1,3)).reshape(h.shape),np.tile(.0035*(1-.7*t),(len(h),1)),np.clip(c0*rng.uniform(.8,1.25,(len(h),1)),0,1),hm)
    m=80; ph=np.pi*rng.uniform(.06,.94,m); e=np.stack([np.cos(ph),-np.sin(ph),rng.uniform(0,.05,m)],1); t=np.linspace(0,1,7); L=(.13+.05*np.sin(ph))*(.62+.38*ss(-.9,.3,np.cos(ph)*(1 if i==0 else -1)))*rng.uniform(.8,1.1,m); up=HR@V(0,0,1); s=1 if i==0 else -1
    d=nrm(e*V(1.5,1,1)+rng.normal(size=(m,3))*.06)@Rl.T; d=nrm(d+(-.35*(1-blink))*up); h=(b.ec[i]+(e@Rl.T)*rad)[:,None]+d[:,None]*(L[:,None]*t)[...,None]+up*((L*.45)[:,None]*t**2.0)[...,None]
    addhair(f'la{i}',T(h.reshape(-1,3)).reshape(h.shape),np.tile(.0044*(1-.88*t**1.5),(m,1)),np.full((m,3),.006),bk)
    m=26; ph=np.pi*rng.uniform(.2,.8,m); Re=b.eR[i]; e=np.stack([np.cos(ph)*.80,-np.sin(ph)*.62,0*ph],1); e[:,2]=np.sqrt(np.clip(1-(e**2).sum(1),0,1)); d=nrm(e+V(0,-.5,0))@Re.T; h=(b.ec[i]+(e@Re.T)*b.er*1.05)[:,None]+d[:,None]*(.052*t)[None,:,None]; addhair(f'lb{i}',T(h.reshape(-1,3)).reshape(h.shape),np.tile(.0035*(1-.85*t),(m,1)),np.full((m,3),.01),bk)
def _wet(nm):  # вместо отдельной роговицы лак на самом шаре: блик без шума
    bpy.data.objects.remove(bpy.data.objects[nm+'c']); p=bpy.data.materials[nm+'m'].node_tree.nodes['Principled BSDF']; p.inputs['Coat Weight'].default_value=1; p.inputs['Coat Roughness'].default_value=.05; p.inputs['Coat IOR'].default_value=1.36; p.inputs['Specular IOR Level'].default_value=0
def scene(b,pose=None,iris=(.034,.014,.006),blink=0):
    M=b.mats(pose or {}); v=b.skin(b.v,b.W,M); col=b.color(b.v0)*.72; col=mix(col,V(.018,.011,.010),ss(.028,.014,b.ed0(b.v0))*(.25+.75*ss(.05,-.03,np.max([((b.v0-b.ec[i])@b.eR[i][:,1])*(np.linalg.norm(b.v0-b.ec[i],axis=1)<.35) for i in(0,1)],0)+np.min([((b.v0-b.ec[i])@b.eR[i][:,1])*(np.linalg.norm(b.v0-b.ec[i],axis=1)<.35) for i in(0,1)],0)))); col=mix(col,V(.03,.018,.016),(b.nose(b.v0)<1.0)*1.); col=mix(col,V(.72,.47,.38),b.ear(b.v0)[0]*.7); col=mix(col,V(.07,.035,.03),ss(.034,.018,b.md(b.v0)))
    addmesh('skin',v,b.fc,pbr('skin',attr='col',rough=.55,sss=.08,spec=.3),np.clip(col,0,1)); h=b.hair; hm=hairmat(.38,.55); P=b.skin(h['P'],h['W'],M); k=b.dk; addhair('fur',P[~k],h['R'][~k],h['col'][~k],hm); bk=pbr('black',attr='col',rough=.6,spec=.07); addhair('tuft',P[k],h['R'][k],h['col'][k],bk)
    Mh=M[b.joints.index('head')]; T=lambda p:p@Mh[:3,:3].T+Mh[:3,3]
    for i in(0,1): lid(b,i,T,blink,hm,bk); eye(T(b.ec[i]),b.er,Mh[:3,:3]@b.eR[i],iris,(.62,.40),edge=(.012,.007,.005),iris_r=.93,name=f'eye{i}'); _wet(f'eye{i}')
def idle(u):  # 4 с без шва: дыхание дважды, шея и голова чуть качаются, ухо дёргается, хвост, одно моргание
    T=2*np.pi*u; g=lambda c,w:np.exp(-((u-c)/w)**2); br=.5-.5*np.cos(2*T); s1,s2=np.sin(T),np.sin(T+.9); Hr=lambda A:HR@A@HR.T; fl=g(.30,.045)*np.sin((u-.30)*2*np.pi*14); fr=g(.80,.04)*np.sin((u-.80)*2*np.pi*14)
    p={'belly':(np.eye(3),V(0,0,.006*br),1+.020*br),'neck1':(ry(.014*s1)@rx(.010*np.sin(T+.4)),V(0,0,.010*br),1.),'neck2':(ry(.016*s1),),'neck3':(ry(.012*s2),),'head':(Hr(ry(.050*np.sin(T-.5))@rx(.022*np.sin(T+1.2))@rz(.030*s2)),)}
    p['earL']=(Hr(ry(.05*s2+.38*fl)@rz(.05*s1+.20*g(.30,.05))),); p['earR']=(Hr(ry(-.05*s2-.30*fr)@rz(-.05*s1-.14*g(.80,.05))),)
    for i in range(5): p[f't{i}']=(rz((.05+.02*i)*np.sin(T-.45*i)),)
    return p,float(ss(0,1,1-abs(u-.6)/.045))
_f=rz(-.35)@V(0,1,0); _f=nrm(_f-(_f@NTan[20])*NTan[20]); _s=nrm(np.cross(_f,NTan[20]))  # перед шеи — между взглядом и корпусом
ANCHORS=dict(head=H_(0,.07,.305),eyeL=H_(*EC[0]),eyeR=H_(*EC[1]),nose=H_(0,-1.23,-.10),neck=NC[20]-_f*NRR[20]*.95,neckL=NC[20]+_s*NRR[20]*.95,neckR=NC[20]-_s*NRR[20]*.95,back=B_(0,.10,1.36))
if __name__=='__main__':
    a=sys.argv[1:]; t=time.time(); size,smp,n=int(a[1]),int(a[2]),int(a[3]); view=a[4] if len(a)>4 else 'full'; bl=float(a[5]) if len(a)>5 else 0; b=make(n=n); print('build',round(time.time()-t,1),len(b.v),flush=True); pose=None
    if len(a)>6: pose,k=idle(float(a[6])); bl=max(bl,k)
    cam={'full':(*CAM,ORTHO),'face':((-3,-22,4.6),tuple(H_(0,-.40,.06)),2.35)}[view]; reset(size,smp,cam[:2],cam[2]); scene(b,pose,blink=bl); render(a[0])
