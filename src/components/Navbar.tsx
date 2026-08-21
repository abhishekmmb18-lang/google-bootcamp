import { useState } from 'react';
import { Sparkles, ShieldCheck, Volume2, VolumeX, ArrowRight, Menu, X, BarChart3, Gift, Star } from 'lucide-react';
import { sound } from '../utils/sound';

interface NavbarProps {
  onOpenAdmin: () => void;
  reviewCount: number;
  onScrollToSection: (sectionId: string) => void;
}

export default function Navbar({ onOpenAdmin, reviewCount, onScrollToSection }: NavbarProps) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.enabled = next;
    if (next) sound.playSelect();
  };

  const handleNavClick = (id: string) => {
    sound.playSelect();
    onScrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-slate-200/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('hero')} 
          className="flex items-center gap-3 cursor-pointer group select-none"
          id="nav-brand-logo"
        >
          {/* Google 4-Color Dots Indicator */}
          <div className="flex gap-1 items-center px-1.5 py-1 bg-slate-100/90 rounded-full border border-slate-200/80 group-hover:bg-slate-200/80 transition-colors">
            <div className="w-2.5 h-2.5 rounded-full bg-[#4285F4]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#EA4335]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#34A853]" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 font-display font-black text-base sm:text-lg tracking-tight text-slate-800 leading-tight">
              <span className="text-[#4285F4]">GOOGLE</span>
              <span className="text-slate-800 font-extrabold">AI BOOTCAMP</span>
            </div>
            <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase flex items-center gap-1">
              Feedback Portal <span className="w-1.5 h-1.5 rounded-full bg-[#34A853] animate-pulse"></span>
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-full border border-slate-200/60 shadow-xs">
          <button
            onClick={() => handleNavClick('review-section')}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-white transition-all flex items-center gap-1.5"
            id="nav-link-review"
          >
            <Star className="w-3.5 h-3.5 text-yellow-500" />
            Give Review
          </button>
          <button
            onClick={() => handleNavClick('vibe-check')}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-white transition-all flex items-center gap-1.5"
            id="nav-link-vibe"
          >
            <BarChart3 className="w-3.5 h-3.5 text-blue-500" />
            Vibe Check
          </button>
          <button
            onClick={() => handleNavClick('goodies-section')}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-white transition-all flex items-center gap-1.5"
            id="nav-link-goodies"
          >
            <Gift className="w-3.5 h-3.5 text-purple-500" />
            Goodies Hub
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Disable sound effects' : 'Enable sound effects'}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200"
            title={soundEnabled ? 'Sound On' : 'Sound Muted'}
            id="nav-sound-toggle"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-slate-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          {/* Organizer / Admin Button */}
          <button
            onClick={() => {
              sound.playSelect();
              onOpenAdmin();
            }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300/80 transition-colors shadow-xs"
            id="nav-admin-btn"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Organizer Hub</span>
            <span className="ml-1 px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">
              {reviewCount}
            </span>
          </button>

          {/* Direct Review CTA */}
          <button
            onClick={() => handleNavClick('review-section')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold text-white bg-[#4285F4] hover:bg-blue-600 shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all hover:scale-105 active:scale-95"
            id="nav-hero-cta"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" style={{ animationDuration: '4s' }} />
            <span>Review Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            id="nav-mobile-toggle"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 border-t border-slate-200 bg-white/95 backdrop-blur-lg flex flex-col gap-2">
          <button
            onClick={() => handleNavClick('review-section')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500" />
              Give My Review
            </span>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </button>
          <button
            onClick={() => handleNavClick('vibe-check')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-500" />
              Bootcamp Vibe Check
            </span>
            <span className="text-xs text-slate-400">Live Stats</span>
          </button>
          <button
            onClick={() => handleNavClick('goodies-section')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-purple-500" />
              Goodies & Swag
            </span>
            <span className="text-xs text-slate-400">7 Perks</span>
          </button>
          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                onOpenAdmin();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                Organizer Dashboard
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-200 text-blue-800 text-xs font-bold">
                {reviewCount} Reviews
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
