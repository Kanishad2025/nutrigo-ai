import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Target, Eye, Users, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden">
      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tight"
          >
            Decoding <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Nutrition</span> with AI
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 leading-relaxed"
          >
            We are a team of data scientists and nutritionists on a mission to democratize healthy eating through advanced artificial intelligence and autonomous delivery.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {[
            { label: 'Meals Delivered', value: '1.2M+' },
            { label: 'AI Accuracy', value: '98.5%' },
            { label: 'Active Users', value: '250k+' },
            { label: 'Drone Fleet', value: '450' }
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl border border-white/5 text-center"
            >
              <h3 className="text-3xl md:text-4xl font-black text-white mb-2">{stat.value}</h3>
              <p className="text-sm font-medium text-primary uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div className="glass p-12 rounded-3xl border border-white/5 relative overflow-hidden group">
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary/10 rounded-full blur-[40px] group-hover:bg-primary/20 transition-colors"></div>
            <Target size={40} className="text-primary mb-6 relative z-10" />
            <h2 className="text-3xl font-bold mb-4 relative z-10">Our Mission</h2>
            <p className="text-gray-400 leading-relaxed relative z-10">
              To eliminate the friction of healthy eating by automating nutritional planning and meal preparation. We believe that everyone deserves access to personalized, optimal fuel for their bodies, calculated instantly.
            </p>
          </div>
          <div className="glass p-12 rounded-3xl border border-white/5 relative overflow-hidden group">
            <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-secondary/10 rounded-full blur-[40px] group-hover:bg-secondary/20 transition-colors"></div>
            <Eye size={40} className="text-secondary mb-6 relative z-10" />
            <h2 className="text-3xl font-bold mb-4 relative z-10">Our Vision</h2>
            <p className="text-gray-400 leading-relaxed relative z-10">
              A future where chronic diet-related illnesses are eradicated by predictive AI. We envision NutriGo becoming the operating system for human nutrition, seamlessly integrating with your biometrics to optimize your lifespan.
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="text-center mb-24">
          <h2 className="text-3xl font-bold mb-12">The Engine Behind NutriGo</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6 text-primary">
                <Cpu size={32} />
              </div>
              <h4 className="font-bold text-xl mb-3">Neural Networking</h4>
              <p className="text-gray-400 text-sm">Our proprietary LLM analyzes millions of peer-reviewed nutritional studies to generate optimal macro splits.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6 text-secondary">
                <Users size={32} />
              </div>
              <h4 className="font-bold text-xl mb-3">Computer Vision</h4>
              <p className="text-gray-400 text-sm">Our food scanner uses advanced CNNs to detect ingredients, portion sizes, and calculate caloric density from a single image.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6 text-accent">
                <Target size={32} />
              </div>
              <h4 className="font-bold text-xl mb-3">Predictive Logistics</h4>
              <p className="text-gray-400 text-sm">Meals are routed via AI drone fleet, calculating wind resistance and traffic to guarantee sub-30 minute delivery.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="glass p-12 rounded-3xl border border-white/5 text-center bg-gradient-to-br from-white/5 to-primary/5">
          <h2 className="text-3xl font-bold mb-6">Ready to upgrade your nutrition?</h2>
          <Link to="/food" className="inline-flex items-center gap-2 bg-primary text-black font-bold px-8 py-4 rounded-xl hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all">
            Explore the Menu <ChevronRight size={20} />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;
