# Project Overview
**Goal:** pixel-faithful, fully interactive React frontend for the Figma design "Ecobazar – Organic eCommerce Shop Website" (28 desktop frames at 1920px).
**Boundary:** frontend only. The owner builds the backend (Node.js + Express + MongoDB) independently. Never add backend code, models, routes, middleware or backend dependencies.
**Stack:** React 18, Vite 5, Tailwind CSS 3.4, React Router DOM 6, Axios, lucide-react, JavaScript (no TypeScript).
**Architecture:** pages in `src/pages`, reusable UI in `src/components/{layout,ui,common}`, global state in `src/context` (cart/wishlist, auth UI state), all network code isolated in `src/services` behind `USE_MOCK` flags, design tokens in `tailwind.config.js`, form logic in `src/hooks/useForm.js`.
**Figma source:** the owner's `.fig` file (not inside this zip, 125 MB). `figma-tools/` can re-parse it offline. Exported assets already live in `public/assets/`.
