# Figma dizayn tavsifi — Eslatmalar daftari

Bu hujjat Figma'da ekranlarni chizish uchun yo'riqnoma. Talab: 5–6 ekran,
web va mobil uchun alohida frame'lar. Rang va uslub ilovadagi bilan bir xil.

## Dizayn tizimi (ranglar va shriftlar)

- Asosiy rang (primary): `#4F46E5` (indigo)
- Fon: `#F1F5F9` (och kulrang)
- Karta foni: `#FFFFFF`, chegara: `#E5E7EB`, burchak radiusi: 12px
- Matn: asosiy `#111827`, ikkilamchi `#6B7280`
- Teg (chip): matn `#4F46E5`, fon `#EEF2FF`
- O'chirish: matn `#DC2626`, fon `#FEE2E2`
- Shrift: System (iOS: SF Pro, Android: Roboto). Sarlavha 16–24px, matn 14–16px.

## Ekranlar

### 1. Eslatmalar ro'yxati (asosiy)
- Yuqorida sarlavha: "📒 Eslatmalar daftari"
- Qidiruv maydoni (🔍 placeholder: "Sarlavha yoki matn bo'yicha qidirish")
- Teg filtri chiplari gorizontal qatorda: `Hammasi`, `#ish`, `#o'qish`, `#shaxsiy`
- Eslatma kartalari ro'yxati: har birida sarlavha, matn (qisqa), teglar, o'chirish tugmasi
- (Web) har kartada "Tahrirlash" / "O'chirish" tugmalari

### 2. Eslatma tafsiloti / tahrirlash
- Tanlangan eslatmaning to'liq sarlavha va matni
- Teglari ko'rinadi
- "Tahrirlash" va "O'chirish" tugmalari
- (Mobil) tahrirlash pastdan ochiladigan modal oynada

### 3. Yangi eslatma (qo'shish formasi)
- "Sarlavha" matn maydoni
- "Matn" ko'p qatorli maydon (textarea)
- "Teglar (vergul bilan ajrating)" maydoni — placeholder: "ish, o'qish, shaxsiy"
- "Saqlash" tugmasi (primary rang)

### 4. Teglar
- Yuqorida: yangi teg qo'shish maydoni + "Qo'shish" tugmasi
- Teglar ro'yxati: har birida `#nom` va nechta eslatmaga biriktirilgani

### 5. Statistika (ixtiyoriy, dizayn uchun)
- Jami eslatmalar soni
- Har bir teg bo'yicha eslatmalar soni (ustunli diagramma yoki ro'yxat)
- (Bu ekran ixtiyoriy — asosiy talab ro'yxat/qo'shish/filtr.)

## Frame o'lchamlari
- **Mobil:** iPhone 14 / 390 × 844 px
- **Web:** Desktop 1440 × 1024 px (yoki 1280 kenglik)

## Navigatsiya
- **Mobil:** pastki tab bar — Eslatmalar · Yangi · Teglar (Ionicons: list, add-circle, pricetags)
- **Web:** yuqorida menyu — Eslatmalar · Yangi · Teglar

> Maslahat: avval mobil frame'larni chizing (390px), keyin web uchun kengaytiring.
> Ranglar va komponentlarni Figma'da "Component" qilib qo'ysangiz, qayta ishlatish oson bo'ladi.
