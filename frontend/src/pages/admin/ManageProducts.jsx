import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Plus, Search, Filter, MoreVertical, Edit, Trash2, ExternalLink, Star } from 'lucide-react';
import { DUMMY_PRODUCTS } from '../../data/dummyData';
import toast from 'react-hot-toast';

const ManageProducts = () => {
 const [searchParams, setSearchParams] = useSearchParams();
 const [products, setProducts] = useState(DUMMY_PRODUCTS);
 const searchQuery = searchParams.get('q') || '';

 const handleDelete = (id) => {
 if (window.confirm('Are you sure you want to delete this product?')) {
 setProducts(prev => prev.filter(p => p.id !== id));
 toast.error('Product deleted');
 }
 };

 const filteredProducts = products.filter(p => 
 p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
 p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
 p.description.toLowerCase().includes(searchQuery.toLowerCase())
 );

 return (
 <div className="space-y-8">
 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
 <div>
 <h1 className="text-2xl font-bold ">Manage Products</h1>
 <p className="text-secondary text-sm">Add, edit, or remove products from your store.</p>
 </div>
 <Link to="/admin/products/add" className="btn-primary flex items-center space-x-2">
 <Plus size={18} />
 <span>Add New Product</span>
 </Link>
 </div>

 <div className="card overflow-hidden">
 <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
 <div className="relative w-full sm:w-96">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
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
 <div className="flex items-center space-x-2 w-full sm:w-auto">
 <button className="btn-outline py-2 flex items-center space-x-2 flex-grow sm:flex-grow-0">
 <Filter size={18} />
 <span>Filter</span>
 </button>
 </div>
 </div>

 <div className="overflow-x-auto">
 <table className="w-full text-left">
 <thead>
 <tr className="bg-slate-50 ">
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Product</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Category</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Price</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Stock</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Rating</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Actions</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 ">
 {filteredProducts.map((product) => (
 <tr key={product.id} className="hover:bg-slate-50 transition-colors">
 <td className="px-6 py-4">
 <div className="flex items-center space-x-4">
 <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
 <div>
 <p className="text-sm font-bold ">{product.name}</p>
 <p className="text-[10px] text-secondary">ID: {product.id}</p>
 </div>
 </div>
 </td>
 <td className="px-6 py-4">
 <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold text-secondary uppercase tracking-wider">
 {product.category}
 </span>
 </td>
 <td className="px-6 py-4 text-sm font-bold ">${product.price.toFixed(2)}</td>
 <td className="px-6 py-4">
 <div className="flex items-center space-x-2">
 <div className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-emerald-500' : product.stock > 0 ? 'bg-orange-500' : 'bg-red-500'}`}></div>
 <span className="text-sm text-secondary">{product.stock} in stock</span>
 </div>
 </td>
 <td className="px-6 py-4">
 <div className="flex items-center text-yellow-500 text-xs font-bold">
 <Star size={14} fill="currentColor" className="mr-1" /> {product.rating}
 </div>
 </td>
 <td className="px-6 py-4">
 <div className="flex items-center space-x-2">
 <Link to={`/admin/products/edit/${product.id}`} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
 <Edit size={18} />
 </Link>
 <button 
 onClick={() => handleDelete(product.id)}
 className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
 >
 <Trash2 size={18} />
 </button>
 <Link to={`/products/${product.id}`} target="_blank" className="p-2 text-secondary hover:bg-slate-100 rounded-lg transition-colors">
 <ExternalLink size={18} />
 </Link>
 </div>
 </td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>

 <div className="p-6 border-t border-slate-100 flex justify-between items-center">
 <p className="text-xs text-secondary">Showing {filteredProducts.length} of {products.length} products</p>
 <div className="flex space-x-2">
 <button className="btn-outline py-1 px-3 text-xs disabled:opacity-50" disabled>Previous</button>
 <button className="btn-outline py-1 px-3 text-xs">Next</button>
 </div>
 </div>
 </div>
 </div>
 );
};

export default ManageProducts;
