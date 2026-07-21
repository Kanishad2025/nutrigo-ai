import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { Activity, Droplet, Moon, Flame, Target, Heart, Footprints, Scale, TrendingDown, Sparkles, History, Plus, CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { fetchDashboardData, logWaterIntake, type DashboardData } from '../services/dashboardService';

const AnalyticsPage = () => {
  const { user } = useAuthStore();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'water' | 'history'>('overview');
  const [historyFilter, setHistoryFilter] = useState('7d');

  // Water Tracker State
  const [currentWater, setCurrentWater] = useState(0);

  const reloadData = async () => {
    if (user) {
      try {
        const dashData = await fetchDashboardData(user.uid, user.email || '', user.displayName || 'Healthy User');
        setData(dashData);
        setCurrentWater(dashData.weeklyStats[dashData.weeklyStats.length - 1].water);
      } catch (err: any) {
        console.error(err);
      }
    }
  };

  useEffect(() => {
    const loadData = async () => {
      if (user) {
        setLoading(true);
        setError(null);
        try {
          const dashData = await fetchDashboardData(user.uid, user.email || '', user.displayName || 'Healthy User');
          setData(dashData);
          setCurrentWater(dashData.weeklyStats[dashData.weeklyStats.length - 1].water);
        } catch (err: any) {
          setError(err.message || "Failed to load dashboard data.");
        } finally {
          setLoading(false);
        }
      }
    };
    loadData();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold">Please log in to view your dashboard.</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 flex-col gap-4 text-center px-4">
        <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        </div>
        <h2 className="text-2xl font-bold text-white">Oops, something went wrong</h2>
        <p className="text-red-400 max-w-md bg-red-500/10 p-4 rounded-xl border border-red-500/20">{error}</p>
        <button onClick={() => window.location.reload()} className="mt-4 bg-white/10 hover:bg-white/20 px-6 py-2 rounded-full transition-colors">Try Again</button>
      </div>
    );
  }

  if (loading || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 flex-col gap-4">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 font-medium">Loading your health data & AI insights...</p>
      </div>
    );
  }

  const today = data.weeklyStats[data.weeklyStats.length - 1];

  const handleAddWater = async (amount: number) => {
    setCurrentWater(prev => {
      const newAmount = prev + amount;
      logWaterIntake(user.uid, amount).then(() => reloadData());
      return newAmount;
    });
  };

  const waterGoal = data.profile.waterIntakeGoal;
  const waterPercentage = Math.min((currentWater / waterGoal) * 100, 100);

  const getFilteredHistory = () => {
    if (historyFilter === 'today') return data.weeklyStats.slice(-1);
    if (historyFilter === '7d') return data.weeklyStats;
    if (historyFilter === '30d') {
      // Duplicate for dummy 30d view
      return [...data.weeklyStats, ...data.weeklyStats, ...data.weeklyStats, ...data.weeklyStats];
    }
    return data.weeklyStats;
  };

  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden">
      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">Health <span className="text-primary">Dashboard</span></h1>
            <p className="text-gray-400">Track your progress, biometrics, and AI-driven nutrition insights.</p>
          </div>
          <div className="flex bg-white/5 border border-white/10 rounded-xl p-1">
            <button onClick={() => setActiveTab('overview')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'overview' ? 'bg-primary text-black' : 'text-gray-400 hover:text-white'}`}>Overview</button>
            <button onClick={() => setActiveTab('water')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'water' ? 'bg-secondary text-black' : 'text-gray-400 hover:text-white'}`}><Droplet size={14}/> Water</button>
            <button onClick={() => setActiveTab('history')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'history' ? 'bg-accent text-black' : 'text-gray-400 hover:text-white'}`}><History size={14}/> History</button>
          </div>
        </div>

        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* AI Insight Box */}
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 p-6 rounded-3xl mb-8 flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Sparkles size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1 text-white">AI Health Insight</h3>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">{data.insights}</p>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="glass p-6 rounded-3xl border border-white/5">
                <h3 className="text-gray-400 text-sm mb-1">Calories</h3>
                <p className="text-2xl font-bold">{today.calories}</p>
              </div>
              <div className="glass p-6 rounded-3xl border border-white/5">
                <h3 className="text-gray-400 text-sm mb-1">Protein</h3>
                <p className="text-2xl font-bold">{today.protein}g</p>
              </div>
              <div className="glass p-6 rounded-3xl border border-white/5">
                <h3 className="text-gray-400 text-sm mb-1">Current Weight</h3>
                <p className="text-2xl font-bold">{today.weight} kg</p>
              </div>
              <div className="glass p-6 rounded-3xl border border-white/5">
                <h3 className="text-gray-400 text-sm mb-1">Steps</h3>
                <p className="text-2xl font-bold">{today.steps}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="glass p-8 rounded-3xl border border-white/5">
                <h3 className="text-xl font-bold mb-6">Calorie Intake</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.weeklyStats}>
                      <defs>
                        <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                      <XAxis dataKey="date" stroke="#666" axisLine={false} />
                      <YAxis stroke="#666" axisLine={false} tickLine={false} />
                      <RechartsTooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }}/>
                      <Area type="monotone" dataKey="calories" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCalories)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="glass p-8 rounded-3xl border border-white/5">
                <h3 className="text-xl font-bold mb-6">Weight Progress</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.weeklyStats}>
                      <defs>
                        <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                      <XAxis dataKey="date" stroke="#666" axisLine={false} />
                      <YAxis domain={['dataMin - 1', 'dataMax + 1']} stroke="#666" axisLine={false} tickLine={false} />
                      <RechartsTooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }}/>
                      <Area type="monotone" dataKey="weight" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorWeight)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'water' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Hydration Tracker</h2>
              <p className="text-secondary">{waterPercentage >= 100 ? "Hydration goal completed!" : "Time to drink water!"}</p>
            </div>

            <div className="relative w-64 h-64 mb-12">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
                <motion.circle 
                  cx="50" cy="50" r="45" fill="none" 
                  stroke="#06b6d4" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={`${(waterPercentage / 100) * 283} 283`}
                  initial={{ strokeDasharray: "0 283" }}
                  animate={{ strokeDasharray: `${(waterPercentage / 100) * 283} 283` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Droplet size={40} className="text-secondary mb-2" />
                <h3 className="text-3xl font-black">{currentWater.toFixed(1)}L</h3>
                <p className="text-gray-400 text-sm">/ {waterGoal}L</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 w-full max-w-lg">
              <button onClick={() => handleAddWater(0.25)} className="bg-white/5 hover:bg-secondary/20 border border-secondary/30 text-white font-bold py-4 rounded-2xl flex flex-col items-center gap-2 transition-colors">
                <Plus size={20} className="text-secondary" /> 250 ml
              </button>
              <button onClick={() => handleAddWater(0.5)} className="bg-white/5 hover:bg-secondary/20 border border-secondary/30 text-white font-bold py-4 rounded-2xl flex flex-col items-center gap-2 transition-colors">
                <Plus size={20} className="text-secondary" /> 500 ml
              </button>
              <button onClick={() => handleAddWater(1.0)} className="bg-white/5 hover:bg-secondary/20 border border-secondary/30 text-white font-bold py-4 rounded-2xl flex flex-col items-center gap-2 transition-colors">
                <Plus size={20} className="text-secondary" /> 1 Litre
              </button>
            </div>
          </motion.div>
        )}

        {activeTab === 'history' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Nutrition History</h2>
              <select value={historyFilter} onChange={(e) => setHistoryFilter(e.target.value)} className="bg-black/40 border border-white/10 rounded-xl p-2 text-white text-sm custom-select">
                <option value="today">Today</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
              </select>
            </div>
            
            <div className="glass p-8 rounded-3xl border border-white/5 mb-8">
              <h3 className="text-xl font-bold mb-6">Macro History</h3>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={getFilteredHistory()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="date" stroke="#666" axisLine={false} />
                    <YAxis stroke="#666" axisLine={false} tickLine={false} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }}/>
                    <Bar dataKey="protein" stackId="a" fill="#10b981" />
                    <Bar dataKey="carbs" stackId="a" fill="#06b6d4" />
                    <Bar dataKey="fat" stackId="a" fill="#f97316" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-accent/10 border border-accent/20 p-6 rounded-2xl flex gap-4">
              <History className="text-accent shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-white mb-1">Historical Insight</h4>
                <p className="text-gray-300 text-sm">Your protein intake increased by 18% this month, and you maintained your calorie goal for 6 consecutive days. Excellent consistency!</p>
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default AnalyticsPage;
