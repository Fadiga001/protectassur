# Génère images produits, aperçus et métadonnées à partir des PDF de public/fiche technique
import os,subprocess,sys,json
from PIL import Image, ImageChops
root=sys.argv[1]; d=os.path.join(root,'public','fiche technique'); out=os.path.join(root,'public','produits')
os.makedirs(out+'/apercus',exist_ok=True)
B=json.load(open(sys.argv[2])); tmp=os.path.expanduser('~/work/full'); os.makedirs(tmp,exist_ok=True)
files=sorted(os.listdir(d)); meta=[]
for i,f in enumerate(files,1):
    n='%02d'%i; pdf=os.path.join(d,f)
    info=subprocess.run(['pdfinfo',pdf],capture_output=True,text=True).stdout
    pages=int([l for l in info.splitlines() if l.startswith('Pages:')][0].split()[1])
    txt=subprocess.run(['pdftotext','-layout',pdf,'-'],capture_output=True,text=True).stdout
    pre=f'{tmp}/{n}'
    if not os.path.exists(pre+'.png'):
        subprocess.run(['pdftoppm','-f','1','-l','1','-r','220','-png','-singlefile',pdf,pre],check=True)
    im=Image.open(pre+'.png').convert('RGB'); W,H=im.size
    t=im.copy(); t.thumbnail((700,990)); t.save(f'{out}/apercus/{n}.webp',quality=80)
    if n in B:
        x0,y0,x1,y1=B[n]; c=im.crop((int(x0*W),int(y0*H),int(x1*W),int(y1*H)))
        bg=Image.new('RGB',c.size,(255,255,255)); m=ImageChops.difference(c,bg).convert('L').point(lambda v:255 if v>18 else 0)
        bb=m.getbbox(); c=c.crop(bb) if bb else c
        cw,ch=c.size; S,HH,pad=1000,800,50; k=min((S-2*pad)/cw,(HH-2*pad)/ch)
        c=c.resize((max(1,int(cw*k)),max(1,int(ch*k))),Image.LANCZOS)
        can=Image.new('RGB',(S,HH),'white'); can.paste(c,((S-c.size[0])//2,(HH-c.size[1])//2)); can.save(f'{out}/{n}.webp',quality=86)
    meta.append({'n':n,'file':f,'pages':pages,'size':os.path.getsize(pdf),'text':txt[:2500]})
json.dump(meta,open(os.path.join(os.path.expanduser('~/work'),'meta.json'),'w'),ensure_ascii=False)
print('ok',len(meta))
