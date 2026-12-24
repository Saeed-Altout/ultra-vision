# CLAUDE.md — Ultra Vision Project Rules & Architecture

## Overview

Marketing website for **Ultra Vision (ألترا فيجن)**, an authorized distributor of **Samsung Healthcare / Samsung Medison** diagnostic ultrasound (echo) systems in Syria.

## Tech Stack

- **Framework**: Next.js 16 (App Router, React 19, TypeScript strict)
- **Styling**: Tailwind CSS v4 (`@import "tailwindcss"`, `@theme inline`, OKLCH tokens) + shadcn/ui (Radix UI primitives)
- **i18n**: `next-intl` — default locale `ar` (RTL, no URL prefix via `localePrefix: "as-needed"`), secondary locale `en` (LTR, `/en/*`). Locale routing runs via `src/proxy.ts` (Next.js 16 convention).
- **Fonts**: `Cairo` (Arabic) + `Poppins` (English) via `next/font/google`
- **Theming**: `next-themes` (`class` strategy, light/dark/system, circular View Transitions reveal, cyan glow in dark mode driven by `--glow-strength`)
- **State & Validation**: `zustand` (persisted quote list) + `zod` + `react-hook-form` + `@hookform/resolvers/zod`
- **Animations**: `motion` (`motion/react`) + `lenis` smooth scroll + pure-CSS marquee
- **Notifications**: `sonner`
- **Analytics**: `@vercel/analytics` + `@vercel/speed-insights`

## Brand Design Tokens (`src/app/globals.css`)

Extracted from `public/brand/reference-v5-ad.jpg`:

- Primary (Samsung Royal Blue `#1A3FD1`): `--primary`
- Deep Navy (`#0A1A5C`): `--navy` / dark background
- Scan Cyan (`#29B6F6`): `--accent` / `--glow`
- Ice White (`#F4F7FD`): light `--background`

## Coding & UI Rules

1. **RTL-first logical properties**: Always use `start-*`, `end-*`, `ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`. Never hardcode `left`/`right` for directional spacing or icons (use `.rtl-flip` on directional arrows).
2. **Single source of truth for contact info**: All phone numbers, emails, addresses and social links live in `src/config/site.ts`. Never hardcode them in components.
3. **Truthful medical copy**: Only state verifiable Samsung Medison / Samsung Healthcare features. Keep the regulatory/configuration disclaimer on product pages. Never fabricate customer counts, hospital logos, or clinical percentages.
4. **Validation on both sides**: Every form validates client-side with `react-hook-form` + `zod` (`src/lib/validations.ts`) and re-validates server-side in `src/app/actions.ts`, with a hidden honeypot field (`website`).
5. **SEO / AEO / GEO**:
   - Every page exports `generateMetadata` using `buildMetadata()` from `src/lib/seo.ts` (canonical + `hreflang` `ar`/`en`/`x-default`).
   - Structured data (`Organization`, `MedicalBusiness`, `WebSite`, `Product`, `FAQPage`, `BreadcrumbList`) is rendered via `src/components/seo/json-ld.tsx`.
   - Keep `public/llms.txt`, `src/app/robots.ts` and `src/app/sitemap.ts` in sync when adding pages or products.
6. **Reduced motion**: Always respect `prefers-reduced-motion` (wrapped in `<MotionConfig reducedMotion="user">` and CSS media query).

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm run lint` — ESLint
- `npm run format` / `npm run format:check` — Prettier (with Tailwind class sorting)

## Git & Commit Rules

Conventional Commits are enforced by Husky + Commitlint (`commitlint.config.mjs`):
`<type>(<optional-scope>): <short description>`
Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`, `i18n`, `seo`.
Pre-commit runs `lint-staged` (ESLint + Prettier on staged files).

## Deployment (Vercel)

1. Update placeholder contact details in `src/config/site.ts`.
2. Set `NEXT_PUBLIC_SITE_URL` in Vercel project settings.
3. Optional lead delivery: set `RESEND_API_KEY` + `LEADS_TO_EMAIL` + `LEADS_FROM_EMAIL`, or `LEADS_WEBHOOK_URL`.
