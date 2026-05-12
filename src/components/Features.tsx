import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from '@/src/lib/gsap';
import { MoveRight, Dumbbell, Zap, Target, Users, Heart, Timer } from 'lucide-react';

export const Features = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'expo.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: 'Power Training',
      desc: 'High-intensity sessions for maximum muscle growth and strength.',
      icon: <Dumbbell size={24} />,
      className: 'md:col-span-2 md:row-span-2',
      img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069'
    },
    {
      title: 'HIIT Flow',
      desc: 'Explosive fat-burning circuits.',
      icon: <Zap size={24} />,
      className: 'md:col-span-1 md:row-span-1',
      img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070'
    },
    {
      title: 'Pro Coaching',
      desc: '1-on-1 guidance from elite athletes.',
      icon: <Target size={24} />,
      className: 'md:col-span-1 md:row-span-2',
      img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070'
    },
    {
      title: 'Mobility',
      desc: 'Flexibility and recovery sessions.',
      icon: <Users size={24} />,
      className: 'md:col-span-1 md:row-span-1',
      img: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2070'
    },
    {
      title: 'Cardio Core',
      desc: 'Build endurance and stability.',
      icon: <Heart size={24} />,
      className: 'md:col-span-1 md:row-span-1',
      img: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=2070'
    },
    {
      title: 'Endurance',
      desc: 'Push beyond your physical limits.',
      icon: <Timer size={24} />,
      className: 'md:col-span-1 md:row-span-1',
      img: 'https://images.unsplash.com/photo-1530822847156-5df684ec5ee1?q=80&w=2070'
    }
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    
    gsap.to(currentTarget, {
      rotateY: x * 8,
      rotateX: -y * 8,
      scale: 1.02,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 1200,
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      duration: 0.6,
      ease: 'elastic.out(1, 0.3)',
    });
  };

  return (
    <section id="programs" ref={containerRef} className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase block mb-4">Mastery</span>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8]">
            Push <span className="text-accent">Your</span> <br /> Limits
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {features.map((feature, i) => (
            <div 
              key={i} 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={`feature-card group relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/20 backdrop-blur-sm hover:border-accent/40 transition-colors duration-500 ${feature.className}`}
            >
              <img 
                src={feature.img} 
                alt={feature.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 group-hover:opacity-50 transition-all duration-700"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              <div className="relative z-10 p-6 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-black/50 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-all">
                    {feature.icon}
                  </div>
                  <span className="text-xl font-black text-white/10 group-hover:text-accent/40 transition-colors">
                    /0{i + 1}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-black tracking-tighter uppercase text-white leading-none mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-white/40 text-xs leading-relaxed max-w-[200px] group-hover:text-white/80 transition-colors">
                    {feature.desc}
                  </p>
                  <div className="mt-4 overflow-hidden h-0 group-hover:h-6 transition-all duration-300">
                    <button className="flex items-center gap-2 text-accent text-[10px] font-bold uppercase tracking-widest">
                      Details <MoveRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};