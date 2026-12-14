# Prompt for the next Claude session (copy everything below)

---
You are continuing a **frontend-only** project: a React (Vite + Tailwind v3 + React Router + Axios, JavaScript) implementation of the Figma design "Ecobazar – Organic eCommerce Shop Website". I (the user) build the Node/Express/MongoDB backend myself — **never create backend code**. Keep API logic in `src/services/`, base URL from `import.meta.env.VITE_API_BASE_URL`, document assumed API contracts, never fake a backend.

**First, inspect before coding:** read `PROJECT_STATUS.md`, `PENDING_TASKS.md`, `ROUTES_AND_PAGES.md`, `DESIGN_SYSTEM.md`, `COMPONENTS.md`, `BUGS_AND_ISSUES.md`, `package.json` and `src/`. Do NOT rebuild finished work.

**Figma source:** the uploaded `.fig` file (Website page = 28 desktop frames at 1920px; tokens on "Internal Only Canvas"; components on "Main Components"). If you have no Figma MCP, use `figma-tools/README.md` to parse the .fig offline (needs Node 22 for zstd). Homepage sections are INSTANCES — read text/layout from their SYMBOLs on Main Components. Images in `images/` are named by hash; already-exported ones are in `public/assets/`.

**State:** Foundation + Home, Shop, Product Detail, Cart (+drawer), Checkout, Sign In, Create Account, Forgot Password, FAQs, Contact, 404 are written but were **never run in a browser** (previous sandbox had no network). 

**Do next, in order:**
1. `npm install`, `npm run dev`; fix runtime/console errors.
2. Screenshot Home, Shop, Product Detail at 1920/1440/768/390 and compare to the Figma frames; fix spacing, typography, images (verify hero/discount banner choice), replace demo copy with real Figma text, swap placeholder logo/icons for Figma SVGs.
3. Build the pages currently routed to `ComingSoon`: Blog list, Single blog, About, Dashboard, Order history, Order details, Settings; plus Newsletter popup, Quick View modal, product feedback tab, Home sections missing (Hot Deals, Featured Products, Company Logos), footer payment icons. Check frame " " (#14) — likely Wishlist.
4. Add responsive tablet/mobile (Figma has desktop only; infer & document breakpoints).
5. Keep `PROJECT_STATUS.md` updated; when ~20–25% of context remains, stop starting features and regenerate all handoff docs + `claude-session-backup.zip` (exclude node_modules, .env, caches) and verify it.

Rules: preserve existing architecture; reusable components; every visible control must work; no dead buttons; accessibility; do not claim visual match unless actually compared.
---
