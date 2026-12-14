# Remaining Tasks (priority order)
1. **Completed:** `npm install`, `npm run dev`, and `npm run build`; fixed the Layout effect cleanup crash and React Router future warnings. `package-lock.json` is generated but not committed.
2. **Partially completed:** Home hero matched to Figma `01_Homepage` at desktop; compare the remaining Home sections and Shop, Product Detail, Cart, Checkout, Auth, FAQs, Contact, and 404 at 1920/1440/1024/768/390; fix spacing, typography, and crops.
3. Replace placeholder copy (Home, FAQs, footer blurb, testimonials, blog titles) with real Figma text. Homepage sections are Figma INSTANCES: read the SYMBOLs on the "Main Components" page.
4. Replace emoji logo and lucide icons with original Figma SVGs; add footer payment icons (Symbols Method=Visa/Mastercard/Discover/ApplePay).
5. **Hero verified:** `banners/big.webp` matches the Figma main-banner image; the original Figma fruit and foliage promo images are in `public/assets/banners/hero-fruit.jpg` and `hero-leaves.jpg`. Verify the separate Home discount banner (`banners/discount.webp`).
6. **Completed:** Blog List (17), Single Blog (18), About (19), and Dashboard (23). Still routed to `ComingSoon`: Order History (24), Order Details (25), Settings (26).
7. Build Newsletter Popup (06), Quick View modal (09), Product feedback tab (12), real product gallery, Contact info cards/map (20).
8. Missing Home sections: Hot Deals, Featured Products, Company Logos, second banners.
9. Inspect unnamed frame " " (#14, probably Wishlist) and add a wishlist page; wishlist header link currently goes to /shop.
10. Homepage variants 02–05: decide with owner whether they become routes.
11. Reset Password and Email Verification screens only if present in Figma.
12. Responsive pass (Figma has desktop frames only: infer breakpoints and document them).
13. Product photos for meat/fish, bakery, beverages, snacks categories (not yet mapped from `images/`).
14. Accessibility: focus trap in CartDrawer, carousel/dropdown keyboard test, contrast check.
15. Extract exact shadow values (Hover/Blog/Line Shadow) from Figma.
