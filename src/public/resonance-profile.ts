export const soundFloor = .009;

export function collectResonance() {
  let samples = 0;
  let sum = 0;
  let low = 0;
  let high = 0;
  let fluctuation = 0;
  let previous: number | undefined;
  let smoothed = 0;
  let heard = false;
  return (rms: number, spectrum: Uint8Array, seconds: number): number[] | undefined => {
    if (rms > soundFloor) heard = true;
    if (!heard) return;
    const level = Math.min(1, rms / (rms + .08));
    smoothed += (level - smoothed) * (1 - Math.exp(-seconds / .085));
    if (previous !== undefined) fluctuation += Math.abs(smoothed - previous);
    previous = smoothed;
    if (rms > soundFloor) {
      samples++;
      sum += level;
      const start = Math.min(spectrum.length, 2);
      const split = Math.min(spectrum.length, 12);
      const upper = Math.min(spectrum.length, 64);
      for (let i = start; i < split; i++) low += spectrum[i]! / (255 * (split - start));
      for (let i = split; i < upper; i++) high += spectrum[i]! / (255 * (upper - split));
    }
    if (!samples) return;
    return [sum / samples, low / samples, high / samples, Math.min(1, fluctuation * 3 / Math.max(12, samples) ** .65)];
  };
}
