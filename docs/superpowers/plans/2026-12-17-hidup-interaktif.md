# Phase 11: Kartu Lebih Hidup dan Interaktif (Gestur Tiup + Drift Foto) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menambah dua sentuhan hidup pada kartu: meniup lilin lewat geser ke atas di api, dan drift Ken Burns halus pada foto aktif.

**Architecture:** Logika murni dipisah ke `src/lib` (diuji TDD), interaksi DOM dibungkus hook kecil di `src/hooks`, dan tampilan disambungkan di `Candle.tsx` dan `PhotoCarousel.tsx`. Tidak ada dependency baru. Drift foto adalah pengecualian ambient yang dicatat (satu elemen, mati di reduced-motion), pola sama seperti denyut beat Phase 7.

**Tech Stack:** Vite 8, React 19, TypeScript 7 (strict), Tailwind CSS 4, Vitest 5, Biome.

**Spec:** `docs/superpowers/specs/2026-12-17-hidup-interaktif-design.md`

## Global Constraints

- Tanpa dependency npm baru. JS awal tetap < 150 KB gzip.
- Setiap file baru/ubah di bawah 250 baris dan wajib header lengkap (`@file`, `@for`, `@uses`, `@reason`, `@author` Dodi Rusmana, `@layer`, `@stability`, `@since`). File baru: `@since 2026-12-17`.
- Layer satu arah: `app -> section -> component -> hook/lib`. `lib` tanpa React.
- `prefers-reduced-motion`: drift foto statis; gestur tiup tetap bekerja (meniup adalah perubahan state, bukan motion).
- Tidak ada `any`, `@ts-ignore`, atau non-null assertion tanpa alasan.
- Copy yang dilihat penerima memakai Bahasa Indonesia, tanpa em dash, tanpa emoji dekoratif.
- Keyboard dan pembaca layar tetap: tombol "Tiup lilin" tetap kontrol utama; gestur hanya lapisan pointer.
- Logika murni di `src/lib` diuji TDD dengan tabel kasus (3 sampai 5 variasi).

## Review Focus

Input/keadaan yang belum ditutup unit test (tidak ada jsdom/Testing Library di proyek); masing-masing diverifikasi di browser pada task pemiliknya.

1. Geser di atas api saat halaman bisa scroll: `touch-action: none` harus menahan scroll halaman selama gestur, supaya swipe tidak meniup lilin sekaligus menggulir.
2. `pointercancel` (jari keluar / browser mengambil alih): tidak boleh memicu tiup; tombol dan gestur berikutnya tetap bekerja.
3. Pengguna keyboard: `Tab`/`Space`/`Enter` di tombol tetap meniup; gestur pointer tidak menyerobot fokus.
4. Reduced-motion: foto aktif diam (tanpa animasi), dan tiup lilin tetap bekerja.
5. Deteksi foto aktif: hanya foto paling depan yang ber-drift; saat section tersembunyi, kartu yang salah tidak ikut beranimasi.

---

### Task 1: Logika gestur tiup (test-first)

**Files:**
- Create: `src/lib/blow.ts`
- Test: `src/lib/blow.test.ts`

**Interfaces:**
- Consumes: tidak ada.
- Produces:
  - `export type SwipeSample = { x: number; y: number; t: number }`
  - `export type BlowThresholds = { minUpPx: number; minVelocity: number; maxDurationMs: number }`
  - `export const BLOW_THRESHOLDS: BlowThresholds` (nilai `48`, `0.15`, `700`)
  - `export function classifyBlowGesture(samples: readonly SwipeSample[], thresholds?: BlowThresholds): boolean`

- [ ] **Step 1: Tulis test yang gagal**

`src/lib/blow.test.ts` (sertakan header file):

