# Rudratek — Dynamic Job Board UI (React)

A responsive, single-page Job Board UI built with **React + Vite + Tailwind** (dark theme, gradients, subtle blur), featuring:

- Dummy jobs fetched from a mock API (`src/api/jobs.ts`)
- Filtering by **Type** and **Department**
- Job details in an accessible **modal** (Radix Dialog)
- Fully responsive layout (mobile → desktop)

## Local setup

1. Install dependencies:
   - `npm install`
2. Start dev server:
   - `npm run dev`

## Where things live

- Jobs data: `src/data/jobs.ts`
- Mock API: `src/api/jobs.ts`
- UI: `src/App.tsx`
- Components: `src/components/*`

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Build command: `npm run build`
4. Output directory: `dist`

