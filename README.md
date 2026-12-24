# Ultra Vision — Authorized Samsung Ultrasound Distributor (Syria)

Modern bilingual (**Arabic RTL** default + **English LTR**) marketing website for **Ultra Vision (ألترا فيجن)**, specializing in **Samsung Healthcare / Samsung Medison** diagnostic ultrasound (echo) systems.

## Highlights

- **Next.js 16** (App Router, React 19, TypeScript strict, `src/proxy.ts`)
- **Tailwind CSS v4** (`@theme inline`, OKLCH brand tokens extracted from the Samsung V5 campaign artwork) + **shadcn/ui** (Radix primitives)
- **Bilingual i18n (`next-intl`)**: Arabic default (`/`), English (`/en`), with `Cairo` (Arabic) + `Poppins` (English)
- **Dark & Light themes (`next-themes`)**: View Transitions circular reveal + cyan glow effects in dark mode
- **SEO, AEO & GEO**: Dynamic canonical + `hreflang`, JSON-LD (`Organization`, `MedicalBusiness`, `WebSite`, `Product`, `FAQPage`, `BreadcrumbList`), dynamic `sitemap.xml`, `robots.txt` (with AI crawler permissions), dynamic `opengraph-image`, and `public/llms.txt`
- **Interactive UX**: Smooth scrolling (`lenis`), animations (`motion`), pure-CSS marquee, persisted quote cart (`zustand`), validated multi-step demo/quote & contact forms (`react-hook-form` + `zod` + Server Actions + `sonner` toasts)
- **DX & Quality**: ESLint, Prettier (`prettier-plugin-tailwindcss`), Husky, `lint-staged`, and Commitlint (Conventional Commits)

## Quick Start

```bash
npm install
npm run dev
```

## Before Going Live

1. Update placeholder contact details in `src/config/site.ts`.
2. Set `NEXT_PUBLIC_SITE_URL` in Vercel (and optionally `RESEND_API_KEY` or `LEADS_WEBHOOK_URL` — see `.env.example`).
