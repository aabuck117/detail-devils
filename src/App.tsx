/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar, Footer } from './components/Navigation';
import { Hero, Features } from './components/HomeHero';
import { Services, BeforeAfter } from './components/HomeServices';
import { Process, Testimonials } from './components/HomeProcess';
import { QuoteForm, FinalCTA } from './components/HomeConversion';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="bg-[#020000] min-h-screen text-white font-sans overflow-hidden flex flex-col relative w-full overflow-y-auto">
      {/* Global Ambient Background - Expensive Look */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020000]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/20 via-[#020000] to-[#020000] opacity-100" />
        
        {/* Subtle Hairline Grid */}
        <div className="absolute inset-0 hairline-grid [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_20%,transparent_100%)] opacity-50"></div>

        {/* Slow, Deep Ambient Glows */}
        <motion.div 
          animate={{ opacity: [0.1, 0.15, 0.1], scale: [1, 1.1, 1], x: [0, 30, 0] }} 
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-red-800/20 blur-[150px] rounded-full mix-blend-screen"
        />
        <motion.div 
          animate={{ opacity: [0.05, 0.1, 0.05], scale: [1, 1.2, 1], x: [0, -30, 0] }} 
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-orange-900/10 blur-[120px] rounded-full mix-blend-screen"
        />
        
        {/* Film grain noise for luxury texture */}
        <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}></div>
      </div>

      <div className="relative z-10 flex flex-col w-full">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Services />
          <BeforeAfter />
          <Process />
          <Testimonials />
          <QuoteForm />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}
