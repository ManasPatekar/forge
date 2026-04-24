export default function Projects() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 text-white drop-shadow-[0_0_20px_rgba(255,87,34,0.3)]">
        Case <span className="text-[var(--color-brand-orange)]">Studies</span>
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { title: 'Subterranean Expansion Alpha', type: 'Mining', location: 'Northern Territories' },
          { title: 'Project Hyperlink Tunnel', type: 'Infrastructure', location: 'European Alps' },
          { title: 'Deep Core Extraction Site', type: 'Quarrying', location: 'Western Craton' },
        ].map((proj, i) => (
           <div key={i} className="group relative break-inside-avoid border border-white/10 bg-black aspect-square p-8 hover:border-[var(--color-brand-orange)] transition-colors overflow-hidden flex flex-col justify-end">
             <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
             <div className="relative z-20">
               <span className="text-[10px] text-[var(--color-brand-orange)] font-bold uppercase tracking-[0.3em]">{proj.type} — {proj.location}</span>
               <h3 className="text-2xl font-black text-white mt-2 group-hover:text-[var(--color-brand-orange)] transition-colors">{proj.title}</h3>
             </div>
             <div className="absolute top-8 right-8 w-12 h-12 border border-white/20 rounded-full flex justify-center items-center opacity-0 group-hover:opacity-100 group-hover:bg-[#ff5722] group-hover:border-[#ff5722] transition-all transform rotate-45 group-hover:rotate-0">
               <span className="text-black font-black">→</span>
             </div>
           </div>
        ))}
      </div>
    </div>
  );
}
