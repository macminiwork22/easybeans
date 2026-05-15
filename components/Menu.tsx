'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

const MENU = {
  Coffee: [
    { name: 'Flat White', desc: 'Double ristretto, velvety microfoam', price: '€3.80' },
    { name: 'Cortado', desc: 'Equal parts espresso and warm milk', price: '€3.20' },
    { name: 'Cold Brew', desc: '18-hour steep, served over ice', price: '€4.50' },
    { name: 'Pour Over', desc: 'Single origin, filter grind, 4min brew', price: '€5.20' },
    { name: 'Matcha Latte', desc: 'Ceremonial grade, oat milk', price: '€4.80' },
    { name: 'Espresso Tonic', desc: 'Double shot, Fever-Tree tonic, lime', price: '€5.50' },
  ],
  Food: [
    { name: 'Avocado Toast', desc: 'Sourdough, poached egg, dukkah', price: '€8.50' },
    { name: 'Almond Croissant', desc: 'Twice baked, house frangipane', price: '€4.20' },
    { name: 'Açaí Bowl', desc: 'Granola, seasonal fruit, honey', price: '€9.50' },
    { name: 'Club Sandwich', desc: 'Free range chicken, smoked bacon', price: '€11.50' },
    { name: 'Banana Bread', desc: 'Walnuts, brown butter glaze', price: '€3.80' },
    { name: 'Grain Bowl', desc: 'Farro, roasted veg, tahini', price: '€12.50' },
  ],
};

export default function Menu() {
  const [tab, setTab] = useState<'Coffee' | 'Food'>('Coffee');
  return (
    <section id="menu" className="py-28 bg-[#0f0905]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }} className="text-center mb-14">
          <span className="text-[#c4956a] text-sm tracking-[0.2em] uppercase font-light">What We Serve</span>
          <h2 className="font-[var(--font-heading)] text-5xl font-bold text-[#f5f0e8] mt-3 mb-4">Our Menu</h2>
          <p className="text-[#a08060] max-w-md mx-auto">Crafted with care, sourced with purpose. Every item on our menu is made fresh daily.</p>
        </motion.div>

        {/* Tab switcher */}
        <div className="flex justify-center gap-2 mb-12">
          {(['Coffee', 'Food'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-8 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${tab === t ? 'bg-[#d4a853] text-[#1a0f0a]' : 'border border-white/10 text-[#c4956a] hover:border-[#c4956a]'}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MENU[tab].map((item, i) => (
            <motion.div key={item.name}
              initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ duration:0.4, delay:i*0.07 }}
              className="flex items-start justify-between gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#d4a853]/20 hover:bg-white/[0.05] transition-all group cursor-default">
              <div>
                <div className="font-[var(--font-heading)] text-[#f5f0e8] font-semibold group-hover:text-[#d4a853] transition-colors">{item.name}</div>
                <div className="text-[#806040] text-sm mt-0.5">{item.desc}</div>
              </div>
              <div className="text-[#d4a853] font-semibold flex-shrink-0 text-sm">{item.price}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
