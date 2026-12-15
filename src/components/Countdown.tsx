/**
 * @file      src/components/Countdown.tsx
 * @for       Menampilkan sisa waktu menuju 31 Desember 2026.
 * @uses      React, src/lib/date.ts
 * @reason    Memberi struktur waktu sebelum surat terbuka.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-06
 */
import type { Countdown as CountdownValue } from '../lib/date'

type Props = {
  value: CountdownValue
}

const UNITS = [
  { key: 'days', label: 'hari' },
  { key: 'hours', label: 'jam' },
  { key: 'minutes', label: 'menit' },
  { key: 'seconds', label: 'detik' },
] as const

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export function Countdown({ value }: Props) {
  const label = `Menghitung mundur ke 31 Desember 2026: ${value.days} hari, ${value.hours} jam, ${value.minutes} menit, ${value.seconds} detik.`

  return (
    <div
      className="flex flex-wrap gap-x-6 gap-y-4 sm:gap-x-10"
      role="timer"
      aria-live="off"
      aria-label={label}
    >
      {UNITS.map((unit) => (
        <div key={unit.key} className="min-w-10">
          <span className="block text-2xl tabular-nums text-ivory sm:text-3xl" aria-hidden="true">
            {pad(value[unit.key])}
          </span>
          <span className="mt-1 block text-xs text-muted" aria-hidden="true">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  )
}
