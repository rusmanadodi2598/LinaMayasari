/**
 * @file      src/components/HeroDoodle.tsx
 * @for       Menggambar amplop, surat, dan bintang untuk sampul malam.
 * @uses      React
 * @reason    Satu ilustrasi tangan di sisi kanan sampul; dekoratif tanpa teks.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import type { CSSProperties } from 'react'

type Props = {
  className?: string
}

const STARS: [x: number, y: number, scale: number, rotate: number, gold: boolean][] = [
  [118, 94, 1.14, 10, false],
  [86, 129, 0.52, -8, true],
  [401, 90, 1.3, -8, true],
  [440, 63, 0.48, 12, false],
  [434, 369, 1.1, 13, false],
  [469, 338, 0.5, -12, true],
  [322, 442, 0.56, 6, true],
  [72, 252, 0.75, -12, false],
]

export function HeroDoodle({ className }: Props) {
  return (
    <svg
      viewBox="0 0 520 480"
      className={`pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <pattern
          id="hero-hatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(38)"
        >
          <path d="M1 0L0 7" stroke="var(--color-ink)" strokeWidth={1.4} />
        </pattern>
        <pattern
          id="hero-ruled"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-36)"
        >
          <path d="M0 0L0 6" stroke="var(--color-ink)" strokeWidth={1.8} />
        </pattern>
      </defs>
      <g className="hero-doodle-float" strokeWidth={2.2}>
        <path
          className="hero-arc-flow text-amber"
          strokeDasharray="6 9"
          d="M46 391C27 369 15 336 30 320C49 299 89 351 54 369C19 388 95 446 215 430C365 410 515 283 480 171C467 129 424 139 437 172Q458 208 488 125"
        />
        {STARS.map(([x, y, scale, rotate, gold], index) => (
          <g
            key={`${x}-${y}`}
            transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
            className={gold ? 'text-amber' : undefined}
            style={
              {
                '--star-delay': `${220 + index * 85}ms`,
                '--star-loop-delay': `${index * 420}ms`,
              } as CSSProperties
            }
          >
            <path
              className="star-core"
              d="M0 -17Q1 -1 12 0Q1 0 0 16Q-1 1 -12 0Q-1 -1 0 -17Z"
              strokeWidth={(1.9 / scale ** 0.67).toFixed(2)}
              fill={scale < 0.55 ? 'currentColor' : undefined}
            />
          </g>
        ))}
        <path
          className="text-amber"
          strokeWidth={3.2}
          d="M182 59l-9 -22M195 58l1 -33M208 61l10 -15M74 180l-27 -7M77 165l-19 -13M71 193l-17 2M382 397l13 13 M370 406l5 18"
        />
        <g fill="currentColor" stroke="none">
          <circle cx="353" cy="44" r="2.8" />
          <circle cx="152" cy="144" r="3" />
          <circle cx="450" cy="282" r="3.2" />
          <circle cx="104" cy="414" r="2.3" />
          <circle cx="307" cy="75" r="2.5" />
        </g>
        <g transform="rotate(-10 255 241)" strokeWidth={3.1}>
          <path
            d="M95 194 Q144 150 240 78 Q250 70 262 79 L410 190 L409 372 Q266 379 94 373Z"
            fill="var(--color-ink-2)"
          />
          <path
            d="M103 196L248 83L404 192 M91 215Q86 331 91 365M116 379Q174 382 272 380"
            strokeWidth={1.4}
          />
          <g transform="rotate(5 245 183)" stroke="var(--color-ink)">
            <path
              d="M127 275 L128 112 Q264 108 376 115 L373 294 L239 320Z"
              fill="var(--color-ivory)"
              stroke="var(--color-ivory)"
              strokeWidth={6}
            />
            <path d="M133 281Q135 188 133 117 Q248 116 371 118 L368 271" strokeWidth={1.6} />
            <g transform="translate(178 137) rotate(-5 76 46)" strokeWidth={4}>
              <path d="M1 61 C30 64 69 8 48 4 C28 2 36 69 10 74 C-5 77 3 56 29 66 Q48 76 63 62 M70 38 C67 51 58 75 69 69 Q76 68 84 56 M74 22l-1 2 M88 41 Q83 59 81 70 C87 59 108 19 101 53 Q92 86 114 59 M139 47 C131 28 108 61 116 68 Q124 74 140 42 Q128 86 154 58" />
              <path d="M14 88Q88 74 145 84 M63 89Q93 85 116 87" strokeWidth={2.6} />
            </g>
            <path
              d="M155 169l10 5M157 150l11 11M172 143l4 10M340 212l9 -4M342 221l12 2"
              strokeWidth={2.3}
            />
            <path
              className="hero-heart"
              d="M333 174 C295 148 325 137 331 152 C345 130 360 156 333 174Z"
              fill="var(--color-amber)"
              strokeWidth={2.6}
            />
          </g>
          <g stroke="var(--color-ink)">
            <path
              d="M96 194Q188 247 253 301 Q356 232 411 190 L410 372 Q288 375 95 374Z"
              fill="var(--color-ivory)"
              stroke="var(--color-ivory)"
              strokeWidth={5}
            />
            <path
              d="M102 202 L103 365 Q231 368 403 366 L404 198 Q319 257 252 303 Q170 241 102 202Z"
              strokeWidth={2.1}
            />
            <path
              fill="url(#hero-hatch)"
              d="M103 201Q153 236 249 302L232 317Q153 245 103 222Z"
              strokeWidth={1.4}
            />
            <path
              fill="url(#hero-ruled)"
              d="M404 199 Q337 255 254 302 L267 314 Q365 242 404 218Z"
              strokeWidth={1.3}
            />
            <path
              d="M102 366Q166 314 237 271 Q252 257 271 272 L404 366Q200 370 102 366Z"
              fill="var(--color-ivory)"
              strokeWidth={2.8}
            />
            <path
              d="M111 365Q146 334 199 306 M395 364Q365 340 340 325M111 219L112 303M393 237L394 274M113 356L126 346M294 360Q338 358 375 360"
              strokeWidth={1.5}
            />
            <path
              d="M247 258 Q260 249 271 260 Q291 264 289 282 Q299 299 280 312 Q267 332 249 321 Q230 327 221 309 Q205 297 218 278Q218 261 247 258Z"
              fill="var(--color-amber)"
            />
            <path
              d="M240 267 C193 298 259 344 281 300 C287 278 266 258 246 265"
              strokeWidth={1.7}
            />
            <path
              d="M252 306 C213 278 246 273 251 287 C266 265 284 286 252 306Z"
              fill="var(--color-ivory)"
              strokeWidth={2.6}
            />
          </g>
        </g>
        <path d="M171 418Q203 416 247 402M199 421l36 -8 M432 226l18 -11M435 240l27 -5M437 252l16 2" />
      </g>
    </svg>
  )
}
