import React, { createContext, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({});
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((msg, type = 'cart') => {
    const id = Date.now().toString();
    setNotifications(prev => [{ id, msg, type, time: new Date() }, ...prev].slice(0, 50));
  }, []);

  const updateQuantity = useCallback((product, change) => {
    setCart(prev => {
      const currentQty = prev[product.id]?.qty || 0;
      const newQty = currentQty + change;
      if (newQty <= 0) {
        const updated = { ...prev };
        delete updated[product.id];
        addNotification(`Removed "${product.name.split(' ').slice(0, 4).join(' ')}" from cart`, 'remove');
        return updated;
      }
      if (currentQty === 0) {
        addNotification(`Added "${product.name.split(' ').slice(0, 4).join(' ')}" to cart`, 'add');
      }
      return { ...prev, [product.id]: { ...product, qty: newQty } };
    });
  }, [addNotification]);

  const clearCart = useCallback(async (orderTotal, savings) => {
    setCart({});
    addNotification('Order placed successfully! 🎉', 'order');
    // Save order to AsyncStorage for profile stats
    try {
      const prevOrders = await AsyncStorage.getItem('order_count');
      const prevSavings = await AsyncStorage.getItem('total_savings');
      const newCount = (parseInt(prevOrders) || 0) + 1;
      const newSavings = (parseInt(prevSavings) || 0) + (savings || 0);
      await AsyncStorage.setItem('order_count', newCount.toString());
      await AsyncStorage.setItem('total_savings', newSavings.toString());
    } catch (e) {}
  }, [addNotification]);

  return (
    <CartContext.Provider value={{ cart, updateQuantity, clearCart, notifications }}>
      {children}
    </CartContext.Provider>
  );
};
