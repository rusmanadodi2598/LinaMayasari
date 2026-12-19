/**
 * @file      src/components/LetterSeal.test.tsx
 * @for       Menguji atribut dasar komponen segel doodle surat.
 * @uses      Vitest, react-dom/server, ./LetterSeal
 * @reason    Segel dekoratif harus konsisten: tersembunyi, memakai token, dan aman dirender.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { LetterSeal } from './LetterSeal'

const CASES: ['closed' | 'open', boolean][] = [
  ['closed', false],
  ['open', false],
  ['closed', true],
  ['open', true],
]

for (const [state, reduced] of CASES) {
  describe(`LetterSeal ${state} reduced=${reduced}`, () => {
    const markup = renderToStaticMarkup(<LetterSeal open={state} reduced={reduced} />)

    it('dekoratif dan tersembunyi dari pembaca layar', () => {
      expect(markup).toContain('aria-hidden="true"')
    })

    it('memuat label 31.12, dua setengah segel, dan dua clip-path', () => {
      expect(markup).toContain('31.12')
      expect(markup.match(/<svg/g)?.length).toBe(2)
      expect(markup.match(/clip-path/g)?.length).toBe(2)
    })

    it('memakai bidang amber token dan garis ink', () => {
      expect(markup).toContain('var(--color-amber)')
      expect(markup).toContain('text-ink')
    })

    it('tidak berisi NaN', () => {
      expect(markup).not.toContain('NaN')
    })
  })
}
