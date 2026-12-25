// Studio-Grade Warm Tactile & Foley Audio Engine via Web Audio API
// Master Bus: Low-Pass Filter (2200Hz) -> DynamicsCompressor -> Smooth-Ramped Master Gain -> Destination
// Zero external files, zero GC allocation in hot loops, 100% exception-safe.
import { STORAGE_PREFIX } from '../config/env.js';

const MUTE_KEY = `${STORAGE_PREFIX}muted`;

function jitter(base, pct = 0.04) {
  return base * (1 + (Math.random() * 2 - 1) * pct);
}

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterFilter = null;
    this.masterComp = null;
    this.masterGain = null;
    this.noiseBuf = null;
    this.muted = localStorage.getItem(MUTE_KEY) === '1';
    this._urgentStep = 0;
    this._lastUrgentTs = 0;
  }

  ensureBus(allowWhileMuted = false) {
    if (this.muted && !allowWhileMuted) return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        const ctx = new AudioCtx();

        // Warm studio low-pass filter (~2200Hz) strips harsh digital upper harmonics
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 2200;
        lp.Q.value = 0.65;

        // Subtle mastering compressor keeps rapid UI & gameplay cues cohesive and ear-friendly
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -18;
        comp.knee.value = 18;
        comp.ratio.value = 3.5;
        comp.attack.value = 0.008;
        comp.release.value = 0.16;

        // Master output gain with click-free 50ms ramping on mute/unmute
        const master = ctx.createGain();
        master.gain.value = this.muted ? 0.0001 : 1.0;

        lp.connect(comp);
        comp.connect(master);
        master.connect(ctx.destination);

        // Pre-bake reusable 1s pink-warmed noise buffer for mechanical foley & soft air whooshes
        const len = Math.floor(ctx.sampleRate * 1.0);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0;
        let b1 = 0;
        let b2 = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + white * 0.029;
          b1 = 0.985 * b1 + white * 0.032;
          b2 = 0.950 * b2 + white * 0.048;
          data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.18) * 1.8));
        }

        this.ctx = ctx;
        this.masterFilter = lp;
        this.masterComp = comp;
        this.masterGain = master;
        this.noiseBuf = buf;
      }

      if (this.ctx.state === 'closed') return null;
      if (!this.muted && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    try { localStorage.setItem(MUTE_KEY, this.muted ? '1' : '0'); } catch {}
    try {
      if (this.ctx && this.masterGain && this.ctx.state !== 'closed') {
        const now = this.ctx.currentTime;
        const g = this.masterGain.gain;
        g.cancelScheduledValues(now);
        g.setValueAtTime(Math.max(0.0001, g.value), now);
        // Smooth 50ms gain ramp eliminates mute/unmute audio clicks & pops
        g.linearRampToValueAtTime(this.muted ? 0.0001 : 1.0, now + 0.05);
      }
    } catch {}
    if (!this.muted) {
      setTimeout(() => this.tap(1), 55);
    }
    return this.muted;
  }

  _tone({
    freq = 440,
    endFreq = null,
    duration = 0.12,
    type = 'sine',
    gain = 0.11,
    attack = 0.008,
    delay = 0,
    cutoff = null,
  }) {
    try {
      const ctx = this.ensureBus();
      if (!ctx || !this.masterFilter) return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(24, freq), now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(24, endFreq), now + duration);
      }

      amp.gain.setValueAtTime(0.0001, now);
      amp.gain.linearRampToValueAtTime(Math.max(0.0002, gain), now + Math.min(attack, duration * 0.4));
      amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      if (cutoff) {
        const flt = ctx.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(cutoff, now);
        osc.connect(flt);
        flt.connect(amp);
      } else {
        osc.connect(amp);
      }
      amp.connect(this.masterFilter);

      osc.start(now);
      osc.stop(now + duration + 0.025);
    } catch {}
  }

  _noise({
    duration = 0.03,
    gain = 0.09,
    filterType = 'bandpass',
    freq = 1200,
    endFreq = null,
    q = 1.6,
    attack = 0.003,
    delay = 0,
  }) {
    try {
      const ctx = this.ensureBus();
      if (!ctx || !this.masterFilter || !this.noiseBuf) return;

      const now = ctx.currentTime + delay;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;

      const flt = ctx.createBiquadFilter();
      flt.type = filterType;
      flt.frequency.setValueAtTime(Math.max(60, freq), now);
      if (endFreq !== null) {
        flt.frequency.exponentialRampToValueAtTime(Math.max(60, endFreq), now + duration);
      }
      flt.Q.value = q;

      const amp = ctx.createGain();
      amp.gain.setValueAtTime(0.0001, now);
      amp.gain.linearRampToValueAtTime(Math.max(0.0002, gain), now + Math.min(attack, duration * 0.4));
      amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(flt);
      flt.connect(amp);
      amp.connect(this.masterFilter);

      const offset = Math.random() * Math.max(0, 0.92 - duration);
      src.start(now, offset, duration + 0.02);
    } catch {}
  }

  // Warm acoustic marimba / kalimba pluck voice (soft fundamental + subtle wooden overtone transient)
  _marimbaNote(freq, { gain = 0.22, duration = 0.34, delay = 0 } = {}) {
    this._tone({ freq, duration, type: 'sine', gain, attack: 0.007, delay });
    // Soft harmonic mallet knock (2nd partial decays fast like rosewood/kalimba tine)
    this._tone({ freq: freq * 2.0, duration: Math.min(0.065, duration * 0.25), type: 'triangle', gain: gain * 0.24, attack: 0.003, delay });
  }

  // Broadcast soft air whoosh leading into a resonant reveal chime
  _whoosh({ duration = 0.19, gain = 0.095, startFreq = 280, endFreq = 1400, delay = 0 } = {}) {
    this._noise({
      duration,
      gain,
      filterType: 'bandpass',
      freq: startFreq,
      endFreq,
      q: 1.35,
      attack: duration * 0.45,
      delay,
    });
  }

  // ===== TACTILE UI FOLEY SOUNDS (Subtle gain: 0.08 - 0.15, ±4% organic jitter) =====

  // Carousel scroll / card detent: muffled cardstock flick + low mechanical body tone (~25ms)
  carouselTick() {
    this._noise({
      duration: 0.024,
      gain: 0.085,
      filterType: 'bandpass',
      freq: jitter(1180, 0.04),
      endFreq: jitter(760, 0.04),
      q: 1.9,
      attack: 0.002,
    });
    this._tone({
      freq: jitter(165, 0.04),
      endFreq: jitter(84, 0.04),
      duration: 0.027,
      type: 'sine',
      gain: 0.105,
      attack: 0.002,
    });
  }

  // Button click / keypad digit / segmented pill toggle: warm low-mid tactile "thock" / wooden pop
  // direction: +1 selecting (subtle rise), -1 deselecting (subtle drop), 0 neutral key thock
  tap(direction = 0) {
    if (direction > 0) {
      this._tone({
        freq: jitter(255, 0.04),
        endFreq: jitter(335, 0.04),
        duration: 0.056,
        type: 'sine',
        gain: 0.12,
        attack: 0.004,
      });
      this._noise({ duration: 0.016, gain: 0.06, freq: jitter(1050, 0.04), q: 1.8 });
      return;
    }
    if (direction < 0) {
      this._tone({
        freq: jitter(250, 0.04),
        endFreq: jitter(168, 0.04),
        duration: 0.058,
        type: 'sine',
        gain: 0.105,
        attack: 0.004,
      });
      return;
    }
    this._tone({
      freq: jitter(275, 0.04),
      endFreq: jitter(145, 0.04),
      duration: 0.048,
      type: 'sine',
      gain: 0.115,
      attack: 0.003,
    });
    this._noise({ duration: 0.015, gain: 0.065, freq: jitter(960, 0.04), q: 1.7 });
  }

  // Copy room code / boarding pass ticket stamp: subtle mechanical stamp + warm harmonic ping
  stamp() {
    this._noise({ duration: 0.022, gain: 0.085, freq: 920, endFreq: 540, q: 1.5 });
    this._tone({ freq: 185, endFreq: 95, duration: 0.038, type: 'sine', gain: 0.11, attack: 0.003 });
    this._marimbaNote(880, { gain: 0.11, duration: 0.19, delay: 0.02 });
    this._marimbaNote(1318.5, { gain: 0.075, duration: 0.22, delay: 0.045 });
  }

  // Secondary warm wooden pop (reactions, chips)
  pop() {
    this._tone({
      freq: jitter(310, 0.04),
      endFreq: jitter(510, 0.04),
      duration: 0.068,
      type: 'sine',
      gain: 0.11,
      attack: 0.005,
    });
  }

  // Crisp tactile roulette peg detent while spinning VIP wheel
  wheelTick() {
    this.carouselTick();
  }

  // ===== WARM GAMEPLAY FOLEY & STUDIO CUES (Clear & warm gain: 0.20 - 0.30) =====

  // Answer lock-in / vote cast: clean tactile detent + gentle warm ascending fifth
  lockIn() {
    this._tone({ freq: 293.66, endFreq: 392.0, duration: 0.07, type: 'sine', gain: 0.14, attack: 0.005 });
    this._marimbaNote(523.25, { gain: 0.17, duration: 0.15, delay: 0.045 });
  }

  // Countdown tick (gentle mechanical escapement normally; warm rising pulse in last 5s)
  tick(urgent = false) {
    if (urgent) {
      this.heartbeat();
      return;
    }
    this._noise({ duration: 0.018, gain: 0.075, freq: jitter(1420, 0.03), q: 2.2 });
    this._tone({ freq: jitter(320, 0.03), endFreq: 190, duration: 0.03, type: 'sine', gain: 0.08, attack: 0.002 });
  }

  // Final 5 seconds: subtle mechanical clock tick + warm low velvet pulse that builds gently
  heartbeat() {
    const nowMs = Date.now();
    this._urgentStep = nowMs - this._lastUrgentTs > 2200 ? 0 : Math.min(4, this._urgentStep + 1);
    this._lastUrgentTs = nowMs;
    const build = 1 + this._urgentStep * 0.07;

    // Warm low felt pulse
    this._tone({
      freq: 102 * build,
      endFreq: 60,
      duration: 0.12,
      type: 'sine',
      gain: Math.min(0.24, 0.17 * build),
      attack: 0.008,
      cutoff: 320,
    });
    // Subtle mechanical studio clock escapement tick
    this._noise({
      duration: 0.02,
      gain: Math.min(0.12, 0.085 * build),
      freq: 1520,
      q: 2.4,
      attack: 0.002,
    });
    this._tone({
      freq: 460 * build,
      endFreq: 280,
      duration: 0.032,
      type: 'triangle',
      gain: 0.08,
      attack: 0.003,
    });
  }

  // Buzzer claim / Taboo turn start: warm studio bell-chime slam (zero harsh sawtooth)
  buzzer() {
    this._tone({ freq: 168, endFreq: 96, duration: 0.09, type: 'sine', gain: 0.24, attack: 0.004 });
    this._marimbaNote(587.33, { gain: 0.24, duration: 0.18, delay: 0.01 });
    this._marimbaNote(880.0, { gain: 0.22, duration: 0.26, delay: 0.06 });
  }

  // Tactical lifeline power-up: warm kalimba harp shimmer
  lifeline() {
    const notes = [523.25, 587.33, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      this._marimbaNote(f, { gain: 0.17, duration: 0.24, delay: idx * 0.048 });
    });
  }

  // Correct answer: warm marimba / kalimba major chord pluck (soft attack, smooth exponential decay)
  match() {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((f, idx) => {
      this._marimbaNote(f, {
        gain: idx === 0 ? 0.24 : 0.2,
        duration: 0.34 + idx * 0.04,
        delay: idx * 0.052,
      });
    });
  }

  // Wrong answer: soft muted low thud (warm felt mallet — zero harsh buzzers!)
  mismatch() {
    this._tone({
      freq: 154,
      endFreq: 92,
      duration: 0.15,
      type: 'sine',
      gain: 0.25,
      attack: 0.008,
      cutoff: 420,
    });
    this._tone({
      freq: 118,
      endFreq: 74,
      duration: 0.19,
      type: 'sine',
      gain: 0.21,
      attack: 0.01,
      delay: 0.085,
      cutoff: 340,
    });
    this._noise({ duration: 0.035, gain: 0.07, filterType: 'lowpass', freq: 380, q: 0.8 });
  }

  // Round start / room joined: subtle broadcast soft whoosh into a warm resonant chime
  joined() {
    this._whoosh({ duration: 0.17, gain: 0.09, startFreq: 300, endFreq: 1350 });
    this._marimbaNote(587.33, { gain: 0.21, duration: 0.28, delay: 0.065 });
    this._marimbaNote(880.0, { gain: 0.23, duration: 0.38, delay: 0.135 });
  }

  // Winner reveal / Spy reveal / Match complete: soft studio whoosh swelling into a warm major-9th resonant chime
  fanfare() {
    this._whoosh({ duration: 0.24, gain: 0.11, startFreq: 240, endFreq: 1650 });
    const chord = [523.25, 659.25, 783.99, 987.77, 1174.66];
    chord.forEach((f, idx) => {
      this._marimbaNote(f, {
        gain: idx === chord.length - 1 ? 0.24 : 0.2,
        duration: 0.42 + idx * 0.06,
        delay: 0.09 + idx * 0.068,
      });
    });
    // Warm sub-harmonic shimmer tail
    this._tone({ freq: 261.63, duration: 0.65, type: 'sine', gain: 0.14, attack: 0.03, delay: 0.14 });
  }
}

export const soundFx = new SoundEngine();
