# MyLoyalink Website Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild myloyalink.com as a bilingual (EN/ES), SEO-first Next.js site with the approved v5 mockup design: home, 7 industry pages, 7 feature pages, pricing, how it works, FAQ, about and legal pages.

**Architecture:** Next.js App Router, fully static (SSG). All copy lives in typed content files (`content/`), one route resolver maps localized slugs (`/en/industries/barbershops` ↔ `/es/industrias/barberias`) to page templates, and one SEO module builds metadata, hreflang alternates and JSON-LD for every page. Animated sections are small client components; everything else is a server component.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS 4, `motion` (already installed), `next/font` (Righteous, Quicksand, local Matcha Style), Vitest (unit), Playwright (`@playwright/test`, e2e), SVGO (asset optimization).

**Spec:** `docs/superpowers/specs/2026-11-29-myloyalink-redesign-design.md` (sections 5, 6, 7, 9b are binding). Visual reference: `../.superpowers/brainstorm/977-1796013260/content/home-v5.html` and its assets (`ct-*.svg`, `icons.js` is NOT used; cartoon SVGs replace it).

## Global Constraints

- Locales: `en`, `es`. Every page exists in both, with translated slugs; `x-default` → `/en`. No forced language redirect except bare `/` → `/en` (308).
- Plans copied verbatim (names, prices, bullets) from spec Anexo A. Startup $29.00/mo, Business $49.00/mo ("Most popular"), Enterprise $99.00/mo. Plan ids: Startup `b5372edf-8b3c-477a-8d5e-fc732364aeda`, Business `5484c0e7-1911-465e-9de0-3bcbef9452f9`, Enterprise `779bfa45-6fae-4fc3-a82b-9cbcc12c73cc`.
- Three notification kinds everywhere they are described: automatic (birthday, loyalty anniversary, inactivity, reward almost there; "availability depends on your plan"), GeoPush (location), scheduled announcements (4/8/16 per program by plan).
- Every page: exactly one `<h1>` containing that page's primary keyword; `<title>` ≤ 60 chars; meta description ≤ 155 chars; self canonical; hreflang `en`, `es`, `x-default`.
- Type: Righteous (headings), Quicksand 500–700 (body), Matcha Style only as one accent word per section. Colors: `#121B28`, `#2C3C55`, `#F2B006`, `#F8D237`, paper `#F2F4F8`.
- No emojis, no invented stats or testimonials, no em dash (—) in visible copy.
- Buttons: text/background contrast ≥ 4.5:1; never the same color as the section behind; hover = lift + arrow circle shift + shine sweep; `:active` scale .98; visible focus ring.
- All motion honors `prefers-reduced-motion`; animate only `transform`/`opacity`/`clip-path`; no `window` scroll listeners (IntersectionObserver or `motion` `useScroll`).
- Performance budget (mobile Lighthouse): LCP < 2.0 s, CLS < 0.05, total JS on home < 170 KB gzip, every SVG asset < 40 KB after SVGO.
- Signup links go through `signupHref(planId?)` only (see Task 2); the target URL is a single constant so it can be changed without touching components.

## Mobile requirements (user feedback 2026-11-30, binding)

- Hero on phones: all 3 phones visible as a compact overlapping fan (side phones scaled ~.72, tucked behind the center one), not just one.
- Ana tale on phones: every chapter shows its scene AND its text (stacked chapter cards, scene above text); nothing blank while scrolling.
- Scratch ticket on phones (< 640 px): centered modal over a dimmed backdrop, not a corner card.
- How it works on phones: vertical timeline (icon left, text right, dashed orbit line connecting icons), no horizontal trail SVG.
- Every section verified at 390×844 and 360×800 in Task 14 with screenshots.
- Login and future signup wizard live on `app.myloyalink.com` (subdomain, out of scope here).

## Review Focus

