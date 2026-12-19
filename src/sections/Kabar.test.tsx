/**
 * @file      src/sections/Kabar.test.tsx
 * @for       Menguji tampilan doodle scene Kabar.
 * @uses      Vitest, react-dom/server, src/sections/Kabar.tsx
 * @reason    Menjaga judul, spark, pilihan, dan area jawaban tetap sesuai DESIGN.md.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Kabar } from './Kabar'

const markup = renderToStaticMarkup(<Kabar isOpen />)

describe('Kabar', () => {
  it('judul memakai kata kabar italic amber', () => {
    expect(markup).toContain('id="kabar-title"')
    expect(markup).toContain('Satu <em class="text-amber">kabar</em>')
  })

  it('menampilkan spark doodle di atas judul', () => {
    expect(markup).toContain('M53 3Q53.9 13 63.4 14')
  })

  it('menampilkan pertanyaan dan tiga pilihan berbentuk kartu doodle', () => {
    for (const label of ['Ketenangan', 'Keberanian', 'Keberuntungan']) {
      expect(markup).toContain(label)
    }
    expect(markup.match(/<button/g)?.length).toBe(3)
    expect(markup.match(/aria-pressed="false"/g)?.length).toBe(3)
    expect(markup).toContain('rounded-[13px_16px_14px_11px/16px_11px_15px_12px]')
  })

  it('belum menampilkan garis bawah atau jawaban sebelum memilih', () => {
    expect(markup).toContain('aria-live="polite"')
    expect(markup).not.toContain('kabar-reveal')
    expect(markup).not.toContain('M3 12Q76 -1 176 6')
  })

  it('tidak berisi NaN', () => {
    expect(markup).not.toContain('NaN')
  })
})
