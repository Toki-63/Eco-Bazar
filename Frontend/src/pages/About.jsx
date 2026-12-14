import { ArrowRight, Check, Headphones, Heart, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader.jsx';

const benefits = [
  ['100% Organic food', '100% healthy & Fresh food.', Leaf],
  ['Great Support 24/7', 'Instant access to Contact', Headphones],
  ['100% Secure Payment', 'We ensure your money is safe', ShieldCheck],
];

const team = [
  ['Robert Fox', 'Founder & CEO', '/assets/about/about-team.jpg'],
  ['Jane Cooper', 'Worker', '/assets/people/person-1.webp'],
  ['Eleanor Pena', 'Worker', '/assets/people/person-2.webp'],
  ['Cody Fisher', 'Security Guard', '/assets/people/person-3.webp'],
];

const testimonials = [
  'Pellentesque a ante vulputate leo porttitor luctus sed eget eros. Nulla et rhoncus neque. Duis non diam eget est luctus tincidunt a a mi.',
  'Proin sed quam nec risus tincidunt interdum. Integer feugiat suscipit mi, sed tristique lorem mattis a.',
  'Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt.',
];

function BenefitList() {
  return <ul className="mt-7 grid gap-4 sm:grid-cols-2">{[
    'Sed in metus pellentesque.',
    'Fusce et ex commodo, aliquam nulla efficitur, tempus lorem.',
    'Maecenas ut nunc fringilla erat varius.',
  ].map((text) => <li key={text} className="flex items-start gap-2 text-sm2 text-gray-700"><Check size={18} className="mt-0.5 shrink-0 text-primary" />{text}</li>)}</ul>;
}

export default function About() {
  return (
    <>
      <PageHeader trail={[[ 'About Us' ]]} />
      <section className="container grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-20">
        <div>
          <p className="mb-3 text-sm2 font-medium uppercase tracking-[0.18em] text-primary">About Ecobazar</p>
          <h1 className="max-w-xl text-h4 font-semibold leading-tight md:text-h2">100% Trusted Organic Food Store</h1>
          <p className="mt-5 max-w-xl text-gray-500">Morbi porttitor ligula in nunc varius sagittis. Proin dui nisi, laoreet ut tempor ac, cursus vitae eros. Cras quis ultricies elit. Proin ac lectus arcu. Maecenas aliquet vel tellus at accumsan. Donec a eros non massa vulputate ornare. Vivamus ornare commodo ante, at commodo felis congue vitae.</p>
          <BenefitList />
          <Link to="/shop" className="btn btn-primary mt-8">Shop Now <ArrowRight size={18} /></Link>
        </div>
        <img src="/assets/about/about-hero.jpg" alt="A local farmer holding a basket of freshly picked vegetables" className="w-full rounded-xl object-cover" />
      </section>

      <section className="bg-gray-50">
        <div className="container grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-20">
          <img src="/assets/about/about-story.png" alt="Our farmer proudly presenting a basket of fresh produce" className="mx-auto max-h-[560px] w-full object-contain" />
          <div>
            <p className="mb-3 text-sm2 font-medium uppercase tracking-[0.18em] text-primary">About us</p>
            <h2 className="text-h4 font-semibold leading-tight md:text-h2">100% Trusted Organic Food Store</h2>
            <p className="mt-5 text-gray-500">Pellentesque a ante vulputate leo porttitor luctus sed eget eros. Nulla et rhoncus neque. Duis non diam eget est luctus tincidunt a a mi. Nulla eu eros consequat tortor tincidunt feugiat.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {benefits.map(([title, detail, Icon]) => <div key={title} className="flex gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><Icon size={21} /></span><div><h3 className="font-medium">{title}</h3><p className="mt-1 text-sm2 text-gray-500">{detail}</p></div></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="container grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-20">
        <div className="order-2 md:order-1">
          <h2 className="text-h4 font-semibold leading-tight md:text-h2">We Delivered, You Enjoy Your Order.</h2>
          <p className="mt-5 text-gray-500">Ut suscipit egestas suscipit. Sed posuere pellentesque nunc, ultrices consectetur velit dapibus eu. Mauris sollicitudin dignissim diam, ac mattis eros accumsan rhoncus. Curabitur auctor bibendum nunc eget elementum.</p>
          <BenefitList />
          <Link to="/shop" className="btn btn-primary mt-8">Shop Now <ArrowRight size={18} /></Link>
        </div>
        <img src="/assets/about/about-delivery.png" alt="A delivery team member bringing fresh groceries to a customer" className="order-1 mx-auto max-h-[520px] w-full object-contain md:order-2" />
      </section>

      <section className="bg-gray-50 py-12 md:py-16">
        <div className="container">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-h4 font-semibold md:text-h2">Our Awesome Team</h2>
            <p className="mt-3 text-gray-500">Pellentesque a ante vulputate leo porttitor luctus sed eget eros. Nulla et rhoncus neque. Duis non diam eget est luctus tincidunt a a mi.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map(([name, role, image]) => <article key={name} className="overflow-hidden rounded-lg bg-white shadow-sm">
              <img src={image} alt={name} className="h-64 w-full object-cover object-top" />
              <div className="p-5"><h3 className="text-lg2 font-medium">{name}</h3><p className="mt-1 text-sm2 text-gray-500">{role}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="mb-2 text-sm2 font-medium uppercase tracking-[0.18em] text-primary">Testimonials</p>
          <h2 className="text-h4 font-semibold md:text-h2">Client Testimonial</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((quote, index) => <figure key={quote} className="rounded-lg border border-gray-100 p-6 shadow-sm">
            <Heart size={22} className="mb-4 fill-primary text-primary" aria-hidden="true" />
            <blockquote className="text-sm2 leading-6 text-gray-600">{quote}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <img src="/assets/about/about-review-avatar.jpg" alt="" className="h-11 w-11 rounded-full object-cover" />
              <span><span className="block font-medium">{['Robert Fox', 'Dianne Russell', 'Eleanor Pena'][index]}</span><span className="text-sm2 text-gray-500">Customer</span></span>
            </figcaption>
          </figure>)}
        </div>
      </section>

      <section className="border-t border-gray-100 py-10">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['100% Organic Food', '100% healthy & Fresh food.', Leaf],
            ['Free Shipping', 'Free shipping with discount', Truck],
            ['Customer Feedback', 'Our happy customer', Heart],
          ].map(([title, detail, Icon]) => <div key={title} className="flex items-center justify-center gap-3 py-3 text-center">
            <Icon size={26} className="text-primary" /><span><span className="block font-medium">{title}</span><span className="text-sm2 text-gray-500">{detail}</span></span>
          </div>)}
        </div>
      </section>
    </>
  );
}
