/**
 * @file      src/lib/fonts.test.ts
 * @for       Menguji penantian font lokal sebelum render pertama.
 * @uses      Vitest, src/lib/fonts.ts
 * @reason    Font harus ditunggu tanpa membuat aplikasi gagal render saat font lambat atau rusak.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { describe, expect, it } from 'vitest'
import { FONT_LOAD_QUERIES, FONT_WAIT_TIMEOUT_MS, waitForFonts } from './fonts'

type Loader = { load(query: string): Promise<unknown> }

describe('FONT_LOAD_QUERIES', () => {
  const CASES: [label: string, query: string][] = [
    ['Fraunces tegak', '400 1em "Fraunces Variable"'],
    ['Fraunces miring', 'italic 400 1em "Fraunces Variable"'],
    ['Instrument Sans', '400 1em "Instrument Sans Variable"'],
    ['Caveat', '400 1em "Caveat Variable"'],
  ]

  for (const [label, query] of CASES) {
    it(`memuat ${label}`, () => {
      expect(FONT_LOAD_QUERIES).toContain(query)
    })
  }

  it('jumlah kueri sama dengan daftar font yang dipakai halaman', () => {
    expect(FONT_LOAD_QUERIES).toHaveLength(4)
  })
})

describe('waitForFonts', () => {
  it('tanpa dukungan Font Loading API langsung selesai', async () => {
    await expect(waitForFonts(undefined)).resolves.toBeUndefined()
  })

  it('memanggil load untuk semua kueri dan selesai saat semua termuat', async () => {
    const calls: string[] = []
    const loader: Loader = {
      load: (query) => {
        calls.push(query)
        return Promise.resolve([])
      },
    }
    await waitForFonts(loader, 50)
    expect(calls).toEqual(FONT_LOAD_QUERIES)
  })

  it('selesai setelah batas waktu bila font tidak kunjung termuat', async () => {
    const loader: Loader = { load: () => new Promise(() => {}) }
    const started = Date.now()
    await waitForFonts(loader, 20)
    const elapsed = Date.now() - started
    expect(elapsed).toBeGreaterThanOrEqual(15)
    expect(elapsed).toBeLessThan(300)
  })

  it('tidak gagal render bila pemuatan font ditolak', async () => {
    const loader: Loader = { load: () => Promise.reject(new Error('font rusak')) }
    await expect(waitForFonts(loader, 50)).resolves.toBeUndefined()
  })

  it('batas waktu default di bawah setengah detik', () => {
    expect(FONT_WAIT_TIMEOUT_MS).toBeLessThanOrEqual(500)
  })
})
