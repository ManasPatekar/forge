"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function Services() {
  const services = [
    { 
      id: '01', 
      title: 'Blast Licensing', 
      desc: 'Comprehensive T1 regulatory navigation across 40+ global jurisdictions. We secure the permits that others find impossible.',
      features: ['Regulatory Compliance', 'Environmental Impact', 'Fast-Track Pathways']
    },
    { 
      id: '02', 
      title: 'Engineering Design', 
      desc: 'Computational modeling of blast propagation and fragmentation optimization using proprietary AI algorithms.',
      features: ['Seismic Mapping', 'Force Calculation', 'Pattern Design']
    },
    { 
      id: '03', 
      title: 'Supply Logistics', 
      desc: 'Secure, end-to-end supply chain management for high-consequence industrial components and materials.',
      features: ['Secure Transport', 'Inventory Control', 'Risk Mitigation']
    },
    { 
      id: '04', 
      title: 'Vibration Control', 
      desc: 'Advanced suppression technology to protect sensitive urban infrastructure and structural integrity.',
      features: ['Urban Shielding', 'Shock Absorption', 'Real-time Wave Monitoring']
    }
  ];

  return (
    <div className="pt-48 pb-32 bg-black min-h-screen">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mb-32">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-[8rem] font-black uppercase tracking-tighter leading-none mb-12"
          >
            Surgical<br />
            <span className="text-brand-orange">Precision</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-xl md:text-2xl font-light leading-relaxed max-w-2xl"
          >
            Our services represent the intersection of geological science and engineering mastery.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-12 glass hover:border-brand-orange transition-all duration-700 h-full flex flex-col"
            >
              <div className="text-brand-orange font-black text-xl mb-12 tracking-widest">{service.id} //</div>
              <h3 className="text-4xl font-bold uppercase tracking-tight text-white mb-8 group-hover:text-brand-orange transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-12 flex-grow">
                {service.desc}
              </p>
              <div className="space-y-4">
                {service.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-gray-500 font-bold">
                    <span className="w-1.5 h-1.5 bg-brand-orange rounded-full" />
                    {feature}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
