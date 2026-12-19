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
import {
  BALAS_DRAFT_KEY,
  clearKabarChoice,
  KABAR_STORAGE_KEY,
  loadBalasDraft,
  loadKabarChoice,
  saveBalasDraft,
  saveKabarChoice,
} from './persist'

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

describe('clearKabarChoice', () => {
  it('menghapus pilihan tersimpan', () => {
    const map = new Map<string, string>([[KABAR_STORAGE_KEY, 'keberanian']])
    const storage = {
      getItem: (key: string) => map.get(key) ?? null,
      setItem: (key: string, value: string) => {
        map.set(key, value)
      },
      removeItem: (key: string) => {
        map.delete(key)
      },
    }
    clearKabarChoice(storage as unknown as MemStorage)
    expect(loadKabarChoice(IDS, storage as unknown as MemStorage)).toBeNull()
    expect(map.has(KABAR_STORAGE_KEY)).toBe(false)
  })

  it('mengosongkan nilai saat removeItem tidak tersedia', () => {
    const storage = makeStorage('keberanian')
    clearKabarChoice(storage)
    expect(loadKabarChoice(IDS, storage)).toBeNull()
  })

  it('aman saat storage null atau melempar', () => {
    expect(() => clearKabarChoice(null)).not.toThrow()
    const boom = {
      getItem: () => null,
      setItem: () => undefined,
      removeItem: () => {
        throw new Error('denied')
      },
    }
    expect(() => clearKabarChoice(boom as unknown as MemStorage)).not.toThrow()
  })
})

describe('draft balasan', () => {
  it('menyimpan lalu membaca draft', () => {
    const storage = makeStorage()
    saveBalasDraft('halo Dodi', storage)
    expect(loadBalasDraft(storage)).toBe('halo Dodi')
  })

  it('memakai key balas-draft', () => {
    const storage = makeStorage()
    saveBalasDraft('a', storage)
    expect(storage.getItem(BALAS_DRAFT_KEY)).toBe('a')
  })

  it('mengembalikan string kosong saat belum ada draft', () => {
    expect(loadBalasDraft(makeStorage())).toBe('')
  })

  it('memotong draft sangat panjang di 300 karakter', () => {
    const storage = makeStorage()
    saveBalasDraft('x'.repeat(500), storage)
    expect(loadBalasDraft(storage)).toHaveLength(300)
  })

  it('aman saat storage null', () => {
    expect(loadBalasDraft(null)).toBe('')
    expect(() => saveBalasDraft('x', null)).not.toThrow()
  })

  it('aman saat storage melempar', () => {
    const getBoom = {
      getItem: () => {
        throw new Error('denied')
      },
    }
    expect(loadBalasDraft(getBoom as unknown as MemStorage)).toBe('')

    const setBoom = {
      setItem: () => {
        throw new Error('denied')
      },
    }
    expect(() => saveBalasDraft('x', setBoom as unknown as MemStorage)).not.toThrow()
  })
})
