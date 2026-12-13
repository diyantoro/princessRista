import confetti from "canvas-confetti";

export function celebrateGreeting(reducedMotion) {
  if (reducedMotion) {
    return;
  }

  const base = {
    colors: ["#8E2340", "#E58CA0", "#FFF8F0", "#D9A76C", "#F3B8C4"],
    zIndex: 80,
    disableForReducedMotion: true,
  };

  confetti({
    ...base,
    particleCount: 75,
    spread: 72,
    startVelocity: 34,
    gravity: 0.9,
    scalar: 0.9,
    origin: { x: 0.5, y: 0.62 },
  });

  window.setTimeout(() => {
    confetti({
      ...base,
      particleCount: 42,
      angle: 58,
      spread: 55,
      startVelocity: 31,
      origin: { x: 0, y: 0.7 },
    });
  }, 180);

  window.setTimeout(() => {
    confetti({
      ...base,
      particleCount: 42,
      angle: 122,
      spread: 55,
      startVelocity: 31,
      origin: { x: 1, y: 0.7 },
    });
  }, 260);
}

export function celebrateCoupon(reducedMotion) {
  if (reducedMotion) {
    return;
  }

  const base = {
    colors: ["#8E2340", "#E58CA0", "#FFF8F0", "#D9A76C"],
    zIndex: 80,
    disableForReducedMotion: true,
  };

  confetti({
    ...base,
    particleCount: 68,
    spread: 62,
    startVelocity: 30,
    gravity: 0.88,
    scalar: 0.85,
    origin: { x: 0.5, y: 0.7 },
  });

  window.setTimeout(() => {
    confetti({
      ...base,
      particleCount: 32,
      angle: 60,
      spread: 48,
      origin: { x: 0, y: 0.78 },
    });
    confetti({
      ...base,
      particleCount: 32,
      angle: 120,
      spread: 48,
      origin: { x: 1, y: 0.78 },
    });
  }, 160);
}

export function resetConfetti() {
  confetti.reset();
}
