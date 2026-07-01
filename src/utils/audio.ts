// Native Web Audio API synthesizer to avoid external broken URL assets
let audioCtx: AudioContext | null = null;
let ambientInterval: any = null;
let isAmbientPlaying = false;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play a sweet fairy wind-chime note
export const playWindChime = (pitchModifier: number = 1) => {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Create multiple high-frequency oscillators for a lush bell/chime sound
    const frequencies = [523.25, 659.25, 783.99, 987.77, 1174.66].map(f => f * pitchModifier);
    
    frequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      // Bell harmonics
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      
      // Delay each harmonic slightly for chime effect
      const startOffset = idx * 0.04;
      
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.08 / frequencies.length, now + startOffset + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + 1.2);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start(now + startOffset);
      osc.stop(now + startOffset + 1.3);
    });
  } catch (error) {
    console.warn("Audio Context blocked or not supported:", error);
  }
};

// Play a single soft warm ambient chord note
const playWarmNote = (freq: number, duration: number = 3) => {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    
    // Ultra soft lowpass filter for warmth
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(400, now);
    
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.06, now + 0.5);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + duration);
  } catch (e) {
    // Suppress audio blocks
  }
};

// Start playing a gentle soothing looping melody
export const startAmbientLoop = () => {
  if (isAmbientPlaying) return;
  isAmbientPlaying = true;
  
  // Simple beautiful chord progression: Cmaj9 -> Fmaj9 -> Am9 -> G6
  const progressions = [
    [130.81, 164.81, 196.00, 246.94, 293.66], // Cmaj9
    [174.61, 220.00, 261.63, 311.13, 349.23], // Fmaj9
    [110.00, 130.81, 164.81, 196.00, 220.00], // Am9
    [146.83, 196.00, 246.94, 293.66, 329.63], // G6
  ];
  
  let step = 0;
  
  const playStep = () => {
    const chord = progressions[step % progressions.length];
    // Play notes staggered
    chord.forEach((freq, idx) => {
      setTimeout(() => {
        if (isAmbientPlaying) {
          playWarmNote(freq, 4);
        }
      }, idx * 400);
    });
    step++;
  };
  
  playStep();
  ambientInterval = setInterval(playStep, 5000);
};

export const stopAmbientLoop = () => {
  isAmbientPlaying = false;
  if (ambientInterval) {
    clearInterval(ambientInterval);
    ambientInterval = null;
  }
};
