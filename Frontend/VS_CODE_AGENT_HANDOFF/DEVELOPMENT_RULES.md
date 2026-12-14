# Development Rules
1. Frontend only: React + Vite + Tailwind + JavaScript. No backend code, models, middleware, backend deps, or fake servers.
2. Figma is the source of truth: do not redesign or invent sections. Never claim visual parity without comparing screenshots.
3. API code only in `src/services`; base URL from `import.meta.env.VITE_API_BASE_URL`; document assumed contracts; never present assumptions as confirmed.
4. Use design tokens from `tailwind.config.js`; avoid scattered magic values.
5. Reusable components in `components/`, page-specific code in `pages/`. No giant single components.
6. Every visible control must work: no dead buttons, no `href="#"`.
7. Accessibility: semantic landmarks, labels, focus styles, aria states, reduced motion.
8. Do not delete existing work without clear reason; preserve completed pages.
9. Keep these handoff docs updated after each milestone.
10. Never commit `.env` files or secrets.
