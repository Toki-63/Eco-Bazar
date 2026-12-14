import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ui/ProductCard.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import { productService } from '../services/productService.js';

const PER = 9;
export default function Shop() {
  const [sp, setSp] = useSearchParams(); const [all, setAll] = useState(null); const [err, setErr] = useState('');
  const [cat, setCat] = useState(''); const [sort, setSort] = useState('latest'); const [max, setMax] = useState(40); const [page, setPage] = useState(1);
  const search = sp.get('search') || '';
  useEffect(() => { productService.list().then(setAll).catch((e) => setErr(e.message)); }, []);
  useEffect(() => setPage(1), [search, cat, sort, max]);
  const list = useMemo(() => {
    let l = (all || []).filter((p) => (!cat || p.category === cat) && p.price <= max && (!search || `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase())));
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price); if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price); if (sort === 'rating') l = [...l].sort((a, b) => b.rating - a.rating);
    return l;
  }, [all, cat, sort, max, search]);
  const pages = Math.max(1, Math.ceil(list.length / PER));
  return (
    <>
      <PageHeader trail={[['Shop', '/shop'], ['Products']]} />
      <div className="container grid gap-8 py-10 lg:grid-cols-[280px_1fr]">
        <aside aria-label="Filters" className="space-y-8">
          <div><h2 className="mb-3 text-lg2 font-medium">All Categories</h2>
            {['', 'Fresh Fruit', 'Fresh Vegetables'].map((c) => <label key={c} className="flex cursor-pointer items-center gap-2 py-1.5 text-sm2"><input type="radio" name="cat" checked={cat === c} onChange={() => setCat(c)} className="accent-primary" />{c || 'All'}</label>)}</div>
          <div><h2 className="mb-3 text-lg2 font-medium">Price</h2><input type="range" min="5" max="40" value={max} onChange={(e) => setMax(+e.target.value)} className="w-full accent-primary" aria-label="Maximum price" /><p className="text-sm2 text-gray-500">Up to <b className="text-gray-900">${max}</b></p></div>
          {(search || cat || max < 40) && <button className="btn btn-soft w-full" onClick={() => { setSp({}); setCat(''); setMax(40); }}>Clear filters</button>}
        </aside>
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><label className="text-sm2 text-gray-500">Sort by: <select value={sort} onChange={(e) => setSort(e.target.value)} className="ml-2 rounded border border-gray-100 px-3 py-2 text-gray-900">
            <option value="latest">Latest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Rating</option></select></label>
            <p className="text-sm2" role="status"><b>{list.length}</b> Results Found{search && <> for “{search}”</>}</p></div>
          {err ? <p role="alert" className="text-error">{err}</p> : !all ? <p role="status" className="py-16 text-center text-gray-500">Loading…</p> : list.length === 0 ? <p className="py-16 text-center text-gray-500">No products match your filters.</p> :
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{list.slice((page - 1) * PER, page * PER).map((p) => <ProductCard key={p.id} product={p} />)}</div>}
          {pages > 1 && <nav aria-label="Pagination" className="mt-10 flex justify-center gap-2">{Array.from({ length: pages }, (_, i) => <button key={i} onClick={() => setPage(i + 1)} aria-current={page === i + 1 ? 'page' : undefined} className={`h-10 w-10 rounded-full ${page === i + 1 ? 'bg-primary text-white' : 'hover:bg-gray-50'}`}>{i + 1}</button>)}</nav>}
        </section>
      </div>
    </>
  );
}
