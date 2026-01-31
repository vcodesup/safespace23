import { motion } from 'framer-motion';
import { Coffee, Quote, Sparkles, Heart, ArrowRight } from 'lucide-react';

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }} 
    whileInView={{ opacity: 1, y: 0 }} 
    viewport={{ once: true }} 
    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
  >
    {children}
  </motion.div>
);

export default function Reflections({ isDarkMode }: { isDarkMode: boolean }) {
  const textColor = isDarkMode ? 'text-[#dacdbf]' : 'text-[#65360c]';
  const bgColor = isDarkMode ? 'bg-white/[0.02]' : 'bg-[#65360c]/[0.03]';
  const borderColor = isDarkMode ? 'border-white/10' : 'border-[#65360c]/10';

  return (
    <div className={`min-h-screen pt-40 px-6 pb-32 ${textColor} selection:bg-[#65360c] selection:text-white`}>
      <div className="max-w-4xl mx-auto">
        
        {/* --- HEADER SECTION --- */}
        <header className="text-center space-y-8 mb-32">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <div className={`p-4 rounded-full border ${borderColor} animate-pulse`}>
              <Coffee size={32} strokeWidth={1} />
            </div>
          </motion.div>

          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-5xl md:text-8xl font-serif italic tracking-tight"
            >
              The Safe Space Latte
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="opacity-50 uppercase tracking-[0.4em] text-[10px] font-bold"
            >
              A cozy blend of stories, reflections, and sparks
            </motion.p>
          </div>
        </header>

        {/* --- THE CONCEPT SECTION --- */}
        <div className="space-y-32">
          <Reveal>
            <div className={`p-12 md:p-20 rounded-[4rem] border ${borderColor} ${bgColor} relative overflow-hidden group`}>
              <Quote className="absolute -top-10 -left-10 w-40 h-40 opacity-[0.03] rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
              
              <div className="relative z-10 space-y-10">
                <p className="text-2xl md:text-4xl font-serif leading-relaxed italic opacity-90">
                  "Just like a latte, it’s a little mix of everything comforting all at once—the warmth of stories, the smoothness of reflections, the frothy little sparks of thoughts and prompts."
                </p>
                
                <div className="h-px w-20 bg-current opacity-20" />
                
                <div className="grid md:grid-cols-2 gap-12 text-lg font-light leading-relaxed opacity-70">
                  <p>Some days it’s a story, some days a feeling, sometimes a reflection or a question that lingers.</p>
                  <p>It’s rich, layered, cozy, and entirely human—a blend that comforts, inspires, and invites you to pause.</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* --- THE EXPERIENCE (STAGGERED CARDS) --- */}
          <section className="grid gap-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Reveal delay={0.1}>
                <div className={`p-10 rounded-[3rem] border ${borderColor} space-y-6 h-full flex flex-col justify-center`}>
                  <Sparkles size={24} className="opacity-40" />
                  <h3 className="text-2xl font-serif italic">Frothy Sparks</h3>
                  <p className="opacity-60 font-light">Short prompts and gentle nudges intended to spark a moment of inner awareness.</p>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className={`p-10 rounded-[3rem] border ${borderColor} space-y-6 h-full flex flex-col justify-center`}>
                  <Heart size={24} className="opacity-40" />
                  <h3 className="text-2xl font-serif italic">Smooth Reflections</h3>
                  <p className="opacity-60 font-light">Layered thoughts on navigating the human experience with kindness and presence.</p>
                </div>
              </Reveal>
            </div>
          </section>

          {/* --- CALL TO ACTION --- */}
          <Reveal>
            <div className="text-center space-y-12 py-20 border-t border-b border-current/5">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-5xl font-serif leading-tight">
                  Because a latte is <br/> <span className="italic opacity-80">best when shared. ☕💛</span>
                </h2>
                <p className="text-xl opacity-60 max-w-2xl mx-auto font-light leading-relaxed">
                  And the best part? You’re welcome too—to read, reflect, and even share your own sip of life with us.
                </p>
              </div>
              
              <button className="bg-[#65360c] text-white px-12 py-6 rounded-full font-medium hover:scale-105 transition-all shadow-2xl flex items-center gap-4 mx-auto group">
                Share your sip of life
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}