```ts
import { describe, expect, it } from 'vitest'
import { classifyBlowGesture } from './blow'
import type { SwipeSample } from './blow'

const cases: [string, SwipeSample[], boolean][] = [
  ['tanpa sampel', [], false],
  ['satu sampel', [{ x: 10, y: 100, t: 0 }], false],
  ['tap pendek', [{ x: 10, y: 100, t: 0 }, { x: 10, y: 92, t: 90 }], false],
  ['geser lambat', [{ x: 10, y: 200, t: 0 }, { x: 10, y: 150, t: 900 }], false],
  ['swipe ke atas cepat', [{ x: 10, y: 220, t: 0 }, { x: 12, y: 130, t: 280 }], true],
  ['geser horizontal', [{ x: 10, y: 120, t: 0 }, { x: 130, y: 110, t: 280 }], false],
  ['geser ke bawah', [{ x: 10, y: 100, t: 0 }, { x: 10, y: 190, t: 280 }], false],
]

describe('classifyBlowGesture', () => {
  for (const [name, samples, expected] of cases) {
    it(name, () => {
      expect(classifyBlowGesture(samples)).toBe(expected)
    })
  }

  it('durasi nol tidak dianggap tiupan', () => {
    expect(classifyBlowGesture([{ x: 10, y: 200, t: 0 }, { x: 10, y: 100, t: 0 }])).toBe(false)
  })
})
```

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

Run: `npx vitest run src/lib/blow.test.ts`
Expected: FAIL, "classifyBlowGesture is not a function" atau modul tidak ditemukan.

- [ ] **Step 3: Implementasi `classifyBlowGesture` di `src/lib/blow.ts`**

Aturan, urut:
1. `samples.length < 2` -> `false`.
2. `first = samples[0]`, `last = samples[samples.length - 1]`.
3. `duration = last.t - first.t`; `duration <= 0` atau `duration > thresholds.maxDurationMs` -> `false`.
4. `up = first.y - last.y`; `up < thresholds.minUpPx` -> `false`.
5. `Math.abs(last.x - first.x) > up` -> `false` (harus vertikal dominan).
6. `up / duration < thresholds.minVelocity` -> `false`.
7. Selain itu `true`.

Sertakan header file dan `BLOW_THRESHOLDS` sebagai default parameter.

- [ ] **Step 4: Jalankan test untuk memastikan lulus**

Run: `npx vitest run src/lib/blow.test.ts`
Expected: PASS (8 test).

- [ ] **Step 5: Commit**

```bash
git add src/lib/blow.ts src/lib/blow.test.ts
git commit -m "feat: add blow gesture classifier"
```

---

### Task 2: Hook gestur tiup dan sambungkan ke lilin

**Files:**
- Create: `src/hooks/useBlowGesture.ts`
- Modify: `src/sections/Candle.tsx`

**Interfaces:**
- Consumes: `classifyBlowGesture`, `SwipeSample` dari `src/lib/blow.ts` (Task 1).
- Produces: `export function useBlowGesture(ref: RefObject<HTMLElement | null>, enabled: boolean, onBlow: () => void): void`

- [ ] **Step 1: Implementasi `useBlowGesture` di `src/hooks/useBlowGesture.ts`**

Perilaku: saat `enabled`, pasang listener `pointerdown`, `pointerup`, dan `pointercancel` pada `ref.current`. Simpan sampel awal `{ x: e.clientX, y: e.clientY, t: performance.now() }` di `useRef` saat `pointerdown`. Saat `pointerup`, kirim `[start, end]` ke `classifyBlowGesture`; bila `true`, panggil `onBlow`. `pointercancel` cukup menghapus sampel awal. `onBlow` disimpan di ref agar listener tidak di-bind ulang tiap render. Bersihkan listener saat `enabled` berubah atau unmount.

- [ ] **Step 2: Sambungkan ke `src/sections/Candle.tsx`**

- Tambah `const figureRef = useRef<HTMLDivElement>(null)` dan panggil `useBlowGesture(figureRef, !isBlown, handleBlow)`.
- Pasang `ref={figureRef}` pada `div` pembungkus lilin (`relative mt-16 flex flex-col items-center`), dan tambah kelas `touch-none` hanya saat `!isBlown` (menahan scroll halaman selama swipe).
- Tambah petunjuk copy di atas tombol, tampil hanya saat `!isBlown`: `<p className="mt-5 text-xs text-muted">Seret ke atas di api untuk meniup.</p>` (Bahasa Indonesia, tanpa em dash).
- Jaga tombol "Tiup lilin" / "Nyalakan lagi" tetap apa adanya.

