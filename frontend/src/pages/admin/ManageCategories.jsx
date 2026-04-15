import React from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { DUMMY_CATEGORIES } from '../../data/dummyData';

const ManageCategories = () => {
 return (
 <div className="space-y-8">
 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
 <div>
 <h1 className="text-2xl font-bold ">Manage Categories</h1>
 <p className="text-secondary text-sm">Organize your products into categories.</p>
 </div>
 <button className="btn-primary flex items-center space-x-2">
 <Plus size={18} />
 <span>Add New Category</span>
 </button>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
 {DUMMY_CATEGORIES.map((cat) => (
 <div key={cat.id} className="card group overflow-hidden">
 <div className="h-40 relative">
 <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
 <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
 <div className="flex space-x-2">
 <button className="p-2 bg-white text-primary rounded-lg shadow-lg hover:scale-110 transition-transform">
 <Edit size={18} />
 </button>
 <button className="p-2 bg-white text-red-500 rounded-lg shadow-lg hover:scale-110 transition-transform">
 <Trash2 size={18} />
 </button>
 </div>
 </div>
 </div>
 <div className="p-6 flex justify-between items-center">
 <div>
 <h3 className="font-bold ">{cat.name}</h3>
 <p className="text-xs text-secondary">Slug: {cat.slug}</p>
 </div>
 <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-secondary uppercase">
 12 Products
 </span>
 </div>
 </div>
 ))}
 </div>
 </div>
 );
};

export default ManageCategories;
