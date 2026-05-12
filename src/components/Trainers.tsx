import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from '@/src/lib/gsap';
import { Instagram, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';

export const Trainers = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.trainer-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 150,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: 'expo.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const trainers = [
    {
      name: 'Marcus Thorne',
      role: 'Master of Strength',
      img: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      name: 'Elena Vance',
      role: 'HIIT Specialist',
      img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=2070'
    },
    {
      name: 'Leon Brooks',
      role: 'Recovery Expert',
      img: 'https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    }
  ];

  return (
    <section id="trainers" ref={sectionRef} className="py-32 px-6 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header with high-end typography */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-12">
          <div className="relative">
            <span className="text-accent text-xs font-bold tracking-[0.4em] uppercase mb-4 block">The Elite Team</span>
            <h2 className="text-6xl md:text-8xl font-black leading-[0.8] uppercase italic tracking-tighter">
              World Class <br />
              <span className="text-transparent stroke-text">Mentors</span>
            </h2>
          </div>
          <p className="max-w-xs text-white/40 text-sm leading-relaxed border-l border-white/10 pl-6">
            Not just trainers, but architects of the human physique. Each mentor brings a decade of competitive experience.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6">
          {trainers.map((trainer, i) => (
            <div key={i} className="trainer-card group relative">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-zinc-900 border border-white/5">
                {/* Image with sophisticated hover */}
                <img 
                  src={trainer.img} 
                  alt={trainer.name}
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0 group-hover:rotate-1"
                />
                
                {/* Neon Overlay on Hover */}
                <div className="absolute inset-0 bg-[#d4ff3f]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Social Floating Bar */}
                <div className="absolute top-6 right-6 flex flex-col gap-3 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                  {[Instagram, Twitter, Linkedin].map((Icon, idx) => (
                    <button key={idx} className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-black transition-all">
                      <Icon size={18} />
                    </button>
                  ))}
                </div>

                {/* Role Badge */}
                <div className="absolute bottom-8 left-8">
                  <div className="bg-accent text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-2 inline-block">
                    {trainer.role}
                  </div>
                </div>
              </div>

              {/* Name that overlaps or sits boldly below */}
              <div className="mt-8 flex justify-between items-center px-4">
                <div>
                  <h4 className="text-4xl font-black uppercase tracking-tighter leading-none group-hover:text-accent transition-colors duration-300">
                    {trainer.name.split(' ')[0]} <br />
                    {trainer.name.split(' ')[1]}
                  </h4>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all rotate-[-45deg] group-hover:rotate-0">
                   <ArrowUpRight size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.2);
        }
        .group:hover .stroke-text {
          -webkit-text-stroke: 1px #d4ff3f;
        }
      `}</style>
    </section>
  );
};


 