import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext(undefined);

export const CartProvider = ({ children }) => {
 const [cart, setCart] = useState(() => {
 const saved = localStorage.getItem('cart');
 return saved ? JSON.parse(saved) : [];
 });

 const [wishlist, setWishlist] = useState(() => {
 const saved = localStorage.getItem('wishlist');
 return saved ? JSON.parse(saved) : [];
 });

 useEffect(() => {
 localStorage.setItem('cart', JSON.stringify(cart));
 }, [cart]);

 useEffect(() => {
 localStorage.setItem('wishlist', JSON.stringify(wishlist));
 }, [wishlist]);

 const addToCart = (product) => {
 setCart(prev => {
 const existing = prev.find(item => item.id === product.id);
 if (existing) {
 return prev.map(item => 
 item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
 );
 }
 return [...prev, { ...product, quantity: 1 }];
 });
 toast.success('Added to cart');
 };

 const removeFromCart = (productId) => {
 setCart(prev => prev.filter(item => item.id !== productId));
 toast.error('Removed from cart');
 };

 const updateQuantity = (productId, quantity) => {
 if (quantity < 1) return;
 setCart(prev => prev.map(item => 
 item.id === productId ? { ...item, quantity } : item
 ));
 };

 const clearCart = () => {
 setCart([]);
 localStorage.removeItem('cart');
 };

 const toggleWishlist = (product) => {
 setWishlist(prev => {
 const exists = prev.find(item => item.id === product.id);
 if (exists) {
 toast.error('Removed from wishlist');
 return prev.filter(item => item.id !== product.id);
 }
 toast.success('Added to wishlist');
 return [...prev, product];
 });
 };

 const isInWishlist = (productId) => wishlist.some(p => p.id === productId);

 const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
 const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

 return (
 <CartContext.Provider value={{ 
 cart, 
 wishlist, 
 addToCart, 
 removeFromCart, 
 updateQuantity, 
 clearCart,
 toggleWishlist,
 isInWishlist,
 cartTotal,
 cartCount
 }}>
 {children}
 </CartContext.Provider>
 );
};

export const useCart = () => {
 const context = useContext(CartContext);
 if (!context) throw new Error('useCart must be used within CartProvider');
 return context;
};
