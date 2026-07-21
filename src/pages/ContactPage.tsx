import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Clock, Link as LinkIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';

const ContactPage = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  
  const onSubmit = (data: any) => {
    console.log(data);
    alert('Message sent successfully! Our AI support agent will reply shortly.');
    reset();
  };

  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden">
      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">Touch</span></h1>
          <p className="text-gray-400">Have questions about NutriGo AI? We're here to help.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="glass p-10 rounded-3xl border border-white/5">
            <h2 className="text-2xl font-bold mb-8">Send us a message</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                  <input 
                    {...register('firstName', { required: true })} 
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors"
                    placeholder="John"
                  />
                  {errors.firstName && <span className="text-red-500 text-xs mt-1">This field is required</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                  <input 
                    {...register('lastName', { required: true })} 
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors"
                    placeholder="Doe"
                  />
                  {errors.lastName && <span className="text-red-500 text-xs mt-1">This field is required</span>}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input 
                  {...register('email', { required: true, pattern: /^\S+@\S+$/i })} 
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors"
                  placeholder="john@example.com"
                />
                {errors.email && <span className="text-red-500 text-xs mt-1">Valid email is required</span>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  {...register('message', { required: true })} 
                  rows={5}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors resize-none custom-scrollbar"
                  placeholder="How can we help you?"
                ></textarea>
                {errors.message && <span className="text-red-500 text-xs mt-1">This field is required</span>}
              </div>
              
              <button type="submit" className="w-full bg-secondary text-black font-bold py-4 rounded-xl flex justify-center items-center gap-2 hover:bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all">
                <Send size={18} /> Send Message
              </button>
            </form>
          </motion.div>
          
          {/* Info & Map */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                  <MapPin size={24} />
                </div>
                <h3 className="text-lg font-bold mb-2">Headquarters</h3>
                <p className="text-gray-400 text-sm leading-relaxed">123 AI Innovation Drive<br/>Silicon Valley, CA 94025<br/>United States</p>
              </div>
              <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Mail size={24} />
                </div>
                <h3 className="text-lg font-bold mb-2">Email Us</h3>
                <p className="text-gray-400 text-sm">hello@nutrigo.ai<br/>support@nutrigo.ai</p>
              </div>
              <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-4">
                  <Phone size={24} />
                </div>
                <h3 className="text-lg font-bold mb-2">Call Us</h3>
                <p className="text-gray-400 text-sm">+1 (800) 123-4567<br/>Emergency: 911</p>
              </div>
              <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white mb-4">
                  <Clock size={24} />
                </div>
                <h3 className="text-lg font-bold mb-2">Business Hours</h3>
                <p className="text-gray-400 text-sm">Mon-Fri: 9am - 8pm<br/>Sat-Sun: 10am - 6pm</p>
              </div>
            </div>

            {/* Google Map Mock */}
            <div className="glass flex-grow rounded-3xl border border-white/5 overflow-hidden relative min-h-[200px]">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-40"></div>
              <div className="absolute inset-0 bg-black/50"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black/80 backdrop-blur-md border border-white/10 px-6 py-3 rounded-xl flex items-center gap-3">
                  <MapPin className="text-secondary" /> <span className="font-bold">NutriGo HQ</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass p-6 rounded-3xl border border-white/5 flex justify-center gap-6">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white hover:text-secondary"><LinkIcon /></a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white hover:text-secondary"><LinkIcon /></a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white hover:text-secondary"><LinkIcon /></a>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
