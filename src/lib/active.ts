/**
 * @file      src/lib/active.ts
 * @for       Memilih indeks foto paling terlihat dari daftar rasio interseksi.
 * @uses      Tidak ada (logika murni).
 * @reason    Drift Ken Burns hanya dijalankan pada satu foto aktif.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-17
 */

export function pickMostVisible(ratios: readonly number[]): number {
  let best = 0
  let bestRatio = -1

  for (let index = 0; index < ratios.length; index += 1) {
    const ratio = ratios[index]
    if (ratio > bestRatio) {
      bestRatio = ratio
      best = index
    }
  }

  return best
}
