# Phase 12C: Surat Doodle (Segel + Garis Bawah Nama Pengirim) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengganti segel geometris di surat dengan segel doodle dan menambah garis bawah doodle pada nama pengirim, mengikuti pratinjau `docs/doodle-art/preview-style.html`.

**Architecture:** Dua komponen kecil di `src/components/` (`LetterSeal`, `SenderSignature`) memakai primitive 12A (`DoodleSeal`, `DoodleUnderline`) dan token warna yang ada; `src/sections/Letter.tsx` menganimasikannya dengan variant Motion yang sama seperti sekarang. Nol dependency baru.

**Tech Stack:** Vite 8, React 19, TypeScript 7 (strict), Tailwind CSS 4, Motion, Vitest 5, Biome.

**Spec:** `docs/superpowers/specs/2026-12-19-surat-doodle-design.md`

## Global Constraints

- Tanpa dependency npm baru. JS awal tetap < 150 KB gzip.
- Semua file baru/ubah di bawah 250 baris dan wajib header lengkap (`@file`, `@for`, `@uses`, `@reason`, `@author` Dodi Rusmana, `@layer`, `@stability`, `@since 2026-12-19` untuk file baru).
- Layer satu arah: `app -> section -> component -> hook/lib`; `component` tidak mengimpor `section`.
- Warna hanya token `--color-*` (`var(--color-amber)`, `var(--color-ink)`), tanpa hex baru.
- Segel dan garis bawah dekoratif: `aria-hidden="true"`, `focusable="false"`, `pointer-events-none`; label `31.12` tetap teks HTML di dalam wadah `aria-hidden`.
- Motion buka/tutup persis seperti 5B: atas `y:-11, rotate:-17°` 0,42 s; bawah `y:+11, rotate:+17°` 0,42 s; label pudar 0,22 s; duration 0 saat reduced-motion.
- Nama pengirim 24px italic Fraunces (dalam rentang 20–24px DESIGN.md); garis bawah 16px tinggi, overlap 4px, stroke ink.
- Tidak mengubah struktur/motion cover (`Hero`) atau hitung mundur state "sebelum".
- Copy Indonesia, tanpa em dash; dokumen (`PHASES.md`, `DESIGN.md`) diperbarui di commit yang sama dengan kode.

## Review Focus

1. **320px:** segel absolut kanan atas 58px (`-top-2.5`) tidak menabrak judul `Untuk Lina,` (rata kiri) dan tidak membuat scroll horizontal; garis bawah selebar nama tidak melebihi kolom.
2. **Posisi absolut di dalam kertas ter-`clip-path`:** saat tertutup/terbuka, segel tidak terpotong (berada di dalam padding atas kertas, bukan di luar kotak clip).
3. **Reduced-motion:** segel dan label langsung pada state akhir; surat tetap tampil penuh tanpa transform.
4. **Pembaca layar:** seluruh segel (termasuk `31.12`) `aria-hidden="true"`; judul surat tetap `aria-labelledby="letter-title"`; fokus tetap pindah ke awal surat.
5. **Hitung mundur halaman tunggu (permintaan pengirim):** di `?preview=0` sebelum 31 Desember 2026, countdown hari/jam/menit/detik dan baris "Surat terbuka pada 31 Desember 2026, 00.00 WIB." tetap tampil di sampul setelah perubahan ini.

---

### Task 1: Komponen `LetterSeal` (test-first)

**Files:**
- Create: `src/components/LetterSeal.tsx`
- Test: `src/components/LetterSeal.test.tsx`

**Interfaces:**
- Consumes: `m` dari `motion/react`; `DoodleSeal` dari `./doodle/DoodleSeal` (props `{ className?: string }`, svg `aria-hidden`, `stroke="currentColor"`, `fill="none"`).
- Produces:
  - `export type LetterSealProps = { open: 'open' | 'closed'; reduced: boolean }`
  - `export function LetterSeal({ open, reduced }: LetterSealProps): ReactElement`

- [ ] **Step 1: Tulis test yang gagal**

