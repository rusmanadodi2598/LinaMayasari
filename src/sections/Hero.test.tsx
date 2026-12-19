/**
 * @file      src/sections/Hero.test.tsx
 * @for       Menguji sampul sesudah doodle lanjutan.
 * @uses      Vitest, react-dom/server, src/sections/Hero.tsx
 * @reason    Menjaga atribusi pengirim hanya di surat dan doodle margin tetap dekoratif.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { createRef } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { card } from '../content/card'
import { AudioProvider } from '../hooks/AudioProvider'
import type { Countdown } from '../lib/date'
import { Hero } from './Hero'

const countdown: Countdown = { days: 1, hours: 2, minutes: 3, seconds: 4, totalMs: 0 }

const markup = renderToStaticMarkup(
  <AudioProvider>
    <Hero
      phase="today"
      countdown={countdown}
      unlockMode="idle"
      isLetterOpen={false}
      onToggleLetter={() => {}}
      buttonRef={createRef<HTMLButtonElement>()}
    />
  </AudioProvider>,
)

describe('Hero', () => {
  it('tidak menampilkan atribusi pengirim di footer', () => {
    expect(markup).not.toContain(card.sender)
    expect(markup).not.toContain('Dari ')
  })

  it('menampilkan doodle margin dan arsir yang dekoratif', () => {
    expect(markup).toContain('M34 8C14 30 46 52 20 86')
    expect(markup).toContain('stroke-dasharray="0.1 9"')
    expect(markup).toContain('rotate(34)')
    expect(markup).toContain('aria-hidden="true"')
  })

  it('menampilkan anotasi tangan di samping tombol surat, tersembunyi dari pembaca layar', () => {
    expect(markup).toContain(card.notes.openHint)
    expect(markup).toContain('font-hand')
    expect(markup).toMatch(/aria-hidden="true"[^>]*>buka pelan-pelan/)
  })

  it('tidak berisi NaN', () => {
    expect(markup).not.toContain('NaN')
  })

  it('doodle margin dan footer ikut masuk bertahap (Phase 16)', () => {
    expect(markup).toContain('--reveal-delay:160ms')
    expect(markup).toContain('--reveal-delay:220ms')
    expect(markup).toContain('--reveal-delay:420ms')
    expect(markup).toContain('--reveal-delay:520ms')
    expect(markup).toContain('star-core')
  })

  it('ilustrasi surat dan bintang sampul memakai penanda loop (Phase 17)', () => {
    expect(markup).toContain('hero-live')
    expect(markup).toContain('hero-star-loop')
    expect(markup).toContain('hero-doodle-float')
    expect(markup).toContain('hero-arc-flow')
    expect(markup).toContain('hero-heart')
    expect(markup).toContain('envelope-heart')
    expect(markup).toContain('--star-loop-delay:420ms')
  })
})
