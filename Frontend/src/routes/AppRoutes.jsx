import { Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import Home from '../pages/Home.jsx';
import Shop from '../pages/Shop.jsx';
import ProductDetail from '../pages/ProductDetail.jsx';
import Cart from '../pages/Cart.jsx';
import Checkout from '../pages/Checkout.jsx';
import { SignIn, CreateAccount, ForgotPassword } from '../pages/Auth.jsx';
import Faqs from '../pages/Faqs.jsx';
import Contact from '../pages/Contact.jsx';
import About from '../pages/About.jsx';
import Blog, { BlogPostPage } from '../pages/Blog.jsx';
import Dashboard from '../pages/Dashboard.jsx';
import NotFound from '../pages/NotFound.jsx';
import ComingSoon from '../pages/ComingSoon.jsx';

// Figma frame -> route map lives in ROUTES_AND_PAGES.md
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:id" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="sign-in" element={<SignIn />} />
        <Route path="create-account" element={<CreateAccount />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="faqs" element={<Faqs />} />
        <Route path="contact" element={<Contact />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPostPage />} />
        <Route path="about" element={<About />} />
        <Route path="dashboard" element={<Dashboard />} />
        {['orders', 'orders/:id', 'settings'].map((p) => <Route key={p} path={p} element={<ComingSoon />} />)}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
