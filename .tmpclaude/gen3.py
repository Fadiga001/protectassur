import subprocess,os
from PIL import Image, ImageChops
d='public/fiche technique'; out='public/produits'; tmp=os.path.expanduser('~/n3')
J=[('46',"Footguard_631910, 641910 1.1ex- op.pdf",(0.065,0.205,0.49,0.38)),('47',"Footguard_631910, 641910 1.1ex- op.pdf",(0.52,0.205,0.94,0.38)),('48',"Nit'Lite Maxi Boot S3 HRO (3).pdf",(0.135,0.2,0.39,0.41))]
for n,f,(x0,y0,x1,y1) in J:
    pre=f'{tmp}/{n}'
    subprocess.run(['pdftoppm','-f','1','-l','1','-r','300','-png','-singlefile',os.path.join(d,f),pre],check=True)
    im=Image.open(pre+'.png').convert('RGB'); W,H=im.size
    t=im.copy(); t.thumbnail((700,990)); t.save(f'{out}/apercus/{n}.webp',quality=80)
    c=im.crop((int(x0*W),int(y0*H),int(x1*W),int(y1*H)))
    bg=Image.new('RGB',c.size,(255,255,255)); m=ImageChops.difference(c,bg).convert('L').point(lambda v:255 if v>18 else 0)
    bb=m.getbbox(); c=c.crop(bb) if bb else c
    cw,ch=c.size; S,HH,pad=1000,800,50; k=min((S-2*pad)/cw,(HH-2*pad)/ch)
    c=c.resize((max(1,int(cw*k)),max(1,int(ch*k))),Image.LANCZOS)
    can=Image.new('RGB',(S,HH),'white'); can.paste(c,((S-c.size[0])//2,(HH-c.size[1])//2)); can.save(f'{out}/{n}.webp',quality=86)
    print(n, c.size)
