# Pipeline Finance

Crypto & finance news, guides and market explainers — in plain English.

- **Site:** https://finance.pipelineasafi.com
- **Stack:** Astro 7 (static), Cloudflare Pages, dark theme
- **Repo to create:** `pipeline-finance-blog` (GitHub, branch `main`)
- **Language:** all user-facing content in English
- **Monetisation:** Google AdSense-ready (see `ADSENSE.md`); content automation plan in `AUTOMACAO-CONTEUDO.md`

This site is a sibling of the main blog (pipelineasafi.com, SaaS reviews).
It shares the same Astro structure and dark theme, but has its own content:
**no SaaS reviews here** — only finance and crypto.

## Project structure

```text
src/
  content/
    guides/     # evergreen guides (7 at launch)
    news/       # dated news posts (3 at launch)
  pages/
    index.astro            # home: Latest News on top, then Guides grid
    guides/[id].astro      # guide article pages
    news/index.astro       # news listing
    news/[slug].astro      # news article pages
    categories/[category].astro
    disclaimer.astro       # /disclaimer — financial disclaimer
    about.html  privacy-policy.html  terms.html  contact.html
    affiliate-disclosure.html  editorial-policy.html  author.html
  components/
    AdSense.astro          # loads adsbygoogle.js only when ADSENSE_CLIENT_ID is set
    SchemaFAQ.astro
  config/site.ts           # ADSENSE_CLIENT_ID — single place to activate ads
public/
  style.css                # dark theme
  images/news/             # news cover images (1200x630)
  images/logos/            # favicon / logo (shared with main blog)
```

Categories: `bitcoin`, `ethereum-altcoins`, `investing`, `personal-finance`,
`markets-etfs`, `security`.

Guides have no cover image by design — cards render fine without one.
News posts keep their cover images in `public/images/news/`.

## Run locally

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # output in ./dist/
npm run preview    # preview the production build
```

Node >= 22.12 required.

## Deploy — Cloudflare Pages

1. Create a new GitHub repository named `pipeline-finance-blog` and push
   this project to branch `main`.
2. In Cloudflare (the account that manages `pipelineasafi.com`):
   Pages → Create → Connect to Git → select `pipeline-finance-blog`.
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
3. After the first deploy, add the custom domain
   `finance.pipelineasafi.com` under the Pages project → Custom domains.
   Cloudflare creates the DNS record automatically.
4. Verify: home, `/news/`, a `/guides/` page, `/disclaimer` and
   `/sitemap-index.xml` all load.

## AdSense

The site is prepared but ads are off until a publisher ID is set:

1. Create the AdSense account and add `https://finance.pipelineasafi.com`
   (see `ADSENSE.md` for the full 3-step flow).
2. Set `ADSENSE_CLIENT_ID` in `src/config/site.ts` to `ca-pub-XXXXXXXXXXXXXXXX`.
3. Deploy and confirm `adsbygoogle.js` loads; enable Auto ads in AdSense.
4. When AdSense asks for `ads.txt`, add it to `public/ads.txt`.

## Content rules (short version)

- Original English text, sources cited, dates on every news post.
- **No investment advice anywhere** — every finance page carries the
  "This is not financial advice" disclaimer and links `/disclaimer`.
- Prices and figures only from a source verified that day; never invent data.
- Nothing is published without human approval (see `AUTOMACAO-CONTEUDO.md`).
