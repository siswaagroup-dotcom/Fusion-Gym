import React from 'react';

export const TrustBar = () => {
  return (
    <div className="bg-surface border-t border-white/10 p-12 lg:p-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="md:col-span-3 border-r border-white/10 pr-12 flex flex-col justify-center">
          <div className="text-[10px] uppercase tracking-[0.3em] text-accent mb-4 font-black">Trusted By</div>
          <div className="flex flex-wrap gap-6 opacity-30 items-center grayscale">
            <span className="font-black text-xl italic tracking-tighter">NIKE</span>
            <span className="font-black text-xl tracking-tighter">ADIDAS</span>
            <span className="font-black text-xl tracking-tighter underline underline-offset-4 decoration-2">UA</span>
          </div>
        </div>

        <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-12">
          {[
            { id: '01', title: 'Elite Coaching', desc: 'Custom routines designed by Olympians and PhD kinesiologists.' },
            { id: '02', title: 'Smart Biometrics', desc: 'Real-time data tracking with our proprietary AI muscle mapping technology.' },
            { id: '03', title: 'Global Access', desc: 'Access any of our 450 luxury performance clubs worldwide 24/7.' }
          ].map((stat, i) => (
            <div key={i} className="flex items-start gap-4 group">
              <span className="text-4xl lg:text-5xl font-black text-accent opacity-50 group-hover:opacity-100 transition-opacity leading-none">
                {stat.id}
              </span>
              <div>
                <h4 className="uppercase font-black text-sm mb-2 tracking-tighter">{stat.title}</h4>
                <p className="text-xs text-white/40 leading-relaxed group-hover:text-white/60 transition-colors">
                  {stat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
