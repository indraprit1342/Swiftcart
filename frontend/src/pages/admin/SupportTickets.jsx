import React from 'react';
import { LifeBuoy, Search, Filter, MessageCircle, Clock, CheckCircle } from 'lucide-react';

const SupportTickets = () => {
 const tickets = [
 { id: '#TKT-102', user: 'John Doe', subject: 'Payment Failed', priority: 'High', status: 'Open', date: '2h ago' },
 { id: '#TKT-105', user: 'Sarah Smith', subject: 'Shipping Delay', priority: 'Medium', status: 'In Progress', date: '5h ago' },
 { id: '#TKT-108', user: 'Mike Johnson', subject: 'Product Return', priority: 'Low', status: 'Closed', date: '1d ago' },
 ];

 return (
 <div className="space-y-8">
 <div className="flex justify-between items-center">
 <div>
 <h1 className="text-2xl font-bold ">Support Tickets</h1>
 <p className="text-secondary text-sm">Manage customer support requests.</p>
 </div>
 <div className="flex items-center space-x-4">
 <div className="text-right hidden sm:block">
 <p className="text-xs text-secondary font-bold uppercase">Open Tickets</p>
 <p className="text-xl font-bold text-primary">12</p>
 </div>
 <div className="w-px h-10 bg-slate-200 "></div>
 <div className="text-right hidden sm:block">
 <p className="text-xs text-secondary font-bold uppercase">Avg. Response</p>
 <p className="text-xl font-bold text-emerald-500">45m</p>
 </div>
 </div>
 </div>

 <div className="card overflow-hidden">
 <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
 <div className="relative w-full sm:w-96">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
 <input type="text" placeholder="Search tickets..." className="input-field pl-10 text-sm" />
 </div>
 <button className="btn-outline flex items-center space-x-2">
 <Filter size={18} />
 <span>Filter</span>
 </button>
 </div>

 <div className="overflow-x-auto">
 <table className="w-full text-left">
 <thead>
 <tr className="bg-slate-50 ">
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Ticket ID</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Customer</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Subject</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Priority</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Status</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Actions</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 ">
 {tickets.map((t) => (
 <tr key={t.id} className="hover:bg-slate-50 transition-colors">
 <td className="px-6 py-4 text-sm font-bold ">{t.id}</td>
 <td className="px-6 py-4 text-sm text-secondary">{t.user}</td>
 <td className="px-6 py-4 text-sm font-medium ">{t.subject}</td>
 <td className="px-6 py-4">
 <span className={`text-[10px] font-bold uppercase ${
 t.priority === 'High' ? 'text-red-500' : 
 t.priority === 'Medium' ? 'text-orange-500' : 'text-blue-500'
 }`}>
 {t.priority}
 </span>
 </td>
 <td className="px-6 py-4">
 <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
 t.status === 'Open' ? 'bg-red-100 text-red-600' : 
 t.status === 'In Progress' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'
 }`}>
 {t.status}
 </span>
 </td>
 <td className="px-6 py-4">
 <div className="flex items-center space-x-2">
 <button className="p-2 text-primary hover:bg-primary/10 rounded-lg"><MessageCircle size={18} /></button>
 <button className="p-2 text-secondary hover:bg-slate-100 rounded-lg"><CheckCircle size={18} /></button>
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

export default SupportTickets;
