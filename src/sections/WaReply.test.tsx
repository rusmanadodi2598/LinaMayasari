/**
 * @file      src/sections/WaReply.test.tsx
 * @for       Menguji tampilan doodle scene balasan.
 * @uses      Vitest, react-dom/server, src/sections/WaReply.tsx
 * @reason    Menjaga amplop, bingkai, kartu tulis, tombol utama, dan area umpan balik sesuai DESIGN.md.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { WaReply } from './WaReply'

const markup = renderToStaticMarkup(<WaReply isOpen />)

describe('WaReply', () => {
  it('dibingkai doodle dengan amplop, tape, dan judul italic amber', () => {
    expect(markup).toContain('id="balas-title"')
    expect(markup).toContain('Balas ke <em class="text-amber">Dodi</em>')
    expect(markup).toContain('M5 9Q19 7 46 9')
    expect(markup).toContain('M4 8C28 3 70 2 96 6')
    expect(markup).toContain('M2 2L98 1')
  })

  it('kolom tulis berada dalam kartu dengan label, petunjuk, dan hitungan', () => {
    expect(markup).toContain('id="balas-draft"')
    expect(markup).toContain('Tulis pesanmu')
    expect(markup).toContain('Tulis apa yang ingin kamu sampaikan')
    expect(markup).toContain('0/300')
    expect(markup).toContain('rounded-[14px_16px_13px_15px/15px_13px_16px_14px]')
  })

  it('tautan WhatsApp dan tombol bagikan memakai gaya doodle', () => {
    expect(markup).toContain('href="https://wa.me/6287792290998?text=')
    expect(markup).toContain('Kirim pesan balik ke Dodi')
    expect(markup).toContain('Bagikan kartu')
    expect(markup).toContain('rounded-[12px_14px_13px_10px/13px_10px_14px_12px]')
    expect(markup).toContain('M2 13Q13 11 26 12')
  })

  it('area umpan balik dan catatan tetap ada', () => {
    expect(markup).toContain('aria-live="polite"')
    expect(markup).toContain('Membuka percakapan WhatsApp dengan Dodi.')
  })

  it('menampilkan nomor section tulisan tangan 06', () => {
    expect(markup).toContain('>06<')
  })

  it('tidak berisi NaN', () => {
    expect(markup).not.toContain('NaN')
  })
})
