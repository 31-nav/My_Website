// Minimalist Web Audio API synthesizer for optional tactile UI feedback (off by default)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (this.enabled) {
      this.playConfirm();
    }
  }

  getContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.045, type = 'sine', volume = 0.03) {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(freq * 0.72, 120),
        ctx.currentTime + duration
      );

      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio errors if blocked by browser autoplay policy
    }
  }

  playClick() {
    this.playTone(620, 0.035, 'triangle', 0.025);
  }

  playHover() {
    this.playTone(440, 0.025, 'sine', 0.012);
  }

  playConfirm() {
    this.playTone(740, 0.06, 'sine', 0.03);
    setTimeout(() => this.playTone(980, 0.07, 'sine', 0.024), 45);
  }

  playKey() {
    this.playTone(520, 0.02, 'square', 0.01);
  }
}

export const soundEngine = new SoundEngine();
