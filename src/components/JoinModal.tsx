import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send } from 'lucide-react';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JoinModal = ({ isOpen, onClose }: JoinModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-zinc-900 border border-white/10 p-8 md:p-12 rounded-[2rem] overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6">
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent hover:text-black transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-10">
              <h2 className="text-4xl font-black tracking-tighter uppercase mb-4">
                Join The <span className="text-accent italic">Elite</span>
              </h2>
              <p className="text-white/50">
                Start your transformation today. Fill out the form below and our team will get in touch.
              </p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[10px] uppercase font-black tracking-widest text-white/40 mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:outline-none focus:border-accent/50 text-white transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-black tracking-widest text-white/40 mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:outline-none focus:border-accent/50 text-white transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-black tracking-widest text-white/40 mb-2">Goal</label>
                <select className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:outline-none focus:border-accent/50 text-white/60 transition-colors appearance-none">
                  <option>Weight Loss</option>
                  <option>Muscle Gain</option>
                  <option>Athletic Performance</option>
                  <option>General Fitness</option>
                </select>
              </div>

              <button className="w-full bg-accent text-black font-black uppercase tracking-widest py-5 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                Submit Application <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
