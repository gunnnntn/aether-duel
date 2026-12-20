#!/usr/bin/env python3
"""Compose flat 2D Aether Duel cards: painted art panels + simple frame + UI-typeset text."""
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from catalogue import CARDS

BASE=os.path.dirname(os.path.abspath(__file__))
FD="/usr/share/fonts/truetype/dejavu/"
def font(name,size): return ImageFont.truetype(FD+name,size)
F_NAME=font("DejaVuSerif-Bold.ttf",34); F_EPI=font("DejaVuSerif.ttf",19)
F_EFF=font("DejaVuSans.ttf",19); F_NUM=font("DejaVuSans-Bold.ttf",36); F_SMALL=font("DejaVuSans-Bold.ttf",15)

RARITY={"Common":(150,150,150),"Rare":(70,130,200),"Epic":(150,90,200),"Legendary":(212,165,55)}
FACTION={"Olympus":(58,48,32),"Sea":(24,44,54),"Underworld":(40,34,52),"Fusion":(52,36,44)}

def panels(path,n):
    im=Image.open(path).convert("RGB"); w,h=im.size
    px=im.load()
    # column activity: fraction of pixels brighter than dark bg
    cols=[]
    for x in range(w):
        c=sum(1 for y in range(0,h,4) if sum(px[x,y])>150)
        cols.append(c/(h/4))
    runs=[]; start=None
    for x,v in enumerate(cols):
        if v>0.25 and start is None: start=x
        if v<=0.25 and start is not None:
            if x-start>60: runs.append((start,x))
            start=None
    if start is not None: runs.append((start,w))
    # row bounds per run
    out=[]
    for x0,x1 in runs:
        rows=[]
        for y in range(h):
            c=sum(1 for x in range(x0,x1,4) if sum(px[x,y])>150)
            rows.append(c/((x1-x0)/4))
        ys=[y for y,v in enumerate(rows) if v>0.25]
        if ys: out.append((x0,min(ys),x1,max(ys)))
    if len(out)!=n:
        print(f"WARN {path}: found {len(out)} panels, expected {n}: {out}",file=sys.stderr)
    return im,out

def wrap(draw,text,f,maxw):
    words=text.split(); lines=[]; cur=""
    for wd in words:
        t=(cur+" "+wd).strip()
        if draw.textlength(t,font=f)<=maxw: cur=t
        else: lines.append(cur); cur=wd
    if cur: lines.append(cur)
    return lines

def card(art,info,W=420,H=600):
    name,faction,rarity,typ,cost,atk,hp,eff,txt,epi=info
    rc=RARITY[rarity]; bg=FACTION[faction]
    im=Image.new("RGB",(W,H),bg); d=ImageDraw.Draw(im)
    # simple frame: outer rarity line + inner thin line (shape+colour rarity)
    d.rounded_rectangle([4,4,W-5,H-5],radius=22,outline=rc,width=5)
    d.rounded_rectangle([13,13,W-14,H-14],radius=17,outline=(220,210,190),width=1)
    # name (shrink long names so they never touch cost gem)
    nf=F_NAME
    while d.textlength(name,font=nf)>W-110:
        nf=font("DejaVuSerif-Bold.ttf",nf.size-2)
    d.text((26,20),name,font=nf,fill=(245,238,220))
    d.text((26,62),f"{epi} · {rarity} {typ}",font=F_EPI,fill=(205,195,170))
    # art window
    ax0,ay0,ax1,ay1=26,96,W-26,428
    a=art.copy(); a.thumbnail((ax1-ax0,ay1-ay0))
    # center-crop fill
    scale=max((ax1-ax0)/art.width,(ay1-ay0)/art.height)
    a=art.resize((int(art.width*scale),int(art.height*scale)))
    FOCAL={"Zeus":0.42,"Phoenix":0.38,"Aegis":0.55,"Sprite Petir":0.45,"Pegasus":0.30,"Titan Aether":0.22,"Kraken":0.35,"Gelombang Pasang":0.35,"Trisula Poseidon":0.30,"Helm Hades":0.35,"Kabut Styx":0.40,"Charybdis":0.40,"Hydra Api":0.25,"Leviathan Es":0.30}
    x=(a.width-(ax1-ax0))//2; y=int((a.height-(ay1-ay0))*FOCAL.get(name,0.18))
    im.paste(a.crop((x,y,x+ax1-ax0,y+ay1-ay0)),(ax0,ay0))
    d.rectangle([ax0,ay0,ax1,ay1],outline=(220,210,190),width=2)
    # effect text
    yy=442
    for line in wrap(d,txt,F_EFF,W-52)[:3]:
        d.text((26,yy),line,font=F_EFF,fill=(235,230,215)); yy+=25
    # cost gem top-right (diamond for legendary, circle else)
    cx,cy=W-48,44
    if rarity=="Legendary":
        d.polygon([(cx,cy-26),(cx+26,cy),(cx,cy+26),(cx-26,cy)],fill=(40,60,120),outline=rc,width=3)
    else:
        d.ellipse([cx-25,cy-25,cx+25,cy+25],fill=(40,60,120),outline=rc,width=3)
    d.text((cx,cy),str(cost),font=F_NUM,fill="white",anchor="mm")
    # ATK / HP badges bottom
    if typ in ("Unit","Fusion"):
        for bx,val,col,lab in [(52,atk,(165,45,40),"ATK"),(W-52,hp,(45,80,150),"HP")]:
            d.ellipse([bx-30,H-64,bx+30,H-4],fill=col,outline=(235,230,215),width=2)
            d.text((bx,H-40),str(val),font=F_NUM,fill="white",anchor="mm")
            d.text((bx,H-16),lab,font=F_SMALL,fill="white",anchor="mm")
    else:
        d.text((W//2,H-34),typ.upper(),font=F_SMALL,fill=(205,195,170),anchor="mm")
    return im

def sheet(cards,cols,path,scale=0.62):
    cw,ch=int(420*scale),int(600*scale); rows=(len(cards)+cols-1)//cols
    im=Image.new("RGB",(cols*cw+(cols+1)*14,rows*ch+(rows+1)*14),(24,24,28))
    for i,c in enumerate(cards):
        im.paste(c.resize((cw,ch)),(14+(i%cols)*(cw+14),14+(i//cols)*(ch+14)))
    im.save(path,quality=90); print(path,im.size)

if __name__=="__main__":
    art_path=os.path.join(BASE,"assets/media-generation-aether-duel-art-v2-0-4d2ab2ef-ad96-4117-abdc-d4de56027e62.jpg")
    im=Image.open(art_path).convert("RGB")
    boxes=[(39+i*376,374,39+i*376+352,938) for i in range(5)]
    print("panels",boxes)
    order=["Zeus","Athena","Phoenix","Kraken","Pemanah Api"]
    by={c[0]:c for c in CARDS}
    cards=[]
    os.makedirs(os.path.join(BASE,"cards"),exist_ok=True)
    for name,box in zip(order,boxes):
        art=im.crop(box)
        art.save(os.path.join(BASE,"assets",f"art-{name.lower().replace(' ','-')}.jpg"),quality=92)
        c=card(art,by[name]); cards.append(c)
        c.save(os.path.join(BASE,"cards",name.lower().replace(" ","-")+".jpg"),quality=92)
    sheet(cards,5,os.path.expanduser("~/workspace/makefun/entry-cards/aether-duel-cards-v2.jpg"),scale=0.85)
    # hand-size check strip
    sheet(cards,5,os.path.join(BASE,"cards","hand-size-check.jpg"),scale=0.34)
