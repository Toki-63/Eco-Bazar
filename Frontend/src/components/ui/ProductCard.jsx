import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import Stars from './Stars.jsx';
import { useCart } from '../../context/CartContext.jsx';

export default function ProductCard({ product: p }) {
  const { add, toggleWish, wishlist } = useCart();
  const wished = wishlist.includes(p.id);
  return (
    <article className="group relative flex flex-col border border-gray-100 bg-white transition hover:border-primary hover:shadow-hover">
      {p.badge && <span className="absolute left-3 top-3 z-10 rounded bg-error px-2.5 py-1 text-tiny text-white">{p.badge}</span>}
      <button onClick={() => toggleWish(p.id)} aria-pressed={wished} aria-label={`${wished ? 'Remove from' : 'Add to'} wishlist`}
        className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-gray-100 bg-white opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100">
        <Heart size={16} className={wished ? 'fill-error text-error' : 'text-gray-700'} />
      </button>
      <Link to={`/shop/${p.id}`} className="block aspect-square overflow-hidden p-4" aria-label={`View ${p.name}`}>
        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-contain transition group-hover:scale-105" />
      </Link>
      <div className="flex items-end justify-between gap-2 p-4 pt-0">
        <div>
          <Link to={`/shop/${p.id}`} className="text-sm2 text-gray-700 hover:text-primary">{p.name}</Link>
          <p className="font-medium">${p.price.toFixed(2)} {p.oldPrice && <s className="text-sm2 text-gray-400">${p.oldPrice.toFixed(2)}</s>}</p>
          <Stars value={p.rating} />
        </div>
        <button onClick={() => add(p)} aria-label={`Add ${p.name} to cart`}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gray-50 transition hover:bg-primary hover:text-white"><ShoppingBag size={18} /></button>
      </div>
    </article>
  );
}
