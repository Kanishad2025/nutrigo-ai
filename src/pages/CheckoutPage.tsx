import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Truck, MapPin, CheckCircle, ChevronRight, Wallet, Building, Smartphone, Loader2 } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, getTotal, getDiscount, clearCart } = useCartStore();
  const { user } = useAuthStore();
  
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = getDiscount();
  const taxes = subtotal * 0.05; // 5% tax
  const delivery = subtotal > 50 ? 0 : 5.99;
  const total = subtotal - discount + taxes + delivery;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please log in first!");
      return;
    }
    if (!address) {
      alert("Please provide a delivery address");
      return;
    }

    setIsProcessing(true);

    try {
      // Create a timeout promise to prevent infinite hanging
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error("Network timeout: Could not connect to the database. Please check your connection.")), 8000);
      });

      const orderData = {
        userId: user.uid,
        items,
        subtotal,
        discount,
        taxes,
        delivery,
        total,
        address,
        paymentMethod,
        status: 'Confirmed',
        createdAt: new Date().toISOString(),
      };

      // Race the Firebase request against the 8-second timeout
      const orderRef = await Promise.race([
        addDoc(collection(db, 'orders'), orderData),
        timeoutPromise
      ]);

      setSuccess(true);
      clearCart();
      
      // Redirect to tracking page after animation
      setTimeout(() => {
        navigate(`/track/${orderRef.id}`);
      }, 2500);

    } catch (error: any) {
      console.error("Error placing order:", error);
      alert(error.message || "Failed to place order. Try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0 && !success) {
    return (
      <div className="pt-32 pb-20 container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
        <button onClick={() => navigate('/food')} className="bg-primary text-black px-6 py-3 rounded-xl font-bold">Go to Menu</button>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-40 -left-64 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        <h1 className="text-4xl font-bold mb-8">Secure Checkout</h1>

        {success ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="glass max-w-2xl mx-auto p-12 rounded-3xl text-center flex flex-col items-center justify-center border-primary/30"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-24 h-24 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6"
            >
              <CheckCircle size={48} />
            </motion.div>
            <h2 className="text-3xl font-bold mb-4">Payment Successful!</h2>
            <p className="text-gray-400 mb-8">Your healthy meals are being prepared. Redirecting to tracking...</p>
            <Loader2 className="animate-spin text-primary w-8 h-8" />
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Form */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Delivery Section */}
              <div className="glass p-8 rounded-3xl border border-white/5">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="text-primary" />
                  <h2 className="text-2xl font-bold">Delivery Details</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Delivery Address</label>
                    <textarea 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                      placeholder="123 Healthy Street, Apartment 4B..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors h-24 resize-none"
                    />
                  </div>
                  <div className="flex items-center gap-4 bg-primary/10 p-4 rounded-xl border border-primary/20">
                    <Truck className="text-primary" />
                    <div>
                      <h4 className="font-bold text-sm">Estimated Delivery</h4>
                      <p className="text-xs text-gray-400">25 - 35 Minutes</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Section */}
              <div className="glass p-8 rounded-3xl border border-white/5">
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="text-primary" />
                  <h2 className="text-2xl font-bold">Payment Method</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { id: 'upi', icon: <Smartphone />, label: 'UPI' },
                    { id: 'card', icon: <CreditCard />, label: 'Credit/Debit Card' },
                    { id: 'netbanking', icon: <Building />, label: 'Net Banking' },
                    { id: 'cod', icon: <Wallet />, label: 'Cash on Delivery' },
                  ].map((method) => (
                    <div 
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`cursor-pointer border p-4 rounded-xl flex items-center gap-3 transition-all ${paymentMethod === method.id ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}
                    >
                      <div className={paymentMethod === method.id ? 'text-primary' : 'text-gray-400'}>
                        {method.icon}
                      </div>
                      <span className="font-medium">{method.label}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Summary */}
            <div className="lg:col-span-1">
              <div className="glass p-8 rounded-3xl border border-white/5 sticky top-28">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {items.map(item => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-3">
                        <span className="bg-white/10 w-6 h-6 rounded flex items-center justify-center text-xs font-bold">{item.quantity}x</span>
                        <span className="text-gray-300 truncate w-32">{item.name}</span>
                      </div>
                      <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-6 border-t border-white/10 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-primary">
                      <span>Healthy Points Discount</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-400">
                    <span>Taxes (5%)</span>
                    <span>${taxes.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Delivery Charge</span>
                    <span>{delivery === 0 ? <span className="text-primary">Free</span> : `$${delivery.toFixed(2)}`}</span>
                  </div>
                </div>

                <div className="flex justify-between items-end pt-6 mt-6 border-t border-white/10">
                  <span className="text-lg">Total</span>
                  <span className="text-3xl font-black">${total.toFixed(2)}</span>
                </div>

                <button 
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="w-full mt-8 bg-gradient-to-r from-primary to-secondary text-black font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all flex justify-center items-center gap-2 disabled:opacity-50"
                >
                  {isProcessing ? <Loader2 className="animate-spin" /> : 'Place Order'} {!isProcessing && <ChevronRight size={20} />}
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
