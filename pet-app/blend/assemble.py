"""Собирает кадры в анимации с прозрачностью: python assemble.py <папка с png/json> <куда>"""
import sys,glob,os,json,re; from PIL import Image
src,out=sys.argv[1:3]; os.makedirs(out,exist_ok=True); tags0=json.load(open(out+'/tags.json')) if os.path.exists(out+'/tags.json') else {}; FPS=dict(idle=12,sleep=8,joy=13,eat=12,sad=8); g={}; tags=tags0
for f in glob.glob(src+'/**/*.png',recursive=True):
    m=re.match(r'(\w+)_(\w+)_(\w+)_(\d+)\.png',os.path.basename(f)); g.setdefault(m.groups()[:3],{})[int(m[4])]=f
for (k,c,n),fr in sorted(g.items()):
    ims=[]
    for i in sorted(fr):
        im=Image.open(fr[i]).convert('RGBA'); a=im.getchannel('A').point(lambda v:0 if v<6 else v); im.putalpha(a); ims.append(im)
        if n=='idle' and i==0: im.save(f'{out}/{k}-{c}.webp',quality=82,method=6)
    p=f'{out}/{k}-{c}-{n}.webp'; ims[0].save(p,save_all=True,append_images=ims[1:],duration=round(1000/FPS[n]),loop=0,quality=68,alpha_quality=80,method=4,disposal=2)
    t=[json.load(open(fr[i][:-3]+'json'))['tag'] for i in sorted(fr)]; tags.setdefault(k,{})[n]=[round(sum(x[j] for x in t)/len(t),4) for j in(0,1)]; print(p,len(ims),os.path.getsize(p)//1024,'KB')
json.dump(tags,open(out+'/tags.json','w'))
