import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Activity, Zap, Database, Cpu, Leaf, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: <Brain className="text-primary w-8 h-8" />,
    title: 'Predictive AI Modeling',
    description: 'Our proprietary neural networks analyze your past eating habits to predict your cravings and suggest meals before you even know you want them.',
    delay: 0.1
  },
  {
    icon: <Activity className="text-secondary w-8 h-8" />,
    title: 'Real-time Bio-Sync',
    description: 'Connects seamlessly with Apple Health, Fitbit, and Oura Ring to dynamically adjust your macronutrient requirements based on daily activity.',
    delay: 0.2
  },
  {
    icon: <Database className="text-accent w-8 h-8" />,
    title: 'Global Nutritional Database',
    description: 'Access over 5 million verified food items with pinpoint accuracy. Every ingredient is cross-referenced with clinical dietary standards.',
    delay: 0.3
  },
  {
    icon: <Cpu className="text-primary w-8 h-8" />,
    title: 'Smart Grocery Automation',
    description: 'Never run out of healthy options. Our AI automatically builds your grocery list and can even dispatch orders to local delivery partners.',
    delay: 0.4
  },
  {
    icon: <Zap className="text-secondary w-8 h-8" />,
    title: 'Instant Recipe Generation',
    description: 'Tell the AI what ingredients are in your fridge, and get a Michelin-star quality, health-optimized recipe in milliseconds.',
    delay: 0.5
  },
  {
    icon: <Leaf className="text-accent w-8 h-8" />,
    title: 'Carbon Footprint Tracking',
    description: 'Eat healthy for yourself and the planet. We calculate the environmental impact of every meal you log, gamifying sustainability.',
    delay: 0.6
  }
];

const FeaturesPage = () => {
  return (
    <div className="pt-24 pb-20 overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute top-40 -left-64 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-96 -right-64 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black mb-6 leading-tight"
          >
            The Intelligence <br /> Behind <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">Your Health</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400"
          >
            NutriGo AI isn't just a calorie counter. It's a highly sophisticated machine learning engine designed to optimize human performance through nutrition.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: feature.delay }}
              className="glass p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 border border-white/5 hover:border-primary/30 group"
            >
              <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/10">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-br from-black to-[#0a1510] border border-primary/20 rounded-3xl p-12 text-center max-w-4xl mx-auto relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=2000&q=80')] opacity-5 bg-cover bg-center mix-blend-screen"></div>
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-6">Ready to upgrade your biology?</h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of high performers who have already optimized their nutrition with our artificial intelligence.
            </p>
            <Link to="/food" className="inline-flex items-center gap-2 bg-primary text-black font-bold text-lg px-8 py-4 rounded-full hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all transform hover:scale-105">
              Explore Menu <ArrowRight />
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default FeaturesPage;
