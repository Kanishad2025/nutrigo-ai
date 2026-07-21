import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User as UserIcon, Settings, Heart, History, LogOut, Camera, Shield, Activity, Flame, Droplet } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { getUserProfile, updateUserProfile, type UserProfile, calculateBMI } from '../services/userService';

const ProfilePage = () => {
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('settings');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Partial<UserProfile>>({});

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        setLoading(true);
        const p = await getUserProfile(user.uid, user.email || '', user.displayName || 'Healthy User');
        setProfile(p);
        setFormData(p);
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold">Please log in to view your profile.</h2>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const isNumberField = ['height', 'weight', 'age'].includes(name);
    
    setFormData(prev => {
      const updated = { ...prev, [name]: isNumberField ? Number(value) : value };
      if (name === 'weight' || name === 'height') {
        updated.bmi = calculateBMI(Number(updated.weight) || 70, Number(updated.height) || 170);
      }
      return updated;
    });
  };

  const handleSave = async () => {
    if (!user || !profile) return;
    setSaving(true);
    try {
      await updateUserProfile(user.uid, formData);
      setProfile({ ...profile, ...formData });
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden">
      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        
        {/* Top Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass p-4 rounded-2xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
              <Shield size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Reward Level</p>
              <p className="font-bold text-lg">{profile.rewardLevel}</p>
            </div>
          </div>
          <div className="glass p-4 rounded-2xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 text-accent flex items-center justify-center">
              <Activity size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Current BMI</p>
              <p className="font-bold text-lg">{profile.bmi}</p>
            </div>
          </div>
          <div className="glass p-4 rounded-2xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Droplet size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Water Goal</p>
              <p className="font-bold text-lg">{profile.waterIntakeGoal}L</p>
            </div>
          </div>
          <div className="glass p-4 rounded-2xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Flame size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Healthy Points</p>
              <p className="font-bold text-lg">{profile.healthyPoints}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-6">
            <div className="glass p-6 rounded-3xl border border-white/5 text-center">
              <div className="relative w-24 h-24 mx-auto mb-4 group cursor-pointer">
                <div className="w-full h-full rounded-full bg-white/10 overflow-hidden border-2 border-primary">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <UserIcon size={40} className="w-full h-full p-4 text-gray-400" />
                  )}
                </div>
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera size={20} />
                </div>
              </div>
              <h2 className="font-bold text-xl mb-1">{profile.displayName}</h2>
              <p className="text-xs text-gray-400 mb-4">{profile.email}</p>
              
              <div className="w-full bg-white/5 rounded-full h-2 mb-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
              <p className="text-xs text-gray-400">450 pts to Silver</p>
            </div>

            <div className="glass p-4 rounded-3xl border border-white/5 flex flex-col gap-2">
              <button onClick={() => setActiveTab('settings')} className={`flex items-center gap-3 p-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'settings' ? 'bg-primary/20 text-primary' : 'hover:bg-white/5 text-gray-400'}`}>
                <Settings size={18} /> Edit Profile
              </button>
              <button onClick={() => setActiveTab('favorites')} className={`flex items-center gap-3 p-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'favorites' ? 'bg-primary/20 text-primary' : 'hover:bg-white/5 text-gray-400'}`}>
                <Heart size={18} /> Saved Meals
              </button>
              <button onClick={() => setActiveTab('history')} className={`flex items-center gap-3 p-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'history' ? 'bg-primary/20 text-primary' : 'hover:bg-white/5 text-gray-400'}`}>
                <History size={18} /> Activity History
              </button>
              <div className="border-t border-white/10 my-2"></div>
              <button onClick={logout} className="flex items-center gap-3 p-3 rounded-xl transition-all font-medium text-sm text-red-400 hover:bg-red-500/10">
                <LogOut size={18} /> Log Out
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            <div className="glass p-8 rounded-3xl border border-white/5 min-h-[500px]">
              
              {activeTab === 'settings' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold">Personal Profile</h3>
                    <button 
                      onClick={handleSave}
                      disabled={saving}
                      className="bg-primary text-black px-6 py-2 rounded-lg font-bold text-sm hover:bg-emerald-400 transition-colors disabled:opacity-50"
                    >
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Basic Info */}
                    <div className="space-y-4">
                      <h4 className="text-primary font-bold text-sm border-b border-white/10 pb-2">Basic Info</h4>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                        <input name="displayName" value={formData.displayName || ''} onChange={handleInputChange} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                        <input type="email" disabled value={profile.email} className="w-full bg-black/20 border border-white/5 rounded-xl p-3 text-gray-500 cursor-not-allowed" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Phone</label>
                        <input name="phone" value={formData.phone || ''} onChange={handleInputChange} type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:outline-none" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-1">Age</label>
                          <input name="age" type="number" value={formData.age || ''} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:outline-none" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-1">Gender</label>
                          <select name="gender" value={formData.gender || ''} onChange={handleInputChange} className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-primary custom-select">
                            <option className="bg-[#0a1510]">Male</option>
                            <option className="bg-[#0a1510]">Female</option>
                            <option className="bg-[#0a1510]">Other</option>
                            <option className="bg-[#0a1510]">Not Specified</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Biometrics */}
                    <div className="space-y-4">
                      <h4 className="text-primary font-bold text-sm border-b border-white/10 pb-2">Biometrics & Goals</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-1">Height (cm)</label>
                          <input name="height" type="number" value={formData.height || ''} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:outline-none" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-1">Weight (kg)</label>
                          <input name="weight" type="number" value={formData.weight || ''} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:outline-none" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Activity Level</label>
                        <select name="activityLevel" value={formData.activityLevel || ''} onChange={handleInputChange} className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-primary custom-select">
                          <option className="bg-[#0a1510]">Sedentary</option>
                          <option className="bg-[#0a1510]">Lightly Active</option>
                          <option className="bg-[#0a1510]">Moderate</option>
                          <option className="bg-[#0a1510]">Very Active</option>
                          <option className="bg-[#0a1510]">Athlete</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Fitness Goal</label>
                        <select name="fitnessGoal" value={formData.fitnessGoal || ''} onChange={handleInputChange} className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-primary custom-select">
                          <option className="bg-[#0a1510]">Lose Weight</option>
                          <option className="bg-[#0a1510]">Maintain Weight</option>
                          <option className="bg-[#0a1510]">Build Muscle</option>
                          <option className="bg-[#0a1510]">General Health</option>
                        </select>
                      </div>
                      <div className="pt-2">
                        <p className="text-xs text-gray-500">
                          * Your BMI ({formData.bmi}) and recommended macros are automatically calculated based on your biometrics.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'favorites' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full text-center py-20 text-gray-500">
                  <Heart size={48} className="mb-4 opacity-20" />
                  <h3 className="text-xl font-bold text-white mb-2">No Saved Meals Yet</h3>
                  <p>Heart your favorite meals from the Menu to see them here.</p>
                </motion.div>
              )}

              {activeTab === 'history' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full text-center py-20 text-gray-500">
                  <History size={48} className="mb-4 opacity-20" />
                  <h3 className="text-xl font-bold text-white mb-2">No Activity Found</h3>
                  <p>Your orders, meal plans, and food scans will appear here.</p>
                </motion.div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
