'use client';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  { name: 'Sarah M.', text: 'The best flat white I\'ve had outside of Melbourne. Consistent, perfectly balanced, and the staff actually care.', rating: 5 },
  { name: 'James K.', text: 'EasyBeans has ruined every other café for me. The almond croissant alone is worth the trip. Unreal.', rating: 5 },
  { name: 'Aoife R.', text: 'My office is a 10 minute walk away and I make that walk every single morning. The cold brew is exceptional.', rating: 5 },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#1a0f0a]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-14">
          <span className="text-[#c4956a] text-sm tracking-[0.2em] uppercase font-light">What People Say</span>
          <h2 className="font-[var(--font-heading)] text-5xl font-bold text-[#f5f0e8] mt-3">Regulars Who Love Us</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <motion.div key={r.name}
              initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ duration:0.5, delay:i*0.12 }}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 flex flex-col gap-4">
              <Quote className="w-8 h-8 text-[#d4a853]/40" />
              <p className="text-[#c4a080] leading-relaxed flex-1">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div className="font-[var(--font-heading)] font-semibold text-[#f5f0e8]">{r.name}</div>
                <div className="flex gap-0.5">{[...Array(r.rating)].map((_,j) => <Star key={j} className="w-3.5 h-3.5 fill-[#d4a853] text-[#d4a853]" />)}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
