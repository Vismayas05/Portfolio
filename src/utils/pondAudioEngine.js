/**
 * PondAudioEngine
 * Synthesizes a serene, continuous underwater ambient music score using native Web Audio API.
 * Zero external MP3/CDN dependencies — works cleanly offline and in production.
 *
 * Layers:
 *  1. Lush evolving ambient pad chords (warm filtered sine + triangle harmonics)
 *  2. Delicate pentatonic water-drop crystal chimes with stereo delay echo
 *  3. Subtle low-pass filtered underwater current wash
 */

const CHORD_PROGRESSIONS = [
  [164.81, 207.65, 246.94, 311.13], // E3, G#3, B3, D#4 (Emaj7)
  [138.59, 207.65, 246.94, 329.63], // C#3, G#3, B3, E4 (C#m7)
  [110.00, 164.81, 207.65, 277.18], // A2, E3, G#3, C#4 (Amaj7)
  [123.47, 185.00, 246.94, 277.18], // B2, F#3, B3, C#4 (Bsus2)
];

const CHIME_SCALE = [
  329.63, // E4
  369.99, // F#4
  415.30, // G#4
  493.88, // B4
  554.37, // C#5
  659.25, // E5
  739.99, // F#5
];

class PondAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.padFilter = null;
    this.delayNode = null;
    this.padOscs = [];
    this.noiseSource = null;
    this.chordTimer = null;
    this.chimeTimer = null;
    this.chordIdx = 0;
    this.playing = false;
    this.userMuted = false;
  }

  _initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();

    // Master volume envelope
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;
    this.masterGain.connect(this.ctx.destination);

    // Warm low-pass filter controlled by pond depth
    this.padFilter = this.ctx.createBiquadFilter();
    this.padFilter.type = 'lowpass';
    this.padFilter.frequency.value = 620;
    this.padFilter.Q.value = 0.8;
    this.padFilter.connect(this.masterGain);

    // Stereo-feel echo delay bus for chimes & pads
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayNode.delayTime.value = 0.44;

    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.36;

    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 1400;

    this.delayNode.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(this.delayNode);
    delayFilter.connect(this.masterGain);
  }

  _startPadVoice() {
    if (!this.ctx || !this.padFilter) return;
    this._stopPadVoice();

    const notes = CHORD_PROGRESSIONS[this.chordIdx];
    const now = this.ctx.currentTime;

    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();

      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.value = (i - 1.5) * 4.5; // gentle organic warmth

      subGain.gain.setValueAtTime(0.0001, now);
      subGain.gain.exponentialRampToValueAtTime(i === 0 ? 0.14 : 0.08, now + 2.4);

      osc.connect(subGain);
      subGain.connect(this.padFilter);
      subGain.connect(this.delayNode);
      osc.start(now);

      this.padOscs.push({ osc, gain: subGain });
    });

    // Morph chord smoothly every 8 seconds
    this.chordTimer = setInterval(() => {
      if (!this.ctx || !this.playing) return;
      this.chordIdx = (this.chordIdx + 1) % CHORD_PROGRESSIONS.length;
      const nextNotes = CHORD_PROGRESSIONS[this.chordIdx];
      const t = this.ctx.currentTime;
      this.padOscs.forEach((voice, idx) => {
        if (nextNotes[idx]) {
          voice.osc.frequency.exponentialRampToValueAtTime(nextNotes[idx], t + 3.2);
        }
      });
    }, 8000);
  }

  _stopPadVoice() {
    if (this.chordTimer) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.padOscs.forEach(({ osc, gain }) => {
      try {
        gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
        osc.stop(now + 0.65);
      } catch {
        // ignore stopped oscillator
      }
    });
    this.padOscs = [];
  }

  _startWaterWash() {
    if (!this.ctx || this.noiseSource) return;
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Pink-ish smooth noise
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2) * 0.25;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 320;
    filter.Q.value = 0.7;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.065;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start();

    this.noiseSource = src;
  }

  _stopWaterWash() {
    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
      } catch {
        // ignore
      }
      this.noiseSource = null;
    }
  }

  _scheduleChimes() {
    const triggerNext = () => {
      if (!this.playing || !this.ctx) return;
      const freq = CHIME_SCALE[Math.floor(Math.random() * CHIME_SCALE.length)];
      this.playChimeNote(freq, 0.065, 2.8);
      const nextDelay = 2200 + Math.random() * 2400;
      this.chimeTimer = setTimeout(triggerNext, nextDelay);
    };
    this.chimeTimer = setTimeout(triggerNext, 900);
  }

  playChimeNote(freq = 554.37, peakGain = 0.075, duration = 2.4) {
    if (!this.ctx || !this.playing) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const oscHarmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    oscHarmonic.type = 'sine';
    oscHarmonic.frequency.setValueAtTime(freq * 2, now);

    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.18;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(peakGain, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    oscHarmonic.connect(harmGain);
    harmGain.connect(env);

    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc.start(now);
    oscHarmonic.start(now);
    osc.stop(now + duration + 0.05);
    oscHarmonic.stop(now + duration + 0.05);
  }

  playRippleChime() {
    if (!this.playing) return;
    const note = CHIME_SCALE[Math.floor(Math.random() * 4) + 2];
    this.playChimeNote(note, 0.08, 1.9);
  }

  setDepth(scrollProgress) {
    if (!this.ctx || !this.padFilter || !this.playing) return;
    // Deeper water -> warmer gentle filter; sunlit surface -> brighter crystal tone
    const p = Math.max(0, Math.min(1, scrollProgress));
    const cutoff = 740 - Math.sin(p * Math.PI) * 320;
    this.padFilter.frequency.setTargetAtTime(cutoff, this.ctx.currentTime, 0.3);
  }

  async start(isAutoGesture = false) {
    if (isAutoGesture && this.userMuted) return false;
    this._initContext();
    if (!this.ctx) return false;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.playing) return true;
    this.playing = true;
    this.userMuted = false;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.32, now + 1.6);

    this._startPadVoice();
    this._startWaterWash();
    this._scheduleChimes();
    return true;
  }

  stop(explicitMute = true) {
    if (explicitMute) this.userMuted = true;
    this.playing = false;

    if (this.chimeTimer) {
      clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    }

    setTimeout(() => {
      if (!this.playing) {
        this._stopPadVoice();
        this._stopWaterWash();
      }
    }, 600);
  }

  async toggle() {
    if (this.playing) {
      this.stop(true);
      return false;
    }
    return await this.start(false);
  }

  isPlaying() {
    return this.playing;
  }
}

export const pondAudio = new PondAudioEngine();
