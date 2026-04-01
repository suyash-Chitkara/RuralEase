import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, SlidersHorizontal, MapPin, Sparkles, Filter, Star, ShieldCheck, Map } from 'lucide-react';
import { vendors, categories } from '../data/mockData';
import VendorCard from '../components/VendorCard';

const Vendors = () => {
  const { categoryId } = useParams();
  const [sortBy, setSortBy] = useState('rating');
  const [isLoading, setIsLoading] = useState(true);

  const category = categories.find(c => c.id === categoryId);
  const filteredVendors = vendors.filter(v => v.categoryId === categoryId);

  React.useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [categoryId]);

  const sortedVendors = useMemo(() => {
    return [...filteredVendors].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price') return a.price.localeCompare(b.price);
      if (sortBy === 'reviews') return b.reviews - a.reviews;
      return 0;
    });
  }, [filteredVendors, sortBy]);

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-earth-50">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center text-4xl mb-6 shadow-xl border border-red-100">🚫</div>
        <h2 className="text-3xl font-black mb-4 text-forest-950 tracking-tight">Category not found</h2>
        <p className="text-gray-400 mb-8 max-w-xs text-center font-medium">We couldn't find the service category you're looking for. It might have been moved or renamed.</p>
        <Link to="/services" className="btn-primary !px-10 !py-4 shadow-xl">← Back to Services</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-earth-50 pt-16 pb-32 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation / Breadcrumb */}
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
          <Link to="/services" className="inline-flex items-center space-x-3 text-forest-700 font-black mb-10 hover:text-terracotta-400 transition-all text-xs uppercase tracking-[0.2em] group">
            <div className="p-2 bg-white rounded-xl shadow-sm border border-gray-100 group-hover:bg-forest-50 group-hover:border-forest-100 transition-all">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            <span>All Services</span>
          </Link>
        </motion.div>

        {/* Global Category Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-white rounded-[2.5rem] p-10 mb-12 border border-white flex flex-col lg:flex-row lg:items-center justify-between gap-8
                     shadow-[0_20px_50px_rgba(0,0,0,.03)] overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-forest-50 rounded-full translate-x-1/2 -translate-y-1/2 opacity-40 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-terracotta-50 rounded-full -translate-x-1/2 translate-y-1/2 opacity-30 blur-2xl"></div>

          <div className="relative z-10 flex items-center space-x-6">
            <div 
              className="w-20 h-20 rounded-3xl flex items-center justify-center text-5xl shadow-inner border border-white/50"
              style={{ backgroundColor: `${category.color}15` }}
            >
              {category.emoji}
            </div>
            <div>
              <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.3em] text-forest-600 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Verified RuralEase Experts</span>
              </div>
              <h1 className="text-4xl font-black text-forest-950 tracking-tight leading-none">{category.name} <span className="text-gradient">Partners</span></h1>
              <p className="text-gray-400 mt-2.5 text-sm font-medium flex items-center">
                <ShieldCheck className="w-4 h-4 text-green-500 mr-1.5" />
                {filteredVendors.length} service providers found in your local district
              </p>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-3 px-5 py-3 bg-forest-50 border border-forest-100 rounded-2xl">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse ring-4 ring-green-100"></div>
              <span className="text-[10px] uppercase font-black text-forest-700 tracking-widest whitespace-nowrap flex items-center">
                <Map className="w-3 h-3 mr-2" />
                Auto-Locating Vendors
              </span>
            </div>
            
            <div className="flex items-center space-x-3 bg-white p-1 rounded-2xl border border-gray-100 shadow-sm shadow-black/[0.02]">
              <div className="pl-4 pr-1">
                <SlidersHorizontal className="w-4 h-4 text-gray-400" />
              </div>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none py-2.5 pr-8 pl-1 text-[11px] font-black uppercase tracking-widest text-forest-950 focus:ring-0 outline-none cursor-pointer appearance-none"
              >
                <option value="rating">Top Rated Experts</option>
                <option value="price">Price: Low to High</option>
                <option value="reviews">Most Reviews</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Vendor Grid */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-white rounded-[2rem] overflow-hidden border border-gray-50 p-7 h-[450px] shadow-sm">
                  <div className="shimmer-effect h-56 rounded-2xl mb-6"></div>
                  <div className="shimmer-effect h-7 w-3/4 rounded-xl mb-4"></div>
                  <div className="shimmer-effect h-4 w-1/2 rounded-lg mb-8"></div>
                  <div className="space-y-4">
                    <div className="shimmer-effect h-4 w-full rounded-lg"></div>
                    <div className="shimmer-effect h-4 w-2/3 rounded-lg"></div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : sortedVendors.length > 0 ? (
            <motion.div 
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {sortedVendors.map((vendor, idx) => (
                <motion.div
                  key={vendor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <VendorCard {...vendor} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/60 backdrop-blur-md rounded-[3rem] p-24 text-center border border-dashed border-gray-200 shadow-xl shadow-black/[0.02]"
            >
              <div className="w-28 h-28 bg-forest-50/50 rounded-full flex items-center justify-center mx-auto mb-8 text-6xl shadow-inner ring-8 ring-white/50">🌾</div>
              <h3 className="text-3xl font-black text-forest-950 mb-4 tracking-tight">Onboarding Local Partners...</h3>
              <p className="text-gray-400 max-w-sm mx-auto font-medium leading-relaxed mb-10">
                We're currently verifying and onboarding trusted local experts for **{category.name}** in your specific district. Check back in a few days!
              </p>
              <div className="mt-8 flex justify-center space-x-4">
                <Link to="/services" className="btn-primary !px-10 !py-4 shadow-xl">Explore Other Services</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Vendors;

