import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Upload, X } from 'lucide-react';
import { DUMMY_PRODUCTS } from '../../data/dummyData';
import toast from 'react-hot-toast';

const ProductForm = () => {
 const { id } = useParams();
 const navigate = useNavigate();
 const isEdit = !!id;

 const initialProduct = isEdit 
 ? DUMMY_PRODUCTS.find(p => p.id === id) 
 : { name: '', description: '', price: 0, category: 'Electronics', image: '', stock: 0 };

 const [formData, setFormData] = useState(initialProduct);
 const [isLoading, setIsLoading] = useState(false);

 const handleSubmit = (e) => {
 e.preventDefault();
 setIsLoading(true);
 
 // Simulate API call
 setTimeout(() => {
 setIsLoading(false);
 toast.success(isEdit ? 'Product updated successfully' : 'Product added successfully');
 navigate('/admin/products');
 }, 1500);
 };

 return (
 <div className="max-w-4xl mx-auto space-y-8">
 <div className="flex items-center justify-between">
 <button onClick={() => navigate('/admin/products')} className="flex items-center text-secondary hover:text-primary transition-colors">
 <ArrowLeft size={20} className="mr-2" /> Back to Products
 </button>
 <h1 className="text-2xl font-bold ">{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
 </div>

 <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
 {/* Left Column: Main Info */}
 <div className="lg:col-span-2 space-y-8">
 <section className="card p-8 space-y-6">
 <h3 className="font-bold text-lg ">General Information</h3>
 <div className="space-y-2">
 <label className="text-sm font-bold">Product Name</label>
 <input 
 type="text" 
 required 
 className="input-field" 
 placeholder="e.g. Wireless Headphones"
 value={formData.name}
 onChange={(e) => setFormData({ ...formData, name: e.target.value })}
 />
 </div>
 <div className="space-y-2">
 <label className="text-sm font-bold">Description</label>
 <textarea 
 required 
 rows={6}
 className="input-field resize-none" 
 placeholder="Describe your product in detail..."
 value={formData.description}
 onChange={(e) => setFormData({ ...formData, description: e.target.value })}
 />
 </div>
 </section>

 <section className="card p-8 space-y-6">
 <h3 className="font-bold text-lg ">Pricing & Inventory</h3>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
 <div className="space-y-2">
 <label className="text-sm font-bold">Price ($)</label>
 <input 
 type="number" 
 step="0.01"
 required 
 className="input-field" 
 placeholder="0.00"
 value={formData.price}
 onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
 />
 </div>
 <div className="space-y-2">
 <label className="text-sm font-bold">Stock Quantity</label>
 <input 
 type="number" 
 required 
 className="input-field" 
 placeholder="0"
 value={formData.stock}
 onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
 />
 </div>
 </div>
 </section>
 </div>

 {/* Right Column: Media & Meta */}
 <div className="space-y-8">
 <section className="card p-8 space-y-6">
 <h3 className="font-bold text-lg ">Product Media</h3>
 <div className="space-y-4">
 <div className="aspect-square rounded-2xl bg-slate-100 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden group">
 {formData.image ? (
 <>
 <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
 <button 
 type="button"
 onClick={() => setFormData({ ...formData, image: '' })}
 className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
 >
 <X size={16} />
 </button>
 </>
 ) : (
 <>
 <Upload size={32} className="text-secondary mb-2" />
 <p className="text-xs text-secondary">Click to upload or drag and drop</p>
 <p className="text-[10px] text-secondary mt-1">PNG, JPG up to 5MB</p>
 </>
 )}
 </div>
 <div className="space-y-2">
 <label className="text-sm font-bold">Image URL</label>
 <input 
 type="url" 
 className="input-field text-xs" 
 placeholder="https://example.com/image.jpg"
 value={formData.image}
 onChange={(e) => setFormData({ ...formData, image: e.target.value })}
 />
 </div>
 </div>
 </section>

 <section className="card p-8 space-y-6">
 <h3 className="font-bold text-lg ">Organization</h3>
 <div className="space-y-2">
 <label className="text-sm font-bold">Category</label>
 <select 
 className="input-field"
 value={formData.category}
 onChange={(e) => setFormData({ ...formData, category: e.target.value })}
 >
 <option value="Electronics">Electronics</option>
 <option value="Fashion">Fashion</option>
 <option value="Home & Living">Home & Living</option>
 <option value="Beauty">Beauty</option>
 </select>
 </div>
 </section>

 <button 
 type="submit" 
 disabled={isLoading}
 className="w-full btn-primary py-4 flex items-center justify-center space-x-2"
 >
 {isLoading ? (
 <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
 ) : (
 <>
 <Save size={20} />
 <span>{isEdit ? 'Update Product' : 'Publish Product'}</span>
 </>
 )}
 </button>
 </div>
 </form>
 </div>
 );
};

export default ProductForm;
