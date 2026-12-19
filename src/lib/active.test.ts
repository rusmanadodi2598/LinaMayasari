/**
 * @file      src/lib/active.test.ts
 * @for       Menguji pemilihan foto paling terlihat dari rasio interseksi.
 * @uses      Vitest, src/lib/active.ts
 * @reason    Drift hanya boleh hidup di satu foto aktif; pilihan indeks harus stabil.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-17
 */
import { describe, expect, it } from 'vitest'
import { pickMostVisible } from './active'

const cases: [string, number[], number][] = [
  ['tanpa rasio', [], 0],
  ['semua nol', [0, 0, 0], 0],
  ['tengah paling terlihat', [0.2, 0.9, 0.4], 1],
  ['seri pakai indeks terkecil', [0.8, 0.8, 0.1], 0],
  ['terakhir paling terlihat', [0, 0, 0.5], 2],
]

describe('pickMostVisible', () => {
  for (const [name, ratios, expected] of cases) {
    it(name, () => {
      expect(pickMostVisible(ratios)).toBe(expected)
    })
  }
})
