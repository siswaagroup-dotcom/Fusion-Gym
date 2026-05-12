import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from '@/src/lib/gsap';
import { Heart, Flame, Zap } from 'lucide-react';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Floating animation for badges
      gsap.to('.badge', {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        stagger: 0.2,
      });

      // Entry animations
      gsap.from('.hero-title-line', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        stagger: 0.2,
      });

      gsap.from('.model-img', {
        scale: 1.1,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
      });

      // Parallax for the model and title
      gsap.to('.model-img', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: 100,
        scale: 1.1,
      });

      // Badges morphing parallax (moving down as user scrolls)
      gsap.to('.badge', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: 400,
        opacity: 0,
        stagger: 0.1,
      });

      // Background text parallax
      gsap.to('.parallax-bg-text', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: -200,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center pt-24 overflow-hidden">
      {/* Background Text Parallax */}
      <div className="absolute inset-0 flex items-center justify-between px-12 pointer-events-none opacity-5">
        <span className="parallax-bg-text text-[20vw] font-black origin-center -rotate-90 select-none">PUSH</span>
        <span className="parallax-bg-text text-[20vw] font-black origin-center rotate-90 select-none">NEXT</span>
      </div>

      <div className="relative z-10 text-left w-full max-w-7xl px-12 mt-12 grid grid-cols-1 lg:grid-cols-2 items-center">
        <div>
          <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/30 rounded-full mb-6">
            <span className="text-accent text-xs font-bold uppercase tracking-widest">Elite Performance Center</span>
          </div>
          <h1 className="hero-title flex flex-col leading-[0.82] tracking-tighter">
            <span className="hero-title-line text-[110px] font-black italic uppercase">Sculpt</span>
            <span className="hero-title-line text-[110px] font-black italic uppercase text-accent">Your Body</span>
          </h1>
          <p className="text-white/50 text-lg max-w-md my-10 leading-relaxed">
            Unlock your ultimate potential with state-of-the-art biomechanical analysis and world-class coaching. Your transformation starts now.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn-skewed">
              Get Started Today
            </button>
            <button className="btn-skewed-outline">
              Watch Story
            </button>
          </div>
        </div>

        <div className="relative hidden lg:flex h-[700px] items-end justify-center">
          {/* Central Figure & Floating UI */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-white/5 to-transparent rounded-full blur-3xl opacity-50" />
          <div className="relative w-[450px] h-[650px] border-l border-white/10 skew-x-6 bg-gradient-to-tr from-white/5 to-transparent backdrop-blur-sm rounded-tr-[100px] overflow-hidden">
             <img 
               src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop" 
               alt="Athlete"
               className="model-img absolute inset-0 w-full h-full object-cover grayscale contrast-125 brightness-90 -skew-x-6 scale-110"
             />
          </div>

          {/* Floating Badges */}
          <div className="badge absolute top-1/4 -right-4 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center gap-4 z-30 shadow-2xl">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
              <Zap size={16} fill="black" className="text-black" />
            </div>
            <div>
              <div className="text-[10px] uppercase text-white/50 tracking-widest leading-none mb-1">Heart Rate</div>
              <div className="text-xl font-bold">128 <span className="text-sm font-normal">BPM</span></div>
            </div>
          </div>

          <div className="badge absolute bottom-1/3 -left-8 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center gap-4 z-30 shadow-2xl">
            <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center">
               <Flame size={16} fill="white" className="text-white" />
            </div>
            <div>
              <div className="text-[10px] uppercase text-white/50 tracking-widest leading-none mb-1">Calories</div>
              <div className="text-xl font-bold">450 <span className="text-sm font-normal">KCAL</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
