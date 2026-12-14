import { Link } from 'react-router-dom';
import { X, Minus, Plus } from 'lucide-react';
import PageHeader from '../components/common/PageHeader.jsx';
import { useCart } from '../context/CartContext.jsx';
export default function Cart() {
  const { items, setQty, remove, subtotal, clear } = useCart();
  return (
    <>
      <PageHeader trail={[['Shopping Cart']]} />
      <div className="container py-10"><h1 className="mb-6 text-center text-h5 font-semibold">My Shopping Cart</h1>
        {items.length === 0 ? <div className="py-16 text-center"><p className="text-gray-500">Your cart is empty.</p><Link to="/shop" className="btn btn-primary mt-6">Return to shop</Link></div> : (
          <div className="grid gap-8 lg:grid-cols-[1fr_424px]">
            <div className="overflow-x-auto rounded-lg border border-gray-100"><table className="w-full min-w-[560px] text-sm2"><thead className="bg-gray-50 text-left text-tiny uppercase text-gray-500"><tr><th className="p-4">Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th><span className="sr-only">Remove</span></th></tr></thead>
              <tbody>{items.map((i) => <tr key={i.id} className="border-t border-gray-100"><td className="flex items-center gap-3 p-4"><img src={i.image} alt="" className="h-16 w-16 object-contain" /><Link to={`/shop/${i.id}`} className="hover:text-primary">{i.name}</Link></td><td>${i.price.toFixed(2)}</td>
                <td><div className="inline-flex items-center rounded-full border border-gray-100"><button aria-label={`Decrease ${i.name}`} className="p-2" onClick={() => setQty(i.id, i.qty - 1)}><Minus size={14} /></button><output className="w-6 text-center">{i.qty}</output><button aria-label={`Increase ${i.name}`} className="p-2" onClick={() => setQty(i.id, i.qty + 1)}><Plus size={14} /></button></div></td>
                <td className="font-medium">${(i.price * i.qty).toFixed(2)}</td><td><button aria-label={`Remove ${i.name}`} onClick={() => remove(i.id)} className="p-4 text-gray-400 hover:text-error"><X size={18} /></button></td></tr>)}</tbody></table>
              <div className="flex justify-between border-t border-gray-100 p-4"><Link to="/shop" className="btn btn-soft">Return to shop</Link><button onClick={clear} className="btn btn-soft">Clear cart</button></div></div>
            <aside className="h-fit rounded-lg border border-gray-100 p-6"><h2 className="mb-4 text-xl2 font-medium">Cart Total</h2>
              <p className="flex justify-between border-b border-gray-100 py-3"><span className="text-gray-500">Subtotal:</span>${subtotal.toFixed(2)}</p><p className="flex justify-between border-b border-gray-100 py-3"><span className="text-gray-500">Shipping:</span>Free</p>
              <p className="flex justify-between py-3 text-lg2 font-medium"><span>Total:</span>${subtotal.toFixed(2)}</p><Link to="/checkout" className="btn btn-primary w-full">Proceed to checkout</Link></aside>
          </div>)}
      </div>
    </>
  );
}
