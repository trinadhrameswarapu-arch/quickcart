import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { products } from './data.js';

const ShopContext = createContext(null);
const readStored = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readStored('qc-cart', {}));
  const [user, setUser] = useState(() => readStored('qc-user', null));
  const [orders, setOrders] = useState(() => readStored('qc-orders', []));
  const [coupon, setCoupon] = useState('');
  useEffect(() => localStorage.setItem('qc-cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('qc-user', JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem('qc-orders', JSON.stringify(orders)), [orders]);

  const items = Object.entries(cart).map(([id, quantity]) => {
    const item = products.find((entry) => entry.id === id);
    return item ? { ...item, quantity } : null;
  }).filter(Boolean);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= 499 ? 0 : 25;
  const discount = coupon === 'QUICK10' ? Math.min(Math.round(subtotal * 0.1), 100) : 0;
  const total = subtotal + (subtotal ? 5 + delivery : 0) - discount;
  const add = (id) => setCart((current) => ({ ...current, [id]: Math.min((current[id] || 0) + 1, 99) }));
  const change = (id, delta) => setCart((current) => {
    const next = { ...current };
    const quantity = (next[id] || 0) + delta;
    if (quantity <= 0) delete next[id]; else next[id] = Math.min(quantity, 99);
    return next;
  });
  const remove = (id) => setCart((current) => { const next = { ...current }; delete next[id]; return next; });
  const placeOrder = (address, paymentMethod) => {
    const order = {
      id: `QC${Date.now().toString().slice(-8)}`,
      items: items.map(({ id, name, image, price, quantity, weight }) => ({ id, name, image, price, quantity, weight })),
      subtotal, delivery, discount, handling: 5, total, address, paymentMethod,
      status: 'Order placed', createdAt: new Date().toISOString()
    };
    setOrders((current) => [order, ...current]);
    setCart({});
    setCoupon('');
    return order;
  };
  const value = useMemo(() => ({
    cart, items, count, subtotal, delivery, discount, total, coupon, setCoupon,
    add, change, remove, user, setUser, orders, placeOrder
  }), [cart, items, count, subtotal, delivery, discount, total, coupon, user, orders]);
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export const useShop = () => useContext(ShopContext);
