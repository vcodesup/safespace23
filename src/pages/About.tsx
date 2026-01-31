import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, Sparkles } from 'lucide-react';
import { useBooking } from '../components/Layout';
import Footer from '@/components/Footer';

interface PageProps { isDarkMode: boolean; }

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }} 
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} 
    viewport={{ once: true }} 
    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
  >
    {children}
  </motion.div>
);

export default function AboutPage({ isDarkMode }: PageProps) {
  const { openBooking } = useBooking();
  const borderColor = isDarkMode ? 'border-white/10' : 'border-[#65360c]/10';

  return (
    <>
    <div className="pt-40 pb-32 px-6 max-w-7xl mx-auto min-h-screen selection:bg-[#65360c] selection:text-white">
      
      {/* --- SECTION 1: PURPOSE --- */}
      <section className="grid lg:grid-cols-2 gap-20 items-center mb-40">
        <Reveal>
          <div className="space-y-8">
            <div className="flex items-center gap-4 opacity-40">
              <div className="h-px w-12 bg-current"></div>
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold">My Purpose</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-serif leading-[1.1] tracking-tight">
              To help you <br/> <span className="italic font-light opacity-80">see clearly</span>
            </h1>
            <div className="space-y-6 text-xl md:text-2xl font-light leading-relaxed opacity-70">
              <p>I’m here to help you see yourself clearly—your experiences, relationships, upbringing, and the subtle ways your environment has shaped who you are.</p>
              <p>It’s about understanding your story in full, so you can make choices that feel authentic, gentle, and empowering.</p>
            </div>
          </div>
        </Reveal>
        <Reveal>
          <div className={`aspect-[4/5] rounded-[4rem] overflow-hidden border ${borderColor} shadow-2xl`}>
            <img src="/Founder-About.png" alt="About the Founder" className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000" />
          </div>
        </Reveal>
      </section>

      {/* --- SECTION 2: THE WHY (NEW POETIC SECTION) --- */}
      <section className="mb-40 py-24 bg-[#65360c]/[0.02] rounded-[4rem] px-8 md:px-20 relative overflow-hidden">
        {/* Subtle Background Icon */}
        <Heart className="absolute -bottom-10 -right-10 w-64 h-64 opacity-[0.03] -rotate-12" />
        
        <div className="max-w-4xl mx-auto space-y-20">
          <Reveal>
            <div className="space-y-12">
              <h2 className="text-3xl md:text-5xl font-serif italic leading-snug text-center">
                "We grow up in spaces that shape us."
              </h2>
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 text-lg opacity-60 italic leading-relaxed border-t border-b py-12 border-[#65360c]/10">
                <p>Classrooms that expect us to be perfect.</p>
                <p>Homes that love us, but not always in the ways we need.</p>
                <p>Friendships that demand we fit in.</p>
                <p>Workplaces that measure us by what we can carry, rather than who we are.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="space-y-8 text-center max-w-3xl mx-auto">
              <p className="text-xl md:text-2xl font-light leading-relaxed">
                And slowly, quietly, they teach us to shrink, to hold back, to be tougher than we feel. 
                <span className="block mt-4 text-[#65360c] font-serif italic">To tuck parts of ourselves away so we don’t disrupt the world around us.</span>
              </p>
              <p className="text-lg opacity-60">
                And yet, even as we learn, even as we adapt, the weight lingers. A quiet tiredness. A longing for a space that doesn’t demand anything but our presence.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="pt-12 text-center space-y-6">
              <div className="h-12 w-px bg-[#65360c]/20 mx-auto mb-8"></div>
              <h3 className="text-2xl md:text-4xl font-serif">The Safe Space was born from that longing.</h3>
              <p className="text-xl opacity-80 max-w-2xl mx-auto leading-relaxed">
                A place where you can arrive as you are—<span className="italic">messy, uncertain, human.</span> Where your story is held without judgment, where your pace is honoured, where kindness leads.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- SECTION 3: APPROACH --- */}
      <Reveal>
        <section className={`py-24 border-y ${borderColor} mb-40`}>
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-4 opacity-40 mb-16">
              <Sparkles size={18} />
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold">My Approach</span>
            </div>
            
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
              <div className="lg:col-span-6 space-y-8">
                <h2 className="text-3xl md:text-5xl font-serif leading-[1.2] text-current">
                  I work with a blend of REBT, trauma-aware, somatic-informed, and culturally sensitive practices.
                </h2>
                <p className="text-lg opacity-60 font-light leading-relaxed max-w-xl">
                  Rather than offering a one-size-fits-all solution, I focus on exploring patterns, honoring your experiences, and discovering what truly works for you.
                </p>
              </div>

              <div className="lg:col-span-5 lg:col-start-8 space-y-8 lg:pt-2"> 
                <p className="text-xl opacity-80 font-light leading-relaxed">
                  Sessions are collaborative, reflective, and tailored to your pace, helping you navigate life’s challenges with awareness, balance, and confidence.
                </p>
                <p className="text-lg opacity-60 font-light leading-relaxed italic border-l-2 pl-6 border-[#65360c]/20">
                  I aim to blend professional insight with warmth, curiosity, and genuine human connection.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* --- SECTION 4: PERSONAL NOTE --- */}
      <section className="grid lg:grid-cols-2 gap-20 items-center">


        <Reveal>
          <div className="space-y-12">
            <h2 className="text-4xl md:text-7xl font-serif leading-tight">
              Ready to <br/> <span className="italic font-light opacity-80">start your story?</span>
            </h2>
            <button 
              onClick={openBooking}
              className="bg-[#65360c] text-white px-12 py-6 rounded-full font-medium hover:scale-105 transition-all shadow-2xl flex items-center gap-4 group"
            >
              Book your first session
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </Reveal>
      </section>
    </div>
    <Footer isDarkMode={isDarkMode}/>
    </>
  );
} ``