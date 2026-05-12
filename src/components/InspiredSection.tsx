import React, { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/src/lib/gsap';
import { CheckCircle2 } from 'lucide-react';

export const InspiredSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.inspired-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'back.out(1.7)',
      });

      // Subtle parallax for the main image
      gsap.to('.inspired-image', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
        y: -100,
        scale: 1.1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    'Nutrition Guidance',
    'Expert Trainers',
    'Progress Tracking',
    'Premium Membership',
    'Community Support',
    'Real-time Performance Metrics',
  ];

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/30 rounded-full mb-6">
            <span className="text-accent text-xs font-bold uppercase tracking-widest">About Our Mission</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-black mb-8 leading-[0.85] tracking-tighter italic uppercase">
            Inspire Your <br /> 
            <span className="text-accent">Best</span> Self
          </h2>
          <p className="text-white/60 text-lg mb-12 max-w-xl">
            We provide the tools, technology, and community to help you break through your limits. Our data-driven approach ensures every drop of sweat counts.
          </p>

          <div ref={itemsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
            {features.map((feature, i) => (
              <div key={i} className="inspired-item flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl glass border-accent/20 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <CheckCircle2 size={20} className="text-accent group-hover:text-black transition-colors" />
                </div>
                <span className="font-display font-bold text-lg">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-accent/10 blur-3xl rounded-full -z-10" />
          <div className="rounded-3xl overflow-hidden border border-white/10 aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
              alt="Transformation"
              className="inspired-image w-full h-full object-cover grayscale contrast-125"
            />
          </div>
          
          {/* Floating stat card overlay */}
          <div className="absolute -bottom-8 -left-8 glass p-6 rounded-3xl border-accent/30 shadow-2xl animate-bounce-slow">
             <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-black font-black">75%</div>
                <div>
                   <p className="text-[10px] uppercase font-bold text-white/50 tracking-widest">Efficiency</p>
                   <p className="font-display font-black text-xl leading-none">Workout Score</p>
                </div>
             </div>
             <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-accent w-3/4 rounded-full" />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