1. Switching language on a deep page (e.g. `/es/industrias/barberias`) must land on its counterpart (`/en/industries/barbershops`), not the home. Test in Task 7.
2. Unknown slug or wrong-locale slug (`/en/industrias/barberias`, `/es/industries/foo`) must return 404, not render a broken template. Test in Task 2.
3. A visitor with reduced motion must still see every story chapter's text and final state (Ana tale, stamp story). Test in Task 9.
4. Mobile 360 px width: no horizontal scroll on any page (phones fan, industry cards, pricing). Test in Task 14.
5. JSON-LD must stay valid when copy contains quotes or `<` (e.g. FAQ answers). Test in Task 4.

---

### Task 1: Tooling, cleanup and branch

**Files:**
- Modify: `package.json`, `next.config.ts`, `.gitignore`
- Create: `vitest.config.ts`, `playwright.config.ts`, `tests/unit/smoke.test.ts`
- Delete: `components/*.tsx` (old AI Studio sections), `hooks/use-mobile.ts`, `metadata.json`, `myloyalink.zip`, `.env.example` (Gemini key), `.agent/`

- [ ] **Step 1:** `git checkout -b redesign-2026`.
- [ ] **Step 2:** Remove deps `@google/genai`, `firebase-tools`, `@hookform/resolvers`; add dev deps `vitest`, `@vitejs/plugin-react`, `@playwright/test`, `svgo`. Scripts: `"test": "vitest run"`, `"e2e": "playwright test"`.
- [ ] **Step 3:** `next.config.ts`: drop picsum `remotePatterns`, AI Studio webpack block and `output: 'standalone'` (static export not required; keep default). Keep `transpilePackages: ['motion']`.
- [ ] **Step 4:** `tests/unit/smoke.test.ts` asserting `1 + 1 === 2`; run `npm test` → PASS. `playwright.config.ts` with `webServer: { command: 'npm run build && npm run start', port: 3000 }`.
- [ ] **Step 5:** `npm run build` → succeeds. Commit `chore: tooling and cleanup for redesign`.

### Task 2: Locales, route map and resolver

**Files:**
- Create: `lib/i18n.ts`, `lib/routes.ts`, `lib/links.ts`, `tests/unit/routes.test.ts`

**Interfaces:**
- Produces:
  - `type Locale = 'en' | 'es'`; `const locales: Locale[]`; `isLocale(x: string): x is Locale`
  - `type PageKey = 'home'|'pricing'|'how'|'faq'|'about'|'features'|'feature'|'industries'|'industry'|'privacy'|'terms'|'cookies'`
  - `pathFor(locale: Locale, key: PageKey, itemId?: string): string` (e.g. `pathFor('es','industry','barber') === '/es/industrias/barberias'`)
  - `resolve(locale: Locale, segments: string[]): { key: PageKey; itemId?: string } | null`
  - `alternatesFor(key: PageKey, itemId?: string): Record<Locale | 'x-default', string>`
  - `SIGNUP_BASE = 'https://app.myloyalink.com'`; `signupHref(planId?: string): string`

Section slugs: pricing `pricing`/`precios`; how `how-it-works`/`como-funciona`; faq `faq`/`preguntas-frecuentes`; about `about`/`nosotros`; features `features`/`funciones`; industries `industries`/`industrias`; privacy `privacy-policy`/`politica-de-privacidad`; terms `terms-of-service`/`terminos-de-servicio`; cookies `cookie-policy`/`politica-de-cookies`. Item slugs come from content (Task 3) via `itemSlug(kind, id, locale)`; the resolver imports them.

- [ ] **Step 1: Failing tests** in `tests/unit/routes.test.ts`:
  - `pathFor('en','home') === '/en'`; `pathFor('es','pricing') === '/es/precios'`
  - `resolve('es',['industrias','barberias'])` → `{key:'industry',itemId:'barber'}`
  - `resolve('en',['industrias','barberias']) === null`; `resolve('es',['industries','foo']) === null`
  - `alternatesFor('feature','scheduled')` equals `{en:'/en/features/scheduled-announcements', es:'/es/funciones/anuncios-programados', 'x-default':'/en/features/scheduled-announcements'}`
  - every `pathFor` result for every key/item/locale round-trips through `resolve`.
