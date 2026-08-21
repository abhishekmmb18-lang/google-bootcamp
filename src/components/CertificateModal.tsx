import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Download, Share2, Award, Sparkles, CheckCircle2, QrCode } from 'lucide-react';
import { sound } from '../utils/sound';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  attendeeName?: string;
  raffleCode: string;
}

export default function CertificateModal({
  isOpen,
  onClose,
  attendeeName = 'AI Builder',
  raffleCode
}: CertificateModalProps) {
  const [copied, setCopied] = useState(false);
  const displayName = attendeeName.trim() || 'Distinguished AI Builder';
  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  if (!isOpen) return null;

  const handlePrintOrDownload = () => {
    sound.playSelect();
    window.print();
  };

  const handleCopyLink = () => {
    sound.playPop();
    navigator.clipboard.writeText(`https://google-ai-bootcamp.dev/cert/${raffleCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600" />
            <span className="font-display font-bold text-slate-800 text-sm sm:text-base">
              Verified Digital Certificate Preview
            </span>
          </div>
          <button
            onClick={() => {
              sound.playSelect();
              onClose();
            }}
            className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Canvas Area */}
        <div className="p-6 sm:p-8 bg-slate-100/60 flex justify-center">
          <div 
            id="printable-certificate"
            className="w-full max-w-lg bg-white rounded-2xl border-4 border-slate-900 p-6 sm:p-8 shadow-xl relative overflow-hidden text-center"
          >
            {/* Certificate Top Google Colors Border */}
            <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-500 via-red-500 via-yellow-400 to-green-500" />

            {/* Corner Ornamental Flourishes */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-slate-800" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-slate-800" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-slate-800" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-slate-800" />

            {/* Certificate Badge */}
            <div className="flex justify-center mb-3">
              <div className="w-12 h-12 rounded-full bg-blue-50 border-2 border-blue-600 flex items-center justify-center text-blue-600 shadow-sm">
                <Sparkles className="w-6 h-6 text-yellow-500" />
              </div>
            </div>

            <div className="font-display font-bold text-xs uppercase tracking-widest text-slate-500">
              Google AI Bootcamp 2026
            </div>
            
            <h2 className="text-xl sm:text-2xl font-display font-black text-slate-900 mt-1 mb-2">
              CERTIFICATE OF ATTENDANCE & VIBE
            </h2>

            <p className="text-xs text-slate-500 italic">
              This verified credential certifies that
            </p>

            {/* Attendee Name Display */}
            <div className="my-3 py-1.5 border-b-2 border-slate-200">
              <span className="font-display font-black text-2xl sm:text-3xl text-blue-700 tracking-tight">
                {displayName}
              </span>
            </div>

            <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
              has completed the Google AI Bootcamp training, survived prompt engineering deep dives, and contributed certified feedback to the community vibe.
            </p>

            {/* Certificate Footer Details */}
            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-left">
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Credential ID</div>
                <div className="font-mono font-bold text-xs text-slate-800">{raffleCode}</div>
                <div className="text-[10px] text-slate-500">{currentDate}</div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center p-1">
                  <QrCode className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-bold text-emerald-600 flex items-center gap-0.5 justify-end">
                    <CheckCircle2 className="w-2.5 h-2.5" /> VERIFIED
                  </div>
                  <div className="text-[10px] font-medium text-slate-600">Google AI Crew</div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 sm:p-6 bg-white border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleCopyLink}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copied ? 'Link Copied! 🎉' : 'Share Credential Link'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintOrDownload}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-blue-500/20 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
