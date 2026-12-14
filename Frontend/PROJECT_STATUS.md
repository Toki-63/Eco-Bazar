# PROJECT STATUS — Ecobazar React frontend
**Overall: ~43% (foundation + 15 working page routes).** Frontend only; user builds Node/Express/MongoDB backend.

## Figma inspection
- Source: supplied `.fig` archive in the repository root (about 120 MB). Parsed offline to inspect the Home frame, its banner geometry, text, and original promo image assets.
- Pages: Info, Internal Only Canvas (tokens), Style Guide, **Website (28 frames, 1920px desktop only)**, Main Components.
- Analysed: design tokens, type scale, frame list/sizes, homepage section list, all image assets (identified ~50 by eye).
- NOT yet analysed in detail: per-frame text/layout beyond the Home hero (instances resolve via Main Components SYMBOLs), tablet/mobile (Figma has desktop frames only → responsive is inferred).

## Done / In progress / Remaining
See COMPLETED_FEATURES.md, PENDING_TASKS.md.
**Currently working on:** Figma matching. The Home hero and About, Blog List, Single Blog, and Dashboard page structures are implemented. The new pages have production-build, browser-route, responsive-overflow, image-load, and key-interaction checks; exact visual comparison against all frame details remains.

## Key technical decisions
- Tailwind v3 + Vite 5 + React 18 + React Router 6 + Axios + lucide-react (JavaScript).
- Tokens live in `tailwind.config.js` (extracted from Figma). Fonts via Google Fonts: Poppins (+Dancing Script as fallback for Segoe Script).
- All data via `src/services/*` with `USE_MOCK = true` flags; API contracts documented in each service file header.
- Cart/wishlist are in-memory React context (no persistence). Tokens via `tokenStorage.js`.

## Verification honesty
- `npm install` and `npm run build` have been run successfully. About, Blog, Single Blog, and Dashboard were checked in the browser at desktop and 390px mobile widths; no horizontal overflow or broken page images. Blog filtering/comment submission and dashboard editing/order-history navigation were exercised.
- Full-site visual parity, remaining pages/sections, and responsive behavior beyond the checked pages remain UNVERIFIED.
