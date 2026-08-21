import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Gift, ShieldAlert, CheckCircle2, Award, Info } from 'lucide-react';
import { GOODIE_LIST } from '../data/mockReviews';
import { GoodieItem } from '../types';
import { sound } from '../utils/sound';

interface GoodiesSectionProps {
  onClaimClick: () => void;
  customDisclaimer?: string;
}

export default function GoodiesSection({ 
  onClaimClick,
  customDisclaimer = "Goodies may be limited. But our gratitude isn't. ❤️" 
}: GoodiesSectionProps) {
  const [selectedGoodie, setSelectedGoodie] = useState<GoodieItem | null>(null);

  const getRarityBadge = (rarity: GoodieItem['rarity']) => {
    switch (rarity) {
      case 'Legendary':
        return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'Epic':
        return 'bg-indigo-100 text-indigo-700 border-indigo-300';
      case 'Rare':
        return 'bg-amber-100 text-amber-700 border-amber-300';
      case 'Common':
      default:
        return 'bg-blue-100 text-blue-700 border-blue-300';
    }
  };

  return (
    <section id="goodies-section" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/60 text-[#4285F4] text-xs font-bold uppercase tracking-wider shadow-sm shadow-blue-900/5"
          >
            <Gift className="w-4 h-4 text-[#4285F4]" />
            <span>Attendee Rewards & Swag</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#202124] tracking-tight"
          >
            🎁 You Give Feedback. We Give Goodies.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed"
          >
            Submit your honest review to enter the official Bootcamp Swag Raffle and unlock instant digital perks.
          </motion.p>
        </div>

        {/* 3D Interactive Swag Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-12">
          {GOODIE_LIST.map((goodie, idx) => (
            <motion.div
              key={goodie.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => {
                sound.playPop();
                setSelectedGoodie(goodie);
              }}
              className="group cursor-pointer relative bg-white/60 backdrop-blur-md rounded-[32px] p-6 border border-white/60 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Card Top / Rarity */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${getRarityBadge(goodie.rarity)}`}>
                    {goodie.rarity}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    {goodie.tag}
                  </span>
                </div>

                {/* Big Emoji Icon Frame with Subtle Google Glow */}
                <div className="relative w-20 h-20 mx-auto my-3 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  <span>{goodie.emoji}</span>
                  <div className="absolute inset-0 rounded-2xl bg-[#4285F4]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <h3 className="font-display font-bold text-lg text-slate-900 text-center mt-2 group-hover:text-[#4285F4] transition-colors">
                  {goodie.name}
                </h3>

                <p className="text-xs text-slate-500 text-center mt-1 leading-relaxed line-clamp-2">
                  {goodie.description}
                </p>
              </div>

              {/* Bottom Card Action */}
              <div className="mt-5 pt-3 border-t border-slate-100/80 flex items-center justify-between text-xs">
                <span className="text-[#4285F4] font-semibold flex items-center gap-1 group-hover:underline">
                  <Info className="w-3.5 h-3.5" /> Details
                </span>
                <span className="text-slate-400 font-medium">Eligible with review</span>
              </div>
            </motion.div>
          ))}

          {/* Quick CTA Card at the end */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="rounded-[32px] p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col justify-between shadow-xl shadow-slate-900/20 relative overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#4285F4]/20 rounded-full blur-2xl" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-xs font-bold mb-3 border border-white/10">
                <Sparkles className="w-3 h-3 text-[#FBBC05]" />
                <span>Ready to claim?</span>
              </div>
              <h3 className="font-display font-extrabold text-xl leading-snug">
                Review & Win Live Swag
              </h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Every verified submission generates a unique Raffle Pass ID for the official closing ceremony giveaway.
              </p>
            </div>

            <button
              onClick={() => {
                sound.playSelect();
                onClaimClick();
              }}
              className="mt-6 w-full py-3.5 rounded-2xl bg-[#4285F4] text-white font-display font-bold text-xs hover:bg-blue-600 transition-colors shadow-md flex items-center justify-center gap-2 relative z-10"
            >
              <span>Jump to Review Form</span>
              <span>🚀</span>
            </button>
          </motion.div>
        </div>

        {/* Organizer Disclaimer Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 p-4 rounded-2xl bg-slate-100/90 border border-slate-200/80 text-center max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-600 font-medium">
            <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0" />
            <span>{customDisclaimer}</span>
          </div>
          <span className="block text-[11px] text-slate-400 mt-1">
            Physical items are drawn via verified attendee raffle during the closing session. Certificates & cheat sheets are instant digital downloads.
          </span>
        </motion.div>

      </div>

      {/* Goodie Detail Modal */}
      {selectedGoodie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 relative text-center"
          >
            <div className="text-5xl mb-3">{selectedGoodie.emoji}</div>
            
            <div className="inline-block mb-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${getRarityBadge(selectedGoodie.rarity)}`}>
                {selectedGoodie.rarity} Reward
              </span>
            </div>

            <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">
              {selectedGoodie.name}
            </h3>

            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              {selectedGoodie.description}
            </p>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 text-left space-y-1.5 mb-6">
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>How to qualify:</span>
              </div>
              <p>Complete all 7 quick steps in the review form. Digital assets are granted immediately upon submission; physical perks are entered into the live raffle ticket pool.</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setSelectedGoodie(null)}
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedGoodie(null);
                  onClaimClick();
                }}
                className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors shadow-md shadow-blue-500/20"
              >
                Review to Win →
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </section>
  );
}
