/**
 * @file      src/lib/blow.test.ts
 * @for       Menguji klasifikasi gestur tiup dari sampel pointer.
 * @uses      Vitest, src/lib/blow.ts
 * @reason    Gestur tiup harus stabil; salah baca tidak boleh memadamkan lilin.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-17
 */
import { describe, expect, it } from 'vitest'
import type { SwipeSample } from './blow'
import { classifyBlowGesture } from './blow'

const cases: [string, SwipeSample[], boolean][] = [
  ['tanpa sampel', [], false],
  ['satu sampel', [{ x: 10, y: 100, t: 0 }], false],
  [
    'tap pendek',
    [
      { x: 10, y: 100, t: 0 },
      { x: 10, y: 92, t: 90 },
    ],
    false,
  ],
  [
    'geser lambat',
    [
      { x: 10, y: 200, t: 0 },
      { x: 10, y: 150, t: 900 },
    ],
    false,
  ],
  [
    'swipe ke atas cepat',
    [
      { x: 10, y: 220, t: 0 },
      { x: 12, y: 130, t: 280 },
    ],
    true,
  ],
  [
    'geser horizontal',
    [
      { x: 10, y: 120, t: 0 },
      { x: 130, y: 110, t: 280 },
    ],
    false,
  ],
  [
    'geser ke bawah',
    [
      { x: 10, y: 100, t: 0 },
      { x: 10, y: 190, t: 280 },
    ],
    false,
  ],
]

describe('classifyBlowGesture', () => {
  for (const [name, samples, expected] of cases) {
    it(name, () => {
      expect(classifyBlowGesture(samples)).toBe(expected)
    })
  }

  it('durasi nol tidak dianggap tiupan', () => {
    expect(
      classifyBlowGesture([
        { x: 10, y: 200, t: 0 },
        { x: 10, y: 100, t: 0 },
      ]),
    ).toBe(false)
  })
})