- [ ] **Step 3: Verifikasi statis**

Run: `npm run typecheck` lalu `npm run test`
Expected: PASS tanpa error.

- [ ] **Step 4: Verifikasi di browser (Review Focus 1, 2, 3)**

Run: `npm run dev`, lalu di 320px dan 1440px, dengan lilin menyala:
- Swipe ke atas cepat di api -> lilin padam dan pesan penutup muncul; halaman tidak ikut menggulir.
- Swipe horizontal atau ke bawah di api -> tidak terjadi apa-apa.
- Mulai swipe lalu lepas di luar (atau batalkan) -> tidak meniup.
- Fokus ke tombol dengan `Tab`, tekan `Enter` -> lilin padam seperti sebelumnya.
Catat hasil click-through ini.

- [ ] **Step 5: Commit**

```bash
git add src/hooks/useBlowGesture.ts src/sections/Candle.tsx
git commit -m "feat: blow the candle with an upward swipe"
```

---

### Task 3: Logika foto aktif (test-first)

**Files:**
- Create: `src/lib/active.ts`
- Test: `src/lib/active.test.ts`

**Interfaces:**
- Consumes: tidak ada.
- Produces: `export function pickMostVisible(ratios: readonly number[]): number`

- [ ] **Step 1: Tulis test yang gagal**

`src/lib/active.test.ts` (sertakan header file):

```ts
import { describe, expect, it } from 'vitest'
import { pickMostVisible } from './active'

const cases: [string, number[], number][] = [
  ['tanpa rasio', [], 0],
  ['semua nol', [0, 0, 0], 0],
  ['tengah paling terlihat', [0.2, 0.9, 0.4], 1],
  ['seri pakai indeks terkecil', [0.8, 0.8, 0.1], 0],
  ['terakhir paling terlihat', [0, 0, 0.5], 2],
]

describe('pickMostVisible', () => {
  for (const [name, ratios, expected] of cases) {
    it(name, () => {
      expect(pickMostVisible(ratios)).toBe(expected)
    })
  }
})
```

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

Run: `npx vitest run src/lib/active.test.ts`
Expected: FAIL, modul tidak ditemukan.

- [ ] **Step 3: Implementasi `pickMostVisible` di `src/lib/active.ts`**

Kembalikan indeks nilai terbesar; pada seri kembalikan indeks terkecil; array kosong mengembalikan `0`. Sertakan header file.

- [ ] **Step 4: Jalankan test untuk memastikan lulus**

Run: `npx vitest run src/lib/active.test.ts`
Expected: PASS (5 test).

- [ ] **Step 5: Commit**

```bash
git add src/lib/active.ts src/lib/active.test.ts
git commit -m "feat: add most-visible photo picker"
```

---

### Task 4: Hook foto aktif, CSS drift, dan sambungkan ke korsel

**Files:**
- Create: `src/hooks/useActivePhoto.ts`
- Modify: `src/components/PhotoCarousel.tsx`
- Modify: `src/styles/motion.css`

**Interfaces:**
- Consumes: `pickMostVisible` dari `src/lib/active.ts` (Task 3).
- Produces: `export function useActivePhoto(ref: RefObject<HTMLElement | null>, count: number): number`

- [ ] **Step 1: Implementasi `useActivePhoto` di `src/hooks/useActivePhoto.ts`**

Perilaku: buat `IntersectionObserver` dengan `root: ref.current`, `threshold: [0, 0.25, 0.5, 0.75, 1]`. Amati setiap anak dari `ref.current`. Simpan array rasio sepanjang `count` di ref, perbarui rasio target dari `entry.intersectionRatio`, lalu set state `pickMostVisible(ratios)`. Nilai awal `0`. Bila `count === 0` atau `IntersectionObserver` tidak tersedia, kembalikan `0`. Reset saat `count` berubah; putuskan observer saat unmount.

