import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Filter, Search, Grid, List, ChevronDown, Star, ShoppingCart } from 'lucide-react';
import { getProducts, getCategories } from '../../api/productService';
import { useCart } from '../../context/CartContext';
import toast from 'react-hot-toast';

const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const searchQuery = searchParams.get('q') || '';
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState(100000); // Higher default for real prices

  const activeCategory = searchParams.get('category') || 'all';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories()
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        toast.error('Failed to fetch products');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = activeCategory === 'all' || 
        product.category === activeCategory || 
        (typeof product.category === 'object' && product.category.slug === activeCategory);
      
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesPrice = product.price <= priceRange;
      return matchesCategory && matchesSearch && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [products, activeCategory, searchQuery, sortBy, priceRange]);

 // Pagination
 const [currentPage, setCurrentPage] = useState(1);
 const itemsPerPage = 6;
 const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  // Layout handling
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-8">
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <Filter size={18} className="mr-2" /> Filters
            </h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={16} />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="input-field pl-10 text-sm"
                value={searchQuery}
                onChange={(e) => {
                  const newParams = new URLSearchParams(searchParams);
                  if (e.target.value) {
                    newParams.set('q', e.target.value);
                  } else {
                    newParams.delete('q');
                  }
                  setSearchParams(newParams);
                }}
              />
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Categories</h4>
            <div className="space-y-2">
              <button 
                onClick={() => setSearchParams({})}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeCategory === 'all' ? 'bg-primary text-white' : 'hover:bg-slate-100 '}`}
              >
                All Products
              </button>
              {categories.map(cat => (
                <button 
                  key={cat._id || cat.id}
                  onClick={() => setSearchParams({ category: cat.slug || cat.name.toLowerCase() })}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeCategory === (cat.slug || cat.name.toLowerCase()) ? 'bg-primary text-white' : 'hover:bg-slate-100 '}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Max Price: ${priceRange}</h4>
            <input 
              type="range" 
              min="0" 
              max="2000" 
              step="50"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs text-secondary mt-2">
              <span>$0</span>
              <span>$2000+</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-grow">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 ">
            <p className="text-sm text-secondary">Showing <span className="font-bold text-slate-900 ">{paginatedProducts.length}</span> of <span className="font-bold text-slate-900 ">{filteredProducts.length}</span> products</p>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-white rounded-lg p-1 shadow-sm">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-secondary hover:bg-slate-100 '}`}
                >
                  <Grid size={18} />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-primary text-white' : 'text-secondary hover:bg-slate-100 '}`}
                >
                  <List size={18} />
                </button>
              </div>

              <div className="relative">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border-none rounded-lg pl-4 pr-10 py-2 text-sm focus:ring-2 focus:ring-primary/20 shadow-sm cursor-pointer"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none" size={16} />
              </div>
            </div>
          </div>

          {/* Product Grid/List */}
          {paginatedProducts.length > 0 ? (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'}>
              {paginatedProducts.map((product) => (
                <motion.div 
                  layout
                  key={product._id || product.id}
 whileHover={{ y: -5, scale: 1.02, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' }}
 transition={{ type: 'spring', stiffness: 300, damping: 20 }}
 className={`card group ${viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''}`}
 >
                <Link 
                  to={`/products/${product._id || product.id}`} 
                  className={`block overflow-hidden relative ${viewMode === 'list' ? 'sm:w-64 h-64 sm:h-auto' : 'h-64'}`}
                >
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                </Link>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-secondary uppercase tracking-wider font-bold">{typeof product.category === 'object' ? product.category.name : product.category}</span>
                    <div className="flex items-center text-yellow-500 text-xs font-bold">
                      <Star size={14} fill="currentColor" className="mr-1" /> {product.rating || 0}
                    </div>
                  </div>
                  <Link to={`/products/${product._id || product.id}`} className="text-lg font-bold mb-2 hover:text-primary transition-colors">{product.name}</Link>
                  {viewMode === 'list' && <p className="text-secondary text-sm mb-4 line-clamp-2">{product.description}</p>}
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-xl font-bold">${product.price}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="btn-primary p-2 rounded-full"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
 </motion.div>
 ))}
 </div>
 ) : (
 <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200 ">
 <Search size={48} className="mx-auto text-slate-300 mb-4" />
 <h3 className="text-xl font-bold mb-2">No products found</h3>
 <p className="text-secondary">Try adjusting your filters or search query</p>
 </div>
 )}

 {/* Pagination */}
 {totalPages > 1 && (
 <div className="mt-12 flex justify-center space-x-2">
 {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
 <button 
 key={page}
 onClick={() => setCurrentPage(page)}
 className={`w-10 h-10 rounded-lg text-sm font-bold transition-all ${currentPage === page ? 'bg-primary text-white shadow-md' : 'bg-white hover:bg-slate-100 '}`}
 >
 {page}
 </button>
 ))}
 </div>
 )}
 </div>
 </div>
 </div>
 );
};

export default ProductListing;
