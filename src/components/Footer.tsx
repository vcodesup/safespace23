
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  const footerBg = isDarkMode ? 'bg-white/[0.03]' : 'bg-black/[0.03]'; 
  const borderColor = isDarkMode ? 'border-white/10' : 'border-[#65360c]/10';
  const subTextColor = isDarkMode ? 'text-[#dacdbf]/60' : 'text-[#65360c]/60';

  return (
    <footer className={`relative pt-16 pb-10 px-6 transition-colors duration-700 ${footerBg} border-t ${borderColor}`}>
      <div className="max-w-7xl mx-auto">
        
        {/* Condensed Header - Centered on mobile */}
        <div className="mb-10 text-center md:text-left">
          <h3 className="text-2xl font-serif italic opacity-90">Ready to begin?</h3>
          <div className="h-px w-12 bg-[#65360c]/20 mt-2 mx-auto md:mx-0"></div>
        </div>

        {/* Responsive Grid: 1 col on mobile, 3 cols on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 items-start">
          
          {/* 1. Brand & Philosophy - Updated based on document [cite: 16, 20, 24] */}
          <div className="space-y-4 flex flex-col items-center md:items-start text-center md:text-left">
            <Link to="/" className="flex items-center gap-2 group">
              <img src="/Logo.png" alt="Logo" className="w-8 h-8 object-contain" />
              <span className="font-serif text-lg tracking-tighter">The Safe Space</span>
            </Link>
            <p className={`text-xs leading-relaxed font-light max-w-xs ${subTextColor}`}>
              A trauma-aware and culturally sensitive practice blending REBT and somatic-informed therapy.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="https://www.instagram.com/_the.safespace_/" target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full border ${borderColor} opacity-60 hover:opacity-100 transition-all`}>
                <Instagram size={14} />
              </a>
            </div>
          </div>

          {/* 2. Presence & Contact - Phone added before Email [cite: 45] */}
          <div className="space-y-4 flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">Presence</h4>
            <div className="space-y-4 text-xs font-light">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-3 text-center md:text-left">
                <MapPin size={16} className="opacity-40" />
                <p>Bandra West, Mumbai <br/><span className={`text-[10px] ${subTextColor}`}>In-person & Online Sessions</span></p>
              </div>
              
              {/* Added Phone Number Section */}
              <div className="flex flex-col md:flex-row items-center md:items-start gap-3">
                <Phone size={16} className="opacity-40" />
                <a href="tel:+918767884900" className="hover:underline underline-offset-4">
                  +91 87678 84900
                </a>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-3">
                <Mail size={16} className="opacity-40" />
                <a href="mailto:queries@thesafespacebyr.com" className="hover:underline underline-offset-4">
                  queries@thesafespacebyr.com
                </a>
              </div>
            </div>
          </div>

          {/* 3. Map Embed - Full width on mobile */}
          <div className="space-y-4 flex flex-col items-center md:items-start w-full">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">Find the Space</h4>
            <div className={`relative w-full h-40 md:h-32 rounded-[2rem] overflow-hidden border ${borderColor} bg-black/5`}>
              <iframe 
                title="Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.1818258384936!2d72.82772717596525!3d19.055110952601962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9380f3d9a0d%3A0x8e8e78845e2a2253!2sBandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className={`w-full h-full border-0 grayscale opacity-60 contrast-[1.1] ${isDarkMode ? 'invert-[0.9] hue-rotate-180' : ''}`}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* --- BOTTOM LEGAL BAR --- */}
     
      </div>
    </footer>
  );
}