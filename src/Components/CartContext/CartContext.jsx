// context/CartContext.jsx
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    // restore from localStorage if you want
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : [];
  });

  // ➕ Add or increment
  const addToCart = (item) => {
    setCartItems((prev) => {
      // check if already exists
      const existing = prev.find((p) => p.id === item.id);
      let newCart;
      if (existing) {
        newCart = prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        );
      } else {
        newCart = [...prev, { ...item, qty: 1 }];
      }
      localStorage.setItem("cartItems", JSON.stringify(newCart));
      return newCart;
    });
  };

  // ➖ Remove or decrement
  const removeFromCart = (id) => {
    setCartItems((prev) => {
      const newCart = prev
        .map((p) =>
          p.id === id ? { ...p, qty: p.qty - 1 } : p
        )
        .filter((p) => p.qty > 0); // drop if qty=0
      localStorage.setItem("cartItems", JSON.stringify(newCart));
      return newCart;
    });
  };

  // 🗑 Completely clear one product regardless of qty
  const deleteFromCart = (id) => {
    setCartItems((prev) => {
      const newCart = prev.filter((p) => p.id !== id);
      localStorage.setItem("cartItems", JSON.stringify(newCart));
      return newCart;
    });
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, deleteFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
