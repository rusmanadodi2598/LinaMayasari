/**
 * @file      src/lib/wa.test.ts
 * @for       Menguji pembuatan tautan WhatsApp.
 * @uses      Vitest, src/lib/wa.ts
 * @reason    Teks pre-fill harus tetap valid di URL, termasuk tanda baca.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-08
 */
import { describe, expect, it } from 'vitest'
import { composeReply, toWhatsAppUrl } from './wa'

const cases: [string, string, string, string][] = [
  ['tanpa teks', '6287792290998', '', 'https://wa.me/6287792290998'],
  ['spasi di-encode', '6287792290998', 'hai kamu', 'https://wa.me/6287792290998?text=hai%20kamu'],
  ['tanda baca', '6287792290998', 'a, b.', 'https://wa.me/6287792290998?text=a%2C%20b.'],
  ['ampersand dan tanya', '6287792290998', 'a&b?c', 'https://wa.me/6287792290998?text=a%26b%3Fc'],
]

describe('toWhatsAppUrl', () => {
  it.each(cases)('%s', (_label, number, text, expected) => {
    expect(toWhatsAppUrl(number, text)).toBe(expected)
  })

  it('menjaga URL tetap satu garis ketika teks panjang', () => {
    const url = toWhatsAppUrl('6287792290998', 'baris baru\nkarakter khusus & @ #')
    expect(url).toBe(
      'https://wa.me/6287792290998?text=baris%20baru%0Akarakter%20khusus%20%26%20%40%20%23',
    )
  })
})

const composeCases: [string, string, string, number, string][] = [
  ['draft kosong hanya prefill', 'Hai', '', 100, 'Hai'],
  ['draft hanya spasi diabaikan', 'Hai', '   ', 100, 'Hai'],
  ['draft ditambahkan setelah prefill', 'Hai', 'apa kabar', 100, 'Hai\n\napa kabar'],
  ['draft di-trim di kedua ujung', 'Hai', '  apa kabar  ', 100, 'Hai\n\napa kabar'],
  ['draft dipotong agar pas maxLen', 'Hai', 'abcdefghij', 8, 'Hai\n\nabc'],
  ['prefill penuh membuat draft dibuang', 'Hai', 'abc', 5, 'Hai'],
]

describe('composeReply', () => {
  it.each(composeCases)('%s', (_label, prefill, draft, maxLen, expected) => {
    expect(composeReply(prefill, draft, maxLen)).toBe(expected)
  })

  it('tidak melewati maxLen untuk draft sangat panjang', () => {
    const result = composeReply('Hai', 'x'.repeat(5000), 300)
    expect(result.length).toBeLessThanOrEqual(300)
    expect(result.startsWith('Hai\n\n')).toBe(true)
  })
})
