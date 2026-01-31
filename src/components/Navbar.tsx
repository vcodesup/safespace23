import { useState, useEffect } from 'react';
import {  X, Sun, Moon, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  openBooking: () => void;
}

export default function Navbar({ isDarkMode, toggleTheme, openBooking }: NavbarProps) {
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      
      // 1. Handle background transition
      setIsScrolled(currentScrollY > 20);

      // 2. Handle scroll-hide logic (Hide on scroll down, show on scroll up)
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true); // Scrolling up
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  useEffect(() => {
    document.body.style.overflow = isSideNavOpen ? 'hidden' : 'unset';
  }, [isSideNavOpen]);

  return (
    <>
      {/* --- MOBILE SIDE NAV --- */}
      <div className={`fixed inset-0 z-[250] transition-all duration-300 ${isSideNavOpen ? 'visible' : 'invisible'}`}>
        <div 
          className={`absolute inset-0 bg-black/40 backdrop-blur-md transition-opacity duration-300 ${isSideNavOpen ? 'opacity-100' : 'opacity-0'}`} 
          onClick={() => setIsSideNavOpen(false)} 
        />
        <div className={`absolute top-0 right-0 bottom-0 w-[80%] max-w-xs ${isDarkMode ? 'bg-[#1a1614]' : 'bg-[#e5e1dc]'} p-8 transition-transform duration-500 ease-out shadow-2xl ${isSideNavOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full">
            <div className="flex justify-end mb-10">
              <button onClick={() => setIsSideNavOpen(false)} className="p-2 opacity-60 hover:opacity-100 transition"><X size={28} /></button>
            </div>
            
            <nav className="flex flex-col gap-8 flex-grow mt-10">
              <Link to="/" onClick={() => setIsSideNavOpen(false)} className="text-3xl font-serif">Home</Link>
              <Link to="/about" onClick={() => setIsSideNavOpen(false)} className="text-3xl font-serif">About</Link>
              <Link to="/faq" onClick={() => setIsSideNavOpen(false)} className="text-3xl font-serif">FAQs</Link>
              
              <div className="h-px w-12 bg-current opacity-10 my-4" />
              
              <button onClick={toggleTheme} className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] font-bold opacity-60">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />} 
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
              </button>
            </nav>
            
            <button 
              onClick={() => { setIsSideNavOpen(false); openBooking(); }} 
              className="w-full bg-[#65360c] text-[#e5e1dc] py-5 rounded-full font-medium shadow-xl mt-auto flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform active:scale-95"
            >
              Book Session <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* --- STICKY TOP NAV WITH REFINED GLASSMORPHISM --- */}
      <nav className={`fixed top-0 left-0 right-0 z-[150] px-4 md:px-8 transition-all duration-500 transform 
        ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}
        ${isScrolled ? 'py-4' : 'py-8'}`}>
        
        <div className={`max-w-7xl mx-auto flex justify-between items-center px-6 md:px-8 py-3 md:py-4 rounded-full transition-all duration-700 
          ${isScrolled 
            ? isDarkMode 
              ? 'bg-black/20 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]' 
              : 'bg-white/30 backdrop-blur-2xl border border-white/40 shadow-[0_8px_32px_0_rgba(101,54,12,0.05)]'
            : 'bg-transparent border border-transparent'}`}>
          
          <Link to="/" className="flex items-center gap-4 group">
            <img 
              src="/Logo.png" 
              alt="Logo" 
              className="w-14 h-14 md:w-20 md:h-20 object-contain transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="flex flex-col leading-tight">
              <span className={`font-serif text-xl md:text-2xl tracking-tighter transition-colors duration-700 ${isDarkMode ? 'text-[#dacdbf]' : 'text-[#65360c]'}`}>
                The Safe Space
              </span>
              <span className={`italic font-light text-[10px] md:text-xs opacity-50 transition-colors duration-700 ${isDarkMode ? 'text-[#dacdbf]' : 'text-[#65360c]'}`}>
                Psychotherapy
              </span>
            </div>
          </Link>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-8">
            <div className={`flex gap-8 text-[10px] uppercase tracking-[0.2em] font-bold opacity-60 ${isDarkMode ? 'text-[#dacdbf]' : 'text-[#65360c]'}`}>
               <Link to="/about" className="hover:opacity-100 transition-opacity">About</Link>
               <Link to="/faq" className="hover:opacity-100 transition-opacity">FAQs</Link>
            </div>
            
            <button 
              onClick={toggleTheme} 
              className={`p-2 rounded-full transition-all duration-500 hover:rotate-12 ${isDarkMode ? 'bg-white/10 text-[#dacdbf]' : 'bg-[#65360c]/5 text-[#65360c]'}`}
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            
            <button 
              onClick={openBooking} 
              className="bg-[#65360c] text-[#e5e1dc] px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:scale-105 transition-all shadow-lg active:scale-95"
            >
              Book Session
            </button>
          </div>

          <button className="md:hidden p-2 flex items-center justify-center" onClick={() => setIsSideNavOpen(true)}>
            <div className={`flex flex-col gap-1.5 transition-opacity ${isDarkMode ? 'text-[#dacdbf]' : 'text-[#65360c]'}`}>
              <div className="w-6 h-0.5 bg-current rounded-full" />
              <div className="w-4 h-0.5 bg-current rounded-full ml-auto" />
            </div>
          </button>
        </div>
      </nav>
    </>
  );
}