import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Wishlist = () => {
 const { wishlist, toggleWishlist, addToCart } = useCart();

 if (wishlist.length === 0) {
 return (
 <div className="max-w-7xl mx-auto px-4 py-32 text-center">
 <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
 <Heart size={48} className="text-slate-300" />
 </div>
 <h2 className="text-3xl font-bold mb-4">Your wishlist is empty</h2>
 <p className="text-secondary mb-8 max-w-md mx-auto">Save items you love to your wishlist. They'll be waiting for you here when you're ready to buy.</p>
 <Link to="/products" className="btn-primary px-8 py-4">Explore Products</Link>
 </div>
 );
 }

 return (
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
 <h1 className="text-4xl font-bold mb-12">My Wishlist</h1>

 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
 <AnimatePresence>
 {wishlist.map((product) => (
 <motion.div 
 layout
 initial={{ opacity: 0, scale: 0.9 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.9 }}
 key={product.id}
 className="card group"
 >
 <div className="relative h-64 overflow-hidden">
 <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
 <button 
 onClick={() => toggleWishlist(product)}
 className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur rounded-full text-red-500 shadow-sm hover:scale-110 transition-transform"
 >
 <Trash2 size={18} />
 </button>
 </div>
 <div className="p-6">
 <div className="flex justify-between items-start mb-2">
 <span className="text-xs text-secondary uppercase tracking-wider font-bold">{product.category}</span>
 <span className="text-lg font-bold">${product.price}</span>
 </div>
 <Link to={`/products/${product.id}`} className="block text-lg font-bold mb-4 hover:text-primary transition-colors">{product.name}</Link>
 <button 
 onClick={() => addToCart(product)}
 className="w-full btn-primary flex items-center justify-center space-x-2"
 >
 <ShoppingCart size={18} />
 <span>Add to Cart</span>
 </button>
 </div>
 </motion.div>
 ))}
 </AnimatePresence>
 </div>
 </div>
 );
};

export default Wishlist;
