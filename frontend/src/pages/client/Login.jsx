import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Github, Chrome, Eye, EyeOff, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
 const navigate = useNavigate();
 const { login } = useAuth();
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [showPassword, setShowPassword] = useState(false);
 const [rememberMe, setRememberMe] = useState(false);
 const [isLoading, setIsLoading] = useState(false);

 const [isError, setIsError] = useState(false);

 const handleSubmit = async (e) => {
 e.preventDefault();
 setIsLoading(true);
 setIsError(false);
 try {
 await login(email, password);
 toast.success('Welcome back to SwiftCart!');
 navigate('/');
 } catch (error) {
 setIsError(true);
 toast.error('Invalid email or password. Please try again.');
 // Reset shake after animation
 setTimeout(() => setIsError(false), 500);
 } finally {
 setIsLoading(false);
 }
 };

 const containerVariants = {
 hidden: { opacity: 0 },
 visible: {
 opacity: 1,
 transition: {
 staggerChildren: 0.1
 }
 }
 };

 const itemVariants = {
 hidden: { opacity: 0, y: 20 },
 visible: { opacity: 1, y: 0 }
 };

 return (
 <div className="min-h-screen flex flex-col lg:flex-row bg-white ">
 {/* Left Side: Brand & Visuals */}
 <motion.div 
 initial={{ opacity: 0, x: -50 }}
 animate={{ opacity: 1, x: 0 }}
 transition={{ duration: 0.8, ease: "easeOut" }}
 className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden items-center justify-center p-12"
 >
 <div className="absolute inset-0 z-0">
 <img 
 src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200" 
 alt="Login Background" 
 className="w-full h-full object-cover opacity-30"
 referrerPolicy="no-referrer"
 />
 <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-slate-900/90"></div>
 </div>
 
 <div className="relative z-10 max-w-lg text-white">
 <Link to="/" className="inline-flex items-center space-x-3 mb-12 group">
 <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
 <span className="text-primary font-black text-2xl">S</span>
 </div>
 <span className="font-bold text-3xl tracking-tight">SwiftCart</span>
 </Link>
 
 <h2 className="text-5xl font-bold mb-8 leading-tight">The future of premium shopping is here.</h2>
 
 <div className="space-y-6 mb-12">
 {[
 "Curated selection of global premium brands",
 "Exclusive early access to seasonal sales",
 "Personalized shopping experience powered by AI",
 "24/7 priority support for our members"
 ].map((text, i) => (
 <div key={i} className="flex items-center space-x-3 text-slate-300">
 <CheckCircle2 className="text-accent" size={20} />
 <span className="text-lg">{text}</span>
 </div>
 ))}
 </div>

 <div className="p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 italic text-slate-300">
 "SwiftCart has completely transformed how I discover new products. The quality and service are unmatched."
 <div className="mt-4 not-italic font-bold text-white">— Sarah Jenkins, Premium Member</div>
 </div>
 </div>

 {/* Decorative elements */}
 <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-pulse"></div>
 <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
 </motion.div>

 {/* Right Side: Login Form */}
 <div className="flex-grow flex items-center justify-center p-6 sm:p-12 lg:p-24">
 <motion.div 
 variants={containerVariants}
 initial="hidden"
 animate="visible"
 className="max-w-md w-full"
 >
 <div className="lg:hidden text-center mb-8">
 <Link to="/" className="inline-flex items-center space-x-2 mb-4">
 <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
 <span className="text-white font-bold text-2xl">S</span>
 </div>
 <span className="font-bold text-2xl tracking-tight">SwiftCart</span>
 </Link>
 </div>

 <motion.div variants={itemVariants} className="mb-10">
 <h1 className="text-4xl font-bold mb-3 tracking-tight ">Welcome Back</h1>
 <p className="text-secondary text-lg">Please enter your details to sign in.</p>
 </motion.div>

 <motion.div 
 variants={{
 ...itemVariants,
 shake: {
 x: [0, -10, 10, -10, 10, 0],
 transition: { duration: 0.4 }
 }
 }}
 animate={isError ? "shake" : "visible"}
 initial="hidden"
 className="space-y-8"
 >
 <form onSubmit={handleSubmit} className="space-y-6">
 <div className="space-y-2">
 <label className="text-sm font-bold ">Email Address</label>
 <div className="relative group">
 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-primary transition-colors" size={20} />
 <input 
 type="email" 
 required 
 className="input-field pl-12 py-4 bg-slate-50 border-slate-200 focus:bg-white " 
 placeholder="name@example.com"
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 />
 </div>
 <div className="flex items-center space-x-2 mt-2">
 <span className="text-[10px] uppercase font-bold text-secondary tracking-wider">Quick Access:</span>
 <button type="button" onClick={() => setEmail('john@example.com')} className="text-[10px] font-bold text-primary hover:underline">Client</button>
 <span className="text-slate-300">|</span>
 <button type="button" onClick={() => setEmail('admin@swiftcart.com')} className="text-[10px] font-bold text-primary hover:underline">Admin</button>
 </div>
 </div>

 <div className="space-y-2">
 <div className="flex justify-between items-center">
 <label className="text-sm font-bold ">Password</label>
 <Link to="/forgot-password" size="sm" className="text-xs text-primary hover:underline font-bold">Forgot password?</Link>
 </div>
 <div className="relative group">
 <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-primary transition-colors" size={20} />
 <input 
 type={showPassword ? "text" : "password"} 
 required 
 className="input-field pl-12 pr-12 py-4 bg-slate-50 border-slate-200 focus:bg-white " 
 placeholder="••••••••"
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 />
 <button 
 type="button"
 onClick={() => setShowPassword(!showPassword)}
 className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors"
 >
 {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
 </button>
 </div>
 </div>

 <div className="flex items-center">
 <label className="flex items-center space-x-3 cursor-pointer group">
 <div className="relative">
 <input 
 type="checkbox" 
 className="sr-only"
 checked={rememberMe}
 onChange={(e) => setRememberMe(e.target.checked)}
 />
 <div className={`w-5 h-5 border-2 rounded-md transition-all ${rememberMe ? 'bg-primary border-primary' : 'border-slate-300 group-hover:border-primary'}`}>
 {rememberMe && <CheckCircle2 size={14} className="text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />}
 </div>
 </div>
 <span className="text-sm text-secondary group-hover:text-slate-900 transition-colors">Remember me for 30 days</span>
 </label>
 </div>

 <button 
 type="submit" 
 disabled={isLoading}
 className="w-full btn-primary py-4 rounded-2xl font-bold flex items-center justify-center space-x-3 text-lg shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all"
 >
 {isLoading ? (
 <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
 ) : (
 <>
 <span>Sign In</span>
 <ArrowRight size={20} />
 </>
 )}
 </button>
 </form>

 <div className="relative py-4">
 <div className="absolute inset-0 flex items-center">
 <div className="w-full border-t border-slate-100 "></div>
 </div>
 <div className="relative flex justify-center text-xs uppercase tracking-widest">
 <span className="bg-white px-4 text-secondary font-bold">Or continue with</span>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-4">
 <button className="btn-outline flex items-center justify-center space-x-3 py-3.5 rounded-2xl hover:bg-slate-50 border-slate-200 transition-all active:scale-[0.98]">
 <Chrome size={20} className="text-red-500" />
 <span className="font-bold">Google</span>
 </button>
 <button className="btn-outline flex items-center justify-center space-x-3 py-3.5 rounded-2xl hover:bg-slate-50 border-slate-200 transition-all active:scale-[0.98]">
 <Github size={20} className="" />
 <span className="font-bold">GitHub</span>
 </button>
 </div>
 <div className="flex items-center justify-center space-x-2 text-[10px] text-secondary font-bold uppercase tracking-widest pt-4">
 <ShieldCheck size={12} className="text-accent" />
 <span>Secure 256-bit SSL Encrypted Connection</span>
 </div>
 </motion.div>

 <motion.p variants={itemVariants} className="text-center mt-12 text-secondary">
 Don't have an account? <Link to="/register" className="text-primary font-bold hover:underline decoration-2 underline-offset-4">Create an account</Link>
 </motion.p>
 </motion.div>
 </div>
 </div>
 );
};

export default Login;
