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

  it('labels every real photo with a short hand-stamp date', () => {
    for (const photo of photos) {
      if (photo.src === null) continue
      expect(photo.dateLabel ?? '').toMatch(/^\d{2} · \d{2} · \d{4}$/)
    }
  })

  it('has a sender and at least one paragraph', () => {
    expect(card.sender.trim()).not.toBe('')
    expect(card.paragraphs.length).toBeGreaterThan(0)
    for (const paragraph of card.paragraphs) {
      expect(paragraph.trim()).not.toBe('')
    }
  })

  it('letterHighlight is a phrase inside the first paragraph', () => {
    expect(card.letterHighlight.trim()).not.toBe('')
    expect(card.paragraphs[0]).toContain(card.letterHighlight)
  })

  it('has hand notes for the cover button and the letter signature', () => {
    expect(card.notes.openHint.trim()).not.toBe('')
    expect(card.notes.letterNote.trim()).not.toBe('')
    expect(card.notes.openHint).not.toContain('\u2014')
    expect(card.notes.letterNote).not.toContain('\u2014')
  })
})

describe('kabar content', () => {
  it('has a question', () => {
    expect(card.kabar.question.trim()).not.toBe('')
  })

  it('questionHighlight is a keyword inside the question', () => {
    const highlight = card.kabar.questionHighlight ?? ''
    expect(highlight.trim()).not.toBe('')
    expect(card.kabar.question).toContain(highlight)
  })

  it('has exactly three choices with unique ids and non-empty text', () => {
    expect(card.kabar.choices).toHaveLength(3)
    const ids = card.kabar.choices.map((choice) => choice.id)
    expect(new Set(ids).size).toBe(3)
    for (const choice of card.kabar.choices) {
      expect(choice.label.trim()).not.toBe('')
      expect(choice.message.trim()).not.toBe('')
    }
  })

  it('labels the choices in the approved order', () => {
    expect(card.kabar.choices.map((choice) => choice.label)).toEqual([
      'Ketenangan',
      'Keberanian',
      'Keberuntungan',
    ])
  })
})

describe('whatsapp reply content', () => {
  it('uses a wa.me number without a leading zero', () => {
    expect(card.reply.whatsappNumber).toMatch(/^62\d{7,14}$/)
  })

  it('has a label, a note, and prefilled text', () => {
    expect(card.reply.label.trim()).not.toBe('')
    expect(card.reply.note.trim()).not.toBe('')
    expect(card.reply.prefilledText.trim()).not.toBe('')
  })
})

describe('reply draft and share content', () => {
  it('has a draft field with label, hint, placeholder, and a positive limit', () => {
    const draft = card.reply.draft
    expect(draft.label.trim()).not.toBe('')
    expect(draft.hint.trim()).not.toBe('')
    expect(draft.placeholder.trim()).not.toBe('')
    expect(draft.maxLength).toBeGreaterThan(0)
  })

  it('has share copy for the main action and every fallback state', () => {
    const share = card.reply.share
    expect(share.label.trim()).not.toBe('')
    expect(share.shareText.trim()).not.toBe('')
    expect(share.copied.trim()).not.toBe('')
    expect(share.failed.trim()).not.toBe('')
    expect(share.manualHint.trim()).not.toBe('')
  })
})
