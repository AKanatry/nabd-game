// Synthesized tactile audio via Web Audio API (zero external audio files, 100% exception-safe)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('nabd_muted') === '1';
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
    try { localStorage.setItem('nabd_muted', this.muted ? '1' : '0'); } catch {}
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
    this.tone({
      freq: urgent ? 880 : 620,
      duration: 0.045,
      type: urgent ? 'triangle' : 'sine',
      gain: urgent ? 0.09 : 0.045,
    });
  }

  match() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      this.tone({ freq: f, duration: 0.24, type: 'triangle', gain: 0.11, delay: idx * 0.065 });
    });
  }

  mismatch() {
    this.tone({ freq: 370, endFreq: 310, duration: 0.16, type: 'sine', gain: 0.09 });
    this.tone({ freq: 310, endFreq: 260, duration: 0.22, type: 'sine', gain: 0.09, delay: 0.11 });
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
