/**
 * @file      src/lib/bands.test.ts
 * @for       Menguji pembagian frekuensi menjadi level pita.
 * @uses      Vitest, src/lib/bands.ts
 * @reason    Level visualizer harus dinormalisasi dan tahan input tepi.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-17
 */
import { describe, expect, it } from 'vitest'
import { bandLevels } from './bands'

describe('bandLevels', () => {
  it('mengembalikan array kosong saat bands <= 0', () => {
    expect(bandLevels(new Uint8Array([1, 2, 3]), 0)).toEqual([])
    expect(bandLevels(new Uint8Array([1, 2, 3]), -2)).toEqual([])
  })

  it('mengembalikan nol saat data kosong', () => {
    expect(bandLevels(new Uint8Array([]), 3)).toEqual([0, 0, 0])
  })

  it('data semua nol menghasilkan semua nol', () => {
    expect(bandLevels(new Uint8Array([0, 0, 0, 0]), 2)).toEqual([0, 0])
  })

  it('data semua maksimum menghasilkan semua satu', () => {
    expect(bandLevels(new Uint8Array([255, 255, 255, 255]), 2)).toEqual([1, 1])
  })

  it('menghitung rata-rata tiap pita', () => {
    const levels = bandLevels(new Uint8Array([255, 0, 0, 0]), 2)
    expect(levels[0]).toBeCloseTo(0.5, 5)
    expect(levels[1]).toBe(0)
  })

  it('pita terakhir mengambil sisa bin', () => {
    const levels = bandLevels(new Uint8Array([100, 100, 100]), 2)
    expect(levels).toHaveLength(2)
    expect(levels[0]).toBeCloseTo(100 / 255, 5)
    expect(levels[1]).toBeCloseTo(100 / 255, 5)
  })

  it('tetap mengembalikan panjang sesuai bands walau data lebih pendek', () => {
    expect(bandLevels(new Uint8Array([255]), 4)).toEqual([0, 0, 0, 1])
  })
})
