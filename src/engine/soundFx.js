// Synthesized cinematic tactile audio via Web Audio API (zero external files, 100% exception-safe)
import { STORAGE_PREFIX } from '../config/env.js';

const MUTE_KEY = `${STORAGE_PREFIX}muted`;

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem(MUTE_KEY) === '1';
  }

  ensureCtx() {
    if (this.muted) return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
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
    if (!this.muted) this.tap();
    return this.muted;
  }

  tone({ freq = 440, endFreq = null, duration = 0.12, type = 'sine', gain = 0.12, delay = 0 }) {
    try {
      const ctx = this.ensureCtx();
      if (!ctx || ctx.state === 'closed') return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, freq), now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      }

      amp.gain.setValueAtTime(0.0001, now);
      amp.gain.linearRampToValueAtTime(gain, now + 0.014);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(amp);
      amp.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Never allow audio failures to block gameplay actions
    }
  }

  tap() {
    this.tone({ freq: 520, endFreq: 380, duration: 0.06, type: 'triangle', gain: 0.08 });
  }

  lockIn() {
    this.tone({ freq: 440, endFreq: 587, duration: 0.09, type: 'sine', gain: 0.1 });
    this.tone({ freq: 587, endFreq: 660, duration: 0.11, type: 'sine', gain: 0.09, delay: 0.06 });
  }

  tick(urgent = false) {
    if (urgent) {
      this.heartbeat();
      return;
    }
    this.tone({ freq: 620, duration: 0.045, type: 'sine', gain: 0.045 });
  }

  // Cinematic double-thump heartbeat for the final 5 seconds
  heartbeat() {
    this.tone({ freq: 115, endFreq: 58, duration: 0.09, type: 'sine', gain: 0.16 });
    this.tone({ freq: 145, endFreq: 65, duration: 0.11, type: 'sine', gain: 0.12, delay: 0.12 });
    this.tone({ freq: 920, duration: 0.035, type: 'triangle', gain: 0.05 });
  }

  // Game-show punchy buzzer slam
  buzzer() {
    this.tone({ freq: 640, endFreq: 960, duration: 0.12, type: 'sawtooth', gain: 0.09 });
    this.tone({ freq: 960, endFreq: 1280, duration: 0.16, type: 'triangle', gain: 0.11, delay: 0.07 });
  }

  // Shimmering power-up cue for tactical lifelines
  lifeline() {
    [523.25, 659.25, 880, 1174.66].forEach((f, idx) => {
      this.tone({ freq: f, duration: 0.14, type: 'sine', gain: 0.08, delay: idx * 0.045 });
    });
  }

  // Crisp roulette peg click while spinning VIP wheel
  wheelTick() {
    this.tone({ freq: 760, endFreq: 320, duration: 0.032, type: 'triangle', gain: 0.075 });
  }

  match() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      this.tone({ freq: f, duration: 0.24, type: 'triangle', gain: 0.11, delay: idx * 0.065 });
    });
  }

  mismatch() {
    this.tone({ freq: 370, endFreq: 280, duration: 0.16, type: 'sawtooth', gain: 0.07 });
    this.tone({ freq: 280, endFreq: 210, duration: 0.22, type: 'sine', gain: 0.09, delay: 0.11 });
  }

  // Celebratory multi-chord winner fanfare
  fanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, idx) => {
      this.tone({ freq: f, duration: 0.32, type: 'triangle', gain: 0.1, delay: idx * 0.08 });
    });
    this.tone({ freq: 1046.5, duration: 0.5, type: 'sine', gain: 0.09, delay: 0.36 });
  }

  pop() {
    this.tone({ freq: 480, endFreq: 860, duration: 0.08, type: 'sine', gain: 0.08 });
  }

  joined() {
    this.tone({ freq: 587.33, duration: 0.12, type: 'sine', gain: 0.1 });
    this.tone({ freq: 880, duration: 0.22, type: 'triangle', gain: 0.11, delay: 0.09 });
  }
}

export const soundFx = new SoundEngine();
