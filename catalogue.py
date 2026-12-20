# Aether Duel full catalogue. Balance: Value=ATK+0.8*HP+effect, Budget=cost*2.1+0.6, ratio target 0.90-1.10
# (name, faction, rarity, type, cost, atk, hp, effect_value, effect_text, epithet)
CARDS=[
 # Olympus
 ("Sprite Petir","Olympus","Common","Unit",1,1,2,0.2,"Serangan pertama +1 damage","Percik Langit"),
 ("Prajurit Perunggu","Olympus","Common","Unit",2,2,3,0.6,"Perisai: -1 damage pertama","Tombak Olympus"),
 ("Pemanah Api","Olympus","Rare","Unit",3,3,3,1.0,"Panah api: bakar 1","Panah Pertama"),
 ("Pegasus","Olympus","Rare","Unit",3,2,4,1.2,"Terbang: lewati unit darat","Sayap Fajar"),
 ("Minotaur Muda","Olympus","Rare","Unit",4,4,4,1.2,"Amuk: +1 ATK saat terluka","Tanduk Muda"),
 ("Hercules","Olympus","Epic","Unit",6,5,7,1.6,"Kuat: damage ke kristal +2","Anak Zeus"),
 ("Achilles","Olympus","Epic","Unit",5,5,4,2.0,"Serangan ganda sekali","Tumit Terkenal"),
 ("Athena","Olympus","Epic","Unit",5,4,5,2.0,"Strategi: unit segaris +1 ATK","Dewi Strategi"),
 ("Phoenix","Olympus","Legendary","Unit",6,4,4,5.2,"Bangkit sekali dengan 3 HP","Api Abadi"),
 ("Zeus","Olympus","Legendary","Unit",8,6,7,4.6,"Petir: 3 damage ke satu jalur","Raja Petir"),
 ("Petir Olympus","Olympus","Rare","Spell",3,0,0,7.0,"3 damage ke satu unit","Sambaran Langit"),
 ("Aegis","Olympus","Epic","Artefact",4,0,0,8.5,"Unitmu -1 damage diterima","Perisai Athena"),
 # Sea
 ("Nelayan Tombak","Sea","Common","Unit",2,2,3,0.6,"+1 ATK di jalur Es","Pemburu Arus"),
 ("Kepiting Karang","Sea","Common","Unit",2,1,5,0.1,"Cangkang: -1 damage pertama","Benteng Karang"),
 ("Siren","Sea","Rare","Unit",3,2,3,2.4,"Nyanyian: musuh segaris -1 ATK","Suara Karang"),
 ("Hippocampus","Sea","Rare","Unit",3,3,4,0.8,"Arus: pindah jalur sekali","Kuda Laut"),
 ("Nereid","Sea","Rare","Unit",3,2,4,1.4,"Sembuhkan kristal 2","Putri Ombak"),
 ("Scylla","Sea","Epic","Unit",6,5,6,2.6,"Kepala banyak: serang 2 target","Teror Selat"),
 ("Triton","Sea","Epic","Unit",5,4,5,2.4,"Sangkakala: unit Laut +1 HP","Penjaga Kedalaman"),
 ("Charybdis","Sea","Epic","Unit",6,3,7,3.6,"Pusaran: tarik musuh ke jalurnya","Mulut Pusaran"),
 ("Kraken","Sea","Legendary","Unit",8,5,8,4.6,"Tentakel: kunci 2 unit musuh","Raja Kedalaman"),
 ("Poseidon","Sea","Legendary","Unit",8,6,7,4.6,"Gempa laut: 2 damage semua jalur","Penguasa Laut"),
 ("Gelombang Pasang","Sea","Rare","Spell",4,0,0,8.2,"2 damage + dorong mundur","Tembok Air"),
 ("Trisula Poseidon","Sea","Epic","Artefact",4,0,0,8.5,"Unit Laut +1 ATK","Tombak Tiga Mata"),
 # Underworld
 ("Roh Pengembara","Underworld","Common","Unit",1,1,2,0.2,"Saat mati: tarik 1 kartu","Lentera Hilang"),
 ("Prajurit Tulang","Underworld","Common","Unit",2,2,3,0.6,"Bangkit lemah sekali","Barisan Mati"),
 ("Anjing Kubur","Underworld","Common","Unit",2,3,2,0.4,"Lacak: serang unit terlemah","Penjaga Makam"),
 ("Harpy","Underworld","Rare","Unit",3,3,3,1.0,"Terbang: lewati unit darat","Sayap Busuk"),
 ("Gorgon Muda","Underworld","Rare","Unit",4,3,4,2.2,"Tatapan: bekukan 1 unit","Rambut Ular"),
 ("Strix","Underworld","Rare","Unit",3,2,3,2.4,"Hisap: sembuh sebesar damage","Burung Malam"),
 ("Charon","Underworld","Epic","Unit",5,3,6,2.4,"Antar jiwa: bangkitkan unit murah","Penyeberang Styx"),
 ("Thanatos","Underworld","Epic","Unit",6,5,5,3.2,"Sentuhan maut: bunuh unit HP<=2","Sayap Kematian"),
 ("Medusa","Underworld","Legendary","Unit",7,4,6,5.2,"Tatapan batu: bekukan satu jalur","Tatapan Batu"),
 ("Cerberus","Underworld","Legendary","Unit",7,5,7,3.6,"Tiga kepala: serang 3 arah","Anjing Gerbang"),
 ("Hades","Underworld","Legendary","Unit",8,6,7,4.6,"Panggil jiwa: bangkitkan unit epic","Raja Mati"),
 ("Kabut Styx","Underworld","Rare","Spell",3,0,0,7.0,"Musuh segaris -2 ATK 1 ronde","Napas Sungai Mati"),
 ("Helm Hades","Underworld","Epic","Artefact",4,0,0,8.5,"Unitmu tak bisa ditarget spell","Helm Tak Terlihat"),
 # Fusions (summoned by fusing 2 units in a lane, +1 energy)
 ("Naga Aether","Fusion","Legendary","Fusion",7,6,7,2.2,"Semburan aether: 2 damage segaris","Fusion Legendaris"),
 ("Griffin Badai","Fusion","Epic","Fusion",5,4,5,2.2,"Terbang + petir 1","Sayap Badai"),
 ("Hydra Api","Fusion","Legendary","Fusion",7,5,8,2.8,"Kepala tumbuh: +1 ATK tiap terluka","Sembilan Kepala"),
 ("Leviathan Es","Fusion","Epic","Fusion",6,4,7,2.6,"Bekukan jalur lawan","Ular Beku"),
 ("Ksatria Eclipse","Fusion","Epic","Fusion",6,5,6,2.4,"Perisai gerhana: kebal spell","Ksatria Gerhana"),
 ("Titan Aether","Fusion","Legendary","Fusion",9,7,9,3.8,"Guncang arena: 2 damage semua","Raksasa Aether"),
]
# Note Underworld has 13 incl 3 legendary; total = 12+12+13+6 = 43
if __name__=="__main__":
    bad=[]
    for n,f,r,t,c,a,h,e,txt,ep in CARDS:
        v=a+0.8*h+e; b=c*2.1+0.6; ratio=v/b
        flag="" if 0.90<=ratio<=1.10 else "  <-- OUT"
        if flag: bad.append(n)
        print(f"{n:20s} {f:10s} {r:9s} {t:8s} cost{c} {a}/{h} eff{e} value{v:.1f} budget{b:.1f} ratio{ratio:.2f}{flag}")
    print("TOTAL",len(CARDS),"OUT OF BAND",bad)
