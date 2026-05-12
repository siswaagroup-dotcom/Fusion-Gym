import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from '@/src/lib/gsap';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

export const Trainers = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.trainer-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power4.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const trainers = [
    {
      name: 'Marcus Thorne',
      role: 'Head Strength Coach',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop'
    },
    {
      name: 'Elena Vance',
      role: 'HIIT Specialist',
      img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop'
    },
    {
      name: 'Leon Brooks',
      role: 'Mobility & Recovery',
      img: 'https://images.unsplash.com/photo-1548690312-e3b507d17a12?q=80&w=2070&auto=format&fit=crop'
    }
  ];

  return (
    <section id="trainers" ref={sectionRef} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black mb-6">Expert <span className="text-accent italic">Coaching</span> Staff</h2>
            <p className="text-white/50 text-lg">
              Our trainers are more than just fitness enthusiasts; they are world-class athletes dedicated to your individual progress.
            </p>
          </div>
          <button className="px-8 py-4 border border-accent/30 rounded-full text-accent font-black uppercase tracking-widest text-xs hover:bg-accent hover:text-black transition-all">
            Meet All Trainers
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, i) => (
            <div key={i} className="trainer-card group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-6">
                <img 
                  src={trainer.img} 
                  alt={trainer.name}
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <div className="flex gap-4 mb-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    <div className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent hover:text-black transition-all">
                      <Instagram size={20} />
                    </div>
                    <div className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent hover:text-black transition-all">
                      <Twitter size={20} />
                    </div>
                    <div className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent hover:text-black transition-all">
                      <Linkedin size={20} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-accent text-[10px] font-black uppercase tracking-[0.2em] mb-2">{trainer.role}</p>
              <h4 className="text-3xl font-black">{trainer.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
