/**
 * @file      src/lib/persist.ts
 * @for       Menyimpan dan membaca pilihan Kabar secara lokal.
 * @uses      TypeScript, localStorage
 * @reason    Agar kartu mengingat pilihan penerima tanpa jaringan.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-08
 */

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

export const KABAR_STORAGE_KEY = 'kabar-choice'
export const BALAS_DRAFT_KEY = 'balas-draft'
const DRAFT_MAX = 300

function defaultStorage(): StorageLike | null {
  try {
    if (typeof localStorage === 'undefined') return null
    return localStorage
  } catch {
    return null
  }
}

/**
 * Membaca pilihan Kabar tersimpan; hanya nilai yang ada di `validIds`.
 * Mengembalikan null bila tidak ada, tidak dikenal, atau storage gagal.
 */
export function loadKabarChoice(
  validIds: readonly string[],
  storage: StorageLike | null = defaultStorage(),
): string | null {
  if (storage === null || validIds.length === 0) return null

  try {
    const raw = storage.getItem(KABAR_STORAGE_KEY)
    if (raw === null) return null
    return validIds.includes(raw) ? raw : null
  } catch {
    return null
  }
}

/** Menyimpan pilihan Kabar; aman bila storage melempar (mode privat). */
export function saveKabarChoice(id: string, storage: StorageLike | null = defaultStorage()): void {
  if (storage === null) return

  try {
    storage.setItem(KABAR_STORAGE_KEY, id)
  } catch {
    // Penyimpanan lokal mungkin tidak tersedia; abaikan dengan aman.
  }
}

/** Menghapus pilihan Kabar tersimpan; aman bila storage tidak mendukung atau melempar. */
export function clearKabarChoice(storage: StorageLike | null = defaultStorage()): void {
  if (storage === null) return

  try {
    const removable = storage as Partial<Pick<Storage, 'removeItem'>>
    if (typeof removable.removeItem === 'function') {
      removable.removeItem(KABAR_STORAGE_KEY)
    } else {
      storage.setItem(KABAR_STORAGE_KEY, '')
    }
  } catch {
    // Penyimpanan lokal mungkin tidak tersedia; abaikan dengan aman.
  }
}

/** Membaca draft balasan penerima; mengembalikan string kosong bila tidak ada atau gagal. */
export function loadBalasDraft(storage: StorageLike | null = defaultStorage()): string {
  if (storage === null) return ''

  try {
    return storage.getItem(BALAS_DRAFT_KEY) ?? ''
  } catch {
    return ''
  }
}

/** Menyimpan draft balasan; memotong di batas aman, tidak melempar saat storage gagal. */
export function saveBalasDraft(text: string, storage: StorageLike | null = defaultStorage()): void {
  if (storage === null) return

  try {
    storage.setItem(BALAS_DRAFT_KEY, text.slice(0, DRAFT_MAX))
  } catch {
    // Penyimpanan lokal mungkin tidak tersedia; abaikan dengan aman.
  }
}
