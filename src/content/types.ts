/**
 * @file      src/content/types.ts
 * @for       Mendefinisikan bentuk konten personal kartu.
 * @uses      TypeScript
 * @reason    Menjaga konten dan presentasi tetap terpisah dan typo gagal saat build.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     content
 * @stability experimental
 * @since     2026-12-06
 */

export type Photo =
  | {
      id: string
      src: string
      width: number
      height: number
      alt: string
      caption: string | null
      dateLabel?: string
    }
  | {
      id: string
      src: null
      width: null
      height: null
      alt: null
      caption: null
    }

export type MusicTrack = {
  src: string
  title: string
  artist: string | null
}

export type KabarChoice = {
  id: string
  label: string
  message: string
}

export type Kabar = {
  question: string
  questionHighlight?: string
  choices: KabarChoice[]
}

export type WaReply = {
  label: string
  note: string
  whatsappNumber: string
  prefilledText: string
  draft: ReplyDraft
  share: ReplyShare
}

export type ReplyDraft = {
  label: string
  hint: string
  placeholder: string
  maxLength: number
}

export type ReplyShare = {
  label: string
  shareText: string
  copied: string
  failed: string
  manualHint: string
}

export type CardNotes = {
  openHint: string
  letterNote: string
}

export type CardContent = {
  recipient: string
  greeting: string
  sender: string
  letterHighlight: string
  notes: CardNotes
  paragraphs: string[]
  photos: Photo[]
  closing: string
  kabar: Kabar
  reply: WaReply
  music: MusicTrack | null
}
