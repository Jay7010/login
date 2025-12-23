import React, { useState, useEffect } from 'react';
import { Briefcase, Target, FileText, Bot, TrendingUp, CheckCircle, ArrowRight, Menu, X, Sparkles, Zap, Shield, Star, ChevronRight } from 'lucide-react';

// Navbar Component
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/95 backdrop-blur-lg shadow-lg shadow-purple-500/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <Briefcase className="w-9 h-9 text-purple-400 group-hover:text-purple-300 transition-colors" />
              <div className="absolute inset-0 bg-purple-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              AskJobs
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            <a href="#features" className="px-4 py-2 text-gray-300 hover:text-white transition rounded-lg hover:bg-white/5">Features</a>
            <a href="#how-it-works" className="px-4 py-2 text-gray-300 hover:text-white transition rounded-lg hover:bg-white/5">How It Works</a>
            <a href="#testimonials" className="px-4 py-2 text-gray-300 hover:text-white transition rounded-lg hover:bg-white/5">Success Stories</a>
            <button className="ml-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-6 py-2.5 rounded-xl transition-all shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105">
              Start Free Trial
            </button>
          </div>

          <button 
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900/98 backdrop-blur-lg border-t border-purple-500/20">
          <div className="px-4 py-6 space-y-3">
            <a href="#features" className="block text-gray-300 hover:text-white py-2 px-4 rounded-lg hover:bg-white/5 transition">Features</a>
            <a href="#how-it-works" className="block text-gray-300 hover:text-white py-2 px-4 rounded-lg hover:bg-white/5 transition">How It Works</a>
            <a href="#testimonials" className="block text-gray-300 hover:text-white py-2 px-4 rounded-lg hover:bg-white/5 transition">Success Stories</a>
            <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl mt-4">
              Start Free Trial
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
export default Navbar;
