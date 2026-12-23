// Offline Web Audio API synthesized SFX — zero external audio files required

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  endFreq: number,
  duration: number,
  gainPeak: number,
  type: OscillatorType = 'sine',
  delay = 0,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore autoplay/context errors
  }
}

export const sfx = {
  click(enabled: boolean): void {
    if (!enabled) return;
    playTone(540, 320, 0.075, 0.06, 'sine');
  },
  switch(enabled: boolean): void {
    if (!enabled) return;
    playTone(440, 620, 0.085, 0.055, 'triangle');
  },
  swipe(enabled: boolean): void {
    if (!enabled) return;
    playTone(300, 190, 0.12, 0.05, 'sine');
    playTone(460, 340, 0.09, 0.03, 'triangle', 0.02);
  },
  tasbih(enabled: boolean, reachedTarget = false): void {
    if (!enabled) return;
    if (reachedTarget) {
      playTone(523.25, 523.25, 0.24, 0.07, 'sine', 0);
      playTone(659.25, 659.25, 0.28, 0.07, 'sine', 0.08);
      playTone(783.99, 783.99, 0.36, 0.065, 'sine', 0.16);
    } else {
      playTone(720, 480, 0.06, 0.065, 'sine');
    }
  },
  welcome(enabled: boolean): void {
    if (!enabled) return;
    playTone(392.0, 392.0, 0.34, 0.045, 'sine', 0);
    playTone(493.88, 493.88, 0.38, 0.045, 'sine', 0.1);
    playTone(587.33, 587.33, 0.45, 0.045, 'sine', 0.2);
  },
};
