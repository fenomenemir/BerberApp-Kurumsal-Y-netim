/**
 * Procedural Sound Engine & Speech Synthesizer for "@cakalzekai" Series
 * Built with Web Audio API for zero-dependency reliability in all browsers,
 * iframes, and MediaRecorder video exports.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.85;
  private streetGain: GainNode | null = null;
  private isStreetPlaying: boolean = false;
  private masterGain: GainNode | null = null;
  private recordDestination: MediaStreamAudioDestinationNode | null = null;
  private activeVoices: SpeechSynthesisUtterance[] = [];

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getAudioContext(): AudioContext | null {
    this.initContext();
    return this.ctx;
  }

  public startRecordingStream(): MediaStream | null {
    this.initContext();
    if (!this.ctx || !this.masterGain) return null;
    if (!this.recordDestination) {
      this.recordDestination = this.ctx.createMediaStreamDestination();
      this.masterGain.connect(this.recordDestination);
    }
    return this.recordDestination.stream;
  }

  public stopRecordingStream() {
    if (this.recordDestination && this.masterGain) {
      try {
        this.masterGain.disconnect(this.recordDestination);
      } catch {}
      this.recordDestination = null;
    }
  }

  private connectToOutput(node: AudioNode) {
    this.initContext();
    if (this.masterGain) {
      node.connect(this.masterGain);
    } else if (this.ctx) {
      node.connect(this.ctx.destination);
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    if (this.streetGain && this.ctx) {
      this.streetGain.gain.setValueAtTime(muted ? 0 : 0.08 * this.volume, this.ctx.currentTime);
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  /**
   * Procedural scissor snip: fast metallic scrape + high-pass air snip
   */
  public playScissorSnip() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const dur = 0.08;

    const bufferSize = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(3200, t);
    filter.Q.setValueAtTime(3, t);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.35 * this.volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

    noise.connect(filter);
    filter.connect(gain);
    this.connectToOutput(gain);

    noise.start(t);
    noise.stop(t + dur);

    // Resonant metallic 'ping' of blade contact
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(4200, t);
    osc.frequency.exponentialRampToValueAtTime(1800, t + dur);

    oscGain.gain.setValueAtTime(0.18 * this.volume, t);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t + dur);

    osc.connect(oscGain);
    this.connectToOutput(oscGain);

    osc.start(t);
    osc.stop(t + dur);
  }

  /**
   * Barber Neck Duster brush sweep ("şırk şırk")
   */
  public playBrushDust() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const dur = 0.16;

    const bufferSize = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(1600, t);
    bandpass.Q.setValueAtTime(1.8, t);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.22 * this.volume, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + dur);

    noise.connect(bandpass);
    bandpass.connect(gain);
    this.connectToOutput(gain);

    noise.start(t);
    noise.stop(t + dur);
  }

  /**
   * Dramatic Comic Shock Sting (The 10-minute buzzcut reveal)
   */
  public playShockSting() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const freqs = [220, 233, 440, 466, 880];

    freqs.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.9, t + 0.9);

      gain.gain.setValueAtTime(0.1 * this.volume, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);

      osc.connect(gain);
      this.connectToOutput(gain);

      osc.start(t);
      osc.stop(t + 1.2);
    });
  }

  /**
   * Scene transition whoosh
   */
  public playTransitionWhoosh() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const dur = 0.55;

    const bufferSize = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(150, t);
    filter.frequency.exponentialRampToValueAtTime(3200, t + 0.25);
    filter.frequency.exponentialRampToValueAtTime(100, t + dur);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, t);
    gain.gain.linearRampToValueAtTime(0.3 * this.volume, t + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

    noise.connect(filter);
    filter.connect(gain);
    this.connectToOutput(gain);

    noise.start(t);
    noise.stop(t + dur);
  }

  /**
   * Micro eye twitch "tick"
   */
  public playTwitchTick() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, t);
    osc.frequency.exponentialRampToValueAtTime(400, t + 0.05);

    gain.gain.setValueAtTime(0.15 * this.volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

    osc.connect(gain);
    this.connectToOutput(gain);

    osc.start(t);
    osc.stop(t + 0.06);
  }

  /**
   * Freezing Air Conditioner (Klima) blowing cold frosty wind
   */
  public playACWind() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const dur = 1.2;

    const bufferSize = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(800, t);
    bandpass.frequency.linearRampToValueAtTime(1200, t + 0.5);
    bandpass.frequency.linearRampToValueAtTime(700, t + dur);
    bandpass.Q.setValueAtTime(2.5, t);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.02, t);
    gain.gain.linearRampToValueAtTime(0.28 * this.volume, t + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.01, t + dur);

    noise.connect(bandpass);
    bandpass.connect(gain);
    this.connectToOutput(gain);

    noise.start(t);
    noise.stop(t + dur);
  }

  /**
   * Cold shivering teeth chattering ("b-b-b-brrrr!")
   */
  public playTeethChatter() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const clicks = 8;
    for (let i = 0; i < clicks; i++) {
      const clickTime = t + i * 0.06;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1600 + (Math.random() * 300 - 150), clickTime);

      gain.gain.setValueAtTime(0.12 * this.volume, clickTime);
      gain.gain.exponentialRampToValueAtTime(0.001, clickTime + 0.03);

      osc.connect(gain);
      this.connectToOutput(gain);

      osc.start(clickTime);
      osc.stop(clickTime + 0.03);
    }
  }

  /**
   * Sweating Heatwave Drone + Vantilatör/Fan Hum (42°C Zekai)
   */
  public playSweatHeatDrone() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const dur = 1.0;

    // Fan hum
    const fanOsc = this.ctx.createOscillator();
    const fanGain = this.ctx.createGain();
    fanOsc.type = 'sawtooth';
    fanOsc.frequency.setValueAtTime(75, t);

    fanGain.gain.setValueAtTime(0.12 * this.volume, t);
    fanGain.gain.exponentialRampToValueAtTime(0.01, t + dur);

    fanOsc.connect(fanGain);
    this.connectToOutput(fanGain);
    fanOsc.start(t);
    fanOsc.stop(t + dur);
  }

  /**
   * Chaotic Traffic Car Horns ("DÜÜÜT BİİİP!")
   */
  public playCarHorn() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const freqs = [380, 475];
    freqs.forEach((freq) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.18 * this.volume, t);
      gain.gain.setValueAtTime(0.18 * this.volume, t + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);

      osc.connect(gain);
      this.connectToOutput(gain);
      osc.start(t);
      osc.stop(t + 0.35);
    });
  }

  /**
   * Motorcycle Engine Throttle Rumble
   */
  public playMotorcycleRev() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(110, t);
    osc.frequency.linearRampToValueAtTime(280, t + 0.25);
    osc.frequency.exponentialRampToValueAtTime(130, t + 0.6);

    gain.gain.setValueAtTime(0.2 * this.volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);

    osc.connect(gain);
    this.connectToOutput(gain);
    osc.start(t);
    osc.stop(t + 0.65);
  }

  /**
   * Anime Angry Steam Puff sound ("Hsssss / Pffff!")
   */
  public playSteamPuff() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const dur = 0.35;
    const bufferSize = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(2500, t);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.25 * this.volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

    noise.connect(filter);
    filter.connect(gain);
    this.connectToOutput(gain);

    noise.start(t);
    noise.stop(t + dur);
  }

  /**
   * WhatsApp Notification Chime ("Ping!")
   */
  public playWhatsappChime() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    [1046, 1318].forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + idx * 0.08);

      gain.gain.setValueAtTime(0.14 * this.volume, t + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.08 + 0.2);

      osc.connect(gain);
      this.connectToOutput(gain);
      osc.start(t + idx * 0.08);
      osc.stop(t + idx * 0.08 + 0.2);
    });
  }

  /**
   * Outro Comedy Fanfare Jingle ("Dı-dı-dı-dı-dıt!")
   */
  public playOutroJingle() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    const t = this.ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + idx * 0.09);

      gain.gain.setValueAtTime(0.18 * this.volume, t + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.09 + 0.25);

      osc.connect(gain);
      this.connectToOutput(gain);
      osc.start(t + idx * 0.09);
      osc.stop(t + idx * 0.09 + 0.25);
    });
  }

  /**
   * Heatwave street ambience: gentle cicadas and sunny summer warmth drone
   */
  public startStreetAmbience() {
    if (this.isStreetPlaying) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      this.streetGain = this.ctx.createGain();
      this.streetGain.gain.setValueAtTime(this.isMuted ? 0 : 0.08 * this.volume, this.ctx.currentTime);

      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, this.ctx.currentTime);

      const cicadaOsc = this.ctx.createOscillator();
      cicadaOsc.type = 'sawtooth';
      cicadaOsc.frequency.setValueAtTime(4800, this.ctx.currentTime);

      const cicadaGain = this.ctx.createGain();
      cicadaGain.gain.setValueAtTime(0.03, this.ctx.currentTime);

      const lfo = this.ctx.createOscillator();
      lfo.frequency.setValueAtTime(3.5, this.ctx.currentTime);
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(0.015, this.ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(cicadaGain.gain);

      osc.connect(this.streetGain);
      cicadaOsc.connect(cicadaGain);
      cicadaGain.connect(this.streetGain);
      this.connectToOutput(this.streetGain);

      osc.start();
      cicadaOsc.start();
      lfo.start();
      this.isStreetPlaying = true;
    } catch {}
  }

  public stopStreetAmbience() {
    if (this.streetGain && this.ctx) {
      try {
        this.streetGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
      } catch {}
    }
    this.isStreetPlaying = false;
  }

  /**
   * Procedural Vocal Formant Speech Synthesizer for Turkish Voice Acting
   * Generates character speech audio directly inside the Web Audio API graph
   * so it is 100% audible in iframes and 100% recorded in video exports.
   */
  public playFormantVoice(character: 'Zekai' | 'Berber' | 'Kiz' | 'DisSes', text: string) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const syllables = Math.max(3, Math.min(14, Math.floor(text.length / 3.2)));
    const syllableDur = 0.11;

    let basePitch = 155; // Zekai
    let pitchMod = 15;
    if (character === 'Kiz') {
      basePitch = 280; // High melodious female
      pitchMod = 35;
    } else if (character === 'Berber') {
      basePitch = 105; // Deep male barber
      pitchMod = 10;
    }

    for (let i = 0; i < syllables; i++) {
      const sylTime = t + i * syllableDur;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = character === 'Kiz' ? 'sine' : 'sawtooth';

      // Pitch intonation curve
      const pitchOffset = Math.sin((i / syllables) * Math.PI) * pitchMod;
      const f0 = basePitch + pitchOffset + (Math.random() * 10 - 5);
      osc.frequency.setValueAtTime(f0, sylTime);

      // Formant filtering (vowel characteristics)
      filter.type = 'bandpass';
      const formants = character === 'Kiz' ? [800, 1400, 2200] : [500, 1100, 1800];
      const formantFreq = formants[i % formants.length];
      filter.frequency.setValueAtTime(formantFreq, sylTime);
      filter.Q.setValueAtTime(3.5, sylTime);

      gain.gain.setValueAtTime(0.01, sylTime);
      gain.gain.linearRampToValueAtTime(0.22 * this.volume, sylTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, sylTime + syllableDur * 0.95);

      osc.connect(filter);
      filter.connect(gain);
      this.connectToOutput(gain);

      osc.start(sylTime);
      osc.stop(sylTime + syllableDur);
    }
  }

  /**
   * Master speech line caller: Plays procedural formant audio (for video recording & guaranteed audio)
   * AND invokes SpeechSynthesis for real Turkish browser voices simultaneously.
   */
  public speakLine(
    character: 'Zekai' | 'Berber' | 'Kiz' | 'DisSes',
    text: string,
    onStart?: () => void,
    onEnd?: () => void,
    onBoundary?: (charIndex: number) => void
  ) {
    if (this.isMuted) return;

    // 1. ALWAYS play procedural formant audio through Web Audio API
    // (This guarantees it is heard in iframes and recorded in exported MP4/WebM videos!)
    this.playFormantVoice(character, text);

    // 2. Also invoke window.speechSynthesis if supported & available
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'tr-TR';

        const voices = window.speechSynthesis.getVoices();
        const trVoices = voices.filter((v) => v.lang.startsWith('tr'));

        if (character === 'Kiz') {
          const femaleVoice = trVoices.find(
            (v) =>
              v.name.toLowerCase().includes('female') ||
              v.name.toLowerCase().includes('yelda') ||
              v.name.toLowerCase().includes('seda')
          );
          if (femaleVoice) utterance.voice = femaleVoice;
          utterance.pitch = 1.38;
          utterance.rate = 1.05;
        } else if (character === 'Zekai') {
          const maleVoice = trVoices.find((v) => !v.name.toLowerCase().includes('female'));
          if (maleVoice) utterance.voice = maleVoice;
          utterance.pitch = 1.15;
          utterance.rate = 1.0;
        } else if (character === 'Berber') {
          utterance.pitch = 0.88;
          utterance.rate = 0.95;
        }

        utterance.volume = this.volume;
        if (onStart) utterance.onstart = onStart;
        if (onEnd) utterance.onend = onEnd;
        if (onBoundary) utterance.onboundary = (e) => onBoundary(e.charIndex);

        this.activeVoices.push(utterance);
        window.speechSynthesis.speak(utterance);
      } catch {
        if (onStart) onStart();
        setTimeout(() => {
          if (onEnd) onEnd();
        }, 1500);
      }
    } else {
      if (onStart) onStart();
      setTimeout(() => {
        if (onEnd) onEnd();
      }, 1500);
    }
  }

  public cancelSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
      this.activeVoices = [];
    }
  }
}

export const soundEngine = new SoundEngine();
