import { motion } from 'motion/react';
import { Star, Sparkles } from 'lucide-react';

const easeOutQuint = [0.22, 1, 0.36, 1];

export function Process() {
  const steps = [
    { num: "01", title: "Request A Quote", desc: "Fill out our quick form. Let us know what you drive and what service you need." },
    { num: "02", title: "Choose Your Package", desc: "We review your request and recommend the perfect detailing package for your vehicle." },
    { num: "03", title: "We Pull Up", desc: "Our fully equipped van arrives at your home or office on the scheduled day." },
    { num: "04", title: "Drive Away Clean", desc: "We hand over the keys to a vehicle that feels brand new, inside and out." },
  ];

  return (
    <section id="process" className="py-32 bg-transparent relative border-b border-white/[0.05] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: easeOutQuint }}
          className="font-display font-black text-5xl md:text-7xl mb-20 uppercase tracking-tighter text-white"
        >
          How It Works
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-white/[0.05] border border-white/[0.05]">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 1, ease: easeOutQuint }}
              className="relative p-10 bg-[#020000] z-10 group hover:bg-[#050000] transition-colors"
            >
              <div className="text-stroke font-display font-black text-6xl opacity-30 mb-8 group-hover:text-stroke-red group-hover:opacity-100 transition-all duration-700">
                {step.num}
              </div>
              <h3 className="text-sm font-bold tracking-[0.1em] uppercase mb-4 text-white group-hover:text-red-500 transition-colors">{step.title}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed uppercase tracking-widest">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const reviews = [
    { quote: "I received VIP treatment and my SUV smells great and looks better than ever.", author: "Kendell Murphy", source: "Google Review" },
    { quote: "Excellent service, very professional, reasonable pricing.", author: "Darlene Bailey", source: "Google Review" },
    { quote: "Quality service, detailed my interior to looking brand new.", author: "DeJuan Loude", source: "Google Review" },
  ];

  return (
    <section id="reviews" className="py-32 bg-transparent relative overflow-hidden border-b border-white/[0.05]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: easeOutQuint }}
            className="flex-1"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-red-600"></div>
              <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-red-500">Client Roster</span>
            </div>
            <h2 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter text-white">
              Reputation <br/> <span className="text-stroke">Matters</span>
            </h2>
          </motion.div>
        </div>
        
        <div className="mt-12 overflow-hidden w-full relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 md:w-64 bg-gradient-to-r from-[#020000] to-transparent z-20 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 md:w-64 bg-gradient-to-l from-[#020000] to-transparent z-20 pointer-events-none"></div>
          
          <motion.div 
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex gap-8 w-max"
          >
             {/* Duplicate reviews to create seamless scroll */}
            {[...reviews, ...reviews, ...reviews, ...reviews].map((rev, i) => (
              <div 
                key={i}
                className="w-[350px] md:w-[450px] shrink-0 bg-[#050000] p-10 border border-white/[0.05] relative hover:bg-[#080000] transition-colors group"
                style={{ marginLeft: i === 0 ? '1rem' : 0 }}
              >
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 fill-red-600 text-red-600" />
                  ))}
                </div>
                <div className="relative z-10 text-sm md:text-base leading-relaxed tracking-wide text-gray-300 font-light mb-8">
                   "{rev.quote}"
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-white uppercase text-xs tracking-widest">{rev.author}</span>
                  <span className="text-[10px] text-red-500 uppercase tracking-widest mt-1">{rev.source}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
