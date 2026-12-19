/**
 * @file      src/components/doodle/DoodleSeal.tsx
 * @for       Menggambar stempel bundar bergaya sketsa untuk segel surat.
 * @uses      React, tipe DoodleProps
 * @reason    Segel tanggal memakai gambar, bukan font, agar terasa buatan tangan.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-18
 */
import type { DoodleProps } from './types'

export function DoodleSeal({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        className="doodle-line"
        pathLength={1}
        d="M51 5C21 2 4 28 6 53S26 97 53 94S98 74 94 43Q89 8 52 6Z M37 13C-1 26 7 88 50 88S104 13 48 12Z"
      />
      <path
        d="M50 22Q50.6 26.4 55 27Q50.6 27.6 50 32Q49.4 27.6 45 27Q49.4 26.4 50 22Z"
        fill="currentColor"
        stroke="none"
      />
      <path className="doodle-line" pathLength={1} d="M38 71Q52 66 64 70" />
    </svg>
  )
}
