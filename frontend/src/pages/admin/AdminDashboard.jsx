import React from 'react';
import { motion } from 'motion/react';
import { 
 TrendingUp, 
 Users, 
 ShoppingBag, 
 DollarSign, 
 ArrowUpRight, 
 ArrowDownRight,
 Clock,
 CheckCircle2,
 AlertCircle
} from 'lucide-react';
import { DUMMY_PRODUCTS, DUMMY_USERS } from '../../data/dummyData';

const AdminDashboard = () => {
 const stats = [
 { label: 'Total Revenue', value: '$45,231.89', icon: DollarSign, trend: '+12.5%', trendUp: true, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
 { label: 'Active Users', value: '2,345', icon: Users, trend: '+3.2%', trendUp: true, color: 'text-blue-500', bg: 'bg-blue-500/10' },
 { label: 'Total Orders', value: '1,205', icon: ShoppingBag, trend: '-2.4%', trendUp: false, color: 'text-orange-500', bg: 'bg-orange-500/10' },
 { label: 'Conversion Rate', value: '3.45%', icon: TrendingUp, trend: '+1.2%', trendUp: true, color: 'text-purple-500', bg: 'bg-purple-500/10' },
 ];

 const recentOrders = [
 { id: '#ORD-7721', user: 'John Doe', total: 324.98, status: 'Delivered', date: '2 mins ago' },
 { id: '#ORD-8812', user: 'Sarah Smith', total: 89.00, status: 'Processing', date: '15 mins ago' },
 { id: '#ORD-9905', user: 'Mike Johnson', total: 129.50, status: 'Pending', date: '1 hour ago' },
 { id: '#ORD-1023', user: 'Emma Wilson', total: 450.00, status: 'Delivered', date: '3 hours ago' },
 ];

 return (
 <div className="space-y-8">
 <div className="flex justify-between items-center">
 <div>
 <h1 className="text-2xl font-bold ">Dashboard Overview</h1>
 <p className="text-secondary text-sm">Welcome back! Here's what's happening today.</p>
 </div>
 <button className="btn-primary flex items-center space-x-2">
 <Clock size={18} />
 <span>Last 24 Hours</span>
 </button>
 </div>

 {/* Stats Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
 {stats.map((stat, i) => (
 <motion.div 
 key={i}
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ delay: i * 0.1 }}
 className="card p-6"
 >
 <div className="flex justify-between items-start mb-4">
 <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
 <stat.icon size={24} />
 </div>
 <div className={`flex items-center text-xs font-bold ${stat.trendUp ? 'text-emerald-500' : 'text-red-500'}`}>
 {stat.trendUp ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
 {stat.trend}
 </div>
 </div>
 <h3 className="text-secondary text-sm font-medium mb-1">{stat.label}</h3>
 <p className="text-2xl font-bold ">{stat.value}</p>
 </motion.div>
 ))}
 </div>

 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
 {/* Recent Orders */}
 <div className="lg:col-span-2 card overflow-hidden">
 <div className="p-6 border-b border-slate-100 flex justify-between items-center">
 <h3 className="font-bold ">Recent Orders</h3>
 <button className="text-primary text-sm font-bold hover:underline">View All</button>
 </div>
 <div className="overflow-x-auto">
 <table className="w-full text-left">
 <thead>
 <tr className="bg-slate-50 ">
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Order ID</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Customer</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Total</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Status</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Time</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 ">
 {recentOrders.map((order) => (
 <tr key={order.id} className="hover:bg-slate-50 transition-colors">
 <td className="px-6 py-4 text-sm font-bold ">{order.id}</td>
 <td className="px-6 py-4 text-sm text-secondary">{order.user}</td>
 <td className="px-6 py-4 text-sm font-bold ">${order.total.toFixed(2)}</td>
 <td className="px-6 py-4">
 <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center w-fit space-x-1 ${
 order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-600' : 
 order.status === 'Processing' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
 }`}>
 {order.status === 'Delivered' ? <CheckCircle2 size={10} /> : 
 order.status === 'Processing' ? <Clock size={10} /> : <AlertCircle size={10} />}
 <span>{order.status}</span>
 </span>
 </td>
 <td className="px-6 py-4 text-sm text-secondary">{order.date}</td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 </div>

 {/* Top Products */}
 <div className="card overflow-hidden">
 <div className="p-6 border-b border-slate-100 ">
 <h3 className="font-bold ">Top Products</h3>
 </div>
 <div className="p-6 space-y-6">
 {DUMMY_PRODUCTS.slice(0, 4).map((product) => (
 <div key={product.id} className="flex items-center space-x-4">
 <img src={product.image} alt={product.name} className="w-12 h-12 rounded-xl object-cover" />
 <div className="flex-grow">
 <h4 className="text-sm font-bold line-clamp-1">{product.name}</h4>
 <p className="text-xs text-secondary">{product.category}</p>
 </div>
 <div className="text-right">
 <p className="text-sm font-bold ">${product.price}</p>
 <p className="text-[10px] text-emerald-500 font-bold">+12%</p>
 </div>
 </div>
 ))}
 </div>
 <div className="p-6 pt-0">
 <button className="w-full btn-outline text-sm">View All Products</button>
 </div>
 </div>
 </div>
 </div>
 );
};

export default AdminDashboard;
