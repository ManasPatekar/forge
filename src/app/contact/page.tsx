export default function Contact() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen grid grid-cols-1 md:grid-cols-2 gap-16">
      <div>
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 text-white">
          Secure <span className="text-red-600">Comms</span>
        </h1>
        <p className="text-gray-400 text-lg mb-12 max-w-lg">
          Connect with our central engineering division to initiate a consultation on blast operations and advanced material supply.
        </p>
        
        <div className="space-y-8 uppercase tracking-widest text-sm font-bold">
           <div>
             <span className="text-[var(--color-brand-orange)] block mb-2">HQ Operations</span>
             <p className="text-white">Raj Enterprises, Industrial District Sector 7, Global Operations Server</p>
           </div>
           <div>
             <span className="text-[var(--color-brand-orange)] block mb-2">Emergency Channel</span>
             <p className="text-white">+1 (800) 555-BLAST</p>
           </div>
           <div>
             <span className="text-[var(--color-brand-orange)] block mb-2">Direct Inlet</span>
             <p className="text-white">contact@rajenterprises.com</p>
           </div>
        </div>
      </div>
      <div className="bg-[#111] p-12 border border-white/5">
        <form className="space-y-8 flex flex-col">
          <input type="text" placeholder="Designation / Name" className="bg-transparent border-b border-white/20 pb-4 text-white uppercase tracking-widest text-sm focus:outline-none focus:border-[var(--color-brand-orange)] transition-colors placeholder:text-gray-600" />
          <input type="email" placeholder="Secure Email Channel" className="bg-transparent border-b border-white/20 pb-4 text-white uppercase tracking-widest text-sm focus:outline-none focus:border-[var(--color-brand-orange)] transition-colors placeholder:text-gray-600" />
          <textarea placeholder="Operation Details" rows={5} className="bg-transparent border-b border-white/20 pb-4 text-white uppercase tracking-widest text-sm focus:outline-none focus:border-[var(--color-brand-orange)] transition-colors placeholder:text-gray-600 resize-none"></textarea>
          <button type="submit" className="bg-white text-black font-black uppercase tracking-widest py-4 hover:bg-[var(--color-brand-orange)] hover:text-white transition-colors mt-8">Transmit Data</button>
        </form>
      </div>
    </div>
  );
}
