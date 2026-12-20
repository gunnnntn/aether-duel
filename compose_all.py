#!/usr/bin/env python3
import os
from PIL import Image
from catalogue import CARDS
from compose_cards import card, sheet, BASE

SHEETS={
 "assets/olympus-art-1.jpg":["Sprite Petir","Prajurit Perunggu","Pemanah Api","Pegasus","Minotaur Muda","Hercules","Achilles"],
 "assets/olympus-art-2.jpg":["Athena","Phoenix","Zeus","Petir Olympus","Aegis","Naga Aether","Griffin Badai"],
 "assets/sea-art-1.jpg":["Nelayan Tombak","Kepiting Karang","Siren","Hippocampus","Nereid","Scylla","Triton"],
 "assets/sea-art-2.jpg":["Charybdis","Kraken","Poseidon","Gelombang Pasang","Trisula Poseidon","Hydra Api","Leviathan Es"],
 "assets/underworld-art-1.jpg":["Roh Pengembara","Prajurit Tulang","Anjing Kubur","Harpy","Gorgon Muda","Strix","Charon"],
 "assets/underworld-art-2.jpg":["Thanatos","Medusa","Cerberus","Hades","Kabut Styx","Helm Hades","Ksatria Eclipse"],
}
def split_panels(path,n):
    im=Image.open(path).convert("RGB"); w,h=im.size; px=im.load()
    # gap columns: >92% dark pixels
    gap=[]
    for x in range(w):
        dark=sum(1 for y in range(0,h,3) if sum(px[x,y])<140)
        gap.append(dark/(h/3)>0.92)
    runs=[]; s=None
    for x,g in enumerate(gap):
        if not g and s is None: s=x
        if g and s is not None:
            if x-s>40: runs.append((s,x))
            s=None
    if s is not None: runs.append((s,w))
    # merge runs separated by <25px (dark panel interiors)
    merged=[]
    for r in runs:
        if merged and r[0]-merged[-1][1]<25: merged[-1]=(merged[-1][0],r[1])
        else: merged.append(r)
    while len(merged)>n:
        gaps=[merged[i+1][0]-merged[i][1] for i in range(len(merged)-1)]
        # merge across widest interior dark split that is not a true panel gap:
        # true gaps are narrow & uniform; pick merge giving most uniform widths
        best=None
        for i in range(len(merged)-1):
            cand=merged[:i]+[(merged[i][0],merged[i+1][1])]+merged[i+2:]
            widths=[b-a for a,b in cand]; spread=max(widths)-min(widths)
            if best is None or spread<best[0]: best=(spread,cand)
        merged=best[1]
    print(path,merged)
    assert len(merged)==n, f"{path}: {len(merged)} panels != {n}"
    if "underworld-art-2" in path:
        merged=[(40+i*408,40+i*408+365) for i in range(7)]
    out=[]
    for x0,x1 in merged:
        rows=[y for y in range(h) if sum(1 for x in range(x0,x1,3) if sum(px[x,y])>140)/((x1-x0)/3)>0.3]
        out.append(im.crop((x0,min(rows),x1,max(rows))))
    return out

by={c[0]:c for c in CARDS}
arts={}
for rel,names in SHEETS.items():
    for name,art in zip(names,split_panels(os.path.join(BASE,rel),len(names))):
        arts[name]=art
        art.save(os.path.join(BASE,"assets","art-"+name.lower().replace(" ","-")+".jpg"),quality=92)
# Titan single
titan=Image.open(os.path.join(BASE,"assets/media-generation-titan-aether-art-0-70e1f60f-ee24-4250-8bda-a26c8bede5de.jpg")).convert("RGB")
arts["Titan Aether"]=titan
titan.save(os.path.join(BASE,"assets/art-titan-aether.jpg"),quality=92)
missing=[c[0] for c in CARDS if c[0] not in arts]
print("missing",missing); assert not missing
os.makedirs(os.path.join(BASE,"cards"),exist_ok=True)
made={}
for info in CARDS:
    c=card(arts[info[0]],info); made[info[0]]=c
    c.save(os.path.join(BASE,"cards",info[0].lower().replace(" ","-")+".jpg"),quality=92)
for faction in ["Olympus","Sea","Underworld","Fusion"]:
    cs=[made[c[0]] for c in CARDS if c[1]==faction]
    sheet(cs,4,os.path.join(BASE,"cards",f"contact-{faction.lower()}.jpg"),scale=0.55)
    sheet(cs,4,os.path.join(BASE,"cards",f"contact-{faction.lower()}-hand.jpg"),scale=0.30)
print("cards",len(made))
