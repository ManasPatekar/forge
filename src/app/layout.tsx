import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/layout/SmoothScroll';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'Raj Enterprises | Industrial Blast Engineering',
  description: 'Premium, cinematic, high-performance industrial website for Raj Enterprises, specializing in blast element licensing, industrial blasting components, and engineering solutions.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="bg-brand-dark text-white antialiased">
        <SmoothScroll>
          <Navbar />
          <main className="min-h-screen relative z-10">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
