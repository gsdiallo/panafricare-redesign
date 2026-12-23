from PIL import Image, ImageOps, ImageDraw
from pathlib import Path
import json
root=Path('panafricare-redesign'); src=root/'assets/original'; out=root/'assets/img'; out.mkdir(parents=True,exist_ok=True)
jobs={
 'hero':('2228-shutterstock_1980269894-scaled.jpg',1600),
 'hero-900':('2228-shutterstock_1980269894-scaled.jpg',900),
 'health':('2227-shutterstock_1789168913-scaled.jpg',1200),
 'nutrition':('2263-maza-104057.jpeg',1200),
 'agriculture':('2225-ssa_agric-scaled.jpeg',1200),
 'wash':('1858-photo-1520254553641-2eed4cf2ef26.jpeg',1200),
 'women':('2195-pexels-omotayo-tajudeen-3213283-scaled.jpg',1200),
 'youth':('2204-pexels-tima-miroshnichenko-6509144-scaled.jpg',1200),
 'kids':('2208-pexels-shelagh-murphy-2883380-scaled.jpg',1400),
 'cooking':('1857-photo-1541704199033-f10724b07aef.jpeg',1200),
 'swing':('2207-pexels-git-stephen-gitau-1686467-1.jpg',1200),
}
manifest={}
for name,(fn,w) in jobs.items():
    im=Image.open(src/fn).convert('RGB')
    if im.width>w: im=im.resize((w, round(im.height*w/im.width)), Image.Resampling.LANCZOS)
    p=out/(name+'.webp'); im.save(p,'WEBP',quality=80,method=6)
    manifest[name]={'src':p.name,'width':im.width,'height':im.height,'bytes':p.stat().st_size}
    print(name,im.size,p.stat().st_size)
# portrait hero crop 4:5 around subject
im=Image.open(src/'2228-shutterstock_1980269894-scaled.jpg').convert('RGB')
W,H=im.size; w=int(H*0.8); x=int(W*0.385)-w//2; x=max(0,min(x,W-w)); im=im.crop((x,0,x+w,H)).resize((900,1125),Image.Resampling.LANCZOS)
im.save(out/'hero-portrait.webp','WEBP',quality=80,method=6); manifest['hero-portrait']={'src':'hero-portrait.webp','width':900,'height':1125,'bytes':(out/'hero-portrait.webp').stat().st_size}
# OG 1200x630 from hero crop
im=Image.open(src/'2228-shutterstock_1980269894-scaled.jpg').convert('RGB'); im=ImageOps.fit(im,(1200,630),Image.Resampling.LANCZOS,centering=(0.45,0.45)); im.save(out/'og-panafricare.jpg','JPEG',quality=84,optimize=True,progressive=True)
# favicon green tile with cream mark
mark=Image.open(out/'mark-cream.png').convert('RGBA')
size=256; tile=Image.new('RGBA',(size,size),(13,59,46,255)); mw=166; mh=round(mark.height*mw/mark.width); mark=mark.resize((mw,mh),Image.Resampling.LANCZOS); tile.alpha_composite(mark,((size-mw)//2,(size-mh)//2))
tile.save(out/'favicon.png'); tile.resize((180,180),Image.Resampling.LANCZOS).save(out/'apple-touch-icon.png')
(root/'image-manifest.json').write_text(json.dumps(manifest,indent=1),encoding='utf-8')
print('done')