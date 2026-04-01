import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, LayoutGrid, Sparkles, Filter, X } from 'lucide-react';
import { categories } from '../data/mockData';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filterOptions = ['All', 'Agriculture', 'Construction', 'Events', 'Daily Needs'];

  const categoryMapping = {
    'Agriculture': ['tractor', 'farming'],
    'Construction': ['bricks', 'cement', 'labour', 'equipment', 'solar', 'water'],
    'Events': ['confectioners', 'decorators', 'florists'],
    'Daily Needs': ['dairy', 'courier', 'repairs']
  };

  const filteredCategories = useMemo(() => {
    return categories.filter(cat => {
      const matchesSearch = cat.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           cat.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = selectedFilter === 'All' || 
                           (categoryMapping[selectedFilter] && categoryMapping[selectedFilter].includes(cat.id));
      
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, selectedFilter]);

  return (
    <div className="min-h-screen bg-earth-50 pt-16 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero / Header */}
        <section className="mb-20 text-center relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-forest-50 text-forest-700 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-forest-100">
              <Sparkles className="w-3.5 h-3.5" />
              <span>RuralEase Marketplace</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-forest-950 tracking-tight mb-6 mt-2 leading-[1.1]">
              Every Service <span className="text-gradient">Your Village Needs</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed mb-12 font-medium">
              Find and book verified local experts for farming, construction, and celebrations — all in one place.
            </p>

            {/* Premium Search bar */}
            <div className="relative group max-w-2xl mx-auto px-4">
              <div className="absolute -inset-1 bg-gradient-to-r from-forest-400/20 to-terracotta-400/20 rounded-[2rem] blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
              <div className="relative flex items-center bg-white rounded-3xl shadow-xl shadow-black/[0.03] border border-gray-100 p-2 overflow-hidden">
                <div className="pl-6 pr-4">
                  <Search className="w-5 h-5 text-gray-400 group-focus-within:text-forest-600 transition-colors" />
                </div>
                <input 
                  type="text" 
                  placeholder="What are you looking for? (e.g. Tractor, Bricks, Wedding Decor...)"
                  className="w-full bg-transparent border-none py-4 text-base font-semibold text-forest-950 focus:outline-none placeholder:text-gray-300 placeholder:font-medium"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm('')}
                    className="p-2 mr-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Categories / Filter Nav */}
        <div className="sticky top-24 z-40 mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white/80 backdrop-blur-xl p-3 border border-white rounded-[2rem] shadow-xl shadow-black/[0.02]"
          >
            <div className="flex items-center p-1 space-x-1 w-full md:w-auto overflow-x-auto no-scrollbar">
              {filterOptions.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-300 whitespace-nowrap
                             ${selectedFilter === filter 
                               ? 'bg-forest-700 text-white shadow-lg shadow-forest-900/20 scale-105' 
                               : 'text-gray-400 hover:text-forest-700 hover:bg-forest-50'}`}
                >
                  {filter}
                </button>
              ))}
            </div>
            
            <div className="hidden md:flex items-center px-6 py-3 bg-gray-50 rounded-2xl border border-gray-100">
              <LayoutGrid className="w-4 h-4 text-forest-600 mr-2.5" />
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
                Showing {filteredCategories.length} Categories
              </span>
            </div>
          </motion.div>
        </div>

        {/* Grid Display */}
        <AnimatePresence mode="popLayout">
          {filteredCategories.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredCategories.map((cat, idx) => (
                <ServiceCard key={cat.id} {...cat} index={idx} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-32 bg-white/50 backdrop-blur-sm rounded-[3rem] border border-dashed border-gray-200"
            >
              <div className="w-24 h-24 bg-forest-50 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl">🔍</div>
              <h3 className="text-2xl font-black text-forest-950 mb-3 tracking-tight">No services found</h3>
              <p className="text-gray-400 font-medium max-w-xs mx-auto mb-10 leading-relaxed">
                We couldn't find anything matching your search. Try adjusting your filters or search terms.
              </p>
              <button 
                onClick={() => { setSearchTerm(''); setSelectedFilter('All'); }}
                className="btn-primary !px-10 !py-4 shadow-xl"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Services;

