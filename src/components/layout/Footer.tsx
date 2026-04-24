"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Navigation",
      links: [
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Products", href: "/products" },
        { name: "Contact", href: "/contact" }
      ]
    },
    {
      title: "Solutions",
      links: [
        { name: "Blast Engineering", href: "#" },
        { name: "Licensing", href: "#" },
        { name: "Mining Components", href: "#" },
        { name: "Safety Systems", href: "#" }
      ]
    },
    {
      title: "Compliance",
      links: [
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Use", href: "#" },
        { name: "Regulatory Info", href: "#" },
        { name: "Safety Standards", href: "#" }
      ]
    }
  ];

  return (
    <footer className="relative z-[60] bg-brand-dark border-t border-white/5 pt-24 pb-12 overflow-hidden industrial-grid">
      {/* Visual background elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent" />
      
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
          
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-8">
            <Link href="/" className="flex items-center gap-4">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 border border-brand-orange/40 rotate-45" />
                <div className="absolute inset-2 bg-brand-orange/20" />
              </div>
              <span className="text-xl font-bold uppercase tracking-[0.4em] text-white">
                Raj <span className="text-brand-orange text-glow-orange">Enterprises</span>
              </span>
            </Link>
            
            <p className="text-gray-400 max-w-sm leading-relaxed text-sm lg:text-base">
              Precision engineering for high-impact industrial environments. Leading the global frontier in blast technology and structural integrity.
            </p>
            
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                <a 
                  key={social} 
                  href="#" 
                  className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-brand-orange transition-colors"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-1.5 h-1.5 bg-gray-600" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((group) => (
            <div key={group.title} className="space-y-6">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/50">{group.title}</h4>
              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href} 
                      className="text-sm text-gray-400 hover:text-brand-orange transition-colors relative group inline-block"
                    >
                      {link.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-orange transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">
          <p>© {currentYear} Raj Enterprises. All parameters verified.</p>
          <div className="flex gap-12">
            <span>Engineering Excellence</span>
            <span>Global Standard</span>
          </div>
        </div>
      </div>
      
      {/* Decorative large text */}
      <div className="absolute -bottom-12 -right-12 opacity-[0.02] pointer-events-none select-none">
        <h2 className="text-[15vw] font-black leading-none uppercase">Precision</h2>
      </div>
    </footer>
  );
}
