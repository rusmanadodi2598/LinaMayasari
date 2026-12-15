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

export type CardContent = {
  recipient: string
  greeting: string
  sender: string
  paragraphs: string[]
  photos: Photo[]
  closing: string
  music: MusicTrack | null
}
