import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

const INITIAL_ITEMS = [
  {
    id: 1,
    title: 'ICAN Premium – Foundation Level',
    category: 'ICAN Premium',
    price: 45000,
    originalPrice: 60000,
    duration: '6 months access',
    lessons: 18,
    image: '/images/image-2-min.webp',
    tutor: 'Mr. Joseph Eze',
    badge: 'Bestseller',
  },
  {
    id: 2,
    title: 'ATS Standard – Full Package',
    category: 'ATS Standard',
    price: 35000,
    originalPrice: 50000,
    duration: '12 months access',
    lessons: 12,
    image: '/images/image-7-min.webp',
    tutor: 'Mrs. Yolanda Bello',
    badge: 'Popular',
  },
];

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(INITIAL_ITEMS);

  const removeItem = (id) => setCartItems((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setCartItems([]);
  const count = cartItems.length;

  return (
    <CartContext.Provider value={{ cartItems, setCartItems, removeItem, clearCart, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
