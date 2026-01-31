import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageCircle, ShieldCheck, Clock, Search, X } from 'lucide-react';
import { useBooking } from '../components/Layout';
import Footer from '@/components/Footer';

interface PageProps { 
  isDarkMode: boolean; 
}

const Reveal = ({ children }: { children: React.ReactNode }) => (
  <motion.div 
    initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }} 
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} 
    viewport={{ once: true }} 
    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const FaqItem = ({ question, answer, isDarkMode }: { question: string, answer: string, isDarkMode: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`border-b ${isDarkMode ? 'border-white/10' : 'border-[#65360c]/10'} py-8`}>
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex justify-between items-center text-left group gap-4"
      >
        <span className="text-xl md:text-2xl font-serif opacity-90 group-hover:italic transition-all">
          {question}
        </span>
        <div className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-white/5' : 'bg-black/5'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pt-6 text-base md:text-lg font-light opacity-60 leading-relaxed max-w-3xl whitespace-pre-line">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FaqPage({ isDarkMode }: PageProps) {
  const { openBooking } = useBooking();
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    { 
      q: "What is therapy?", 
      a: "Therapy is a structured and confidential process where you work with a trained mental health professional to understand your thoughts, emotions, behaviors, and patterns. It supports insight, emotional regulation, and meaningful change."
    },
    { 
      q: "Who can seek therapy?", 
      a: "Therapy is for anyone experiencing emotional distress, confusion, repeated patterns, or life challenges. You do not need to be in crisis to benefit from therapy."
    },
    { 
      q: "What concerns can therapy help with?", 
      a: "Therapy may help with:\n• Anxiety, stress, and overthinking\n• Low mood or depressive symptoms\n• Relationship and interpersonal difficulties\n• Self-esteem and self-worth concerns\n• Emotional regulation\n• Academic, professional, or burnout-related stress\n• Life transitions and personal growth"
    },
    { 
      q: "What happens in the first session?", 
      a: "The first session focuses on understanding your concerns, background, and goals for therapy. It is a collaborative discussion conducted at a pace that feels comfortable for you."
    },
    { 
      q: "Is your therapist trained to help you?", 
      a: "Yes. The therapist holds a Master's degree in Psychology and has formal training in therapeutic work. Practice is guided by ethical standards, evidence-based approaches, and professional supervision whenever required."
    },
    { 
      q: "Is confidentiality maintained?", 
      a: "Yes. All sessions are confidential. Information is disclosed only in situations involving risk of harm to self or others, or when legally required. Any such limits are discussed transparently."
    },
    { 
      q: "What is the duration of each session, and how long does therapy last?", 
      a: "Each therapy session typically lasts 45–50 minutes. There is no fixed duration for therapy as a whole; it depends on your concerns, therapeutic goals, the therapeutic relationship, and mutual agreement."
    },
    { 
      q: "Will the therapist give advice or tell me what to do?", 
      a: "Therapy is not directive advice-giving. The process focuses on helping you develop insight, perspective, and coping strategies so you can make informed decisions aligned with your values."
    },
    { 
      q: "Is online therapy effective?", 
      a: "Yes. Online therapy can be effective when conducted in a private, secure, and confidential setting."
    },
    { 
      q: "What is the cost of therapy?", 
      a: "Therapy is offered on a sliding scale, depending on individual circumstances. Fees can always be openly discussed to find a structure that feels reasonable and sustainable."
    },
    { 
      q: "What are the modes of payment?", 
      a: "Payments are made in advance via UPI, bank transfer, or other digital payment methods. Payment details are shared at the time of booking."
    },
    { 
      q: "How do I book a session?", 
      a: "Sessions can be booked through the website or by contacting us directly. You will receive clear information about the process before your appointment."
    }
  ];

  const filteredFaqs = useMemo(() => {
    return faqs.filter(faq => 
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <>
    <div className="pt-40 pb-32 px-6 max-w-4xl mx-auto min-h-screen relative">
      <Reveal>
        <div className="flex items-center gap-4 mb-8 opacity-40">
          <div className="h-px w-12 bg-current"></div>
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold">Clarity & Support</span>
        </div>
        <h1 className="text-5xl md:text-8xl font-serif leading-[1.1] tracking-tight mb-12">
          Common <br/> <span className="italic font-light opacity-80">Reflections</span>
        </h1>

        {/* --- SEARCH BAR --- */}
        <div className="relative mb-20 group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:opacity-100 transition-opacity" size={20} />
          <input 
            type="text"
            placeholder="Search your concerns..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full py-6 pl-16 pr-6 rounded-2xl border transition-all outline-none text-lg font-light
              ${isDarkMode ? 'bg-white/5 border-white/10 focus:bg-white/10' : 'bg-black/5 border-black/5 focus:bg-white focus:shadow-xl'}`}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-6 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-100 transition-opacity"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </Reveal>
      
      <div className="space-y-2">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, i) => (
            <Reveal key={i}>
              <FaqItem 
                question={faq.q} 
                answer={faq.a} 
                isDarkMode={isDarkMode} 
              />
            </Reveal>
          ))
        ) : (
          <div className="py-20 text-center opacity-40 italic font-serif text-xl">
            No reflections found for "{searchQuery}"
          </div>
        )}
      </div>

      <Reveal>
        <div className={`mt-24 p-12 rounded-[3rem] border text-center space-y-8 transition-all duration-700 
          ${isDarkMode ? 'bg-white/[0.03] border-white/10 shadow-2xl shadow-black/20' : 'bg-[#dacdbf]/20 border-[#65360c]/5'}`}>
          <div className="flex justify-center gap-8 opacity-30">
            <MessageCircle size={28} />
            <Clock size={28} />
            <ShieldCheck size={28} />
          </div>
          <div className="space-y-4">
            <h3 className="text-3xl font-serif italic">Still have a question?</h3>
            <p className="text-lg font-light opacity-60 max-w-md mx-auto">
              I am here to help you navigate this process. Reach out for a brief chat to see if we're the right fit.
            </p>
          </div>
          <button 
            onClick={openBooking}
            className="bg-[#65360c] text-[#e5e1dc] px-12 py-5 rounded-full font-medium hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 shadow-lg inline-flex items-center gap-3"
          >
            Book a session
          </button>
        </div>
      </Reveal>

    </div>
          <Footer isDarkMode/>
          </>
  );
}