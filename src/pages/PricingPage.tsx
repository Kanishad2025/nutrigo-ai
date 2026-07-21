import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const plans = [
  { name: 'Free', price: '$0', desc: 'Basic AI recommendations', features: ['Daily meal suggestions', 'Basic calorie tracking', 'Standard delivery'] },
  { name: 'Premium', price: '$19.99', desc: 'Advanced AI & Analytics', features: ['Personalized AI diets', 'Full macro tracking', 'Priority delivery', 'Junk food delay AI', 'Reward multiplier'], highlighted: true },
  { name: 'Family', price: '$39.99', desc: 'Healthy eating for everyone', features: ['Up to 4 profiles', 'Family health dashboard', 'Bulk order discounts', 'Shared rewards'] },
  { name: 'Enterprise', price: 'Custom', desc: 'For corporate wellness', features: ['Employee health tracking', 'Catering integration', 'Dedicated account manager', 'Custom AI models'] }
];

const PricingPage = () => {
  return (
    <div className="container mx-auto px-6 md:px-12 py-20 text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Simple, transparent <span className="text-primary">pricing</span></h1>
        <p className="text-gray-400 text-lg">Invest in your health with our AI-powered nutrition plans. Upgrade anytime.</p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plans.map((plan, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`glass-card p-8 flex flex-col relative text-left transition-all hover:y-[-5px] ${plan.highlighted ? 'border-primary/50 shadow-[0_0_30px_rgba(16,185,129,0.15)] scale-105 z-10' : ''}`}
          >
            {plan.highlighted && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary text-black text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1"><Star size={12} /> Most Popular</div>}
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <p className="text-gray-400 text-sm mb-6 h-10">{plan.desc}</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold">{plan.price}</span>
              {plan.price !== 'Custom' && <span className="text-gray-500">/mo</span>}
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              {plan.features.map((feature, fIdx) => (
                <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-300">
                  <Check size={18} className="text-primary shrink-0 mt-0.5" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.highlighted ? 'bg-primary text-black hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]' : 'bg-white/5 hover:bg-white/10'}`}>
              Choose {plan.name}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PricingPage;
