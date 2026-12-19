/**
 * @file      src/components/doodle/DoodleTape.tsx
 * @for       Menggambar selotip bergerigi untuk menempelkan bingkai foto.
 * @uses      React, tipe DoodleProps, token warna dari src/index.css
 * @reason    Memberi kesan scrapbook pada tepi bingkai tanpa menutupi foto.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-18
 */
import type { DoodleProps } from './types'

export function DoodleTape({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 100 28"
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
        d="M2 2L98 1L95 6L99 10L96 15L99 20L96 25L2 27L5 21L1 16L5 11L1 7Z"
        fill="currentColor"
        stroke="none"
      />
      <path d="M10 7L90 6M16 21L90 19" stroke="var(--color-ink)" strokeWidth={1} opacity={0.25} />
    </svg>
  )
}
