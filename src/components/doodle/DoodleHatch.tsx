/**
 * @file      src/components/doodle/DoodleHatch.tsx
 * @for       Menggambar patch arsir hatching diagonal.
 * @uses      React, React (useId), src/components/doodle/types.ts
 * @reason    Arsir memberi bayangan sketsa tanpa menambah beban visual pada teks.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import { useId } from 'react'
import type { DoodleProps } from './types'

type Props = DoodleProps & {
  tone?: 'amber' | 'ivory'
}

export function DoodleHatch({ tone = 'amber', className }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const stroke = tone === 'ivory' ? 'var(--color-ivory)' : 'var(--color-amber)'

  return (
    <svg
      viewBox="0 0 110 70"
      className={`pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <defs>
        <pattern
          id={id}
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(34)"
        >
          <path d="M0 0L0 9" stroke={stroke} strokeWidth={1.4} strokeLinecap="round" />
        </pattern>
      </defs>
      <path
        d="M6 62C2 40 22 16 52 14C84 12 106 30 104 52C90 64 30 68 6 62Z"
        fill={`url(#${id})`}
        stroke="none"
      />
    </svg>
  )
}
