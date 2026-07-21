import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Activity, User, ArrowRight, CheckCircle, RefreshCcw, ShoppingBag, Plus, Save, Calendar as CalendarIcon, CheckSquare, Square } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { generateWeeklyPlan, saveWeeklyPlan, loadWeeklyPlan, type WeeklyPlan } from '../services/plannerService';
import { generateGroceryList, saveGroceryList, loadGroceryList, type GroceryList } from '../services/groceryService';

const MealPlannerPage = () => {
  const { user } = useAuthStore();
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [plan, setPlan] = useState<WeeklyPlan | null>(null);
  const [groceries, setGroceries] = useState<GroceryList | null>(null);
  const [activeDay, setActiveDay] = useState('Monday');
  const [view, setView] = useState<'calendar' | 'groceries'>('calendar');
  
  const [formData, setFormData] = useState({
    gender: 'male',
    age: '',
    weight: '',
    height: '',
    activity: 'sedentary',
    goal: 'weight-loss'
  });

  useEffect(() => {
    if (user) {
      loadWeeklyPlan(user.uid).then(p => {
        if (p) setPlan(p);
      });
      loadGroceryList(user.uid).then(g => {
        if (g) setGroceries(g);
      });
    }
  }, [user]);

  const handleGenerate = async () => {
    if (!user) return alert("Please sign in first.");
    setIsGenerating(true);
    const newPlan = await generateWeeklyPlan(user.uid, formData.goal, formData.activity);
    setPlan(newPlan);
    await saveWeeklyPlan(user.uid, newPlan);
    setIsGenerating(false);
  };

  const handleGenerateGroceries = async () => {
    if (!user || !plan) return;
    setIsGenerating(true);
    const list = await generateGroceryList(plan);
    setGroceries(list);
    await saveGroceryList(user.uid, list);
    setIsGenerating(false);
    setView('groceries');
  };

  const toggleGroceryItem = async (itemId: string) => {
    if (!groceries || !user) return;
    const updatedItems = groceries.items.map(i => i.id === itemId ? { ...i, checked: !i.checked } : i);
    const updatedList = { ...groceries, items: updatedItems };
    setGroceries(updatedList);
    await saveGroceryList(user.uid, updatedList);
  };

  const currentDayPlan = plan?.days.find(d => d.date === activeDay);

  // Calculate weekly stats
  const weeklyCals = plan ? plan.days.reduce((total, day) => total + day.meals.reduce((sum, meal) => sum + meal.cals, 0), 0) : 0;
  const weeklyProtein = plan ? plan.days.reduce((total, day) => total + day.meals.reduce((sum, meal) => sum + meal.protein, 0), 0) : 0;

  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden">
      <div className="absolute top-40 -right-64 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        {!plan ? (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-black mb-4">AI Meal Planner</h1>
              <p className="text-gray-400">Let our advanced neural network design your perfect nutritional week.</p>
            </div>

            <div className="glass p-8 rounded-3xl border border-white/5 relative overflow-hidden">
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="relative w-24 h-24 mb-8">
                    <div className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin"></div>
                    <div className="absolute inset-4 border-b-2 border-accent rounded-full animate-spin"></div>
                    <Activity className="absolute inset-0 m-auto text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Building Weekly Calendar</h3>
                  <p className="text-primary animate-pulse">Generating 35 personalized meals...</p>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h3 className="text-2xl font-bold mb-6 flex items-center gap-3"><User className="text-primary"/> Basic Info</h3>
                      <div className="grid grid-cols-2 gap-4 mb-8">
                        <button onClick={() => setFormData({...formData, gender: 'male'})} className={`p-4 rounded-xl border transition-all ${formData.gender === 'male' ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/30'}`}>Male</button>
                        <button onClick={() => setFormData({...formData, gender: 'female'})} className={`p-4 rounded-xl border transition-all ${formData.gender === 'female' ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/30'}`}>Female</button>
                      </div>
                      <div className="grid grid-cols-3 gap-4 mb-8">
                        <div>
                          <label className="block text-xs text-gray-400 mb-2">Age</label>
                          <input type="number" onChange={(e) => setFormData({...formData, age: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:outline-none" placeholder="25" />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-2">Weight (kg)</label>
                          <input type="number" onChange={(e) => setFormData({...formData, weight: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:outline-none" placeholder="70" />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-2">Height (cm)</label>
                          <input type="number" onChange={(e) => setFormData({...formData, height: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:outline-none" placeholder="175" />
                        </div>
                      </div>
                      <button onClick={() => setStep(2)} className="w-full bg-primary text-black font-bold py-4 rounded-xl hover:bg-emerald-400 transition-colors flex justify-center items-center gap-2">Next Step <ArrowRight size={18}/></button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h3 className="text-2xl font-bold mb-6 flex items-center gap-3"><Activity className="text-secondary"/> Lifestyle & Goals</h3>
                      <label className="block text-sm font-bold text-gray-300 mb-3">Activity Level</label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                        {['Sedentary', 'Active', 'Athlete'].map((level) => (
                          <button key={level} onClick={() => setFormData({...formData, activity: level.toLowerCase()})} className={`p-3 rounded-xl border transition-all text-sm ${formData.activity === level.toLowerCase() ? 'border-secondary bg-secondary/10' : 'border-white/10 hover:border-white/30'}`}>{level}</button>
                        ))}
                      </div>
                      
                      <label className="block text-sm font-bold text-gray-300 mb-3">Primary Goal</label>
                      <div className="grid grid-cols-2 gap-3 mb-8">
                        {[
                          { id: 'weight-loss', label: 'Weight Loss' },
                          { id: 'muscle-gain', label: 'Muscle Gain' },
                          { id: 'maintain', label: 'Maintain Weight' },
                          { id: 'health', label: 'General Health' }
                        ].map((goal) => (
                          <button key={goal.id} onClick={() => setFormData({...formData, goal: goal.id})} className={`p-4 rounded-xl border transition-all ${formData.goal === goal.id ? 'border-accent bg-accent/10' : 'border-white/10 hover:border-white/30'}`}>{goal.label}</button>
                        ))}
                      </div>

                      <div className="flex gap-4">
                        <button onClick={() => setStep(1)} className="px-6 py-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors">Back</button>
                        <button onClick={handleGenerate} className="flex-grow bg-gradient-to-r from-primary to-secondary text-black font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all flex justify-center items-center gap-2">Generate Weekly Plan <CheckCircle size={18}/></button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
              <div>
                <h1 className="text-4xl font-black mb-2">Weekly <span className="text-primary">Blueprint</span></h1>
                <p className="text-gray-400">Your personalized 7-day nutritional calendar.</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setView('calendar')} className={`px-5 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${view === 'calendar' ? 'bg-primary text-black' : 'bg-white/5 text-gray-300 hover:text-white'}`}>
                  <CalendarIcon size={18} /> Calendar
                </button>
                <button onClick={() => view === 'groceries' ? setView('calendar') : handleGenerateGroceries()} className={`px-5 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${view === 'groceries' ? 'bg-secondary text-black' : 'bg-white/5 text-gray-300 hover:text-white'}`}>
                  <ShoppingBag size={18} /> Grocery List
                </button>
              </div>
            </div>

            {view === 'calendar' && (
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Days */}
                <div className="lg:col-span-1 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
                  {plan.days.map((day) => (
                    <button 
                      key={day.date}
                      onClick={() => setActiveDay(day.date)}
                      className={`p-4 rounded-2xl text-left whitespace-nowrap transition-all border ${activeDay === day.date ? 'bg-primary/20 border-primary text-white shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'bg-black/40 border-white/5 text-gray-400 hover:bg-white/5'}`}
                    >
                      <h4 className="font-bold text-lg">{day.date}</h4>
                      <p className="text-xs mt-1">{day.meals.reduce((sum, m) => sum + m.cals, 0)} kcal</p>
                    </button>
                  ))}
                  
                  <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 hidden lg:block">
                    <h4 className="font-bold text-gray-300 mb-4 text-sm uppercase tracking-wider">Weekly Stats</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs text-gray-400 mb-1"><span>Calories</span> <span>{weeklyCals.toLocaleString()}</span></div>
                        <div className="w-full bg-white/5 rounded-full h-1.5"><div className="bg-primary h-1.5 rounded-full w-[85%]"></div></div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-gray-400 mb-1"><span>Protein</span> <span>{weeklyProtein}g</span></div>
                        <div className="w-full bg-white/5 rounded-full h-1.5"><div className="bg-secondary h-1.5 rounded-full w-[92%]"></div></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Day Content */}
                <div className="lg:col-span-3">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">{activeDay}'s Meals</h2>
                    <button onClick={handleGenerate} className="text-xs text-primary hover:text-white flex items-center gap-1"><RefreshCcw size={14}/> Regenerate Day</button>
                  </div>
                  
                  <div className="space-y-4">
                    {currentDayPlan?.meals.map((meal, idx) => (
                      <motion.div 
                        key={meal.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
                        className="glass p-4 rounded-2xl border border-white/5 flex items-center gap-6 hover:border-primary/30 transition-colors group cursor-move"
                      >
                        <img src={meal.img} alt={meal.name} className="w-20 h-20 rounded-xl object-cover border border-white/10" />
                        <div className="flex-grow">
                          <p className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">{meal.type}</p>
                          <h4 className="text-lg font-bold group-hover:text-primary transition-colors">{meal.name}</h4>
                          <div className="flex gap-4 mt-2 text-sm text-gray-400">
                            <span>{meal.cals} kcal</span>
                            <span>{meal.protein}g protein</span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <button className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-gray-400 hover:text-white" title="Replace Meal"><RefreshCcw size={16} /></button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {view === 'groceries' && groceries && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
                <div className="glass p-8 rounded-3xl border border-white/5">
                  <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-6">
                    <div>
                      <h2 className="text-2xl font-bold flex items-center gap-3"><ShoppingBag className="text-secondary" /> Smart Grocery List</h2>
                      <p className="text-gray-400 mt-2 text-sm">Generated from your 35 planned meals.</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Est. Total</p>
                      <p className="text-3xl font-black text-secondary">${groceries.totalEstimate.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {['Vegetables', 'Fruits', 'Protein', 'Dairy', 'Grains', 'Snacks', 'Other'].map(category => {
                      const catItems = groceries.items.filter(i => i.category === category);
                      if (catItems.length === 0) return null;
                      return (
                        <div key={category}>
                          <h4 className="font-bold text-lg mb-3 text-primary">{category}</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {catItems.map(item => (
                              <div 
                                key={item.id} 
                                onClick={() => toggleGroceryItem(item.id)}
                                className={`flex justify-between items-center p-4 rounded-xl border cursor-pointer transition-all ${item.checked ? 'bg-secondary/10 border-secondary/30 opacity-70' : 'bg-black/40 border-white/5 hover:border-white/20'}`}
                              >
                                <div className="flex items-center gap-3">
                                  {item.checked ? <CheckSquare size={20} className="text-secondary" /> : <Square size={20} className="text-gray-500" />}
                                  <span className={`font-medium ${item.checked ? 'line-through text-gray-500' : 'text-white'}`}>{item.name}</span>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm text-gray-400">{item.quantity}</p>
                                  <p className="text-xs text-gray-500">${item.priceEstimate.toFixed(2)}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>

                </div>
              </motion.div>
            )}

          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MealPlannerPage;
