import React from 'react';
import { 
 Chart as ChartJS, 
 CategoryScale, 
 LinearScale, 
 PointElement, 
 LineElement, 
 BarElement,
 Title, 
 Tooltip, 
 Legend,
 ArcElement
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Download, Calendar, TrendingUp } from 'lucide-react';

ChartJS.register(
 CategoryScale, 
 LinearScale, 
 PointElement, 
 LineElement, 
 BarElement,
 ArcElement,
 Title, 
 Tooltip, 
 Legend
);

const SalesReport = () => {
 const lineData = {
 labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
 datasets: [
 {
 label: 'Revenue',
 data: [12000, 19000, 15000, 25000, 22000, 30000, 35000],
 borderColor: '#0f172a',
 backgroundColor: 'rgba(15, 23, 42, 0.1)',
 fill: true,
 tension: 0.4,
 },
 ],
 };

 const barData = {
 labels: ['Electronics', 'Fashion', 'Home', 'Beauty'],
 datasets: [
 {
 label: 'Sales by Category',
 data: [45000, 32000, 28000, 15000],
 backgroundColor: [
 'rgba(15, 23, 42, 0.8)',
 'rgba(16, 185, 129, 0.8)',
 'rgba(59, 130, 246, 0.8)',
 'rgba(168, 85, 247, 0.8)',
 ],
 },
 ],
 };

 const doughnutData = {
 labels: ['New Customers', 'Returning Customers'],
 datasets: [
 {
 data: [65, 35],
 backgroundColor: ['#0f172a', '#10b981'],
 borderWidth: 0,
 },
 ],
 };

 return (
 <div className="space-y-8">
 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
 <div>
 <h1 className="text-2xl font-bold ">Sales Report</h1>
 <p className="text-secondary text-sm">Analyze your store performance and sales trends.</p>
 </div>
 <div className="flex space-x-2">
 <button className="btn-outline flex items-center space-x-2">
 <Calendar size={18} />
 <span>Last 30 Days</span>
 </button>
 <button className="btn-primary flex items-center space-x-2">
 <Download size={18} />
 <span>Download Report</span>
 </button>
 </div>
 </div>

 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
 <div className="card p-8">
 <div className="flex justify-between items-center mb-8">
 <h3 className="font-bold ">Revenue Growth</h3>
 <div className="flex items-center text-emerald-500 text-sm font-bold">
 <TrendingUp size={16} className="mr-1" /> +15.4%
 </div>
 </div>
 <div className="h-80">
 <Line data={lineData} options={{ maintainAspectRatio: false, responsive: true }} />
 </div>
 </div>

 <div className="card p-8">
 <h3 className="font-bold mb-8">Sales by Category</h3>
 <div className="h-80">
 <Bar data={barData} options={{ maintainAspectRatio: false, responsive: true }} />
 </div>
 </div>

 <div className="card p-8">
 <h3 className="font-bold mb-8">Customer Retention</h3>
 <div className="flex flex-col md:flex-row items-center justify-between gap-8">
 <div className="w-64 h-64">
 <Doughnut data={doughnutData} />
 </div>
 <div className="space-y-6 flex-grow">
 <div className="space-y-2">
 <div className="flex justify-between text-sm">
 <span className="text-secondary">New Customers</span>
 <span className="font-bold">65%</span>
 </div>
 <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
 <div className="h-full bg-primary w-[65%]"></div>
 </div>
 </div>
 <div className="space-y-2">
 <div className="flex justify-between text-sm">
 <span className="text-secondary">Returning Customers</span>
 <span className="font-bold">35%</span>
 </div>
 <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
 <div className="h-full bg-accent w-[35%]"></div>
 </div>
 </div>
 </div>
 </div>
 </div>

 <div className="card p-8 bg-primary text-white">
 <h3 className="text-xl font-bold mb-6">Quick Insights</h3>
 <div className="space-y-6">
 <div className="p-4 bg-white/10 rounded-2xl">
 <p className="text-slate-300 text-xs mb-1 uppercase font-bold tracking-wider">Best Selling Day</p>
 <p className="text-xl font-bold">Friday</p>
 </div>
 <div className="p-4 bg-white/10 rounded-2xl">
 <p className="text-slate-300 text-xs mb-1 uppercase font-bold tracking-wider">Average Order Value</p>
 <p className="text-xl font-bold">$124.50</p>
 </div>
 <div className="p-4 bg-white/10 rounded-2xl">
 <p className="text-slate-300 text-xs mb-1 uppercase font-bold tracking-wider">Most Popular Category</p>
 <p className="text-xl font-bold">Electronics</p>
 </div>
 </div>
 </div>
 </div>
 </div>
 );
};

export default SalesReport;
