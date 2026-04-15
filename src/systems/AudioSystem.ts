// ============================================
// AUDIO SYSTEM — WebAudio wrapper
// ============================================

export class AudioSystem {
  private ctx: AudioContext | null = null;

  constructor() {
    try {
      this.ctx = new (window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext)();
    } catch {
      console.warn('WebAudio not available');
    }
  }

  resume(): void {
    if (this.ctx?.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(
    freq: number,
    vol: number,
    dur: number,
    type: OscillatorType = 'sine',
  ): void {
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = vol;

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      this.ctx.currentTime + dur,
    );
    osc.stop(this.ctx.currentTime + dur);
  }

  destroy(): void {
    this.ctx?.close();
    this.ctx = null;
  }
}
