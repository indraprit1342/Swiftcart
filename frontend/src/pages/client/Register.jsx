import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight, Github, Chrome } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
 const navigate = useNavigate();
 const { register } = useAuth();
 const [name, setName] = useState('');
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [isLoading, setIsLoading] = useState(false);

 const handleSubmit = async (e) => {
 e.preventDefault();
 setIsLoading(true);
 try {
 await register(name, email, password);
 toast.success('Account created successfully!');
 navigate('/');
 } catch (error) {
 toast.error('Registration failed');
 } finally {
 setIsLoading(false);
 }
 };

 return (
 <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
 <motion.div 
 initial={{ opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 className="max-w-md w-full"
 >
 <div className="text-center mb-10">
 <Link to="/" className="inline-flex items-center space-x-2 mb-6">
 <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
 <span className="text-white font-bold text-2xl">S</span>
 </div>
 <span className="font-bold text-2xl tracking-tight">SwiftCart</span>
 </Link>
 <h1 className="text-3xl font-bold mb-2">Create Account</h1>
 <p className="text-secondary">Join SwiftCart today and start shopping</p>
 </div>

 <div className="card p-8">
 <form onSubmit={handleSubmit} className="space-y-6">
 <div className="space-y-2">
 <label className="text-sm font-bold">Full Name</label>
 <div className="relative">
 <User className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
 <input 
 type="text" 
 required 
 className="input-field pl-10" 
 placeholder="John Doe"
 value={name}
 onChange={(e) => setName(e.target.value)}
 />
 </div>
 </div>

 <div className="space-y-2">
 <label className="text-sm font-bold">Email Address</label>
 <div className="relative">
 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
 <input 
 type="email" 
 required 
 className="input-field pl-10" 
 placeholder="name@example.com"
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 />
 </div>
 </div>

 <div className="space-y-2">
 <label className="text-sm font-bold">Password</label>
 <div className="relative">
 <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
 <input 
 type="password" 
 required 
 className="input-field pl-10" 
 placeholder="••••••••"
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 />
 </div>
 </div>

 <button 
 type="submit" 
 disabled={isLoading}
 className="w-full btn-primary py-3 font-bold flex items-center justify-center space-x-2"
 >
 {isLoading ? (
 <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
 ) : (
 <>
 <span>Create Account</span>
 <ArrowRight size={18} />
 </>
 )}
 </button>
 </form>

 <div className="relative my-8">
 <div className="absolute inset-0 flex items-center">
 <div className="w-full border-t border-slate-100 "></div>
 </div>
 <div className="relative flex justify-center text-xs uppercase">
 <span className="bg-white px-2 text-secondary">Or join with</span>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-4">
 <button className="btn-outline flex items-center justify-center space-x-2 py-2.5">
 <Chrome size={18} />
 <span className="text-sm">Google</span>
 </button>
 <button className="btn-outline flex items-center justify-center space-x-2 py-2.5">
 <Github size={18} />
 <span className="text-sm">GitHub</span>
 </button>
 </div>
 </div>

 <p className="text-center mt-8 text-sm text-secondary">
 Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
 </p>
 </motion.div>
 </div>
 );
};

export default Register;
