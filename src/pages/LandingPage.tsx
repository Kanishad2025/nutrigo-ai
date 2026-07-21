import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Brain, Activity, Clock, ShieldCheck, Zap, LineChart, Star, Smartphone, Download } from 'lucide-react';
import Hero3DScene from '../components/3d/Hero3DScene';

const features = [
  {
    icon: <Brain size={32} className="text-primary" />,
    title: 'AI Meal Recommendation',
    description: 'Personalized meals based on your goals, whether it\'s weight loss, muscle building, or diabetes management.'
  },
  {
    icon: <Activity size={32} className="text-secondary" />,
    title: 'Nutrition Analysis',
    description: 'Detailed breakdown of calories, protein, carbs, fat, fiber, and sugar for every meal.'
  },
  {
    icon: <Clock size={32} className="text-accent" />,
    title: 'Smart Delivery',
    description: 'AI predicts delivery time with high accuracy, optimizing for traffic and weather conditions.'
  },
  {
    icon: <ShieldCheck size={32} className="text-primary" />,
    title: 'Healthy Reward Points',
    description: 'Earn points for healthy choices. Unlock discounts, coupons, and free deliveries.'
  },
  {
    icon: <Zap size={32} className="text-secondary" />,
    title: 'Junk Food Delay',
    description: 'Ordering too much junk food? Our AI gently suggests healthier alternatives to keep you on track.'
  },
  {
    icon: <LineChart size={32} className="text-accent" />,
    title: 'Health Dashboard',
    description: 'Track daily calories, water intake, sleep, and workouts all in one unified dashboard.'
  }
];

const foodItems = [
  { name: 'Grilled Chicken Bowl', restaurant: 'FitKitchen', price: '$12.99', calories: '450', protein: '45g', time: '25 min', score: '9.5' },
  { name: 'Avocado Quinoa Salad', restaurant: 'GreenBites', price: '$10.50', calories: '320', protein: '12g', time: '15 min', score: '9.8' },
  { name: 'Salmon Asparagus', restaurant: 'OceanFresh', price: '$16.99', calories: '520', protein: '48g', time: '30 min', score: '9.2' },
];

