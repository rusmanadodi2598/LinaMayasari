/**
 * @file      src/lib/bands.ts
 * @for       Mengubah data frekuensi audio menjadi level per pita.
 * @uses      TypeScript
 * @reason    Visualizer musik butuh angka per pita tanpa React.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-17
 */

/**
 * Membagi data byte (0-255) menjadi `bands` pita berurutan dan
 * mengembalikan rata-rata tiap pita dinormalisasi ke [0, 1].
 * Pita terakhir mengambil sisa panjang agar tidak ada bin yang terlewat.
 */
export function bandLevels(data: Uint8Array, bands: number): number[] {
  if (bands <= 0) return []

  const out = new Array<number>(bands).fill(0)
  if (data.length === 0) return out

  const base = Math.floor(data.length / bands)
  let start = 0

  for (let band = 0; band < bands; band += 1) {
    const count = band === bands - 1 ? data.length - start : base
    let sum = 0
    for (let i = 0; i < count; i += 1) {
      sum += data[start + i]
    }
    out[band] = sum / (count || 1) / 255
    start += count
  }

  return out
}
