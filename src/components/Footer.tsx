import { Sparkles, Heart, Shield, Terminal, ArrowUp } from 'lucide-react';
import { sound } from '../utils/sound';

interface FooterProps {
  onScrollToTop: () => void;
  onOpenAdmin: () => void;
}

export default function Footer({ onScrollToTop, onOpenAdmin }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white/90 backdrop-blur-md pt-12 pb-8 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex gap-1 items-center px-1.5 py-1 bg-slate-100/90 rounded-full border border-slate-200/80">
              <div className="w-2 h-2 rounded-full bg-[#4285F4]" />
              <div className="w-2 h-2 rounded-full bg-[#EA4335]" />
              <div className="w-2 h-2 rounded-full bg-[#FBBC05]" />
              <div className="w-2 h-2 rounded-full bg-[#34A853]" />
            </div>
            <div>
              <div className="font-display font-black text-slate-800 text-sm flex items-center gap-1.5">
                <span className="text-[#4285F4]">GOOGLE</span>
                <span>AI BOOTCAMP</span>
                <span className="text-slate-400 font-normal">| 2026</span>
              </div>
              <div className="text-[11px] text-slate-400">
                Crafted for verified student attendees & future AI creators
              </div>
            </div>
          </div>

          {/* Quick Footer Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600">
            <button
              onClick={() => {
                sound.playSelect();
                const el = document.getElementById('review-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-blue-600 transition-colors"
            >
              Give Review
            </button>
            <button
              onClick={() => {
                sound.playSelect();
                const el = document.getElementById('vibe-check');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-blue-600 transition-colors"
            >
              Bootcamp Vibe Check
            </button>
            <button
              onClick={() => {
                sound.playSelect();
                const el = document.getElementById('goodies-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-blue-600 transition-colors"
            >
              Swag & Goodies
            </button>
            <button
              onClick={() => {
                sound.playSelect();
                onOpenAdmin();
              }}
              className="hover:text-blue-600 transition-colors flex items-center gap-1 text-blue-600 font-bold"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Organizer Hub</span>
            </button>
          </div>

          {/* Back to top button */}
          <button
            onClick={() => {
              sound.playSelect();
              onScrollToTop();
            }}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="text-xs">Top</span>
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500 inline" />
            <span>for the Google AI Student Developer Community</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Terminal className="w-3 h-3 text-slate-400" />
              <span>AGI status: Impressed</span>
            </span>
            <span>•</span>
            <span>Zero Boring Forms Policy</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
