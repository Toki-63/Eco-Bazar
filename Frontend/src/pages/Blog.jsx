import { useMemo, useState } from 'react';
import { CalendarDays, ChevronRight, MessageCircle, Search, UserRound } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader.jsx';

export const blogPosts = [
  { slug: 'organic-food-guide', title: 'Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.', image: '/assets/blog/blog-card-1.jpg', category: 'Food', date: '18 Nov, 2021', author: 'Admin', comments: 65, excerpt: 'Pellentesque a ante vulputate leo porttitor luctus sed eget eros. Nulla et rhoncus neque. Duis non diam eget est luctus tincidunt a a mi.' },
  { slug: 'fresh-market', title: 'Donec mattis arcu faucibus suscipit viverra. Vivamus nisi nibh.', image: '/assets/blog/blog-card-2.jpg', category: 'Food', date: '18 Nov, 2021', author: 'Admin', comments: 42, excerpt: 'Fresh seasonal produce, thoughtfully grown and delivered from our local farms straight to your table.' },
  { slug: 'healthy-shopping', title: 'Quisque posuere tempus rutrum. Integer velit ex.', image: '/assets/blog/blog-card-3.jpg', category: 'Cooking', date: '18 Nov, 2021', author: 'Admin', comments: 38, excerpt: 'A few simple choices can make your weekly shop fresher, healthier, and more sustainable.' },
  { slug: 'seasonal-vegetables', title: 'How to make the most of this season’s fresh vegetables.', image: '/assets/blog/blog-card-4.jpg', category: 'Vegetables', date: '18 Nov, 2021', author: 'Admin', comments: 27, excerpt: 'Discover easy ways to choose, store, and enjoy produce at its very best.' },
  { slug: 'good-food-good-life', title: 'The little things that make every meal more memorable.', image: '/assets/blog/blog-card-default.jpg', category: 'Food', date: '18 Nov, 2021', author: 'Admin', comments: 19, excerpt: 'From a visit to the market to the first bite, good food brings people together.' },
  { slug: 'farm-to-table', title: 'Meet the growers bringing fresh food to your neighborhood.', image: '/assets/about/about-hero.jpg', category: 'Organic', date: '18 Nov, 2021', author: 'Admin', comments: 14, excerpt: 'Get to know the people behind our produce and the care they bring to every harvest.' },
];

const categories = [['Fresh Fruit', 134], ['Vegetables', 150], ['Cooking', 54], ['Snacks', 47], ['Beverages', 43], ['Beauty & Health', 38], ['Bread & Bakery', 15]];
const tags = ['Healthy', 'Low fat', 'Vegetarian', 'Bread', 'Kid foods', 'Vitamins', 'Snacks', 'Tiffin', 'Meat', 'Launch'];
const gallery = Array.from({ length: 8 }, (_, index) => `/assets/blog/blog-gallery-${index + 1}.jpg`);
const recent = [
  ['/assets/blog/blog-recent-1.jpg', 'Curabitur porttitor orci eget neque accumsan.', 'Apr 25, 2021'],
  ['/assets/blog/blog-card-2.jpg', 'Donec mattis arcu faucibus suscipit viverra.', 'Apr 25, 2021'],
  ['/assets/blog/blog-recent-3.jpg', 'Quisque posuere tempus rutrum. Integer velit ex.', 'Apr 25, 2021'],
];

