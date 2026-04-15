import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CreditCard, Truck, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { createOrder } from '../../api/orderService';
import toast from 'react-hot-toast';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form state
  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: 'India',
  });

  const [paymentMethod, setPaymentMethod] = useState('Stripe');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toast.error('Please login to place an order');
      navigate('/login?redirect=checkout');
      return;
    }

    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setIsProcessing(true);
    
    try {
      // Prepare order data for backend
      const orderData = {
        orderItems: cart.map(item => ({
          name: item.name,
          qty: item.quantity,
          image: item.image,
          price: item.price,
          product: item._id || item.id, // Support both real and dummy for now, but backend expects ObjectId
        })),
        shippingAddress,
        paymentMethod,
        itemsPrice: cartTotal,
        shippingPrice: 0, // Free shipping
        taxPrice: 0,
        totalPrice: cartTotal,
      };

      const result = await createOrder(orderData);
      
      if (result) {
        setIsProcessing(false);
        setIsSuccess(true);
        clearCart();
        toast.success('Order placed successfully!');
      }
    } catch (error) {
      setIsProcessing(false);
      toast.error(error.response?.data?.message || 'Failed to place order');
      console.error('Order creation error:', error);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle2 size={64} />
        </motion.div>
        <h2 className="text-4xl font-bold mb-4">Thank you for your order!</h2>
        <p className="text-secondary mb-8 max-w-md mx-auto">Your order has been placed successfully. We'll send you a confirmation email with details shortly.</p>
        <div className="flex justify-center space-x-4">
          <button onClick={() => navigate('/products')} className="btn-primary px-8 py-4">Continue Shopping</button>
          <button onClick={() => navigate('/profile')} className="btn-outline px-8 py-4">View My Orders</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-12">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-8">
            <section className="card p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Truck size={20} className="mr-2 text-primary" /> Shipping Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold">Full Name</label>
                  <input type="text" value={user?.name || ''} readOnly className="input-field bg-slate-50" placeholder="John Doe" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold">Address</label>
                  <input 
                    name="address"
                    type="text" 
                    required 
                    className="input-field" 
                    placeholder="123 Street Name" 
                    value={shippingAddress.address}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">City</label>
                  <input 
                    name="city"
                    type="text" 
                    required 
                    className="input-field" 
                    placeholder="New York" 
                    value={shippingAddress.city}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Zip Code</label>
                  <input 
                    name="postalCode"
                    type="text" 
                    required 
                    className="input-field" 
                    placeholder="10001" 
                    value={shippingAddress.postalCode}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold">Country</label>
                  <input 
                    name="country"
                    type="text" 
                    required 
                    className="input-field" 
                    placeholder="India" 
                    value={shippingAddress.country}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </section>

            <section className="card p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <CreditCard size={20} className="mr-2 text-primary" /> Payment Method
              </h3>
              <div className="space-y-6">
                <div 
                  className={`p-4 border-2 rounded-xl flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'Stripe' ? 'border-primary bg-primary/5' : 'border-slate-100 hover:border-slate-200'}`}
                  onClick={() => setPaymentMethod('Stripe')}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-8 bg-slate-200 rounded flex items-center justify-center">
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Credit / Debit Card</p>
                      <p className="text-xs text-secondary">Secure payment via Stripe</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-4 ${paymentMethod === 'Stripe' ? 'border-primary bg-white' : 'border-slate-200'}`}></div>
                </div>
                
                <div 
                  className={`p-4 border-2 rounded-xl flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'PayPal' ? 'border-primary bg-primary/5' : 'border-slate-100 hover:border-slate-200'}`}
                  onClick={() => setPaymentMethod('PayPal')}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-8 bg-[#003087] rounded flex items-center justify-center text-white text-[10px] font-bold">
                      PayPal
                    </div>
                    <div>
                      <p className="font-bold text-sm">PayPal</p>
                      <p className="text-xs text-secondary">Fast and secure login</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-4 ${paymentMethod === 'PayPal' ? 'border-primary bg-white' : 'border-slate-200'}`}></div>
                </div>

                {paymentMethod === 'Stripe' && (
                  <div className="mt-6 space-y-4 pt-4 border-t border-slate-100">
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Card Number</label>
                      <input type="text" className="input-field" placeholder="**** **** **** ****" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold">Expiry Date</label>
                        <input type="text" className="input-field" placeholder="MM/YY" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold">CVV</label>
                        <input type="text" className="input-field" placeholder="***" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>

            <button 
              type="submit" 
              disabled={isProcessing}
              className="w-full btn-primary py-4 text-lg font-bold flex items-center justify-center space-x-2"
            >
              {isProcessing ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <ShieldCheck size={20} />
                  <span>Pay ${cartTotal.toFixed(2)} Now</span>
                </>
              )}
            </button>
          </form>
        </div>

        <div className="lg:col-span-1">
          <div className="card p-8 sticky top-24">
            <h3 className="text-xl font-bold mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex items-center space-x-4">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-grow">
                    <p className="text-sm font-bold line-clamp-1">{item.name}</p>
                    <p className="text-xs text-secondary">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="pt-6 border-t border-slate-100 space-y-4">
              <div className="flex justify-between text-secondary text-sm">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-secondary text-sm">
                <span>Shipping</span>
                <span className="text-accent font-bold">Free</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
