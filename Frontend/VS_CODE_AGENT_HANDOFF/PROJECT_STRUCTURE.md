# Project Structure
```
AGENTS.md  NEXT_AGENT_PROMPT.txt  VS_CODE_AGENT_HANDOFF/ (this documentation)
package.json  vite.config.js  tailwind.config.js  postcss.config.js  index.html  .env.example  .gitignore
figma-tools/        offline .fig parser (figparse.py, tree.py, README.md)
public/assets/      products/ banners/ instagram/ people/ blog/  (.webp)
src/main.jsx        providers + router mount
src/App.jsx         renders routes
src/index.css       Tailwind layers + shared utility classes
src/routes/AppRoutes.jsx   all routes
src/context/        CartContext.jsx (cart, wishlist, drawer), AuthContext.jsx (UI session)
src/services/       api.js (axios), tokenStorage.js, authService.js, productService.js, mockData.js
src/hooks/useForm.js        src/utils/validators.js
src/components/layout/      Navbar, Footer, Layout, CartDrawer
src/components/ui/          Stars, ProductCard, Accordion, Carousel, Field
src/components/common/      PageHeader
src/pages/                  Home Shop ProductDetail Cart Checkout Auth Faqs Contact NotFound ComingSoon
src/styles/ src/hooks/ (empty dirs kept for planned use)
```
Root-level legacy handoff files (PROJECT_STATUS.md etc.) from the earlier backup are also kept.
