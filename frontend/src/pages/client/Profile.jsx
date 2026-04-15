import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Calendar, MapPin, Package, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getMyOrders } from '../../api/orderService';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch (error) {
        console.error('Failed to fetch orders', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

 return (
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
 <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
 {/* Sidebar */}
 <div className="lg:col-span-1 space-y-6">
 <div className="card p-6 text-center">
 <img src={user?.avatar} alt={user?.name} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary/10" />
 <h2 className="text-xl font-bold">{user?.name}</h2>
 <p className="text-secondary text-sm mb-6">{user?.email}</p>
 <button onClick={logout} className="w-full btn-outline text-red-500 border-red-100 hover:bg-red-50 flex items-center justify-center">
 <LogOut size={18} className="mr-2" /> Logout
 </button>
 </div>

 <div className="card overflow-hidden">
 <div className="p-4 bg-slate-50 border-b border-slate-100 ">
 <h3 className="font-bold text-sm uppercase tracking-wider">Account Menu</h3>
 </div>
 <div className="p-2">
 {[
 { icon: User, label: 'Personal Info', active: true },
 { icon: Package, label: 'My Orders', active: false },
 { icon: MapPin, label: 'Addresses', active: false },
 { icon: Settings, label: 'Settings', active: false },
 ].map((item, i) => (
 <button key={i} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm transition-colors ${item.active ? 'bg-primary text-white' : 'hover:bg-slate-50 text-secondary'}`}>
 <item.icon size={18} />
 <span>{item.label}</span>
 </button>
 ))}
 </div>
 </div>
 </div>

 {/* Main Content */}
 <div className="lg:col-span-3 space-y-8">
 <section className="card p-8">
 <h3 className="text-2xl font-bold mb-8">Personal Information</h3>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
 <div className="space-y-2">
 <label className="text-xs font-bold text-secondary uppercase">Full Name</label>
 <p className="font-medium p-3 bg-slate-50 rounded-xl">{user?.name}</p>
 </div>
 <div className="space-y-2">
 <label className="text-xs font-bold text-secondary uppercase">Email Address</label>
 <p className="font-medium p-3 bg-slate-50 rounded-xl">{user?.email}</p>
 </div>
 <div className="space-y-2">
 <label className="text-xs font-bold text-secondary uppercase">Joined On</label>
 <div className="flex items-center space-x-2 p-3 bg-slate-50 rounded-xl">
 <Calendar size={16} className="text-secondary" />
 <p className="font-medium">{user?.createdAt}</p>
 </div>
 </div>
 <div className="space-y-2">
 <label className="text-xs font-bold text-secondary uppercase">Account Status</label>
 <div className="flex items-center space-x-2 p-3 bg-slate-50 rounded-xl">
 <div className="w-2 h-2 bg-accent rounded-full"></div>
 <p className="font-medium">Active</p>
 </div>
 </div>
 </div>
 <button className="mt-8 btn-primary">Edit Profile</button>
 </section>

 <section className="card p-8">
 <h3 className="text-2xl font-bold mb-8">Order History</h3>
            <div className="overflow-x-auto">
              {loading ? (
                <div className="flex justify-center py-8">
                  <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : orders.length > 0 ? (
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100 ">
                      <th className="pb-4 font-bold text-sm">Order ID</th>
                      <th className="pb-4 font-bold text-sm">Date</th>
                      <th className="pb-4 font-bold text-sm">Total</th>
                      <th className="pb-4 font-bold text-sm">Status</th>
                      <th className="pb-4 font-bold text-sm">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 ">
                    {orders.map((order) => (
                      <tr key={order._id}>
                        <td className="py-4 text-sm font-bold">#{order._id.substring(0, 8)}...</td>
                        <td className="py-4 text-sm text-secondary">{new Date(order.createdAt).toLocaleDateString()}</td>
                        <td className="py-4 text-sm font-bold">${order.totalPrice.toFixed(2)}</td>
                        <td className="py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${order.isPaid ? 'bg-accent/10 text-accent' : 'bg-yellow-100 text-yellow-600'}`}>
                            {order.isPaid ? (order.isDelivered ? 'Delivered' : 'Paid') : 'Pending'}
                          </span>
                        </td>
                        <td className="py-4">
                          <button className="text-primary text-sm font-bold hover:underline">View Details</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="text-center py-8 text-secondary">
                  No orders found.
                </div>
              )}
            </div>
 </section>
 </div>
 </div>
 </div>
 );
};

export default Profile;
