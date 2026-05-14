import { motion } from 'motion/react';
import { ArrowRight, Phone } from 'lucide-react';

const easeOutQuint = [0.22, 1, 0.36, 1];

export function QuoteForm() {
  return (
    <section id="quote" className="py-32 relative overflow-hidden flex items-center justify-center bg-[#020000] border-b border-white/[0.05]">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.05, 1], y: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 w-full md:w-[800px] h-[600px] bg-red-900/10 blur-[150px]" 
        />
      </div>

      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-20">
          <div className="flex-1 md:pr-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: easeOutQuint }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-[1px] w-12 bg-red-600"></div>
                <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-red-500">Secure Your Spot</span>
              </div>
              <h2 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter text-white mb-6">
                Ready For <br/> <span className="text-stroke">A Reset?</span>
              </h2>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light mb-12 max-w-lg">
                Drop your details below and we'll reply within 24 hours with a custom quote and available dates for your detail.
              </p>
              
              <div className="hidden md:flex flex-col gap-8 border-l border-white/[0.05] pl-8">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-2 text-white">Call or Text</h4>
                  <a href="tel:+15551234567" className="text-2xl font-light text-gray-400 hover:text-white transition-colors group flex items-center gap-4">
                    <Phone className="w-5 h-5 text-red-500" />
                    <span>(555) 123-4567</span>
                  </a>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-2 text-white">Service Area</h4>
                  <p className="text-sm font-light text-gray-500">Westland, Canton, Livonia, Plymouth, and surrounding areas.</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
             initial={{ opacity: 0, y: 40 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 1.2, ease: easeOutQuint, delay: 0.2 }}
             className="w-full md:w-[600px]"
          >
            <form className="bg-[#050000] p-10 border border-white/[0.05] flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <h3 className="text-lg font-bold uppercase tracking-widest border-b border-white/[0.05] pb-6 mb-2">Quote Request</h3>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 p-2 text-white text-sm focus:outline-none focus:border-red-500 transition-colors" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Phone</label>
                  <input type="tel" className="w-full bg-transparent border-b border-white/10 p-2 text-white text-sm focus:outline-none focus:border-red-500 transition-colors" placeholder="(555) 555-5555" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-white/10 p-2 text-white text-sm focus:outline-none focus:border-red-500 transition-colors" placeholder="john@example.com" />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Vehicle Make/Model</label>
                <input type="text" className="w-full bg-transparent border-b border-white/10 p-2 text-white text-sm focus:outline-none focus:border-red-500 transition-colors" placeholder="e.g. 2022 Ford F-150" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <div className="flex flex-col gap-2 mb-4">
                   <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Service Needed</label>
                   <select className="w-full bg-transparent border-b border-white/10 p-2 text-white text-sm focus:outline-none focus:border-red-500 transition-colors appearance-none cursor-pointer">
                     <option value="" disabled className="bg-[#020000]">Select package</option>
                     <option value="full" className="bg-[#020000]">Full Detail</option>
                     <option value="interior" className="bg-[#020000]">Interior Deep Clean</option>
                     <option value="exterior" className="bg-[#020000]">Paint Correction</option>
                     <option value="ceramic" className="bg-[#020000]">Ceramic Coating</option>
                     <option value="other" className="bg-[#020000]">Not Sure</option>
                   </select>
                 </div>
                 <div className="flex flex-col gap-2 mb-4">
                   <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Condition</label>
                   <select className="w-full bg-transparent border-b border-white/10 p-2 text-white text-sm focus:outline-none focus:border-red-500 transition-colors appearance-none cursor-pointer">
                     <option value="" disabled className="bg-[#020000]">Select condition</option>
                     <option value="maintenance" className="bg-[#020000]">Like New</option>
                     <option value="light" className="bg-[#020000]">Lightly Soiled</option>
                     <option value="moderate" className="bg-[#020000]">Moderately Dirty</option>
                     <option value="heavy" className="bg-[#020000]">Heavy Dirt / Stains</option>
                   </select>
                 </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Additional Message</label>
                <textarea rows={3} className="w-full bg-transparent border-b border-white/10 p-2 text-white text-sm focus:outline-none focus:border-red-500 transition-colors resize-none" placeholder="Tell us any specific concerns..."></textarea>
              </div>
              
              <button className="group relative w-full flex items-center justify-center px-8 py-5 bg-white text-black font-bold uppercase text-[11px] tracking-[0.2em] overflow-hidden transition-transform hover:scale-[1.02] active:scale-95 mt-4">
                <span className="relative z-10 transition-colors group-hover:text-white flex items-center gap-3">
                  Submit Request <ArrowRight className="w-4 h-4" />
                </span>
                <div className="absolute inset-0 bg-red-600 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="py-24 bg-transparent relative border-t border-white/0 overflow-hidden text-center z-10 mb-12">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        <motion.h2 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.2, ease: easeOutQuint }}
           className="font-display font-black text-5xl md:text-8xl mb-8 uppercase tracking-tighter leading-[0.85] text-white"
        >
          <span className="text-stroke">Bring Your</span><br/>Vehicle <span className="text-gradient-red">Back To Life</span>
        </motion.h2>
        <motion.a 
           initial={{ opacity: 0, y: 10 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.2, delay: 0.2, ease: easeOutQuint }}
           href="#quote" 
           className="group relative flex items-center justify-center px-12 py-6 bg-white text-black font-bold uppercase text-[12px] tracking-[0.2em] overflow-hidden transition-transform hover:scale-[1.02] active:scale-95"
        >
           <span className="relative z-10 transition-colors group-hover:text-white">Start Your Detail</span>
           <div className="absolute inset-0 bg-red-600 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out" />
        </motion.a>
      </div>
    </section>
  );
}
