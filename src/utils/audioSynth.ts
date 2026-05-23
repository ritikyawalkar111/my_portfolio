class AudioSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneNodes: { osc1: OscillatorNode; osc2: OscillatorNode; filter: BiquadFilterNode; lfo: OscillatorNode; gain: GainNode } | null = null;
  private isMuted: boolean = true;
  private isDronePlaying: boolean = false;

  constructor() {
    // Audio Context is initialized lazily upon first user interaction due to browser autoplay policies
  }

  private init() {
    if (this.ctx) return;
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtxClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.25, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    } catch (e) {
      console.warn("Web Audio API is not supported in this browser:", e);
    }
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
    this.init();
    if (this.ctx && this.masterGain) {
      // Resume context if suspended
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const targetGain = muted ? 0 : 0.25;
      this.masterGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.1);
    }
  }

  public getMuteState(): boolean {
    return this.isMuted;
  }

  public playClick() {
    this.init();
    if (!this.ctx || this.isMuted || this.ctx.state === 'suspended') return;

    const time = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1200, time);
    osc.frequency.exponentialRampToValueAtTime(100, time + 0.08);

    gain.gain.setValueAtTime(0.3, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.08);

    osc.connect(gain);
    gain.connect(this.masterGain!);

    osc.start(time);
    osc.stop(time + 0.08);
  }

  public playHover() {
    this.init();
    if (!this.ctx || this.isMuted || this.ctx.state === 'suspended') return;

    const time = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(250, time);
    osc.frequency.exponentialRampToValueAtTime(800, time + 0.15);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, time);

    gain.gain.setValueAtTime(0.12, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.15);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain!);

    osc.start(time);
    osc.stop(time + 0.15);
  }

  public playGlitch() {
    this.init();
    if (!this.ctx || this.isMuted || this.ctx.state === 'suspended') return;

    const time = this.ctx.currentTime;
    const now = time;

    // Glitch consists of 3 rapid clicks with varying frequencies
    const click = (delay: number, freq: number, type: OscillatorType = 'square') => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);
      
      gain.gain.setValueAtTime(0.15, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.01, now + delay + 0.04);

      osc.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(now + delay);
      osc.stop(now + delay + 0.04);
    };

    click(0, 1500, 'sawtooth');
    click(0.05, 300, 'square');
    click(0.1, 900, 'triangle');
  }

  public playSuccess() {
    this.init();
    if (!this.ctx || this.isMuted || this.ctx.state === 'suspended') return;

    const time = this.ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5 major arpeggio

    notes.forEach((freq, index) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time + index * 0.08);

      gain.gain.setValueAtTime(0, time + index * 0.08);
      gain.gain.linearRampToValueAtTime(0.2, time + index * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.005, time + index * 0.08 + 0.3);

      osc.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(time + index * 0.08);
      osc.stop(time + index * 0.08 + 0.3);
    });
  }

  public playAccessGranted() {
    this.init();
    if (!this.ctx || this.isMuted || this.ctx.state === 'suspended') return;

    const time = this.ctx.currentTime;
    const notes = [349.23, 440.00, 523.25, 659.25, 880.00]; // F4, A4, C5, E5, A5 futuristic minor arpeggio

    notes.forEach((freq, index) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time + index * 0.06);

      gain.gain.setValueAtTime(0, time + index * 0.06);
      gain.gain.linearRampToValueAtTime(0.25, time + index * 0.06 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, time + index * 0.06 + 0.4);

      osc.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(time + index * 0.06);
      osc.stop(time + index * 0.06 + 0.4);
    });
  }

  public playBoot() {
    this.init();
    if (!this.ctx || this.isMuted || this.ctx.state === 'suspended') return;

    const time = this.ctx.currentTime;
    
    // Sub bass drop
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.frequency.setValueAtTime(90, time);
    subOsc.frequency.exponentialRampToValueAtTime(40, time + 2.0);
    subGain.gain.setValueAtTime(0.4, time);
    subGain.gain.exponentialRampToValueAtTime(0.001, time + 2.0);
    subOsc.connect(subGain);
    subGain.connect(this.masterGain!);
    subOsc.start(time);
    subOsc.stop(time + 2.0);

    // Chime
    const chimeOsc = this.ctx.createOscillator();
    const chimeGain = this.ctx.createGain();
    chimeOsc.type = 'triangle';
    chimeOsc.frequency.setValueAtTime(440, time + 0.2);
    chimeOsc.frequency.setValueAtTime(880, time + 0.4);
    chimeOsc.frequency.setValueAtTime(1760, time + 0.6);
    chimeOsc.frequency.exponentialRampToValueAtTime(2200, time + 1.2);
    chimeGain.gain.setValueAtTime(0, time);
    chimeGain.gain.linearRampToValueAtTime(0.25, time + 0.4);
    chimeGain.gain.exponentialRampToValueAtTime(0.001, time + 1.6);
    chimeOsc.connect(chimeGain);
    chimeGain.connect(this.masterGain!);
    chimeOsc.start(time);
    chimeOsc.stop(time + 1.6);
  }

  public startAmbientDrone() {
    this.init();
    if (!this.ctx || this.isDronePlaying) return;

    try {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();

      // Deep Server Sub-Hums (50Hz and 50.5Hz for a phasing beat frequency)
      osc1.type = 'sawtooth';
      osc1.frequency.value = 50;

      osc2.type = 'triangle';
      osc2.frequency.value = 50.5;

      // Low Pass filter for standard analog-feel server rumblings
      filter.type = 'lowpass';
      filter.frequency.value = 180;
      filter.Q.value = 4;

      // Immersive Phasing Tremolo via LFO
      lfo.frequency.value = 0.2; // Slow cycle (once every 5 seconds)
      lfoGain.gain.value = 40; // Oscillation amplitude

      gain.gain.value = 0.08; // Very subtle backing volume

      // Connections
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency); // Modulates filter cutoff freq programmatically!
      
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain!);

      // Start nodes
      const time = this.ctx.currentTime;
      lfo.start(time);
      osc1.start(time);
      osc2.start(time);

      this.droneNodes = { osc1, osc2, filter, lfo, gain };
      this.isDronePlaying = true;
    } catch (e) {
      console.warn("Could not start ambient drone:", e);
    }
  }

  public stopAmbientDrone() {
    if (!this.ctx || !this.isDronePlaying || !this.droneNodes) return;
    try {
      const time = this.ctx.currentTime;
      this.droneNodes.gain.gain.setTargetAtTime(0, time, 0.5);
      
      const nodes = this.droneNodes;
      setTimeout(() => {
        try {
          nodes.osc1.stop();
          nodes.osc2.stop();
          nodes.lfo.stop();
        } catch (err) {}
      }, 2000);

      this.droneNodes = null;
      this.isDronePlaying = false;
    } catch (e) {
      console.warn("Could not stop ambient drone cleanly:", e);
    }
  }
}

export const audioSynth = new AudioSynth();
