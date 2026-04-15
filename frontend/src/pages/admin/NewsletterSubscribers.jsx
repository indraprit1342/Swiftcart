import React from 'react';
import { Mail, Search, Download, Send, Trash2 } from 'lucide-react';

const NewsletterSubscribers = () => {
 const subscribers = [
 { id: 1, email: 'john@example.com', date: '2024-02-15', status: 'Subscribed' },
 { id: 2, email: 'sarah@gmail.com', date: '2024-02-14', status: 'Subscribed' },
 { id: 3, email: 'mike@outlook.com', date: '2024-02-10', status: 'Unsubscribed' },
 { id: 4, email: 'emma@company.com', date: '2024-02-05', status: 'Subscribed' },
 ];

 return (
 <div className="space-y-8">
 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
 <div>
 <h1 className="text-2xl font-bold ">Newsletter Subscribers</h1>
 <p className="text-secondary text-sm">Manage your email marketing list.</p>
 </div>
 <div className="flex space-x-2">
 <button className="btn-outline flex items-center space-x-2">
 <Download size={18} />
 <span>Export CSV</span>
 </button>
 <button className="btn-primary flex items-center space-x-2">
 <Send size={18} />
 <span>Send Campaign</span>
 </button>
 </div>
 </div>

 <div className="card overflow-hidden">
 <div className="p-6 border-b border-slate-100 ">
 <div className="relative w-full sm:w-96">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
 <input type="text" placeholder="Search emails..." className="input-field pl-10 text-sm" />
 </div>
 </div>

 <div className="overflow-x-auto">
 <table className="w-full text-left">
 <thead>
 <tr className="bg-slate-50 ">
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Email Address</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Join Date</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Status</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Actions</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 ">
 {subscribers.map((sub) => (
 <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
 <td className="px-6 py-4">
 <div className="flex items-center space-x-3">
 <Mail size={16} className="text-secondary" />
 <span className="text-sm font-bold ">{sub.email}</span>
 </div>
 </td>
 <td className="px-6 py-4 text-sm text-secondary">{sub.date}</td>
 <td className="px-6 py-4">
 <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${sub.status === 'Subscribed' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
 {sub.status}
 </span>
 </td>
 <td className="px-6 py-4">
 <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
 <Trash2 size={18} />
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

export default NewsletterSubscribers;
