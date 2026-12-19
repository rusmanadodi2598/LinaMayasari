/**
 * @file      src/components/doodle/DoodleNumber.tsx
 * @for       Menampilkan nomor section tulisan tangan dalam lingkaran doodle.
 * @uses      React, src/components/doodle/types.ts
 * @reason    Nomor section kecil memberi urutan buku sketsa tanpa mengganggu judul.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import type { DoodleProps } from './types'

type Props = DoodleProps & {
  value: string
}

export function DoodleNumber({ value, className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`reveal draw relative grid h-11 w-11 flex-none -rotate-[7deg] place-items-center font-hand text-2xl leading-none font-semibold text-amber ${
        className ?? ''
      }`}
    >
      <svg
        viewBox="0 0 100 100"
        className="pointer-events-none absolute -inset-1 h-[52px] w-[52px]"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className="doodle-line"
          pathLength={1}
          d="M51 5C21 2 4 28 6 53S26 97 53 94S98 74 94 43Q89 8 52 6Z M37 13C-1 26 7 88 50 88S104 13 48 12Z"
        />
      </svg>
      {value}
    </span>
  )
}
