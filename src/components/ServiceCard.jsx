import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const ServiceCard = ({ id, name, icon: Icon, emoji, color, description, index = 0 }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6 }}
      onClick={() => navigate(`/vendors/${id}`)}
      className="bg-white rounded-2xl p-7 border border-gray-100 flex flex-col items-center text-center cursor-pointer group transition-all duration-500 relative overflow-hidden
                 shadow-[0_1px_3px_rgba(0,0,0,.04),0_4px_12px_rgba(0,0,0,.03)]
                 hover:shadow-[0_12px_40px_rgba(0,0,0,.08),0_4px_12px_rgba(0,0,0,.04)]"
    >
      {/* Accent bar on top */}
      <div 
        className="absolute top-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
      ></div>

      {/* Icon container */}
      <div 
        className="w-16 h-16 rounded-2xl mb-5 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rounded-xl"
        style={{ backgroundColor: `${color}12`, color: color }}
      >
        <Icon className="w-7 h-7" />
      </div>
      
      <h3 className="text-base font-bold text-forest-900 group-hover:text-forest-700 transition-colors mb-2">{name}</h3>
      <p className="text-xs text-gray-400 leading-relaxed mb-5 line-clamp-2">{description}</p>
      
      {/* Bottom row */}
      <div className="flex items-center justify-between w-full mt-auto">
        <span className="text-xl">{emoji}</span>
        <div className="w-8 h-8 rounded-full bg-forest-50 flex items-center justify-center group-hover:bg-forest-700 transition-colors duration-300">
          <ArrowUpRight className="w-4 h-4 text-forest-600 group-hover:text-white transition-colors duration-300" />
        </div>
      </div>

      {/* Background glow on hover */}
      <div 
        className="absolute -bottom-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-[0.06] transition-all duration-700 blur-2xl"
        style={{ backgroundColor: color }}
      ></div>
    </motion.div>
  );
};

export default ServiceCard;
