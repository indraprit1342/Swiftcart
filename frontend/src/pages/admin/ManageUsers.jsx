import React from 'react';
import { Search, Mail, Shield, MoreVertical, UserPlus } from 'lucide-react';
import { DUMMY_USERS } from '../../data/dummyData';

const ManageUsers = () => {
 return (
 <div className="space-y-8">
 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
 <div>
 <h1 className="text-2xl font-bold ">Manage Users</h1>
 <p className="text-secondary text-sm">View and manage customer accounts.</p>
 </div>
 <button className="btn-primary flex items-center space-x-2">
 <UserPlus size={18} />
 <span>Add New User</span>
 </button>
 </div>

 <div className="card overflow-hidden">
 <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
 <div className="relative w-full sm:w-96">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
 <input 
 type="text" 
 placeholder="Search users by name or email..." 
 className="input-field pl-10 text-sm"
 />
 </div>
 </div>

 <div className="overflow-x-auto">
 <table className="w-full text-left">
 <thead>
 <tr className="bg-slate-50 ">
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">User</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Role</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Joined Date</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Status</th>
 <th className="px-6 py-4 text-xs font-bold text-secondary uppercase tracking-wider">Actions</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 ">
 {DUMMY_USERS.map((user) => (
 <tr key={user.id} className="hover:bg-slate-50 transition-colors">
 <td className="px-6 py-4">
 <div className="flex items-center space-x-4">
 <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
 <div>
 <p className="text-sm font-bold ">{user.name}</p>
 <p className="text-xs text-secondary">{user.email}</p>
 </div>
 </div>
 </td>
 <td className="px-6 py-4">
 <div className="flex items-center space-x-2">
 {user.role === 'admin' ? (
 <Shield size={14} className="text-primary" />
 ) : (
 <div className="w-3.5 h-3.5 bg-slate-200 rounded-full"></div>
 )}
 <span className={`text-xs font-bold uppercase tracking-wider ${user.role === 'admin' ? 'text-primary' : 'text-secondary'}`}>
 {user.role}
 </span>
 </div>
 </td>
 <td className="px-6 py-4 text-sm text-secondary">{user.createdAt}</td>
 <td className="px-6 py-4">
 <span className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-[10px] font-bold uppercase">
 Active
 </span>
 </td>
 <td className="px-6 py-4">
 <div className="flex items-center space-x-2">
 <button className="p-2 text-secondary hover:bg-slate-100 rounded-lg transition-colors">
 <Mail size={18} />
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

export default ManageUsers;
