import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, X, Command } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SearchBar = ({ 
 placeholder = "Search products...", 
 className = "",
 isAdmin = false
}) => {
 const navigate = useNavigate();
 const [searchParams] = useSearchParams();
 const [query, setQuery] = useState(searchParams.get('q') || '');
 const [isFocused, setIsFocused] = useState(false);
 const inputRef = useRef(null);

 useEffect(() => {
 const handleKeyDown = (e) => {
 if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
 e.preventDefault();
 inputRef.current?.focus();
 }
 };
 window.addEventListener('keydown', handleKeyDown);
 return () => window.removeEventListener('keydown', handleKeyDown);
 }, []);

 useEffect(() => {
 setQuery(searchParams.get('q') || '');
 }, [searchParams]);

 const handleSearch = (e) => {
 e.preventDefault();
 if (query.trim()) {
 const path = isAdmin ? '/admin/products' : '/products';
 navigate(`${path}?q=${encodeURIComponent(query.trim())}`);
 }
 };

 const clearSearch = () => {
 setQuery('');
 const path = isAdmin ? '/admin/products' : '/products';
 navigate(path);
 inputRef.current?.focus();
 };

 return (
 <form 
 onSubmit={handleSearch}
 className={`relative group max-w-md w-full ${className}`}
 >
 <div className={`
 relative flex items-center transition-all duration-300 rounded-2xl border
 ${isFocused 
 ? 'bg-white border-primary ring-4 ring-primary/10 shadow-lg' 
 : 'bg-slate-50 border-slate-100 hover:border-slate-200 '}
 `}>
 <div className="pl-4 pr-2 text-secondary">
 <Search size={18} className={isFocused ? 'text-primary' : ''} />
 </div>
 
 <input
 ref={inputRef}
 type="text"
 value={query}
 onChange={(e) => setQuery(e.target.value)}
 onFocus={() => setIsFocused(true)}
 onBlur={() => setIsFocused(false)}
 placeholder={placeholder}
 className="w-full py-2.5 bg-transparent border-none focus:ring-0 text-sm font-medium placeholder:text-slate-400 "
 />

 <div className="pr-3 flex items-center space-x-1">
 <AnimatePresence>
 {query && (
 <motion.button
 initial={{ opacity: 0, scale: 0.8 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.8 }}
 type="button"
 onClick={clearSearch}
 className="p-1 hover:bg-slate-200 rounded-full text-secondary transition-colors"
 >
 <X size={14} />
 </motion.button>
 )}
 </AnimatePresence>
 
 {!isFocused && !query && (
 <div className="hidden sm:flex items-center space-x-1 px-1.5 py-0.5 bg-white border border-slate-200 rounded-md shadow-sm">
 <Command size={10} className="text-secondary" />
 <span className="text-[10px] font-bold text-secondary">K</span>
 </div>
 )}
 </div>
 </div>
 </form>
 );
};

export default SearchBar;
