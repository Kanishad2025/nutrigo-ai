import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    category: "How AI Works",
    questions: [
      { q: "How does the AI Meal Planner generate my plan?", a: "Our AI uses your biometrics (height, weight, age), lifestyle, and goals to run millions of simulations against our nutritional database, creating a 100% optimized daily blueprint." },
      { q: "How accurate is the AI Food Scanner?", a: "The scanner uses advanced Vision AI trained on thousands of food items. It currently has a 94% accuracy rate for identifying single-item foods and estimating their caloric breakdown." }
    ]
  },
  {
    category: "Orders & Delivery",
    questions: [
      { q: "What are your delivery areas?", a: "We currently deliver to all major metropolitan areas via our automated drone fleet and electric vehicle network. Enter your address at checkout to confirm." },
      { q: "Can I track my order in real-time?", a: "Yes! Once you place an order, you'll be redirected to an animated tracking timeline that shows exactly when your food is being prepared and delivered." }
    ]
  },
  {
    category: "Billing & Subscriptions",
    questions: [
      { q: "What is your refund policy?", a: "If you're not 100% satisfied with your meal, let us know within 2 hours of delivery and we'll refund the full amount in Healthy Points to your account." },
      { q: "How do Healthy Rewards work?", a: "Every healthy meal you order earns points. You also earn points for logging water or hitting calorie goals. 100 points equal a ₹100 discount on your next order." }
    ]
  }
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<string | null>("0-0");

  const toggleAccordion = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden">
      <div className="absolute top-40 -left-64 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Frequently Asked Questions</h1>
          <p className="text-gray-400">Everything you need to know about NutriGo AI and our platform.</p>
        </div>

        <div className="space-y-12">
          {faqs.map((section, sIdx) => (
            <div key={sIdx}>
              <h3 className="text-2xl font-bold mb-6 text-primary">{section.category}</h3>
              <div className="space-y-4">
                {section.questions.map((faq, qIdx) => {
                  const id = `${sIdx}-${qIdx}`;
                  const isOpen = openIndex === id;
                  
                  return (
                    <div key={qIdx} className={`glass rounded-2xl border transition-colors ${isOpen ? 'border-primary/30' : 'border-white/5 hover:border-white/20'}`}>
                      <button 
                        onClick={() => toggleAccordion(id)}
                        className="w-full flex justify-between items-center p-6 text-left"
                      >
                        <h4 className="font-bold text-lg">{faq.q}</h4>
                        <ChevronDown className={`transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-primary' : 'text-gray-500'}`} />
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mt-2">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 glass p-8 rounded-3xl border border-white/5 text-center flex flex-col items-center">
          <MessageCircle size={40} className="text-secondary mb-4" />
          <h3 className="text-2xl font-bold mb-2">Still have questions?</h3>
          <p className="text-gray-400 mb-6">Our AI support bot is available 24/7, or you can contact our human team.</p>
          <Link to="/contact" className="bg-primary text-black font-bold px-8 py-3 rounded-xl hover:bg-emerald-400 transition-colors flex items-center gap-2">
            <Mail size={18} /> Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
