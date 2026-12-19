/**
 * @file      src/sections/Letter.test.tsx
 * @for       Menguji panel surat dengan cap pos, drop cap, highlight, dan tanda tangan tangan.
 * @uses      Vitest, react-dom/server, src/sections/Letter.tsx
 * @reason    Menjaga suasana buku sketsa tetap ada dan teks tetap bisa dibaca pembaca layar.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { createRef } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { card } from '../content/card'
import { Letter } from './Letter'

const markup = renderToStaticMarkup(<Letter isOpen sectionRef={createRef<HTMLElement>()} />)

describe('Letter', () => {
  it('menampilkan cap pos dan garis gelombang pos', () => {
    expect(markup).toContain('KARTU ULANG TAHUN')
    expect(markup).toContain('31 · 12 · 2026')
    expect(markup).toContain('q10 -7 20 0t20 0t20 0t20 0')
    expect(markup).not.toContain('JAKARTA')
  })

  it('menampilkan drop cap dan coretan stabilo pada paragraf pertama', () => {
    expect(markup).toContain('text-[62px]')
    expect(markup).toContain('doodle-highlight')
    expect(markup).toContain('letter-drop')
    expect(markup).toContain(card.letterHighlight)
    expect(markup).toContain('>T</span>')
    expect(markup).toContain(card.paragraphs[0].slice(1, 12))
  })

  it('konten surat muncul bertahap setelah bibir amplop terbuka (Phase 16)', () => {
    expect(markup).toContain('postmark-stamp')
    expect(markup).toContain('--reveal-delay:360ms')
    expect(markup).toContain('--reveal-delay:500ms')
    expect(markup).toContain('--reveal-delay:860ms')
    expect(markup).toContain('--reveal-delay:1000ms')
    expect(markup).toContain('--reveal-delay:760ms')
  })

  it('drop cap tidak disembunyikan dari pembaca layar', () => {
    const dropcap = markup.slice(markup.indexOf('text-[62px]') - 300, markup.indexOf('text-[62px]'))
    expect(dropcap).not.toContain('aria-hidden="true"')
  })

  it('memuat arsir hatching dan catatan tangan di tanda tangan', () => {
    expect(markup).toContain('rotate(34)')
    expect(markup).toContain(card.notes.letterNote)
    expect(markup).toContain('font-hand')
  })

  it('menampilkan amplop kecil yang bibirnya terbuka sebelum surat naik', () => {
    expect(markup).toContain('M12 30Q70 26 128 30L130 92Q70 97 10 92Z')
    expect(markup).toContain('M12 30Q70 27 128 30L73 62Q70 65 67 62Z')
    expect(markup).toContain('envelope-flap')
  })

  it('menampilkan nomor section tulisan tangan 02', () => {
    expect(markup).toContain('>02<')
  })

  it('tidak berisi NaN', () => {
    expect(markup).not.toContain('NaN')
  })
})
