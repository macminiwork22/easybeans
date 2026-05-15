'use client';
import { motion } from 'framer-motion';

const ITEMS = [
  { emoji: '☕', label: 'Latte Art', sub: 'Every cup, a canvas' },
  { emoji: '🥐', label: 'Fresh Pastries', sub: 'Baked daily, 6am' },
  { emoji: '🌿', label: 'Cold Brew', sub: '18hr steep' },
  { emoji: '🍳', label: 'Brunch', sub: 'Sat & Sun 9-2pm' },
  { emoji: '📦', label: 'Whole Bean', sub: 'Take home a bag' },
  { emoji: '🧁', label: 'Patisserie', sub: 'In-house pastry chef' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-[#0f0905]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-14">
          <span className="text-[#c4956a] text-sm tracking-[0.2em] uppercase font-light">The Experience</span>
          <h2 className="font-[var(--font-heading)] text-5xl font-bold text-[#f5f0e8] mt-3">At a Glance</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {ITEMS.map((item, i) => (
            <motion.div key={item.label}
              initial={{ opacity:0, scale:0.92 }} whileInView={{ opacity:1, scale:1 }}
              viewport={{ once:true }} transition={{ duration:0.4, delay:i*0.08 }}
              whileHover={{ scale:1.03 }}
              className="aspect-square rounded-2xl bg-gradient-to-br from-[#2d1810] to-[#1a0f0a] border border-white/5 flex flex-col items-center justify-center gap-3 cursor-default hover:border-[#d4a853]/30 transition-colors">
              <div className="text-5xl">{item.emoji}</div>
              <div className="font-[var(--font-heading)] text-[#f5f0e8] font-semibold">{item.label}</div>
              <div className="text-[#806040] text-xs">{item.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
