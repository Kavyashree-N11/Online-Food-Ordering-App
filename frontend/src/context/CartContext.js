import React, { createContext, useState } from 'react';

// 1. Create the Context
export const CartContext = createContext();

// 2. Create the Provider (Named Export)
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (item) => {
        setCart((prevCart) => [...prevCart, { ...item, quantity: 1 }]);
    };

    const clearCart = () => {
        setCart([]);
    };

    // Calculate total price
    const total = cart.reduce((acc, item) => acc + item.price, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, clearCart, total }}>
            {children}
        </CartContext.Provider>
    );
};