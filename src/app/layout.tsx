import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MovableAssistant from '@/components/chatbot/MovableAssistant';

export const metadata: Metadata = {
  title: 'SwasthyaSetu - National Digital Healthcare Platform of India',
  description: 'National unified digital healthcare platform for India providing ABDM HFR-verified hospital discovery, rapid emergency ambulance dispatch, highway smart accident response, and secure patient health records.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#fcfbf9] text-slate-900 selection:bg-primary-500 selection:text-white">
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <MovableAssistant />
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
