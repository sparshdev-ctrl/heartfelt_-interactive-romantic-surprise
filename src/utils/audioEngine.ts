// Romantic Audio Synthesizer Engine using Web Audio API

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private isMuted: boolean = false;
  private volume: number = 0.5;
  private timerId: number | null = null;
  private currentTrackId: string = 's1';
  private listeners: Set<(playing: boolean) => void> = new Set();
  private equalizerListeners: Set<(frequencies: number[]) => void> = new Set();
  private eqInterval: number | null = null;

  // Romantic chord progressions for different melodies
  private chordProgressions: Record<string, number[][]> = {
    romantic: [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 392.00]  // G7
    ],
    serenade: [
      [220.00, 261.63, 329.63, 440.00], // Am
      [174.61, 220.00, 261.63, 349.23], // F
      [261.63, 329.63, 392.00, 523.25], // C
      [196.00, 246.94, 293.66, 392.00]  // G
    ],
    waltz: [
      [174.61, 261.63, 329.63, 440.00], // Fmaj7
      [196.00, 246.94, 329.63, 392.00], // G6
      [220.00, 261.63, 329.63, 493.88], // Am9
      [261.63, 329.63, 392.00, 523.25]  // C
    ],
    starlight: [
      [261.63, 329.63, 392.00, 523.25], // C
      [196.00, 293.66, 349.23, 440.00], // Gsus4
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 349.23]  // F
    ]
  };

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public subscribe(callback: (playing: boolean) => void) {
    this.listeners.add(callback);
    callback(this.isPlaying);
    return () => this.listeners.delete(callback);
  }

  public subscribeEqualizer(callback: (frequencies: number[]) => void) {
    this.equalizerListeners.add(callback);
    return () => this.equalizerListeners.delete(callback);
  }

  private notify() {
    this.listeners.forEach(fn => fn(this.isPlaying));
  }

  private startEqualizerSimulation() {
    if (this.eqInterval) clearInterval(this.eqInterval);
    this.eqInterval = window.setInterval(() => {
      if (this.isPlaying && !this.isMuted) {
        const freqs = Array.from({ length: 12 }, () => Math.floor(Math.random() * 70) + 20);
        this.equalizerListeners.forEach(fn => fn(freqs));
      } else {
        this.equalizerListeners.forEach(fn => fn([10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10]));
      }
    }, 150);
  }

  private playTone(freq: number, duration: number = 2.0) {
    if (!this.ctx || this.isMuted) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Soft sine-triangle hybrid for warm acoustic piano/chime feel
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      const now = this.ctx.currentTime;
      gain.gain.setValueAtTime(0, now);
      // Soft attack
      gain.gain.linearRampToValueAtTime(0.12 * this.volume, now + 0.15);
      // Soft decay and release
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Audio context might be restricted
    }
  }

  public playTrack(trackId: string = 's1', melodyType: string = 'romantic') {
    this.initContext();
    this.currentTrackId = trackId;
    this.isPlaying = true;
    this.notify();
    this.startEqualizerSimulation();

    if (this.timerId) clearInterval(this.timerId);

    const chords = this.chordProgressions[melodyType] || this.chordProgressions.romantic;
    let chordIdx = 0;
    let noteIdx = 0;

    // Arpeggiator loop
    this.timerId = window.setInterval(() => {
      if (!this.isPlaying) return;
      const currentChord = chords[chordIdx];
      const note = currentChord[noteIdx % currentChord.length];
      
      this.playTone(note, 2.5);

      noteIdx++;
      if (noteIdx >= currentChord.length * 2) {
        noteIdx = 0;
        chordIdx = (chordIdx + 1) % chords.length;
      }
    }, 600);
  }

  public pause() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.notify();
  }

  public togglePlay(trackId: string = 's1', melodyType: string = 'romantic') {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.playTrack(trackId, melodyType);
    }
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getCurrentTrackId(): string {
    return this.currentTrackId;
  }
}

export const audioEngine = new RomanticAudioEngine();
