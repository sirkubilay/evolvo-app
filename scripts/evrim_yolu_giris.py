# Evrim Yolu'nun ilk bölümlerini 2 adımlık "ısınma" bulmacalarıyla değiştirir (4, 5 ve 6 harf).
# - Sadece 1..GIRIS_BOLUM arasındaki bölümler değişir; 7. bölüm ve sonrası aynen kalır.
# - Başlangıç, ara kelime ve hedef bilinen kelimelerden (functions/bilinen_N_harfli.txt);
#   liste sıklık sırasında olduğu için en yaygın kelimeler tercih edilir.
# - Başlangıç ile hedef tam 2 harf farklı, yani tam sözlükte de en kısa yol 2 adım.
# - Bu bölümlerde yarım kalmış oyunu olan oyuncunun kaydı, başlangıç kelimesi değiştiği için
#   oyunda zaten yok sayılıyor (gameProgress.loadProgress); kilitli puanlar silinmiyor.
# Kullanım: python scripts/evrim_yolu_giris.py   (sabit sonuç verir)
import json, os, collections

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FN = os.path.join(KOK, "functions")
DOSYA = os.path.join(KOK, "public", "offline_puzzles.json")
ALFABE = "abcçdefgğhıijklmnoöprsştuüvyz"
GIRIS_BOLUM = 6
ADAY_SINIRI = {4: 100000, 5: 100000, 6: 100000}  # tüm bilinen kelimeler; sıralama zaten yaygın olanı öne alır


def duz(w):
    w = w.strip().replace("I", "ı").replace("İ", "i").lower()
    return w.replace("â", "a").replace("î", "i").replace("û", "u")


def buyuk(w):
    return w.replace("i", "İ").replace("ı", "I").upper()


def oku(ad):
    with open(os.path.join(FN, ad), encoding="utf-8") as f:
        return [duz(x) for x in f if x.strip()]


def komsular(w, S):
    for i in range(len(w)):
        for c in ALFABE:
            if c != w[i]:
                k = w[:i] + c + w[i + 1:]
                if k in S:
                    yield k


def giris_bulmacalari(n, ileride_kullanilan):
    haric = set(oku("bulmaca_disi.txt"))
    tam = {w for w in oku(f"sozluk_{n}harfli.txt") if len(w) == n and w not in haric}
    sirali = [w for w in oku(f"bilinen_{n}harfli.txt") if w in tam]
    sira = {w: i for i, w in enumerate(sirali)}
    bil = set(sirali)
    yaygin = sirali[:ADAY_SINIRI[n]]
    adaylar = []
    for bas in yaygin:
        for ara in komsular(bas, bil):
            for bit in komsular(ara, bil):
                if bit == bas or sum(x != y for x, y in zip(bas, bit)) != 2:
                    continue
                if sira[bit] >= ADAY_SINIRI[n]:
                    continue
                # kelimelerin sıklık sırası toplamı küçük olan (daha yaygın) önce
                adaylar.append((sira[bas] + sira[ara] + sira[bit], bas, ara, bit))
    adaylar.sort()
    secilen, kullanilan = [], set(ileride_kullanilan)
    for _, bas, ara, bit in adaylar:
        if {bas, ara, bit} & kullanilan:
            continue
        secilen.append({
            "start": buyuk(bas), "target": buyuk(bit), "optimalSteps": 2,
            "difficulty": "easy", "solution": [buyuk(bas), buyuk(ara), buyuk(bit)],
        })
        kullanilan |= {bas, ara, bit}
        if len(secilen) == GIRIS_BOLUM:
            return secilen
    raise SystemExit(f"{n} harf için yeterli 2 adımlık bulmaca bulunamadı")


if __name__ == "__main__":
    with open(DOSYA, encoding="utf-8") as f:
        veri = json.load(f)
    for n in ("4", "5", "6"):
        # 7. bölümden sonraki başlangıç/hedef kelimeleri tekrar etmesin
        ileride = {duz(p[k]) for p in veri[n][GIRIS_BOLUM:] for k in ("start", "target")}
        yeni = giris_bulmacalari(int(n), ileride)
        veri[n][:GIRIS_BOLUM] = yeni
        print(f"{n} harf:", ", ".join(" > ".join(p["solution"]) for p in yeni))
    with open(DOSYA, "w", encoding="utf-8", newline="\n") as f:
        json.dump(veri, f, ensure_ascii=False, indent=2)
    print("Yazıldı:", DOSYA)
