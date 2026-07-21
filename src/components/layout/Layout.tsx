import React, { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import AIWidget from '../common/AIWidget';
import CartSidebar from '../common/CartSidebar';
import AuthModal from '../common/AuthModal';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar 
        onCartClick={() => setIsCartOpen(true)} 
        onAuthClick={() => setIsAuthOpen(true)} 
      />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
      <AIWidget />
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default Layout;
