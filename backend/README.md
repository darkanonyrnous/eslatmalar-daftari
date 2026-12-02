# Eslatmalar daftari — Backend API

Express 5 + Prisma 6 + SQLite. Kod `router → controller → service` qatlamlariga bo'lingan
(kursdagi TaskFlow uslubi).

## Ishga tushirish

```bash
npm install
npx prisma migrate dev --name init   # bazani yaratadi (prisma/dev.db)
npm run db:seed                       # namuna ma'lumotlar (ixtiyoriy)
npm run dev                           # http://localhost:3000
```

Bazani brauzerda ko'rish: `npm run db:studio`.

## Modellar

- **Note**: `id, title, body, tags[], createdAt, updatedAt`
- **Tag**: `id, name (unique), notes[]`
- Note ↔ Tag — **ko'p-ko'p (many-to-many)** bog'lanish.

## Endpointlar

| Metod | URL | Vazifasi |
|-------|-----|----------|
| GET | `/health` | Server holati |
| GET | `/api/notes` | Ro'yxat. `?tag=ish` (teg filtri), `?search=matn` (qidiruv) |
| GET | `/api/notes/:id` | Bitta eslatma |
| POST | `/api/notes` | Yaratish `{ title, body, tags: ["ish"] }` |
| PUT | `/api/notes/:id` | To'liq almashtirish |
| PATCH | `/api/notes/:id` | Qisman yangilash |
| DELETE | `/api/notes/:id` | O'chirish |
| GET | `/api/tags` | Teglar (har biriga eslatmalar soni) |
| GET | `/api/tags/:id` | Bitta teg |
| POST | `/api/tags` | Yaratish `{ name }` |
| PATCH | `/api/tags/:id` | Yangilash |
| DELETE | `/api/tags/:id` | O'chirish |

Teglar `connectOrCreate` orqali ishlaydi: eslatmaga teg qo'shsangiz, bor teg ulanadi,
bo'lmasa yangisi yaratiladi.

## Namuna so'rovlar

```bash
# Yaratish
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Hisobot","body":"Dushanba","tags":["ish"]}'

# Teg bo'yicha filtr
curl "http://localhost:3000/api/notes?tag=ish"

# Matn bo'yicha qidirish
curl "http://localhost:3000/api/notes?search=hisobot"

# O'chirish
curl -X DELETE http://localhost:3000/api/notes/1
```

## Postman

`postman_collection.json` faylini Postman'ga import qiling. `baseUrl` o'zgaruvchisi
`http://localhost:3000` ga sozlangan.

## Fayl tuzilmasi

```
backend/
├── prisma/
│   ├── schema.prisma     # Note va Tag modellari
│   └── seed.js           # namuna ma'lumotlar
├── src/
│   ├── config/prisma.js  # Prisma Client (singleton)
│   ├── utils/AppError.js # operatsion xatolar
│   ├── services/         # biznes mantiq + Prisma (note, tag)
│   ├── controllers/      # HTTP so'rov/javob
│   ├── routes/           # URL -> controller
│   ├── middleware/       # notFound, errorHandler
│   ├── app.js            # express ilovasi
│   └── server.js         # kirish nuqtasi
├── postman_collection.json
└── .env
```
