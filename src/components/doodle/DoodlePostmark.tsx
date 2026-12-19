/**
 * @file      src/components/doodle/DoodlePostmark.tsx
 * @for       Menggambar cap pos bundar untuk sudut surat.
 * @uses      React, React (useId), src/components/doodle/types.ts
 * @reason    Cap pos bergaya pena dengan tanggal dan jam kartu tanpa mengarang nama kota.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import { useId } from 'react'
import type { DoodleProps } from './types'

const TOP_TEXT = 'KARTU ULANG TAHUN'
const BOTTOM_TEXT = '31 · 12 · 2026'
const TIME_TEXT = '00.00'
const ZONE_TEXT = 'WIB'

export function DoodlePostmark({ className }: DoodleProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `${id}-top`
  const bottomId = `${id}-bottom`

  return (
    <svg
      viewBox="0 0 170 170"
      className={`pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
    >
      <defs>
        <path id={topId} d="M28 85a57 57 0 0 1 114 0" />
        <path id={bottomId} d="M24 85a61 61 0 0 0 122 0" />
      </defs>
      <circle cx="85" cy="85" r="66" />
      <circle cx="85" cy="85" r="58" strokeDasharray="3 5" strokeWidth={1.6} />
      <circle cx="85" cy="85" r="40" />
      <text
        fontFamily="var(--font-sans)"
        fontSize="10.5"
        fontWeight="600"
        letterSpacing="1.1"
        fill="currentColor"
        stroke="none"
      >
        <textPath href={`#${topId}`} startOffset="50%" textAnchor="middle">
          {TOP_TEXT}
        </textPath>
      </text>
      <text
        fontFamily="var(--font-sans)"
        fontSize="11"
        letterSpacing="1.2"
        fill="currentColor"
        stroke="none"
      >
        <textPath href={`#${bottomId}`} startOffset="50%" textAnchor="middle">
          {BOTTOM_TEXT}
        </textPath>
      </text>
      <text
        x="85"
        y="80"
        textAnchor="middle"
        fontFamily="var(--font-hand)"
        fontSize="26"
        fill="currentColor"
        stroke="none"
      >
        {TIME_TEXT}
      </text>
      <text
        x="85"
        y="102"
        textAnchor="middle"
        fontFamily="var(--font-sans)"
        fontSize="12"
        letterSpacing="2"
        fill="currentColor"
        stroke="none"
      >
        {ZONE_TEXT}
      </text>
      <path d="M52 118c8 6 18 6 26 0" strokeWidth={2} />
    </svg>
  )
}
