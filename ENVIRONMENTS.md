# عزل بيئة التطوير عن بيئة اللعب المباشرة (شلتنا)

## القاعدة الذهبية
- **بيئة اللاعبين المباشرة (Production):** لا تُلمس أبداً أثناء التطوير أو التجربة.
- **بيئة التطوير والتجربة (Dev / Staging):** كل التعديلات والاختبارات تتم على فرع `dev` وتُرفع على رابط التجربة `/staging/` والخادم التجريبي `shillatna-api-staging`.

| العنصر | بيئة اللعب المباشرة (Production) | بيئة التطوير والتجربة (Staging / Dev) |
|---|---|---|
| **رابط اللعبة** | `https://akanatry.github.io/nabd-game/` | `https://akanatry.github.io/nabd-game/staging/` |
| **خادم الغرف و VIP** | `shillatna-api.shillatna-app.workers.dev` | `shillatna-api-staging.shillatna-app.workers.dev` |
| **فرع Git** | `main` | `dev` |
| **التخزين المحلي** | `shillatna_*` | `shillatna_dev_*` |
| **أمر النشر** | `npm run deploy:prod` | `npm run deploy:staging` |
| **أمر التطوير المحلي** | — | `npm run dev` (يرتبط تلقائياً بـ `shillatna-api-staging`) |

## اللعب محلياً بالكامل (بدون أي خادم سحابي)
يشغّل خادم الغرف على جهازك ببيانات وهمية من `wrangler.local.jsonc` (يلزم Node 22.19 أو أحدث):

1. `npm run dev:worker` — خادم الغرف على `http://127.0.0.1:8799`
2. `npm run dev:local` — اللعبة على `http://localhost:5173` مربوطة به

رمز دخول غرفة VIP المحلية: `LOCALTEST`.

## قبل النشر
- `npm run lint` ثم `npm test` ثم `npm run test:security`
- يُنشر الخادم (Worker) أولاً ثم الواجهة، لأن الواجهة قد تعتمد على رسائل جديدة منه.
