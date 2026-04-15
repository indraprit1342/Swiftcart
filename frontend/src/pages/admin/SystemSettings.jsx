import React from 'react';
import { Settings as SettingsIcon, Globe, Bell, Shield, Mail, Database } from 'lucide-react';

const SystemSettings = () => {
 return (
 <div className="max-w-4xl mx-auto space-y-8">
 <div>
 <h1 className="text-2xl font-bold ">System Settings</h1>
 <p className="text-secondary text-sm">Configure your store's global parameters.</p>
 </div>

 <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
 <div className="lg:col-span-1">
 <div className="card p-2 space-y-1">
 {[
 { icon: Globe, label: 'General', active: true },
 { icon: Bell, label: 'Notifications', active: false },
 { icon: Shield, label: 'Security', active: false },
 { icon: Mail, label: 'Email SMTP', active: false },
 { icon: Database, label: 'Backup', active: false },
 ].map((item, i) => (
 <button key={i} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm transition-colors ${item.active ? 'bg-primary text-white' : 'hover:bg-slate-50 text-secondary'}`}>
 <item.icon size={18} />
 <span>{item.label}</span>
 </button>
 ))}
 </div>
 </div>

 <div className="lg:col-span-3 space-y-8">
 <section className="card p-8 space-y-6">
 <h3 className="font-bold text-lg ">General Configuration</h3>
 <div className="space-y-4">
 <div className="space-y-2">
 <label className="text-sm font-bold">Store Name</label>
 <input type="text" defaultValue="SwiftCart Premium" className="input-field" />
 </div>
 <div className="space-y-2">
 <label className="text-sm font-bold">Store Email</label>
 <input type="email" defaultValue="contact@swiftcart.com" className="input-field" />
 </div>
 <div className="grid grid-cols-2 gap-4">
 <div className="space-y-2">
 <label className="text-sm font-bold">Currency</label>
 <select className="input-field">
 <option>USD ($)</option>
 <option>EUR (€)</option>
 <option>GBP (£)</option>
 </select>
 </div>
 <div className="space-y-2">
 <label className="text-sm font-bold">Timezone</label>
 <select className="input-field">
 <option>UTC (GMT+0)</option>
 <option>EST (GMT-5)</option>
 <option>PST (GMT-8)</option>
 </select>
 </div>
 </div>
 </div>
 </section>

 <section className="card p-8 space-y-6">
 <h3 className="font-bold text-lg ">Maintenance Mode</h3>
 <div className="flex items-center justify-between p-4 bg-orange-50 rounded-2xl border border-orange-100 ">
 <div>
 <p className="text-sm font-bold text-orange-600">Enable Maintenance Mode</p>
 <p className="text-xs text-orange-500">The storefront will be inaccessible to customers.</p>
 </div>
 <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
 <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
 </div>
 </div>
 </section>

 <div className="flex justify-end space-x-4">
 <button className="btn-outline px-8">Reset</button>
 <button className="btn-primary px-8">Save Settings</button>
 </div>
 </div>
 </div>
 </div>
 );
};

export default SystemSettings;
