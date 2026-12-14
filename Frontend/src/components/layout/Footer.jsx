import { Link } from 'react-router-dom';
import { Logo } from './Navbar.jsx';
const cols = [
  ['My Account', [['My Account', '/dashboard'], ['Order History', '/dashboard'], ['Shopping Cart', '/cart'], ['Settings', '/dashboard']]],
  ['Helps', [['Contact', '/contact'], ['Faqs', '/faqs'], ['Terms & Condition', '/faqs'], ['Privacy Policy', '/faqs']]],
  ['Proxy', [['About', '/about'], ['Shop', '/shop'], ['Product', '/shop'], ['Track Order', '/dashboard']]],
  ['Categories', [['Fruit & Vegetables', '/shop'], ['Meat & Fish', '/shop'], ['Bread & Bakery', '/shop'], ['Beauty & Health', '/shop']]],
];
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="container grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_repeat(4,1fr)]">
        <div><Logo light /><p className="mt-4 text-sm2">Morbi cursus porttitor enim lobortis molestie. Duis gravida turpis dui, eget bibendum magna congue nec.</p>
          <p className="mt-4 text-sm2"><span className="border-b border-primary pb-0.5 text-white">(219) 555-0114</span> or <span className="border-b border-primary pb-0.5 text-white">Proxy@gmail.com</span></p></div>
        {cols.map(([h, ls]) => (
          <nav key={h} aria-label={h}><h3 className="mb-4 font-medium text-white">{h}</h3>
            <ul className="grid gap-2 text-sm2">{ls.map(([t, to]) => <li key={t}><Link to={to} className="hover:text-white">{t}</Link></li>)}</ul></nav>
        ))}
      </div>
      <div className="border-t border-gray-800 py-6 text-center text-sm2">Ecobazar eCommerce © 2021. All Rights Reserved</div>
    </footer>
  );
}
