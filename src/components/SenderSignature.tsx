/**
 * @file      src/components/SenderSignature.tsx
 * @for       Menampilkan tanda tangan pengirim di akhir surat.
 * @uses      React, src/components/doodle/DoodleUnderline.tsx, src/lib/reveal.ts
 * @reason    Nama pengirim adalah satu-satunya atribusi pengirim, ditulis dengan gaya tangan.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import { revealDelay } from '../lib/reveal'
import { DoodleUnderline } from './doodle/DoodleUnderline'

type Props = {
  name: string
  note?: string
  /** Menunda kemunculan tanda tangan dan goresan garis bawahnya (milidetik). */
  delay?: number
}

export function SenderSignature({ name, note, delay }: Props) {
  return (
    <div
      className="reveal relative mt-10 w-fit"
      style={delay === undefined ? undefined : revealDelay(delay)}
    >
      <p className="-rotate-[2.5deg] font-hand text-[46px] leading-none text-ivory">{name}</p>
      <DoodleUnderline className="reveal wipe -mt-1 block h-4 w-full text-amber" />
      {note ? (
        <span
          aria-hidden="true"
          className="mt-2 block -rotate-2 font-hand text-2xl text-amber sm:absolute sm:top-1.5 sm:left-[calc(100%+20px)] sm:mt-0 sm:whitespace-nowrap sm:-rotate-[4deg]"
        >
          {note}
        </span>
      ) : null}
    </div>
  )
}
