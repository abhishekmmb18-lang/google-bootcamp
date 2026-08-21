import { motion } from 'motion/react';

export default function ParticlesBackground() {
  const particles = [
    { id: 1, x: '8%', y: '12%', size: 'w-3 h-3', color: 'bg-[#4285F4]/30', delay: 0, duration: 8 },
    { id: 2, x: '88%', y: '18%', size: 'w-4 h-4', color: 'bg-[#EA4335]/25', delay: 1.5, duration: 9 },
    { id: 3, x: '80%', y: '78%', size: 'w-3.5 h-3.5', color: 'bg-[#FBBC05]/35', delay: 0.8, duration: 7 },
    { id: 4, x: '15%', y: '82%', size: 'w-4 h-4', color: 'bg-[#34A853]/30', delay: 2, duration: 8.5 },
    { id: 5, x: '52%', y: '8%', size: 'w-2.5 h-2.5', color: 'bg-[#4285F4]/25', delay: 1, duration: 7.5 },
    { id: 6, x: '92%', y: '48%', size: 'w-2.5 h-2.5', color: 'bg-[#FBBC05]/30', delay: 3, duration: 8 },
    { id: 7, x: '6%', y: '50%', size: 'w-3 h-3', color: 'bg-[#34A853]/25', delay: 2.2, duration: 7 }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 bg-[#F8F9FA]">
      {/* Top Google Ambient Glowing Orbs - Artistic Flair */}
      <div className="absolute top-[-100px] left-[-100px] w-80 h-80 bg-[#4285F4] opacity-10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 bg-[#EA4335] opacity-10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-[#FBBC05] opacity-5 rounded-full blur-[140px]" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-[#34A853] opacity-10 rounded-full blur-3xl" />

      {/* Subtle Dot Grid */}
      <div 
        className="absolute inset-0 opacity-[0.25]" 
        style={{
          backgroundImage: `radial-gradient(#94a3b8 1.2px, transparent 1.2px)`,
          backgroundSize: '32px 32px'
        }} 
      />

      {/* Floating Animated Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full backdrop-blur-xs ${p.size} ${p.color}`}
          style={{ left: p.x, top: p.y }}
          animate={{
            y: [-12, 12, -12],
            x: [-8, 8, -8],
            opacity: [0.3, 0.75, 0.3],
            scale: [0.9, 1.15, 0.9]
          }}
          transition={{
            repeat: Infinity,
            duration: p.duration,
            delay: p.delay,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  );
}
