/**
 * @file      src/sections/Kabar.test.tsx
 * @for       Menguji tampilan doodle scene Kabar.
 * @uses      Vitest, react-dom/server, src/sections/Kabar.tsx
 * @reason    Menjaga bingkai, spark, kartu kertas berikon, dan area jawaban sesuai DESIGN.md.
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
  it('judul memakai kata kabar italic amber dengan garis bawah doodle', () => {
    expect(markup).toContain('id="kabar-title"')
    expect(markup).toContain('Satu <em class="text-amber">kabar</em>')
    expect(markup).toContain('M3 12Q76 -1 176 6')
  })

  it('dibingkai bingkai doodle dan spark di atas judul', () => {
    expect(markup).toContain('M4 8C28 3 70 2 96 6')
    expect(markup).toContain('M53 3Q53.9 13 63.4 14')
  })

  it('menampilkan tiga kartu kertas doodle berikon', () => {
    for (const label of ['Ketenangan', 'Keberanian', 'Keberuntungan']) {
      expect(markup).toContain(label)
    }
    expect(markup.match(/<button/g)?.length).toBe(3)
    expect(markup.match(/aria-pressed="false"/g)?.length).toBe(3)
    expect(markup.match(/bg-ivory/g)?.length).toBe(3)
    expect(markup).toContain('rounded-[10px_13px_11px_12px/12px_10px_13px_11px]')
    expect(markup).toContain('M20 4.5C11.5 3.5 4.5 10 5.5 17.5')
    expect(markup).toContain('M19 4L8 18L14.5 18L12 28')
    expect(markup).toContain('M16 15C11 11 11 5 16 3.5')
  })

  it('kutipan menampilkan coretan stabilo pada kata kunci', () => {
    expect(markup).toContain('Tahun ke-27 ini, yang mana yang paling kamu')
    expect(markup).toContain('>harapkan<')
    expect(markup).toContain('clip-path')
    expect(markup).toContain('>harapkan</span>?')
  })

  it('kartu pilihan memakai bayangan stiker amber dan garis sketsa kedua', () => {
    expect(markup).toContain('shadow-sticker-amber')
    expect(markup).toContain('before:border-[1.5px]')
    expect(markup).toContain('before:border-ivory/40')
  })

  it('menampilkan nomor section tulisan tangan 04', () => {
    expect(markup).toContain('>04<')
  })

  it('belum menampilkan selotip, garis pilihan, jawaban, atau tombol ganti sebelum memilih', () => {
    expect(markup).toContain('aria-live="polite"')
    expect(markup).not.toContain('kabar-reveal')
    expect(markup).not.toContain('M2 2L98 1')
    expect(markup).not.toContain('Ganti pilihan')
  })

  it('tidak berisi NaN', () => {
    expect(markup).not.toContain('NaN')
  })
})

describe('Kabar dengan pilihan tersimpan', () => {
  it('hanya menampilkan kartu terpilih, jawaban, dan tombol ganti pilihan', () => {
    const store = new Map<string, string>([['kabar-choice', 'keberanian']])
    const stub = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value)
      },
      removeItem: (key: string) => {
        store.delete(key)
      },
      clear: () => store.clear(),
      key: () => null,
      length: 0,
    }
    Object.defineProperty(globalThis, 'localStorage', { value: stub, configurable: true })
    try {
      const html = renderToStaticMarkup(<Kabar isOpen />)
      expect(html).toContain('Keberanian')
      expect(html).not.toContain('Ketenangan')
      expect(html).not.toContain('Keberuntungan')
      expect(html).toContain('aria-pressed="true"')
      expect(html).toContain('kabar-reveal')
      expect(html).toContain('rise-in')
      expect(html).toContain('Ganti pilihan')
      expect(html.match(/<button/g)?.length).toBe(2)
    } finally {
      Reflect.deleteProperty(globalThis, 'localStorage')
    }
  })
})
