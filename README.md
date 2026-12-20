# S.S.L Coaching — Website Demo

Modern, responsive pitch website for **S.S.L Coaching**, Moti Chowk, Khagaul, Patna, Bihar.

## Tech Stack
- **React + Vite**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**

## Central Configuration
All institute details (name, director, phone, WhatsApp verification flag, address, social links, and provisional badges) are managed in:
- `src/config/instituteConfig.js`

## Adding Owner Photographs
Place authentic, owner-approved photos inside `src/assets/photos/` and import them into:
- `src/data/galleryData.js`
- `src/data/facultyData.js`
- `src/data/achievementsData.js`

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment
```bash
npm run build
```
Push to GitHub and import the repository in **Vercel** (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`). `vercel.json` is already configured.
