'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Wallet } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-white p-2 rounded-xl">
              <Wallet className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-primary tracking-tight">My<span className="text-accent">Loyal</span>ink</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-gray-600 hover:text-primary font-medium transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-gray-600 hover:text-primary font-medium transition-colors">How it Works</Link>
            <Link href="#testimonials" className="text-gray-600 hover:text-primary font-medium transition-colors">Testimonials</Link>
            
            <div className="flex items-center gap-4 ml-4">
              <Link href="#login" className="text-primary font-medium hover:text-accent-dark transition-colors">
                Login
              </Link>
              <Link 
                href="#contact" 
                className="uiverse-button bg-primary hover:bg-accent-dark text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-600 hover:text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 py-4 px-4 flex flex-col gap-4"
        >
          <Link href="#features" className="text-gray-800 font-medium py-2 border-b border-gray-50" onClick={() => setIsMobileMenuOpen(false)}>Features</Link>
          <Link href="#how-it-works" className="text-gray-800 font-medium py-2 border-b border-gray-50" onClick={() => setIsMobileMenuOpen(false)}>How it Works</Link>
          <Link href="#testimonials" className="text-gray-800 font-medium py-2 border-b border-gray-50" onClick={() => setIsMobileMenuOpen(false)}>Testimonials</Link>
          <div className="flex flex-col gap-3 mt-2">
            <Link href="#login" className="text-center text-primary font-medium py-2 border border-primary rounded-full" onClick={() => setIsMobileMenuOpen(false)}>
              Login
            </Link>
            <Link href="#contact" className="uiverse-button text-center bg-primary text-white font-medium py-2 rounded-full" onClick={() => setIsMobileMenuOpen(false)}>
              Get Started
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
