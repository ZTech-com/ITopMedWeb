# Dizayn tizimi

Qiymatlar `src/app/globals.css` boshida.

| Narsa | Qoida |
|---|---|
| `navy` #0A2145 | Matn, to‘q bo‘limlar, Universal tarifi |
| `blue` #1D56DC | Bosiladigan narsa va asosiy urg‘u |
| `leaf`, `done`, `mint` | Bajarildi, to‘landi, me’yorda |
| `amber`, `sand` | E’tibor talab qiladi |
| Fonlar | Oq, `ground`, `sky` almashib keladi |
| Shrift | Manrope: xs, sm, base, lead, title, role, section, display |
| Burchak | Tugma va varaq 12, katta karta 22 |

## Harakat
- `data-show` qo‘yilgan blok ekranga kirganda bir marta jonlanadi (`src/components/motion.tsx`). Ichida: `rise` ko‘tariladi, `draw` chiziladi, `grow` o‘sadi, `fill` to‘ladi. Navbat: `style={nth(i)}`.
- Bemor yo‘li (`flow.tsx`, `scenes.tsx`) bir marta o‘zi aylanadi, to‘xtatish tugmasi bor.
- `prefers-reduced-motion` yoqilgan bo‘lsa, harakat yo‘q, hamma narsa ko‘rinib turadi.
