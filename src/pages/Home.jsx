import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
const { ChevronRight, Star, ShieldCheck, Zap, TrendingUp, Phone, ArrowRight, Sparkles } = Icons;
import { categories } from '../data/mockData';

const Home = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  return (
    <div className="bg-earth-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-28 lg:pt-28 lg:pb-36">
        {/* Subtle background grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <motion.div 
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mb-16 lg:mb-0"
            >
              {/* Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center space-x-2 px-4 py-1.5 bg-forest-50 text-forest-700 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-forest-100"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Trusted by 10,000+ Users</span>
              </motion.div>

              <h1 className="text-5xl lg:text-[4.25rem] font-extrabold text-forest-950 leading-[1.1] mb-7 tracking-tight">
                All Local Services{' '}
                <br className="hidden sm:block" />
                at <span className="text-gradient">One Place</span>
              </h1>
              
              <p className="text-lg text-gray-500 mb-10 max-w-lg leading-relaxed">
                Book Tractor, Truck, Construction Materials & Event Services with ease. Transparent pricing, verified vendors, instant confirmations.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/services')}
                  className="btn-primary text-base flex items-center justify-center space-x-2.5 px-8 py-4 !rounded-2xl"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Explore Services</span>
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/register-vendor')}
                  className="btn-secondary text-base px-8 py-4 !rounded-2xl"
                >
                  Become a Vendor
                </motion.button>
              </div>

              {/* Social proof row */}
              <div className="mt-12 flex items-center space-x-6 text-sm text-gray-400">
                <div className="flex -space-x-2">
                  {['🧑‍🌾','👩‍🔧','👨‍💼','👩‍🏭'].map((emoji, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-forest-100 border-2 border-white flex items-center justify-center text-sm">
                      {emoji}
                    </div>
                  ))}
                </div>
                <div>
                  <span className="text-forest-700 font-bold">4.9★</span> from 2,400+ reviews
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative"
            >
              {/* Glow behind image */}
              <div className="absolute -inset-6 bg-gradient-to-br from-forest-200/40 to-terracotta-200/30 rounded-[2rem] blur-3xl opacity-50"></div>
              
              <img 
                src="https://images.unsplash.com/photo-1592919415848-0ca9141e13c9?q=80&w=800" 
                alt="Rural Market" 
                className="relative z-10 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,.12)] border-4 border-white/80 transform hover:rotate-[0.5deg] transition-transform duration-700"
              />

              {/* Floating testimonial card */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-8 -left-4 md:-left-8 z-20 bg-white p-5 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,.1)] border border-gray-100 max-w-[220px]"
              >
                <div className="flex items-center space-x-2 mb-2">
                  <div className="flex space-x-0.5">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="w-3 h-3 text-amber-400 fill-current" />
                    ))}
                  </div>
                  <span className="font-bold text-xs text-forest-700">5.0</span>
                </div>
                <p className="text-xs text-gray-500 italic leading-relaxed">"Simplest way to book a tractor in our village!"</p>
                <p className="text-[10px] font-bold mt-2.5 text-forest-700">— Ramesh P., Farmer</p>
              </motion.div>

              {/* Bookings counter badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -top-4 -right-4 md:-right-6 z-20 bg-white px-4 py-3 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,.1)] border border-gray-100"
              >
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">This Month</p>
                <p className="text-xl font-extrabold text-forest-700">1,240+</p>
                <p className="text-[10px] text-gray-400 font-medium">Bookings</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Categories Grid */}
      <section className="py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-forest-600 font-bold text-sm uppercase tracking-widest mb-3">What We Offer</p>
              <h2 className="section-title">Browse Service Categories</h2>
              <p className="section-subtitle">Explore verified vendors across 10+ service categories — right in your neighborhood.</p>
            </motion.div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5"
          >
            {categories.map((cat, idx) => (
              <motion.div 
                key={cat.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                onClick={() => navigate(`/vendors/${cat.id}`)}
                className="card-hover cursor-pointer group flex flex-col items-center text-center p-7 active:scale-[0.97]"
              >
                <div 
                  className="w-14 h-14 rounded-xl mb-5 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rounded-lg"
                  style={{ backgroundColor: `${cat.color}12`, color: cat.color }}
                >
                  <cat.icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-forest-900 group-hover:text-forest-700 transition-colors uppercase tracking-wider text-[11px] mb-1.5">{cat.name}</h3>
                <span className="text-xl">{cat.emoji}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-14 text-center"
          >
            <button 
              onClick={() => navigate('/services')}
              className="text-forest-700 font-bold hover:text-terracotta-400 transition-all duration-300 inline-flex items-center space-x-1.5 group"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-28 bg-earth-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-forest-600 font-bold text-sm uppercase tracking-widest mb-3">Why RuralEase</p>
              <h2 className="section-title">Built for Rural India</h2>
              <p className="section-subtitle">Bridging the gap between local vendors and rural users with trust, speed, and transparency.</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Verified Vendors', 
                desc: 'Every vendor undergoes a rigorous ground verification. Only the most trusted professionals make it onto our platform.',
                icon: ShieldCheck,
                color: 'text-forest-700',
                bg: 'bg-forest-50',
                borderColor: 'border-forest-100'
              },
              { 
                title: 'Lightning Fast', 
                desc: 'Real-time booking confirmations and local availability. Most bookings are confirmed within 15 minutes.',
                icon: Zap,
                color: 'text-amber-600',
                bg: 'bg-amber-50',
                borderColor: 'border-amber-100'
              },
              { 
                title: 'Transparent Pricing', 
                desc: 'No hidden commissions. See exact rates upfront and pay directly to the vendor. Fair for everyone.',
                icon: TrendingUp,
                color: 'text-terracotta-500',
                bg: 'bg-terracotta-50',
                borderColor: 'border-terracotta-100'
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                whileHover={{ y: -4 }}
                className={`bg-white p-10 rounded-2xl border ${feature.borderColor} text-center transition-all duration-500
                           shadow-[0_1px_3px_rgba(0,0,0,.04),0_4px_12px_rgba(0,0,0,.03)]
                           hover:shadow-[0_12px_40px_rgba(0,0,0,.07)]`}
              >
                <div className={`${feature.bg} ${feature.color} w-14 h-14 rounded-xl mx-auto mb-7 flex items-center justify-center`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-forest-950 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-forest-100 rounded-full mix-blend-multiply filter blur-[80px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-terracotta-100 rounded-full mix-blend-multiply filter blur-[80px] opacity-20 translate-y-1/2 -translate-x-1/2"></div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 rounded-3xl p-12 md:p-16 text-center text-white relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">Ready to get started?</h2>
              <p className="text-forest-200 mb-8 max-w-lg mx-auto text-lg leading-relaxed">
                Join thousands of users who trust RuralEase for reliable local services.
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/booking')}
                  className="px-8 py-4 bg-white text-forest-900 rounded-2xl font-bold hover:bg-earth-50 transition-all duration-300 shadow-xl text-base"
                >
                  Book a Service →
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/register-vendor')}
                  className="px-8 py-4 bg-forest-700 text-white rounded-2xl font-bold hover:bg-forest-600 transition-all duration-300 border border-forest-600 text-base"
                >
                  Register as Vendor
                </motion.button>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/[.03] rounded-full -translate-y-1/2 translate-x-1/2 blur-xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-terracotta-400/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
          </motion.div>
        </div>
      </section>

      {/* Floating CTAs */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-green-500 text-white p-3.5 rounded-full shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 transition-shadow"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .081 5.363.079 11.969c0 2.112.551 4.176 1.595 6.002L0 24l6.163-1.617a11.831 11.831 0 005.883 1.583h.005c6.604 0 11.967-5.364 11.97-11.97.001-3.202-1.242-6.212-3.498-8.47"/></svg>
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-forest-700 text-white p-3.5 rounded-full shadow-lg shadow-forest-700/30 hover:shadow-xl hover:shadow-forest-700/40 transition-shadow flex items-center justify-center"
        >
          <Phone className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
};

export default Home;
