import { createContext, useContext, useMemo, useReducer } from 'react';
// Client-side cart + wishlist only (in memory). Persistence/sync belongs to the future backend.
const Ctx = createContext(null);
function reducer(s, a) {
  switch (a.type) {
    case 'add': {
      const ex = s.items.find((i) => i.id === a.p.id);
      return { ...s, items: ex ? s.items.map((i) => (i.id === a.p.id ? { ...i, qty: i.qty + (a.qty || 1) } : i)) : [...s.items, { ...a.p, qty: a.qty || 1 }] };
    }
    case 'qty': return { ...s, items: s.items.map((i) => (i.id === a.id ? { ...i, qty: Math.max(1, a.qty) } : i)) };
    case 'remove': return { ...s, items: s.items.filter((i) => i.id !== a.id) };
    case 'clear': return { ...s, items: [] };
    case 'wish': return { ...s, wishlist: s.wishlist.includes(a.id) ? s.wishlist.filter((x) => x !== a.id) : [...s.wishlist, a.id] };
    case 'drawer': return { ...s, drawer: a.open };
    default: return s;
  }
}
export function CartProvider({ children }) {
  const [s, d] = useReducer(reducer, { items: [], wishlist: [], drawer: false });
  const value = useMemo(() => ({
    ...s,
    count: s.items.reduce((n, i) => n + i.qty, 0),
    subtotal: s.items.reduce((n, i) => n + i.qty * i.price, 0),
    add: (p, qty) => { d({ type: 'add', p, qty }); d({ type: 'drawer', open: true }); },
    setQty: (id, qty) => d({ type: 'qty', id, qty }),
    remove: (id) => d({ type: 'remove', id }),
    clear: () => d({ type: 'clear' }),
    toggleWish: (id) => d({ type: 'wish', id }),
    openDrawer: () => d({ type: 'drawer', open: true }),
    closeDrawer: () => d({ type: 'drawer', open: false }),
  }), [s]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useCart = () => useContext(Ctx);
