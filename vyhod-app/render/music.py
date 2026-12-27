# Тихая спокойная музыка для рекламы Next Salah: мягкий пэд (ре минор, лад хиджаз в мелодии), колокольчики, без шума.
import numpy as np, wave
SR=44100; DUR=7.6; N=int(SR*DUR); t=np.arange(N)/SR
def env(start,att,dur,rel):
    e=np.zeros(N); a=int(start*SR); b=int((start+att)*SR); c=int((start+dur)*SR); d=min(N,int((start+dur+rel)*SR))
    e[a:b]=np.linspace(0,1,b-a)**2; e[b:c]=1; e[c:d]=np.linspace(1,0,d-c)**2; return e
def pad(f,start,dur,amp):
    s=np.zeros(N)
    for det,w in((1,1),(1.003,.6),(0.997,.6),(2,.18)):
        s+=w*np.sin(2*np.pi*f*det*t+det*3)
    return amp*s*env(start,1.6,dur,1.8)
def bell(f,start,amp):
    s=np.zeros(N); a=int(start*SR); tt=np.arange(N-a)/SR
    tone=np.sin(2*np.pi*f*tt)+.35*np.sin(2*np.pi*f*2.01*tt)*np.exp(-tt*3)+.12*np.sin(2*np.pi*f*3*tt)*np.exp(-tt*5)
    att=np.minimum(1,tt/0.008)
    s[a:]=tone*np.exp(-tt*1.6)*att; return amp*s
D=146.83; A=220.0; F=174.61; Bb=233.08; C=261.63; Eb=155.56
m=np.zeros(N)
m+=pad(D/2,0,6.2,.18)+pad(A/2,0,6.2,.12)                    # тихий бас
m+=pad(D,0.2,2.8,.10)+pad(F,0.2,2.8,.08)+pad(A,0.2,2.8,.07)   # Dm
m+=pad(Bb/2*2,3.0,2.0,.08)+pad(D,3.0,2.0,.08)+pad(F,3.0,2.0,.06)  # Bb
m+=pad(A/2*2,4.9,1.6,.09)+pad(C*1.0,4.9,1.6,.05)+pad(D*2*0.84,4.9,1.6,.05)  # A sus
# мелодия колокольчиками: ре, ми♭, фа♯, соль, ля (хиджаз), затем ре наверху
mel=[(587.33,0.6),(622.25,1.5),(739.99,2.3),(783.99,3.1),(880.0,4.0),(739.99,4.8),(1174.66,5.6)]
for f,s0 in mel: m+=bell(f,s0,.11)
# простая «комната»: несколько затухающих отражений
rev=np.zeros(N)
for dl,g in((0.031,.32),(0.053,.27),(0.089,.22),(0.137,.17),(0.211,.12),(0.307,.08)):
    k=int(dl*SR); rev[k:]+=g*m[:N-k]
m=m+rev*.6
m*=np.minimum(1,(N-np.arange(N))/(SR*0.8))   # плавное затухание в конце
m/=np.max(np.abs(m))*1.12
data=(m*32767*0.8).astype(np.int16)
with wave.open('/tmp/vt/mus/ns.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data.tobytes())
