import React from 'react';
import { Search, Globe, Layout, Share2, Save } from 'lucide-react';

const SEOSettings = () => {
 return (
 <div className="max-w-4xl mx-auto space-y-8">
 <div>
 <h1 className="text-2xl font-bold ">SEO & Meta Settings</h1>
 <p className="text-secondary text-sm">Optimize your store for search engines.</p>
 </div>

 <div className="grid grid-cols-1 gap-8">
 <section className="card p-8 space-y-8">
 <div className="flex items-center space-x-3 mb-4">
 <div className="p-2 bg-primary/10 text-primary rounded-lg">
 <Globe size={24} />
 </div>
 <h3 className="font-bold text-lg ">Search Engine Optimization</h3>
 </div>
 
 <div className="space-y-6">
 <div className="space-y-2">
 <label className="text-sm font-bold">Meta Title</label>
 <input type="text" defaultValue="SwiftCart | Premium E-commerce Experience" className="input-field" />
 <p className="text-[10px] text-secondary">Recommended: 50-60 characters</p>
 </div>
 <div className="space-y-2">
 <label className="text-sm font-bold">Meta Description</label>
 <textarea rows={4} className="input-field resize-none" defaultValue="Discover a curated collection of premium electronics, fashion, and home essentials at SwiftCart. Fast shipping and 24/7 support."></textarea>
 <p className="text-[10px] text-secondary">Recommended: 150-160 characters</p>
 </div>
 <div className="space-y-2">
 <label className="text-sm font-bold">Keywords</label>
 <input type="text" defaultValue="ecommerce, shopping, electronics, fashion, premium" className="input-field" />
 <p className="text-[10px] text-secondary">Separate keywords with commas</p>
 </div>
 </div>
 </section>

 <section className="card p-8 space-y-8">
 <div className="flex items-center space-x-3 mb-4">
 <div className="p-2 bg-accent/10 text-accent rounded-lg">
 <Share2 size={24} />
 </div>
 <h3 className="font-bold text-lg ">Social Media Preview (Open Graph)</h3>
 </div>
 
 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
 <div className="space-y-4">
 <div className="space-y-2">
 <label className="text-sm font-bold">OG Title</label>
 <input type="text" defaultValue="SwiftCart - Premium Shopping" className="input-field" />
 </div>
 <div className="space-y-2">
 <label className="text-sm font-bold">OG Image URL</label>
 <input type="text" defaultValue="https://swiftcart.com/og-image.jpg" className="input-field" />
 </div>
 </div>
 <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 ">
 <p className="text-[10px] text-secondary font-bold uppercase mb-4">Live Preview</p>
 <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 ">
 <div className="h-32 bg-slate-200 "></div>
 <div className="p-4">
 <p className="text-xs text-secondary mb-1">swiftcart.com</p>
 <p className="text-sm font-bold ">SwiftCart - Premium Shopping</p>
 <p className="text-[10px] text-secondary line-clamp-1">Discover a curated collection of premium electronics...</p>
 </div>
 </div>
 </div>
 </div>
 </section>

 <div className="flex justify-end">
 <button className="btn-primary px-12 py-4 flex items-center space-x-2">
 <Save size={20} />
 <span>Save SEO Settings</span>
 </button>
 </div>
 </div>
 </div>
 );
};

export default SEOSettings;
