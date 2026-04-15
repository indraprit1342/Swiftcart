import React from 'react';
import { motion } from 'motion/react';
import { Target, Users, Award, Globe } from 'lucide-react';

const About = () => {
 return (
 <div className="space-y-20 pb-20">
 <section className="relative h-[400px] flex items-center justify-center bg-slate-900 text-white overflow-hidden">
 <img 
 src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1920" 
 alt="About Us" 
 className="absolute inset-0 w-full h-full object-cover opacity-30"
 referrerPolicy="no-referrer"
 />
 <div className="relative z-10 text-center px-4">
 <h1 className="text-5xl font-bold mb-4">Our Story</h1>
 <p className="text-xl text-slate-300 max-w-2xl mx-auto">Redefining the e-commerce experience with quality, trust, and innovation since 2020.</p>
 </div>
 </section>

 <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
 <div>
 <h2 className="text-3xl font-bold mb-6">Who We Are</h2>
 <p className="text-secondary leading-relaxed mb-6">
 SwiftCart started with a simple mission: to make premium products accessible to everyone, everywhere. What began as a small boutique has grown into a global platform serving millions of customers.
 </p>
 <p className="text-secondary leading-relaxed">
 We believe that shopping should be more than just a transaction. It should be an experience built on discovery, quality, and exceptional service. Our team works tirelessly to curate the best products from around the world.
 </p>
 </div>
 <div className="grid grid-cols-2 gap-6">
 <div className="card p-8 text-center bg-primary text-white">
 <h3 className="text-4xl font-bold mb-2">5M+</h3>
 <p className="text-slate-300 text-sm">Happy Customers</p>
 </div>
 <div className="card p-8 text-center">
 <h3 className="text-4xl font-bold mb-2 text-primary">50+</h3>
 <p className="text-secondary text-sm">Countries Served</p>
 </div>
 <div className="card p-8 text-center">
 <h3 className="text-4xl font-bold mb-2 text-primary">10k+</h3>
 <p className="text-secondary text-sm">Premium Products</p>
 </div>
 <div className="card p-8 text-center bg-accent text-white">
 <h3 className="text-4xl font-bold mb-2">24/7</h3>
 <p className="text-slate-100 text-sm">Customer Support</p>
 </div>
 </div>
 </section>

 <section className="bg-slate-50 py-20">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <div className="text-center mb-16">
 <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
 <p className="text-secondary">The principles that guide everything we do.</p>
 </div>
 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
 {[
 { icon: Target, title: 'Customer First', desc: 'We obsess over our customers and work backwards from their needs.' },
 { icon: Award, title: 'Quality Obsessed', desc: 'We only offer products that meet our rigorous standards of excellence.' },
 { icon: Globe, title: 'Global Impact', desc: 'We strive to make a positive difference in the communities we serve.' },
 ].map((value, i) => (
 <div key={i} className="card p-8 text-center">
 <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto mb-6">
 <value.icon size={24} />
 </div>
 <h3 className="font-bold text-xl mb-4">{value.title}</h3>
 <p className="text-secondary text-sm leading-relaxed">{value.desc}</p>
 </div>
 ))}
 </div>
 </div>
 </section>
 </div>
 );
};

export default About;
