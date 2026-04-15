import React from 'react';
import { Ticket, Plus, Search, Trash2, Edit } from 'lucide-react';

const CouponManagement = () => {
 const coupons = [
 { id: 1, code: 'WELCOME20', type: 'Percentage', value: '20%', expiry: '2024-12-31', usage: '124/500', status: 'Active' },
 { id: 2, code: 'FREESHIP', type: 'Fixed', value: 'Free Shipping', expiry: '2024-06-30', usage: '45/Unlimited', status: 'Active' },
 { id: 3, code: 'SUMMER10', type: 'Percentage', value: '10%', expiry: '2023-08-31', usage: '200/200', status: 'Expired' },
 ];

 return (
 <div className="space-y-8">
 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
 <div>
 <h1 className="text-2xl font-bold ">Coupons & Discounts</h1>
 <p className="text-secondary text-sm">Create and manage promotional codes.</p>
 </div>
 <button className="btn-primary flex items-center space-x-2">
 <Plus size={18} />
 <span>Create Coupon</span>
 </button>
 </div>

 <div className="card overflow-hidden">
 <div className="p-6 border-b border-slate-100 ">
 <div className="relative w-full sm:w-96">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
 <input type="text" placeholder="Search coupons..." className="input-field pl-10 text-sm" />
 </div>
 </div>

 <div className="overflow-x-auto">
 <table className="w-full text-left">
 <thead>
 <tr className="bg-slate-50 ">
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Code</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Type</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Value</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Expiry</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Usage</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Status</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Actions</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 ">
 {coupons.map((coupon) => (
 <tr key={coupon.id} className="hover:bg-slate-50 transition-colors">
 <td className="px-6 py-4">
 <div className="flex items-center space-x-2">
 <Ticket size={16} className="text-primary" />
 <span className="text-sm font-bold ">{coupon.code}</span>
 </div>
 </td>
 <td className="px-6 py-4 text-sm text-secondary">{coupon.type}</td>
 <td className="px-6 py-4 text-sm font-bold ">{coupon.value}</td>
 <td className="px-6 py-4 text-sm text-secondary">{coupon.expiry}</td>
 <td className="px-6 py-4 text-sm text-secondary">{coupon.usage}</td>
 <td className="px-6 py-4">
 <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${coupon.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
 {coupon.status}
 </span>
 </td>
 <td className="px-6 py-4">
 <div className="flex items-center space-x-2">
 <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit size={18} /></button>
 <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
 </div>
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

export default CouponManagement;
