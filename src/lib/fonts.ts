/**
 * @file      src/lib/fonts.ts
 * @for       Menunggu font lokal siap sebelum aplikasi dirender pertama kali.
 * @uses      Font Loading API (document.fonts)
 * @reason    Mencegah teks sampul tampil dengan font fallback lalu berpindah saat refresh.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-19
 */

export const FONT_LOAD_QUERIES = [
  '400 1em "Fraunces Variable"',
  'italic 400 1em "Fraunces Variable"',
  '400 1em "Instrument Sans Variable"',
  '400 1em "Caveat Variable"',
]

export const FONT_WAIT_TIMEOUT_MS = 400

type FontLoader = {
  load(query: string): Promise<unknown>
}

/**
 * Menunggu semua font lokal selesai dimuat, dengan batas waktu.
 * Jika font gagal atau terlalu lama, aplikasi tetap dirender dengan font fallback.
 */
export async function waitForFonts(
  fonts: FontLoader | undefined,
  timeoutMs = FONT_WAIT_TIMEOUT_MS,
): Promise<void> {
  if (!fonts) return

  let timer: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<void>((resolve) => {
    timer = setTimeout(resolve, timeoutMs)
  })

  try {
    const loads = Promise.all(FONT_LOAD_QUERIES.map((query) => fonts.load(query))).then(
      () => undefined,
    )
    await Promise.race([loads, timeout])
  } catch {
    // Font gagal dimuat; render tetap jalan dengan font fallback.
  } finally {
    if (timer !== undefined) clearTimeout(timer)
  }
}
