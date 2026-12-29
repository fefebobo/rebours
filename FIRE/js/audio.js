// Procedural Web Audio API sound effects — zero external files needed

class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  _ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, duration = 0.12, type = 'sine', gainVal = 0.15, slideTo = null) {
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
    }

    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  click() {
    this.playTone(520, 0.06, 'triangle', 0.12, 700);
  }

  badgeBeep() {
    this.playTone(880, 0.09, 'sine', 0.16);
    setTimeout(() => this.playTone(1320, 0.14, 'sine', 0.16), 95);
  }

  lockDoor() {
    this.playTone(220, 0.08, 'square', 0.12, 140);
    setTimeout(() => this.playTone(300, 0.07, 'triangle', 0.14, 180), 80);
  }

  shred() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const dur = 0.28;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin(i * 0.05));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, ctx.currentTime);
    filter.Q.setValueAtTime(2.5, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.22, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }

  smokeHiss() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const dur = 0.45;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.5;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1400, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }

  alarm() {
    this.playTone(740, 0.16, 'sawtooth', 0.12, 920);
    setTimeout(() => this.playTone(920, 0.16, 'sawtooth', 0.12, 740), 170);
  }

  stepComplete() {
    this.playTone(523.25, 0.1, 'triangle', 0.15);
    setTimeout(() => this.playTone(659.25, 0.1, 'triangle', 0.15), 100);
    setTimeout(() => this.playTone(783.99, 0.2, 'triangle', 0.18), 200);
  }

  sadTrombone() {
    this.playTone(311, 0.22, 'sawtooth', 0.12, 293);
    setTimeout(() => this.playTone(293, 0.22, 'sawtooth', 0.12, 277), 240);
    setTimeout(() => this.playTone(277, 0.22, 'sawtooth', 0.12, 261), 480);
    setTimeout(() => this.playTone(246, 0.45, 'sawtooth', 0.14, 210), 720);
  }

  victoryZbeul() {
    const notes = [523, 659, 784, 1046];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.18, 'square', 0.12), idx * 110);
    });
  }
}

export const sfx = new SoundFX();
