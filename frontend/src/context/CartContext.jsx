import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const { showToast } = useAuth();

  // Load cart items from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem('cartItems');
    if (storedCart) {
      try {
        setCartItems(JSON.parse(storedCart));
      } catch (err) {
        localStorage.removeItem('cartItems');
      }
    }
  }, []);

  // Sync cart with localStorage when it changes
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  // Add food item to cart
  const addToCart = (food, qty = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.food === food._id);

      if (existingItem) {
        showToast(`Updated quantity of ${food.name} in cart.`, 'success');
        return prevItems.map((item) =>
          item.food === food._id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }

      showToast(`${food.name} added to cart.`, 'success');
      return [
        ...prevItems,
        {
          food: food._id,
          name: food.name,
          image: food.image,
          price: food.price,
          quantity: qty,
        },
      ];
    });
  };

  // Remove item from cart
  const removeFromCart = (foodId, foodName) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.food !== foodId));
    if (foodName) {
      showToast(`${foodName} removed from cart.`, 'success');
    }
  };

  // Update item quantity directly
  const updateQuantity = (foodId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(foodId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.food === foodId ? { ...item, quantity } : item
      )
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cartItems');
  };

  // Compute stats
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
