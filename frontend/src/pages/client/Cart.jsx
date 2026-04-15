import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Cart = () => {
 const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

 if (cart.length === 0) {
 return (
 <div className="max-w-7xl mx-auto px-4 py-32 text-center">
 <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
 <ShoppingBag size={48} className="text-slate-300" />
 </div>
 <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
 <p className="text-secondary mb-8 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Explore our products and find something you love!</p>
 <Link to="/products" className="btn-primary px-8 py-4">Start Shopping</Link>
 </div>
 );
 }

 return (
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
 <h1 className="text-4xl font-bold mb-12">Shopping Cart</h1>

 <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
 {/* Cart Items */}
 <div className="lg:col-span-2 space-y-6">
 <AnimatePresence>
 {cart.map((item) => (
 <motion.div 
 layout
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, scale: 0.95 }}
 key={item.id}
 className="card p-4 flex flex-col sm:flex-row items-center gap-6"
 >
 <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
 <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
 </div>
 
 <div className="flex-grow text-center sm:text-left">
 <h3 className="font-bold text-lg mb-1">{item.name}</h3>
 <p className="text-secondary text-sm mb-2">{item.category}</p>
 <p className="text-primary font-bold">${item.price}</p>
 </div>

 <div className="flex items-center space-x-4">
 <div className="flex items-center border border-slate-200 rounded-lg p-1">
 <button 
 onClick={() => updateQuantity(item.id, item.quantity - 1)}
 className="p-1 hover:bg-slate-100 rounded transition-colors"
 >
 <Minus size={16} />
 </button>
 <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
 <button 
 onClick={() => updateQuantity(item.id, item.quantity + 1)}
 className="p-1 hover:bg-slate-100 rounded transition-colors"
 >
 <Plus size={16} />
 </button>
 </div>
 
 <button 
 onClick={() => removeFromCart(item.id)}
 className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
 >
 <Trash2 size={20} />
 </button>
 </div>
 </motion.div>
 ))}
 </AnimatePresence>
 </div>

 {/* Summary */}
 <div className="lg:col-span-1">
 <div className="card p-8 sticky top-24">
 <h3 className="text-xl font-bold mb-6">Order Summary</h3>
 <div className="space-y-4 mb-8">
 <div className="flex justify-between text-secondary">
 <span>Subtotal</span>
 <span>${cartTotal.toFixed(2)}</span>
 </div>
 <div className="flex justify-between text-secondary">
 <span>Shipping</span>
 <span className="text-accent font-bold">Free</span>
 </div>
 <div className="flex justify-between text-secondary">
 <span>Tax</span>
 <span>$0.00</span>
 </div>
 <div className="pt-4 border-t border-slate-100 flex justify-between font-bold text-xl">
 <span>Total</span>
 <span className="text-primary ">${cartTotal.toFixed(2)}</span>
 </div>
 </div>
 
 <Link to="/checkout" className="w-full btn-primary py-4 flex items-center justify-center space-x-2">
 <span>Checkout</span>
 <ArrowRight size={20} />
 </Link>
 
 <div className="mt-6 flex items-center justify-center space-x-2 text-xs text-secondary">
 <ShoppingBag size={14} />
 <span>Secure Checkout Guaranteed</span>
 </div>
 </div>
 </div>
 </div>
 </div>
 );
};

export default Cart;
