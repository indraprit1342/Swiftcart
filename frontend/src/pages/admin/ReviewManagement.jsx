import React from 'react';
import { Star, Check, X, Search, MessageSquare } from 'lucide-react';

const ReviewManagement = () => {
 const reviews = [
 { id: 1, user: 'Alice Thompson', product: 'Premium Wireless Headphones', rating: 5, comment: 'Absolutely love the quality of the products!', status: 'Approved', date: '2024-02-20' },
 { id: 2, user: 'David Miller', product: 'Minimalist Leather Watch', rating: 4, comment: 'Great service and fast shipping.', status: 'Pending', date: '2024-02-18' },
 { id: 3, user: 'Sophia Chen', product: 'Smart Home Speaker', rating: 2, comment: 'The sound quality is not what I expected.', status: 'Flagged', date: '2024-02-15' },
 ];

 return (
 <div className="space-y-8">
 <div>
 <h1 className="text-2xl font-bold ">Review Management</h1>
 <p className="text-secondary text-sm">Moderate customer reviews and feedback.</p>
 </div>

 <div className="card overflow-hidden">
 <div className="p-6 border-b border-slate-100 flex justify-between items-center">
 <div className="relative w-full sm:w-96">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
 <input type="text" placeholder="Search reviews..." className="input-field pl-10 text-sm" />
 </div>
 </div>

 <div className="overflow-x-auto">
 <table className="w-full text-left">
 <thead>
 <tr className="bg-slate-50 ">
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Customer</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Product</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Rating</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Comment</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Status</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Actions</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 ">
 {reviews.map((review) => (
 <tr key={review.id} className="hover:bg-slate-50 transition-colors">
 <td className="px-6 py-4 text-sm font-bold ">{review.user}</td>
 <td className="px-6 py-4 text-sm text-secondary">{review.product}</td>
 <td className="px-6 py-4">
 <div className="flex text-yellow-500">
 {[...Array(5)].map((_, i) => (
 <Star key={i} size={12} fill={i < review.rating ? 'currentColor' : 'none'} />
 ))}
 </div>
 </td>
 <td className="px-6 py-4">
 <p className="text-xs text-secondary line-clamp-1 max-w-xs">{review.comment}</p>
 </td>
 <td className="px-6 py-4">
 <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
 review.status === 'Approved' ? 'bg-emerald-100 text-emerald-600' : 
 review.status === 'Pending' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'
 }`}>
 {review.status}
 </span>
 </td>
 <td className="px-6 py-4">
 <div className="flex items-center space-x-2">
 <button className="p-1.5 bg-emerald-500 text-white rounded-lg"><Check size={14} /></button>
 <button className="p-1.5 bg-red-500 text-white rounded-lg"><X size={14} /></button>
 <button className="p-1.5 bg-slate-100 text-secondary rounded-lg"><MessageSquare size={14} /></button>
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

export default ReviewManagement;
