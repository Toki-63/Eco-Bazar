import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Headphones, ShoppingBag, Package } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard.jsx';
import Stars from '../components/ui/Stars.jsx';
import { productService } from '../services/productService.js';

const features = [[Truck, 'Free Shipping', 'Free shipping on all your order'], [Headphones, 'Customer Support 24/7', 'Instant access to Support'], [ShoppingBag, '100% Secure Payment', 'We ensure your money is safe'], [Package, 'Money-Back Guarantee', '30 Days Money-Back Guarantee']];
const cats = [['Vegetables', 'chinese-cabbage'], ['Fresh Fruit', 'green-apple'], ['Cauliflower', 'cauliflower'], ['Tomato', 'tomato'], ['Mango', 'mango'], ['Green Pepper', 'green-pepper'], ['Cucumber', 'cucumber'], ['Strawberry', 'strawberry']];
const posts = [['Curabitur porttitor orci eget neque accumsan venenatis.', 'blog-1'], ['Nulla pellentesque maximus ligula, at bibendum risus.', 'blog-2'], ['Eget dictum diam ornare sed vel nunc tempor leo.', 'blog-3']];
const reviews = [['Robert Fox', 'person-1'], ['Dianne Russell', 'person-2'], ['Eleanor Pena', 'person-3']];

function Section({ title, link, children }) {
  return (<section className="container py-12"><div className="mb-8 flex items-center justify-between"><h2 className="text-h5 font-semibold">{title}</h2>
    {link && <Link to={link} className="flex items-center gap-2 text-primary hover:text-primary-dark">View All <ArrowRight size={16} /></Link>}</div>{children}</section>);
}

