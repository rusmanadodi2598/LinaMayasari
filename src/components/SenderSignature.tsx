/**
 * @file      src/components/SenderSignature.tsx
 * @for       Menampilkan nama pengirim dengan satu sapuan garis bawah doodle.
 * @uses      React, ./doodle/DoodleUnderline
 * @reason    Nama pengirim ditutup tinta, bukan hiasan paragraf.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import { DoodleUnderline } from './doodle/DoodleUnderline'

export function SenderSignature({ name }: { name: string }) {
  return (
    <div className="mt-10 w-fit">
      <p className="font-display text-2xl italic text-ivory">{name}</p>
      <DoodleUnderline className="reveal wipe -mt-1 block h-4 w-full text-ivory" />
    </div>
  )
}
