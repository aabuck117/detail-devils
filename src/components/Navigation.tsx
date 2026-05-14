import { motion } from 'motion/react';

export function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#020000]/80 backdrop-blur-xl border-b border-white/[0.05]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center font-bold text-white text-[10px]">D</div>
          <span className="text-xl font-display font-black tracking-tighter uppercase relative top-[-1px] text-white">Detail <span className="text-red-500">Devils</span></span>
        </a>
        
        <nav className="hidden md:flex items-center gap-10 text-[10px] font-bold tracking-[0.2em] uppercase text-white/50">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#process" className="hover:text-white transition-colors">Process</a>
          <a href="#reviews" className="hover:text-white transition-colors">Client Roster</a>
        </nav>

        <a 
          href="#quote" 
          className="px-6 py-3 border border-white/20 hover:bg-white hover:text-black text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-all"
        >
          Request Quote
        </a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#020000] border-t border-white/[0.05] pt-24 pb-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center font-bold text-white text-[10px]">D</div>
              <span className="text-xl font-display font-black tracking-tighter uppercase relative top-[-1px] text-white">Detail <span className="text-red-500">Devils</span></span>
            </div>
            <p className="text-gray-400 text-xs uppercase tracking-widest leading-relaxed max-w-[200px]">
              Engineered for those who demand showroom quality.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-gray-400">Communication</h4>
            <ul className="space-y-4 text-white text-sm font-light">
              <li><a href="tel:7344504180" className="hover:text-red-500 transition-colors border-b border-white/20 pb-1">(734) 450-4180</a></li>
              <li className="leading-relaxed pt-2">35858 Ford Rd<br/>Westland, MI 48185</li>
              <li className="text-[10px] text-red-500 font-bold uppercase tracking-[0.2em] pt-4">Operational 7 Days A Week <br/> <span className="text-white/30">Closes 8:00 PM</span></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-gray-400">Logistics</h4>
            <div className="text-white/60 text-xs uppercase tracking-widest leading-relaxed">
              Serving Westland, MI <br/>and all surrounding premium zip codes.
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-gray-400">Digital</h4>
            <div className="text-white/60 text-xs uppercase tracking-widest">
              Follow our work<br/>
              <a href="#" className="text-white border-b border-white/20 pb-1 mt-2 inline-block hover:text-red-500 hover:border-red-500 transition-colors">Instagram</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] text-gray-600 font-medium uppercase tracking-[0.3em]">
          <p>© {new Date().getFullYear()} Detail Devils, LLC.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-red-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-red-500 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
