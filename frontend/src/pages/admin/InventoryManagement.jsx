import React from 'react';
import { AlertTriangle, Package, ArrowRight, RefreshCw } from 'lucide-react';
import { DUMMY_PRODUCTS } from '../../data/dummyData';

const InventoryManagement = () => {
 const lowStockProducts = DUMMY_PRODUCTS.filter(p => p.stock < 15);

 return (
 <div className="space-y-8">
 <div>
 <h1 className="text-2xl font-bold ">Inventory Management</h1>
 <p className="text-secondary text-sm">Monitor stock levels and manage restocks.</p>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
 <div className="card p-6 bg-red-500 text-white">
 <div className="flex justify-between items-start mb-4">
 <AlertTriangle size={24} />
 <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded">Critical</span>
 </div>
 <h3 className="text-3xl font-bold mb-1">3</h3>
 <p className="text-slate-100 text-sm">Out of Stock Items</p>
 </div>
 <div className="card p-6 bg-orange-500 text-white">
 <div className="flex justify-between items-start mb-4">
 <Package size={24} />
 <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded">Warning</span>
 </div>
 <h3 className="text-3xl font-bold mb-1">{lowStockProducts.length}</h3>
 <p className="text-slate-100 text-sm">Low Stock Items</p>
 </div>
 <div className="card p-6 bg-emerald-500 text-white">
 <div className="flex justify-between items-start mb-4">
 <RefreshCw size={24} />
 <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded">Active</span>
 </div>
 <h3 className="text-3xl font-bold mb-1">12</h3>
 <p className="text-slate-100 text-sm">Incoming Shipments</p>
 </div>
 </div>

 <div className="card overflow-hidden">
 <div className="p-6 border-b border-slate-100 flex justify-between items-center">
 <h3 className="font-bold ">Low Stock Alerts</h3>
 <button className="text-primary text-sm font-bold hover:underline">Restock All</button>
 </div>
 <div className="overflow-x-auto">
 <table className="w-full text-left">
 <thead>
 <tr className="bg-slate-50 ">
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Product</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">SKU</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Current Stock</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Threshold</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Action</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 ">
 {lowStockProducts.map((p) => (
 <tr key={p.id} className="hover:bg-slate-50 transition-colors">
 <td className="px-6 py-4">
 <div className="flex items-center space-x-3">
 <img src={p.image} alt={p.name} className="w-8 h-8 rounded-lg object-cover" />
 <span className="text-sm font-bold ">{p.name}</span>
 </div>
 </td>
 <td className="px-6 py-4 text-sm text-secondary">SKU-{p.id}001</td>
 <td className="px-6 py-4">
 <span className={`text-sm font-bold ${p.stock < 10 ? 'text-red-500' : 'text-orange-500'}`}>
 {p.stock} units
 </span>
 </td>
 <td className="px-6 py-4 text-sm text-secondary">20 units</td>
 <td className="px-6 py-4">
 <button className="btn-primary py-1.5 px-3 text-xs flex items-center space-x-1">
 <span>Restock</span>
 <ArrowRight size={12} />
 </button>
 </td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 </div>
 </div>
 );
};

export default InventoryManagement;