`src/components/LetterSeal.test.tsx` (sertakan header file, `@layer test`, `@since 2026-12-19`):

```tsx
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { LetterSeal } from './LetterSeal'

const CASES: ['closed' | 'open', boolean][] = [
  ['closed', false],
  ['open', false],
  ['closed', true],
  ['open', true],
]

for (const [state, reduced] of CASES) {
  describe(`LetterSeal ${state} reduced=${reduced}`, () => {
    const markup = renderToStaticMarkup(<LetterSeal open={state} reduced={reduced} />)

    it('dekoratif dan tersembunyi dari pembaca layar', () => {
      expect(markup).toContain('aria-hidden="true"')
    })

    it('memuat label 31.12, dua setengah segel, dan dua clip-path', () => {
      expect(markup).toContain('31.12')
      expect(markup.match(/<svg/g)?.length).toBe(2)
      expect(markup.match(/clip-path/g)?.length).toBe(2)
    })

    it('memakai bidang amber token dan garis ink', () => {
      expect(markup).toContain('var(--color-amber)')
      expect(markup).toContain('text-ink')
    })

    it('tidak berisi NaN', () => {
      expect(markup).not.toContain('NaN')
    })
  })
}
```

- [ ] **Step 2: Jalankan test, pastikan gagal**

Run: `npx vitest run src/components/LetterSeal.test.tsx`
Expected: FAIL karena gagal resolve `./LetterSeal`.

- [ ] **Step 3: Implementasi `src/components/LetterSeal.tsx`**

Struktur (nilai persis dari spec):
- Root `<div aria-hidden="true" className="absolute right-0 -top-2.5 h-[58px] w-[58px] rotate-[10deg] min-[741px]:-top-5 min-[741px]:h-[76px] min-[741px]:w-[76px]">`.
- Dua `m.span` setengah (`initial={false} animate={open} variants={top|bottom} className="absolute inset-0"`), `style` clip: atas `clipPath: 'inset(0% 0% 50% 0%)'`, bawah `'inset(50% 0% 0% 0%)'`. Isi tiap setengah: `<span className="absolute inset-0" style={{ background: 'radial-gradient(circle, var(--color-amber) 61%, transparent 62%)' }} />` dan `<DoodleSeal className="absolute inset-0 h-full w-full text-ink" />`.
- Label: `m.span` (`initial={false} animate={open} variants={label}`) `className="absolute inset-0 grid place-items-center font-display text-sm [font-weight:560] text-ink min-[741px]:text-[17px]"` berisi `31.12`.
- Variant di dalam komponen memakai `reduced`:
  - `top`: closed `{ y: 0, rotate: 0 }`; open `{ y: -11, rotate: -17, transition: { duration: reduced ? 0 : 0.42 } }`
  - `bottom`: closed `{ y: 0, rotate: 0 }`; open `{ y: 11, rotate: 17, transition: { duration: reduced ? 0 : 0.42 } }`
  - `label`: closed `{ opacity: 1 }`; open `{ opacity: 0, transition: { duration: reduced ? 0 : 0.22 } }`

- [ ] **Step 4: Jalankan test, pastikan lulus**

Run: `npx vitest run src/components/LetterSeal.test.tsx`
Expected: PASS (4 kasus).

- [ ] **Step 5: Commit**

```bash
git add src/components/LetterSeal.tsx src/components/LetterSeal.test.tsx
git commit -m "feat: add doodle letter seal component"
```

---

### Task 2: Komponen `SenderSignature` (test-first)

**Files:**
- Create: `src/components/SenderSignature.tsx`
- Test: `src/components/SenderSignature.test.tsx`

**Interfaces:**
- Consumes: `DoodleUnderline` dari `./doodle/DoodleUnderline` (props `{ className?: string }`, svg `viewBox="0 0 180 16"`, `preserveAspectRatio="none"`).
- Produces: `export function SenderSignature({ name }: { name: string }): ReactElement`

- [ ] **Step 1: Tulis test yang gagal**

`src/components/SenderSignature.test.tsx` (sertakan header file, `@layer test`, `@since 2026-12-19`):

