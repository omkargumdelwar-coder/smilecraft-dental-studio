# SmileCraft Dental Studio

A luxury boutique dental studio web application built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, and **React Router**.

## Features

- **Multi-Page Clinical Architecture**: Home (`/`), About Studio (`/about`), Bespoke Treatments (`/treatments`), Individual Treatment Guides (`/treatments/:slug`), Clinical Specialists (`/doctors`), Patient Experience & Gallery (`/experience`), and Contact & Reservations (`/contact`).
- **Interactive Consultation & WhatsApp Concierge**: Service & specialist pre-selection across pages, accessible form validation, simulated async submission loading state, inline booking confirmation receipt with reference code, clipboard copy, and formatted `wa.me` WhatsApp launch.
- **Interactive Smile Consultation Guide**: Instant pathway matcher recommending a tailored treatment and specialist based on patient goals.
- **Architectural Gallery & Lightbox**: Category-filtered studio photography with animated Framer Motion lightbox, keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`), and slide counter.
- **Mobile-First Luxury Experience**: Responsive navigation drawer, smooth scrolling, zero horizontal overflow, touch-friendly targets, lazy-loaded photography, and reduced-motion accessibility support.

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Customization

All studio copy, WhatsApp number, clinic hours, address, Google Maps embed URL, doctor credentials, treatments, and testimonials live in `src/data/clinicData.js`.

## Deploying to Vercel

### Option 1: Vercel CLI
1. Install or run Vercel CLI:
   ```bash
   npx vercel login
   npx vercel --prod
   ```
2. Follow the prompts — `vercel.json` is already configured with `framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, SPA route rewrites, and immutable asset cache headers.

### Option 2: Vercel Dashboard via GitHub
1. Push this repository to GitHub (`.gitignore` excludes `node_modules`, `dist`, and unrelated workspace data files).
2. Visit [vercel.com/new](https://vercel.com/new) and import the repository.
3. Confirm Framework Preset is **Vite**, Build Command is `npm run build`, and Output Directory is `dist`.
4. Click **Deploy** to generate your live public shareable URL.
