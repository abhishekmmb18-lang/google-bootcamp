import { motion } from 'motion/react';

interface AIRobotMascotProps {
  mood?: 'happy' | 'fire' | 'skeptical' | 'cool' | 'shocked' | 'genius' | 'wink' | 'curious' | 'excited';
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function AIRobotMascot({
  mood = 'happy',
  message,
  size = 'md',
  className = ''
}: AIRobotMascotProps) {
  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-40 h-40 md:w-48 md:h-48',
    lg: 'w-56 h-56 md:w-64 md:h-64'
  };

  const getEyeExpression = () => {
    switch (mood) {
      case 'fire':
        return (
          <g>
            <circle cx="38" cy="45" r="7" fill="#EA4335" />
            <circle cx="62" cy="45" r="7" fill="#EA4335" />
            <text x="34" y="49" fontSize="10" fill="#FFF">🔥</text>
            <text x="58" y="49" fontSize="10" fill="#FFF">🔥</text>
          </g>
        );
      case 'cool':
        return (
          <g>
            {/* Sunglasses */}
            <path d="M 28 42 L 48 42 L 45 52 L 31 52 Z" fill="#1e293b" />
            <path d="M 52 42 L 72 42 L 69 52 L 55 52 Z" fill="#1e293b" />
            <line x1="48" y1="45" x2="52" y2="45" stroke="#1e293b" strokeWidth="3" />
            <line x1="32" y1="44" x2="40" y2="44" stroke="#60a5fa" strokeWidth="1.5" />
            <line x1="56" y1="44" x2="64" y2="44" stroke="#60a5fa" strokeWidth="1.5" />
          </g>
        );
      case 'skeptical':
        return (
          <g>
            <ellipse cx="38" cy="45" rx="6" ry="6" fill="#3b82f6" />
            <ellipse cx="62" cy="45" rx="6" ry="3" fill="#3b82f6" />
            <line x1="32" y1="36" x2="44" y2="38" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="56" y1="38" x2="68" y2="34" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'shocked':
        return (
          <g>
            <circle cx="38" cy="45" r="8" fill="#FBBC05" />
            <circle cx="62" cy="45" r="8" fill="#FBBC05" />
            <circle cx="38" cy="45" r="3" fill="#0f172a" />
            <circle cx="62" cy="45" r="3" fill="#0f172a" />
          </g>
        );
      case 'genius':
        return (
          <g>
            <circle cx="38" cy="45" r="7" fill="#8b5cf6" />
            <circle cx="62" cy="45" r="7" fill="#8b5cf6" />
            <polygon points="38,39 40,43 44,45 40,47 38,51 36,47 32,45 36,43" fill="#ffffff" />
            <polygon points="62,39 64,43 68,45 64,47 62,51 60,47 56,45 60,43" fill="#ffffff" />
          </g>
        );
      case 'wink':
        return (
          <g>
            <circle cx="38" cy="45" r="6" fill="#4285F4" />
            <circle cx="40" cy="43" r="2" fill="#ffffff" />
            <path d="M 56 46 Q 62 40 68 46" stroke="#4285F4" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'happy':
      default:
        return (
          <g>
            <circle cx="38" cy="45" r="6" fill="#4285F4" />
            <circle cx="62" cy="45" r="6" fill="#4285F4" />
            <circle cx="40" cy="43" r="2" fill="#ffffff" />
            <circle cx="64" cy="43" r="2" fill="#ffffff" />
          </g>
        );
    }
  };

  const getMouthExpression = () => {
    switch (mood) {
      case 'fire':
        return <path d="M 40 58 Q 50 68 60 58 Z" fill="#EA4335" />;
      case 'cool':
        return <path d="M 42 59 Q 50 63 58 59" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" fill="none" />;
      case 'skeptical':
        return <line x1="42" y1="60" x2="58" y2="60" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />;
      case 'shocked':
        return <ellipse cx="50" cy="60" rx="5" ry="7" fill="#1e293b" />;
      case 'genius':
        return <path d="M 40 57 Q 50 66 60 57" stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round" fill="none" />;
      case 'happy':
      case 'wink':
      default:
        return <path d="M 40 58 Q 50 66 60 58" stroke="#34A853" strokeWidth="3" strokeLinecap="round" fill="none" />;
    }
  };

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      {/* Dynamic Speech Bubble */}
      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="mb-3 px-4 py-2 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg border border-slate-200 text-slate-800 text-xs md:text-sm font-medium text-center relative max-w-[260px] z-10"
        >
          {message}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-slate-200 rotate-45" />
        </motion.div>
      )}

      {/* Floating Robot Body */}
      <motion.div
        animate={{
          y: [-4, 6, -4],
          rotate: [-1, 1.5, -1]
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
          ease: 'easeInOut'
        }}
        className={`relative ${sizeClasses[size]} flex items-center justify-center filter drop-shadow-xl`}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            {/* Google gradient glow */}
            <linearGradient id="robotGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="33%" stopColor="#EA4335" />
              <stop offset="66%" stopColor="#FBBC05" />
              <stop offset="100%" stopColor="#34A853" />
            </linearGradient>
            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id="screenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>

          {/* Antenna */}
          <line x1="50" y1="12" x2="50" y2="24" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="50" cy="10" r="5" fill="url(#robotGlow)" className="animate-pulse" />

          {/* Ear Bolts / Headphones */}
          <rect x="14" y="38" width="6" height="18" rx="3" fill="#4285F4" />
          <rect x="80" y="38" width="6" height="18" rx="3" fill="#EA4335" />

          {/* Robot Head Frame */}
          <rect x="20" y="24" width="60" height="50" rx="16" fill="url(#bodyGrad)" stroke="#cbd5e1" strokeWidth="2.5" />

          {/* Google Color Accent Bar on Top of Head */}
          <rect x="30" y="27" width="10" height="3" rx="1.5" fill="#4285F4" />
          <rect x="42" y="27" width="8" height="3" rx="1.5" fill="#EA4335" />
          <rect x="52" y="27" width="8" height="3" rx="1.5" fill="#FBBC05" />
          <rect x="62" y="27" width="8" height="3" rx="1.5" fill="#34A853" />

          {/* Visor Screen */}
          <rect x="26" y="34" width="48" height="34" rx="10" fill="url(#screenGrad)" />

          {/* Dynamic Expressions */}
          {getEyeExpression()}
          {getMouthExpression()}

          {/* Cheeks Blush */}
          <circle cx="32" cy="56" r="3" fill="#f43f5e" opacity="0.4" />
          <circle cx="68" cy="56" r="3" fill="#f43f5e" opacity="0.4" />

          {/* Robot Neck & Torso Hint */}
          <rect x="44" y="74" width="12" height="6" rx="2" fill="#94a3b8" />
          <path d="M 32 80 L 68 80 L 74 94 L 26 94 Z" fill="url(#bodyGrad)" stroke="#cbd5e1" strokeWidth="2" />

          {/* Chest Core Indicator */}
          <circle cx="50" cy="87" r="4" fill="#34A853" className="animate-ping opacity-75" />
          <circle cx="50" cy="87" r="4" fill="#34A853" />
        </svg>

        {/* Ambient Halo Behind Robot */}
        <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20 rounded-full blur-xl -z-10 animate-pulse-glow" />
      </motion.div>
    </div>
  );
}
