#!/usr/bin/env python3
import os
from PIL import Image, ImageDraw, ImageFont
BASE=os.path.dirname(os.path.abspath(__file__))
FD="/usr/share/fonts/truetype/dejavu/"
def F(n,s): return ImageFont.truetype(FD+n,s)
scene=Image.open(os.path.join(BASE,"assets/media-generation-aether-duel-arena-scene-v3-0-ef7d1f9d-e45f-4291-a07c-3a798119bd3e.jpg")).convert("RGB")
W,H=1600,900
scene=scene.resize((W,int(scene.height*W/scene.width)))
scene=scene.crop((0,0,W,H))
d=ImageDraw.Draw(scene,"RGBA")
def panel(x,y,w,h):
    d.rounded_rectangle([x,y,x+w,y+h],radius=14,fill=(18,16,28,225),outline=(212,165,55,255),width=2)
# title / opponent
panel(18,16,330,96)
d.text((36,28),"AETHER DUEL",font=F("DejaVuSerif-Bold.ttf",30),fill=(245,220,160))
d.text((36,66),"Ronde 6 · Giliranmu",font=F("DejaVuSans.ttf",19),fill=(230,225,210))
panel(W-348,16,330,96)
d.text((W-330,28),"Kael, Penyihir Void",font=F("DejaVuSerif-Bold.ttf",24),fill=(245,220,160))
d.text((W-330,64),"HP 17 · Tangan 4 · Dek 14",font=F("DejaVuSans.ttf",19),fill=(230,225,210))
# fusion banner centre top
panel(W//2-240,16,480,74)
d.text((W//2,30),"FUSION LEGENDARIS",font=F("DejaVuSerif-Bold.ttf",26),fill=(255,235,190),anchor="ma")
d.text((W//2,60),"Naga Aether muncul hidup di jalur Es",font=F("DejaVuSans.ttf",17),fill=(230,225,210),anchor="ma")
# lane crystal HP chips (above crystals, clear of forms)
for x,lab,hp,col in [(585,"API",22,(200,80,50)),(800,"ES",30,(120,190,220)),(1015,"BADAI",18,(160,120,220))]:
    d.rounded_rectangle([x-62,118,x+62,152],radius=12,fill=(18,16,28,220),outline=col+(255,),width=2)
    d.text((x,126),f"{lab} {hp}",font=F("DejaVuSans-Bold.ttf",18),fill="white",anchor="ma")
# log + player status left bottom
panel(18,H-196,300,104)
d.text((34,H-182),"Semua kartu muncul",font=F("DejaVuSans.ttf",18),fill=(235,230,215))
d.text((34,H-156),"sebagai wujud 3D hidup.",font=F("DejaVuSans.ttf",18),fill=(235,230,215))
d.text((34,H-124),"HP 20 · Energi 5/6",font=F("DejaVuSans-Bold.ttf",19),fill=(245,220,160))
# end turn button
d.rounded_rectangle([W-268,H-92,W-18,H-28],radius=14,fill=(212,165,55,255))
d.text((W-143,H-76),"SELESAI GILIRAN",font=F("DejaVuSans-Bold.ttf",21),fill=(30,24,12),anchor="ma")
# hand: corrected flat 2D cards facing screen
names=["zeus","athena","phoenix","kraken","pemanah-api"]
cw,ch=168,240; total=len(names)*cw+(len(names)-1)*12; x0=(W-total)//2; y0=H-ch-14
for i,n in enumerate(names):
    c=Image.open(os.path.join(BASE,"cards",n+".jpg")).resize((cw,ch))
    scene.paste(c,(x0+i*(cw+12),y0))
out=os.path.expanduser("~/workspace/makefun/entry-cards/aether-duel-arena-v3.jpg")
scene.save(out,quality=92); print(out,scene.size)
