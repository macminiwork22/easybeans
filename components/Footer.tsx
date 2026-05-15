import { Coffee } from 'lucide-react';
export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Coffee className="w-5 h-5 text-[#d4a853]" />
          <span className="font-[var(--font-heading)] font-semibold text-[#f5f0e8]">EasyBeans</span>
        </div>
        <p className="text-[#604030] text-sm">© 2025 EasyBeans. All rights reserved.</p>
        <div className="flex gap-6">
          {['Menu','Story','Location'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-[#604030] hover:text-[#c4956a] text-sm transition-colors">{item}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
