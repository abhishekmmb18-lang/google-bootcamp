import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Skull, Sparkles, Coffee } from 'lucide-react';
import { sound } from '../utils/sound';

interface AttendanceCardProps {
  value: 'yes_obviously' | 'physically_only' | null;
  onChange: (val: 'yes_obviously' | 'physically_only') => void;
  onProceed: () => void;
}

export default function AttendanceCard({ value, onChange, onProceed }: AttendanceCardProps) {
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleSelect = (choice: 'yes_obviously' | 'physically_only') => {
    sound.playSelect();
    onChange(choice);
    setHasInteracted(true);
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative bg-white/60 backdrop-blur-md border border-white/40 p-6 sm:p-8 rounded-[32px] shadow-sm overflow-hidden"
      >
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#EA4335] block">
            Verification Check
          </span>

          <h3 className="text-xl sm:text-2xl font-display font-extrabold text-[#202124]">
            Did you actually attend the bootcamp? 👀
          </h3>

          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Honesty is the best prompt technique. Pick your status to calibrate the AI review matrix:
          </p>

          {/* Interactive Choice Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
            
            {/* Option 1: Yes Obviously */}
            <button
              type="button"
              id="attendance-yes-btn"
              onClick={() => handleSelect('yes_obviously')}
              className={`w-full text-left p-3.5 rounded-2xl border transition-all flex justify-between items-center group ${
                value === 'yes_obviously'
                  ? 'bg-[#34A853]/15 border-[#34A853]/40 text-[#1E4D2B] shadow-sm ring-2 ring-[#34A853]/20'
                  : 'bg-[#34A853]/5 border-[#34A853]/20 hover:bg-[#34A853]/15 text-[#1E4D2B]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl group-hover:scale-110 transition-transform">😎</span>
                <div>
                  <div className="font-bold text-sm">Yes, obviously</div>
                  <div className="text-xs text-[#1E4D2B]/75">I locked in and absorbed AI wisdom</div>
                </div>
              </div>
              <div className="w-5 h-5 rounded-full border-2 border-[#34A853] flex items-center justify-center p-0.5 flex-shrink-0">
                {value === 'yes_obviously' && (
                  <div className="w-full h-full bg-[#34A853] rounded-full" />
                )}
              </div>
            </button>

            {/* Option 2: Physically only */}
            <button
              type="button"
              id="attendance-physically-btn"
              onClick={() => handleSelect('physically_only')}
              className={`w-full text-left p-3.5 rounded-2xl border transition-all flex justify-between items-center group ${
                value === 'physically_only'
                  ? 'bg-slate-200/80 border-slate-300 text-slate-800 shadow-sm ring-2 ring-slate-400/20'
                  : 'bg-slate-100/60 border-slate-200 hover:bg-slate-200/60 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl group-hover:scale-110 transition-transform">💀</span>
                <div>
                  <div className="font-bold text-sm">I was there... physically</div>
                  <div className="text-xs text-slate-500">Body present, mind on coffee</div>
                </div>
              </div>
              <div className="w-5 h-5 rounded-full border-2 border-slate-400 flex items-center justify-center p-0.5 flex-shrink-0">
                {value === 'physically_only' && (
                  <div className="w-full h-full bg-slate-600 rounded-full" />
                )}
              </div>
            </button>
          </div>

          {/* Reactive Funny Response */}
          <AnimatePresence>
            {hasInteracted && value && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="pt-3"
              >
                <div className="p-3.5 rounded-2xl bg-slate-900 text-white text-xs sm:text-sm font-medium flex items-center justify-between gap-3 shadow-inner">
                  <div className="flex items-center gap-2">
                    {value === 'yes_obviously' ? (
                      <>
                        <span className="text-base">🚀</span>
                        <span>Awesome! Certified AI builder energy detected. Let's roll into the questions.</span>
                      </>
                    ) : (
                      <>
                        <Coffee className="w-4 h-4 text-[#FBBC05]" />
                        <span>Respect the raw honesty. Grab some coffee, your feedback is still 100% valuable!</span>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      sound.playPop();
                      onProceed();
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-[#4285F4] hover:bg-blue-600 text-white font-bold text-xs whitespace-nowrap transition-colors shadow-sm"
                  >
                    Continue →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </motion.div>
    </div>
  );
}
