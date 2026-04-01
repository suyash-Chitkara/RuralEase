import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth, ROLES } from '../context/AuthContext';
import { ShieldCheck, User, Store, ArrowRight, ShoppingBag } from 'lucide-react';

const roleCards = [
  {
    role: ROLES.USER,
    icon: User,
    title: 'User',
    subtitle: 'Browse & Book',
    description: 'Explore local services, view vendor profiles, and book services for your needs.',
    features: ['Browse all services', 'View vendor profiles', 'Book services', 'Track bookings'],
    gradient: 'from-blue-500 to-blue-700',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    text: 'text-blue-700',
    hoverBorder: 'hover:border-blue-300',
  },
  {
    role: ROLES.VENDOR,
    icon: Store,
    title: 'Vendor',
    subtitle: 'Manage & Earn',
    description: 'List your services, view incoming bookings, and grow your local business.',
    features: ['Manage listings', 'View bookings', 'Track earnings', 'Vendor dashboard'],
    gradient: 'from-terracotta-400 to-terracotta-600',
    bg: 'bg-terracotta-50',
    border: 'border-terracotta-100',
    text: 'text-terracotta-500',
    hoverBorder: 'hover:border-terracotta-300',
  },
  {
    role: ROLES.ADMIN,
    icon: ShieldCheck,
    title: 'Admin',
    subtitle: 'Full Access',
    description: 'Complete platform management — vendors, bookings, analytics, and settings.',
    features: ['Full dashboard', 'Manage vendors', 'View analytics', 'All permissions'],
    gradient: 'from-forest-600 to-forest-800',
    bg: 'bg-forest-50',
    border: 'border-forest-100',
    text: 'text-forest-700',
    hoverBorder: 'hover:border-forest-300',
  },
];

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleLogin = (role) => {
    login(role);
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen bg-earth-50 flex flex-col">
      {/* Header */}
      <div className="pt-8 pb-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center space-x-3 mb-3"
        >
          <div className="bg-gradient-to-br from-forest-600 to-forest-800 p-2.5 rounded-xl shadow-md shadow-forest-700/20">
            <ShoppingBag className="text-white w-5 h-5" />
          </div>
          <span className="text-2xl font-extrabold text-forest-800 tracking-tight">
            Rural<span className="text-terracotta-400">Ease</span>
          </span>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="flex-grow flex items-center justify-center px-4 pb-16">
        <div className="max-w-4xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-forest-600 font-bold text-sm uppercase tracking-widest mb-3">Choose Your Role</p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-forest-950 tracking-tight mb-3">
              Welcome to RuralEase
            </h1>
            <p className="text-gray-500 max-w-md mx-auto">
              Select how you'd like to use the platform. Each role has different permissions and views.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {roleCards.map((card, idx) => (
              <motion.div
                key={card.role}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + idx * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <button
                  onClick={() => handleLogin(card.role)}
                  className={`w-full text-left bg-white rounded-2xl p-7 border ${card.border} ${card.hoverBorder} transition-all duration-500 group
                             shadow-[0_1px_3px_rgba(0,0,0,.04),0_4px_12px_rgba(0,0,0,.03)]
                             hover:shadow-[0_12px_40px_rgba(0,0,0,.08)] hover:-translate-y-1.5 active:scale-[0.98]`}
                >
                  {/* Icon + title */}
                  <div className="flex items-center space-x-3 mb-5">
                    <div className={`${card.bg} p-3 rounded-xl`}>
                      <card.icon className={`w-6 h-6 ${card.text}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-forest-950">{card.title}</h3>
                      <p className={`text-xs font-semibold ${card.text} uppercase tracking-wider`}>{card.subtitle}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">{card.description}</p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {card.features.map((f, i) => (
                      <li key={i} className="flex items-center space-x-2 text-xs text-gray-500">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${card.gradient}`}></div>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <div className={`flex items-center justify-center space-x-2 py-3 rounded-xl bg-gradient-to-r ${card.gradient} text-white font-semibold text-sm
                                   group-hover:shadow-lg transition-shadow`}>
                    <span>Continue as {card.title}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center text-xs text-gray-400 mt-8"
          >
            This is a demo — no real authentication is required. Select a role to explore the platform.
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export default Login;
