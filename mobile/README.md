# Eslatmalar daftari — Mobile (Expo)

Expo (React Native) + React Navigation (bottom-tabs) + AsyncStorage + Ionicons.
Ustoz dars qo'llanmasidagi stekning aynan o'zi.

## Ishga tushirish

```bash
npm install
```

### 1-qadam: API manzilini sozlash (MUHIM)

`config.js` faylini oching va `API_URL` ni kompyuteringizning Wi-Fi IP manziliga o'zgartiring:

```js
export const API_URL = 'http://192.168.1.5:3000';  // <- o'z IP'ingiz
```

IP ni bilish:
- **Windows:** `ipconfig` → "IPv4 Address"
- **macOS:** `ipconfig getifaddr en0`
- **Linux:** `hostname -I`

Telefon va kompyuter **bir xil Wi-Fi** tarmog'ida bo'lishi shart.
Backend `npm run dev` bilan ishlab turgan bo'lsin.

### 2-qadam: Ishga tushirish

```bash
npx expo start
```

Telefonda **Expo Go** ilovasini oching va QR-kodni skanerlang:
- **iPhone:** oddiy Kamera bilan QR'ni skaner qiling, chiqqan havolani bosing.
- **Android:** Expo Go ichidagi "Scan QR code".

Agar QR ulanmasa:

```bash
npx expo start --tunnel
```

## Ekranlar

- **Eslatmalar** (pastdagi tab): ro'yxat, qidiruv, teg filtri, o'chirish, bosib tahrirlash (modal oyna)
- **Yangi**: yangi eslatma qo'shish
- **Teglar**: teglarni ko'rish/qo'shish/o'chirish

## Oflayn rejim

Ilova eslatmalarni telefon xotirasida (AsyncStorage) ham saqlaydi — internet/server
bo'lmasa, oxirgi ko'rilgan ro'yxat ko'rsatiladi.

## Eslatma

- `expo-notifications` qo'shilmagan — loyiha sharti bo'yicha push-bildirishnoma shart emas,
  xabarlar ilova ichida ko'rsatiladi.
- iOS'da Expo Go orqali ishlaydi; qo'shimcha Xcode/Mac shart emas.
