import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import PageHeader from '../components/common/PageHeader.jsx';
import Stars from '../components/ui/Stars.jsx';
import ProductCard from '../components/ui/ProductCard.jsx';
import { productService } from '../services/productService.js';
import { products } from '../services/mockData.js';
import { useCart } from '../context/CartContext.jsx';
import NotFound from './NotFound.jsx';

const tabs = ['Descriptions', 'Additional Information', 'Customer Feedback'];
export default function ProductDetail() {
  const { id } = useParams(); const { add, toggleWish, wishlist } = useCart();
  const [p, setP] = useState(null); const [err, setErr] = useState(null); const [qty, setQty] = useState(1); const [tab, setTab] = useState(0); const [thumb, setThumb] = useState(0);
  useEffect(() => { setP(null); setErr(null); setQty(1); productService.get(id).then(setP).catch(setErr); }, [id]);
  if (err) return <NotFound />;
  if (!p) return <p role="status" className="py-32 text-center text-gray-500">Loading…</p>;
  const imgs = [p.image, p.image, p.image, p.image]; // TODO: real gallery images come from the API
  return (
    <>
      <PageHeader trail={[['Shop', '/shop'], [p.category, '/shop'], [p.name]]} />
      <div className="container grid gap-10 py-10 lg:grid-cols-2">
        <div className="flex gap-4"><ul className="grid content-start gap-3">{imgs.map((s, i) => <li key={i}><button onClick={() => setThumb(i)} aria-label={`Image ${i + 1}`} aria-current={thumb === i} className={`block h-20 w-20 rounded border p-1 ${thumb === i ? 'border-primary' : 'border-gray-100'}`}><img src={s} alt="" className="h-full w-full object-contain" /></button></li>)}</ul>
          <div className="grid flex-1 place-items-center rounded-lg border border-gray-100 p-6"><img src={imgs[thumb]} alt={p.name} className="max-h-[420px] w-full object-contain" /></div></div>
        <div>
          <div className="flex items-center gap-3"><h1 className="text-h5 font-semibold">{p.name}</h1><span className="rounded bg-success/10 px-2 py-1 text-tiny text-success">{p.stock ? 'In Stock' : 'Out of stock'}</span></div>
          <div className="mt-2 flex items-center gap-2 text-sm2"><Stars value={p.rating} /><span className="text-gray-500">4 Review</span></div>
          <p className="mt-4 text-xxl font-medium text-primary">${p.price.toFixed(2)} {p.oldPrice && <s className="text-lg2 text-gray-400">${p.oldPrice.toFixed(2)}</s>}</p>
          <p className="mt-4 border-t border-gray-100 pt-4 text-sm2 text-gray-500">{p.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-gray-100"><button aria-label="Decrease quantity" className="p-3" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></button><output className="w-8 text-center" aria-live="polite">{qty}</output><button aria-label="Increase quantity" className="p-3" onClick={() => setQty(qty + 1)}><Plus size={16} /></button></div>
            <button className="btn btn-primary flex-1" onClick={() => add(p, qty)}>Add to Cart <ShoppingBag size={18} /></button>
            <button onClick={() => toggleWish(p.id)} aria-pressed={wishlist.includes(p.id)} aria-label="Toggle wishlist" className="grid h-12 w-12 place-items-center rounded-full bg-primary/10"><Heart size={18} className={wishlist.includes(p.id) ? 'fill-primary text-primary' : 'text-primary'} /></button></div>
          <p className="mt-6 text-sm2 text-gray-500">Category: <Link to="/shop" className="text-gray-900 hover:text-primary">{p.category}</Link></p>
        </div>
      </div>
      <section className="container pb-10"><div role="tablist" className="flex gap-6 border-b border-gray-100 overflow-x-auto">{tabs.map((t, i) => <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`whitespace-nowrap border-b-2 py-3 ${tab === i ? 'border-primary text-gray-900' : 'border-transparent text-gray-500'}`}>{t}</button>)}</div>
        <div role="tabpanel" className="py-6 text-sm2 text-gray-500">
          {tab === 0 && <p>{p.description} Sed commodo aliquam dui ac porta. Fusce ornare hendrerit augue ac dignissim. (demo copy)</p>}
          {tab === 1 && <dl className="grid max-w-md grid-cols-2 gap-2"><dt>Weight</dt><dd className="text-gray-900">03</dd><dt>Category</dt><dd className="text-gray-900">{p.category}</dd><dt>Type</dt><dd className="text-gray-900">Organic</dd></dl>}
          {tab === 2 && <p>No reviews yet. (Review list/form from Figma frame 12 is pending.)</p>}</div></section>
      <section className="container pb-16"><h2 className="mb-6 text-h5 font-semibold">Related Products</h2><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{products.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 4).map((x) => <ProductCard key={x.id} product={x} />)}</div></section>
    </>
  );
}
