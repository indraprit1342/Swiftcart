import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { getProducts, getCategories } from '../../api/productService';
import { useCart } from '../../context/CartContext';
import toast from 'react-hot-toast';

const Home = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [prodData, catData] = await Promise.all([
          getProducts(),
          getCategories()
        ]);
        setProducts(prodData);
        setCategories(catData);
      } catch (error) {
        console.error('Failed to load home data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 3);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-accent/20 text-accent text-sm font-bold mb-6">New Collection 2024</span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">Elevate Your Lifestyle with SwiftCart</h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">Discover a curated collection of premium electronics, fashion, and home essentials designed for the modern individual.</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary px-8 py-4 text-lg flex items-center">
                Shop Now <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link to="/products?category=electronics" className="btn-outline border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 text-lg">
                View Electronics
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100' },
            { icon: ShieldCheck, title: 'Secure Payment', desc: '100% secure checkout' },
            { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
            { icon: Star, title: 'Premium Quality', desc: 'Certified products' },
          ].map((feature, i) => (
            <div key={i} className="flex items-center space-x-4 p-6 rounded-2xl bg-slate-50 border border-slate-100 ">
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <feature.icon className="text-primary " size={24} />
              </div>
              <div>
                <h3 className="font-bold text-sm">{feature.title}</h3>
                <p className="text-secondary text-xs">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">Shop by Category</h2>
            <p className="text-secondary">Explore our wide range of categories</p>
          </div>
          <Link to="/products" className="text-primary font-bold flex items-center hover:underline">
            View All <ArrowRight className="ml-1" size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.slice(0, 4).map((cat) => (
            <Link 
              key={cat._id || cat.id} 
              to={`/products?category=${cat.slug || cat.name.toLowerCase()}`}
              className="group relative h-64 rounded-2xl overflow-hidden shadow-md"
            >
              <img src={cat.image || `https://picsum.photos/seed/${cat.name}/600/600`} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <h3 className="text-white font-bold text-xl">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
          <p className="text-secondary max-w-2xl mx-auto">Our handpicked selection of the best products available right now.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <motion.div 
              key={product._id || product.id}
              whileHover={{ y: -10, scale: 1.02, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="card group"
            >
              <Link to={`/products/${product._id || product.id}`} className="block relative h-72 overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold shadow-sm">
                  ${product.price}
                </div>
              </Link>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs text-secondary uppercase tracking-wider font-bold">{typeof product.category === 'object' ? product.category.name : product.category}</span>
                  <div className="flex items-center text-yellow-500 text-xs font-bold">
                    <Star size={14} fill="currentColor" className="mr-1" /> {product.rating || 0}
                  </div>
                </div>
                <Link to={`/products/${product._id || product.id}`} className="block text-lg font-bold mb-4 hover:text-primary transition-colors">{product.name}</Link>
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full btn-primary"
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

 {/* Newsletter / CTA */}
 <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <div className="bg-primary rounded-3xl p-12 text-center text-white relative overflow-hidden">
 <div className="absolute top-0 left-0 w-64 h-64 bg-accent/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
 <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
 <div className="relative z-10">
 <h2 className="text-4xl font-bold mb-6">Join the SwiftCart Community</h2>
 <p className="text-slate-300 mb-10 max-w-xl mx-auto">Get exclusive access to new arrivals, special offers, and early sales. Subscribe to our newsletter today.</p>
 <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
 <input type="email" placeholder="Enter your email" className="px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/50 flex-grow" />
 <button className="btn-primary bg-accent hover:bg-accent/90 text-primary font-bold px-8 py-4">Subscribe</button>
 </div>
 </div>
 </div>
 </section>
 </div>
 );
};

export default Home;
