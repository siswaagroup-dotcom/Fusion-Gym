import React from 'react';
import { gsap } from '@/src/lib/gsap';

interface NavbarProps {
  onJoinClick: () => void;
}

export const Navbar = ({ onJoinClick }: NavbarProps) => {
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
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-12 py-8 bg-transparent">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
          <div className="w-3 h-3 bg-black transform rotate-45" />
        </div>
        <span className="text-xl font-black tracking-tighter text-white uppercase">FUSION</span>
      </div>

      <div className="hidden md:flex items-center gap-10 text-sm font-medium uppercase tracking-widest text-white/70">
        {['Home', 'Programs', 'Trainers', 'About'].map((item) => (
          <button
            key={item}
            onClick={() => scrollTo(item === 'Programs' ? '#programs' : `#${item.toLowerCase()}`)}
            className="hover:text-white transition-colors cursor-pointer"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={onJoinClick}
          className="px-6 py-2 border border-accent text-accent rounded-full hover:bg-accent hover:text-black transition-all duration-300 font-bold"
        >
          Join Fitness
        </button>
      </div>
    </nav>
  );
};
