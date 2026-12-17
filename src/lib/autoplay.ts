/**
 * @file      src/lib/autoplay.ts
 * @for       Memicu satu aksi pada interaksi pengguna pertama.
 * @uses      TypeScript
 * @reason    Autoplay audio hanya legal setelah gesture pengguna, sekali saja.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-08
 */

const GESTURE_EVENTS = ['click', 'keydown'] as const

/**
 * Memasang listener di `target` untuk gesture pertama. Saat event datang,
 * semua listener dilepas lalu `onTrigger` dipanggil sekali.
 * `click` dan `keydown` dipakai karena keduanya adalah user-activation
 * yang diakui semua browser untuk memulai audio (pointerdown tidak selalu).
 * Mengembalikan fungsi pembersih yang aman dipanggil berulang.
 */
export function armAutoplay(target: EventTarget, onTrigger: () => void): () => void {
  let armed = true

  function handle(): void {
    if (!armed) return
    armed = false
    cleanup()
    onTrigger()
  }

  function cleanup(): void {
    for (const event of GESTURE_EVENTS) {
      target.removeEventListener(event, handle)
    }
  }

  for (const event of GESTURE_EVENTS) {
    target.addEventListener(event, handle)
  }

  return cleanup
}
