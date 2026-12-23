// The sounds of the ship, all made here from noise and tones: nothing is loaded. Silent until asked for.
const rand = (a, b) => a + Math.random() * (b - a);

export class Sound {
  constructor() { this.on = false; this.ctx = null; this.creakIn = 2; this.gullIn = 6; }

  // Must be called from a click or a key: browsers allow no sound before one.
  setOn(on) {
    this.on = on;
    if (on && !this.ctx) this.build();
    if (!this.ctx) return;
    if (on) this.ctx.resume();
    this.master.gain.setTargetAtTime(on ? 0.8 : 0, this.ctx.currentTime, 0.15);
    clearTimeout(this.rest);
    if (!on) this.rest = setTimeout(() => this.ctx.suspend(), 900);
  }

  build() {
    const C = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.master = C.createGain(); this.master.gain.value = 0;
    const lim = C.createDynamicsCompressor(); lim.threshold.value = -14; lim.ratio.value = 8;
    this.master.connect(lim).connect(C.destination);
    this.meter = C.createAnalyser(); lim.connect(this.meter);
    // Everything in the open air comes through the timbers when you are below.
    this.muffle = C.createBiquadFilter(); this.muffle.type = 'lowpass'; this.muffle.frequency.value = 18000;
    this.air = C.createGain(); this.air.connect(this.muffle).connect(this.master);
    this.below = C.createGain(); this.below.gain.value = 0.25; this.below.connect(this.master);

    const len = C.sampleRate * 5;
    this.white = C.createBuffer(1, len, C.sampleRate); this.brown = C.createBuffer(1, len, C.sampleRate);
    const W = this.white.getChannelData(0), B = this.brown.getChannelData(0);
    let b = 0;
    for (let i = 0; i < len; i++) { W[i] = Math.random() * 2 - 1; b = (b + 0.02 * W[i]) / 1.02; B[i] = b * 3.5; }
    const lap = C.sampleRate >> 2; // the join is faded over, so the loop does not click
    for (const D of [W, B]) for (let i = 0; i < lap; i++) { const f = i / lap; D[len - lap + i] = D[len - lap + i] * Math.sqrt(1 - f) + D[i] * Math.sqrt(f); }
    const bed = (buf, type, freq, Q, out) => {
      const s = C.createBufferSource(), f = C.createBiquadFilter(), g = C.createGain();
      s.buffer = buf; s.loop = true; s.loopStart = 0.25; s.loopEnd = 5;
      f.type = type; f.frequency.value = freq; f.Q.value = Q; g.gain.value = 0;
      s.connect(f).connect(g).connect(out); s.start(0, rand(0.3, 4));
      return { f: f.frequency, g: g.gain };
    };
    this.beds = {
      sea: bed(this.brown, 'lowpass', 520, 0.3, this.air), hiss: bed(this.white, 'bandpass', 1500, 0.4, this.air), wash: bed(this.white, 'bandpass', 700, 0.5, this.air),
      wind: bed(this.white, 'bandpass', 320, 0.9, this.air), rigging: bed(this.white, 'bandpass', 760, 14, this.air), rain: bed(this.white, 'highpass', 2600, 0.3, this.air),
      hull: bed(this.brown, 'lowpass', 190, 0.6, this.below),
    };
    document.addEventListener('visibilitychange', () => { if (this.on) document.hidden ? C.suspend() : C.resume(); });
  }

  // s: { wind (m/s), speed (m/s), waves (m), rain 0..1, roll (rad), under, night, crest -1..1 }
  update(dt, s) {
    if (!this.on) return;
    const t = this.ctx.currentTime, B = this.beds, set = (p, v, tc = 0.4) => p.setTargetAtTime(v, t, tc);
    const gust = 0.8 + 0.2 * Math.sin(t * 0.37) + 0.16 * Math.sin(t * 0.91 + 1), swell = 0.75 + 0.25 * s.crest;
    set(this.muffle.frequency, s.under ? 420 : 18000, 0.2); set(this.air.gain, s.under ? 0.75 : 1); set(this.below.gain, s.under ? 1 : 0.22);
    const w = Math.min(1, s.wind / 20), sea = Math.min(1, s.waves / 3.5);
    set(B.sea.g, (0.1 + 0.5 * sea) * swell); set(B.hiss.g, (0.012 + 0.07 * sea) * swell * swell);
    set(B.wash.g, 0.09 * Math.min(1, s.speed / 4.5) * swell); set(B.wash.f, 550 + 90 * s.speed);
    set(B.wind.g, 0.02 + 0.55 * w * w * gust); set(B.wind.f, 240 + 420 * w * gust);
    set(B.rigging.g, 0.9 * Math.max(0, w - 0.35) ** 1.5 * gust); set(B.rigging.f, 560 + 520 * w * gust);
    set(B.rain.g, 0.13 * s.rain); set(B.hull.g, 0.25 + 0.6 * sea * swell);

    // Timbers work as she rolls, and gulls call by day.
    this.creakIn -= dt * (0.5 + Math.min(3, Math.abs(s.roll) * 22 + sea));
    if (this.creakIn <= 0) { this.creakIn = rand(1.2, 4.5); this.creak(); }
    this.gullIn -= dt;
    if (this.gullIn <= 0) { this.gullIn = rand(7, 24); if (!s.night && s.rain < 0.3) this.gull(); }
  }

