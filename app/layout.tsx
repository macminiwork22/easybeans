import type { Metadata } from 'next';
import { Playfair_Display, Lato } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400','600','700','800'], variable: '--font-heading', display: 'swap' });
const lato = Lato({ subsets: ['latin'], weight: ['300','400','700'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  title: 'EasyBeans | Artisan Coffee & Café',
  description: 'Handcrafted coffee, fresh pastries and a warm atmosphere. Your neighbourhood café in the heart of the city.',
  openGraph: {
    title: 'EasyBeans | Artisan Coffee & Café',
    description: 'Handcrafted coffee, fresh pastries, warm atmosphere.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="font-[var(--font-body)] bg-[#1a0f0a] text-[#f5f0e8]">{children}</body>
    </html>
  );
}
