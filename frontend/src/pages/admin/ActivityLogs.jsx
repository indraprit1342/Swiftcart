import React from 'react';
import { History, User, Shield, Package, LogIn } from 'lucide-react';

const ActivityLogs = () => {
 const logs = [
 { id: 1, user: 'Admin User', action: 'Updated Product', target: 'Premium Wireless Headphones', time: '2 mins ago', icon: Package, color: 'text-blue-500' },
 { id: 2, user: 'Admin User', action: 'Deleted Coupon', target: 'SUMMER50', time: '15 mins ago', icon: Shield, color: 'text-red-500' },
 { id: 3, user: 'John Doe', action: 'User Login', target: 'Web Browser', time: '1 hour ago', icon: LogIn, color: 'text-emerald-500' },
 { id: 4, user: 'Admin User', action: 'Changed Settings', target: 'System Config', time: '3 hours ago', icon: User, color: 'text-purple-500' },
 ];

 return (
 <div className="space-y-8">
 <div>
 <h1 className="text-2xl font-bold ">Activity Logs</h1>
 <p className="text-secondary text-sm">Monitor all administrative and user actions.</p>
 </div>

 <div className="card overflow-hidden">
 <div className="p-6 border-b border-slate-100 flex justify-between items-center">
 <h3 className="font-bold flex items-center">
 <History size={18} className="mr-2" /> Recent Activity
 </h3>
 <button className="text-red-500 text-sm font-bold hover:underline">Clear Logs</button>
 </div>
 <div className="p-6">
 <div className="space-y-8">
 {logs.map((log, i) => (
 <div key={log.id} className="flex items-start space-x-4 relative">
 {i !== logs.length - 1 && (
 <div className="absolute left-5 top-10 w-0.5 h-8 bg-slate-100 "></div>
 )}
 <div className={`w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center flex-shrink-0 ${log.color}`}>
 <log.icon size={20} />
 </div>
 <div className="flex-grow">
 <div className="flex justify-between items-start">
 <div>
 <p className="text-sm font-bold ">
 <span className="text-primary ">{log.user}</span> {log.action}
 </p>
 <p className="text-xs text-secondary mt-1">Target: {log.target}</p>
 </div>
 <span className="text-[10px] text-secondary font-bold uppercase">{log.time}</span>
 </div>
 </div>
 </div>
 ))}
 </div>
 </div>
 </div>
 </div>
 );
};

export default ActivityLogs;