- [ ] **Step 2:** `npm test` → FAIL (modules missing).
- [ ] **Step 3:** Implement `lib/i18n.ts`, `lib/routes.ts`, `lib/links.ts` (`signupHref(id)` returns `${SIGNUP_BASE}/register?plan=${id}` when id given, else `${SIGNUP_BASE}/register`; mark `SIGNUP_BASE` with a comment "confirm with team").
- [ ] **Step 4:** `npm test` → PASS. Commit `feat: localized route map and resolver`.

### Task 3: Content (keywords first, then copy)

**Files:**
- Create: `content/types.ts`, `content/plans.ts`, `content/industries.ts`, `content/features.ts`, `content/faq.ts`, `content/ui.ts`, `docs/seo/keywords.md`, `tests/unit/content.test.ts`

**Interfaces:**
- Produces:
  - `type L<T> = Record<Locale, T>`
  - `Industry { id: 'barber'|'salon'|'nails'|'restaurant'|'coffee'|'detailing'|'retail'; slug: L<string>; keyword: L<string>; h1: L<string>; title: L<string>; description: L<string>; intro: L<string>; pains: L<string[]>; setup: L<{stamps:number; reward:string}>; notifications: L<{kind:'birthday'|'anniversary'|'inactive'|'nearReward'|'geopush'|'scheduled'; text:string}[]>; faqs: L<{q:string;a:string}[]>; demo: { business: string; colors: [string,string]; stampsOn: number; owner: string; storefront: string } }`
  - `Feature { id: 'wallet'|'automated'|'scheduled'|'geopush'|'stamps'|'analytics'|'multilocation'; slug; keyword; h1; title; description; intro; bullets: L<string[]>; faqs; icon: string }`
  - `plans: { id: string; name: string; price: string; popular: boolean; bullets: string[] }[]` (verbatim, English bullets on both locales unless the team supplies Spanish)
  - `homeFaq: L<{q:string;a:string}[]>`; `ui: L<Record<string,string>>` (all home/nav/footer strings from the v5 mockup's EN dictionary and `ES` object)

Industry slugs: barber `barbershops`/`barberias`, salon `beauty-salons`/`salones-de-belleza`, nails `nail-salons`/`salones-de-unas`, restaurant `restaurants`/`restaurantes`, coffee `coffee-shops`/`cafeterias`, detailing `mobile-detailing`/`detailing-movil`, retail `retail-stores`/`tiendas`. Feature slugs per spec §5 table.

- [ ] **Step 1: Keyword research.** Invoke skill `searchfit-seo:keyword-clustering` (and `searchfit-seo:content-brief` per industry) for EN and ES: primary + 3 secondary keywords for home, each industry, each feature. Save to `docs/seo/keywords.md`. Home primary: EN "digital loyalty program", ES "programa de fidelización digital" unless research shows a stronger term.
- [ ] **Step 2: Failing tests** in `tests/unit/content.test.ts`, for every industry, feature and locale:
  - `h1` includes `keyword` (case-insensitive); `title.length <= 60`; `description.length <= 155`
  - slugs unique per locale; no string contains `—` or an emoji (`/\p{Extended_Pictographic}/u`)
  - `faqs.length` between 3 and 6; `pains.length` ≥ 2
  - `plans` deep-equals the spec Anexo A values (names, prices, 7 bullets each, `popular` only on Business)
  - every key in `ui.en` exists in `ui.es`
- [ ] **Step 3:** `npm test` → FAIL.
- [ ] **Step 4:** Write content. Copy rules: skill `copywriting`; specific, plain verbs; Spanish neutral (tú), not voseo. H1 pattern: keyword-led and concrete, e.g. EN "Digital loyalty program for barbershops", ES "Programa de fidelización para barberías". Demo data reuses the v5 mockup's industry switcher (`INX`) values; owners: jose-barberia, valeria-salon, kim-unas, sofia-restaurante, ana-cafe, carlos-detailing, nora-tienda.
- [ ] **Step 5:** `npm test` → PASS. Commit `feat: bilingual content and keyword map`.

### Task 4: SEO module

**Files:**
- Create: `lib/seo.ts`, `components/seo/JsonLd.tsx`, `tests/unit/seo.test.ts`

**Interfaces:**
- Consumes: `alternatesFor`, `pathFor` (Task 2); content types (Task 3)
- Produces:
  - `SITE = 'https://www.myloyalink.com'`
  - `buildMetadata(a: { locale: Locale; key: PageKey; itemId?: string; title: string; description: string }): Metadata` (canonical, `alternates.languages`, openGraph with `locale` `en_US`/`es_ES`, twitter `summary_large_image`)
  - `orgLd()`, `websiteLd(locale)`, `softwareLd(locale)` (offers from `plans`, priceCurrency `USD`), `faqLd(faqs)`, `breadcrumbLd(items: {name:string; path:string}[])`
  - `<JsonLd data={object|object[]} />` renders `<script type="application/ld+json">` with `JSON.stringify(data).replace(/</g,'\\u003c')`

Organization facts (from References/Reglas-de-estilo.md): name MyLoyalink, logo `/brand/logo.png`, email info@myloyalink.com, telephone +1 609-912-6800, sameAs: x.com/MyLoyalink, facebook.com/people/My-Loyalink/61590445751640/, linkedin.com/in/my-loyalink-231205415/, instagram.com/myloyalink/, instagram.com/myloyalink_es/.

- [ ] **Step 1: Failing tests:** `buildMetadata({locale:'es',key:'industry',itemId:'barber',...}).alternates` has canonical `https://www.myloyalink.com/es/industrias/barberias` and all three languages; `softwareLd('en').offers` has 3 offers with prices `29.00`, `49.00`, `99.00`; rendering `JsonLd` with an answer containing `</script><b>"x"` produces HTML with no literal `</script>` inside and parses back with `JSON.parse` after unescaping.
- [ ] **Step 2:** FAIL → implement → PASS. Commit `feat: metadata and JSON-LD builders`.

### Task 5: Brand assets, fonts and tokens

**Files:**
- Create: `public/brand/*` (logo-dark-bg.png, logo.png, icon.png, apple-wallet.svg, google-wallet.svg), `public/cartoon/*.svg`, `scripts/optimize-svg.mjs`, `app/fonts.ts`, `public/fonts/matcha.ttf`
- Modify: `app/globals.css`

- [ ] **Step 1:** Copy from `../brand/` and `../References/` (logos, wallet SVGs, Matcha Style TTF) and from the mockup folder the `ct-*.svg` files (rename without `ct-`). Narrator SVGs (`orbi-*`, `lumi-*`) embed a base64 PNG: replace that `<image href="data:...">` with `href="/brand/icon.png"`.
- [ ] **Step 2:** `scripts/optimize-svg.mjs` runs SVGO (multipass, keep viewBox) over `public/cartoon`; fails if any file > 40 KB. Run it → all pass.
- [ ] **Step 3:** `app/fonts.ts`: `Righteous` (weight 400), `Quicksand` (500,600,700) via `next/font/google`; `Matcha` via `next/font/local` (`public/fonts/matcha.ttf`), exported CSS variables `--font-display`, `--font-body`, `--font-accent`.
- [ ] **Step 4:** `globals.css` `@theme` tokens: navy `#121B28`, navy-2 `#2C3C55`, navy-3 `#182334`, gold `#F2B006`, gold-2 `#F8D237`, gold-3 `#D79005`, paper `#F2F4F8`; easing `--ease: cubic-bezier(.32,.72,0,1)`, `--pop: cubic-bezier(.3,1.5,.5,1)`; reduced-motion block disabling animations. Remove old `.uiverse-button` CSS.
- [ ] **Step 5:** `npm run build` → PASS. Commit `feat: brand assets, fonts and design tokens`.

### Task 6: UI primitives

**Files:**
- Create: `components/ui/Button.tsx`, `components/ui/Underline.tsx`, `components/ui/Reveal.tsx`, `components/product/Phone.tsx`, `components/product/PassCard.tsx`, `components/product/Stamps.tsx`, `components/product/Notification.tsx`, `tests/unit/button.test.tsx`

**Interfaces:**
- Produces:
  - `<Button href variant="gold"|"navy"|"white"|"ghost" arrow?>` (variant chosen by the caller so it contrasts with the section; `ghost` only on navy/gold backgrounds with a 2px border)
  - `<Underline accent?>` wraps a word: gold text + orbit underline that draws when in view; `accent` uses the Matcha font
  - `<Reveal delay?>` client fade/blur-up on enter (IntersectionObserver, once)
  - `<Phone tilt?>`, `<PassCard business colors={[c1,c2]} stampsOn total=10 reward label?>`, `<Stamps on total>`, `<Notification app text time icon>`

- [ ] **Step 1: Failing test:** `button.test.tsx` renders each variant and asserts the computed contrast ratio of its text vs background ≥ 4.5 using a `contrast(hexA, hexB)` helper exported from `lib/color.ts` (gold `#F2B006` with navy text, navy with white, white with navy).
- [ ] **Step 2:** Implement. Button hover: `translateY(-2px)`, arrow circle `translate(3px,-1px) scale(1.06)`, a diagonal shine sweep (`::after` gradient moving across on hover), `:active scale(.98)`, `:focus-visible` 3px gold ring offset 3px.
- [ ] **Step 3:** `npm test` → PASS. Commit `feat: UI and product primitives`.

### Task 7: Layout chrome

**Files:**
- Create: `app/[locale]/layout.tsx`, `components/layout/Nav.tsx`, `components/layout/LangSwitch.tsx`, `components/layout/Footer.tsx`, `components/layout/ScratchTicket.tsx`, `middleware.ts`
- Modify/delete: `app/layout.tsx` (minimal root: `<html lang>` set per locale via `[locale]` layout), `app/page.tsx` (removed; `/` handled by middleware)

**Interfaces:**
- Consumes: `pathFor`, `alternatesFor`, `ui`, `signupHref`
- Produces: `generateStaticParams()` returning `[{locale:'en'},{locale:'es'}]`; `LangSwitch` receives `alternates` from each page so it links to the counterpart page

- [ ] **Step 1:** `middleware.ts`: `/` → 308 `/en`; matcher only `/`.
- [ ] **Step 2:** Nav (floating pill, logo, Features/Industries/How it works/Pricing, LangSwitch, Log in → `https://app.myloyalink.com`, gold CTA), Footer (logo, links to every industry and feature page, legal, contact email/phone as text, socials), ScratchTicket (appears after 9 s, once per session via `sessionStorage` in try/catch, reveals "14 days free", CTA `signupHref()`).
- [ ] **Step 3: e2e** `tests/e2e/chrome.spec.ts`: on `/es/industrias/barberias` clicking EN goes to `/en/industries/barbershops`; `/` redirects to `/en`; `<html lang>` is `es` on Spanish pages.
- [ ] **Step 4:** `npm run e2e -- chrome` → PASS (after Task 10 exists, this test is re-run; mark it `test.fixme` until then). Commit `feat: layout chrome and language switch`.

### Task 8: Home, part 1 (hero, banner, Ana tale, industries switcher)

**Files:**
- Create: `app/[locale]/page.tsx`, `components/home/Hero.tsx`, `components/home/HeroBanner.tsx`, `components/home/Tale.tsx`, `components/home/IndustrySwitcher.tsx`

- [ ] **Step 1:** Hero per v5: H1 from `ui` (keyword-led, e.g. EN "The digital loyalty program that brings customers back", ES "El programa de fidelización digital que hace volver a tus clientes"; final wording from Task 3 keywords), accent word with `<Underline accent>`, subtext ≤ 20 words, gold CTA + text link, wallet badges, 3-phone fan with gift unwrap (client), Orbi peeking.
- [ ] **Step 2:** `HeroBanner`: a straight navy-2 band that overlaps the bottom 60 px of the phones (z above them, rounded top corners 32px, border-top 1px gold/30) carrying the three proof points "Apple Wallet and Google Wallet", "No app to download", "Live the same day" with cartoon icons; replaces the gradient fade.
- [ ] **Step 3:** `Tale`: 5 chapters, sticky stage, chapter switch by IntersectionObserver markers (`rootMargin: '-50% 0px -50% 0px'`), Lumi bubble; under reduced motion or < 960 px render the 5 chapters stacked statically.
- [ ] **Step 4:** `IndustrySwitcher`: storefront cards (scroll-snap row), pass + owner + notification + link `pathFor(locale,'industry',id)`; auto-advance every 3.8 s until first click.
- [ ] **Step 5:** `npm run build && npm run start`, open `/en` and `/es`, compare against `home-v5.html` screenshots at 1440 and 390 widths. Commit `feat: home hero, tale and industry switcher`.

### Task 9: Home, part 2 (remaining sections)

**Files:**
- Create: `components/home/StampStory.tsx`, `components/home/Notifications.tsx`, `components/home/ScheduleComposer.tsx`, `components/home/Configurator.tsx`, `components/home/HowItWorks.tsx`, `components/home/GeoPush.tsx`, `components/home/Pricing.tsx` (reused on pricing page), `components/home/Faq.tsx`, `components/home/FinalCta.tsx`, `tests/e2e/home.spec.ts`

- [ ] **Step 1:** StampStory: 10 stamps at a constant 450 ms cadence, no extra pause at 8 or 9 (the island text "1 more stamp" shows at 9 without delaying), gold reveal + sparkle rain at 10, Replay button.
- [ ] **Step 2:** Notifications: kinds chips (Automatic / GeoPush / Scheduled), bento of 4 automatic cards with cartoon icons and "NEW" badge, plan note.
- [ ] **Step 3:** ScheduleComposer: presets, editable message (max 110 chars, counter), day/time chips, Schedule button drops the notification on the phone and shows "Scheduled: <when>"; note "4, 8 or 16 announcements per program by plan".
- [ ] **Step 4:** Configurator, HowItWorks, GeoPush, Pricing (verbatim plans, buttons `signupHref(plan.id)`, button variants chosen for contrast: gold on navy cards, navy on the gold Business card), Faq (`<details>`; also emits `faqLd`), FinalCta.
- [ ] **Step 5: e2e** `home.spec.ts`: one `h1` on `/en` and `/es`; 3 plan cards with `$29`, `$49`, `$99`; composer: choose preset 2, click Schedule, phone notification text equals textarea value; with `reducedMotion: 'reduce'` all 5 tale chapter headings are visible; JSON-LD scripts parse.
- [ ] **Step 6:** `npm run e2e -- home` → PASS. Commit `feat: home sections`.

### Task 10: Industry pages

**Files:**
- Create: `app/[locale]/[section]/page.tsx` (section index pages + pricing/how/faq/about/legal dispatch), `app/[locale]/[section]/[slug]/page.tsx`, `components/templates/IndustryPage.tsx`, `components/templates/IndustriesIndex.tsx`, `tests/e2e/pages.spec.ts`

**Interfaces:**
- Consumes: `resolve`, `buildMetadata`, `breadcrumbLd`, `faqLd`, content
- Produces: `generateStaticParams` covering every resolvable path for both locales; unknown → `notFound()`

- [ ] **Step 1:** Template sections: hero (H1 = `industry.h1`, storefront + owner art, demo PassCard), pains, setup ("typical: N stamps, reward X"), which notifications to use (3 kinds with industry examples), mini ScheduleComposer preset for that industry, Pricing, industry FAQ (+`faqLd`), related industries links, CTA. Breadcrumb Home › Industries › {name}.
- [ ] **Step 2: e2e** `pages.spec.ts`: for each of 14 industry URLs: status 200, exactly one `h1` containing the industry keyword, canonical equals own URL, 3 hreflang links, `BreadcrumbList` and `FAQPage` JSON-LD present; `/en/industrias/barberias` → 404.
- [ ] **Step 3:** PASS. Commit `feat: industry pages`.

### Task 11: Feature pages

**Files:**
- Create: `components/templates/FeaturePage.tsx`, `components/templates/FeaturesIndex.tsx`

- [ ] **Step 1:** Template: hero (H1 = `feature.h1`, cartoon icon, the matching animated demo reused from home: wallet → PassCard, automated → Notifications bento, scheduled → ScheduleComposer, geopush → GeoPush, stamps → StampStory, analytics → static stat tiles with labels only, multilocation → multiple storefronts), bullets, FAQ, related features, CTA.
- [ ] **Step 2:** Extend `pages.spec.ts` with the 14 feature URLs (same assertions as Task 10).
- [ ] **Step 3:** PASS. Commit `feat: feature pages`.

### Task 12: Pricing, how it works, FAQ, about, legal

**Files:**
- Create: `components/templates/PricingPage.tsx`, `HowPage.tsx`, `FaqPage.tsx`, `AboutPage.tsx`, `LegalPage.tsx`, `content/legal/{privacy,terms,cookies}.{en,es}.md`

- [ ] **Step 1:** Legal and about copy: fetch the current production pages (`/en/about`, `/en/privacy-policy`, `/en/terms-of-service`, `/en/cookie-policy` and their `/es` versions) and port the text verbatim into the markdown files; do not rewrite legal text.
- [ ] **Step 2:** Pricing page = Pricing component + plan comparison of notification kinds as "depends on plan" (no invented per-plan matrix) + FAQ.
- [ ] **Step 3:** Extend `pages.spec.ts` to these 14 URLs (7 pages × 2 locales) plus the 4 index URLs from Tasks 10–11 (status, one h1, canonical, hreflang). PASS. Commit `feat: pricing, how it works, faq, about, legal`.

### Task 13: Crawl and AI files

**Files:**
- Create: `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts`, `app/[locale]/opengraph-image.tsx`, `app/[locale]/[section]/[slug]/opengraph-image.tsx`, `tests/unit/sitemap.test.ts`

- [ ] **Step 1: Failing test:** `sitemap()` returns one entry per page per locale (2 × (home + 6 section pages [pricing, how, faq, about, features index, industries index] + 7 industries + 7 features + 3 legal) = 48 entries), each with `alternates.languages` en/es; `robots()` allows `/`, allows GPTBot, ClaudeBot, PerplexityBot, Google-Extended, and lists the sitemap URL.
- [ ] **Step 2:** Implement; `llms.txt` generated from content (product summary, plans, three notification kinds, links to every industry/feature page in both languages). OG images via `next/og` with logo, page H1 and navy/gold background, using Righteous loaded from `fonts.gstatic` at build.
- [ ] **Step 3:** PASS. Commit `feat: sitemap, robots, llms.txt and OG images`.

### Task 14: Audit and polish

- [ ] **Step 1:** Run skill `claude-seo-ai:audit` against `npm run start` (local) for `/en`, one industry and one feature page in each locale; fix every Critical/High finding.
- [ ] **Step 2:** Lighthouse mobile on the same 6 URLs; meet the budget in Global Constraints (fix by lazy-loading below-the-fold client components with `next/dynamic`, `priority` on the hero logo only).
- [ ] **Step 3: e2e** `tests/e2e/responsive.spec.ts`: at 360×800, for every URL in `sitemap()`, `document.documentElement.scrollWidth <= 360`.
- [ ] **Step 4:** Skill `design:accessibility-review` pass on home; fix contrast/focus issues.
- [ ] **Step 5:** All tests green: `npm test && npm run e2e`. Commit `chore: SEO, performance and accessibility fixes`.

## Open items to confirm with the team (do not block tasks)

- Signup target URL (`SIGNUP_BASE`) and whether the production signup form must be embedded.
- Where production is deployed, for the final cutover and 301s from any old URLs.
- Spanish wording of plan bullets (kept in English verbatim until provided).
- Striated font file (swap for Righteous when available).
