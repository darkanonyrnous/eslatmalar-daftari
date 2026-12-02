# Eslatmalar daftari (Loyiha #15)

Mustaqil ish loyihasi — **Loyihalar va professionalizm** fani.

Qisqa eslatmalar sarlavha va matn bilan saqlanadi, ularga teglar (ish, o'qish, shaxsiy)
biriktiriladi. **Teg bo'yicha filtrlash** va **matn bo'yicha qidirish** mumkin.

- Backend modellari: **Note**, **Tag**
- O'ziga xos imkoniyat: **teg bo'yicha qidirish (filtr) + matn qidiruv**

Loyiha to'liq **ustoz dars qo'llanmalarida o'rgatilgan texnologiyalarda** yozilgan,
tashqi ortiqcha kutubxonalarsiz.

## Tarkibi

| Papka | Nima | Texnologiya |
|-------|------|-------------|
| `backend/` | REST API | Express 5 + Prisma 6 + SQLite (router → controller → service) |
| `web/` | Veb interfeys | React + Vite + react-router |
| `mobile/` | Mobil ilova | Expo (React Native) + React Navigation + AsyncStorage |

Ish tartibi: **Backend → Web → Mobile**. Web va Mobile bitta API ga ulanadi.

## Ishga tushirish (tezkor)

### 1. Backend (avval shu ishga tushadi)

```bash
cd backend
npm install
npx prisma migrate dev --name init   # bazani yaratadi
npm run db:seed                       # namuna ma'lumotlar (ixtiyoriy)
npm run dev                           # http://localhost:3000
```

Tekshirish: `curl http://localhost:3000/health` → `{"status":"ok"}`

### 2. Web

```bash
cd web
npm install
npm run dev                           # http://localhost:5173
```

Backend ishlab turgan bo'lishi kerak.

### 3. Mobile (Expo — iOS/Android)

```bash
cd mobile
npm install
```

**Muhim:** `mobile/config.js` faylida `API_URL` ni kompyuteringizning Wi-Fi IP manziliga
o'zgartiring (masalan `http://192.168.1.5:3000`). Telefon va kompyuter bir xil Wi-Fi'da
bo'lishi shart. Keyin:

```bash
npx expo start
```

Telefonda **Expo Go** ilovasini oching va QR-kodni skanerlang
(iPhone'da oddiy Kamera bilan ham bo'ladi).

To'liq qadamlar: `mobile/README.md`.

## Topshirish ro'yxati (talab bo'yicha)

- [x] Backend — 2 model (Note, Tag), CRUD, teg filtri + qidiruv, Postman collection
- [x] Web — API ga ulangan (ro'yxat, qo'shish/tahrirlash, teglar sahifasi)
- [x] Mobile — Expo, iOS'da Expo Go orqali, xuddi shu API ga ulangan
- [ ] Figma havolasi — dizayn tavsifi `DIZAYN.md` da (Figma'da chizish uchun)
- [ ] 3–5 daqiqalik demo video
- [ ] GitHub repo (backend + web + mobile) — shu papkani push qiling

## Loyiha tuzilmasi

```
eslatmalar-daftari/
├── backend/    # Express + Prisma + SQLite API
├── web/        # React (Vite) veb ilova
├── mobile/     # Expo React Native ilova
├── DIZAYN.md   # Figma ekranlari tavsifi
└── README.md
```
