import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
const [buyDetails, setBuyDetails] = useState([]); // instead of null

  const addToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
  };

const saveBuyDetails = (details) => setBuyDetails(prev => [...prev, details]);

const removeFromCart = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, buyDetails, saveBuyDetails,removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
