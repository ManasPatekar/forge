export default function Safety() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 text-white drop-shadow-[0_0_20px_rgba(255,87,34,0.3)]">
        Absolute <span className="text-[var(--color-brand-orange)]">Safety</span>
      </h1>
      <p className="text-gray-400 text-xl font-light mb-16 max-w-2xl">
        We orchestrate massive release of energy with surgical precision. Zero-tolerance for error ensures absolute compliance.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { title: 'Zero Incident Focus', val: '100%' },
          { title: 'ISO Certifications', val: '9001' },
          { title: 'Govt Compliance', val: 'TIER 1' },
          { title: 'Enviro Protection', val: 'MAX' },
        ].map((met, i) => (
          <div key={i} className="border border-white/10 bg-black p-8 text-center flex flex-col justify-center items-center hover:bg-[var(--color-brand-grey)] transition-colors cursor-pointer group">
            <span className="text-4xl font-black text-[var(--color-brand-orange)] mb-4 group-hover:scale-110 transition-transform">{met.val}</span>
            <span className="text-sm font-bold uppercase tracking-widest text-gray-500">{met.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
