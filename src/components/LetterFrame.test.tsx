/**
 * @file      src/components/LetterFrame.test.tsx
 * @for       Menguji atribut dasar bingkai doodle panel surat.
 * @uses      Vitest, react-dom/server, ./LetterFrame
 * @reason    Bingkai dekoratif harus konsisten: tersembunyi, mengikuti panel, dan aman dirender.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { LetterFrame } from './LetterFrame'

const CASES = [undefined, 'absolute inset-3 text-ivory/30']

for (const className of CASES) {
  describe(`LetterFrame className=${String(className)}`, () => {
    const markup = renderToStaticMarkup(<LetterFrame className={className} />)

    it('dekoratif dan tidak bisa difokus', () => {
      expect(markup).toContain('aria-hidden="true"')
      expect(markup).toContain('focusable="false"')
      expect(markup).toContain('pointer-events-none')
    })

    it('meregang mengikuti panel dengan stroke tetap', () => {
      expect(markup).toContain('preserveAspectRatio="none"')
      expect(markup).toContain('vector-effect="non-scaling-stroke"')
      expect(markup).toContain('stroke="currentColor"')
    })

    it('memuat dua lengkung dan className', () => {
      expect(markup.match(/<path/g)?.length).toBe(2)
      if (className) expect(markup).toContain(className)
    })

    it('tidak berisi NaN', () => {
      expect(markup).not.toContain('NaN')
    })
  })
}
