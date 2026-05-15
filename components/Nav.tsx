'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Coffee } from 'lucide-react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <motion.nav initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: [0.16,1,0.3,1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#1a0f0a]/95 backdrop-blur-md border-b border-white/5 py-3' : 'py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Coffee className="w-6 h-6 text-[#d4a853]" />
          <span className="font-[var(--font-heading)] text-xl font-semibold tracking-tight text-[#f5f0e8]">EasyBeans</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Menu','Story','Gallery','Location'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-[#c4956a] hover:text-[#f5f0e8] transition-colors tracking-wide">{item}</a>
          ))}
        </div>
        <a href="#location" className="px-5 py-2 rounded-full bg-[#d4a853] text-[#1a0f0a] text-sm font-semibold hover:bg-[#e8bc6a] transition-colors">
          Find Us
        </a>
      </div>
    </motion.nav>
  );
}
