/**
 * @file      src/lib/wa.ts
 * @for       Menyusun tautan chat WhatsApp dari nomor dan teks.
 * @uses      TypeScript
 * @reason    Nomor dan teks harus lolos encode sebelum masuk URL.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-08
 */

/**
 * Membangun URL wa.me. Teks kosong menghasilkan URL tanpa parameter text.
 */
export function toWhatsAppUrl(number: string, text: string): string {
  const base = `https://wa.me/${number}`
  if (text === '') return base
  return `${base}?text=${encodeURIComponent(text)}`
}
