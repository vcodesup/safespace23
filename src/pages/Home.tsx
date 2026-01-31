import React, { useState, useEffect } from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useBooking } from '../components/Layout';
import Footer from '@/components/Footer';

const glassCard = "bg-white/40 backdrop-blur-2xl border-white/20 shadow-[20px_20px_50px_rgba(101,54,12,0.05)] ring-1 ring-black/5";

// --- Sensory Depth: Particle Burst ---
const Particles = ({ color }: { color: string }) => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
    {[...Array(14)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ scale: 0, x: 0, y: 0 }}
        animate={{ 
          scale: [0, 1.2, 0],
          x: (Math.random() - 0.5) * 200,
          y: (Math.random() - 0.5) * 200 
        }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: color }}
      />
    ))}
  </div>
);

// --- Hero Interaction: Bursting Bubbles ---
const BurstBubble = ({ word, x, y, size, delay, autoPopDelay, startSide }: any) => {
  const [isPopped, setIsPopped] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsPopped(true), autoPopDelay);
    return () => clearTimeout(timer);
  }, [autoPopDelay]);

  return (
    <div className="absolute transition-all duration-1000" style={{ left: x, top: y, width: size, height: size }}>
      <AnimatePresence>
        {!isPopped ? (
          <motion.div
            key="bubble"
            initial={{ x: startSide === 'left' ? -300 : 300, opacity: 0, scale: 0.5 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ scale: 1.2, opacity: 0, transition: { duration: 0.2 } }}
            transition={{ type: "spring", damping: 18, stiffness: 80, delay }}
            onClick={() => setIsPopped(true)}
            className="w-full h-full flex items-center justify-center rounded-full cursor-pointer border-[3.5px] border-[#65360c]/60 bg-[#65360c]/25 backdrop-blur-xl shadow-xl relative group"
          >
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-black text-[#65360c] px-2 text-center leading-none">
              {word}
            </span>
          </motion.div>
        ) : (
          <Particles key="pop" color="#65360c" />
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Reveal Component ---
const Reveal = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 40 }} 
    whileInView={{ opacity: 1, y: 0 }} 
    viewport={{ once: true, margin: "-10%" }} 
    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const { openBooking } = useBooking();
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = width < 768;

  const servicesList = ["Anxiety & Stress", "Depression & Low Mood", "Relational Patterns", "Trauma", "Emotional Regulation", "Self-Esteem", "Life Transitions", "Grief", "Boundaries"];
  const testimonials = [
    { text: "Working together helped me untangle patterns I’d been stuck in for years. I feel a genuine sense of lightness.", initial: "Akshaye", age: 27 },
    { text: "These sessions feel like a quiet conversation. It’s a rare, safe space where I can share raw thoughts.", initial: "Vruti", age: 21},
    { text: "The approach was so intuitively adapted to my pace. It felt authentic and honoring.", initial: "Vishal", age: 25 }
  ];

  const bubbles = [
    { word: "Anxiety", x: isMobile ? "5%" : "15%", y: isMobile ? "68vh" : "75vh", size: isMobile ? 80 : 110, delay: 0.1, autoPopDelay: 2800, startSide: 'left' },
    { word: "Stress", x: isMobile ? "30%" : "30%", y: isMobile ? "72vh" : "78vh", size: isMobile ? 85 : 120, delay: 0.3, autoPopDelay: 3300, startSide: 'left' },
    { word: "Fear", x: isMobile ? "55%" : "45%", y: isMobile ? "72vh" : "80vh", size: isMobile ? 75 : 90, delay: 0.5, autoPopDelay: 3800, startSide: 'right' },
    { word: "Depression", x: isMobile ? "75%" : "60%", y: isMobile ? "68vh" : "78vh", size: isMobile ? 90 : 130, delay: 0.7, autoPopDelay: 4300, startSide: 'right' },
    { word: "Trauma", x: isMobile ? "15%" : "75%", y: isMobile ? "60vh" : "72vh", size: isMobile ? 80 : 110, delay: 0.9, autoPopDelay: 4800, startSide: 'left' },
    { word: "Grief", x: isMobile ? "70%" : "50%", y: isMobile ? "60vh" : "70vh", size: isMobile ? 75 : 100, delay: 1.1, autoPopDelay: 5300, startSide: 'right' },
  ];

  return (
    <div className="selection:bg-[#65360c] selection:text-white overflow-x-hidden relative">
      
      {/* --- ENHANCEMENT 1: Grainy Texture Overlay --- */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-overlay" 
           style={{ backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg')` }} />

      {/* --- ENHANCEMENT 2: Animated Background Blobs --- */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] rounded-full bg-[#65360c]/5 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], x: [0, -80, 0], y: [0, -100, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[40%] -right-[10%] w-[50%] h-[50%] rounded-full bg-[#65360c]/8 blur-[100px]"
        />
      </div>

      {/* --- HERO SECTION --- */}
      <motion.section className="relative flex flex-col items-center justify-start px-6 text-center w-full mx-auto pt-16 md:pt-20 min-h-[90vh] md:min-h-screen z-10">
        <div className="absolute inset-0 pointer-events-none z-0">
          {bubbles.map((b, i) => <BurstBubble key={i} {...b} />)}
        </div>

        <div className="relative z-10 space-y-8 md:space-y-10 w-full max-w-7xl flex flex-col items-center pointer-events-none">
          {/* ENHANCEMENT 3: Staggered Entrance */}
          <Reveal delay={0.2}>
            <motion.h1 className="text-5xl md:text-[6.5rem] lg:text-[7.5rem] font-serif leading-[1.1] tracking-tighter text-[#65360c] px-2">
              A place for therapy where it feels <span className="italic opacity-80">safe, warm</span> and human.
            </motion.h1>
          </Reveal>
          
          <Reveal delay={0.4}>
            <motion.p className="text-xl md:text-2xl italic font-light opacity-60 max-w-2xl mx-auto leading-relaxed text-[#65360c]">
              Soft, calm and just for you
            </motion.p>
          </Reveal>

          <Reveal delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-4 mt-10 md:mt-12 pb-24 pointer-events-auto">
              <button onClick={openBooking} className="bg-[#65360c] text-white px-10 py-5 rounded-full text-[10px] uppercase tracking-widest font-bold shadow-2xl transition-transform hover:scale-105 active:scale-95">
                Book a session
              </button>
              <Link to="/faq" className="px-10 py-5 rounded-full border border-[#65360c]/20 text-[10px] uppercase tracking-widest font-bold backdrop-blur-md text-[#65360c] hover:bg-[#65360c]/5 transition-colors">
                View FAQs
              </Link>
            </div>
          </Reveal>
        </div>
      </motion.section>

      {/* --- FOUNDATION --- */}
      <Reveal>
        <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto border-t border-[#65360c]/10 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-start text-[#65360c]">
            <div className="lg:col-span-5 relative order-2 lg:order-1">
              <div className={`relative p-3 md:p-4 rounded-[3rem] md:rounded-[4rem] ${glassCard}`}>
                <div className="rounded-[2.5rem] md:rounded-[3rem] aspect-[4/5] overflow-hidden  transition-all duration-1000">
                  <img src="/Founder.png" alt="Founder" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 space-y-10 md:space-y-12 lg:pt-12 text-left order-1 lg:order-2">
              <h2 className="text-5xl md:text-8xl font-serif leading-[1.1] tracking-tighter italic">Hi, you’ve found <span className="not-italic font-light opacity-60">The Safe Space</span></h2>
              <div className={`p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border ${glassCard}`}>
                <p className="text-2xl md:text-3xl font-serif italic leading-relaxed opacity-90 text-current">"I’m here to help you see yourself clearly, so you can make choices that feel authentic and empowering."</p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* --- SERVICES GRID --- */}
      <Reveal>
        <section id="services" className="py-24 md:py-40 px-6 max-w-7xl mx-auto text-[#65360c] relative z-10">
          <div className="text-center space-y-4 mb-24">
            <span className="text-[10px] uppercase tracking-[0.4em] opacity-40 block font-bold">Specializations</span>
            <h2 className="text-5xl md:text-8xl font-serif leading-tight tracking-tighter italic">Areas of <span className="not-italic font-light opacity-50">Support</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((item, idx) => (
              <div key={idx} className={`group relative p-10 md:p-12 transition-all duration-700 hover:-translate-y-4 rounded-[3rem] md:rounded-[4rem] border ${glassCard}`}>
                <div className="flex justify-between items-start mb-12">
                  <div className="w-14 h-14 rounded-2xl bg-[#65360c]/5 flex items-center justify-center transition-all group-hover:bg-[#65360c]/10">
                    <Heart size={26} className="opacity-30 group-hover:opacity-100 transition-all" />
                  </div>
                  <span className="text-[10px] font-bold opacity-10 uppercase tracking-widest">0{idx + 1}</span>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl group-hover:italic transition-all">{item}</h3>
                <div className="absolute bottom-10 right-10 opacity-0 group-hover:opacity-40 transition-all duration-700 translate-x-4 group-hover:translate-x-0">
                  <ArrowRight size={24} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* --- TESTIMONIALS --- */}
      <Reveal>
        <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto text-center text-[#65360c] relative z-10">
          <h2 className="text-5xl md:text-[9rem] font-serif mb-24 tracking-tighter italic leading-none">Client <span className="not-italic font-light opacity-50">Stories</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((item, i) => (
              <div key={i} className={`p-10 md:p-12 rounded-[3rem] md:rounded-[4rem] border flex flex-col justify-between min-h-[400px] transition-all duration-700 ${glassCard}`}>
                <p className="text-xl md:text-2xl italic font-light leading-relaxed opacity-80">"{item.text}"</p>
                <div className="text-left mt-8 md:mt-0">
                  <p className="font-bold text-[10px] tracking-[0.4em] uppercase">{item.initial}</p>
                  <p className="text-[10px] opacity-40 uppercase tracking-widest">{item.age || 'Verified'} Client</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Footer isDarkMode={false}/>
    </div>
  );
}