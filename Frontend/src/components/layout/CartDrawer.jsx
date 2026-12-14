import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';

// Corresponds to Figma frame "13_Shopping_Card_Popup".
export default function CartDrawer() {
  const { drawer, closeDrawer, items, subtotal, remove, count } = useCart();
  useEffect(() => { const f = (e) => e.key === 'Escape' && closeDrawer(); if (drawer) document.addEventListener('keydown', f); return () => document.removeEventListener('keydown', f); }, [drawer, closeDrawer]);
  if (!drawer) return null;
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-black/40" onClick={closeDrawer} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between"><h2 className="text-xl2 font-medium">Shopping Cart ({count})</h2><button onClick={closeDrawer} aria-label="Close cart"><X /></button></div>
        {items.length === 0 ? <p className="my-auto text-center text-gray-500">Your cart is empty.</p> : (
          <ul className="flex-1 divide-y divide-gray-100 overflow-y-auto">
            {items.map((i) => (
              <li key={i.id} className="flex items-center gap-3 py-3">
                <img src={i.image} alt="" className="h-16 w-16 object-contain" />
                <div className="flex-1 text-sm2"><p>{i.name}</p><p className="text-gray-500">{i.qty} × <b className="text-gray-900">${i.price.toFixed(2)}</b></p></div>
                <button onClick={() => remove(i.id)} aria-label={`Remove ${i.name}`} className="text-gray-400 hover:text-error"><X size={18} /></button>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex justify-between font-medium"><span>{count} Product</span><span>${subtotal.toFixed(2)}</span></div>
        <Link to="/checkout" onClick={closeDrawer} className={`btn btn-primary mt-4 ${items.length ? '' : 'pointer-events-none opacity-60'}`}>Checkout</Link>
        <Link to="/cart" onClick={closeDrawer} className="btn btn-soft mt-2">Go To Cart</Link>
      </aside>
    </div>
  );
}
