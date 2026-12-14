# Shree Mahakali Tours And Travels

Official business website for **Shree Mahakali Tours And Travels** (Ranip, Ahmedabad, Gujarat) — built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
```

The production build is output to `dist/`.

## Hosting on Hostinger via GitHub

- **Option A (Hostinger GitHub / Node-Vite App Integration):** Connect the `main` branch with build command `npm run build` and output directory `dist`.
- **Option B (Hostinger hPanel -> Advanced -> Git into `public_html`):** Every push to `main` automatically builds `dist/` via GitHub Actions and publishes ready-to-serve static files to the `hostinger-deploy` branch. Point Hostinger's Git tool to branch `hostinger-deploy`.
