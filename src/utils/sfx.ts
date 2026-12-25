// Offline Web Audio API synthesized SFX — zero external audio files required.
// Water drops, wooden beads and moving air in a dome-like echo. No bells or melodies on
// purpose: Sahih Muslim 2114 calls the bell the instrument of Shaytan.

let audioCtx: AudioContext | null = null;
let output: GainNode | null = null;
let noise: AudioBuffer | null = null;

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

/** Everything plays through here: the sound itself plus a soft echo, as under a mosque dome. */
function getOutput(ctx: AudioContext): GainNode {
  if (output) return output;
  const length = Math.floor(ctx.sampleRate * 1.6);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = impulse.getChannelData(channel);
    let soft = 0;
    for (let i = 0; i < length; i++) {
      // Smoothing the noise keeps the echo warm instead of hissing
      soft += (Math.random() * 2 - 1 - soft) * 0.25;
      data[i] = soft * (1 - i / length) ** 3;
    }
  }
  const echo = ctx.createConvolver();
  echo.buffer = impulse;
  const echoLevel = ctx.createGain();
  echoLevel.gain.value = 0.5;
  output = ctx.createGain();
  output.gain.value = 1.6;
  output.connect(ctx.destination);
  output.connect(echo).connect(echoLevel).connect(ctx.destination);
  return output;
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
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(getOutput(ctx));
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore autoplay/context errors
  }
}

/** Looping noise through a filter: the raw material for wind. */
function createAir(ctx: AudioContext, freq: number) {
  if (!noise) {
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  source.buffer = noise;
  source.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  filter.Q.value = 0.9;
  const gain = ctx.createGain();
  gain.gain.value = 0.0001;
  source.connect(filter).connect(gain).connect(getOutput(ctx));
  return { source, filter, gain };
}

/** One breath of air whose pitch glides from one frequency to another. */
function playAir(freq: number, endFreq: number, duration: number, gainPeak: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const { source, filter, gain } = createAir(ctx, freq);
    filter.frequency.setValueAtTime(freq, now);
    filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + duration * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    source.start(now);
    source.stop(now + duration + 0.02);
  } catch {
    // Ignore autoplay/context errors
  }
}

/** A water drop: a short tone that rises as the bubble closes. */
const playDrop = (freq: number, gainPeak: number, delay = 0) =>
  playTone(freq, freq * 1.7, 0.13, gainPeak, 'sine', delay);

let turning: ReturnType<typeof createAir> | null = null;

export const sfx = {
  click(enabled: boolean): void {
    if (!enabled) return;
    playDrop(620, 0.09);
  },
  switch(enabled: boolean): void {
    if (!enabled) return;
    playDrop(480, 0.07);
    playDrop(720, 0.05, 0.06);
  },
  /** A panel or window going away: the opening drops in reverse */
  close(enabled: boolean): void {
    if (!enabled) return;
    playDrop(640, 0.06);
    playDrop(420, 0.06, 0.06);
  },
  swipe(enabled: boolean): void {
    if (!enabled) return;
    playAir(500, 1500, 0.28, 0.14);
  },
  tasbih(enabled: boolean, reachedTarget = false): void {
    if (!enabled) return;
    // Two wooden beads touching
    playTone(950, 700, 0.045, 0.1, 'triangle');
    playTone(1500, 1100, 0.025, 0.04, 'sine', 0.012);
    if (reachedTarget) {
      playAir(400, 1300, 1.1, 0.1);
      playDrop(520, 0.08, 0.14);
      playDrop(700, 0.08, 0.3);
      playDrop(900, 0.08, 0.46);
    }
  },
  /** Hidden text coming into view */
  reveal(enabled: boolean): void {
    if (!enabled) return;
    playAir(700, 1900, 0.5, 0.07);
    playDrop(760, 0.07, 0.2);
  },
  welcome(enabled: boolean): void {
    if (!enabled) return;
    playAir(300, 1200, 1.4, 0.14);
    playDrop(560, 0.07, 0.35);
    playDrop(840, 0.06, 0.6);
  },
  /** Call on every movement of a turning card: the wind follows its speed and dies away by itself. */
  turn(enabled: boolean, pxMoved: number): void {
    if (!enabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      if (!turning) {
        const air = createAir(ctx, 500);
        air.source.onended = () => {
          if (turning === air) turning = null;
        };
        air.source.start(now);
        turning = air;
      }
      // The root keeps a slow turn audible
      const speed = Math.sqrt(Math.min(1, pxMoved / 24));
      const { source, filter, gain } = turning;
      filter.frequency.setTargetAtTime(450 + speed * 900, now, 0.08);
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(speed * 0.2, now, 0.06);
      gain.gain.setTargetAtTime(0.0001, now + 0.08, 0.12);
      // Each call moves the stop time further away
      source.stop(now + 1);
    } catch {
      turning = null;
    }
  },
};
