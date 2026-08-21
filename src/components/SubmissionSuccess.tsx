import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Gift, 
  Award, 
  Share2, 
  Copy, 
  Check, 
  BarChart3, 
  RotateCcw, 
  ExternalLink 
} from 'lucide-react';
import { ReviewItem } from '../types';
import { triggerCelebrationConfetti } from '../utils/confetti';
import { sound } from '../utils/sound';
import AIRobotMascot from './AIRobotMascot';
import CertificateModal from './CertificateModal';

interface SubmissionSuccessProps {
  review: ReviewItem;
  goodieStatusMessage?: string;
  onReset: () => void;
  onViewVibeCheck: () => void;
}

export default function SubmissionSuccess({
  review,
  goodieStatusMessage = "You're entered for the giveaway! Your certificate is ready! 🎁",
  onReset,
  onViewVibeCheck
}: SubmissionSuccessProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  useEffect(() => {
    // Fire celebratory confetti on mount
    triggerCelebrationConfetti();
    sound.playSuccess();
  }, []);

  const handleCopyRaffleCode = () => {
    if (review.raffleCode) {
      sound.playPop();
      navigator.clipboard.writeText(review.raffleCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleShareX = () => {
    sound.playSelect();
    const text = encodeURIComponent(
      `Just gave my honest review for Google AI Bootcamp 2026! 🤖 My AI learning status: ${review.learningPercentage}%. #GoogleAIBootcamp #GeminiAI`
    );
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-10 px-4 sm:px-6">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="relative bg-white/95 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-6 sm:p-10 shadow-2xl shadow-emerald-500/10 text-center space-y-8 overflow-hidden"
      >
        {/* Top Glow Ambient Ribbon */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-500 via-yellow-400 via-red-500 to-green-500" />

        {/* Celebratory Animated Robot */}
        <div className="flex flex-col items-center pt-2">
          <AIRobotMascot
            mood="genius"
            message="Thank you for your feedback! 🚀"
            size="lg"
          />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mt-4"
          >
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Review Verified & Recorded</span>
          </motion.div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight mt-3">
            Review Submitted! 🎉
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-lg mx-auto mt-2 leading-relaxed">
            You just made the next Bootcamp <span className="font-bold text-blue-600">37% smarter</span>. Probably. 🤖
          </p>
        </div>

        {/* Configurable Goodie Status Card */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-50/80 via-indigo-50/50 to-purple-50/80 border border-blue-200 shadow-inner text-left space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-purple-600" />
              <h2 className="font-display font-black text-base sm:text-lg text-slate-900">
                🎁 Your Goodie Status
              </h2>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold">
              Entry Active
            </span>
          </div>

          <p className="text-sm font-medium text-slate-700">
            {goodieStatusMessage}
          </p>

          {/* Raffle Pass Ticket */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
            <div>
              <div className="text-[11px] font-bold uppercase text-slate-400">Raffle Ticket ID</div>
              <div className="font-mono font-black text-lg text-blue-700 tracking-wider">
                {review.raffleCode || 'AI-BOOT-7729'}
              </div>
              <div className="text-xs text-slate-500">Keep this ID handy for the live swag draw!</div>
            </div>

            <button
              onClick={handleCopyRaffleCode}
              id="copy-raffle-code-btn"
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              {copiedCode ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedCode ? 'Copied to Clipboard!' : 'Copy Ticket ID'}</span>
            </button>
          </div>

          <p className="text-[11px] text-slate-500 italic">
            * Disclaimer: Goodies and prizes are subject to organizer eligibility and availability. Certificate is generated instantly.
          </p>
        </div>

        {/* Interactive Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          
          <button
            onClick={() => {
              sound.playSelect();
              setShowCertModal(true);
            }}
            id="view-certificate-btn"
            className="p-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-display font-bold text-sm shadow-md shadow-blue-500/20 hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-98"
          >
            <Award className="w-5 h-5 text-yellow-300" />
            <span>View & Download Certificate 🪪</span>
          </button>

          <button
            onClick={() => {
              sound.playSelect();
              onViewVibeCheck();
            }}
            id="view-vibe-check-btn"
            className="p-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-display font-bold text-sm shadow-xs transition-colors flex items-center justify-center gap-2"
          >
            <BarChart3 className="w-5 h-5 text-emerald-500" />
            <span>See Bootcamp Vibe Check 📊</span>
          </button>

        </div>

        {/* Social Share and Reset options */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={handleShareX}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Brag on X (Twitter)</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </button>

          <button
            onClick={() => {
              sound.playPop();
              onReset();
            }}
            id="submit-another-review-btn"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Submit another review or edit</span>
          </button>
        </div>

      </motion.div>

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={showCertModal}
        onClose={() => setShowCertModal(false)}
        attendeeName={review.name}
        raffleCode={review.raffleCode || 'AI-BOOT-7729'}
      />

    </div>
  );
}
