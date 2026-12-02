# Eslatmalar daftari — Web

React + Vite. Backend API ga ulanadi.

## Ishga tushirish

```bash
npm install
npm run dev        # http://localhost:5173
```

Backend (`../backend`) ishlab turgan bo'lishi kerak (http://localhost:3000).

Agar backend boshqa manzilda bo'lsa, `.env` faylidagi `VITE_API_URL` ni o'zgartiring.

## Sahifalar

| Yo'l | Sahifa | Nima |
|------|--------|------|
| `/` | Eslatmalar | Ro'yxat + matn qidiruv + teg bo'yicha filtr + o'chirish |
| `/new` | Yangi | Yangi eslatma qo'shish |
| `/notes/:id` | Tahrirlash | Mavjud eslatmani tahrirlash |
| `/tags` | Teglar | Teglarni ko'rish/qo'shish/o'chirish |

## Build

```bash
npm run build      # dist/ papkasiga
npm run preview
```
