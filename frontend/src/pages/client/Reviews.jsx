import React from 'react';
import { motion } from 'motion/react';
import { Star, User, Quote } from 'lucide-react';

const Reviews = () => {
 const reviews = [
 { id: 1, name: 'Alice Thompson', rating: 5, date: 'Feb 20, 2024', text: 'Absolutely love the quality of the products! The headphones I bought are incredible.', product: 'Premium Wireless Headphones' },
 { id: 2, name: 'David Miller', rating: 4, date: 'Feb 18, 2024', text: 'Great service and fast shipping. The watch looks even better in person.', product: 'Minimalist Leather Watch' },
 { id: 3, name: 'Sophia Chen', rating: 5, date: 'Feb 15, 2024', text: 'The smart speaker is a game changer for my home office. Highly recommend!', product: 'Smart Home Speaker' },
 { id: 4, name: 'James Wilson', rating: 5, date: 'Feb 12, 2024', text: 'Best customer support I have ever experienced. They resolved my issue in minutes.', product: 'Organic Cotton T-Shirt' },
 { id: 5, name: 'Emma Davis', rating: 4, date: 'Feb 10, 2024', text: 'Good quality but shipping took a day longer than expected. Still very happy.', product: 'Ceramic Coffee Mug Set' },
 { id: 6, name: 'Robert Brown', rating: 5, date: 'Feb 05, 2024', text: 'The camera lens is professional grade. Amazing value for the price.', product: 'Professional Camera Lens' },
 ];

 return (
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
 <div className="text-center mb-16">
 <h1 className="text-4xl font-bold mb-4">Customer Reviews</h1>
 <p className="text-secondary max-w-2xl mx-auto">Hear what our community has to say about their SwiftCart experience.</p>
 <div className="flex items-center justify-center mt-6 space-x-2">
 <div className="flex text-yellow-500">
 {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
 </div>
 <span className="text-2xl font-bold">4.8 / 5.0</span>
 <span className="text-secondary">(12,450 Reviews)</span>
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
 {reviews.map((review, i) => (
 <motion.div 
 key={review.id}
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ delay: i * 0.1 }}
 className="card p-8 relative"
 >
 <Quote className="absolute top-6 right-6 text-slate-100 " size={48} />
 <div className="flex items-center space-x-4 mb-6">
 <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-primary font-bold">
 {review.name.charAt(0)}
 </div>
 <div>
 <h4 className="font-bold text-sm">{review.name}</h4>
 <p className="text-[10px] text-secondary">{review.date}</p>
 </div>
 </div>
 <div className="flex text-yellow-500 mb-4">
 {[...Array(5)].map((_, i) => (
 <Star key={i} size={14} fill={i < review.rating ? 'currentColor' : 'none'} />
 ))}
 </div>
 <p className="text-secondary text-sm leading-relaxed mb-6 italic">"{review.text}"</p>
 <div className="pt-4 border-t border-slate-100 ">
 <p className="text-[10px] text-secondary uppercase font-bold tracking-wider">Product Purchased</p>
 <p className="text-xs font-bold">{review.product}</p>
 </div>
 </motion.div>
 ))}
 </div>

 <div className="mt-16 text-center">
 <button className="btn-primary px-8 py-4">Write a Review</button>
 </div>
 </div>
 );
};

export default Reviews;
