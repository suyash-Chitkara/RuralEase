import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
const { 
  Users, 
  ShoppingBag, 
  TrendingUp, 
  Clock, 
  PlusCircle, 
  Search, 
  MoreVertical, 
  CheckCircle, 
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Activity,
  LayoutDashboard,
  Settings,
  CreditCard,
  PieChart,
  MessageSquare,
  ShieldCheck,
  Briefcase,
  Store,
  ChevronRight,
  Star,
  MapPin,
  X
} = Icons;
import { useAuth, ROLES } from '../context/AuthContext';
import { mockStats, recentBookings, adminAnalytics, categories, vendors } from '../data/mockData';
import toast from 'react-hot-toast';

// --- Reusable Dashboard Components ---

const StatCard = ({ label, value, icon: Icon, iconColor, bg, trend, idx, growth }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.1 }}
      className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1 transition-all group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`${bg} p-2.5 rounded-xl`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <div className={`flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${growth?.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
          {growth}
        </div>
      </div>
      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
      <h3 className="text-2xl font-black text-forest-950 tracking-tight">{value}</h3>
      <p className="text-[10px] text-gray-400 mt-2 font-medium">{trend}</p>
    </motion.div>
  );
};

const SectionHeader = ({ title, subtitle, action }) => (
  <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
    <div>
      <h2 className="text-2xl font-extrabold text-forest-950 tracking-tight">{title}</h2>
      <p className="text-sm text-gray-400">{subtitle}</p>
    </div>
    {action && action}
  </div>
);

// --- Admin Sub-Components ---

const AdminView = () => {
  const stats = [
    { label: 'Platform Revenue', value: mockStats.revenue, icon: CreditCard, iconColor: 'text-forest-600', bg: 'bg-forest-50', trend: 'Gross platform earnings', growth: '+18.4%' },
    { label: 'Active Vendors', value: mockStats.totalVendors, icon: Store, iconColor: 'text-terracotta-500', bg: 'bg-terracotta-50', trend: 'Verified local businesses', growth: '+4.2%' },
    { label: 'Total Users', value: mockStats.activeUsers, icon: Users, iconColor: 'text-blue-600', bg: 'bg-blue-50', trend: 'Registered accounts', growth: '+12.5%' },
    { label: 'Growth Rate', value: mockStats.platformGrowth, icon: TrendingUp, iconColor: 'text-amber-500', bg: 'bg-amber-50', trend: 'Monthly active growth', growth: '+2.1%' }
  ];

  return (
    <div className="space-y-10">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, idx) => <StatCard key={idx} idx={idx} {...s} />)}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-forest-950 flex items-center space-x-2">
              <Activity className="w-5 h-5 text-forest-600" />
              <span>Global Activity Feed</span>
            </h3>
            <button className="text-xs font-bold text-forest-600 uppercase tracking-widest hover:text-terracotta-500 transition-colors">Export CSV</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-6 py-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Transaction</th>
                  <th className="px-6 py-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Status</th>
                  <th className="px-6 py-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-forest-50/30 transition-colors cursor-pointer group">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-forest-50 flex items-center justify-center font-bold text-forest-700 text-xs">{b.user.charAt(0)}</div>
                        <div>
                          <p className="text-sm font-bold text-forest-950">{b.user}</p>
                          <p className="text-[10px] text-gray-400">{b.service} • {b.date}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${b.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-extrabold text-forest-950 tabular-nums">{b.amount}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="w-full py-4 text-center text-xs font-bold text-gray-400 hover:text-forest-700 transition-colors bg-gray-50/30">View All System Logs</button>
        </div>

        {/* Vendor Approval Queue */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-full h-1.5 bg-terracotta-400 opacity-20"></div>
          <h3 className="font-bold text-forest-950 mb-6 flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-terracotta-500" />
            <span>Verification Queue</span>
          </h3>
          <div className="space-y-4">
            {vendors.filter(v => !v.verified).map(v => (
              <div key={v.id} className="p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-terracotta-100 transition-all group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-forest-950">{v.name}</span>
                  <span className="text-[10px] font-bold text-terracotta-500 bg-terracotta-50 px-2 py-0.5 rounded-full">New Vendor</span>
                </div>
                <p className="text-[10px] text-gray-400 mb-4 line-clamp-1">{v.description}</p>
                <div className="flex space-x-2">
                  <button className="flex-1 py-1.5 bg-forest-700 text-white rounded-lg text-[10px] font-bold hover:bg-forest-800 transition-colors">Approve</button>
                  <button className="flex-1 py-1.5 bg-white border border-gray-200 text-gray-400 rounded-lg text-[10px] font-bold hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all">Reject</button>
                </div>
              </div>
            ))}
            <div className="text-center pt-2">
              <p className="text-[10px] text-gray-400">Total 4 pending approvals</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Vendor Sub-Components ---

const VendorView = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const myStats = [
    { label: 'My Total Earnings', value: '₹24,500', icon: CreditCard, iconColor: 'text-terracotta-500', bg: 'bg-terracotta-50', trend: 'Total revenue earned', growth: '+15.2%' },
    { label: 'Pending Bookings', value: '3', icon: Clock, iconColor: 'text-amber-500', bg: 'bg-amber-50', trend: 'Action required', growth: '3 New' },
    { label: 'Average Rating', value: '4.8', icon: Star, iconColor: 'text-yellow-500', bg: 'bg-yellow-50', trend: 'From 24 reviews', growth: '+0.2' },
    { label: 'Completed Jobs', value: '24', icon: CheckCircle, iconColor: 'text-green-500', bg: 'bg-green-50', trend: 'All-time successful', growth: '+6' }
  ];

  return (
    <div className="space-y-10">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {myStats.map((s, idx) => <StatCard key={idx} idx={idx} {...s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-forest-950">
        {/* Manage My Services */}
        <div className="lg:col-span-2 space-y-6">
          <SectionHeader 
            title="My Services" 
            subtitle="Manage your current active listings and pricing."
            action={
              <button 
                onClick={() => setShowAddModal(true)}
                className="btn-primary flex items-center space-x-2 !py-2.5 !px-5 text-xs"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add New Service</span>
              </button>
            }
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vendors.slice(0, 4).map(v => (
              <div key={v.id} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group flex items-start space-x-4">
                <img src={v.image} className="w-20 h-20 rounded-2xl object-cover" alt="" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-sm truncate">{v.name}</h4>
                    <button className="text-gray-300 hover:text-forest-700 transition-colors"><MoreVertical className="w-4 h-4" /></button>
                  </div>
                  <p className="text-xs text-forest-600 font-bold mb-3">{v.price}</p>
                  <div className="flex items-center space-x-1 mb-3">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span className="text-[10px] font-bold">{v.rating} ({v.reviews})</span>
                  </div>
                  <button className="text-[10px] font-bold text-terracotta-500 hover:underline">Edit Listing</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Bookings Feed */}
        <div>
          <SectionHeader title="Active Bookings" subtitle="Live updates on orders." />
          <div className="space-y-4">
            {recentBookings.filter(b => b.status !== 'Completed').map(b => (
              <div key={b.id} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
                <div className="absolute left-0 top-0 w-1 h-full bg-amber-400"></div>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      Incoming Request
                    </p>
                    <h4 className="font-bold text-forest-950 mt-1">{b.user}</h4>
                  </div>
                  <span className="text-[10px] font-extrabold text-forest-700">{b.amount}</span>
                </div>
                <p className="text-[11px] text-gray-500 mb-4">{b.service} • Request date: {b.date}</p>
                <div className="flex space-x-2">
                  <button onClick={() => toast.success('Booking accepted!')} className="flex-1 py-2 bg-forest-700 text-white rounded-xl text-[10px] font-bold hover:bg-forest-800 transition-colors">Accept</button>
                  <button className="flex-1 py-2 bg-white border border-gray-100 text-gray-400 rounded-xl text-[10px] font-bold hover:bg-red-50 hover:text-red-500 transition-all">Decline</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Service Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-forest-950/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-[2.5rem] p-10 max-w-lg w-full shadow-2xl relative"
            >
              <button 
                onClick={() => setShowAddModal(false)}
                className="absolute top-8 right-8 p-2 rounded-full hover:bg-forest-50 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
              <h3 className="text-2xl font-black text-forest-950 mb-2">Register New Service</h3>
              <p className="text-sm text-gray-400 mb-8">List your equipment or services on the platform.</p>
              
              <div className="space-y-5">
                {[
                  { label: 'Service Name', placeholder: 'e.g. 10 Ton Truck Transport', icon: Store },
                  { label: 'Price Range', placeholder: 'e.g. ₹2000 per trip', icon: CreditCard },
                ].map((f, i) => (
                  <div key={i} className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-forest-600 ml-1">{f.label}</label>
                    <div className="relative">
                      <f.icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input type="text" placeholder={f.placeholder} className="w-full bg-gray-50 border-transparent focus:bg-white focus:border-forest-200 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium outline-none transition-all" />
                    </div>
                  </div>
                ))}
                
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-forest-600 ml-1">Category</label>
                  <select className="w-full bg-gray-50 border-transparent focus:bg-white focus:border-forest-200 rounded-2xl py-4 px-4 text-sm font-medium outline-none transition-all appearance-none">
                    <option>Select Business Category</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>

              <button 
                onClick={() => { toast.success('Service submitted for approval!'); setShowAddModal(false); }}
                className="w-full mt-10 py-5 bg-forest-700 text-white rounded-3xl font-black shadow-xl shadow-forest-900/10 hover:bg-forest-800 transition-all flex items-center justify-center space-x-2"
              >
                <span>Submit for Verification</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main Sidebar Component ---

const DashboardSidebar = ({ activeTab, setActiveTab, role }) => {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'bookings', label: 'Bookings', icon: ShoppingBag },
    { id: 'analytics', label: 'Analytics', icon: PieChart },
    { id: 'payouts', label: 'Payouts', icon: CreditCard },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-20 md:w-64 bg-forest-950 min-h-[calc(100vh-100px)] rounded-[2.5rem] p-4 flex flex-col items-center md:items-start space-y-2 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/[0.05] to-transparent pointer-events-none"></div>
      
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`w-full flex items-center space-x-4 px-4 py-4 rounded-2xl transition-all duration-300 relative group
                     ${activeTab === tab.id ? 'bg-white/10 text-white shadow-lg' : 'text-forest-300 hover:text-white hover:bg-white/5'}`}
        >
          <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'scale-110' : 'group-hover:scale-110 transition-transform'}`} />
          <span className="hidden md:block font-bold text-sm tracking-wide">{tab.label}</span>
          {activeTab === tab.id && (
            <motion.div layoutId="tabActive" className="absolute left-0 w-1 h-6 bg-terracotta-400 rounded-full" />
          )}
        </button>
      ))}

      <div className="mt-auto w-full pt-10">
        <div className="bg-white/5 p-4 rounded-3xl hidden md:block border border-white/5">
          <p className="text-[10px] font-black uppercase text-forest-400 tracking-widest mb-1.5 leading-tight">Platform Mode</p>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${role === ROLES.ADMIN ? 'bg-forest-500' : 'bg-terracotta-400'} animate-pulse`}></div>
            <span className="text-[11px] font-bold text-white uppercase tracking-wider">{role} mode</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { auth } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  if (!auth) return null;

  return (
    <div className="min-h-screen bg-earth-50 pt-8 pb-20 overflow-x-hidden">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="md:sticky md:top-24 h-fit">
            <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} role={auth.role} />
          </aside>

          {/* Main Content Area */}
          <main className="flex-1">
            {/* Context Header */}
            <header className="mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="flex items-center space-x-3 text-[10px] uppercase font-bold tracking-[0.2em] text-forest-600 mb-2">
                  <Activity className="w-3 h-3" />
                  <span>{auth.role} Control Panel</span>
                </div>
                <h1 className="text-4xl font-black text-forest-950 tracking-tight flex items-center space-x-3">
                  <span>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-forest-200 mt-2"></div>
                </h1>
              </motion.div>

              <div className="w-full md:w-fit flex items-center space-x-3">
                <div className="flex-1 bg-white p-2.5 rounded-2xl flex items-center space-x-3 shadow-sm border border-gray-100 min-w-[200px]">
                  <Search className="w-4 h-4 text-gray-400 ml-1.5" />
                  <input type="text" placeholder="Search data..." className="bg-transparent border-none outline-none text-sm w-full font-medium" />
                </div>
                <button className="bg-white p-3 rounded-2xl text-gray-400 hover:text-forest-600 shadow-sm border border-gray-100 group transition-all">
                  <Settings className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                </button>
              </div>
            </header>

            {/* View Dispatcher */}
            <motion.section
              key={activeTab + auth.role}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {activeTab === 'overview' ? (
                auth.role === ROLES.ADMIN ? <AdminView /> : <VendorView />
              ) : (
                <div className="bg-white/50 backdrop-blur-xl border border-white p-20 rounded-[3rem] text-center shadow-xl shadow-black/[0.02]">
                  <div className="w-20 h-20 bg-forest-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <LayoutDashboard className="w-10 h-10 text-forest-200" />
                  </div>
                  <h3 className="text-xl font-black text-forest-950 mb-2">Page Under Construction</h3>
                  <p className="text-sm text-gray-400 max-w-xs mx-auto">This section ({activeTab}) is part of the next scheduled platform update. Stay tuned!</p>
                  <button onClick={() => setActiveTab('overview')} className="mt-8 text-xs font-bold text-forest-700 bg-forest-50 px-6 py-3 rounded-2xl hover:bg-forest-100 transition-colors">Return to Overview</button>
                </div>
              )}
            </motion.section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
