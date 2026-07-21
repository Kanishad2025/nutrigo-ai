import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, User as UserIcon, LogOut, Bot, Scan } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCartStore } from '../../store/useCartStore';
import { useAuthStore } from '../../store/useAuthStore';

const Navbar = ({ onCartClick, onAuthClick }: { onCartClick: () => void, onAuthClick: () => void }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const cartItemsCount = useCartStore(state => state.items.reduce((total, item) => total + item.quantity, 0));
  const { user, logout, initAuthListener } = useAuthStore();

  useEffect(() => {
    initAuthListener();
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/70 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold flex items-center gap-2">
          <span className="text-primary text-3xl">Nutri</span>
          <span className="text-white">Go</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent ml-1 text-sm font-black tracking-widest uppercase">AI</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/features" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Features</Link>
          <Link to="/food" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Menu</Link>
          <Link to="/compare" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Compare</Link>
          <Link to="/analytics" className="text-sm font-medium text-emerald-400 hover:text-white transition-colors flex items-center gap-1">Dashboard</Link>
          <Link to="/planner" className="text-sm font-medium text-primary hover:text-white transition-colors flex items-center gap-1"><Bot size={14}/> AI Planner</Link>
          <Link to="/scanner" className="text-sm font-medium text-secondary hover:text-white transition-colors flex items-center gap-1"><Scan size={14}/> Scanner</Link>
          <Link to="/pricing" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Pricing</Link>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="relative group">
            <button className="relative text-gray-300 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
              <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center text-white border border-black">
                3
              </span>
            </button>
            <div className="absolute top-full mt-2 right-0 w-80 bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all translate-y-2 group-hover:translate-y-0">
              <h4 className="font-bold border-b border-white/10 pb-2 mb-2 text-sm">Notifications</h4>
              <div className="flex flex-col gap-2">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <p className="text-sm font-semibold text-primary">Time to hydrate! 💧</p>
                  <p className="text-xs text-gray-400 mt-1">You haven't logged water in 4 hours.</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <p className="text-sm font-semibold text-secondary">Order Delivered 🚀</p>
                  <p className="text-xs text-gray-400 mt-1">Your Grilled Chicken Bowl is at the door.</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <p className="text-sm font-semibold text-accent">Goal Reached! 🎯</p>
                  <p className="text-xs text-gray-400 mt-1">You hit your protein goal for today.</p>
                </div>
              </div>
            </div>
          </div>

          <button onClick={onCartClick} className="relative text-gray-300 hover:text-white transition-colors">
            <ShoppingCart size={24} />
            {cartItemsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center text-black">
                {cartItemsCount}
              </span>
            )}
          </button>
          
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/profile" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 transition-colors">
                <UserIcon size={16} className="text-primary"/>
                <span className="text-sm font-semibold text-primary">{user.email?.split('@')[0]}</span>
              </Link>
              <button onClick={logout} className="text-gray-400 hover:text-red-400 transition-colors">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button onClick={onAuthClick} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/10 px-5 py-2.5 rounded-full backdrop-blur-md transition-all text-sm font-semibold">
              <UserIcon size={16} />
              Sign In
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 flex flex-col p-6 gap-6 md:hidden"
        >
          <Link to="/features" className="text-lg font-medium text-gray-300 hover:text-white">Features</Link>
          <Link to="/food" className="text-lg font-medium text-gray-300 hover:text-white">Menu</Link>
          <Link to="/analytics" className="text-lg font-medium text-gray-300 hover:text-white">Analytics</Link>
          <Link to="/pricing" className="text-lg font-medium text-gray-300 hover:text-white">Pricing</Link>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
