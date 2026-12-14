# Structure
```
public/assets/{products,banners,instagram,people,blog}/*.webp   (exported from Figma images/, resized)
figma-tools/        offline .fig parser (see README)
src/
  main.jsx App.jsx index.css
  routes/AppRoutes.jsx
  context/        CartContext (cart+wishlist+drawer), AuthContext (UI session only)
  services/       api.js (axios), tokenStorage.js, authService.js, productService.js, mockData.js
  hooks/useForm.js   utils/validators.js
  components/layout/ Navbar Footer Layout CartDrawer
  components/ui/     Stars ProductCard Accordion Carousel Field
  components/common/ PageHeader
  pages/             Home Shop ProductDetail Cart Checkout Auth(SignIn/CreateAccount/ForgotPassword) Faqs Contact NotFound ComingSoon
```
