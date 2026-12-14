import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X, MapPin, Phone, ChevronDown } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const links = [['Home', '/'], ['Shop', '/shop'], ['Blog', '/blog'], ['About Us', '/about'], ['Contact Us', '/contact']];
const pages = [['FAQs', '/faqs'], ['Sign In', '/sign-in'], ['Create Account', '/create-account'], ['Dashboard', '/dashboard'], ['404 Page', '/404']];
export const Logo = ({ light }) => (
  <Link to="/" className="flex items-center gap-2 text-h5 font-semibold" aria-label="Ecobazar home">
    <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-white" aria-hidden>🌿</span>
    <span className={light ? 'text-white' : 'text-gray-900'}>Ecobazar</span>
  </Link>
);

export default function Navbar() {
  const [menu, setMenu] = useState(false); const [dd, setDd] = useState(false); const [q, setQ] = useState('');
  const { count, subtotal, wishlist, openDrawer } = useCart(); const { user, logout } = useAuth(); const nav = useNavigate();
  const search = (e) => { e.preventDefault(); nav(`/shop?search=${encodeURIComponent(q)}`); setMenu(false); };
  const cls = ({ isActive }) => `py-4 text-sm2 transition-colors hover:text-white ${isActive ? 'text-white' : 'text-gray-300'}`;
  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="hidden border-b border-gray-100 py-3 text-tiny text-gray-500 md:block">
        <div className="container flex justify-between">
          <span className="flex items-center gap-2"><MapPin size={14} /> Store Location: Lincoln – 344, Illinois, Chicago, USA</span>
          <span className="flex items-center gap-4">
            <span>Eng ▾</span><span>USD ▾</span>
            {user ? <button onClick={logout} className="hover:text-primary">Sign Out ({user.name})</button> : <><Link to="/sign-in" className="hover:text-primary">Sign In</Link><span>/</span><Link to="/create-account" className="hover:text-primary">Sign Up</Link></>}
          </span>
        </div>
      </div>
      <div className="container flex items-center justify-between gap-4 py-5 md:py-[27px]">
        <Logo />
        <form onSubmit={search} role="search" className="hidden max-w-[500px] flex-1 items-center overflow-hidden rounded-md border border-gray-100 md:flex">
          <Search size={18} className="ml-4 text-gray-400" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" placeholder="Search" className="flex-1 px-3 py-3 text-sm2 outline-none" />
          <button className="bg-primary px-6 py-3 text-sm2 font-semibold text-white hover:bg-primary-dark">Search</button>
        </form>
        <div className="flex items-center gap-4">
          <Link to="/shop" aria-label={`Wishlist (${wishlist.length})`} className="relative hidden sm:block"><Heart />{wishlist.length > 0 && <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-primary text-[10px] text-white">{wishlist.length}</span>}</Link>
          <button onClick={openDrawer} className="flex items-center gap-3" aria-label={`Open cart, ${count} items`}>
            <span className="relative"><ShoppingBag size={28} />{count > 0 && <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-primary text-tiny text-white">{count}</span>}</span>
            <span className="hidden text-left text-tiny text-gray-500 sm:block">Shopping cart<br /><b className="text-sm2 text-gray-900">${subtotal.toFixed(2)}</b></span>
          </button>
          <button className="md:hidden" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Toggle menu">{menu ? <X /> : <Menu />}</button>
        </div>
      </div>
      <nav className="hidden bg-gray-900 md:block" aria-label="Main">
        <div className="container flex items-center justify-between">
          <ul className="flex items-center gap-8">
            {links.map(([t, to]) => <li key={to}><NavLink end={to === '/'} to={to} className={cls}>{t}</NavLink></li>)}
            <li className="relative" onMouseEnter={() => setDd(true)} onMouseLeave={() => setDd(false)}>
              <button className="flex items-center gap-1 py-4 text-sm2 text-gray-300 hover:text-white" aria-expanded={dd} onClick={() => setDd(!dd)} onKeyDown={(e) => e.key === 'Escape' && setDd(false)}>Pages <ChevronDown size={14} /></button>
              {dd && <ul className="absolute left-0 top-full w-48 rounded-b-md bg-white py-2 shadow-lg">{pages.map(([t, to]) => <li key={to}><Link to={to} onClick={() => setDd(false)} className="block px-4 py-2 text-sm2 hover:bg-gray-50 hover:text-primary">{t}</Link></li>)}</ul>}
            </li>
          </ul>
          <a href="tel:+2195550114" className="flex items-center gap-2 text-sm2 text-gray-300"><Phone size={16} /> (219) 555-0114</a>
        </div>
      </nav>
      {menu && (
        <div className="border-t border-gray-100 bg-white p-4 md:hidden">
          <form onSubmit={search} role="search" className="mb-4 flex overflow-hidden rounded-md border border-gray-100">
            <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" placeholder="Search" className="flex-1 px-3 py-3 text-sm2 outline-none" />
            <button className="bg-primary px-4 text-white" aria-label="Search"><Search size={18} /></button>
          </form>
          <ul className="grid gap-1">{[...links, ...pages].map(([t, to]) => <li key={to}><Link to={to} onClick={() => setMenu(false)} className="block rounded px-3 py-2.5 hover:bg-gray-50 hover:text-primary">{t}</Link></li>)}</ul>
        </div>
      )}
    </header>
  );
}
