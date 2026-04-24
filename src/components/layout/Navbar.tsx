"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Products', href: '/products' },
    { name: 'Industries', href: '/industries' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ease-expo ${scrolled ? 'py-4' : 'py-10'}`}
      >
        <div className={`absolute inset-0 liquid-glass mesh-gradient transition-all duration-1000 ${scrolled ? 'opacity-100' : 'opacity-0'}`} />
        
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 relative flex justify-between items-center">
          <Link href="/" className="group flex items-center gap-4">
            <div className="relative w-8 h-8 overflow-hidden">
              <div className="absolute inset-0 bg-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="absolute inset-0 border-2 border-white/20 group-hover:border-brand-orange-500 transition-colors duration-500" />
            </div>
            <span className="text-sm font-black uppercase tracking-[0.6em] text-white">
              Raj <span className="text-brand-orange">Enterprises</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 hover:text-brand-orange transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-brand-orange transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
            <Link 
              href="/contact" 
              className="px-6 py-3 border border-white/10 hover:border-brand-orange text-[10px] font-black uppercase tracking-[0.4em] transition-all bg-white/5 hover:bg-brand-orange hover:text-black"
            >
              Initiate
            </Link>
          </div>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          >
            <div className={`w-8 h-[1px] bg-white transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-8 h-[1px] bg-white transition-all ${isOpen ? 'opacity-0' : ''}`} />
            <div className={`w-8 h-[1px] bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-slate-950 flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <Link 
                    href={link.href} 
                    onClick={() => setIsOpen(false)}
                    className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white hover:text-brand-orange transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
