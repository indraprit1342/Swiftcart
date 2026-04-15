import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Send, Mail, Phone, MapPin, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../socket/socket';

const Contact = () => {
 const { user } = useAuth();
 const { messages, sendMessage } = useChat(user?.id || 'guest');
 const [inputText, setInputText] = useState('');
 const chatEndRef = useRef(null);

 useEffect(() => {
 chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
 }, [messages]);

 const handleSend = (e) => {
 e.preventDefault();
 if (!inputText.trim()) return;
 sendMessage(inputText);
 setInputText('');
 };

 return (
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
 <div className="text-center mb-16">
 <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
 <p className="text-secondary max-w-2xl mx-auto">Have a question or need assistance? Our team is here to help you 24/7.</p>
 </div>

 <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
 {/* Contact Info */}
 <div className="lg:col-span-1 space-y-8">
 <div className="card p-8 space-y-8">
 <div className="flex items-start space-x-4">
 <div className="p-3 bg-primary/10 text-primary rounded-xl">
 <Mail size={24} />
 </div>
 <div>
 <h4 className="font-bold mb-1">Email Us</h4>
 <p className="text-secondary text-sm">support@swiftcart.com</p>
 <p className="text-secondary text-sm">sales@swiftcart.com</p>
 </div>
 </div>
 <div className="flex items-start space-x-4">
 <div className="p-3 bg-primary/10 text-primary rounded-xl">
 <Phone size={24} />
 </div>
 <div>
 <h4 className="font-bold mb-1">Call Us</h4>
 <p className="text-secondary text-sm">+1 (555) 123-4567</p>
 <p className="text-secondary text-sm">Mon-Fri, 9am-6pm EST</p>
 </div>
 </div>
 <div className="flex items-start space-x-4">
 <div className="p-3 bg-primary/10 text-primary rounded-xl">
 <MapPin size={24} />
 </div>
 <div>
 <h4 className="font-bold mb-1">Visit Us</h4>
 <p className="text-secondary text-sm">123 Commerce Way</p>
 <p className="text-secondary text-sm">Suite 100, New York, NY 10001</p>
 </div>
 </div>
 </div>

 <div className="card p-8 bg-primary text-white">
 <h3 className="text-xl font-bold mb-4">Follow Us</h3>
 <p className="text-slate-300 text-sm mb-6">Stay updated with our latest news and offers on social media.</p>
 <div className="flex space-x-4">
 {['Twitter', 'Instagram', 'Facebook', 'LinkedIn'].map(social => (
 <button key={social} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
 <span className="sr-only">{social}</span>
 <div className="w-5 h-5 bg-white/20 rounded-sm"></div>
 </button>
 ))}
 </div>
 </div>
 </div>

 {/* Live Chat */}
 <div className="lg:col-span-2">
 <div className="card h-[600px] flex flex-col overflow-hidden">
 <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 ">
 <div className="flex items-center space-x-3">
 <div className="relative">
 <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold">SC</div>
 <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
 </div>
 <div>
 <h4 className="font-bold text-sm">SwiftCart Support</h4>
 <p className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Online</p>
 </div>
 </div>
 <MessageSquare size={20} className="text-secondary" />
 </div>

 <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-slate-50/50 ">
 {messages.length === 0 && (
 <div className="text-center py-10">
 <p className="text-secondary text-sm">No messages yet. Start a conversation!</p>
 </div>
 )}
 {messages.map((msg) => (
 <motion.div 
 initial={{ opacity: 0, y: 10 }}
 animate={{ opacity: 1, y: 0 }}
 key={msg.id}
 className={`flex ${msg.isAdmin ? 'justify-start' : 'justify-end'}`}
 >
 <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
 msg.isAdmin 
 ? 'bg-white text-slate-900 rounded-tl-none shadow-sm' 
 : 'bg-primary text-white rounded-tr-none shadow-md'
 }`}>
 <p>{msg.text}</p>
 <p className={`text-[10px] mt-2 ${msg.isAdmin ? 'text-secondary' : 'text-slate-300'}`}>
 {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
 </p>
 </div>
 </motion.div>
 ))}
 <div ref={chatEndRef} />
 </div>

 <form onSubmit={handleSend} className="p-4 border-t border-slate-100 bg-white ">
 <div className="flex space-x-4">
 <input 
 type="text" 
 placeholder="Type your message..." 
 className="input-field flex-grow"
 value={inputText}
 onChange={(e) => setInputText(e.target.value)}
 />
 <button type="submit" className="btn-primary p-3 rounded-xl">
 <Send size={20} />
 </button>
 </div>
 </form>
 </div>
 </div>
 </div>
 </div>
 );
};

export default Contact;
