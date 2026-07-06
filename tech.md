# shreeanna.life — Technical Reference

Content site about Shree Anna (millets) in India — history, nutrition/health, farming,
recipes, government schemes, and a companion physical cafe (ANNA Cafe, Hyderabad).

## Stack

- **Framework:** Astro 6 (`astro.config.mjs`), static site (SSG), `site: https://shreeanna.life`
- **Styling:** Tailwind CSS 4 via `@tailwindcss/vite` plugin (no `tailwind.config` — Tailwind 4 CSS-first config lives in `src/styles/global.css` using `@import "tailwindcss"` + `:root` custom properties)
- **Content:** `.mdx` files for long-form articles (via `@astrojs/mdx`), `.astro` files for structured/data-driven pages
- **SEO:** `astro-seo` dependency present; `@astrojs/sitemap` integration generates `sitemap-index.xml`; manual OG/Twitter/JSON-LD tags in `BaseLayout.astro`
- **RSS:** `@astrojs/rss` dependency present (for blog feed, not yet wired into a page)
- **Node:** requires `>=22.12.0` (`package.json engines`)
- **Deploy:** Netlify (`netlify.toml`) — `npm run build` → publish `dist/`, security headers, long-cache for `/assets/*`, forces `www` → apex redirect
- **Package manager:** npm (`package-lock.json`)

## Scripts

```
npm run dev      # astro dev, localhost:4321
npm run build    # astro build -> dist/
npm run preview  # preview production build
npm run astro    # astro CLI passthrough
```

## Directory structure

```
src/
  layouts/
    BaseLayout.astro     — <html> shell: meta/OG/Twitter/schema.org JSON-LD, Header, Footer,
                            global IntersectionObserver for .reveal scroll animations
    ArticleLayout.astro  — wraps BaseLayout for MDX articles: cinematic hero (title/category/date/
                            description), reading-progress bar, Tailwind `prose` styling, ANNA Cafe
                            promo banner at the end of every article
  components/
    Header.astro         — fixed nav, transparent-on-home / solid-on-scroll, mobile drawer menu
    Footer.astro         — big sitemap-style footer (About/Millets/Health/Buy/Research links),
                            research source links (IIMR, NIN, ICRISAT, FAO)
    MilletCard.astro      — card for a single millet (name, telugu/kannada names, GI, protein, fibre)
    RecipeCard.astro      — card for a recipe (millet type, veg/non-veg, cook time)
  styles/global.css       — brand tokens (CSS vars: --forest, --gold, --terracotta, --cream, etc.),
                            Google Fonts (Cormorant Garamond, Playfair Display, Inter), film-grain
                            overlay, scroll-reveal animation classes, cinematic typography utilities
  pages/
    index.astro           — homepage: cinematic video hero, 9-millet data array, health stats,
                            recipe teasers, stats ticker
    about.astro, anna-cafe.astro, buy/, cooking/, government/, health/ (+ diabetes/pcos/children.mdx)
    millets/               — index.astro (grid) + one .mdx encyclopedia entry per millet
                            (bajra, barnyard, browntop, foxtail, jowar, kodo, little, proso, ragi)
    history/index.mdx, farming/index.mdx, processing/index.mdx
    blog/                  — index.astro (article listing, hardcoded array + category filter buttons)
                            + individual .mdx posts (dr-khadar-vali-siridhanya,
                            green-revolution-and-millets, millet-kitchen-beginners-guide)
public/
  favicon.ico, favicon.svg
tools/
  transcribe.py            — standalone Python script (not part of the Astro build) using yt-dlp +
                             OpenAI Whisper to transcribe YouTube/audio sources (e.g. Dr. Khadar Vali
                             interviews) into transcripts/ for use as article source material
transcripts/
  *.txt                    — raw transcripts produced by tools/transcribe.py, used as research
                             material when writing blog/article content
```

## Content model notes

- **MDX pages** use Astro's frontmatter `layout:` field (`layout: ../../layouts/ArticleLayout.astro`)
  rather than a `getStaticPaths`/content-collections setup — no `src/content/` collection config exists.
  Frontmatter fields used: `title`, `description`, `category`, `pubDate` (optional).
- **Blog index** (`src/pages/blog/index.astro`) is a hardcoded array of article metadata, not derived
  from the actual `.mdx` files — some listed slugs (e.g. `iimr-hyderabad-centre-of-excellence`,
  `browntop-millet-rarest-grain`, `anna-cafe-story`, `shree-anna-government-schemes-2025`,
  `millet-farming-economics`) do not yet have corresponding `.mdx` files on disk. Keep this list in
  sync manually when adding/removing posts.
- **Millets index/homepage** data (name, GI, protein, fibre, colors) is duplicated inline in both
  `index.astro` and `millets/index.astro` rather than pulled from a shared source — update both when
  nutrition numbers change.
- Nutrition figures are sourced from NIN Hyderabad / ICRISAT and cited inline in each millet's MDX page.

## Design language

- "Documentary/cinematic" visual style: full-bleed video hero, chapter badges ("Chapter I · ..."),
  ghost oversized serif numerals, film-grain overlay, scroll-reveal (`.reveal`, `.reveal-up`,
  `.reveal-left` + IntersectionObserver), reading-progress bar on articles.
- Color palette (see `:root` in `global.css`): forest green `#1A3D23`, gold `#C9930A`, terracotta
  `#C17F59`, cream `#F5ECD7`, near-black `#07100A`.
- Fonts: Cormorant Garamond (display/serif italics), Playfair Display (headings), Inter (body).

## External integrations / references

- Research sources linked in footer: millets.res.in (IIMR Hyderabad), nin.res.in (NIN Hyderabad),
  icrisat.org, fao.org.
- ANNA Cafe (`/anna-cafe`) — physical millet-only cafe in Hitech City, Hyderabad; cross-promoted from
  homepage nav CTA, article footers, and site footer.

## Known gaps / TODO-ish items observed in code

- `/public/videos/hero.mp4` and `/public/images/hero-poster.jpg` are referenced by the homepage hero
  but not present in `public/` — hero currently falls back to gradient only.
- `/images/og-default.jpg` default OG image referenced in `BaseLayout.astro` not present in `public/`.
- Schema.org `SearchAction` in `BaseLayout.astro` points at `/search?q=...` — no search page exists yet.
- Blog listing has more entries than actual `.mdx` files (see Content model notes above).
