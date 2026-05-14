import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Services() {
  const services = [
    { title: "Full Detail Package", desc: "Our signature reset. Inside and out, polished and protected to perfection." },
    { title: "Interior Deep Clean", desc: "Steam cleaning, extraction, and protection. Overnight express available." },
    { title: "Paint Enhancement", desc: "Compound and machine polishing to remove swirls and restore deep gloss." },
    { title: "Ceramic Coating", desc: "Long-lasting protection against the season's worst weather and elements." },
    { title: "Hand & Touchless Washes", desc: "Scratch-free maintenance washes to preserve your clear-coat safely." },
    { title: "Commercial & Fleet", desc: "Transits of all sizes, work vehicles, and semi-trucks (with or without sleepers)." },
  ];

  return (
    <section id="services" className="py-32 bg-transparent relative border-b border-white/[0.05] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-red-600"></div>
              <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-red-500">System Reset</span>
            </div>
            <h2 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter text-white">
              Detailing <br/> <span className="text-stroke">Packages</span>
            </h2>
          </motion.div>
          <motion.a 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            href="#quote" 
            className="group flex justify-center items-center gap-4 border border-white/10 px-8 py-5 hover:bg-white text-white hover:text-black transition-all"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Request Pricing</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
          </motion.a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.05] border border-white/[0.05]">
          {services.map((srv, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 * i, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col justify-end p-8 md:p-12 min-h-[280px] bg-[#020000] hover:bg-[#050000] transition-colors cursor-pointer overflow-hidden"
            >
               <div className="text-stroke font-display font-black text-[120px] leading-none absolute -top-4 -right-4 opacity-10 group-hover:text-stroke-red group-hover:opacity-20 transition-all duration-700">
                 0{i+1}
               </div>

               <div className="relative z-10 mt-auto">
                 <h4 className="text-lg font-bold uppercase mb-3 text-white group-hover:text-red-500 transition-colors tracking-[0.1em]">{srv.title}</h4>
                 <p className="text-[11px] text-gray-500 uppercase tracking-widest leading-relaxed">{srv.desc}</p>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BeforeAfter() {
  return (
    <section className="py-32 bg-transparent border-b border-white/[0.05] relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black text-5xl md:text-7xl mb-16 uppercase tracking-tighter text-white"
        >
          The Devil Is In <br/> <span className="text-gradient">The Details</span>
        </motion.h2>
        
        <motion.div 
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
           className="relative w-full overflow-hidden border border-white/[0.05] h-[500px] md:h-[700px] flex flex-col md:flex-row group"
        >
          {/* Before side */}
          <div className="w-full md:w-1/2 h-1/2 md:h-full bg-[#050000] flex items-center justify-center p-12 border-b md:border-b-0 md:border-r border-white/[0.05] relative">
            <div className="w-full h-full border border-white/[0.05] rounded flex items-center justify-center relative overflow-hidden bg-black">
               <span className="font-display font-black text-6xl tracking-tighter text-white/[0.03] uppercase absolute">BEFORE</span>
               <div className="text-xs font-bold text-gray-600 uppercase tracking-[0.3em] relative z-10">Damaged State</div>
            </div>
          </div>
          
          {/* After side */}
          <div className="w-full md:w-1/2 h-1/2 md:h-full bg-[#020000] flex items-center justify-center p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-900/10 blur-[80px]" />
            <div className="w-full h-full border border-red-500/20 bg-gradient-to-br from-red-950/10 to-black rounded flex items-center justify-center relative overflow-hidden">
               <span className="font-display font-black text-6xl tracking-tighter text-red-500/10 uppercase absolute">AFTER</span>
               <div className="text-xs font-bold text-white uppercase tracking-[0.3em] drop-shadow-[0_0_10px_rgba(220,38,38,0.5)] relative z-10">Flawless Finish</div>
            </div>
          </div>
        </motion.div>
        
        <p className="mt-12 text-[10px] text-gray-500 uppercase tracking-[0.3em]">Placeholder for visual comparison slider.</p>
      </div>
    </section>
  );
}
