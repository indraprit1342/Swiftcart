import React from 'react';
import { Search, Filter, Eye, Download, MoreVertical } from 'lucide-react';

const ManageOrders = () => {
 const orders = [
 { id: '#ORD-7721', customer: 'John Doe', date: '2024-02-15', total: 324.98, status: 'Delivered', payment: 'Paid' },
 { id: '#ORD-8812', customer: 'Sarah Smith', date: '2024-02-14', total: 89.00, status: 'Processing', payment: 'Paid' },
 { id: '#ORD-9905', customer: 'Mike Johnson', date: '2024-02-14', total: 129.50, status: 'Pending', payment: 'Unpaid' },
 { id: '#ORD-1023', customer: 'Emma Wilson', date: '2024-02-13', total: 450.00, status: 'Shipped', payment: 'Paid' },
 { id: '#ORD-1145', customer: 'Chris Brown', date: '2024-02-12', total: 24.99, status: 'Cancelled', payment: 'Refunded' },
 ];

 return (
 <div className="space-y-8">
 <div>
 <h1 className="text-2xl font-bold ">Manage Orders</h1>
 <p className="text-secondary text-sm">Track and manage customer orders.</p>
 </div>

 <div className="card overflow-hidden">
 <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
 <div className="relative w-full sm:w-96">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
 <input 
 type="text" 
 placeholder="Search orders by ID or customer..." 
 className="input-field pl-10 text-sm"
 />
 </div>
 <div className="flex items-center space-x-2 w-full sm:w-auto">
 <button className="btn-outline py-2 flex items-center space-x-2 flex-grow sm:flex-grow-0">
 <Filter size={18} />
 <span>Filter</span>
 </button>
 <button className="btn-outline py-2 flex items-center space-x-2 flex-grow sm:flex-grow-0">
 <Download size={18} />
 <span>Export</span>
 </button>
 </div>
 </div>

 <div className="overflow-x-auto">
 <table className="w-full text-left">
 <thead>
 <tr className="bg-slate-50 ">
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Order ID</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Customer</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Date</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Total</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Status</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Payment</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Actions</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 ">
 {orders.map((order) => (
 <tr key={order.id} className="hover:bg-slate-50 transition-colors">
 <td className="px-6 py-4 text-sm font-bold ">{order.id}</td>
 <td className="px-6 py-4 text-sm text-secondary">{order.customer}</td>
 <td className="px-6 py-4 text-sm text-secondary">{order.date}</td>
 <td className="px-6 py-4 text-sm font-bold ">${order.total.toFixed(2)}</td>
 <td className="px-6 py-4">
 <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
 order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-600' : 
 order.status === 'Processing' ? 'bg-blue-100 text-blue-600' : 
 order.status === 'Shipped' ? 'bg-purple-100 text-purple-600' : 
 order.status === 'Cancelled' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
 }`}>
 {order.status}
 </span>
 </td>
 <td className="px-6 py-4">
 <span className={`text-xs font-medium ${order.payment === 'Paid' ? 'text-emerald-500' : 'text-orange-500'}`}>
 {order.payment}
 </span>
 </td>
 <td className="px-6 py-4">
 <div className="flex items-center space-x-2">
 <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors">
 <Eye size={18} />
 </button>
 <button className="p-2 text-secondary hover:bg-slate-100 rounded-lg transition-colors">
 <MoreVertical size={18} />
 </button>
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

export default ManageOrders;
