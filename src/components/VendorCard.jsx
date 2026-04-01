import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, CheckCircle2, Phone, ArrowRight } from 'lucide-react';

const VendorCard = ({ id, name, location, rating, reviews, price, image, verified, description }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 flex flex-col h-full group transition-all duration-500
                 shadow-[0_1px_3px_rgba(0,0,0,.04),0_4px_12px_rgba(0,0,0,.03)]
                 hover:shadow-[0_20px_50px_rgba(0,0,0,.08),0_8px_20px_rgba(0,0,0,.04)]
                 hover:-translate-y-1"
    >
      {/* Image container */}
      <div className="relative h-52 overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
        
        {/* Top badges */}
        <div className="absolute top-3 right-3 flex space-x-2">
          {verified && (
            <div className="bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg flex items-center space-x-1.5 shadow-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-forest-600" />
              <span className="text-[11px] font-bold text-forest-700 uppercase tracking-wide">Verified</span>
            </div>
          )}
          <div className="bg-forest-700/95 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg flex items-center space-x-1 shadow-sm">
            <Star className="w-3 h-3 fill-current text-amber-300" />
            <span className="text-[11px] font-bold">{rating}</span>
          </div>
        </div>

        {/* Price badge */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-white/95 backdrop-blur-sm text-forest-900 px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-md border border-white/50">
            {price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-forest-950 group-hover:text-forest-700 transition-colors mb-1.5">{name}</h3>
        
        <div className="flex items-center text-gray-400 text-sm mb-4">
          <MapPin className="w-3.5 h-3.5 mr-1.5 text-terracotta-400 flex-shrink-0" />
          <span className="text-xs">{location}</span>
          <span className="mx-2 text-gray-200">•</span>
          <span className="text-xs text-gray-400">{reviews} reviews</span>
        </div>

        <p className="text-sm text-gray-400 mb-6 line-clamp-2 flex-grow leading-relaxed">
          {description}
        </p>

        {/* Action buttons */}
        <div className="flex space-x-2.5">
          <button 
            onClick={() => navigate('/booking')}
            className="flex-1 btn-primary !py-3 flex items-center justify-center space-x-2 text-sm !rounded-xl"
          >
            <span>Book Now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button className="bg-forest-50 p-3 rounded-xl hover:bg-forest-100 transition-all duration-300 hover:shadow-md">
            <Phone className="w-5 h-5 text-forest-700" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default VendorCard;