function HomeBanner() {
  return (
    <section aria-label="Featured banners" className="grid overflow-hidden rounded-lg lg:grid-cols-[2.0615fr_1fr] lg:gap-6">
      <div className="relative min-h-[480px] overflow-hidden bg-primary sm:min-h-[520px] lg:min-h-[600px]">
        <img src="/assets/banners/big.webp" alt="" className="absolute inset-0 h-full w-full object-fill" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        <div className="relative flex min-h-[480px] items-center p-8 sm:min-h-[520px] sm:p-12 lg:min-h-[600px] lg:px-[60px] lg:py-0">
          <div className="max-w-[596px]">
            <h1 className="text-[clamp(32px,3.8vw,48px)] font-semibold leading-[1.2] text-gray-900 lg:h-[116px] lg:w-[596px]">
              Fresh &amp; Healthy<br />Organic Food
            </h1>
            <div className="mt-7 flex items-center gap-[14px]">
              <span aria-hidden="true" className="h-[65px] w-0.5 shrink-0 bg-gray-300" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xl leading-[30px] text-gray-900">Sale up to</span>
                  <span className="bg-primary px-3 py-1 text-xl font-medium leading-[30px] text-white">30% OFF</span>
                </div>
                <p className="mt-2 text-sm2 text-gray-600">Free shipping on all your order.</p>
              </div>
            </div>
            <Link to="/shop" className="btn btn-primary mt-7 min-h-[51px] min-w-[191px]">
              Shop now <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 lg:gap-6">
        <article className="relative min-h-[240px] overflow-hidden rounded-lg bg-gray-50 lg:min-h-0">
          <img src="/assets/banners/hero-fruit.jpg" alt="" className="absolute inset-0 h-full w-full object-fill" />
          <div className="relative p-6 sm:p-8">
            <p className="text-sm2 font-medium leading-[14px]">Summer Sale</p>
            <p className="mt-2 text-[32px] font-semibold leading-[38px]">75% OFF</p>
            <h2 className="mt-3 max-w-[156px] text-sm2 font-semibold leading-[21px]">Only Fruit &amp; Vegetable</h2>
            <Link to="/shop" className="mt-6 inline-flex items-center gap-2 text-base font-medium leading-[19px] text-primary hover:text-primary-dark">
              Shop Now <ArrowRight size={16} />
            </Link>
          </div>
        </article>
        <article className="relative min-h-[240px] overflow-hidden rounded-lg bg-forest-900 text-white lg:min-h-0">
          <img src="/assets/banners/hero-leaves.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-forest-900/80" />
          <div className="relative flex min-h-[240px] flex-col items-center px-6 pt-12 text-center lg:min-h-0 lg:pt-[67px]">
            <p className="text-sm2 font-medium leading-[14px]">Best Deal</p>
            <h2 className="mt-3 text-[28px] font-semibold leading-[1.2] sm:text-[32px]">Special Products Deal of the Month</h2>
            <Link to="/shop" className="mt-7 inline-flex items-center gap-2 font-medium text-white hover:text-primary-bright">
              Shop Now <ArrowRight size={16} />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}

export default function Home() {
  const [products, setProducts] = useState(null);
  useEffect(() => { productService.list().then(setProducts); }, []);
  return (
    <>
      <div className="container max-w-[1352px] py-6"><HomeBanner /></div>
      <div className="container"><ul className="grid gap-px overflow-hidden rounded-lg border border-gray-100 bg-gray-100 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        {features.map(([Icon, t, s]) => <li key={t} className="flex items-center gap-4 bg-white p-6"><Icon className="text-primary" size={36} /><div><p className="font-medium">{t}</p><p className="text-sm2 text-gray-400">{s}</p></div></li>)}</ul></div>
      <Section title="Popular Categories" link="/shop"><ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {cats.map(([n, i]) => <li key={n}><Link to={`/shop?search=${encodeURIComponent(n)}`} className="group flex flex-col items-center gap-3 rounded-lg border border-gray-100 p-4 text-center transition hover:border-primary hover:shadow-hover">
          <img src={`/assets/products/${i}.webp`} alt="" className="h-24 w-24 object-contain transition group-hover:scale-105" /><span className="group-hover:text-primary">{n}</span></Link></li>)}</ul></Section>
      <Section title="Popular Products" link="/shop">
        {!products ? <p role="status" className="py-10 text-center text-gray-500">Loading products…</p> : <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">{products.slice(0, 10).map((p) => <ProductCard key={p.id} product={p} />)}</div>}</Section>
      <div className="container py-6"><div className="relative overflow-hidden rounded-xl bg-forest-900 p-8 text-white md:p-16">
        <img src="/assets/banners/discount.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="relative max-w-md"><p className="text-sm2 uppercase tracking-[3px] text-warning">Best deals</p><h2 className="mt-2 text-h4 font-semibold">Sale of the Month</h2>
          <Link to="/shop" className="btn btn-primary mt-6">Shop now <ArrowRight size={18} /></Link></div></div></div>
      <Section title="Latest News" link="/blog"><div className="grid gap-6 md:grid-cols-3">{posts.map(([t, i]) => (
        <article key={i} className="overflow-hidden rounded-lg border border-gray-100 shadow-sm transition hover:shadow-hover"><img src={`/assets/blog/${i}.webp`} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
          <div className="p-5"><h3 className="font-medium"><Link to="/blog" className="hover:text-primary">{t}</Link></h3><Link to="/blog" className="mt-3 inline-flex items-center gap-1 text-sm2 text-primary">Read More <ArrowRight size={14} /></Link></div></article>))}</div></Section>
      <section className="bg-gray-50 py-12"><div className="container"><h2 className="mb-8 text-center text-h5 font-semibold">Client Testimonials</h2><div className="grid gap-6 md:grid-cols-3">
        {reviews.map(([n, i]) => <figure key={n} className="rounded-lg bg-white p-6 shadow-sm"><Stars value={5} /><blockquote className="my-4 text-sm2 text-gray-500">“Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna.” (demo copy)</blockquote>
          <figcaption className="flex items-center gap-3"><img src={`/assets/people/${i}.webp`} alt="" className="h-12 w-12 rounded-full object-cover" /><span className="font-medium">{n}</span></figcaption></figure>)}</div></div></section>
      <section className="container py-12" aria-label="Instagram"><h2 className="mb-6 text-center text-h5 font-semibold">Follow us on Instagram</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <a key={n} href="https://instagram.com" target="_blank" rel="noreferrer" aria-label={`Instagram post ${n}`}><img src={`/assets/instagram/insta-${n}.webp`} alt="" loading="lazy" className="aspect-square w-full rounded-lg object-cover transition hover:opacity-80" /></a>)}</div></section>
    </>
  );
}
