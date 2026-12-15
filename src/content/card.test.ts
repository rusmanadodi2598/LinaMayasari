/**
 * @file      src/content/card.test.ts
 * @for       Menguji kontrak konten kartu sebelum dirilis.
 * @uses      Vitest, src/content/card.ts
 * @reason    Mencegah foto tanpa alt atau dimensi dan jumlah foto di luar 3 sampai 6.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     content
 * @stability experimental
 * @since     2026-12-06
 */
import { describe, expect, it } from 'vitest'
import { card } from './card'
import type { Photo } from './types'

const photos: Photo[] = card.photos

describe('card content', () => {
  it('keeps 3 to 6 photo slots', () => {
    expect(photos.length).toBeGreaterThanOrEqual(3)
    expect(photos.length).toBeLessThanOrEqual(6)
  })

  it('gives every real photo alt text and dimensions', () => {
    for (const photo of photos) {
      if (photo.src === null) continue
      expect(photo.alt.trim()).not.toBe('')
      expect(photo.width).toBeGreaterThan(0)
      expect(photo.height).toBeGreaterThan(0)
    }
  })

  it('has a sender and at least one paragraph', () => {
    expect(card.sender.trim()).not.toBe('')
    expect(card.paragraphs.length).toBeGreaterThan(0)
    for (const paragraph of card.paragraphs) {
      expect(paragraph.trim()).not.toBe('')
    }
  })
})