function Sidebar({ search, setSearch, category, setCategory }) {
  return <aside className="grid content-start gap-7">
    <form onSubmit={(event) => event.preventDefault()} className="relative">
      <label htmlFor="blog-search" className="sr-only">Search articles</label>
      <input id="blog-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search..." className="field pr-11" />
      <Search size={19} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" aria-hidden="true" />
    </form>
    <section><h2 className="mb-4 text-xl2 font-medium">Top Categories</h2>
      <ul className="grid gap-3">{categories.map(([name, count]) => <li key={name}><button type="button" onClick={() => setCategory(category === name ? '' : name)} aria-pressed={category === name} className={`flex w-full justify-between text-left text-sm2 ${category === name ? 'font-medium text-primary' : 'text-gray-600 hover:text-primary'}`}><span>{name}</span><span>({count})</span></button></li>)}</ul>
    </section>
    <section><h2 className="mb-4 text-xl2 font-medium">Popular Tag</h2><div className="flex flex-wrap gap-2">{tags.map((tag) => <button key={tag} type="button" onClick={() => { setSearch(tag === 'Healthy' ? 'healthy' : tag); setCategory(''); }} className="rounded-full bg-gray-50 px-3 py-2 text-sm2 text-gray-700 hover:bg-primary hover:text-white">{tag}</button>)}</div></section>
    <section><h2 className="mb-4 text-xl2 font-medium">Our Gallery</h2><div className="grid grid-cols-4 gap-2">{gallery.map((image, index) => <img key={image} src={image} alt={`Fresh produce gallery ${index + 1}`} loading="lazy" className="aspect-square w-full rounded object-cover" />)}</div></section>
    <section><h2 className="mb-4 text-xl2 font-medium">Recently Added</h2><ul className="grid gap-4">{recent.map(([image, title, date]) => <li key={title} className="flex gap-3"><img src={image} alt="" className="h-20 w-20 shrink-0 rounded object-cover" /><div><p className="text-sm2 font-medium leading-5">{title}</p><p className="mt-2 text-tiny text-gray-500">{date}</p></div></li>)}</ul></section>
  </aside>;
}

