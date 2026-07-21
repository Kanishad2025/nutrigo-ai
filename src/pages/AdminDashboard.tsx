import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Users, DollarSign, ShoppingBag, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const revenueData = [
  { name: 'Mon', revenue: 4200 },
  { name: 'Tue', revenue: 3800 },
  { name: 'Wed', revenue: 5100 },
  { name: 'Thu', revenue: 4900 },
  { name: 'Fri', revenue: 6200 },
  { name: 'Sat', revenue: 7800 },
  { name: 'Sun', revenue: 6500 },
];

const ordersData = [
  { name: '10 AM', orders: 12 },
  { name: '12 PM', orders: 45 },
  { name: '2 PM', orders: 28 },
  { name: '4 PM', orders: 15 },
  { name: '6 PM', orders: 58 },
  { name: '8 PM', orders: 42 },
];

const recentOrders = [
  { id: '#ORD-9012', user: 'alex.smith@email.com', items: 'Grilled Chicken Bowl, Water', total: '$14.99', status: 'Delivering', time: '5 min ago' },
  { id: '#ORD-9011', user: 'sarah.j@email.com', items: 'Avocado Salad', total: '$10.50', status: 'Preparing', time: '12 min ago' },
  { id: '#ORD-9010', user: 'mike.ross@email.com', items: 'Keto Salmon (x2)', total: '$33.98', status: 'Delivered', time: '1 hour ago' },
  { id: '#ORD-9009', user: 'emily.r@email.com', items: 'Vegan Wrap, Smoothie', total: '$18.50', status: 'Delivered', time: '2 hours ago' },
];

const AdminDashboard = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen relative overflow-hidden bg-black">
      <div className="absolute top-0 right-0 w-[800px] h-[500px] bg-red-900/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
              <span className="bg-red-500/20 text-red-500 px-3 py-1 rounded-lg text-sm font-bold uppercase tracking-wider">Admin</span>
              Command Center
            </h1>
            <p className="text-gray-400">Live platform metrics and active orders overview.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-sm font-bold text-gray-300">System Online</span>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Revenue', value: '$38,500', trend: '+12.5%', icon: <DollarSign size={24} />, color: 'text-emerald-400' },
            { label: 'Active Users', value: '1,245', trend: '+4.2%', icon: <Users size={24} />, color: 'text-blue-400' },
            { label: 'Orders Today', value: '384', trend: '+18.1%', icon: <ShoppingBag size={24} />, color: 'text-amber-400' },
            { label: 'Conversion Rate', value: '8.4%', trend: '-1.1%', icon: <TrendingUp size={24} />, color: 'text-purple-400' },
          ].map((kpi, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-3xl border border-white/5"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${kpi.color}`}>
                  {kpi.icon}
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-lg ${kpi.trend.startsWith('+') ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                  {kpi.trend}
                </span>
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-1">{kpi.label}</h3>
              <p className="text-3xl font-black">{kpi.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Revenue Chart */}
          <div className="lg:col-span-2 glass p-6 rounded-3xl border border-white/5">
            <h3 className="text-xl font-bold mb-6">Weekly Revenue</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="name" stroke="#666" tick={{fill: '#666'}} axisLine={false} />
                  <YAxis stroke="#666" tick={{fill: '#666'}} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Orders Chart */}
          <div className="glass p-6 rounded-3xl border border-white/5">
            <h3 className="text-xl font-bold mb-6">Hourly Orders</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ordersData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="name" stroke="#666" tick={{fill: '#666', fontSize: 12}} axisLine={false} />
                  <YAxis stroke="#666" tick={{fill: '#666'}} axisLine={false} tickLine={false} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }}
                    cursor={{fill: '#222'}}
                  />
                  <Bar dataKey="orders" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Live Orders Table */}
        <div className="glass p-6 rounded-3xl border border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Live Orders Queue</h3>
            <button className="text-sm text-primary hover:underline font-bold">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 text-sm border-b border-white/5">
                  <th className="pb-4 font-medium">Order ID</th>
                  <th className="pb-4 font-medium">Customer</th>
                  <th className="pb-4 font-medium">Items</th>
                  <th className="pb-4 font-medium">Total</th>
                  <th className="pb-4 font-medium">Status</th>
                  <th className="pb-4 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {recentOrders.map((order, idx) => (
                  <tr key={idx} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                    <td className="py-4 font-bold text-gray-300">{order.id}</td>
                    <td className="py-4 text-gray-400">{order.user}</td>
                    <td className="py-4 max-w-[200px] truncate">{order.items}</td>
                    <td className="py-4 font-bold">{order.total}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit
                        ${order.status === 'Delivered' ? 'bg-emerald-500/20 text-emerald-400' : 
                          order.status === 'Preparing' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'}`}
                      >
                        {order.status === 'Delivered' ? <CheckCircle size={12}/> : <AlertCircle size={12}/>}
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 text-right text-gray-500">{order.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
