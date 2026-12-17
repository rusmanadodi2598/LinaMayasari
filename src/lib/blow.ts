/**
 * @file      src/lib/blow.ts
 * @for       Menilai apakah sebuah swipe pointer memenuhi ambang meniup lilin.
 * @uses      Tidak ada (logika murni).
 * @reason    Gestur tiup butuh aturan yang stabil agar tak meniup saat hanya digeser.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-17
 */

export type SwipeSample = {
  x: number
  y: number
  t: number
}

export type BlowThresholds = {
  minUpPx: number
  minVelocity: number
  maxDurationMs: number
}

export const BLOW_THRESHOLDS: BlowThresholds = {
  minUpPx: 48,
  minVelocity: 0.15,
  maxDurationMs: 700,
}

export function classifyBlowGesture(
  samples: readonly SwipeSample[],
  thresholds: BlowThresholds = BLOW_THRESHOLDS,
): boolean {
  if (samples.length < 2) return false

  const first = samples[0]
  const last = samples[samples.length - 1]

  const duration = last.t - first.t
  if (duration <= 0 || duration > thresholds.maxDurationMs) return false

  const up = first.y - last.y
  if (up < thresholds.minUpPx) return false
  if (Math.abs(last.x - first.x) > up) return false
  if (up / duration < thresholds.minVelocity) return false

  return true
}