```tsx
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SenderSignature } from './SenderSignature'

const CASES = ['Dodi Rusmana', 'Nama Pendek', 'Nama Pengirim Yang Cukup Panjang']

for (const name of CASES) {
  describe(`SenderSignature "${name}"`, () => {
    const markup = renderToStaticMarkup(<SenderSignature name={name} />)

    it('menampilkan nama secara italic dengan font display', () => {
      expect(markup).toContain(name)
      expect(markup).toContain('italic')
      expect(markup).toContain('font-display')
    })

    it('memuat garis bawah doodle yang dekoratif', () => {
      expect(markup).toContain('<svg')
      expect(markup).toContain('viewBox="0 0 180 16"')
      expect(markup).toContain('aria-hidden="true"')
      expect(markup).toContain('focusable="false"')
    })

    it('tidak berisi NaN', () => {
      expect(markup).not.toContain('NaN')
    })
  })
}
```

- [ ] **Step 2: Jalankan test, pastikan gagal**

Run: `npx vitest run src/components/SenderSignature.test.tsx`
Expected: FAIL karena gagal resolve `./SenderSignature`.

- [ ] **Step 3: Implementasi `src/components/SenderSignature.tsx`**

Markup (nilai persis dari spec):
```tsx
<div className="mt-10 w-fit">
  <p className="font-display text-2xl italic text-ink">{name}</p>
  <DoodleUnderline className="-mt-1 block h-4 w-full text-ink" />
</div>
```

- [ ] **Step 4: Jalankan test, pastikan lulus**

Run: `npx vitest run src/components/SenderSignature.test.tsx`
Expected: PASS (3 kasus).

- [ ] **Step 5: Commit**

```bash
git add src/components/SenderSignature.tsx src/components/SenderSignature.test.tsx
git commit -m "feat: add doodle underline under sender signature"
```

---

### Task 3: Pasang di `src/sections/Letter.tsx`

**Files:**
- Modify: `src/sections/Letter.tsx`

**Interfaces:**
- Consumes: `LetterSeal` (Task 1), `SenderSignature` (Task 2).
- Produces: tidak ada ekspor baru.

- [ ] **Step 1: Ganti segel lama**

Di `Letter.tsx`: hapus blok `<div className="relative h-12 w-12" aria-hidden="true">...</div>` (dua `m.span` `bg-amber` + label) dan hapus konstanta `sealTop`, `sealBottom`, `sealLabel`. Tambahkan `<LetterSeal open={open} reduced={reduced} />` sebagai anak pertama `<div className="relative z-10">` (sebelum `m.div` body), lalu impor `LetterSeal` dari `../components/LetterSeal`.

- [ ] **Step 2: Ganti nama pengirim**

Ganti `<p className="mt-12 font-display text-xl">{card.sender}</p>` dengan `<SenderSignature name={card.sender} />` dan impor dari `../components/SenderSignature`. `body` variant tetap membungkusnya.

- [ ] **Step 3: Verifikasi tidak ada sisa mati dan batas baris**

Run: `wc -l src/sections/Letter.tsx && grep -n "sealTop\|sealBottom\|sealLabel\|bg-amber" src/sections/Letter.tsx`
Expected: baris < 250; grep tidak menemukan sisa segel lama.

- [ ] **Step 4: Jalankan seluruh gate**

Run: `npm run lint && npm run typecheck && npm test && npm run build`
Expected: semua lulus; JS gzip < 150 KB.

- [ ] **Step 5: Commit**

```bash
git add src/sections/Letter.tsx
git commit -m "feat: apply doodle seal and signature to the letter"
```

---

### Task 4: Dokumen (`PHASES.md`, `DESIGN.md`)

**Files:**
- Modify: `PHASES.md`
- Modify: `DESIGN.md`

- [ ] **Step 1: Perbarui `PHASES.md`**

- Status Phase 12: `**Status 2026-12-19:** 12A dan 12B selesai. 12C sampai 12F belum dikerjakan.` → `**Status 2026-12-19:** 12A sampai 12C selesai. 12D sampai 12F belum dikerjakan.`
- Baris tabel `| 12C | Surat: segel doodle, garis bawah nama pengirim | Belum |` → `| 12C | Surat: segel doodle, garis bawah nama pengirim | Selesai |`
- Tambah setelah blok 12B:

