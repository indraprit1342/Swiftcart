import React from 'react';
import { motion } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
 const [openIndex, setOpenIndex] = React.useState(0);

 const faqs = [
 { q: "How long does shipping take?", a: "Standard shipping takes 3-5 business days. Express shipping is available for 1-2 business day delivery." },
 { q: "What is your return policy?", a: "We offer a 30-day money-back guarantee on all products. Items must be in original packaging." },
 { q: "Do you ship internationally?", a: "Yes, we ship to over 50 countries worldwide. Shipping costs vary by location." },
 { q: "How can I track my order?", a: "Once your order ships, you'll receive an email with a tracking number and a link to our tracking page." },
 { q: "Are my payment details secure?", a: "Absolutely. We use industry-standard SSL encryption and secure payment gateways like Stripe." },
 { q: "Can I cancel my order?", a: "Orders can be cancelled within 2 hours of placement. After that, they may have already been processed." }
 ];

 return (
 <div className="max-w-3xl mx-auto px-4 py-16">
 <div className="text-center mb-12">
 <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
 <HelpCircle size={32} />
 </div>
 <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
 <p className="text-secondary">Find answers to common questions about our services and products.</p>
 </div>

 <div className="space-y-4">
 {faqs.map((faq, i) => (
 <div key={i} className="card overflow-hidden">
 <button 
 onClick={() => setOpenIndex(openIndex === i ? null : i)}
 className="w-full p-6 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
 >
 <span className="font-bold">{faq.q}</span>
 {openIndex === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
 </button>
 {openIndex === i && (
 <motion.div 
 initial={{ height: 0, opacity: 0 }}
 animate={{ height: 'auto', opacity: 1 }}
 className="px-6 pb-6 text-secondary text-sm leading-relaxed border-t border-slate-100 pt-4"
 >
 {faq.a}
 </motion.div>
 )}
 </div>
 ))}
 </div>
 </div>
 );
};

export default FAQ;
