import React, { useState, createContext, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

const BookingContext = createContext({ openBooking: () => {} });
export const useBooking = () => useContext(BookingContext);

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  // Automatically close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Direct Redirection to Google Form
  const openBooking = () => {
    window.open("https://docs.google.com/forms/d/102nQkdDjRb1Hpi-a2qM9bBEU4XCaI1Enqmzu8u2leWg/viewform", "_blank");
  };

  return (
    <BookingContext.Provider value={{ openBooking }}>
      <div className="min-h-screen relative bg-[#fcfaf7] text-[#65360c]">
        
        {/* --- BACKGROUND LAYER --- */}
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ x: [0, -20, 0], opacity: 0.4 }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -left-20 w-[60%] h-[60%] rounded-full blur-[120px] bg-[#65360c]/10" 
          />
          <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg')` }} />
        </div>

        {/* --- NAVBAR --- */}
        <nav className="fixed top-0 w-full z-[80] px-6 py-4 md:py-6">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            
            <Link to="/" className="flex items-center gap-2 group">
              <img 
                src="/Logo.png" 
                alt="Logo" 
                className="w-20 h-20 md:w-28 md:h-28 object-contain transition-transform duration-500 group-hover:scale-105" 
              />
              <span className="hidden sm:block font-['Gistesy'] text-4xl md:text-6xl tracking-normal text-current leading-none pt-6">
                The Safe Space
              </span>
            </Link>

            <div className="flex items-center gap-4 md:gap-8">
              <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.3em] font-bold">
                <Link to="/about" className="hover:opacity-100 transition-opacity text-current opacity-60">About</Link>
                {isHomePage && (
                  <HashLink smooth to="/#services" className="hover:opacity-100 transition-opacity text-current opacity-60">Services</HashLink>
                )}
                <Link to="/faq" className="hover:opacity-100 transition-opacity text-current opacity-60">FAQs</Link>
                <Link to="/reflections" className="hover:opacity-100 transition-opacity text-current opacity-60">Safe Space Latte</Link>
              </div>

              <div className="flex items-center gap-3 md:gap-6">
                <button 
                  onClick={openBooking} 
                  className="bg-[#65360c] text-white px-5 md:px-6 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold hover:scale-105 transition shadow-lg"
                >
                  Book Session
                </button>
                <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden p-3 opacity-60 hover:opacity-100">
                  <Menu size={20} />
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* --- MAIN CONTENT --- */}
        <main className="relative z-10 pt-24 md:pt-32">
          {children}
        </main>

        {/* --- MOBILE OVERLAY MENU --- */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 z-[150] flex flex-col p-12 backdrop-blur-2xl bg-white/90"
            >
              <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-10 right-10 p-2 opacity-40"><X size={32} /></button>
              <div className="flex items-center gap-2 mb-16">
                 <img src="/Logo.png" alt="Logo" className="w-16 h-16 object-contain" />
                 <span className="font-['Gistesy'] text-4xl text-current pt-4">The Safe Space</span>
              </div>
              <div className="flex flex-col gap-10 text-4xl font-serif italic text-[#65360c]">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/faq">FAQs</Link>
                <Link to="/reflections">Safe Space Latte</Link>
                <button 
                  onClick={openBooking} 
                  className="text-left bg-[#65360c] text-white px-8 py-4 rounded-full text-sm uppercase tracking-widest font-bold mt-4"
                >
                  Book Session
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </BookingContext.Provider>
  );
}