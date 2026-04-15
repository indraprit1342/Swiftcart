import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X, Sun, Moon, LogOut } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
 const { user, logout, isAuthenticated, isAdmin } = useAuth();
 const { cartCount } = useCart();
 const { theme, toggleTheme } = useTheme();
 const [isMenuOpen, setIsMenuOpen] = React.useState(false);

 return (
 <nav className="sticky top-0 z-50 glass shadow-sm">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <div className="flex justify-between h-16 items-center">
 <Link to="/" className="flex items-center space-x-2">
 <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
 <span className="text-white font-bold text-xl">S</span>
 </div>
 <span className="font-bold text-xl tracking-tight hidden sm:block">SwiftCart</span>
 </Link>

 <div className="hidden lg:flex flex-1 max-w-md mx-8">
 <SearchBar />
 </div>

 <div className="hidden md:flex items-center space-x-8">
 <NavLink to="/" className={({isActive}) => `text-sm font-medium hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-secondary'}`}>Home</NavLink>
 <NavLink to="/products" className={({isActive}) => `text-sm font-medium hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-secondary'}`}>Shop</NavLink>
 <NavLink to="/about" className={({isActive}) => `text-sm font-medium hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-secondary'}`}>About</NavLink>
 <NavLink to="/reviews" className={({isActive}) => `text-sm font-medium hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-secondary'}`}>Reviews</NavLink>
 <NavLink to="/contact" className={({isActive}) => `text-sm font-medium hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-secondary'}`}>Contact</NavLink>
 {isAdmin && (
 <Link to="/admin" className="text-sm font-medium text-accent hover:opacity-80">Admin Panel</Link>
 )}
 </div>

 <div className="flex items-center space-x-4">
 <Link to="/wishlist" className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
 <Heart size={20} />
 </Link>
 <Link to="/cart" className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
 <ShoppingCart size={20} />
 {cartCount > 0 && (
 <span className="absolute top-0 right-0 bg-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
 {cartCount}
 </span>
 )}
 </Link>
 
 {isAuthenticated ? (
 <div className="relative group">
 <button className="flex items-center space-x-2 p-1 hover:bg-slate-100 rounded-lg transition-colors">
 <img src={user?.avatar} alt={user?.name} className="w-8 h-8 rounded-full" />
 </button>
 <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all py-2">
 <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-slate-50">Profile</Link>
 <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center">
 <LogOut size={16} className="mr-2" /> Logout
 </button>
 </div>
 </div>
 ) : (
 <Link to="/login" className="btn-primary py-1.5 px-4 text-sm">Login</Link>
 )}

 <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
 {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
 </button>
 </div>
 </div>
 </div>

 <AnimatePresence>
 {isMenuOpen && (
 <motion.div 
 initial={{ opacity: 0, height: 0 }}
 animate={{ opacity: 1, height: 'auto' }}
 exit={{ opacity: 0, height: 0 }}
 className="md:hidden border-t border-slate-100 bg-white"
 >
 <div className="px-4 pt-2 pb-6 space-y-4">
 <div className="px-3">
 <SearchBar className="max-w-none" />
 </div>
 <div className="space-y-1">
 <Link to="/" className="block px-3 py-2 text-base font-medium">Home</Link>
 <Link to="/products" className="block px-3 py-2 text-base font-medium">Shop</Link>
 <Link to="/contact" className="block px-3 py-2 text-base font-medium">Contact</Link>
 {isAdmin && <Link to="/admin" className="block px-3 py-2 text-base font-medium text-accent">Admin Panel</Link>}
 </div>
 </div>
 </motion.div>
 )}
 </AnimatePresence>
 </nav>
 );
};

const Footer = () => (
 <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
 <div className="col-span-1 md:col-span-1">
 <Link to="/" className="flex items-center space-x-2 mb-6">
 <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
 <span className="text-white font-bold text-xl">S</span>
 </div>
 <span className="font-bold text-xl tracking-tight">SwiftCart</span>
 </Link>
 <p className="text-secondary text-sm leading-relaxed">
 Your premium destination for high-quality products. We deliver excellence to your doorstep.
 </p>
 </div>
 <div>
 <h4 className="font-bold mb-6">Shop</h4>
 <ul className="space-y-4 text-secondary text-sm">
 <li><Link to="/products?category=electronics" className="hover:text-primary">Electronics</Link></li>
 <li><Link to="/products?category=fashion" className="hover:text-primary">Fashion</Link></li>
 <li><Link to="/products?category=home" className="hover:text-primary">Home & Living</Link></li>
 </ul>
 </div>
 <div>
 <h4 className="font-bold mb-6">Support</h4>
 <ul className="space-y-4 text-secondary text-sm">
 <li><Link to="/contact" className="hover:text-primary">Contact Us</Link></li>
 <li><Link to="/faq" className="hover:text-primary">FAQs</Link></li>
 <li><Link to="/track-order" className="hover:text-primary">Track Order</Link></li>
 <li><Link to="/shipping" className="hover:text-primary">Shipping Policy</Link></li>
 <li><Link to="/returns" className="hover:text-primary">Return Policy</Link></li>
 </ul>
 </div>
 <div>
 <h4 className="font-bold mb-6">Newsletter</h4>
 <p className="text-secondary text-sm mb-4">Subscribe to get special offers and news.</p>
 <div className="flex">
 <input type="email" placeholder="Email address" className="input-field rounded-r-none" />
 <button className="btn-primary rounded-l-none">Join</button>
 </div>
 </div>
 </div>
 <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center text-secondary text-xs">
 <p>© 2024 SwiftCart Inc. All rights reserved.</p>
 <div className="flex space-x-6 mt-4 md:mt-0">
 <Link to="/privacy">Privacy Policy</Link>
 <Link to="/terms">Terms of Service</Link>
 </div>
 </div>
 </div>
 </footer>
);

const ClientLayout = ({ children }) => {
 return (
 <div className="min-h-screen flex flex-col">
 <Navbar />
 <main className="flex-grow">
 {children}
 </main>
 <Footer />
 </div>
 );
};

export default ClientLayout;
