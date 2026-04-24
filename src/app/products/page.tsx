export default function Products() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 text-white">
        Advanced <span className="text-red-600">Products</span>
      </h1>
      <p className="text-gray-400 text-xl font-light mb-16 max-w-2xl">
        High-yield industrial components. Engineered to perform in extreme environments. 
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {[
          { title: 'Electronic Detonators', spec: 'Sub-millisecond precision', category: 'Initiation' },
          { title: 'Shock Tube Systems', spec: 'Non-electric ruggedized', category: 'Initiation' },
          { title: 'Emulsion Explosives', spec: 'Water resistant high-VOD', category: 'Bulk Explosive' },
          { title: 'Seismic Cables', spec: 'Reinforced tensor mapping', category: 'Data & Control' },
        ].map((p, i) => (
           <div key={i} className="flex gap-8 border-b border-white/10 pb-12 hover:border-[var(--color-brand-orange)] transition-colors duration-300">
             <div className="w-24 h-24 bg-black border border-white/5 flex-shrink-0 flex items-center justify-center">
               <span className="text-[#333] font-black transform rotate-45 text-2xl group-hover:text-[var(--color-brand-orange)] transition-all">#</span>
             </div>
             <div>
               <div className="text-xs uppercase tracking-[0.2em] text-[#ff5722] mb-2 font-bold">{p.category}</div>
               <h3 className="text-2xl font-bold text-white mb-2">{p.title}</h3>
               <p className="text-gray-500 font-mono text-sm">{p.spec}</p>
             </div>
           </div>
        ))}
      </div>
    </div>
  );
}
