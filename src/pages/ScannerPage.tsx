import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Upload, ScanLine, CheckCircle, PieChart, AlertCircle, Info, Flame, Droplet, Activity } from 'lucide-react';
import { analyzeFoodImage, type FoodAnalysisResult } from '../services/visionService';

const ScannerPage = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState<FoodAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResults(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    if (!image) return;
    setIsScanning(true);
    setError(null);
    
    try {
      const data = await analyzeFoodImage(image);
      setResults(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred during analysis.');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden bg-black">
      <div className="absolute top-40 -left-64 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black mb-4 flex items-center justify-center gap-4">
            AI Food Scanner <span className="bg-primary/20 text-primary text-sm px-3 py-1 rounded-full font-bold uppercase tracking-wider">Live</span>
          </h1>
          <p className="text-gray-400">Upload a picture of your food and let our Gemini Vision AI instantly calculate its complete nutritional profile.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Image Upload & Preview */}
          <div className="glass p-8 rounded-3xl border border-white/5 relative overflow-hidden">
            {!image ? (
              <label className="flex flex-col items-center justify-center w-full h-[500px] border-2 border-dashed border-white/20 rounded-2xl cursor-pointer hover:bg-white/5 transition-colors group">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Camera size={32} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Tap to take a picture</h3>
                <p className="text-gray-500">or browse from your gallery</p>
                <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
              </label>
            ) : (
              <div className="relative w-full h-[500px] rounded-2xl overflow-hidden group">
                <img src={image} alt="Food to scan" className="w-full h-full object-cover" />
                
                {isScanning && (
                  <>
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
                    <motion.div 
                      className="absolute inset-x-0 h-1 bg-primary shadow-[0_0_30px_#10b981]"
                      initial={{ top: 0 }}
                      animate={{ top: '100%' }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-black/90 px-6 py-4 rounded-2xl border border-primary/50 text-primary font-bold flex flex-col items-center gap-3 shadow-2xl">
                        <ScanLine className="animate-pulse" size={32} />
                        <span className="animate-pulse tracking-widest uppercase text-sm">Analyzing Pixels...</span>
                      </div>
                    </div>
                  </>
                )}

                {!isScanning && !results && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={handleScan} className="bg-primary text-black font-bold px-8 py-4 rounded-xl hover:bg-emerald-400 transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.5)]">
                      <ScanLine size={20} /> Run Vision AI
                    </button>
                  </div>
                )}
                
                {!isScanning && (
                  <button onClick={() => { setImage(null); setResults(null); setError(null); }} className="absolute top-4 right-4 bg-black/80 backdrop-blur-md p-3 rounded-full hover:bg-black text-white border border-white/10 transition-colors shadow-xl">
                    <Upload size={16} />
                  </button>
                )}
              </div>
            )}

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-6 bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-start gap-3"
                >
                  <AlertCircle className="shrink-0 mt-0.5" size={18} />
                  <p className="text-sm font-medium leading-relaxed">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: AI Results */}
          <div className="h-full">
            {!results ? (
              <div className="glass h-full min-h-[500px] p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center opacity-50">
                <PieChart size={64} className="text-gray-600 mb-6" />
                <h3 className="text-2xl font-bold mb-2">Awaiting Image</h3>
                <p className="text-gray-500 max-w-sm">Upload a photo of your meal to see the breakdown of calories, macros, and ingredients here.</p>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="glass p-8 rounded-3xl border-l-4 border-primary relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-primary/20 text-primary px-4 py-2 rounded-bl-2xl font-bold text-sm flex items-center gap-2">
                    <CheckCircle size={14} /> {results.confidence}% Match
                  </div>
                  <p className="text-primary text-sm font-bold mb-1 uppercase tracking-wider">AI Detected:</p>
                  <h2 className="text-3xl font-black mb-2">{results.name}</h2>
                  <p className="text-gray-400 text-sm mb-6 flex items-center gap-2">
                    <Info size={14} /> {results.nutritionSummary}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                    <div>
                      <p className="text-gray-400 text-sm flex items-center gap-1 mb-1"><Flame size={14}/> Calories</p>
                      <p className="text-4xl font-bold">{results.calories} <span className="text-lg text-gray-500 font-normal">kcal</span></p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 text-sm flex items-center justify-end gap-1 mb-1"><Activity size={14}/> Health Score</p>
                      <p className="text-4xl font-bold text-secondary">{results.healthScore}<span className="text-lg text-gray-500 font-normal">/100</span></p>
                    </div>
                  </div>
                </div>

                <div className="glass p-8 rounded-3xl border border-white/5">
                  <h3 className="font-bold mb-6 text-xl">Macronutrient Profile</h3>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Protein</p>
                      <p className="text-xl font-bold text-emerald-400">{results.macros.protein}g</p>
                    </div>
                    <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Carbs</p>
                      <p className="text-xl font-bold text-blue-400">{results.macros.carbs}g</p>
                    </div>
                    <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Fat</p>
                      <p className="text-xl font-bold text-amber-400">{results.macros.fat}g</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Fiber</p>
                      <p className="text-lg font-bold">{results.macros.fiber}g</p>
                    </div>
                    <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Sugar</p>
                      <p className="text-lg font-bold text-red-400">{results.macros.sugar}g</p>
                    </div>
                    <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-gray-400 text-xs uppercase tracking-wider mb-1 flex items-center justify-center gap-1"><Droplet size={12}/> Sodium</p>
                      <p className="text-lg font-bold">{results.macros.sodium}mg</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass p-6 rounded-3xl border border-white/5">
                    <h3 className="font-bold mb-4 flex items-center gap-2"><PieChart size={18} className="text-primary"/> Ingredients</h3>
                    <div className="flex flex-wrap gap-2">
                      {results.ingredients.map((ing: string, i: number) => (
                        <span key={i} className="bg-white/10 px-3 py-1.5 rounded-lg text-xs font-medium">{ing}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="glass p-6 rounded-3xl border border-white/5 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold mb-2 flex items-center gap-2"><Activity size={18} className="text-secondary"/> AI Advice</h3>
                      <p className="text-sm text-gray-300 leading-relaxed mb-4">{results.aiRecommendation}</p>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                      <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider">Est. Portion</p>
                      <p className="text-sm font-bold">{results.portionSize}</p>
                    </div>
                  </div>
                </div>

              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScannerPage;
