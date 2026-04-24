export default function Industries() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 text-white">
        Global <span className="text-[var(--color-brand-orange)]">Industries</span>
      </h1>
      <div className="space-y-12">
        {['Mining', 'Tunnel Construction', 'Infrastructure', 'Stone Quarrying', 'Large Scale Construction'].map((ind, i) => (
          <div key={i} className="flex items-center gap-12 group">
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/20 flex items-center justify-center group-hover:bg-[#ff5722] group-hover:border-[#ff5722] transition-colors overflow-hidden">
               <span className="text-[#333] font-bold text-2xl group-hover:text-black transition-colors">{i + 1}</span>
            </div>
            <div className="flex-1 border-b border-white/10 pb-8 group-hover:border-[#ff5722] transition-colors">
              <h2 className="text-3xl font-bold uppercase tracking-widest text-white group-hover:text-[#ff5722] transition-colors">{ind}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
