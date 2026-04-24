"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  const stats = [
    { label: 'Years Experience', value: '25+' },
    { label: 'Global Projects', value: '1.2k' },
    { label: 'Safety Rating', value: '99.9%' },
    { label: 'Team Experts', value: '450+' },
  ];

  return (
    <div className="pt-48 pb-32 bg-black min-h-screen">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-48">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <span className="text-brand-orange text-[10px] font-bold uppercase tracking-[0.5em] mb-8 block">Legacy of precision</span>
            <h1 className="text-6xl md:text-[8rem] font-black uppercase tracking-tighter leading-[0.85] mb-12">
              About<br />
              <span className="text-brand-orange">Raj Ent.</span>
            </h1>
            <p className="text-gray-400 text-xl md:text-2xl leading-relaxed max-w-xl font-light">
              We are a premier global engineering firm specializing in complex industrial blasting, T1 licensing, and strategic supply chain management.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="space-y-12"
          >
            <div className="p-12 glass relative group overflow-hidden">
              <div className="absolute inset-0 bg-brand-orange/5 translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
              <h3 className="text-3xl font-bold uppercase tracking-tight mb-6 text-white relative z-10">The Mission</h3>
              <p className="text-gray-400 leading-relaxed text-lg relative z-10">
                To orchestrate the release of massive physical energy with surgical accuracy, ensuring that infrastructure and mining progress never compromises the integrity of the environment or human safety.
              </p>
            </div>
            
            <div className="p-12 border border-white/5 relative bg-white/[0.01]">
              <h3 className="text-3xl font-bold uppercase tracking-tight mb-6 text-white">The Vision</h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                Setting the digital and physical standard for the blasting industry. We combine Apple-level design thinking with rigorous engineering to lead the next generation of industrial contractors.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-black py-20 px-6 text-center group hover:bg-white/[0.02] transition-colors duration-500">
              <div className="text-5xl md:text-7xl font-black text-brand-orange mb-4 group-hover:scale-110 transition-transform duration-700">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-[0.4em] text-gray-500 font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