```markdown
### 12C: Surat doodle (selesai 2026-12-19)

**Files:** tambah `src/components/LetterSeal.tsx`, `src/components/SenderSignature.tsx` (+ tes render); ubah `src/sections/Letter.tsx`; ubah `PHASES.md`, `DESIGN.md`.

- [x] Segel `31.12` memakai bidang amber radial-gradient + garis ink `DoodleSeal` (dua lengkung berbeda), kanan atas kolom surat, miring 10°; saat dibuka dua setengah terpisah dan label memudar.
- [x] Nama pengirim italic Fraunces + `DoodleUnderline` selebar nama, stroke ink, ikut badan surat.
- [x] Motion buka/tutup dan reduced-motion dipertahankan; tanpa dependency baru.
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus; QA browser 320 sampai 1440 dan hitung mundur state sebelum di sampul tetap tampil.

**Acceptance (12C):** segel dan tanda tangan sesuai pratinjau doodle; perilaku buka/tutup surat, fokus, dan reduced-motion tidak berubah.

**Dependensi:** 12B.
```

- [ ] **Step 2: Perbarui status `DESIGN.md`**

`**Status:** ... Phase 12A dan 12B selesai: sampul malam sudah memakai doodle; section lain belum diubah. ...` → `**Status:** ... Phase 12A sampai 12C selesai: sampul dan surat sudah memakai doodle; section lain belum diubah. ...`

- [ ] **Step 3: Commit**

```bash
git add PHASES.md DESIGN.md
git commit -m "docs: mark phase 12C done"
```

---

### Task 5: QA gate (browser + hitung mundur)

**Files:**
- Tidak ada file sumber berubah.

- [ ] **Step 1: Gate otomatis**

Run: `npm run lint && npm run typecheck && npm test && npm run build`
Expected: lulus; laporan ukuran build JS < 150 KB gzip.

- [ ] **Step 2: QA browser build produksi**

Jalankan `npm run preview` lalu dengan Playwright (Chromium headless) pada lebar 320, 375, 768, 1440:
- `?preview=1`, klik `Buka surat`, tunggu 700 ms: segel terlihat di kanan atas kolom surat (miring), label `31.12` terbaca, garis bawah tampil di bawah `Dodi Rusmana`; tidak ada scroll horizontal; tidak ada error console.
- `?preview=0` (sebelum 31 Desember 2026): hitung mundur hari/jam/menit/detik dan teks "Surat terbuka pada 31 Desember 2026, 00.00 WIB." tampil di sampul.
- Emulasi `reducedMotion: 'reduce'`: buka surat, segel dan isi tampil langsung tanpa transform.
- Ambil tangkapan layar bukti (320 dan 1440).

Expected: semua kondisi lolos; tidak ada overflow (`scrollWidth === clientWidth`).

- [ ] **Step 3: Catat hasil**

Jika ada penyesuaian offset/ukuran (spec mengizinkan), commit perbaikan kecil dan ulangi gate.

## Self-Review

- **Spec coverage:** F1 segel doodle → Task 1 + Task 3; F2 garis bawah → Task 2 + Task 3; referensi pratinjau (ukuran/posisi/warna) → Task 1 + Task 2; non-goal hitung mundur → Task 5 Step 2; dokumen → Task 4.
- **Step scan:** tiap langkah memuat nilai pasti (ukuran, warna, motion) dan perintah verifikasi; tidak ada "TBD".
- **Type consistency:** `LetterSealProps { open: 'open' | 'closed'; reduced: boolean }` dan `SenderSignature({ name: string })` dipakai sama di Task 1–3.
- **Review Focus:** kelima butir diuji/diverifikasi di Task 5 Step 2 (320px, posisi clip, reduced-motion, a11y, hitung mundur).
- **Proportion:** rencana setara dengan ukuran perubahan (2 komponen kecil + integrasi + dokumen).
