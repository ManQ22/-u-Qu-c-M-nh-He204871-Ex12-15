import { useState } from 'react';
import { CartContext } from './context'; // Import Context từ file cấu hình chung

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (dish) => {
    setCartItems(prev => {
      const exist = prev.find(item => item.id === dish.id);
      if (exist) return prev.map(item => item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...dish, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => setCartItems(p => p.filter(item => item.id !== id));
  const clearCart = () => setCartItems([]);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}