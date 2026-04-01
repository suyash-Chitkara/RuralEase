import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Globe, Send, Camera, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-forest-950 text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-forest-600 to-forest-700 p-2.5 rounded-xl shadow-lg shadow-forest-900/50">
                <ShoppingBag className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight">Rural<span className="text-terracotta-400">Ease</span></span>
            </div>
            <p className="text-forest-300 text-sm leading-relaxed max-w-xs">
              Empowering rural and semi-urban communities by connecting local vendors with users. Quality services, just a tap away.
            </p>
            <div className="flex space-x-3">
              {[Globe, Send, Camera].map((Icon, i) => (
                <a key={i} href="#" className="p-2.5 bg-forest-900 rounded-xl hover:bg-terracotta-500 transition-all duration-300 hover:-translate-y-0.5 border border-forest-800">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-forest-300 mb-6">Quick Links</h3>
            <ul className="space-y-3.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/services', label: 'Our Services' },
                { to: '/booking', label: 'Book a Service' },
                { to: '/dashboard', label: 'Vendor Dashboard' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-forest-400 hover:text-white transition-colors text-sm flex items-center space-x-1 group">
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-forest-300 mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-forest-400">
                <div className="bg-forest-900 p-1.5 rounded-lg mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-terracotta-400" />
                </div>
                <span className="leading-relaxed">Shiv Mandir Salempur, Jehanabad, Bihar - 804425</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-forest-400">
                <div className="bg-forest-900 p-1.5 rounded-lg">
                  <Phone className="w-3.5 h-3.5 text-terracotta-400" />
                </div>
                <span>+91-8936816074</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-forest-400">
                <div className="bg-forest-900 p-1.5 rounded-lg">
                  <Mail className="w-3.5 h-3.5 text-terracotta-400" />
                </div>
                <span>support@ruralease.in</span>
              </li>
            </ul>
          </div>

          {/* App Download */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-forest-300 mb-6">Get the App</h3>
            <div className="space-y-4">
              <a href="#" className="block bg-forest-900 border border-forest-800 rounded-xl p-4 hover:bg-forest-800 transition-all duration-300 hover:-translate-y-0.5 group">
                <div className="flex items-center space-x-3">
                  <div className="bg-white/10 p-2 rounded-lg group-hover:bg-white/15 transition-colors">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/></svg>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-forest-400 tracking-wider">Get it on</p>
                    <p className="text-sm font-semibold">Google Play</p>
                  </div>
                </div>
              </a>
              <p className="text-[11px] text-forest-500 text-center">iOS version coming soon</p>
            </div>
          </div>
        </div>

        <div className="border-t border-forest-800/50 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-forest-500">&copy; 2026 RuralEase Marketplace Pvt Ltd. All rights reserved.</p>
          <div className="flex space-x-6 text-xs text-forest-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
