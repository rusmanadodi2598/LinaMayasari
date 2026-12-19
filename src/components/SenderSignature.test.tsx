/**
 * @file      src/components/SenderSignature.test.tsx
 * @for       Menguji atribut dasar tanda tangan pengirim dengan garis bawah doodle.
 * @uses      Vitest, react-dom/server, ./SenderSignature
 * @reason    Tanda tangan harus menampilkan nama, garis bawah dekoratif, dan aman dirender.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SenderSignature } from './SenderSignature'

const CASES = ['Dodi Rusmana', 'Nama Pendek', 'Nama Pengirim Yang Cukup Panjang']

for (const name of CASES) {
  describe(`SenderSignature "${name}"`, () => {
    const markup = renderToStaticMarkup(<SenderSignature name={name} />)

    it('menampilkan nama dengan font tulisan tangan', () => {
      expect(markup).toContain(name)
      expect(markup).toContain('font-hand')
      expect(markup).toContain('-rotate-[2.5deg]')
    })

    it('memuat garis bawah doodle yang dekoratif', () => {
      expect(markup).toContain('<svg')
      expect(markup).toContain('viewBox="0 0 180 16"')
      expect(markup).toContain('aria-hidden="true"')
      expect(markup).toContain('focusable="false"')
    })

    it('tidak berisi NaN', () => {
      expect(markup).not.toContain('NaN')
    })

    it('memakai warna ivory untuk nama dan amber untuk garis bawah', () => {
      expect(markup).toContain('text-ivory')
      expect(markup).toContain('text-amber')
    })
  })
}

describe('SenderSignature dengan catatan', () => {
  it('menampilkan catatan tangan yang tersembunyi dari pembaca layar', () => {
    const markup = renderToStaticMarkup(
      <SenderSignature name="Dodi Rusmana" note="dibaca pelan-pelan ya…" />,
    )
    expect(markup).toContain('dibaca pelan-pelan ya…')
    expect(markup).toContain('aria-hidden="true"')
    expect(markup).toContain('font-hand')
  })

  it('tanpa catatan tidak menuliskan teks catatan', () => {
    const markup = renderToStaticMarkup(<SenderSignature name="Dodi Rusmana" />)
    expect(markup).not.toContain('dibaca pelan-pelan')
  })
})
