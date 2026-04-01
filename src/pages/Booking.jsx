import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { 
  Calendar, 
  MapPin, 
  Phone, 
  User, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle, 
  ChevronDown,
  ShoppingBag,
  CreditCard,
  Smartphone,
  Wallet,
  IndianRupee,
  Shield,
  Lock,
  Loader2
} from 'lucide-react';
import { categories } from '../data/mockData';

const STEPS = {
  FORM: 'form',
  PAYMENT: 'payment',
  PROCESSING: 'processing',
  SUCCESS: 'success',
};

const PAYMENT_METHODS = [
  {
    id: 'upi',
    name: 'UPI',
    description: 'Google Pay, PhonePe, Paytm',
    icon: Smartphone,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    popular: true,
  },
  {
    id: 'card',
    name: 'Credit / Debit Card',
    description: 'Visa, Mastercard, RuPay',
    icon: CreditCard,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    popular: false,
  },
  {
    id: 'cod',
    name: 'Cash on Service',
    description: 'Pay when the vendor arrives',
    icon: Wallet,
    color: 'text-forest-600',
    bg: 'bg-forest-50',
    border: 'border-forest-200',
    popular: false,
  },
];

const Booking = () => {
  const [step, setStep] = useState(STEPS.FORM);
  const [formData, setFormData] = useState({
    serviceType: '',
    location: '',
    date: '',
    phone: '',
    name: '',
  });
  const [selectedPayment, setSelectedPayment] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [bookingId] = useState(`GR-${Math.floor(100000 + Math.random() * 900000)}`);

  // Simulated service price
  const servicePrices = {
    'Dairy': 450,
    'Confectioners': 2500,
    'Decorators / Tent': 15000,
    'Tractor Services': 800,
    'Truck / Transport': 2500,
    'Brick Suppliers': 7500,
    'Farming Services': 1200,
    'Labour': 500,
    'Cement': 380,
    'Equipment Rental': 1500,
  };

  const servicePrice = servicePrices[formData.serviceType] || 0;
  const platformFee = Math.round(servicePrice * 0.02);
  const gst = Math.round((servicePrice + platformFee) * 0.05);
  const totalAmount = servicePrice + platformFee + gst;

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.serviceType || !formData.phone || !formData.name) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setStep(STEPS.PAYMENT);
    toast.success('Details saved! Choose a payment method.');
  };

  const handlePayment = () => {
    if (selectedPayment === 'upi' && !upiId.includes('@')) {
      toast.error('Please enter a valid UPI ID (e.g. name@upi)');
      return;
    }

    setStep(STEPS.PROCESSING);

    // Simulate payment processing
    setTimeout(() => {
      setStep(STEPS.SUCCESS);
      toast.success('Payment successful! 🎉');
    }, 2500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ─── Processing Screen ────────────────────
  if (step === STEPS.PROCESSING) {
    return (
      <div className="min-h-screen bg-earth-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-16 text-center shadow-[0_8px_30px_rgba(0,0,0,.08)] border border-gray-100 max-w-sm w-full"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
            className="w-16 h-16 mx-auto mb-8"
          >
            <Loader2 className="w-16 h-16 text-forest-600" />
          </motion.div>
          <h2 className="text-xl font-extrabold text-forest-950 mb-2">Processing Payment</h2>
          <p className="text-gray-400 text-sm">Please wait while we confirm your payment...</p>
          <div className="mt-6 flex items-center justify-center space-x-2 text-xs text-gray-400">
            <Lock className="w-3 h-3" />
            <span>256-bit SSL Encrypted</span>
          </div>
        </motion.div>
      </div>
    );
  }

  // ─── Success Screen ───────────────────────
  if (step === STEPS.SUCCESS) {
    return (
      <div className="min-h-screen bg-earth-50 flex items-center justify-center p-6">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl p-10 text-center shadow-[0_8px_30px_rgba(0,0,0,.08)] border border-gray-100 max-w-md w-full relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-forest-600 via-forest-500 to-terracotta-400"></div>
          
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 bg-forest-50 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-forest-600" />
          </motion.div>
          
          <h2 className="text-2xl font-extrabold text-forest-950 mb-2">Booking Confirmed!</h2>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">
            Thank you, <span className="font-bold text-forest-700">{formData.name}</span>! Your <span className="font-bold">{formData.serviceType}</span> booking has been confirmed.
          </p>

          {/* Order details */}
          <div className="bg-earth-50 rounded-xl p-5 mb-6 text-left">
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Booking ID</span>
                <span className="font-bold text-forest-700">{bookingId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Service</span>
                <span className="font-semibold text-forest-950">{formData.serviceType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Payment</span>
                <span className="font-semibold text-forest-950">
                  {selectedPayment === 'cod' ? 'Cash on Service' : `₹${totalAmount.toLocaleString()}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Status</span>
                <span className="text-green-600 font-bold flex items-center space-x-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>{selectedPayment === 'cod' ? 'Confirmed' : 'Paid'}</span>
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-400 mb-6">
            A vendor will contact you shortly at <span className="font-semibold">{formData.phone}</span>
          </p>
          
          <button 
            onClick={() => window.location.href = '/'}
            className="btn-primary w-full py-4 text-sm"
          >
            Return to Home
          </button>
        </motion.div>
      </div>
    );
  }

  // ─── Payment Screen ───────────────────────
  if (step === STEPS.PAYMENT) {
    return (
      <div className="min-h-screen bg-earth-50 pt-10 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <button 
            onClick={() => setStep(STEPS.FORM)}
            className="inline-flex items-center space-x-2 text-forest-700 font-semibold mb-8 hover:text-terracotta-400 transition-colors text-sm group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Details</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left: Payment Methods (3 cols) */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,.04),0_4px_12px_rgba(0,0,0,.03)] overflow-hidden"
              >
                {/* Header */}
                <div className="p-7 border-b border-gray-50">
                  <div className="flex items-center space-x-3">
                    <div className="bg-forest-50 p-2.5 rounded-xl">
                      <CreditCard className="w-5 h-5 text-forest-600" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-forest-950">Payment Method</h2>
                      <p className="text-xs text-gray-400">Select how you'd like to pay</p>
                    </div>
                  </div>
                </div>

                {/* Payment options */}
                <div className="p-6 space-y-3">
                  {PAYMENT_METHODS.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-300 relative ${
                        selectedPayment === method.id 
                          ? `${method.border} ${method.bg} shadow-sm` 
                          : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50/50'
                      }`}
                    >
                      {method.popular && (
                        <span className="absolute top-3 right-3 text-[9px] font-bold uppercase tracking-wider bg-purple-100 text-purple-600 px-2 py-0.5 rounded-md">
                          Popular
                        </span>
                      )}
                      <div className="flex items-center space-x-4">
                        <div className={`${method.bg} p-2.5 rounded-xl`}>
                          <method.icon className={`w-5 h-5 ${method.color}`} />
                        </div>
                        <div>
                          <p className="font-bold text-forest-950 text-sm">{method.name}</p>
                          <p className="text-xs text-gray-400">{method.description}</p>
                        </div>
                      </div>

                      {/* Radio indicator */}
                      <div className={`absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        selectedPayment === method.id ? method.border : 'border-gray-200'
                      }`}>
                        {selectedPayment === method.id && (
                          <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className={`w-2.5 h-2.5 rounded-full ${method.color.replace('text-', 'bg-')}`}
                          />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {/* UPI input field */}
                <AnimatePresence>
                  {selectedPayment === 'upi' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6"
                    >
                      <div className="bg-purple-50 rounded-xl p-5 border border-purple-100">
                        <label className="block text-xs font-bold text-purple-700 uppercase tracking-wider mb-2">
                          Enter UPI ID
                        </label>
                        <input
                          type="text"
                          placeholder="yourname@upi"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="w-full bg-white border-2 border-purple-100 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-purple-300 transition-colors"
                        />
                        <p className="text-[11px] text-purple-400 mt-2">Works with Google Pay, PhonePe, Paytm, BHIM</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Card input fields */}
                <AnimatePresence>
                  {selectedPayment === 'card' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6"
                    >
                      <div className="bg-blue-50 rounded-xl p-5 border border-blue-100 space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-blue-700 uppercase tracking-wider mb-2">Card Number</label>
                          <input type="text" placeholder="4242 4242 4242 4242" maxLength={19}
                            className="w-full bg-white border-2 border-blue-100 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-blue-300 transition-colors" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-blue-700 uppercase tracking-wider mb-2">Expiry</label>
                            <input type="text" placeholder="MM/YY" maxLength={5}
                              className="w-full bg-white border-2 border-blue-100 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-blue-300 transition-colors" />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-blue-700 uppercase tracking-wider mb-2">CVV</label>
                            <input type="password" placeholder="•••" maxLength={4}
                              className="w-full bg-white border-2 border-blue-100 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-blue-300 transition-colors" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* COD note */}
                <AnimatePresence>
                  {selectedPayment === 'cod' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6"
                    >
                      <div className="bg-forest-50 rounded-xl p-5 border border-forest-100">
                        <p className="text-sm text-forest-700 font-medium">
                          💡 Pay ₹{totalAmount.toLocaleString()} directly to the vendor when they arrive for the service.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Pay button */}
                <div className="p-6 border-t border-gray-50">
                  <button
                    onClick={handlePayment}
                    className="w-full btn-primary py-4 text-sm flex items-center justify-center space-x-2.5 !rounded-xl"
                  >
                    <Lock className="w-4 h-4" />
                    <span>
                      {selectedPayment === 'cod' 
                        ? 'Confirm Booking' 
                        : `Pay ₹${totalAmount.toLocaleString()}`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <div className="flex items-center justify-center space-x-4 mt-4">
                    <div className="flex items-center space-x-1 text-[10px] text-gray-400">
                      <Shield className="w-3 h-3" />
                      <span>Secure Payment</span>
                    </div>
                    <div className="flex items-center space-x-1 text-[10px] text-gray-400">
                      <Lock className="w-3 h-3" />
                      <span>SSL Encrypted</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right: Order Summary (2 cols) */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,.04),0_4px_12px_rgba(0,0,0,.03)] sticky top-24"
              >
                <div className="p-7 border-b border-gray-50">
                  <h3 className="text-base font-bold text-forest-950 flex items-center space-x-2">
                    <IndianRupee className="w-4 h-4 text-forest-600" />
                    <span>Order Summary</span>
                  </h3>
                </div>

                <div className="p-6">
                  {/* Service info */}
                  <div className="bg-earth-50 rounded-xl p-4 mb-5">
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-1">Service</p>
                    <p className="font-bold text-forest-950">{formData.serviceType || 'N/A'}</p>
                    <div className="flex items-center space-x-1.5 mt-1 text-xs text-gray-400">
                      <MapPin className="w-3 h-3" />
                      <span>{formData.location || 'N/A'}</span>
                    </div>
                    {formData.date && (
                      <div className="flex items-center space-x-1.5 mt-1 text-xs text-gray-400">
                        <Calendar className="w-3 h-3" />
                        <span>{formData.date}</span>
                      </div>
                    )}
                  </div>

                  {/* Price breakdown */}
                  <div className="space-y-3 text-sm mb-5">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Service Charge</span>
                      <span className="font-semibold text-forest-950">₹{servicePrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Platform Fee (2%)</span>
                      <span className="font-semibold text-forest-950">₹{platformFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">GST (5%)</span>
                      <span className="font-semibold text-forest-950">₹{gst.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gray-100 pt-3 flex justify-between">
                      <span className="font-bold text-forest-950">Total</span>
                      <span className="font-extrabold text-forest-700 text-lg">₹{totalAmount.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Booking details */}
                  <div className="space-y-2 text-xs text-gray-400 pt-3 border-t border-gray-50">
                    <div className="flex justify-between">
                      <span>Booking ID</span>
                      <span className="font-bold text-forest-600">{bookingId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Customer</span>
                      <span className="font-semibold text-forest-950">{formData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Contact</span>
                      <span className="font-semibold text-forest-950">{formData.phone}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── Booking Form (Step 1) ────────────────
  return (
    <div className="min-h-screen bg-earth-50 pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Step indicator */}
        <div className="max-w-5xl mx-auto mb-8">
          <div className="flex items-center justify-center space-x-3 text-xs font-bold">
            <div className="flex items-center space-x-2 text-forest-700">
              <div className="w-7 h-7 rounded-full bg-forest-700 text-white flex items-center justify-center text-xs">1</div>
              <span className="hidden sm:inline">Details</span>
            </div>
            <div className="w-8 h-px bg-gray-200"></div>
            <div className="flex items-center space-x-2 text-gray-300">
              <div className="w-7 h-7 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center text-xs">2</div>
              <span className="hidden sm:inline">Payment</span>
            </div>
            <div className="w-8 h-px bg-gray-200"></div>
            <div className="flex items-center space-x-2 text-gray-300">
              <div className="w-7 h-7 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center text-xs">3</div>
              <span className="hidden sm:inline">Confirmation</span>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,.06)] border border-gray-100">
          
          {/* Left Side: Info */}
          <div className="bg-forest-900 p-10 lg:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <h1 className="text-3xl lg:text-4xl font-extrabold mb-5 leading-tight">Quick & Easy Service <span className="text-terracotta-300">Booking</span></h1>
              <p className="text-forest-200 mb-10 leading-relaxed text-sm">
                Fill out the form to connect with verified local vendors. We ensure fair pricing and skilled professionals for all your needs.
              </p>
              
              <div className="space-y-7">
                {[
                  { icon: ShieldCheckIcon, title: 'Verified Background', desc: 'Secure and trustworthy local experts.' },
                  { icon: Calendar, title: 'Flexible Schedule', desc: 'Pick a date that works best for you.' },
                  { icon: Phone, title: 'Instant Call-back', desc: 'Confirm details directly with the vendor.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-4">
                    <div className="bg-forest-800 p-2.5 rounded-xl">
                      <item.icon className="w-5 h-5 text-terracotta-300" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{item.title}</h4>
                      <p className="text-xs text-forest-300 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Background patterns */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-terracotta-400/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
          </div>

          {/* Right Side: Form */}
          <div className="p-10 lg:p-12">
            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div className="space-y-4">
                <label className="block">
                  <span className="text-xs font-bold text-forest-950 uppercase tracking-wider mb-2 block">Full Name</span>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-forest-700 transition-colors" />
                    <input 
                      type="text" name="name" required
                      placeholder="Enter your name"
                      className="w-full bg-forest-50 border-2 border-transparent rounded-xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:border-forest-100 focus:bg-white transition-all"
                      value={formData.name} onChange={handleInputChange}
                    />
                  </div>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-bold text-forest-950 uppercase tracking-wider mb-2 block">Phone Number</span>
                    <div className="relative group">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-forest-700 transition-colors" />
                      <input 
                        type="tel" name="phone" required
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-forest-50 border-2 border-transparent rounded-xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:border-forest-100 focus:bg-white transition-all"
                        value={formData.phone} onChange={handleInputChange}
                      />
                    </div>
                  </label>

                  <label className="block">
                    <span className="text-xs font-bold text-forest-950 uppercase tracking-wider mb-2 block">Service Category</span>
                    <div className="relative group">
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
                      <select 
                        name="serviceType" required
                        className="w-full bg-forest-50 border-2 border-transparent rounded-xl py-3.5 px-4 pr-10 text-sm focus:outline-none focus:border-forest-100 focus:bg-white transition-all appearance-none"
                        value={formData.serviceType} onChange={handleInputChange}
                      >
                        <option value="">Select Service</option>
                        {categories.map(cat => (
                          <option key={cat.id} value={cat.name}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-bold text-forest-950 uppercase tracking-wider mb-2 block">Location / Village</span>
                  <div className="relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-forest-700 transition-colors" />
                    <input 
                      type="text" name="location"
                      placeholder="e.g. Salempur, Jehanabad"
                      className="w-full bg-forest-50 border-2 border-transparent rounded-xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:border-forest-100 focus:bg-white transition-all"
                      value={formData.location} onChange={handleInputChange}
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="text-xs font-bold text-forest-950 uppercase tracking-wider mb-2 block">Preferred Date</span>
                  <div className="relative group">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-forest-700 transition-colors" />
                    <input 
                      type="date" name="date"
                      className="w-full bg-forest-50 border-2 border-transparent rounded-xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:border-forest-100 focus:bg-white transition-all"
                      value={formData.date} onChange={handleInputChange}
                    />
                  </div>
                </label>
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  className="w-full btn-primary py-4 text-sm flex items-center justify-center space-x-2.5 !rounded-xl"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-[10px] text-center text-gray-400 mt-5">
                  By proceeding, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// Custom ShieldCheck since it's used locally
const ShieldCheckIcon = (props) => (
  <svg 
    {...props}
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export default Booking;