- [ ] **Step 2: Tambah CSS drift di `src/styles/motion.css`**

```css
@keyframes photo-drift {
  from {
    transform: scale(1.02);
  }
  to {
    transform: scale(1.05);
  }
}

/* Loop terbatas satu elemen (pengecualian ambient, pola sama seperti beat):
   hanya foto aktif, hanya saat motion diizinkan. */
@media (prefers-reduced-motion: no-preference) {
  .photo-card--drift img {
    animation: photo-drift 12s ease-in-out infinite alternate;
    will-change: transform;
  }
}
```

- [ ] **Step 3: Sambungkan ke `src/components/PhotoCarousel.tsx`**

- Panggil `const activeIndex = useActivePhoto(trackRef, photos.length)`.
- Pada `<li>`, tambah kelas `photo-card--drift` hanya saat `index === activeIndex` (pertahankan kelas yang sudah ada, termasuk hover translate; drift ada di `img`, jadi tidak bentrok).

- [ ] **Step 4: Verifikasi statis**

Run: `npm run typecheck` lalu `npm run build`
Expected: PASS.

- [ ] **Step 5: Verifikasi di browser (Review Focus 4, 5)**

Run: `npm run dev`, buka hari H (`?preview=1`), buka surat supaya korsel tampil:
- Foto paling depan ber-zoom sangat halus; geser korsel, foto yang aktif berganti yang ber-drift.
- Tidak ada horizontal overflow di 320, 375, 768, dan 1440.
- Aktifkan reduced-motion (devtools) -> semua foto diam.
Catat hasil click-through ini.

- [ ] **Step 6: Commit**

```bash
git add src/hooks/useActivePhoto.ts src/components/PhotoCarousel.tsx src/styles/motion.css
git commit -m "feat: add ken burns drift to the active photo"
```

---

### Task 5: Dokumen dan Delivery Gate

**Files:**
- Modify: `PHASES.md`
- Modify: `PRD.md`
- Modify: `DESIGN.md`

**Interfaces:**
- Consumes: hasil Task 1 sampai 4.
- Produces: dokumen yang sinkron; laporan Delivery Gate.

- [ ] **Step 1: Update `PHASES.md`**

Tambah bagian `## Phase 11: Gestur tiup dan drift foto` dengan status, ruang lingkup (F1 gestur tiup, F2 drift foto), keputusan (D1 shake follow-up, D3 chime follow-up), task, dan acceptance. Catat goyangan HP (DeviceMotion) dan chime sebagai follow-up.

- [ ] **Step 2: Update `PRD.md`**

Tambah `FR-22` (gestur tiup lewat geser ke atas, tombol tetap kontrol utama) dan `FR-23` (drift Ken Burns pada foto aktif, statis di reduced-motion). Catat chime dan shake sebagai ide lanjutan di bagian "Di luar scope" atau catatan.

- [ ] **Step 3: Update `DESIGN.md`**

Tambah catatan pengecualian ambient: drift foto aktif adalah loop terbatas satu elemen, hanya saat musik tidak relevan, mati di `prefers-reduced-motion`. Sebut gestur tiup di deskripsi scene lilin.

- [ ] **Step 4: Jalankan gate penuh**

Run: `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`
Expected: semua PASS.

- [ ] **Step 5: Delivery Gate antislop**

Jalankan gate dengan bukti:
- R-26: setiap kontrol bekerja; gestur dan tombol sama-sama melakukan tiup; tidak ada kontrol mati.
- R-32: tombol tetap fokus dan bisa diaktifkan keyboard; `:focus-visible` masih amber.
- R-03/R-19: tidak ada overflow 320 sampai 1440; drift hanya satu elemen; reduced-motion statis.
- R-25: tidak ada perubahan warna/kontras.
- R-34: tidak ada tema baru yang diperkenalkan.
- Tanpa dependency baru; tanpa request eksternal; tanpa error console.

- [ ] **Step 6: Commit**

```bash
git add PHASES.md PRD.md DESIGN.md
git commit -m "docs: record phase 11 blow gesture and photo drift"
```
