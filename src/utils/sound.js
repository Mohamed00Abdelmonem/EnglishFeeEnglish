let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.14, type = 'sine', volume = 0.12, delay = 0) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = ctx.currentTime + delay;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  } catch {
    // Ignore audio context restrictions
  }
}

export function playCorrectSound(muted = false) {
  if (muted) return;
  playTone(523.25, 0.11, 'triangle', 0.12, 0);
  playTone(659.25, 0.16, 'triangle', 0.13, 0.08);
}

export function playWrongSound(muted = false) {
  if (muted) return;
  playTone(220, 0.16, 'sawtooth', 0.08, 0);
  playTone(185, 0.2, 'sawtooth', 0.08, 0.1);
}

export function playSuccessSound(muted = false) {
  if (muted) return;
  playTone(523.25, 0.1, 'triangle', 0.12, 0);
  playTone(659.25, 0.1, 'triangle', 0.12, 0.08);
  playTone(783.99, 0.14, 'triangle', 0.13, 0.16);
  playTone(1046.5, 0.24, 'triangle', 0.14, 0.25);
}

export function playTickSound(muted = false) {
  if (muted) return;
  playTone(880, 0.04, 'sine', 0.05, 0);
}

/**
 * Generates a short playable WAV data URL as fallback when microphone
 * permissions are unavailable so the student can still test audio playback.
 */
export function createSimulatedVoiceBlobUrl(durationSeconds = 3) {
  const sampleRate = 8000;
  const numSamples = sampleRate * Math.max(1, Math.min(durationSeconds, 6));
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  for (let i = 0; i < numSamples; i += 1) {
    const t = i / sampleRate;
    const envelope = Math.sin(Math.PI * (i / numSamples)) * (0.5 + 0.5 * Math.sin(t * 9));
    const tone = Math.sin(2 * Math.PI * (240 + 40 * Math.sin(t * 4)) * t);
    const sample = Math.max(-1, Math.min(1, tone * envelope * 0.25));
    view.setInt16(44 + i * 2, sample * 32767, true);
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}
