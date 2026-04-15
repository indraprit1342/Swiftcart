import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw, ArrowLeft, Plus, Minus } from 'lucide-react';
import { DUMMY_PRODUCTS } from '../../data/dummyData';
import { useCart } from '../../context/CartContext';

const ProductDetails = () => {
 const { id } = useParams();
 const navigate = useNavigate();
 const { addToCart, toggleWishlist, isInWishlist } = useCart();
 const [quantity, setQuantity] = useState(1);

 const product = DUMMY_PRODUCTS.find(p => p.id === id);

 if (!product) {
 return (
 <div className="max-w-7xl mx-auto px-4 py-20 text-center">
 <h2 className="text-2xl font-bold mb-4">Product not found</h2>
 <button onClick={() => navigate('/products')} className="btn-primary">Back to Shop</button>
 </div>
 );
 }

 const relatedProducts = DUMMY_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

 return (
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
 <button 
 onClick={() => navigate(-1)} 
 className="flex items-center text-secondary hover:text-primary mb-8 transition-colors"
 >
 <ArrowLeft size={20} className="mr-2" /> Back
 </button>

 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
 {/* Product Image */}
 <motion.div 
 initial={{ opacity: 0, x: -20 }}
 animate={{ opacity: 1, x: 0 }}
 className="rounded-3xl overflow-hidden bg-slate-100 h-[500px]"
 >
 <img 
 src={product.image} 
 alt={product.name} 
 className="w-full h-full object-cover"
 referrerPolicy="no-referrer"
 />
 </motion.div>

 {/* Product Info */}
 <motion.div 
 initial={{ opacity: 0, x: 20 }}
 animate={{ opacity: 1, x: 0 }}
 className="space-y-8"
 >
 <div>
 <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-4 uppercase tracking-wider">
 {product.category}
 </span>
 <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
 <div className="flex items-center space-x-4">
 <div className="flex items-center text-yellow-500 font-bold">
 <Star size={18} fill="currentColor" className="mr-1" /> {product.rating}
 </div>
 <span className="text-secondary text-sm">|</span>
 <span className="text-secondary text-sm">124 Reviews</span>
 <span className="text-secondary text-sm">|</span>
 <span className={`text-sm font-bold ${product.stock > 0 ? 'text-accent' : 'text-red-500'}`}>
 {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
 </span>
 </div>
 </div>

 <p className="text-3xl font-bold text-primary ">${product.price}</p>
 
 <p className="text-secondary leading-relaxed">
 {product.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
 </p>

 <div className="flex items-center space-x-6">
 <div className="flex items-center border border-slate-200 rounded-xl p-1">
 <button 
 onClick={() => setQuantity(Math.max(1, quantity - 1))}
 className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
 >
 <Minus size={18} />
 </button>
 <span className="w-12 text-center font-bold">{quantity}</span>
 <button 
 onClick={() => setQuantity(quantity + 1)}
 className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
 >
 <Plus size={18} />
 </button>
 </div>
 <button 
 onClick={() => addToCart({ ...product })}
 className="flex-grow btn-primary py-4 flex items-center justify-center space-x-2"
 >
 <ShoppingCart size={20} />
 <span>Add to Cart</span>
 </button>
 <button 
 onClick={() => toggleWishlist(product)}
 className={`p-4 rounded-xl border transition-all ${isInWishlist(product.id) ? 'bg-red-50 border-red-200 text-red-500' : 'border-slate-200 hover:bg-slate-50 '}`}
 >
 <Heart size={20} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
 </button>
 </div>

 <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-100 ">
 <div className="flex items-center space-x-3 text-sm text-secondary">
 <Truck size={18} className="text-primary" />
 <span>Free Shipping</span>
 </div>
 <div className="flex items-center space-x-3 text-sm text-secondary">
 <ShieldCheck size={18} className="text-primary" />
 <span>2 Year Warranty</span>
 </div>
 <div className="flex items-center space-x-3 text-sm text-secondary">
 <RotateCcw size={18} className="text-primary" />
 <span>30-Day Returns</span>
 </div>
 </div>
 </motion.div>
 </div>

 {/* Related Products */}
 <section>
 <h2 className="text-2xl font-bold mb-8">Related Products</h2>
 <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
 {relatedProducts.map(p => (
 <Link key={p.id} to={`/products/${p.id}`} className="card group">
 <div className="h-64 overflow-hidden">
 <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
 </div>
 <div className="p-4">
 <h3 className="font-bold mb-1">{p.name}</h3>
 <p className="text-primary font-bold">${p.price}</p>
 </div>
 </Link>
 ))}
 </div>
 </section>
 </div>
 );
};

export default ProductDetails;
