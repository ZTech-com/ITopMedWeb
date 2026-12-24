# ITopMed

Klinikalar uchun boshqaruv tizimi **ITop Med**ning rasmiy sayti. O‘zbekcha `/`, ruscha `/ru`.

![ITopMed sayti: Klinikangizning barcha jarayonlari — bitta tizimda](public/og-uz.png)

- **Har qanday ekranga mos:** 280 px buklanadigan telefondan 1920 px monitorgacha.
- **Ma’noli harakat:** bemor yo‘li ro‘yxatdan to‘lovgacha jonli ko‘rsatiladi. Qurilmada harakat o‘chirilgan bo‘lsa, sayt ham tinch turadi.
- **Oddiy so‘rov:** forma Telegram’da tayyor xabarni ochadi, mijoz faqat yuborishni bosadi.

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4

## Ishga tushirish

```bash
npm install
cp .env.example .env.local   # qiymatlarni to‘ldiring
npm run dev                  # http://localhost:3000
```

Serverda: `npm run build`, keyin `npm start` (Node.js 22+). `NEXT_PUBLIC_*` qiymatlari build vaqtida o‘qiladi: o‘zgartirsangiz, qayta build qiling.

## Sozlamalar

Hammasi `.env.example` da izohlangan.

- `NEXT_PUBLIC_SITE_URL` — saytning haqiqiy manzili. SEO havolalari shundan yasaladi.
- `NEXT_PUBLIC_TELEGRAM_URL` — demo so‘rovlari ochiladigan suhbat, bo‘sh qolsa @ITopSolutions.
- `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_EMAIL` — bo‘sh qolsa, saytda ko‘rinmaydi.

Forma serverga hech narsa yubormaydi: Telegram’da tayyor xabarni ochadi, mijoz uni o‘zi yuboradi.

## Nimani qayerda o‘zgartirish

| Nima | Qayerda |
| --- | --- |
| Matn va narxlar | `src/content/uz.ts`, `src/content/ru.ts` |
| Bemor yo‘lidagi namuna (ism, tashxis, summa) | `src/content/*.ts` dagi `flow.live` |
| Bemor yo‘li sahnalari | `src/components/sections/scenes.tsx` |
| Dastur ekranlari | `npm run screen -- uz owner-home rasm.png`. Nomlar: `owner-home`, `doctor`, `reception`, `cashier`, `owner`; telefon uchun oxiriga `-phone`; ruscha uchun `ru`. O‘lchami: kompyuter 1280×720, telefon 390×700, ikki karra aniqlikda |
| Ranglar, shrift | `src/app/globals.css` |
| Ijtimoiy tarmoq rasmi | `public/og-uz.png`, `public/og-ru.png` (1200×630) |

Skrinshotlarda haqiqiy bemor ma’lumoti bo‘lmasin.

## Dizayn tili

Klassik tuzilish, dasturning o‘z ranglari va ma’noli harakat. Qoidalar `docs/design/DESIGN_DIRECTION.md` va `DESIGN_SYSTEM.md` da.

## Tekshirish

```bash
npm run typecheck
npm run lint
npm run build && npm start   # boshqa terminalda:
npm run check                # brauzerda: o‘lcham, havola, forma, accessibility
```

`npm run check` uchun kompyuterda Chrome bo‘lishi kerak. `CHECK_ENGINE=firefox` yoki `webkit` bilan boshqa brauzerda ham ishlaydi. U hech kimga so‘rov yubormaydi.
