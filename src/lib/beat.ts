/**
 * @file      src/lib/beat.ts
 * @for       Menghitung level beat dari sampel audio.
 * @uses      TypeScript
 * @reason    Denyut api perlu angka level yang mulus, tanpa React.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-08
 */

const SILENCE_THRESHOLD = 0.04
const LOUD_CEIL = 0.5
const ATTACK = 0.65
const RELEASE = 0.12

function clamp01(value: number): number {
  if (value <= 0) return 0
  if (value >= 1) return 1
  return value
}

/**
 * Menghitung RMS (root mean square) dari sampel time-domain di rentang [-1, 1].
 */
export function rmsFromTimeDomain(samples: Float32Array): number {
  if (samples.length === 0) return 0

  let sum = 0
  for (let index = 0; index < samples.length; index += 1) {
    sum += samples[index] * samples[index]
  }
  return Math.sqrt(sum / samples.length)
}

/**
 * Menghitung level beat berikutnya dari level sebelumnya dan rms saat ini.
 * Serangan naik cepat, pelepasan turun lambat, nilai selalu di [0, 1].
 */
export function nextBeatLevel(prev: number, rms: number): number {
  const previous = Number.isFinite(prev) ? clamp01(prev) : 0
  const level = Number.isFinite(rms) ? rms : 0

  if (level < SILENCE_THRESHOLD) {
    return clamp01(previous + (0 - previous) * RELEASE)
  }

  const target = clamp01((level - SILENCE_THRESHOLD) / (LOUD_CEIL - SILENCE_THRESHOLD))
  const factor = target > previous ? ATTACK : RELEASE
  return clamp01(previous + (target - previous) * factor)
}
