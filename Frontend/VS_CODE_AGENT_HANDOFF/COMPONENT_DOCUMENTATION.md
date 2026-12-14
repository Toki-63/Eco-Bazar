# Components
- **Layout** (no props): skip link, Navbar, `<Outlet/>`, Footer, CartDrawer; scrolls to top on route change.
- **Navbar**: uses useCart/useAuth; search form navigates to `/shop?search=`; exports `Logo({light})`.
- **CartDrawer**: reads cart context; closes on Esc/overlay; links to /checkout and /cart. No focus trap yet.
- **Footer**: static link columns.
- **ProductCard({product})**: link to `/shop/:id`, add-to-cart, wishlist toggle (aria-pressed).
- **Stars({value,size})**, **Accordion({items:[[q,a]]})**, **Carousel({slides,interval,label})** (arrows, dots, swipe, autoplay paused on hover/focus), **Field({label,error,...input props})**, **PageHeader({trail:[[label,to]]})**.
- **useForm(initial, validate, onSubmit)** returns {values, errors, status('idle'|'loading'|'success'|'error'), message, onChange, handleSubmit}.
- **Contexts:** useCart() {items,count,subtotal,add(p,qty),setQty,remove,clear,toggleWish,wishlist,drawer,openDrawer,closeDrawer}; useAuth() {user,login,register,logout}.
Relationships: pages compose ui components and read contexts; only services touch the network layer.
