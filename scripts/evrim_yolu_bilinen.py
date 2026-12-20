# Evrim Yolu bölümlerini (public/offline_puzzles.json) bilinen kelimelerle yeniden üretir.
# - Kelimeler: functions/bilinen_N_harfli.txt (günlük bulmacayla aynı liste)
# - Her bölümün adım sayısı (optimalSteps) ve zorluk etiketi (easy/medium/hard/boss) mevcut dosyadakiyle aynı kalır,
#   yani zorluk eğrisi değişmez; sadece kelimeler değişir.
# - Başlangıç, bitiş ve çözüm yolu bilinen kelimelerden; optimal adım TAM sözlükteki en kısa yolla aynı
#   (oyuncu nadir bir kelimeyle kısaltamaz). İstenen adımda bulmaca kalmazsa bir eksik adım denenir.
# Kullanım: python scripts/evrim_yolu_bilinen.py   (tekrar çalıştırınca aynı sonucu verir: sabit tohum)
import json, os, random, collections

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FN = os.path.join(KOK, "functions")
CIKTI = os.path.join(KOK, "public", "offline_puzzles.json")
ALFABE = "abcçdefgğhıijklmnoöprsştuüvyz"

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

def bfs(bas, S, maxd):
    d = {bas: 0}; par = {bas: None}; q = collections.deque([bas])
    while q:
        w = q.popleft()
        if d[w] >= maxd:
            continue
        for k in komsular(w, S):
            if k not in d:
                d[k] = d[w] + 1; par[k] = w; q.append(k)
    return d, par

def havuz(n):
    haric = set(oku("bulmaca_disi.txt"))
    tam = {w for w in oku(f"sozluk_{n}harfli.txt") if len(w) == n and w not in haric}
    bil = {w for w in oku(f"bilinen_{n}harfli.txt") if w in tam}
    min_fark = 2 if n == 4 else 3
    adaylar = collections.defaultdict(list)  # adım -> [(bas, bit, yol)]
    for bas in sorted(bil):
        dk, par = bfs(bas, bil, 6)
        dt, _ = bfs(bas, tam, 6)
        for bit, a in dk.items():
            if a < 3 or dt.get(bit) != a:
                continue
            if sum(x != y for x, y in zip(bas, bit)) < min_fark:
                continue
            yol = []; x = bit
            while x:
                yol.append(x); x = par[x]
            adaylar[a].append((bas, bit, yol[::-1]))
    return adaylar

def uret(n, eski, rnd):
    adaylar = havuz(n)
    for lst in adaylar.values():
        rnd.shuffle(lst)
    kullanilan_cift, kullanim = set(), collections.Counter()
    sonuc = []
    for p in eski:
        hedef = p["optimalSteps"]
        secilen = None
        for adim in [hedef] + [a for a in (hedef - 1, hedef - 2) if a >= 3]:
            # aynı kelime çok tekrar etmesin: önce hiç kullanılmamış, sonra az kullanılmış kelimeler
            for sinir in (0, 1, 2, 99):
                for c in adaylar.get(adim, []):
                    bas, bit, yol = c
                    if tuple(sorted((bas, bit))) in kullanilan_cift:
                        continue
                    if kullanim[bas] > sinir or kullanim[bit] > sinir:
                        continue
                    secilen = c
                    break
                if secilen:
                    break
            if secilen:
                break
        if not secilen:
            raise SystemExit(f"{n} harf, {len(sonuc) + 1}. bölüm için bulmaca bulunamadı")
        bas, bit, yol = secilen
        kullanilan_cift.add(tuple(sorted((bas, bit))))
        kullanim[bas] += 1; kullanim[bit] += 1
        adim = len(yol) - 1
        etiket = p["difficulty"] if p["difficulty"] == "boss" else {3: "easy", 4: "medium", 5: "hard"}.get(adim, "epic")
        sonuc.append({
            "start": buyuk(bas), "target": buyuk(bit), "optimalSteps": adim,
            "difficulty": etiket, "solution": [buyuk(w) for w in yol],
        })
    return sonuc

if __name__ == "__main__":
    with open(CIKTI, encoding="utf-8") as f:
        eski = json.load(f)
    rnd = random.Random(20261220)
    yeni = {}
    for n in ("4", "5", "6"):
        yeni[n] = uret(int(n), eski[n], rnd)
        fark = sum(1 for a, b in zip(eski[n], yeni[n]) if a["optimalSteps"] != b["optimalSteps"])
        print(f"{n} harf: {len(yeni[n])} bölüm, adımı değişen {fark}")
    with open(CIKTI, "w", encoding="utf-8", newline="\n") as f:
        json.dump(yeni, f, ensure_ascii=False, indent=2)
    print("Yazıldı:", CIKTI)
