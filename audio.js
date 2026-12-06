/**
 * ============================================================================
 * PROCEDURAL WEB AUDIO SYNTHESIZER (audio.js)
 * ============================================================================
 * ระบบสังเคราะห์เสียงสดผ่าน Web Audio API ตอบสนองตามความเร็วเมาส์แบบเรียลไทม์:
 * - playTearGrain(speed): เสียงเส้นใยกระดาษฉีกขาดตามความเร็วการลากเมาส์ (ช้า=ค่อยๆ ปริ, เร็ว=แคว่กยาว)
 * - playRibbonGrain(speed): เสียงเสียดสีของริบบิ้นผ้าซาติน/เชือกตอนดึงแก้โบว์
 * - playPaperTear(): เสียงฉีกขาดจังหวะกระดาษหลุดออกจากตัวสมุด
 */

class GiftAudioEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.lastTearGrainAt = 0;
    this.lastRibbonGrainAt = 0;
  }

  ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) this.playTap(660, 0.04);
    return this.enabled;
  }

  playTap(freq = 520, dur = 0.045) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, now + dur);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  playStickerPop(remove = false) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    if (remove) {
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.08);
    } else {
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(690, now + 0.065);
    }
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  /**
   * Real-time granular paper fiber ripping triggered continuously as mouse tears paper
   * @param {number} intensity 0.1 (slow micro-tear) .. 1.0 (fast rip)
   */
  playTearGrain(intensity = 0.5) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const nowMs = performance.now();
    const minGap = intensity > 0.65 ? 24 : 38;
    if (nowMs - this.lastTearGrainAt < minGap) return;
    this.lastTearGrainAt = nowMs;

    const now = ctx.currentTime;
    const clamped = Math.max(0.12, Math.min(1, intensity));
    const dur = 0.048 + clamped * 0.045;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Crispy discontinuous fiber-snap impulses mixed with paper noise
    const snapFreq = 0.14 + Math.random() * 0.12;
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      const env = Math.sin(t * Math.PI);
      const crackle = Math.pow(Math.abs(Math.sin(i * snapFreq)), 3);
      data[i] = (Math.random() * 2 - 1) * env * (0.35 + 0.65 * crackle);
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1700 + clamped * 2100 + (Math.random() - 0.5) * 350, now);
    bp.Q.value = 1.25;

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 650;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08 + clamped * 0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.002, now + dur);

    src.connect(bp).connect(hp).connect(gain).connect(ctx.destination);
    src.start(now);
  }

  /**
   * Real-time satin ribbon friction grain as user pulls ribbon tail
   */
  playRibbonGrain(intensity = 0.5) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const nowMs = performance.now();
    if (nowMs - this.lastRibbonGrainAt < 45) return;
    this.lastRibbonGrainAt = nowMs;

    const now = ctx.currentTime;
    const dur = 0.065;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI) * 0.35;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1400 + intensity * 1200;
    filter.Q.value = 2.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.05 + intensity * 0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.002, now + dur);

    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(now);
  }

  playRibbonSlide() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dur = 0.36;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.45;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1100, now);
    filter.frequency.exponentialRampToValueAtTime(2900, now + dur);
    filter.Q.value = 2.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.002, now + dur);

    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(now);
  }

  playPaperTear() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dur = 0.28;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      const grain = 0.45 + 0.55 * Math.abs(Math.sin(i * 0.09) * Math.cos(i * 0.023));
      const env = Math.pow(1 - t, 0.55);
      data[i] = (Math.random() * 2 - 1) * grain * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2300, now);
    filter.frequency.linearRampToValueAtTime(3800, now + dur * 0.7);
    filter.Q.value = 1.1;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.20, now);
    gain.gain.exponentialRampToValueAtTime(0.003, now + dur);

    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(now);
  }

  playSoftThud() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }
}

window.giftAudio = new GiftAudioEngine();
