"use client";

import React, { useEffect, useRef } from 'react';
import GlobalCanvas from '@/components/home/GlobalCanvas';
import { useStore } from '@/lib/store';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const setCurrentSection = useStore((state) => state.setCurrentSection);
  const setScrollProgress = useStore((state) => state.setScrollProgress);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const sections = gsap.utils.toArray('.scroll-section');

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setScrollProgress(self.progress),
    });

    sections.forEach((section: any, i) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setCurrentSection(i),
        onEnterBack: () => setCurrentSection(i),
      });

      // Character-level or block-level cinematic reveal
      const cinematicElements = section.querySelectorAll('.cinematic-element');
      gsap.fromTo(cinematicElements,
        {
          opacity: 0,
          y: 40,
          filter: 'blur(10px)',
          clipPath: 'inset(100% 0% 0% 0%)'
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [setCurrentSection, setScrollProgress]);

  return (
    <div ref={containerRef} className="relative w-full bg-brand-dark transition-colors duration-1000">
      <GlobalCanvas />

      <div className="relative z-10 w-full overflow-x-hidden">

        {/* HERO SECTION */}
        <section className="scroll-section min-h-screen flex flex-col items-center justify-center pt-24">
          <div className="max-w-screen-xl mx-auto px-6 text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="relative opacity-0 pointer-events-none"
            >
              <div className="absolute inset-0 bg-brand-orange/20 blur-[120px] rounded-full -z-10 animate-pulse" />
              <h1 className="cinematic-element font-display text-[clamp(3.5rem,11vw,13rem)] font-black leading-[0.8] tracking-tighter uppercase mb-6 text-gradient drop-shadow-2xl">
                Controlled<br />
                <span className="text-brand-orange text-glow-orange block">
                  Power
                </span>
              </h1>
            </motion.div>

            <p className="cinematic-element text-gray-400 max-w-2xl mx-auto text-xl md:text-2xl font-light mb-12 leading-relaxed">
              Engineering the geological frontier with absolute precision.
            </p>

            <div className="cinematic-element flex flex-wrap justify-center gap-6">
              <button className="px-10 py-5 bg-brand-orange text-black font-black uppercase tracking-[0.3em] text-xs transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(255,87,34,0.6)] group">
                Initiate Sequence
                <span className="inline-block ml-4 transition-transform group-hover:translate-x-2">→</span>
              </button>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
            <div className="flex items-center gap-10 mb-4 bg-black/40 backdrop-blur-md border border-white/5 py-3 px-6 rounded-full">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-brand-orange rounded-full animate-ping" />
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">Live Telemetry</span>
              </div>
              <div className="w-px h-4 bg-white/10" />
              <div className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-orange">Seismic: Normal</div>
            </div>
            <span className="text-[8px] uppercase tracking-[0.5em] text-gray-500 font-bold tracking-widest">Initiate Scroll Sequence</span>
            <div className="w-[1px] h-20 bg-gradient-to-b from-brand-orange to-transparent" />
          </div>
        </section>

        {/* SECTION 1: LICENSING */}
        <section className="scroll-section min-h-screen flex items-center py-32 industrial-grid">
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block px-4 py-1 border border-brand-orange/30 bg-brand-orange/5 rounded-sm mb-8">
                <span className="text-brand-orange text-[10px] font-bold uppercase tracking-[0.5em]">01 / Regulatory Architecture</span>
              </div>
              <h2 className="cinematic-element font-display text-6xl md:text-9xl font-black uppercase tracking-tighter mb-8 leading-[0.85] text-gradient">
                Blast<br />
                <span className="text-brand-orange decoration-brand-orange/20 underline underline-offset-8">Licensing</span>
              </h2>
              <p className="cinematic-element text-gray-400 text-lg md:text-xl leading-relaxed mb-12 max-w-lg font-light">
                We navigate the world&apos;s most complex regulatory landscapes, securing T1 compliance and rapid deployment pathways for high-consequence operations.
              </p>
              <div className="cinematic-element grid grid-cols-2 gap-8 mb-12 border-l-2 border-brand-orange/20 pl-8">
                <div>
                  <div className="text-2xl font-bold text-white mb-1">Global</div>
                  <div className="text-xs uppercase text-gray-500 tracking-widest">Network Coverage</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white mb-1">Zero</div>
                  <div className="text-xs uppercase text-gray-500 tracking-widest">Compliance Lapses</div>
                </div>
              </div>
              <a href="/services" className="cinematic-element inline-flex items-center gap-6 text-sm font-bold uppercase tracking-[0.3em] text-brand-orange hover:text-white transition-colors group">
                <span className="w-16 h-[1px] bg-brand-orange group-hover:w-24 transition-all duration-500" />
                Engineering Services
              </a>
            </div>
            <div className="order-1 lg:order-2 h-[400px] lg:h-[600px] relative">
              {/* This space is intentionally transparent to show the 3D model */}
            </div>
          </div>
        </section>

        <section className="scroll-section min-h-screen flex items-center py-32 bg-brand-dark/40 backdrop-blur-xl border-y border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 industrial-grid opacity-20" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mb-24">
              <span className="text-brand-orange text-[10px] font-bold uppercase tracking-[0.5em] mb-4 block opacity-50">02 / Industrial Supply</span>
              <h2 className="cinematic-element font-display text-6xl md:text-8xl font-black uppercase tracking-tighter text-white mb-8 text-gradient leading-[0.85]">
                High-Yield<br />
                <span className="text-brand-orange">Technology</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-white/10 p-1px">
              {[
                { title: 'Electronic Detonators', desc: 'Sub-millisecond synchronization for surgical fragmentation.', data: 'SYNC_STABLE 0.00ms' },
                { title: 'Modular Control Systems', desc: 'Encrypted wireless protocols for secure remote initiation.', data: 'SECURE_ENCRYPT AES-512' },
                { title: 'Geological Sensors', desc: 'Real-time seismic feedback and vibration suppression.', data: 'MAG_VEL: 0.12mm/s' }
              ].map((item, i) => (
                <div key={i} className="cinematic-element bg-brand-dark p-12 group hover:bg-white/[0.02] transition-colors duration-700 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-white/10 group-hover:text-brand-orange/40 transition-colors">
                    {item.data}
                  </div>
                  <div className="text-brand-orange font-black text-xs mb-10 tracking-[0.5em]">MODULE_0{i + 1}</div>
                  <h4 className="text-2xl font-bold uppercase tracking-tight text-white mb-6 group-hover:text-brand-orange transition-colors">{item.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed mb-12 font-light">
                    {item.desc}
                  </p>
                  <div className="w-0 h-[1px] bg-brand-orange group-hover:w-full transition-all duration-700" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: CTA */}
        <section className="scroll-section min-h-screen flex flex-col items-center justify-center bg-brand-dark relative py-32 text-center industrial-grid">
          <div className="max-w-5xl px-6 relative">
            <div className="absolute inset-0 bg-brand-orange/5 blur-[150px] rounded-full -z-10" />
            <h2 className="cinematic-element font-display text-8xl md:text-[12rem] font-black uppercase tracking-tighter mb-12 text-white leading-[0.75] text-gradient">
              Ready to<br />
              <span className="text-brand-orange italic">Ignite?</span>
            </h2>
            <p className="cinematic-element text-gray-400 text-xl md:text-3xl font-light mb-20 max-w-3xl mx-auto leading-relaxed italic">
              Partner with Raj Enterprises to redefine the boundaries of engineering possibility.
            </p>
            <div className="cinematic-element flex flex-wrap justify-center gap-10">
              <a href="/contact" className="px-16 py-8 bg-white text-black font-black uppercase tracking-[0.4em] text-sm hover:bg-brand-orange hover:text-white transition-all transform hover:-translate-y-2 duration-500">
                Contact HQ
              </a>
              <a href="/projects" className="px-16 py-8 border border-white/20 text-white font-black uppercase tracking-[0.4em] text-sm hover:bg-white/10 transition-all transform hover:-translate-y-2 duration-500">
                Case Studies
              </a>
            </div>
          </div>
        </section>

      </div>

      {/* Cinematic Vignette Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 shadow-[inset_0_0_150px_rgba(0,0,0,1)]" />
    </div>
  );
}
