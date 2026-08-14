# Med-x AI

**Tibbiy tasvirlarni sun'iy intellekt bilan tahlil qiluvchi terminal.**
Bitta tizimda 7 ta model: MRT, KT, UZI, rentgen va dermatoskopiya tasvirlarini
qabul qilib, kasallik belgilarini topadi, chegaralarini ajratadi va ishonchlilik
foizini ko'rsatadi.

🔗 **Jonli demo:** https://medx.tail63dd24.ts.net
🎥 **Video:** _(havolani qo'shing)_

---

## Ko'rinishi

### Aniqlash (detection) — miya o'smasi, MRT
![Miya o'smasini aniqlash](docs/screenshots/01-miya-osmasi-aniqlash.png)

### Solishtirish rejimi — jigar segmentatsiyasi, KT
Asl tasvir va natija bitta kadrda, o'rtadagi dastak bilan ajratiladi.
![Jigar segmentatsiyasi, solishtirish](docs/screenshots/02-jigar-solishtirish.png)

### Segmentatsiya — teri kasalliklari (qorong'i mavzu)
![Teri kasalliklari segmentatsiyasi](docs/screenshots/03-teri-segmentatsiya.png)

### Klassifikatsiya — o'pka rentgeni
![O'pka klassifikatsiyasi](docs/screenshots/04-opka-klassifikatsiya.png)

---

## Muammo

Tibbiy tasvirni o'qish uchun tajribali mutaxassis kerak. Tuman va qishloq
shifoxonalarida bunday mutaxassis har doim ham yo'q — bemor natijani kunlab
kutadi yoki viloyat markaziga borishga majbur bo'ladi.

Med-x AI — mutaxassis o'rnini bosuvchi emas, unga **yordamchi vosita**: tasvirni
bir necha yuz millisekundda tahlil qilib, e'tibor qaratish kerak bo'lgan sohani
belgilab beradi. Yakuniy tashxisni har doim shifokor qo'yadi.

---

## Modellar

| # | Kasallik | Modallik | Turi | Klasslar |
|---|---|---|---|---|
| 02 | Jigar | KT (aksial) | segmentatsiya | `liver`, `tumor` |
| 03 | Buyrak | KT | aniqlash | `non stone`, `stone` |
| 04 | O't pufagi | UZI | klassifikatsiya | 9 klass (Gallstones, Cholecystitis, Carcinoma …) |
| 07 | Miya o'smasi | MRT | aniqlash | `Pituitary`, `No_Tumor`, `Meningioma`, `Glioma` |
| 08 | O'pka | Rentgen | klassifikatsiya | `NORMAL`, `PNEUMONIA` |
| 09 | Teri kasalliklari | Dermatoskopiya | segmentatsiya | 7 klass (MEL, NV, BCC, AKIEC, BKL, DF, VASC) |
| 10 | Ko'krak saratoni | UZI | segmentatsiya | `benign`, `malignant`, `normal` |

Arxitekturalar: **YOLOv8 / YOLOv8-Seg** (Ultralytics), **ResNet-50** (fine-tune),
maxsus **CNN** (ikkilik klassifikatsiya).

---

## Asosiy g'oya — registrga asoslangan arxitektura

Tizimning markazida bitta oddiy fayl — `royxat.txt`:

```
3.buyrak --> models/buyrak.pt --> ishlatish qollanmasi ./buyrak.txt
```

Server ishga tushganda shu faylni o'qiydi va har bir modelni yuklaydi. Model
turi (aniqlash / segmentatsiya / klassifikatsiya) modelning o'zidan avtomatik
aniqlanadi.

**Natijada yangi kasallik qo'shish uchun kodga tegish shart emas** — model
faylini joylab, registrga bitta qator yozish kifoya. Interfeys ham, API ham
yangi modelni o'zi ko'radi.

---

## Imkoniyatlar

- **Solishtirish (before/after)** — asl va annotatsiyalangan tasvir piksel-aniq
  ustma-ust, o'rtadagi dastak bilan ajratiladi
- **Namuna tasvirlar** — har bir model uchun tayyor to'plam, bir bosishda sinov
- **Ishonch chegarasi** — jonli sozlanadi, so'rov manzili darhol yangilanadi
- **Zoom va surish** — radiologik ish stansiyalaridagidek
- **Seans jurnali** — har bir tahlil vaqti va parametrlari bilan saqlanadi
- **Uch til** — o'zbek, rus, ingliz
- **Yorug' va qorong'i mavzu**
- **Klaviatura boshqaruvi** — registr, rejimlar, tahlil
- Telefon va planshetda ham to'liq ishlaydi

---

## Texnik ko'rsatkichlar

| Ko'rsatkich | Qiymat |
|---|---|
| Javob vaqti | **10–400 ms** (CPU da, video kartasiz) |
| Operativ xotira | **482 MB** (7 model yuklangan holda) |
| Modellar soni | 7 ta faol |
| Backend | Python · FastAPI · PyTorch · Ultralytics |
| Frontend | Sof HTML/CSS/JS — build, npm va tashqi kutubxonalarsiz |
| Tashqi so'rovlar | **Yo'q** — shriftlargacha loyiha ichida, internetsiz ishlaydi |

Interfeys dizayni ataylab **"klinik asbob"** uslubida: Shveycha tipografika,
hairline chiziqlar, suyak rangli korpus va radiologik qora ko'rish maydoni.

---

## API

Barcha endpointlar bitta serverda. Javob **har doim tayyor JPEG rasm** —
frontend hech narsa chizishi shart emas.

| Metod | Yo'l | Vazifasi |
|---|---|---|
| `GET` | `/` | Foydalanuvchi interfeysi |
| `GET` | `/health` | Server holati va yuklangan modellar soni |
| `GET` | `/diseases` | Barcha kasalliklar ro'yxati va holati |
| `GET` | `/diseases/{id}` | Bitta kasallik haqida ma'lumot |
| `POST` | `/{id}?conf=0.25` | Tasvir yuborib natija olish |
| `GET` | `/docs` | Swagger UI |

```bash
curl -X POST "https://.../7?conf=0.25" -F "file=@mri.jpg" -o natija.jpg
```

---

## ⚠️ Tibbiy ogohlantirish

Med-x AI — **klinik qarorga yordamchi vosita**, yakuniy tashxis emas.
Natijalar malakali shifokor tomonidan tekshirilishi shart. Tizim mustaqil
tashxis qo'yish yoki davolash tayinlash uchun mo'ljallanmagan.

---

## Repozitoriy haqida

Bu yerda loyihaning **namoyish qismi** joylashgan. O'qitilgan model fayllari
(`.pt`, `.pth`) va ularning inference logikasi mualliflik ishlanmasi bo'lgani
uchun repozitoriyga kiritilmagan — ishlayotgan tizimni yuqoridagi jonli demo
havolasi orqali sinab ko'rishingiz mumkin.

**Barcha huquqlar himoyalangan.** Kod va materiallardan foydalanish uchun
muallif bilan bog'laning.

---

## English summary

**Med-x AI** — a medical imaging analysis terminal powered by 7 AI models
covering MRI, CT, ultrasound, X-ray and dermoscopy. It performs detection,
segmentation and classification, returning an annotated image with confidence
scores in 10–400 ms on CPU.

The system is **registry-driven**: adding a new disease model requires a single
line in a text file — no code changes. The interface ships in Uzbek, Russian and
English, has a pixel-accurate before/after comparison mode, and runs entirely
offline with no external requests.

Trained model weights are not included in this repository. Try the live demo
linked above.

> Clinical decision support only — not a diagnostic device.
