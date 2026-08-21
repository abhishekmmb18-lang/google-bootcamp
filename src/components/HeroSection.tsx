import { motion } from 'motion/react';
import { ArrowDown, Sparkles, Zap, Flame, ShieldAlert } from 'lucide-react';
import AIRobotMascot from './AIRobotMascot';
import { sound } from '../utils/sound';

interface HeroSectionProps {
  onScrollToReview: () => void;
  reviewCount: number;
}

export default function HeroSection({ onScrollToReview, reviewCount }: HeroSectionProps) {
  const handleCtaClick = () => {
    sound.playSelect();
    onScrollToReview();
  };

  return (
    <section id="hero" className="relative pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Copy & CTA */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/60 shadow-sm shadow-blue-900/5"
            >
              <div className="flex gap-1 items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#4285F4]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#EA4335]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#34A853]"></div>
              </div>
              <span className="text-xs sm:text-sm font-bold tracking-tight text-slate-700">
                GOOGLE AI BOOTCAMP
              </span>
              <span className="text-slate-300 font-light">|</span>
              <span className="text-xs font-semibold text-slate-500">Official Feedback Portal</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-[#202124] tracking-tight leading-[1.15]"
            >
              Okay...<br className="hidden sm:inline" /> Be Honest.<br />
              <span className="text-[#4285F4] underline decoration-4 decoration-[#FBBC05] underline-offset-8">
                How Was It? 👀
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-600 max-w-2xl font-normal leading-relaxed"
            >
              Your feedback helps us make the next AI Bootcamp even better. (And keeps the robots happy). Praise the trainers, roast the slides, or tell us if your brain melted. ☕
            </motion.p>

            {/* CTA and Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-2 w-full sm:w-auto"
            >
              <button
                onClick={handleCtaClick}
                id="hero-cta-give-review"
                className="w-full sm:w-auto bg-[#4285F4] hover:bg-blue-600 text-white px-8 py-4 rounded-2xl font-display font-bold text-base sm:text-lg shadow-xl shadow-blue-300/40 hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3 group"
              >
                <span>Give My Review</span>
                <span className="text-xl group-hover:translate-x-1 transition-transform">🚀</span>
              </button>

              <button
                onClick={() => {
                  sound.playSelect();
                  const el = document.getElementById('vibe-check');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white/80 backdrop-blur-md hover:bg-white border border-white/60 text-slate-700 font-semibold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Zap className="w-4 h-4 text-[#FBBC05]" />
                <span>See Bootcamp Vibe</span>
                <ArrowDown className="w-4 h-4 text-slate-400" />
              </button>
            </motion.div>

            {/* Micro Badges / Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 w-full max-w-lg"
            >
              <div className="p-3 rounded-xl bg-white/80 border border-slate-200/80 shadow-xs flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="flex items-center gap-1 text-xs font-semibold text-blue-600">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>2 Mins</span>
                </div>
                <span className="text-xs text-slate-500 mt-0.5">Quick & Fun Flow</span>
              </div>

              <div className="p-3 rounded-xl bg-white/80 border border-slate-200/80 shadow-xs flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  <Flame className="w-3.5 h-3.5" />
                  <span>{reviewCount}+ Reviews</span>
                </div>
                <span className="text-xs text-slate-500 mt-0.5">Live Vibe Updated</span>
              </div>

              <div className="p-3 rounded-xl bg-white/80 border border-slate-200/80 shadow-xs flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="flex items-center gap-1 text-xs font-semibold text-purple-600">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>100% Honest</span>
                </div>
                <span className="text-xs text-slate-500 mt-0.5">Anonymous Option</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Animated Futuristic Hero Card with Interactive Mascot */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-md"
            >
              {/* Glassmorphism Card Frame */}
              <div className="relative p-6 sm:p-8 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200 shadow-2xl shadow-blue-500/10 overflow-hidden">
                
                {/* Card Top Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="font-mono text-xs text-slate-400 tracking-tight">
                    gemini-vibe-agent.tsx
                  </span>
                </div>

                {/* Animated AI Mascot in Hero */}
                <div className="py-6 flex flex-col items-center">
                  <AIRobotMascot
                    mood="cool"
                    size="md"
                    message="I'm crunching your reviews in real-time! Don't hold back 💬"
                  />

                  {/* Interactive Status Pill */}
                  <div className="mt-4 px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-mono flex items-center gap-2 shadow-inner">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>STATUS: READY_FOR_ROASTING</span>
                  </div>
                </div>

                {/* Floating Micro-Cards around Mascot */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  className="absolute bottom-6 left-6 px-3 py-2 rounded-xl bg-white/95 border border-slate-200 shadow-md flex items-center gap-2 text-xs font-medium text-slate-700"
                >
                  <span className="text-base">🎁</span>
                  <span>Free Swag Raffle</span>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, delay: 0.5, ease: 'easeInOut' }}
                  className="absolute top-16 right-5 px-3 py-2 rounded-xl bg-white/95 border border-slate-200 shadow-md flex items-center gap-2 text-xs font-medium text-slate-700"
                >
                  <span className="text-base">🧠</span>
                  <span>Instant Certificate</span>
                </motion.div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