const LandingPage = () => {
  return (
    <div className="flex flex-col w-full">
      {/* ---------------------------------- */}
      {/* HERO SECTION */}
      {/* ---------------------------------- */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-hero-gradient z-0"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] z-0 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] z-0 animate-pulse delay-700"></div>
        
        {/* 3D Scene */}
        <Hero3DScene />
        
        <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/30 text-primary mb-6 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
              Introducing NutriGo AI 2.0
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
              Eat Smart. <br/>
              <span className="text-gradient">Live Better.</span> <br/>
              Powered by AI.
            </h1>
            <p className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">
              NutriGo AI is your personal AI nutrition assistant that recommends healthy meals, tracks calories, predicts delivery time, manages your diet, and rewards healthy eating.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-black font-bold px-8 py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all"
              >
                Get Started <ArrowRight size={20} />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass text-white font-semibold px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
              >
                <Play size={20} className="text-secondary" /> Explore Features
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------------------------------- */}
      {/* FEATURES SECTION */}
      {/* ---------------------------------- */}
      <section className="py-24 bg-black relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Intelligent <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Nutrition</span>
            </motion.h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to maintain a healthy lifestyle, automated and optimized by artificial intelligence.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card p-8 group hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------- */}
      {/* FOOD SECTION */}
      {/* ---------------------------------- */}
      <section className="py-24 bg-black/90 border-t border-white/5 relative">
        <div className="absolute right-0 top-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] z-0"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Curated For <span className="text-primary">You</span></h2>
              <p className="text-gray-400">AI-selected meals based on your current macros.</p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-sm font-semibold text-secondary hover:text-white transition-colors">
              View All <ArrowRight size={16} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {foodItems.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="glass-card overflow-hidden group flex flex-col"
              >
                <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-700 font-bold text-2xl uppercase tracking-widest opacity-20">
                    Food Image
                  </div>
                  {/* Decorative placeholder */}
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-60 group-hover:scale-110 transition-transform duration-700"></div>
                  
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/10 flex items-center gap-1 text-primary">
                    <Zap size={12} /> AI Pick
                  </div>
                  <div className="absolute top-4 right-4 bg-primary text-black font-extrabold px-2 py-1 rounded text-sm">
                    {item.score}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <span className="text-lg font-bold text-secondary">{item.price}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-4">{item.restaurant}</p>
                  
                  <div className="grid grid-cols-3 gap-2 mb-6 text-center">
                    <div className="bg-white/5 rounded-lg py-2 border border-white/5">
                      <p className="text-xs text-gray-500">Cals</p>
                      <p className="font-bold text-sm">{item.calories}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg py-2 border border-white/5">
                      <p className="text-xs text-gray-500">Protein</p>
                      <p className="font-bold text-sm">{item.protein}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg py-2 border border-white/5">
                      <p className="text-xs text-gray-500">Time</p>
                      <p className="font-bold text-sm">{item.time}</p>
                    </div>
                  </div>
                  
                  <div className="mt-auto flex gap-3">
                    <button className="flex-1 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-xl transition-colors">
                      Add to Cart
                    </button>
                    <button className="flex-1 bg-gradient-to-r from-primary to-secondary text-black font-bold py-3 rounded-xl hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all">
                      Order Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* ---------------------------------- */}
      {/* MOBILE APP SECTION */}
      {/* ---------------------------------- */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px] -translate-y-1/2"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative"
            >
              <div className="w-full max-w-sm mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-[3rem] blur-2xl opacity-20"></div>
                <div className="relative bg-gray-900 border-4 border-gray-800 rounded-[3rem] overflow-hidden shadow-2xl h-[600px] flex flex-col">
                  {/* Phone Notch */}
                  <div className="absolute top-0 inset-x-0 h-7 bg-gray-800 rounded-b-2xl w-40 mx-auto z-20"></div>
                  
                  {/* Mock App UI */}
                  <div className="bg-black flex-grow flex flex-col p-6 pt-12 relative">
                    <div className="flex justify-between items-center mb-8">
                      <div>
                        <p className="text-gray-400 text-xs">Good Morning,</p>
                        <h4 className="font-bold">Alex</h4>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center font-bold text-black">A</div>
                    </div>
                    
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
                      <h5 className="font-bold text-sm mb-2">Today's Goal</h5>
                      <div className="flex justify-between text-xs text-gray-400 mb-1"><span>Calories</span> <span>1450 / 2200</span></div>
                      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[65%]"></div>
                      </div>
                    </div>
                    
                    <h5 className="font-bold text-sm mb-4">Recommended Lunch</h5>
                    <div className="bg-white/5 border border-primary/30 rounded-2xl p-4 flex gap-4">
                      <div className="w-16 h-16 rounded-xl bg-gray-800 bg-[url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200')] bg-cover"></div>
                      <div>
                        <h6 className="font-bold text-sm text-primary">Grilled Chicken Bowl</h6>
                        <p className="text-xs text-gray-400">450 kcal • 45g Protein</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Your Health in Your <span className="text-secondary">Pocket</span></h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Take the power of NutriGo AI wherever you go. Track your meals, get real-time AI suggestions, and manage your deliveries seamlessly from our beautifully designed mobile app.
              </p>
              
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">✓</span> Real-time calorie tracking</li>
                <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">✓</span> Instant AI meal generation</li>
                <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">✓</span> Push notifications for delivery</li>
              </ul>
              
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-3 bg-white/5 border border-white/10 hover:bg-white/10 px-6 py-3 rounded-xl transition-all">
                  <Download size={24} />
                  <div className="text-left">
                    <div className="text-xs text-gray-400">Download on the</div>
                    <div className="font-bold text-sm">App Store</div>
                  </div>
                </button>
                <button className="flex items-center gap-3 bg-white/5 border border-white/10 hover:bg-white/10 px-6 py-3 rounded-xl transition-all">
                  <Smartphone size={24} />
                  <div className="text-left">
                    <div className="text-xs text-gray-400">GET IT ON</div>
                    <div className="font-bold text-sm">Google Play</div>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------------------------------- */}
      {/* TESTIMONIALS SECTION */}
      {/* ---------------------------------- */}
      <section className="py-24 bg-black/90 border-t border-white/5 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Loved by <span className="text-primary">Thousands</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">See how our AI is transforming lives through better nutrition.</p>
          </div>
          
          <div className="relative overflow-hidden w-full -mx-4 px-4 py-8">
            {/* Left and right fade overlays for seamless looping effect */}
            <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-black/90 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-black/90 to-transparent z-10 pointer-events-none"></div>

            {/* Slider Track */}
            <div className="flex gap-8 w-max animate-scroll-left hover:pause-animation">
              {[
                { name: 'Sarah Jenkins', role: 'Fitness Coach', text: 'NutriGo AI takes the guesswork out of meal prep. The macro tracking is incredibly accurate, and the food tastes amazing.', rating: 5, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
                { name: 'David Chen', role: 'Software Engineer', text: 'Working late used to mean junk food. Now, the AI preemptively orders healthy meals right when I need them. Life-changing.', rating: 5, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
                { name: 'Emily Rodriguez', role: 'Marathon Runner', text: 'The tailored carb-loading meals before my races have noticeably improved my performance. It actually understands my body.', rating: 5, img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80' },
                { name: 'Michael Ross', role: 'Busy Parent', text: 'Getting my kids to eat healthy was a struggle until NutriGo. The family plan is perfectly balanced and arrives exactly when we need it.', rating: 5, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
                { name: 'Priya Patel', role: 'Yoga Instructor', text: 'The vegan options are incredible. The AI knows exactly what micronutrients I need after a long day of teaching.', rating: 5, img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' },
                // Duplicate for seamless loop
                { name: 'Sarah Jenkins', role: 'Fitness Coach', text: 'NutriGo AI takes the guesswork out of meal prep. The macro tracking is incredibly accurate, and the food tastes amazing.', rating: 5, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
                { name: 'David Chen', role: 'Software Engineer', text: 'Working late used to mean junk food. Now, the AI preemptively orders healthy meals right when I need them. Life-changing.', rating: 5, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
                { name: 'Emily Rodriguez', role: 'Marathon Runner', text: 'The tailored carb-loading meals before my races have noticeably improved my performance. It actually understands my body.', rating: 5, img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80' },
              ].map((testimonial, idx) => (
                <div 
                  key={idx}
                  className="glass-card p-8 relative w-[400px] flex-shrink-0 cursor-default hover:border-primary/40 transition-colors"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex gap-1 text-primary">
                      {[...Array(testimonial.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                  </div>
                  <p className="text-gray-300 italic mb-8 text-sm leading-relaxed">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <img src={testimonial.img} alt={testimonial.name} className="w-12 h-12 rounded-full border-2 border-white/10 object-cover" />
                    <div>
                      <h5 className="font-bold text-sm text-white">{testimonial.name}</h5>
                      <p className="text-xs text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
