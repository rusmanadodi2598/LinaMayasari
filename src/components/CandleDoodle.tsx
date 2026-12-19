/**
 * @file      src/components/CandleDoodle.tsx
 * @for       Menggambar lilin doodle untuk scene penutup.
 * @uses      React
 * @reason    Satu lilin ramping bergaya pena dengan api amber dan asap yang naik setelah ditiup.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import type { CSSProperties } from 'react'

type Props = {
  isBlown: boolean
  className?: string
}

const STARS: [x: number, y: number, scale: number, rotate: number][] = [
  [41, 104, 0.59, -6],
  [184, 95, 0.65, 12],
]

export function CandleDoodle({ isBlown, className }: Props) {
  return (
    <svg
      viewBox="0 0 230 275"
      className={`pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="115" cy="248" rx="64" ry="8" />
      <path d="M69 261q49 8 89 -1" />
      <path d="M96 243Q94 177 98 96Q115 92 132 96L135 244Q117 250 96 243Z" fill="#F4EBDD" />
      <path
        stroke="#0A101C"
        d="M97 114Q105 117 107 107Q115 104 115 120T124 121Q123 100 133 108 M99 95Q111 103 132 96M114 97Q116 90 113 95"
      />
      <path
        stroke="#E7B45C"
        strokeWidth={8}
        d="M101 151l28 -20M100 184l30 -21M100 215l30 -21M104 241l27 -19"
      />

      <g
        className={`text-amber transition-opacity duration-300 ${
          isBlown ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <g className="doodle-flame-beat">
          <g className="doodle-flame-sway">
            <g className="doodle-flame-flicker">
              <path d="M113 83C79 73 112 44 116 23C142 66 135 80 113 83Z" fill="currentColor" />
              <path
                className="flame-core"
                d="M114 80Q104 74 117 57Q127 76 114 80Z"
                fill="#F4EBDD"
                stroke="#F4EBDD"
              />
            </g>
          </g>
          <path
            strokeWidth={3}
            d="M91 38L81 25M79 56l-20 -4M83 75l-12 5M140 37l11 -17M148 54l19 -7M151 73l9 2"
          />
          {STARS.map(([x, y, scale, rotate], index) => (
            <g
              key={`${x}-${y}`}
              transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
              style={{ '--star-delay': `${320 + index * 160}ms` } as CSSProperties}
            >
              <path
                className="star-core"
                d="M0 -17Q1 -1 12 0Q1 0 0 16Q-1 1 -12 0Q-1 -1 0 -17Z"
                strokeWidth={(1.9 / scale ** 0.67).toFixed(2)}
              />
            </g>
          ))}
        </g>
      </g>

      {isBlown ? (
        <path
          className="animate-smoke doodle-smoke"
          strokeWidth={2}
          d="M114 82C80 57 156 46 131 29C112 17 116 55 141 36Q164 20 140 5"
        />
      ) : null}
    </svg>
  )
}
