'use client';
import { motion } from 'framer-motion';
import { Leaf, Award, Heart } from 'lucide-react';

const PILLARS = [
  { icon: Leaf, title: 'Ethically Sourced', body: 'Direct trade relationships with farmers in Ethiopia, Colombia, and Guatemala. We visit every farm annually.' },
  { icon: Award, title: 'Award-Winning Baristas', body: 'Our team has placed in the Irish Barista Championship three years running. Coffee is a craft, not a commodity.' },
  { icon: Heart, title: 'Community First', body: 'A percentage of every sale goes to local food banks. Business should be good for the neighbourhood, not just the bottom line.' },
];

export default function Story() {
  return (
    <section id="story" className="py-28 bg-[#1a0f0a]">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <motion.div initial={{ opacity:0, x:-32 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.7 }}>
          <span className="text-[#c4956a] text-sm tracking-[0.2em] uppercase font-light">Who We Are</span>
          <h2 className="font-[var(--font-heading)] text-5xl font-bold text-[#f5f0e8] mt-3 mb-6 leading-tight">Born From a Love<br />of Good Coffee</h2>
          <p className="text-[#a08060] leading-relaxed mb-6">
            EasyBeans started in 2019 when our founder, frustrated by over-roasted beans and under-trained baristas, decided to do it differently. We spent two years tasting, travelling and training before opening our doors.
          </p>
          <p className="text-[#a08060] leading-relaxed mb-8">
            The name comes from a simple belief: great coffee doesn&apos;t have to be complicated. It just has to be honest. Good beans, proper technique, and the patience to let flavour develop.
          </p>
          <div className="flex gap-8">
            {[['2019','Founded'],['4.9★','Rating'],['200+','Regulars']].map(([num, label]) => (
              <div key={label}>
                <div className="font-[var(--font-heading)] text-3xl font-bold text-[#d4a853]">{num}</div>
                <div className="text-[#806040] text-sm">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
        {/* Right */}
        <div className="space-y-5">
          {PILLARS.map((p, i) => (
            <motion.div key={p.title}
              initial={{ opacity:0, x:32 }} whileInView={{ opacity:1, x:0 }}
              viewport={{ once:true }} transition={{ duration:0.5, delay:i*0.1 }}
              className="flex gap-5 p-6 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="w-10 h-10 rounded-xl bg-[#d4a853]/10 flex items-center justify-center flex-shrink-0">
                <p.icon className="w-5 h-5 text-[#d4a853]" />
              </div>
              <div>
                <div className="font-[var(--font-heading)] font-semibold text-[#f5f0e8] mb-1">{p.title}</div>
                <div className="text-[#806040] text-sm leading-relaxed">{p.body}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
