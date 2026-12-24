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
