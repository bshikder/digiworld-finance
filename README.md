# DigiWorld

DigiWorld is a premium fintech-style web application built for `digiworld.us`. It combines a polished startup landing page with a realistic finance dashboard focused on balances, transactions, budgets, savings, investments, and AI-driven insights.

The project is designed to be portfolio-ready, GitHub-friendly, and straightforward to deploy on Vercel.

## Overview

DigiWorld presents a modern digital finance platform with a dark luxury visual system, glassmorphism surfaces, violet glow accents, responsive marketing pages, and an intelligent dashboard experience powered by realistic mock financial data.

## Features

- Premium landing page with sticky glass navigation, hero, dashboard preview, feature storytelling, pricing, CTA banner, and footer
- Dedicated routes for `features`, `pricing`, `login`, `signup`, and `dashboard`
- Responsive finance dashboard with:
- summary cards
- liquidity and reporting widgets
- cash flow trend chart
- spending breakdown chart
- recent transactions
- budget pacing
- savings goals
- investment watchlist
- AI insights panel
- Reusable UI primitives inspired by shadcn/ui patterns
- Strong metadata and deployment-ready structure for Vercel

## Tech Stack

- Next.js 16
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Recharts
- Lucide React
- class-variance-authority
- Radix Slot

## Project Structure

```text
src/
  app/
    dashboard/
    features/
    login/
    pricing/
    signup/
    globals.css
    layout.tsx
    page.tsx
  components/
    brand/
    dashboard/
    landing/
    layout/
    shared/
    ui/
  data/
    mock-data.ts
  lib/
    utils.ts
  types/
    finance.ts
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` starts the local development server
- `npm run build` creates the production build
- `npm run start` runs the production server locally
- `npm run lint` runs ESLint

## Deployment

DigiWorld is ready for Vercel deployment.

### Deploy on Vercel

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Keep the default Next.js build settings.
4. Add the custom domain `digiworld.us` in the Vercel project settings.

### Recommended production settings

- Framework preset: Next.js
- Build command: `npm run build`
- Output setting: Next.js default
- Node version: 20 or newer

## Metadata

Global metadata is configured in `src/app/layout.tsx` for the DigiWorld brand and custom domain base URL.

## Future Improvements

- Add real authentication and protected dashboard routing
- Connect live account and transaction APIs
- Add report export flows and filtering controls
- Introduce dark/light theme switching if product direction expands
- Add test coverage for critical UI flows and components
- Add CMS-backed marketing content for faster iteration

## Verification

The app has been verified with:

```bash
npm run lint
npm run build
```

Both commands pass successfully.
