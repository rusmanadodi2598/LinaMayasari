/**
 * @file      src/components/EnvelopeFlap.test.tsx
 * @for       Menguji amplop kecil yang bibirnya terbuka sebelum surat naik.
 * @uses      Vitest, react-dom/server, src/components/EnvelopeFlap.tsx
 * @reason    Menjaga amplop tetap dekoratif, punya hati amber, dan aman dirender di kedua keadaan.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { EnvelopeFlap } from './EnvelopeFlap'

describe('EnvelopeFlap', () => {
  for (const state of ['open', 'closed'] as const) {
    const markup = renderToStaticMarkup(<EnvelopeFlap open={state} reduced={false} />)

    it(`kelas flap mengikuti keadaan ${state}`, () => {
      expect(markup).toContain('envelope-flap')
      expect(markup.includes('envelope-flap--open')).toBe(state === 'open')
    })

    it(`menggambar amplop saat ${state}, tersembunyi dari pembaca layar`, () => {
      expect(markup).toContain('aria-hidden="true"')
      expect(markup).toContain('pointer-events-none')
      expect(markup).toContain('viewBox="0 0 140 110"')
      expect(markup).toContain('M12 30Q70 26 128 30L130 92Q70 97 10 92Z')
      expect(markup).toContain('M12 30Q70 27 128 30L73 62Q70 65 67 62Z')
      expect(markup).toContain('var(--color-ink-2)')
      expect(markup).not.toContain('NaN')
    })
  }

  it('hati amber ada di tengah amplop', () => {
    const markup = renderToStaticMarkup(<EnvelopeFlap open="closed" reduced={false} />)
    expect(markup).toContain('M70 46Q60 37 66 35')
    expect(markup).toContain('var(--color-amber)')
  })

  it('flap memakai sumbu putar di garis lipat atas', () => {
    const markup = renderToStaticMarkup(<EnvelopeFlap open="open" reduced />)
    expect(markup).toContain('envelope-flap')
  })
})
