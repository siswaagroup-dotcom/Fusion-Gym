import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from '@/src/lib/gsap';
import { MoveRight, Dumbbell, Zap, Target, Users } from 'lucide-react';

export const Features = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        scale: 0.9,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: 'Power Training',
      desc: 'High-intensity sessions designed for maximum muscle growth and strength endurance.',
      icon: <Dumbbell size={24} />,
      className: 'md:col-span-2 md:row-span-2',
      img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop'
    },
    {
      title: 'HIIT Workouts',
      desc: 'Burn fat and improve cardiovascular health in record time.',
      icon: <Zap size={24} />,
      className: 'md:col-span-1 md:row-span-1',
      img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Personal Coaching',
      desc: '1-on-1 guidance from world-class athletes and trainers.',
      icon: <Target size={24} />,
      className: 'md:col-span-1 md:row-span-2',
      img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Yoga & Mobility',
      desc: 'Recover faster and improve your flexibility with our pro-led sessions.',
      icon: <Users size={24} />,
      className: 'md:col-span-1 md:row-span-1',
      img: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2070&auto=format&fit=crop'
    },
  ];

  return (
    <section id="pricing" ref={containerRef} className="py-32 px-6 bg-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6">What <span className="text-accent italic">Sets</span> Us Apart</h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Experience a transformation like no other with our cutting-edge facilities and expert guidance tailored to your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[800px]">
          {features.map((feature, i) => (
            <div 
              key={i} 
              onMouseMove={(e) => {
                const { clientX, clientY, currentTarget } = e;
                const { left, top, width, height } = currentTarget.getBoundingClientRect();
                const x = (clientX - left) / width - 0.5;
                const y = (clientY - top) / height - 0.5;
                gsap.to(currentTarget, {
                  rotateY: x * 10,
                  rotateX: -y * 10,
                  duration: 0.5,
                  ease: 'power2.out',
                  transformPerspective: 1000,
                });
              }}
              onMouseLeave={(e) => {
                gsap.to(e.currentTarget, {
                  rotateY: 0,
                  rotateX: 0,
                  duration: 0.5,
                  ease: 'power2.out',
                });
              }}
              className={`feature-card group relative overflow-hidden rounded-3xl border border-white/5 bg-zinc-900/50 hover:border-accent/30 transition-all duration-500 ${feature.className}`}
            >
              <img 
                src={feature.img} 
                alt={feature.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
              />
              <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-all">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-3xl font-black mb-2">{feature.title}</h3>
                  <p className="text-white/60 mb-6 group-hover:text-white transition-colors">{feature.desc}</p>
                  <button className="flex items-center gap-2 text-accent font-black tracking-widest text-xs uppercase group/btn">
                    Learn More <MoveRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
