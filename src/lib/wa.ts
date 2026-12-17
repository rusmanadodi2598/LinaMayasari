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

const SEPARATOR = '\n\n'

/**
 * Menggabungkan draft penerima ke prefill pengirim.
 * Draft kosong atau hanya spasi menghasilkan prefill saja.
 * Total hasil dijaga tidak melewati `maxLen` (draft yang dipotong, bukan prefill).
 */
export function composeReply(prefill: string, draft: string, maxLen: number): string {
  const trimmed = draft.trim()
  if (trimmed === '') return prefill

  const budget = Math.max(0, maxLen - prefill.length - SEPARATOR.length)
  if (budget === 0) return prefill

  return `${prefill}${SEPARATOR}${trimmed.slice(0, budget)}`
}
