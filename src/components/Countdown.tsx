/**
 * @file      src/components/Countdown.tsx
 * @for       Menampilkan sisa waktu menuju 31 Desember 2026.
 * @uses      React, src/lib/date.ts, src/lib/tick.ts
 * @reason    Memberi struktur waktu sebelum surat terbuka dengan gaya doodle.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-06
 */
import { useEffect, useRef } from 'react'
import type { Countdown as CountdownValue } from '../lib/date'
import { changedUnits } from '../lib/tick'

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
  // Render pertama tidak berdenyut: hanya satuan yang nilainya berubah sejak
  // pembacaan sebelumnya yang mendapat kelas tick.
  const previous = useRef(value)
  const changed = changedUnits(previous.current, value)

  useEffect(() => {
    previous.current = value
  }, [value])

  const label = `Menghitung mundur ke 31 Desember 2026: ${value.days} hari, ${value.hours} jam, ${value.minutes} menit, ${value.seconds} detik.`

  return (
    <div
      className="flex max-w-full flex-wrap items-start gap-x-[clamp(19px,2.65vw,40px)] gap-y-4"
      role="timer"
      aria-live="off"
      aria-label={label}
    >
      {UNITS.map((unit, index) => (
        <div key={unit.key} className="flex items-start">
          {index > 0 ? (
            <span
              aria-hidden="true"
              className="mt-2.5 mr-[clamp(19px,2.65vw,40px)] h-1 w-1 shrink-0 rounded-full bg-amber shadow-[0_9px_0_var(--color-amber)]"
            />
          ) : null}
          <div className="min-w-10">
            <span
              key={value[unit.key]}
              aria-hidden="true"
              className={`${changed.has(unit.key) ? 'countdown-tick ' : ''}block text-[clamp(1.5rem,3vw,1.875rem)] leading-[1.2] [font-weight:560] text-ivory tabular-nums`}
            >
              {pad(value[unit.key])}
            </span>
            <span aria-hidden="true" className="mt-1 block text-sm text-muted">
              {unit.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
