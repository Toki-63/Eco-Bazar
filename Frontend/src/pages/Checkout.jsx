import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader.jsx';
import Field from '../components/ui/Field.jsx';
import useForm from '../hooks/useForm.js';
import { isEmail, required } from '../utils/validators.js';
import { useCart } from '../context/CartContext.jsx';

// ASSUMED API: POST /orders {customer, items, paymentMethod} -> { orderId }.  Mock only – no payment is processed.
const placeOrder = async () => { await new Promise((r) => setTimeout(r, 900)); return { message: 'Order placed (demo – nothing was sent to a server).' }; };
export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const f = useForm({ first: '', last: '', email: '', phone: '', address: '', pay: 'cod' }, (v) => {
    const e = {}; ['first', 'last', 'address'].forEach((k) => required(v[k]) && (e[k] = 'Required')); if (!isEmail(v.email)) e.email = 'Enter a valid email'; if (required(v.phone)) e.phone = 'Required'; return e;
  }, async (v) => { const r = await placeOrder(v); clear(); return r; });
  if (f.status === 'success') return <div className="container py-24 text-center" role="status"><h1 className="text-h5 font-semibold text-primary">Thank you!</h1><p className="mt-2 text-gray-500">{f.message}</p><Link to="/shop" className="btn btn-primary mt-6">Continue shopping</Link></div>;
  return (
    <>
      <PageHeader trail={[['Shopping Cart', '/cart'], ['Checkout']]} />
      <form onSubmit={f.handleSubmit} noValidate className="container grid gap-8 py-10 lg:grid-cols-[1fr_424px]">
        <div><h1 className="mb-4 text-xl2 font-medium">Billing Information</h1>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="First name" name="first" value={f.values.first} onChange={f.onChange} error={f.errors.first} /><Field label="Last name" name="last" value={f.values.last} onChange={f.onChange} error={f.errors.last} />
            <Field label="Email" name="email" type="email" value={f.values.email} onChange={f.onChange} error={f.errors.email} /><Field label="Phone" name="phone" type="tel" value={f.values.phone} onChange={f.onChange} error={f.errors.phone} /></div>
          <div className="mt-4"><Field label="Street address" name="address" value={f.values.address} onChange={f.onChange} error={f.errors.address} /></div></div>
        <aside className="h-fit rounded-lg border border-gray-100 p-6"><h2 className="mb-4 text-xl2 font-medium">Order Summary</h2>
          {items.length === 0 ? <p className="text-gray-500">Your cart is empty. <Link to="/shop" className="text-primary">Shop now</Link></p> : <ul className="divide-y divide-gray-100">{items.map((i) => <li key={i.id} className="flex justify-between py-2 text-sm2"><span>{i.name} x{i.qty}</span><b>${(i.price * i.qty).toFixed(2)}</b></li>)}</ul>}
          <p className="mt-3 flex justify-between text-lg2 font-medium"><span>Total</span>${subtotal.toFixed(2)}</p>
          <fieldset className="mt-4"><legend className="mb-2 font-medium">Payment Method</legend>{[['cod', 'Cash on Delivery'], ['paypal', 'Paypal'], ['card', 'Amazon Pay']].map(([v, t]) => <label key={v} className="flex items-center gap-2 py-1 text-sm2"><input type="radio" name="pay" value={v} checked={f.values.pay === v} onChange={f.onChange} className="accent-primary" />{t}</label>)}</fieldset>
          {f.status === 'error' && <p role="alert" className="mt-3 text-sm2 text-error">{f.message}</p>}
          <button disabled={!items.length || f.status === 'loading'} className="btn btn-primary mt-4 w-full">{f.status === 'loading' ? 'Placing order…' : 'Place Order'}</button></aside>
      </form>
    </>
  );
}
