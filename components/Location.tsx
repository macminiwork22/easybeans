'use client';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-28 bg-[#0f0905]">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <motion.div initial={{ opacity:0, x:-32 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}>
          <span className="text-[#c4956a] text-sm tracking-[0.2em] uppercase font-light">Come Visit</span>
          <h2 className="font-[var(--font-heading)] text-5xl font-bold text-[#f5f0e8] mt-3 mb-8">Find Us</h2>
          <div className="space-y-6">
            {[
              { icon: MapPin, label: '12 Bean Street, Dublin 2, Ireland' },
              { icon: Clock, label: 'Mon–Fri 7am–6pm · Sat–Sun 8am–5pm' },
              { icon: Phone, label: '+353 1 234 5678' },
              { icon: ExternalLink, label: '@easybeans.coffee' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#d4a853]/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#d4a853]" />
                </div>
                <span className="text-[#a08060]">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
        {/* Map placeholder */}
        <motion.div initial={{ opacity:0, scale:0.95 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }} transition={{ duration:0.6 }}>
          <div className="rounded-2xl overflow-hidden h-72 bg-gradient-to-br from-[#2d1810] to-[#1a0f0a] border border-white/5 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl mb-3">📍</div>
              <div className="font-[var(--font-heading)] text-xl text-[#f5f0e8] mb-1">12 Bean Street</div>
              <div className="text-[#806040] text-sm">Dublin 2, Ireland</div>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                className="inline-block mt-4 px-6 py-2 rounded-full bg-[#d4a853] text-[#1a0f0a] text-sm font-semibold hover:bg-[#e8bc6a] transition-colors">
                Open in Maps
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