  shape(points, out, at = this.ctx.currentTime) { // points: [seconds, level]
    const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, at);
    for (const [d, v] of points) g.gain.exponentialRampToValueAtTime(Math.max(v, 0.0001), at + d);
    g.connect(out);
    return g;
  }
  burst(buf, type, f0, f1, secs, points, out, at = this.ctx.currentTime) {
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter();
    s.buffer = buf; s.loop = true; f.type = type;
    f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + secs);
    s.connect(f).connect(this.shape(points, out, at));
    s.start(at, rand(0, 4)); s.stop(at + secs + 0.1);
  }
  tone(type, f0, f1, secs, points, out, at = this.ctx.currentTime) {
    const o = this.ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + secs);
    o.connect(this.shape(points, out, at)); o.start(at); o.stop(at + secs + 0.05);
  }

  creak() { // wood slipping and sticking: a slow rasp through a wooden box
    const C = this.ctx, t = C.currentTime, d = rand(0.35, 1.1), o = C.createOscillator(), f = C.createBiquadFilter(), v = rand(0.05, 0.16);
    o.type = 'sawtooth'; o.frequency.setValueAtTime(rand(28, 60), t);
    for (let k = 1; k <= 6; k++) o.frequency.linearRampToValueAtTime(rand(30, 95), t + d * k / 6);
    f.type = 'bandpass'; f.Q.value = 7; f.frequency.setValueAtTime(rand(330, 720), t); f.frequency.linearRampToValueAtTime(rand(330, 720), t + d);
    o.connect(f).connect(this.shape([[d * 0.25, v], [d * 0.8, v * 0.6], [d, 0.0001]], this.below, t)); o.start(t); o.stop(t + d + 0.05);
  }
  gull() {
    const t = this.ctx.currentTime, n = 2 + Math.floor(rand(0, 4)), p = rand(0.9, 1.2), v = rand(0.008, 0.028);
    for (let i = 0; i < n; i++) { const at = t + i * rand(0.33, 0.42); this.tone('triangle', 1500 * p, 850 * p, 0.28, [[0.05, v], [0.16, v * 0.7], [0.28, 0.0001]], this.air, at); this.tone('sawtooth', 1480 * p, 860 * p, 0.26, [[0.05, v * 0.25], [0.26, 0.0001]], this.air, at); }
  }
  blow(near) { // a whale's breath, from far off
    if (!this.on) return;
    const v = 0.16 * near;
    this.burst(this.white, 'bandpass', 900, 420, 1.3, [[0.09, v], [0.5, v * 0.45], [1.3, 0.0001]], this.air);
  }
  gun(near = 1) {
    if (!this.on) return;
    const v = 0.55 * near;
    this.burst(this.white, 'lowpass', 3800, 140, 0.5, [[0.004, v], [0.12, v * 0.3], [0.5, 0.0001]], this.air);
    this.burst(this.brown, 'lowpass', 500, 60, 2.4, [[0.01, v * 1.6], [0.5, v * 0.5], [2.4, 0.0001]], this.air);
    this.tone('sine', 92, 30, 0.7, [[0.006, v * 1.5], [0.7, 0.0001]], this.air);
  }
  musket() {
    if (!this.on) return;
    this.burst(this.white, 'bandpass', 2600, 700, 0.16, [[0.002, 0.2], [0.03, 0.06], [0.16, 0.0001]], this.air);
  }
  bell() {
    if (!this.on) return;
    for (const [r, v, d] of [[0.5, 0.05, 3.4], [1, 0.17, 3], [1.19, 0.08, 2.4], [1.5, 0.06, 1.9], [2, 0.1, 1.6], [2.74, 0.05, 0.9], [4.07, 0.03, 0.5]]) this.tone('sine', 620 * r, 619 * r, d, [[0.003, v], [d, 0.0001]], this.air);
  }
  thunder(delay, near) {
    if (!this.on) return;
    const at = this.ctx.currentTime + delay, v = 0.9 * Math.min(1, near);
    if (near > 0.8) this.burst(this.white, 'lowpass', 2600, 200, 0.7, [[0.01, v * 0.4], [0.7, 0.0001]], this.air, at);
    this.burst(this.brown, 'lowpass', 260, 60, 5.5, [[0.08, v], [0.7, v * 0.35], [1.3, v * 0.8], [2.4, v * 0.3], [3.1, v * 0.45], [5.5, 0.0001]], this.air, at);
  }

  // How loud it is now (for the tests).
  level() {
    if (!this.ctx) return 0;
    const d = new Float32Array(this.meter.fftSize); this.meter.getFloatTimeDomainData(d);
    return Math.sqrt(d.reduce((a, x) => a + x * x, 0) / d.length);
  }
}
