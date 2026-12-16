/**
 * @file      src/lib/persist.test.ts
 * @for       Menguji penyimpanan pilihan Kabar di localStorage.
 * @uses      Vitest, src/lib/persist.ts
 * @reason    Nilai tersimpan harus divalidasi dan aman saat storage gagal.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-08
 */
import { describe, expect, it } from 'vitest'
import { KABAR_STORAGE_KEY, loadKabarChoice, saveKabarChoice } from './persist'

type MemStorage = Pick<Storage, 'getItem' | 'setItem'>

function makeStorage(initial?: string): MemStorage {
  const map = new Map<string, string>()
  if (initial !== undefined) map.set(KABAR_STORAGE_KEY, initial)
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value)
    },
  }
}

const IDS = ['ketenangan', 'keberanian', 'keberuntungan']

describe('loadKabarChoice', () => {
  it('mengembalikan id yang dikenal', () => {
    expect(loadKabarChoice(IDS, makeStorage('keberanian'))).toBe('keberanian')
  })

  it('mengabaikan id yang tidak dikenal', () => {
    expect(loadKabarChoice(IDS, makeStorage('x-asli'))).toBeNull()
  })

  it('mengembalikan null saat belum ada pilihan', () => {
    expect(loadKabarChoice(IDS, makeStorage())).toBeNull()
  })

  it('mengembalikan null saat validIds kosong', () => {
    expect(loadKabarChoice([], makeStorage('ketenangan'))).toBeNull()
  })

  it('mengembalikan null saat storage null', () => {
    expect(loadKabarChoice(IDS, null)).toBeNull()
  })

  it('aman saat storage melempar', () => {
    const boom = {
      getItem: () => {
        throw new Error('denied')
      },
    }
    expect(loadKabarChoice(IDS, boom as unknown as MemStorage)).toBeNull()
  })
})

describe('saveKabarChoice', () => {
  it('menyimpan id yang kemudian bisa dibaca', () => {
    const storage = makeStorage()
    saveKabarChoice('keberuntungan', storage)
    expect(storage.getItem(KABAR_STORAGE_KEY)).toBe('keberuntungan')
  })

  it('aman saat storage melempar', () => {
    const boom = {
      setItem: () => {
        throw new Error('denied')
      },
    }
    expect(() => saveKabarChoice('x', boom as unknown as MemStorage)).not.toThrow()
  })

  it('tidak apa-apa saat storage null', () => {
    expect(() => saveKabarChoice('x', null)).not.toThrow()
  })
})
