import React from 'react';
import { User, Mail, Shield, Calendar, Settings, Bell, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminProfile = () => {
 const { user } = useAuth();

 return (
 <div className="max-w-4xl mx-auto space-y-8">
 <div>
 <h1 className="text-2xl font-bold ">Admin Profile</h1>
 <p className="text-secondary text-sm">Manage your administrative account settings.</p>
 </div>

 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
 <div className="lg:col-span-1 space-y-6">
 <div className="card p-8 text-center">
 <div className="relative inline-block mb-6">
 <img src={user?.avatar} alt={user?.name} className="w-32 h-32 rounded-full border-4 border-primary/10" />
 <div className="absolute bottom-2 right-2 p-2 bg-primary text-white rounded-full shadow-lg">
 <Shield size={16} />
 </div>
 </div>
 <h2 className="text-xl font-bold ">{user?.name}</h2>
 <p className="text-secondary text-sm mb-2">{user?.email}</p>
 <span className="px-3 py-1 bg-primary text-white rounded-full text-[10px] font-bold uppercase">
 Super Admin
 </span>
 </div>

 <div className="card p-2">
 {[
 { icon: User, label: 'Profile Info', active: true },
 { icon: Bell, label: 'Notifications', active: false },
 { icon: Lock, label: 'Security', active: false },
 { icon: Settings, label: 'System Settings', active: false },
 ].map((item, i) => (
 <button key={i} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm transition-colors ${item.active ? 'bg-primary text-white shadow-md' : 'hover:bg-slate-50 text-secondary'}`}>
 <item.icon size={18} />
 <span>{item.label}</span>
 </button>
 ))}
 </div>
 </div>

 <div className="lg:col-span-2 space-y-8">
 <section className="card p-8">
 <h3 className="font-bold text-lg mb-8">Account Details</h3>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
 <div className="space-y-2">
 <label className="text-xs font-bold text-secondary uppercase">Full Name</label>
 <input type="text" defaultValue={user?.name} className="input-field" />
 </div>
 <div className="space-y-2">
 <label className="text-xs font-bold text-secondary uppercase">Email Address</label>
 <input type="email" defaultValue={user?.email} className="input-field" />
 </div>
 <div className="space-y-2">
 <label className="text-xs font-bold text-secondary uppercase">Role</label>
 <input type="text" defaultValue="Administrator" disabled className="input-field bg-slate-50 cursor-not-allowed" />
 </div>
 <div className="space-y-2">
 <label className="text-xs font-bold text-secondary uppercase">Joined Date</label>
 <div className="flex items-center space-x-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200 ">
 <Calendar size={16} className="text-secondary" />
 <span className="text-sm font-medium">{user?.createdAt}</span>
 </div>
 </div>
 </div>
 <button className="mt-8 btn-primary">Save Changes</button>
 </section>

 <section className="card p-8">
 <h3 className="font-bold text-lg mb-8">Security</h3>
 <div className="space-y-6">
 <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
 <div className="flex items-center space-x-4">
 <div className="p-2 bg-white rounded-lg shadow-sm">
 <Shield size={20} className="text-primary" />
 </div>
 <div>
 <p className="text-sm font-bold ">Two-Factor Authentication</p>
 <p className="text-xs text-secondary">Add an extra layer of security to your account.</p>
 </div>
 </div>
 <div className="w-12 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
 <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
 </div>
 </div>
 <button className="btn-outline w-full py-3">Change Password</button>
 </div>
 </section>
 </div>
 </div>
 </div>
 );
};

export default AdminProfile;
