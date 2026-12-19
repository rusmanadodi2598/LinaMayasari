/**
 * @file      src/lib/letter.ts
 * @for       Menentukan kapan panel surat tampil selama buka dan lipat.
 * @uses      tidak ada
 * @reason    Aturan visibilitas surat murni agar bisa diuji tanpa DOM.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-07
 */
export const LETTER_OPEN_MS = 600
export const LETTER_CLOSE_MS = 400
/** Waktu bibir amplop terbuka sebelum kertas surat mulai naik. */
export const LETTER_FLAP_MS = 240
/** Total buka: flap amplop lalu kertas naik. */
export const LETTER_OPEN_TOTAL_MS = LETTER_FLAP_MS + LETTER_OPEN_MS

export function isLetterHidden(isOpen: boolean, closing: boolean, reduced: boolean): boolean {
  if (reduced) return !isOpen
  return !isOpen && !closing
}

/**
 * Panel surat hanya ditahan sesaat setelah ditutup dari keadaan terbuka.
 * Muat pertama (surat belum pernah dibuka) tidak boleh memicu tahanan, supaya
 * amplop kecil dan cap pos di atas panel tidak sempat terlihat lalu hilang.
 */
export function shouldHoldLetterClose(
  wasOpen: boolean,
  isOpen: boolean,
  reduced: boolean,
): boolean {
  return wasOpen && !isOpen && !reduced
}
