import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Package, Truck, CheckCircle2, Clock } from 'lucide-react';

const OrderTracking = () => {
 const [orderId, setOrderId] = useState('');
 const [trackingData, setTrackingData] = useState(null);
 const [isLoading, setIsLoading] = useState(false);

 const handleTrack = (e) => {
 e.preventDefault();
 if (!orderId.trim()) return;
 
 setIsLoading(true);
 // Simulate API call
 setTimeout(() => {
 setTrackingData({
 id: orderId,
 status: 'In Transit',
 estimatedDelivery: 'March 15, 2024',
 steps: [
 { status: 'Order Placed', date: 'March 10, 2024, 10:00 AM', completed: true },
 { status: 'Processing', date: 'March 10, 2024, 02:30 PM', completed: true },
 { status: 'Shipped', date: 'March 11, 2024, 09:00 AM', completed: true },
 { status: 'In Transit', date: 'March 12, 2024, 04:15 PM', completed: false },
 { status: 'Delivered', date: 'Pending', completed: false },
 ]
 });
 setIsLoading(false);
 }, 1500);
 };

 return (
 <div className="max-w-4xl mx-auto px-4 py-16">
 <div className="text-center mb-12">
 <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
 <Package size={32} />
 </div>
 <h1 className="text-4xl font-bold mb-4">Track Your Order</h1>
 <p className="text-secondary">Enter your order ID to see the real-time status of your shipment.</p>
 </div>

 <div className="card p-8 mb-12">
 <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
 <div className="relative flex-grow">
 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary" size={20} />
 <input 
 type="text" 
 placeholder="Enter Order ID (e.g. #ORD-7721)" 
 className="input-field pl-12 py-4"
 value={orderId}
 onChange={(e) => setOrderId(e.target.value)}
 />
 </div>
 <button type="submit" disabled={isLoading} className="btn-primary px-8 py-4 font-bold">
 {isLoading ? 'Tracking...' : 'Track Order'}
 </button>
 </form>
 </div>

 {trackingData && (
 <motion.div 
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 className="space-y-8"
 >
 <div className="card p-8 bg-primary text-white flex flex-col sm:flex-row justify-between items-center gap-6">
 <div>
 <p className="text-slate-300 text-sm mb-1">Status</p>
 <h3 className="text-2xl font-bold">{trackingData.status}</h3>
 </div>
 <div className="text-center sm:text-right">
 <p className="text-slate-300 text-sm mb-1">Estimated Delivery</p>
 <h3 className="text-2xl font-bold">{trackingData.estimatedDelivery}</h3>
 </div>
 </div>

 <div className="card p-8">
 <h4 className="font-bold mb-8">Shipment Progress</h4>
 <div className="space-y-8">
 {trackingData.steps.map((step, i) => (
 <div key={i} className="flex items-start space-x-4 relative">
 {i !== trackingData.steps.length - 1 && (
 <div className={`absolute left-5 top-10 w-0.5 h-8 ${step.completed ? 'bg-accent' : 'bg-slate-200 '}`}></div>
 )}
 <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${step.completed ? 'bg-accent text-white' : 'bg-slate-100 text-slate-400'}`}>
 {step.completed ? <CheckCircle2 size={20} /> : <Clock size={20} />}
 </div>
 <div className="pt-1">
 <p className={`font-bold text-sm ${step.completed ? 'text-slate-900 ' : 'text-secondary'}`}>{step.status}</p>
 <p className="text-xs text-secondary">{step.date}</p>
 </div>
 </div>
 ))}
 </div>
 </div>
 </motion.div>
 )}
 </div>
 );
};

export default OrderTracking;
