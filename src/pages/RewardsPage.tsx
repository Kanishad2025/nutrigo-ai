import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Gift, Shield, CheckCircle, Zap, TrendingUp, History } from 'lucide-react';

const rewards = [
  { id: 1, title: '₹100 Discount', points: 100, icon: <Gift size={24} />, color: 'text-secondary' },
  { id: 2, title: 'Free Healthy Dessert', points: 500, icon: <Star size={24} />, color: 'text-primary' },
  { id: 3, title: 'Free Delivery Month', points: 1500, icon: <Zap size={24} />, color: 'text-accent' },
];

const achievements = [
  { id: 1, title: 'Salad Master', desc: 'Ordered 10 healthy salads', unlocked: true },
  { id: 2, title: 'Calorie Crusher', desc: 'Stayed under calorie goal for 7 days', unlocked: true },
  { id: 3, title: 'Hydration Hero', desc: 'Logged 2L of water daily for a month', unlocked: false },
  { id: 4, title: 'Early Bird', desc: 'Ordered breakfast before 8 AM 5 times', unlocked: false },
];

const history = [
  { id: 1, action: 'Ordered Grilled Salmon', points: '+20', date: 'Today, 2:30 PM' },
  { id: 2, action: 'Logged Water Intake', points: '+5', date: 'Today, 10:00 AM' },
  { id: 3, action: 'Redeemed ₹100 Discount', points: '-100', date: 'Yesterday' },
  { id: 4, action: 'Hit Weekly Goal', points: '+50', date: '2 days ago' },
];

const RewardsPage = () => {
  const currentPoints = 1250;
  const nextRewardThreshold = 1500;
  const progressPercent = (currentPoints / nextRewardThreshold) * 100;

  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden">
      <div className="absolute top-40 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Healthy <span className="text-accent">Rewards</span></h1>
            <p className="text-gray-400">Earn points for eating healthy and completing challenges. 100 points = ₹100 discount.</p>
          </div>
          
          <div className="glass p-6 rounded-3xl flex items-center gap-6 border border-accent/30 bg-accent/5">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
              <Trophy size={32} className="text-accent" />
            </div>
            <div className="w-48">
              <p className="text-gray-400 text-sm mb-1">Your Balance</p>
              <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent mb-2">{currentPoints} <span className="text-lg text-gray-500 font-bold">pts</span></h2>
              <div className="w-full bg-black/50 h-2 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  className="bg-accent h-full"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">{nextRewardThreshold - currentPoints} points to Free Delivery Month</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Redeem Section */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Gift className="text-primary" /> Redeem Rewards
            </h3>
            <div className="space-y-4 mb-12">
              {rewards.map((reward, idx) => (
                <motion.div 
                  key={reward.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass p-6 rounded-3xl flex items-center justify-between group hover:border-primary/30 transition-all border border-white/5"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${reward.color}`}>
                      {reward.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{reward.title}</h4>
                      <p className="text-sm font-semibold bg-white/10 px-2 py-0.5 rounded inline-block">{reward.points} points</p>
                    </div>
                  </div>
                  <button className={`px-8 py-3 rounded-xl font-bold transition-all ${
                    currentPoints >= reward.points 
                    ? 'bg-primary text-black hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]' 
                    : 'bg-white/10 text-gray-500 cursor-not-allowed'
                  }`}>
                    Redeem
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Achievements Section */}
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Shield className="text-secondary" /> Achievements & Badges
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {achievements.map((acc, idx) => (
                <motion.div 
                  key={acc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`glass p-6 rounded-3xl border flex flex-col gap-4 ${acc.unlocked ? 'border-primary/30' : 'border-white/5 opacity-60 grayscale'}`}
                >
                  <div className="flex justify-between items-start">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${acc.unlocked ? 'bg-primary/20 text-primary' : 'bg-white/10 text-gray-500'}`}>
                      <Trophy size={20} />
                    </div>
                    {acc.unlocked && <CheckCircle size={24} className="text-primary" />}
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{acc.title}</h4>
                    <p className="text-sm text-gray-400">{acc.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Points History */}
          <div className="lg:col-span-1">
            <div className="glass p-8 rounded-3xl border border-white/5 h-full">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <History className="text-accent" /> Points History
              </h3>
              <div className="space-y-6">
                {history.map(item => (
                  <div key={item.id} className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0">
                    <div>
                      <p className="font-medium text-sm mb-1">{item.action}</p>
                      <p className="text-xs text-gray-500">{item.date}</p>
                    </div>
                    <span className={`font-bold ${item.points.startsWith('+') ? 'text-primary' : 'text-red-400'}`}>
                      {item.points}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RewardsPage;
