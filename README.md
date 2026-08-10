# FOGM — Website Redesign

Modern, simple rebuild of the FOGM (FastOne Global Financial Markets) website — a
forex/CFD broker. Content was migrated from the current site (`../FOGM-main`);
structure, layout and styling are new.

## Stack

- [Vite](https://vitejs.dev/) + React 18
- React Router v6
- Plain modern CSS (design tokens in `src/styles/global.css`) — no Bootstrap, no UI framework

## Themes

Three interchangeable themes share the same layout, components and animations.
The active one is set with `data-theme` on `<html>`, applied before first paint by
an inline script in `index.html` and persisted to `localStorage` under `fogm-theme`.
A switcher (bottom-right) is rendered by `src/components/ThemeSwitch.jsx` — delete
that one line in `Layout.jsx` to lock the site to a single theme.

| `data-theme` | Look |
| --- | --- |
| `dark` (default) | Ink black throughout |
| `light` | Full white |
| `alt` | White base with alternating full-black sections |

Every surface colour is a CSS custom property, so `alt` works by re-applying the
dark token set to `.hero`, `.section--soft`, `.cta-full`, `.marquee-giant` and the
footer — no per-component overrides.

## Brand palette

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#000000` | Page background |
| `--line-2` | `#333333` | Borders, dividers, ghost buttons |
| `--blue` | `#3533CD` | Primary brand — buttons, gradients, accents |
| `--ink` | `#FFFFFF` | Headings and primary text |

Blue gradients (`#3533CD → #5A58FF`) carry the brand through buttons, the hero
headline, badges and the account flag. Greys between black and `#333333`
(`--bg-2`, `--surface`, `--line`) are tints of the same two neutrals.

## Run

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # production build to dist/
```

## Structure

```
src/
  data/site.js          # Nav, accounts, markets, platforms, FAQs
  data/education.js     # Education Hub article content (structured blocks)
  data/legal.js         # Legal & policy page content (structured blocks)
  components/           # Header, Footer, Layout, PageHero, Blocks, AccountCards, CtaBand, FaqList
  pages/                # One component per page; markets, platforms, education
                        # articles and legal docs are data-driven templates
  styles/global.css     # Design system: tokens, layout, components
public/
  images/               # Logos and imagery carried over from the old site
  docs/                 # Client agreement & IB program PDFs
```

## Site map

| Route | Page |
| --- | --- |
| `/` | Home |
| `/trading/accounts` | Account comparison (Standard / Gold / Zero Spread) |
| `/trading/pricing` | Pricing & NDD execution |
| `/trading/deposits-withdrawals` | Deposits & withdrawals |
| `/markets/:market` | Currencies, Metals, Energy, Indices, CFDs (one template) |
| `/platforms/:platform` | MetaTrader 4 / MetaTrader 5 (one template) |
| `/education` | Education Hub |
| `/education/:slug` | Trading 101, Risk Guide, Trading Strategies 101, Trading Psychology, Position Trading, Trend Trading |
| `/company/about` · `/company/journey` · `/company/why-fastone` · `/company/regulation` | Company pages |
| `/legal` | Legal & documents index |
| `/legal/:slug` | Risk Warning, Additional Risk Disclosure, Terms & Conditions, Security Statement & Privacy Policy, Regulatory Disclaimers, Data Protection, KYC/AML |
| `/partners` | Introducing Broker program |
| `/complaints` · `/contact` · `/faqs` | Support pages |

Old-site URLs (`/account-comparison`, `/deposits-and-withdrawls`, `/education-hub/*`,
`/kyc-aml`, `/data-protection`, `/journey`, `/desktop/metatrader4`, …) redirect to
their new locations — see `src/main.jsx`.

## Notes

- Login / register buttons point to `https://app.fogm.com` (see
  `LOGIN_URL` / `REGISTER_URL` in `src/data/site.js`). The old site's geo-based
  redirect was intentionally dropped for simplicity.
- The old site's news/insights pages (Market Updates, Events & Webinars, Gold Live)
  were API-driven (Supabase) and are not part of this static rebuild.
- The hero price panel shows static indicative prices; wire it to a live feed if
  desired.
