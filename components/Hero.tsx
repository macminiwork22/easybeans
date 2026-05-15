'use client';
import { motion } from 'framer-motion';
import { ArrowDown, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0f0a] via-[#2d1810] to-[#1a0f0a]" />
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #c4956a 0%, transparent 50%), radial-gradient(circle at 80% 20%, #d4a853 0%, transparent 40%)' }} />
      {/* Grain texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'1\'/%3E%3C/svg%3E")' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <div className="flex items-center gap-2 mb-8">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-[#d4a853] text-[#d4a853]" />)}
              <span className="text-sm text-[#c4956a] ml-1">200+ Happy Customers</span>
            </div>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
            className="font-[var(--font-heading)] text-6xl md:text-7xl lg:text-8xl font-bold text-[#f5f0e8] leading-[1.0] tracking-tight mb-6">
            Where Every<br />
            <span className="text-gradient">Cup Tells</span><br />
            A Story
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.6 }}
            className="text-[#a08060] text-xl leading-relaxed max-w-md mb-10">
            Artisan coffee sourced from the world&apos;s finest estates. Freshly baked pastries. A space designed for the moments that matter.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.6 }}
            className="flex flex-wrap gap-4">
            <a href="#menu" className="px-8 py-4 rounded-full bg-[#d4a853] text-[#1a0f0a] font-semibold hover:bg-[#e8bc6a] transition-all hover:scale-105 duration-150">
              View Our Menu
            </a>
            <a href="#story" className="px-8 py-4 rounded-full border border-[#c4956a]/30 text-[#c4956a] hover:border-[#c4956a] hover:text-[#f5f0e8] transition-all">
              Our Story
            </a>
          </motion.div>
        </div>

        {/* Coffee card */}
        <motion.div initial={{ opacity: 0, scale: 0.9, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16,1,0.3,1] }}
          className="relative">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-[#2d1810] to-[#1a0f0a] border border-white/5 shadow-2xl flex items-center justify-center">
            <div className="text-center p-12">
              <div className="text-9xl mb-6">☕</div>
              <div className="font-[var(--font-heading)] text-3xl font-bold text-[#f5f0e8] mb-2">Signature Blend</div>
              <div className="text-[#c4956a]">Ethiopia · Colombia · Guatemala</div>
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                {[['Notes','Chocolate, Citrus'],['Roast','Medium'],['Brew','V60, Espresso']].map(([label, val]) => (
                  <div key={label}>
                    <div className="text-[#d4a853] font-semibold text-sm">{label}</div>
                    <div className="text-[#a08060] text-xs mt-1">{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Floating badge */}
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-4 -right-4 bg-[#d4a853] text-[#1a0f0a] rounded-2xl px-4 py-3 font-semibold text-sm shadow-lg">
            🏆 Best Café 2025
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown className="w-5 h-5 text-[#c4956a]/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
