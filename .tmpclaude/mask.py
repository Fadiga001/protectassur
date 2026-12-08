import sys
from PIL import Image, ImageDraw, ImageChops
M={'01':[(0,680,1000,800),(920,0,1000,800),(0,0,1000,150)],'05':[(630,70,820,260)],'26':[(660,60,850,280)],
'08':[(0,0,1000,160),(720,0,1000,800)],'09':[(0,520,350,800),(660,0,1000,330)],'13':[(0,150,330,420)],
'23':[(620,90,1000,200)],'28':[(0,0,170,800),(0,640,1000,800)],'29':[(0,560,1000,800),(0,0,100,800)],
'34':[(0,0,90,800)],'35':[(0,540,1000,800)],'40':[(900,280,1000,420)]}
for n,rs in M.items():
    p=f'public/produits/{n}.webp'; im=Image.open(p).convert('RGB'); d=ImageDraw.Draw(im)
    for r in rs: d.rectangle(r,fill='white')
    m=ImageChops.difference(im,Image.new('RGB',im.size,'white')).convert('L').point(lambda v:255 if v>18 else 0)
    c=im.crop(m.getbbox()); cw,ch=c.size; k=min(900/cw,700/ch,1.6)
    c=c.resize((int(cw*k),int(ch*k)),Image.LANCZOS); can=Image.new('RGB',(1000,800),'white'); can.paste(c,((1000-c.size[0])//2,(800-c.size[1])//2)); can.save(p,quality=86)
print('ok')
