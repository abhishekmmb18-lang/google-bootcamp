import confetti from 'canvas-confetti';

export function triggerCelebrationConfetti() {
  const count = 200;
  const defaults = {
    origin: { y: 0.7 },
    colors: ['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#8B5CF6', '#EC4899']
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio)
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
  });
  fire(0.2, {
    spread: 60,
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
}

export function triggerMicroSparkle(x: number, y: number) {
  confetti({
    particleCount: 15,
    startVelocity: 20,
    spread: 50,
    origin: {
      x: x / window.innerWidth,
      y: y / window.innerHeight
    },
    colors: ['#4285F4', '#FBBC05', '#34A853']
  });
}
