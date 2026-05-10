import React, { createContext, useState, useContext, useEffect } from 'react';
import watchImg from '../assets/watch.png';
import earbudsImg from '../assets/earbuds.png';
import fragranceImg from '../assets/fragrance.png';
import glassesImg from '../assets/glasses.png';

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [products] = useState([
    { id: 1, name: "Premium Leather Watch", price: 299, category: "Accessories", rating: 4.8, image: watchImg },
    { id: 2, name: "Minimalist Wireless Buds", price: 159, category: "Electronics", rating: 4.9, image: earbudsImg },
    { id: 3, name: "Signature Fragrance", price: 120, category: "Grooming", rating: 4.7, image: fragranceImg },
    { id: 4, name: "Titanium Frame Glasses", price: 210, category: "Lifestyle", rating: 4.8, image: glassesImg },
  ]);

  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart(prevCart => prevCart.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <StoreContext.Provider value={{
      products,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      cartTotal,
      cartCount,
      user,
      setUser
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
