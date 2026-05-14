import { motion } from 'motion/react';
import { Map, Droplet, Star, Clock } from 'lucide-react';

const easeOutQuint = [0.22, 1, 0.36, 1];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-16 overflow-hidden flex-1 border-b border-white/[0.05]">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        {/* Subtle Top Badge */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, ease: easeOutQuint }}
           className="mb-8"
        >
          <div className="flex items-center gap-3 px-4 py-2 bg-white/[0.03] border border-white/[0.05] rounded-full backdrop-blur-md">
             <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
             <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Premium Mobile Detailing • Westland, MI</span>
          </div>
        </motion.div>
        
        {/* Massive Headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: easeOutQuint, delay: 0.1 }}
          className="text-center w-full"
        >
          <h1 className="font-display font-black text-[12vw] md:text-[8vw] lg:text-[7vw] leading-[0.85] tracking-tighter uppercase mb-8 text-white flex flex-col items-center">
            <span className="opacity-90">Brings Your</span>
            <span className="text-gradient-red animate-gradient-x">Vehicle Back</span>
            <span className="opacity-90">To Life.</span>
          </h1>
        </motion.div>
        
        {/* Sophisticated Body Copy */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1.2, delay: 0.3, ease: easeOutQuint }}
          className="max-w-2xl mx-auto mb-12 text-center"
        >
          <p className="text-gray-400 text-sm md:text-base leading-relaxed tracking-wide font-light">
            Detail Devils delivers professional interior and exterior detailing right to your driveway. Engineered for those who demand showroom quality without wasting time.
          </p>
        </motion.div>
        
        {/* Premium CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1.2, delay: 0.4, ease: easeOutQuint }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-md"
        >
          <a href="#quote" className="group relative w-full flex items-center justify-center px-8 py-5 bg-white text-black font-bold uppercase text-[11px] tracking-[0.2em] overflow-hidden transition-transform hover:scale-[1.02] active:scale-95">
            <span className="relative z-10 transition-colors group-hover:text-white">Get A Free Quote</span>
            <div className="absolute inset-0 bg-red-600 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out" />
          </a>
          <a href="#services" className="group relative w-full flex items-center justify-center px-8 py-5 border border-white/20 text-white font-bold uppercase text-[11px] tracking-[0.2em] transition-all hover:bg-white/[0.05]">
            View Services
          </a>
        </motion.div>

        {/* Luxury Meta Grid */}
        <motion.div 
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
          className="mt-20 w-full max-w-4xl grid grid-cols-3 gap-px bg-white/[0.05] border border-white/[0.05]"
        >
          <div className="bg-[#020000] p-6 text-center flex flex-col items-center justify-center group">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-1 group-hover:text-red-500 transition-colors">Setup</div>
            <div className="text-[10px] text-white/40 uppercase tracking-widest">We come to you</div>
          </div>
          <div className="bg-[#020000] p-6 text-center flex flex-col items-center justify-center group">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-1 group-hover:text-red-500 transition-colors">Quality</div>
            <div className="text-[10px] text-white/40 uppercase tracking-widest">Showroom results</div>
          </div>
          <div className="bg-[#020000] p-6 text-center flex flex-col items-center justify-center group">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-1 group-hover:text-red-500 transition-colors">Support</div>
            <div className="text-[10px] text-white/40 uppercase tracking-widest">7 Days a Week</div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export function Features() {
  const features = [
    { title: "We Pull Up", desc: "Full service at your home or office. We bring the power and water." },
    { title: "Glossy Finish", desc: "Showroom quality results. Paint correction and ceramic protection." },
    { title: "Deep Clean", desc: "Eliminate stains, odors, and years of neglect from your interior." },
    { title: "Easy Quote", desc: "Transparent and hassle-free pricing. No hidden fees or surprises." }
  ];

  return (
    <section className="py-24 bg-transparent relative z-10 border-b border-white/[0.05]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.05] border border-white/[0.05]">
          {features.map((feat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: i * 0.1, ease: easeOutQuint }}
              className="bg-[#020000] p-8 lg:p-12 group hover:bg-[#050000] transition-colors relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-red-600/0 via-red-600/0 to-red-600/0 group-hover:via-red-600/50 transition-all duration-700" />
              
              <div className="text-stroke-red font-display font-black text-6xl md:text-7xl mb-6 opacity-30 group-hover:opacity-100 transition-opacity">0{i+1}</div>
              
              <div className="text-sm font-bold uppercase tracking-[0.1em] mb-3 text-white">{feat.title}</div>
              <div className="text-[11px] text-gray-500 uppercase tracking-widest leading-relaxed">{feat.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
