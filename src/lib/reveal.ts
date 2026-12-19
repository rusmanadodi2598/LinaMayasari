/**
 * @file      src/lib/reveal.ts
 * @for       Membuat variabel CSS penunda untuk animasi reveal doodle.
 * @uses      React (tipe CSSProperties)
 * @reason    Delay animasi masuk dan goresan dibaca dari CSS custom property yang sama.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-19
 */
import type { CSSProperties } from 'react'

/** Menunda animasi reveal / goresan elemen ini (milidetik). */
export function revealDelay(ms: number): CSSProperties {
  return { '--reveal-delay': `${ms}ms` } as CSSProperties
}

/** Menunda mulai goresan pena di dalam blok `.draw` (detik). */
export function drawDelay(seconds: number): CSSProperties {
  return { '--draw-delay': `${seconds}s` } as CSSProperties
}
