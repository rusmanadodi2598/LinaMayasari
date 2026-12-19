/**
 * @file      src/sections/Candle.test.tsx
 * @for       Menguji tampilan doodle scene lilin.
 * @uses      Vitest, react-dom/server, src/sections/Candle.tsx, src/components/CandleDoodle.tsx
 * @reason    Menjaga bingkai, lilin doodle, tombol utama, dan keadaan ditiup sesuai DESIGN.md.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CandleDoodle } from '../components/CandleDoodle'
import { Candle } from './Candle'

const markup = renderToStaticMarkup(<Candle isOpen />)

describe('Candle', () => {
  it('judul memakai kata terakhir italic amber dengan spark dan bingkai doodle', () => {
    expect(markup).toContain('id="candle-title"')
    expect(markup).toContain('Satu cahaya <em class="text-amber">terakhir</em>')
    expect(markup).toContain('M53 3Q53.9 13 63.4 14')
    expect(markup).toContain('M4 8C28 3 70 2 96 6')
  })

  it('menampilkan lilin doodle dengan api menyala dan stempel 31.12', () => {
    expect(markup).toContain('M113 83C79 73 112 44 116 23C142 66 135 80 113 83Z')
    expect(markup).toContain('doodle-flame-sway')
    expect(markup).toContain('doodle-flame-beat')
    expect(markup).toContain('31.12')
    expect(markup).not.toContain('M114 82C80 57 156 46 131 29')
  })

  it('tombol utama dan area pesan penutup tersedia', () => {
    expect(markup).toContain('Tiup lilin')
    expect(markup).toContain('rounded-[12px_14px_13px_10px/13px_10px_14px_12px]')
    expect(markup).toContain('aria-live="polite"')
    expect(markup).toContain('Pesan penutup akan muncul setelah lilin ditiup.')
  })

  it('menampilkan nomor section tulisan tangan 05', () => {
    expect(markup).toContain('>05<')
  })

  it('bintang dan stempel ikut hidup saat lilin terlihat (Phase 16)', () => {
    expect(markup).toContain('class="star-core"')
    expect(markup).toContain('reveal draw relative mt-2 h-14 w-14 rotate-[8deg]')
    expect(markup).toContain('--reveal-delay:320ms')
  })

  it('tidak berisi NaN', () => {
    expect(markup).not.toContain('NaN')
  })
})

describe('CandleDoodle saat ditiup', () => {
  const markup = renderToStaticMarkup(<CandleDoodle isBlown />)

  it('menampilkan asap dan menyembunyikan api', () => {
    expect(markup).toContain('animate-smoke')
    expect(markup).toContain('M114 82C80 57 156 46 131 29')
    expect(markup).toContain('opacity-0')
  })
})
