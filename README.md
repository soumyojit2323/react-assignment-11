# Northstar Order Analytics Dashboard

A responsive order-management analytics dashboard built with React, Vite, Material UI, and Recharts. The dashboard uses a realistic local sample dataset; date, category, and status filters update the KPI cards, trend chart, status chart, and recent orders together.

## Local development

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static host. `vercel.json` and `public/_redirects` provide SPA fallbacks for Vercel and Netlify. The generated `dist/` and installed dependencies are excluded from Git.
