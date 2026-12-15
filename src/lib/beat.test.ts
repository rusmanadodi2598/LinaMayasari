/**
 * @file      src/lib/beat.test.ts
 * @for       Menguji perhitungan level beat dari sampel audio.
 * @uses      Vitest, src/lib/beat.ts
 * @reason    Denyut api bergantung pada matematika level yang harus stabil.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-08
 */
import { describe, expect, it } from 'vitest'
import { nextBeatLevel, rmsFromTimeDomain } from './beat'

const rmsCases: [string, number[], number][] = [
  ['tanpa sampel', [], 0],
  ['senyap penuh', [0, 0, 0, 0], 0],
  ['datar setengah', [0.5, 0.5, 0.5, 0.5], 0.5],
  ['penuh', [1, 1, 1, 1], 1],
  ['bolak balik penuh', [1, -1, 1, -1], 1],
]

const levelCases: [string, number, number, number][] = [
  ['senyap dari nol', 0, 0, 0],
  ['serangan keras dari nol', 0, 0.9, 0.65],
  ['meredup saat rms turun', 0.65, 0.3, 0.6398],
  ['kembali ke senyap', 0.5, 0.02, 0.44],
  ['rms ekstrem tetap di batas', 0, 1.5, 0.65],
  ['prev di atas satu ditahan', 2, 0.9, 1],
]

describe('rmsFromTimeDomain', () => {
  it.each(rmsCases)('%s', (_label, samples, expected) => {
    expect(rmsFromTimeDomain(Float32Array.from(samples))).toBeCloseTo(expected, 5)
  })
})

describe('nextBeatLevel', () => {
  it.each(levelCases)('%s', (_label, prev, rms, expected) => {
    expect(nextBeatLevel(prev, rms)).toBeCloseTo(expected, 4)
  })

  it('menahan prev tidak valid di nol', () => {
    expect(nextBeatLevel(Number.NaN, 0.5)).toBeCloseTo(0.65, 4)
  })

  it('memperlakukan rms tidak valid sebagai senyap', () => {
    expect(nextBeatLevel(0.4, Number.NaN)).toBeCloseTo(0.352, 4)
  })

  it('tidak pernah keluar dari rentang nol sampai satu', () => {
    for (const rms of [-1, 0, 0.5, 10]) {
      const value = nextBeatLevel(0, rms)
      expect(value).toBeGreaterThanOrEqual(0)
      expect(value).toBeLessThanOrEqual(1)
    }
  })
})