function BlogCard({ post }) {
  return <article className="overflow-hidden rounded-lg border border-gray-100 transition-shadow hover:shadow-hover">
    <Link to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`} className="block overflow-hidden">
      <img src={post.image} alt="" className="aspect-[424/324] w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
    </Link>
    <div className="p-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-tiny text-gray-500">
        <span className="text-primary">{post.category}</span><span className="inline-flex items-center gap-1"><UserRound size={14} />By {post.author}</span><span className="inline-flex items-center gap-1"><MessageCircle size={14} />{post.comments} Comments</span>
      </div>
      <h2 className="mt-3 text-lg2 font-medium leading-6"><Link to={`/blog/${post.slug}`} className="hover:text-primary">{post.title}</Link></h2>
      <p className="mt-2 line-clamp-2 text-sm2 text-gray-500">{post.excerpt}</p>
      <Link to={`/blog/${post.slug}`} className="mt-4 inline-flex items-center gap-2 font-medium text-primary hover:text-primary-dark">Read More <ChevronRight size={18} /></Link>
    </div>
  </article>;
}

export default function Blog() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const filtered = useMemo(() => blogPosts.filter((post) => {
    const matchesText = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(search.trim().toLowerCase());
    return matchesText && (!category || post.category.toLowerCase() === category.toLowerCase());
  }), [search, category]);

  return <>
    <PageHeader trail={[[ 'Blog' ]]} />
    <div className="container grid gap-10 py-10 lg:grid-cols-[minmax(0,872px)_minmax(300px,424px)] lg:gap-12">
      <section aria-label="Blog articles">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-h5 font-semibold">Latest News</h1>
          <p className="text-sm2 text-gray-500">{filtered.length} {filtered.length === 1 ? 'Article' : 'Articles'} Found</p>
        </div>
        {filtered.length ? <div className="grid gap-5 sm:grid-cols-2">{filtered.map((post) => <BlogCard key={post.slug} post={post} />)}</div> :
          <div className="rounded-lg border border-gray-100 px-5 py-12 text-center"><p className="text-gray-600">No articles match your search.</p><button type="button" onClick={() => { setSearch(''); setCategory(''); }} className="mt-3 font-medium text-primary">Clear filters</button></div>}
      </section>
      <Sidebar search={search} setSearch={setSearch} category={category} setCategory={setCategory} />
    </div>
    <div className="container pb-12 text-center text-sm2 text-gray-500"><CalendarDays size={15} className="mr-1 inline" aria-hidden="true" />New articles added regularly</div>
  </>;
}

export function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find((article) => article.slug === slug);
  const [comments, setComments] = useState([
    ['Annette Black', 'In a ligula vestibulum, at egestas justo.', 'Nov 20, 2021'],
    ['Devon Lane', 'Thanks for sharing these helpful tips!', 'Nov 19, 2021'],
  ]);
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');
  const submitComment = (event) => {
    event.preventDefault();
    if (!message.trim()) { setNotice('Please write a comment before posting.'); return; }
    setComments((current) => [['Guest', message.trim(), 'Just now'], ...current]);
    setMessage('');
    setNotice('Your comment has been added on this page.');
  };

  if (!post) return <><PageHeader trail={[[ 'Blog', '/blog' ], [ 'Article Not Found' ]]} /><div className="container py-16 text-center"><h1 className="text-h5 font-semibold">Article not found</h1><Link to="/blog" className="btn btn-primary mt-6">Back to Blog</Link></div></>;

  return <>
    <PageHeader trail={[[ 'Blog', '/blog' ], [ 'Single Blog' ]]} />
    <div className="container grid gap-10 py-10 lg:grid-cols-[minmax(0,872px)_minmax(300px,424px)] lg:gap-12">
      <article>
        <img src={post.image} alt="" className="mb-6 aspect-[872/500] w-full rounded-lg object-cover" />
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm2 text-gray-500"><span className="text-primary">{post.category}</span><span>By {post.author}</span><span>{post.comments} Comments</span><span>{post.date}</span></div>
        <h1 className="mt-4 text-h5 font-semibold leading-tight md:text-h4">{post.title}</h1>
        <p className="mt-5 leading-7 text-gray-600">{post.excerpt}</p>
        <p className="mt-4 leading-7 text-gray-600">Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum. Duis non diam eget est luctus tincidunt a a mi. Nulla eu eros consequat tortor tincidunt feugiat. Vivamus ornare commodo ante, at commodo felis congue vitae.</p>
        <img src="/assets/blog/blog-card-3.jpg" alt="Fresh strawberries ready to enjoy" className="my-7 max-h-[440px] w-full rounded-lg object-cover" loading="lazy" />
        <h2 className="mt-8 text-xl2 font-semibold">Fresh food, thoughtfully chosen</h2>
        <p className="mt-3 leading-7 text-gray-600">Choose produce that looks vibrant and feels fresh. Store it with care, and enjoy it while it is in season. Small everyday choices can make healthy meals easy and delicious.</p>
        <h2 className="mt-10 text-xl2 font-semibold">Comments</h2>
        <div className="mt-5 grid gap-5">{comments.map(([name, text, date], index) => <div key={`${name}-${date}-${index}`} className="border-b border-gray-100 pb-5"><div className="flex items-center justify-between gap-3"><p className="font-medium">{name}</p><time className="text-sm2 text-gray-500">{date}</time></div><p className="mt-2 text-sm2 leading-6 text-gray-600">{text}</p></div>)}</div>
        <form onSubmit={submitComment} className="mt-9">
          <label htmlFor="blog-comment" className="text-xl2 font-semibold">Leave a Comment</label>
          <textarea id="blog-comment" value={message} onChange={(event) => { setMessage(event.target.value); setNotice(''); }} rows={5} className="field mt-4 resize-y" placeholder="Write your comment here..." />
          {notice && <p role={notice.startsWith('Please') ? 'alert' : 'status'} className={`mt-2 text-sm2 ${notice.startsWith('Please') ? 'text-error' : 'text-success'}`}>{notice}</p>}
          <button type="submit" className="btn btn-primary mt-4">Post Comment</button>
        </form>
      </article>
      <Sidebar search="" setSearch={() => {}} category="" setCategory={() => {}} />
    </div>
  </>;
}
