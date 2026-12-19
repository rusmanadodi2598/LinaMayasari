/**
 * @file      src/lib/tick.ts
 * @for       Mendeteksi satuan hitung mundur yang nilainya berubah antar pembacaan.
 * @uses      tipe Countdown dari src/lib/date.ts
 * @reason    Denyut angka hanya boleh jalan saat nilai berubah, bukan saat halaman pertama dimuat.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-19
 */
import type { Countdown } from './date'

export type CountdownUnit = 'days' | 'hours' | 'minutes' | 'seconds'

export const COUNTDOWN_UNITS: CountdownUnit[] = ['days', 'hours', 'minutes', 'seconds']

/** Satuan yang nilainya berbeda antara pembacaan sebelumnya dan pembacaan sekarang. */
export function changedUnits(prev: Countdown, next: Countdown): Set<CountdownUnit> {
  const changed = new Set<CountdownUnit>()
  for (const unit of COUNTDOWN_UNITS) {
    if (prev[unit] !== next[unit]) changed.add(unit)
  }
  return changed
}
