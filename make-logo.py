from PIL import Image
im=Image.open('panafricare-redesign/assets/original/1731-logo-Panafricare.png').convert('RGBA')
print(im.size, im.getpixel((0,0)), im.getextrema())
# find bbox of pixels darker than 100 within top 600 rows (emblem only)
import numpy as np
a=np.array(im.convert('L'))
mask=a[:600,:]<120
ys,xs=np.where(mask); print('emblem bbox',xs.min(),ys.min(),xs.max(),ys.max())
crop=im.crop((xs.min()-18,ys.min()-18,xs.max()+19,ys.max()+19))
# make alpha from luminance, recolor
g=crop.convert('L')
alpha=Image.eval(g, lambda v: 255 if v<100 else (0 if v>200 else int((200-v)*255/100)))
alpha=alpha.resize((480, int(alpha.height*480/alpha.width)), Image.Resampling.LANCZOS)
from PIL import ImageColor
for name,color in [('ink','#111b16'),('green','#0d3b2e'),('cream','#f8f3e8')]:
    solid=Image.new('RGBA',alpha.size,ImageColor.getrgb(color)+(0,))
    solid.putalpha(alpha); solid.save(f'panafricare-redesign/assets/img/mark-{name}.png')
print('mark size', alpha.size)
# official full logo: strip white to alpha and dark recolor light for footer
full=im.crop((120,50,930,820)); g=full.convert('L'); alpha=Image.eval(g, lambda v: 255 if v<100 else (0 if v>205 else int((205-v)*255/105)))
light=Image.new('RGBA', alpha.size, (248,243,232,0)); light.putalpha(alpha); light.save('panafricare-redesign/assets/img/logo-official-light.png')