import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Zap, X } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

import { allFoods } from '../data/menu';

const FoodPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const addItem = useCartStore(state => state.addItem);

  // Filters state
  const [cuisine, setCuisine] = useState('All');
  const [dietary, setDietary] = useState('All');
  const [maxCals, setMaxCals] = useState<number>(1000);

  const cuisines = ['All', 'American', 'Mediterranean', 'Mexican', 'Chinese', 'Indian', 'Italian', 'Brazilian'];
  const dietaryOptions = ['All', 'Vegan', 'Vegetarian', 'Gluten Free', 'None'];

  const filteredFoods = allFoods.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCuisine = cuisine === 'All' || food.cuisine === cuisine;
    const matchesDietary = dietary === 'All' || food.dietary === dietary;
    const matchesCals = parseInt(food.cals) <= maxCals;
    return matchesSearch && matchesCuisine && matchesDietary && matchesCals;
  });

  const clearFilters = () => {
    setCuisine('All');
    setDietary('All');
    setMaxCals(1000);
    setSearchTerm('');
  };

  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden">
      <div className="absolute top-40 -right-64 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">AI <span className="text-primary">Menu</span></h1>
            <p className="text-gray-400">Discover meals perfectly aligned with your dietary goals.</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-grow md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Search foods..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`border px-5 py-3.5 rounded-xl flex items-center justify-center transition-colors gap-2 font-bold ${showFilters ? 'bg-primary/20 text-primary border-primary/50' : 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10'}`}
            >
              <Filter size={18} /> {showFilters ? 'Close Filters' : 'Filters'}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div 
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 40 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="glass p-6 rounded-3xl border border-white/10 overflow-hidden"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg">Smart Filters</h3>
                <button onClick={clearFilters} className="text-xs text-gray-400 hover:text-white flex items-center gap-1"><X size={14}/> Clear All</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Cuisine Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-3">Cuisine Type</label>
                  <select value={cuisine} onChange={(e) => setCuisine(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-primary custom-select">
                    {cuisines.map(c => <option key={c} value={c} className="bg-[#0a1510]">{c}</option>)}
                  </select>
                </div>

                {/* Dietary Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-3">Dietary Preference</label>
                  <select value={dietary} onChange={(e) => setDietary(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-primary custom-select">
                    {dietaryOptions.map(d => <option key={d} value={d} className="bg-[#0a1510]">{d}</option>)}
                  </select>
                </div>

                {/* Calorie Slider */}
                <div>
                  <label className="flex justify-between text-sm font-medium text-gray-400 mb-3">
                    <span>Max Calories</span>
                    <span className="text-primary font-bold">{maxCals} kcal</span>
                  </label>
                  <input 
                    type="range" 
                    min="200" 
                    max="1000" 
                    step="50"
                    value={maxCals}
                    onChange={(e) => setMaxCals(parseInt(e.target.value))}
                    className="w-full accent-primary"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>200</span>
                    <span>1000+</span>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredFoods.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="glass rounded-3xl overflow-hidden group flex flex-col border border-white/5 hover:border-primary/30 transition-all hover:-translate-y-1"
            >
              <div className="h-56 relative overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url(${item.img})` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
                
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-bold border border-white/10 flex items-center gap-1 text-white">
                  <Zap size={14} className="text-primary" /> {item.category}
                </div>
                <div className="absolute top-4 right-4 bg-primary text-black font-extrabold px-3 py-1.5 rounded-xl text-sm shadow-lg">
                  {item.score}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow bg-black/40">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold leading-tight">{item.name}</h3>
                  <span className="text-lg font-bold text-secondary ml-2">{item.price}</span>
                </div>
                
                <p className="text-xs text-gray-400 mb-6 flex gap-2">
                  <span className="bg-white/5 px-2 py-1 rounded">{item.cuisine}</span>
                  {item.dietary !== 'None' && <span className="bg-white/5 px-2 py-1 rounded">{item.dietary}</span>}
                </p>
                
                <div className="grid grid-cols-2 gap-3 mb-6 text-center mt-auto">
                  <div className="bg-white/5 rounded-xl py-3 border border-white/5">
                    <p className="text-xs text-gray-500 mb-1">Calories</p>
                    <p className="font-bold text-sm">{item.cals}</p>
                  </div>
                  <div className="bg-white/5 rounded-xl py-3 border border-white/5">
                    <p className="text-xs text-gray-500 mb-1">Protein</p>
                    <p className="font-bold text-sm">{item.protein}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => addItem({ id: item.id, name: item.name, price: item.numericPrice, quantity: 1, img: item.img, cals: item.cals, protein: item.protein })}
                  className="w-full bg-white/10 hover:bg-primary hover:text-black text-white font-bold py-3.5 rounded-xl transition-all flex justify-center items-center"
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        {filteredFoods.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <Search size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-xl font-bold text-white mb-2">No meals found</p>
            <p>Try adjusting your smart filters or search terms.</p>
            <button onClick={clearFilters} className="mt-6 text-primary hover:underline">Clear all filters</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodPage;
