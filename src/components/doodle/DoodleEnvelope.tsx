/**
 * @file      src/components/doodle/DoodleEnvelope.tsx
 * @for       Menggambar amplop kecil bergaya sketsa.
 * @uses      React, tipe DoodleProps, token warna dari src/index.css
 * @reason    Penanda lokasi pesan di sampul dan bagian balasan.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-18
 */
import type { DoodleProps } from './types'

export function DoodleEnvelope({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 52 42"
      className={`pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="envelope-body" transform="rotate(-10 25 21)">
        <path
          className="doodle-line"
          pathLength={1}
          d="M5 9Q19 7 46 9L45 35Q34 34 5 35Z M6 10L25 25L45 10M6 34L19 21M44 34L31 21"
        />
        <path
          className="envelope-heart text-amber"
          d="M25 28Q15 20 21 18Q23 17 25 20Q30 15 31 20Q32 23 25 28Z"
          fill="currentColor"
          stroke="none"
        />
      </g>
    </svg>
  )
}
