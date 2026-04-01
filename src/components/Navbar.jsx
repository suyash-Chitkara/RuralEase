import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
const { Menu, X, ShoppingBag, Sparkles, LayoutDashboard, LogOut, ChevronDown } = Icons;
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth, ROLES } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { auth, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close user menu when clicking outside
  useEffect(() => {
    const close = () => setShowUserMenu(false);
    if (showUserMenu) document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [showUserMenu]);

  if (!auth) return null;

  // Build nav links based on role
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ];

  if (auth.role === ROLES.USER || auth.role === ROLES.ADMIN) {
    navLinks.push({ name: 'Book Now', path: '/booking', isCta: true });
  }

  if (auth.role === ROLES.VENDOR || auth.role === ROLES.ADMIN) {
    navLinks.push({ name: 'Dashboard', path: '/dashboard' });
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const roleColorMap = {
    [ROLES.ADMIN]: { bg: 'bg-forest-50', text: 'text-forest-700', border: 'border-forest-100', dot: 'bg-forest-500' },
    [ROLES.USER]: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-100', dot: 'bg-blue-500' },
    [ROLES.VENDOR]: { bg: 'bg-terracotta-50', text: 'text-terracotta-500', border: 'border-terracotta-100', dot: 'bg-terracotta-400' },
  };

  const rc = roleColorMap[auth.role];

  return (
    <nav className={`glass-nav sticky top-0 transition-all duration-500 ${scrolled ? 'py-2 shadow-lg shadow-black/[.03]' : 'py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-br from-forest-600 to-forest-800 p-2.5 rounded-xl shadow-md shadow-forest-700/20 group-hover:shadow-lg group-hover:shadow-forest-700/30 transition-shadow duration-300">
              <ShoppingBag className="text-white w-5 h-5" />
            </div>
            <span className="text-2xl font-extrabold text-forest-800 tracking-tight">
              Rural<span className="text-terracotta-400">Ease</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1.5">
            {navLinks.filter(l => !l.isCta).map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                    isActive 
                      ? 'text-forest-700 bg-forest-50' 
                      : 'text-gray-500 hover:text-forest-700 hover:bg-forest-50/60'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-forest-600 rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}

            <div className="w-px h-6 bg-gray-100 mx-1.5"></div>

            {/* CTA if applicable */}
            {navLinks.find(l => l.isCta) && (
              <Link to="/booking" className="btn-primary flex items-center space-x-2 text-sm !py-2.5 !px-5">
                <Sparkles className="w-4 h-4" />
                <span>Book Now</span>
              </Link>
            )}

            {/* Role badge + user menu */}
            <div className="relative ml-2">
              <button
                onClick={(e) => { e.stopPropagation(); setShowUserMenu(!showUserMenu); }}
                className={`flex items-center space-x-2 px-3 py-2 rounded-xl ${rc.bg} ${rc.border} border transition-all duration-300 hover:shadow-md`}
              >
                <div className={`w-2 h-2 rounded-full ${rc.dot}`}></div>
                <span className={`text-xs font-bold ${rc.text} uppercase tracking-wider`}>{auth.config.label}</span>
                <ChevronDown className={`w-3 h-3 ${rc.text} transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-gray-100 shadow-[0_12px_40px_rgba(0,0,0,.1)] py-2 z-50"
                  >
                    <div className="px-4 py-3 border-b border-gray-50">
                      <p className="text-sm font-bold text-forest-950">{auth.user.name}</p>
                      <p className="text-xs text-gray-400">{auth.user.email}</p>
                    </div>
                    <div className="px-3 py-2">
                      <div className={`flex items-center space-x-2 px-2 py-1.5 rounded-lg ${rc.bg}`}>
                        <div className={`w-2 h-2 rounded-full ${rc.dot}`}></div>
                        <span className={`text-xs font-semibold ${rc.text}`}>Role: {auth.config.label}</span>
                      </div>
                    </div>
                    <div className="px-2 pt-1 pb-1 border-t border-gray-50 mt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-2 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Switch Role / Logout</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <div className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg ${rc.bg} ${rc.border} border`}>
              <div className={`w-1.5 h-1.5 rounded-full ${rc.dot}`}></div>
              <span className={`text-[10px] font-bold ${rc.text} uppercase`}>{auth.config.label}</span>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-forest-700 focus:outline-none p-2 rounded-lg hover:bg-forest-50 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-forest-50"
          >
            <div className="px-4 pt-3 pb-4 space-y-1">
              {/* User info */}
              <div className="px-3 py-3 mb-2 bg-gray-50 rounded-xl">
                <p className="text-sm font-bold text-forest-950">{auth.user.name}</p>
                <p className="text-xs text-gray-400">{auth.user.email}</p>
              </div>

              {navLinks.filter(l => !l.isCta).map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 text-base font-semibold rounded-xl transition-all ${
                    location.pathname === link.path
                      ? 'text-forest-700 bg-forest-50'
                      : 'text-gray-600 hover:text-forest-700 hover:bg-forest-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {navLinks.find(l => l.isCta) && (
                <div className="pt-2">
                  <Link
                    to="/booking"
                    onClick={() => setIsOpen(false)}
                    className="w-full btn-primary flex justify-center items-center space-x-2 !py-3.5"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Book Now</span>
                  </Link>
                </div>
              )}

              <div className="pt-2">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-sm text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Switch Role / Logout</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
