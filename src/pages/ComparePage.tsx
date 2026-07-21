import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRightLeft, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';
import { allFoods } from '../data/menu';
import { generateComparisonInsight, saveComparison } from '../services/compareService';
import { useAuthStore } from '../store/useAuthStore';
import { getUserProfile } from '../services/userService';

const ComparePage = () => {
  const { user } = useAuthStore();
  const [food1Id, setFood1Id] = useState<number | null>(1);
  const [food2Id, setFood2Id] = useState<number | null>(2);
  const [insight, setInsight] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [goal, setGoal] = useState('General Health');

  useEffect(() => {
    if (user) {
      getUserProfile(user.uid, user.email || '', user.displayName || '').then(p => {
        if (p.fitnessGoal) setGoal(p.fitnessGoal);
      });
    }
  }, [user]);

  const food1 = allFoods.find(f => f.id === food1Id);
  const food2 = allFoods.find(f => f.id === food2Id);

  const handleCompare = async () => {
    if (!food1 || !food2) return;
    setIsAnalyzing(true);
    const result = await generateComparisonInsight(food1, food2, goal);
    setInsight(result);
    setIsAnalyzing(false);
    if (user) {
      saveComparison(user.uid, food1, food2, result);
    }
  };

  const getWinner = (metric: string, v1: string, v2: string, reverse: boolean = false) => {
    const n1 = parseFloat(v1.replace(/[^0-9.]/g, ''));
    const n2 = parseFloat(v2.replace(/[^0-9.]/g, ''));
    if (n1 === n2) return 'tie';
    const isV1Winner = reverse ? n1 < n2 : n1 > n2;
    return isV1Winner ? 1 : 2;
  };

  const metrics = [
    { label: 'Calories', key: 'cals', reverse: true }, // lower is better
    { label: 'Protein', key: 'protein', reverse: false }, // higher is better
    { label: 'Carbs', key: 'carbs', reverse: true },
    { label: 'Fat', key: 'fat', reverse: true },
    { label: 'Fiber', key: 'fiber', reverse: false },
    { label: 'Sugar', key: 'sugar', reverse: true },
    { label: 'Sodium', key: 'sodium', reverse: true },
    { label: 'Price', key: 'price', reverse: true },
    { label: 'Healthy Score', key: 'score', reverse: false },
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden">
      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Food <span className="text-secondary">Comparison</span></h1>
          <p className="text-gray-400">Side-by-side nutritional analysis powered by AI.</p>
        </div>

        {/* Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center mb-12">
          <div className="glass p-4 rounded-3xl border border-white/10">
            <label className="block text-sm font-medium text-gray-400 mb-2 px-2">Select Item 1</label>
            <select 
              value={food1Id || ''} 
              onChange={(e) => setFood1Id(Number(e.target.value))}
              className="w-full bg-black/40 border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-secondary custom-select font-bold"
            >
              {allFoods.map(f => <option key={f.id} value={f.id} className="bg-[#0a1510]">{f.name}</option>)}
            </select>
          </div>
          
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center text-secondary border border-secondary/30">
              <ArrowRightLeft size={24} />
            </div>
          </div>

          <div className="glass p-4 rounded-3xl border border-white/10">
            <label className="block text-sm font-medium text-gray-400 mb-2 px-2">Select Item 2</label>
            <select 
              value={food2Id || ''} 
              onChange={(e) => setFood2Id(Number(e.target.value))}
              className="w-full bg-black/40 border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-secondary custom-select font-bold"
            >
              {allFoods.map(f => <option key={f.id} value={f.id} className="bg-[#0a1510]">{f.name}</option>)}
            </select>
          </div>
        </div>

        {food1 && food2 && (
          <div className="glass p-8 rounded-3xl border border-white/5">
            <div className="flex justify-center mb-8">
              <button 
                onClick={handleCompare}
                disabled={isAnalyzing}
                className="bg-secondary text-black font-bold px-8 py-4 rounded-xl flex items-center gap-2 hover:bg-cyan-400 transition-colors disabled:opacity-50"
              >
                {isAnalyzing ? <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div> : <Sparkles size={20} />}
                {isAnalyzing ? 'Analyzing Macros...' : 'Generate AI Insight'}
              </button>
            </div>

            <AnimatePresence>
              {insight && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="bg-secondary/10 border border-secondary/20 p-6 rounded-2xl mb-10 flex gap-4"
                >
                  <Sparkles className="text-secondary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1">AI Recommendation (Goal: {goal})</h4>
                    <p className="text-gray-300 leading-relaxed">{insight}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-3 gap-4 mb-6 px-4">
              <div className="text-center">
                <img src={food1.img} className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-white/5" alt={food1.name}/>
                <h3 className="font-bold text-lg">{food1.name}</h3>
              </div>
              <div className="flex items-center justify-center font-bold text-gray-500 uppercase tracking-widest text-sm">VS</div>
              <div className="text-center">
                <img src={food2.img} className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-white/5" alt={food2.name}/>
                <h3 className="font-bold text-lg">{food2.name}</h3>
              </div>
            </div>

            <div className="space-y-2">
              {metrics.map(m => {
                const val1 = (food1 as any)[m.key];
                const val2 = (food2 as any)[m.key];
                const winner = getWinner(m.key, val1, val2, m.reverse);
                
                return (
                  <div key={m.key} className="grid grid-cols-3 gap-4 items-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <div className={`text-center font-bold flex justify-center items-center gap-2 ${winner === 1 ? 'text-secondary' : 'text-gray-400'}`}>
                      {winner === 1 && <Trophy size={16} />} {val1}
                    </div>
                    <div className="text-center text-sm font-medium text-gray-500 uppercase">{m.label}</div>
                    <div className={`text-center font-bold flex justify-center items-center gap-2 ${winner === 2 ? 'text-secondary' : 'text-gray-400'}`}>
                      {val2} {winner === 2 && <Trophy size={16} />}
                    </div>
                  </div>
                )
              })}
              <div className="grid grid-cols-3 gap-4 items-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                 <div className="text-center text-gray-400 text-sm">{food1.vitamins}</div>
                 <div className="text-center text-sm font-medium text-gray-500 uppercase">Vitamins</div>
                 <div className="text-center text-gray-400 text-sm">{food2.vitamins}</div>
              </div>
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparePage;
