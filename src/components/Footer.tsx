import React from 'react';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';
import { gsap } from '@/src/lib/gsap';

interface FooterProps {
  onJoinClick: () => void;
}

export const Footer = ({ onJoinClick }: FooterProps) => {
  const scrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (!element) return;
    
    gsap.to(window, {
      duration: 1,
      scrollTo: { y: id, offsetY: 80 },
      ease: 'power3.inOut',
    });
  };

  return (
    <footer className="pt-32 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Massive CTA */}
        <div className="bg-accent rounded-[3rem] p-12 md:p-24 text-center mb-32 relative overflow-hidden group">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 to-transparent scale-150 group-hover:scale-125 transition-transform duration-1000" />
          <h2 className="text-black text-5xl md:text-8xl font-black mb-8 relative z-10 leading-none tracking-tighter uppercase italic">
            Ready To <span className="block mt-4">Transform?</span>
          </h2>
          <p className="text-black/60 text-lg md:text-xl font-bold mb-12 relative z-10 max-w-2xl mx-auto">
            Join thousands of others who have already taken the first step towards their better version.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
             <input 
               type="email" 
               placeholder="Enter your email"
               className="bg-black/10 border-black/20 border text-black font-bold px-8 py-5 rounded-full min-w-[300px] focus:outline-none placeholder:text-black/40"
             />
             <button 
               onClick={onJoinClick}
               className="bg-black text-accent px-12 py-5 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform"
             >
               Get Started Now
             </button>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-black transform rotate-45" />
              </div>
              <span className="text-xl font-black tracking-tighter text-white uppercase leading-none">FUSION</span>
            </div>
            <p className="text-white/40 mb-8 text-sm">
              Pushing human potential to the absolute limit through data, dedication, and world-class coaching.
            </p>
            <div className="flex gap-4">
              <Instagram className="text-white/40 hover:text-accent cursor-pointer transition-colors" size={20} />
              <Twitter className="text-white/40 hover:text-accent cursor-pointer transition-colors" size={20} />
              <Facebook className="text-white/40 hover:text-accent cursor-pointer transition-colors" size={20} />
              <Youtube className="text-white/40 hover:text-accent cursor-pointer transition-colors" size={20} />
            </div>
          </div>

          <div>
             <h5 className="font-display font-black text-xs uppercase tracking-[0.2em] mb-8 text-white/50">Company</h5>
             <ul className="space-y-4 text-sm font-bold text-white/40">
                <li onClick={() => scrollTo('#about')} className="hover:text-accent cursor-pointer transition-colors">Our Story</li>
                <li onClick={() => scrollTo('#trainers')} className="hover:text-accent cursor-pointer transition-colors">Careers</li>
                <li onClick={() => scrollTo('#about')} className="hover:text-accent cursor-pointer transition-colors">Safety</li>
                <li onClick={() => scrollTo('#trainers')} className="hover:text-accent cursor-pointer transition-colors">Partners</li>
             </ul>
          </div>

          <div>
             <h5 className="font-display font-black text-xs uppercase tracking-[0.2em] mb-8 text-white/50">Programs</h5>
             <ul className="space-y-4 text-sm font-bold text-white/40">
                <li onClick={() => scrollTo('#programs')} className="hover:text-accent cursor-pointer transition-colors">Personal Training</li>
                <li onClick={() => scrollTo('#programs')} className="hover:text-accent cursor-pointer transition-colors">Group HIIT</li>
                <li onClick={() => scrollTo('#programs')} className="hover:text-accent cursor-pointer transition-colors">Nutrition Plans</li>
                <li onClick={() => scrollTo('#programs')} className="hover:text-accent cursor-pointer transition-colors">Hybrid Online</li>
             </ul>
          </div>

          <div>
             <h5 className="font-display font-black text-xs uppercase tracking-[0.2em] mb-8 text-white/50">Support</h5>
             <ul className="space-y-4 text-sm font-bold text-white/40">
                <li onClick={() => scrollTo('#home')} className="hover:text-accent cursor-pointer transition-colors">Help Center</li>
                <li onClick={() => scrollTo('#home')} className="hover:text-accent cursor-pointer transition-colors">Contact Us</li>
                <li onClick={() => scrollTo('#home')} className="hover:text-accent cursor-pointer transition-colors">Privacy Policy</li>
                <li onClick={() => scrollTo('#home')} className="hover:text-accent cursor-pointer transition-colors">Terms of Service</li>
             </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center py-12 border-t border-white/5 text-xs font-bold text-white/20 uppercase tracking-widest gap-4 text-center">
           <p>© 2024 FITFUSION GLOBAL. ALL RIGHTS RESERVED.</p>
           <div className="flex gap-8">
              <span>Privacy</span>
              <span>Terms</span>
              <span>Cookies</span>
           </div>
           <p>MADE WITH DEDICATION</p>
        </div>
      </div>
    </footer>
  );
};
