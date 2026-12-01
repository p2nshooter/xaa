# xaa.es — standing rules

## 0. ★ READ FIRST: THE BUSINESS MASTER BLUEPRINT ★
The whole business of xaa.es and axto.io follows **`docs/BUSINESS-MASTER-BLUEPRINT.md` in the guardian-ai repository**
(owner, 29 Oct 2026, guardian-ai REQUESTS 131; request 71 here). Read it before any work. In one breath:
- **Everything runs by itself.**
- **The company is paid first** (prepaid partner credits).
- **Partners own their clients completely.**
- **One strict Licence Authority** issues every licence.
- **Admin controls every member.**
- **Affiliate, Reseller and White Label can each be shown or hidden in Admin** (default shown).
- **The AI chat answers everything public and never reveals company secrets.**
- **Build phase by phase.** xaa.es's own terms are §4.2 there; its phase is P9.

These rules come from the owner and apply to every change in this repository. Record each new owner command in
`docs/BLUEPRINT.md` before building it.

## Storage: R2 only — never D1

Owner, 20 Oct 2026: „Catat ya baik di axto.io maupun di xaa.es, ulyah.com  xad.es 1fr.fr tilawa.de dan semua yg
membutuhkan penyimpanan, wajib ke R2, jgn pernah ke D1".

- Every record lives in the private R2 bucket `DATA` (`xaa-data`) through `src/server/data.ts` and the collections in
  `src/server/r2/schema.ts`; files live in `UPLOADS`; daily backups in `BACKUPS` (35 days). Never add a D1 database,
  table, binding or query. The legacy `DB` binding is read only by the one-time move (`src/server/migrate.ts`) and is
  removed seven days after it.
- Writes follow `docs/R2-DATA-BLUEPRINT.md` §3: create-once guards for unique values, compare-and-swap updates, money
  and order changes as conditional transitions with deterministic ids, no hot keys (one write per second per key).
- `npm test` (R2 store, races, migration, backups) and the e2e suites in `tests/e2e/` must pass before merging.

## Biaya: hanya layanan GRATIS — dikunci

Owner, 1 Dec 2026: „jangan make engine yang make biaya, inget dan kunci perintah ini, cari yang gratisan aja, pake layanan
CF yang gratisan“ · „jgn sampe ada tagihan di akun CF yang baru“.

- Never use a paid engine, API or service (no Anthropic/OpenAI/paid image or text APIs, no paid Cloudflare add-ons). Find
  the free option; when none exists, stop and tell the owner instead of spending.
- Workers AI only inside the FREE daily allocation (10,000 neurons per account per day, reset 00:00 UTC): check the
  account's real usage first (GraphQL `aiInferenceAdaptiveGroups`) and stop below the limit — never rely on an estimate.
  The old account's $5 Workers Paid plan does not include extra AI; AI overage there is a bill too.
- New Cloudflare account: no bill at all — stay inside the free tiers (Workers 100k requests/day, R2 10 GB + 1M class A +
  10M class B per month, KV 1k writes/day, D1 never).
- State the free-tier time cost (how long it takes) instead of buying speed.
