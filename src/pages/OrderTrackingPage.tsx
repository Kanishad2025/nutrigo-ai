import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Utensils, Truck, CheckCircle, ChevronLeft, MapPin, Clock } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

const OrderTrackingPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Mock tracking stages
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;
      try {
        const docRef = doc(db, 'orders', orderId);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setOrder({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchOrder();
    
    // Simulate order progress
    const timer1 = setTimeout(() => setCurrentStage(1), 3000);
    const timer2 = setTimeout(() => setCurrentStage(2), 7000);
    const timer3 = setTimeout(() => setCurrentStage(3), 12000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [orderId]);

  const stages = [
    { icon: <Package />, label: 'Order Confirmed', time: '12:05 PM' },
    { icon: <Utensils />, label: 'Preparing Food', time: '12:10 PM' },
    { icon: <Truck />, label: 'Out For Delivery', time: '12:25 PM' },
    { icon: <CheckCircle />, label: 'Delivered', time: '12:40 PM' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20 text-center px-6">
        <h1 className="text-4xl font-bold mb-4">Order Not Found</h1>
        <p className="text-gray-400 mb-8">We couldn't find the order you are looking for.</p>
        <Link to="/food" className="bg-primary text-black px-6 py-3 rounded-xl font-bold">Return to Menu</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-4xl">
        <Link to="/food" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-8">
          <ChevronLeft size={20} /> Back to Menu
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Track Your Order</h1>
            <p className="text-gray-400">Order #{order.id.slice(0, 8).toUpperCase()}</p>
          </div>
          <div className="bg-white/5 border border-white/10 px-6 py-3 rounded-xl text-center">
            <p className="text-xs text-gray-400 mb-1">Estimated Arrival</p>
            <p className="text-2xl font-black text-primary">12:40 PM</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Tracking Timeline */}
          <div className="md:col-span-2 glass p-8 rounded-3xl border border-white/5">
            <h2 className="text-2xl font-bold mb-8">Status</h2>
            
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-white/10"></div>
              
              {/* Animated Progress Line */}
              <motion.div 
                className="absolute left-6 top-6 w-0.5 bg-primary origin-top"
                initial={{ height: 0 }}
                animate={{ height: `${(currentStage / (stages.length - 1)) * 100}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />

              <div className="space-y-12 relative z-10">
                {stages.map((stage, idx) => {
                  const isActive = idx <= currentStage;
                  const isCurrent = idx === currentStage;
                  
                  return (
                    <div key={idx} className={`flex gap-6 ${isActive ? 'opacity-100' : 'opacity-40'}`}>
                      <motion.div 
                        initial={false}
                        animate={{ 
                          backgroundColor: isActive ? '#10b981' : '#1f2937',
                          color: isActive ? '#000000' : '#9ca3af',
                          scale: isCurrent ? 1.2 : 1
                        }}
                        className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-4 border-[#0a1510] z-10`}
                      >
                        {stage.icon}
                      </motion.div>
                      <div className="pt-2 flex-grow">
                        <div className="flex justify-between items-start">
                          <h3 className={`text-xl font-bold ${isActive ? 'text-white' : 'text-gray-500'}`}>{stage.label}</h3>
                          <span className="text-sm font-medium text-gray-500">{stage.time}</span>
                        </div>
                        {isCurrent && (
                          <motion.p 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="text-primary text-sm mt-1"
                          >
                            In progress...
                          </motion.p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Order Details & Delivery Info */}
          <div className="space-y-6">
            <div className="glass p-6 rounded-3xl border border-white/5">
              <div className="flex gap-4 items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Truck className="text-secondary" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Delivery Partner</p>
                  <p className="font-bold">AI Drone #402</p>
                </div>
              </div>
              <div className="border-t border-white/10 pt-4 mt-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-gray-400 shrink-0 mt-1" size={16} />
                  <p className="text-sm text-gray-300">{order.address}</p>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-3xl border border-white/5">
              <h3 className="font-bold mb-4">Order Items</h3>
              <div className="space-y-3">
                {order.items?.map((item: any) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-400">{item.quantity}x {item.name}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 mt-4 pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-primary">${order.total?.toFixed(2)}</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
