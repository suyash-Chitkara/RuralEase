import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Store, MapPin, Phone, Briefcase, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

const RegisterVendor = () => {
  const { upgradeToVendor } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    upgradeToVendor();
    setIsSuccess(true);
    setIsSubmitting(false);
    
    toast.success('Registration successful! Welcome to RuralEase.');
    
    // Redirect to dashboard after a delay
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6 bg-earth-50">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-12 text-center max-w-md shadow-xl border border-forest-50"
        >
          <div className="w-20 h-20 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-forest-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-forest-950 mb-3">You're All Set!</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Your vendor account has been created. Redirecting you to your new dashboard...
          </p>
          <div className="flex justify-center space-x-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                className="w-2 h-2 bg-forest-600 rounded-full"
              />
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-earth-50 pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">
          
          {/* Left Column: Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-16 lg:mb-0"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-terracotta-50 text-terracotta-500 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-terracotta-100">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Join our 500+ Local Partners</span>
            </div>
            
            <h1 className="text-5xl font-extrabold text-forest-950 leading-tight mb-6 tracking-tight">
              Grow Your Business <br /> with <span className="text-gradient">RuralEase</span>
            </h1>
            
            <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-lg">
              List your services, manage bookings, and reach thousands of customers in your local area. It's time to take your business to the next level.
            </p>

            <div className="space-y-6">
              {[
                { icon: Store, title: 'Build Your Brand', desc: 'Create a professional profile for your services.' },
                { icon: Briefcase, title: 'Manage Everything', desc: 'Track your bookings and earnings in one dashboard.' },
                { icon: Sparkles, title: 'Grow Faster', desc: 'Connect with users looking for services near you.' }
              ].map((benefit, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="bg-white p-3 rounded-xl shadow-sm border border-forest-50">
                    <benefit.icon className="w-6 h-6 text-forest-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-forest-950">{benefit.title}</h3>
                    <p className="text-sm text-gray-500">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-forest-50 relative overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-forest-50 rounded-full translate-x-1/2 -translate-y-1/2 opacity-50 blur-3xl"></div>

            <h2 className="text-2xl font-bold text-forest-950 mb-8 flex items-center space-x-2">
              <Store className="w-6 h-6 text-terracotta-400" />
              <span>Vendor Registration</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-forest-600 uppercase tracking-wider ml-1">Business Name</label>
                  <div className="relative group">
                    <Store className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-forest-600 transition-colors" />
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Prasad Services"
                      className="w-full bg-forest-50 border-transparent focus:border-forest-200 focus:bg-white rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium transition-all outline-none"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-forest-600 uppercase tracking-wider ml-1">Phone Number</label>
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-forest-600 transition-colors" />
                    <input 
                      required
                      type="tel" 
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-forest-50 border-transparent focus:border-forest-200 focus:bg-white rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium transition-all outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-forest-600 uppercase tracking-wider ml-1">Business Category</label>
                <div className="relative group">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-forest-600 transition-colors" />
                  <select className="w-full bg-forest-50 border-transparent focus:border-forest-200 focus:bg-white rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium transition-all outline-none appearance-none">
                    <option value="">Select a category</option>
                    <option value="farming">Farming & Agriculture</option>
                    <option value="transport">Transport & Logistics</option>
                    <option value="construction">Construction Materials</option>
                    <option value="event">Event Services</option>
                    <option value="repair">Repair & Maintenance</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-forest-600 uppercase tracking-wider ml-1">Service Area / Location</label>
                <div className="relative group">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-forest-600 transition-colors" />
                  <input 
                    required
                    type="text" 
                    placeholder="City, District, State"
                    className="w-full bg-forest-50 border-transparent focus:border-forest-200 focus:bg-white rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium transition-all outline-none"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button 
                  disabled={isSubmitting}
                  type="submit" 
                  className={`w-full py-4 bg-forest-700 text-white rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all 
                           ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-forest-800 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 shadow-forest-900/10'}`}
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Complete Registration</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>

              <p className="text-center text-[10px] text-gray-400">
                By registering, you agree to RuralEase for Business <a href="#" className="underline">Terms of Service</a>.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default RegisterVendor;
