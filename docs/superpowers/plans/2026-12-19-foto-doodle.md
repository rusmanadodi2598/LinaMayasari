# Phase 12D: Foto Doodle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menerapkan tiga sentuhan doodle 12D di korsel foto: selotip di bingkai foto pertama, panah doodle di tombol korsel yang sejajar tengah foto, dan caption rapi sesuai tabel huruf.

**Architecture:** `PhotoFrame.tsx` mendapat `DoodleTape` (hanya `index === 0`) dan line-height caption 1,5. `PhotoCarousel.tsx` memakai `DoodleArrow` (dicerminkan untuk tombol kiri), menaikkan padding atas track agar selotip tidak terpotong, dan kontainer panah memakai kelas `.photo-arrows` di `src/index.css` yang menghitung tinggi foto dari `--photo-card-w`. Nol dependency baru.

**Tech Stack:** Vite 8, React 19, TypeScript 7 (strict), Tailwind CSS 4, Motion, Vitest 5, Biome.

**Spec:** `docs/superpowers/specs/2026-12-19-foto-doodle-design.md`

## Global Constraints

- Tanpa dependency npm baru. JS awal tetap < 150 KB gzip.
- Semua file baru/ubah di bawah 250 baris dan wajib header lengkap (`@since 2026-12-19` untuk file baru).
- Layer satu arah: `app -> section -> component -> hook/lib`; `component` tidak mengimpor `section`.
- Warna hanya token `--color-*` (`text-ivory`, `text-ink/70`, `bg-ink`, `border-ivory/30`), tanpa hex baru.
- Semua elemen doodle: `aria-hidden="true"`, `focusable="false"`, `pointer-events-none`, statis tanpa animasi.
- Perilaku korsel, drift Ken Burns, fokus, reduced-motion, dan hitung mundur sampul tidak berubah.
- Copy Indonesia, tanpa em dash; dokumen (`PHASES.md`, `DESIGN.md`, `PRD.md`) diperbarui di perubahan yang sama.

## Review Focus

1. **320px:** selotip bingkai pertama tidak menutupi foto (tepi bawah selotip di atas tepi atas foto), tidak terpotong area gulir track, dan tidak menambah scroll horizontal.
2. **Panah:** tombol 44 x 44 px tetap punya batas jelas dan `aria-label`; ikon `DoodleArrow` (kiri dicerminkan) menggantikan chevron; panah berada di tengah tinggi foto pada 320, 375, 768, dan 1440 px.
3. **Caption:** line-height 1,5 di caption asli dan placeholder; kontras `text-ink/70` di ivory >= 4,5:1.
4. **Perilaku:** geser bebas, satu halaman per klik, tombol disabled di ujung, drift hanya di foto aktif, reduced-motion.
5. **Layar sebelum:** di `?preview=0`, hitung mundur sampul tetap tampil dan korsel foto tetap tersembunyi sebelum surat dibuka.

---

### Task 1: Selotip di bingkai foto pertama (test-first)

**Files:**
- Create: `src/components/PhotoFrame.test.tsx`
- Modify: `src/components/PhotoFrame.tsx`

**Interfaces:**
- Consumes: `DoodleTape` dari `src/components/doodle/DoodleTape.tsx`, tipe `Photo`.
- Produces: `PhotoFrame({ photo, index })` dengan figure `relative` dan `DoodleTape` hanya saat `index === 0`.

- [ ] **Step 1: Tulis test yang gagal**

`src/components/PhotoFrame.test.tsx` (sertakan header file, `@layer test`, `@since 2026-12-19`):

```tsx
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { Photo } from '../content/types'
import { PhotoFrame } from './PhotoFrame'

const PHOTO: Photo = {
  id: 'foto-1',
  src: '/foto-1.webp',
  width: 480,
  height: 480,
  alt: 'Potret uji',
  caption: 'Caption uji',
}

const TAPE_PATH = 'M2 2L98 1'

for (const index of [0, 1, 2]) {
  describe(`PhotoFrame index=${index}`, () => {
    const markup = renderToStaticMarkup(<PhotoFrame photo={PHOTO} index={index} />)

    it('hanya bingkai pertama memakai selotip', () => {
      expect(markup.includes(TAPE_PATH)).toBe(index === 0)
    })

    it('figure jadi acuan posisi selotip', () => {
      expect(markup).toContain('relative')
    })
  })
}

describe('PhotoFrame selotip', () => {
  const markup = renderToStaticMarkup(<PhotoFrame photo={PHOTO} index={0} />)

  it('dekoratif dan tidak bisa difokus', () => {
    expect(markup).toContain('aria-hidden="true"')
    expect(markup).toContain('focusable="false"')
    expect(markup).toContain('pointer-events-none')
  })

  it('di tepi kiri atas bingkai dengan pena ivory', () => {
    expect(markup).toContain('-top-6')
    expect(markup).toContain('left-6')
    expect(markup).toContain('text-ivory')
  })

  it('tidak berisi NaN', () => {
    expect(markup).not.toContain('NaN')
  })
})
```

- [ ] **Step 2: Jalankan test, pastikan gagal**

Run: `npx vitest run src/components/PhotoFrame.test.tsx`
Expected: FAIL karena selotip belum ada (dan `relative` belum ada di figure).

- [ ] **Step 3: Implementasi `src/components/PhotoFrame.tsx`**

- Impor `DoodleTape` dari `./doodle/DoodleTape`.
- Perbarui `@uses` header: `React, src/content/types.ts, src/components/doodle/DoodleTape.tsx`.
- Figure: `className="relative flex h-full flex-col bg-ivory p-2 pb-3 text-ink"`.
- Sebagai anak pertama figure:
```tsx
{index === 0 ? (
  <DoodleTape className="absolute -top-6 left-6 w-20 -rotate-6 text-ivory" />
) : null}
```

- [ ] **Step 4: Jalankan test**

Run: `npx vitest run src/components/PhotoFrame.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/PhotoFrame.tsx src/components/PhotoFrame.test.tsx
git commit -m "feat: add doodle tape to the first photo frame"
```

---

### Task 2: Line-height caption 1,5 (test-first)

**Files:**
- Modify: `src/components/PhotoFrame.test.tsx`
- Modify: `src/components/PhotoFrame.tsx`

- [ ] **Step 1: Tambahkan test yang gagal**

Di `src/components/PhotoFrame.test.tsx`:

```tsx
const EMPTY: Photo = { id: 'foto-2', src: null, width: null, height: null, alt: null, caption: null }

describe('PhotoFrame caption', () => {
  const WITH = renderToStaticMarkup(<PhotoFrame photo={PHOTO} index={0} />)
  const WITHOUT = renderToStaticMarkup(<PhotoFrame photo={EMPTY} index={1} />)
  const NO_CAPTION = renderToStaticMarkup(<PhotoFrame photo={{ ...PHOTO, caption: null }} index={2} />)

  it('caption asli dan placeholder memakai line-height 1,5', () => {
    for (const markup of [WITH, WITHOUT]) {
      expect(markup).toContain('leading-normal')
      expect(markup).not.toContain('leading-relaxed')
    }
  })

  it('foto tanpa caption tidak merender figcaption', () => {
    expect(NO_CAPTION).not.toContain('<figcaption')
  })
})
```

- [ ] **Step 2: Jalankan test, pastikan gagal**

Run: `npx vitest run src/components/PhotoFrame.test.tsx`
Expected: FAIL karena masih `leading-relaxed`.

- [ ] **Step 3: Implementasi**

Ganti kedua `leading-relaxed` di `figcaption` (caption asli dan placeholder) menjadi `leading-normal`.

- [ ] **Step 4: Jalankan test**

Run: `npx vitest run src/components/PhotoFrame.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/PhotoFrame.tsx src/components/PhotoFrame.test.tsx
git commit -m "style: set photo caption line-height to 1.5"
```

---

### Task 3: Panah doodle sejajar tengah foto (test-first)

**Files:**
- Create: `src/components/PhotoCarousel.test.tsx`
- Modify: `src/components/PhotoCarousel.tsx`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: `DoodleArrow` dari `src/components/doodle/DoodleArrow.tsx`, `Photo`, `useActivePhoto`.
- Produces: kelas `.photo-arrows` di `src/index.css`; kedua tombol panah memakai `DoodleArrow`.

- [ ] **Step 1: Tulis test yang gagal**

`src/components/PhotoCarousel.test.tsx` (sertakan header file, `@layer test`, `@since 2026-12-19`):

```tsx
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { Photo } from '../content/types'
import { PhotoCarousel } from './PhotoCarousel'

function makePhoto(id: string): Photo {
  return { id, src: `/${id}.webp`, width: 480, height: 480, alt: `Foto ${id}`, caption: `Caption ${id}` }
}

const ARROW_PATH = 'M2 13Q13 11 26 12'
const OLD_CHEVRON = 'M15 5 8 12l7 7'

describe('PhotoCarousel dengan beberapa foto', () => {
  const markup = renderToStaticMarkup(<PhotoCarousel photos={[makePhoto('a'), makePhoto('b')]} />)

  it('memakai panah doodle, bukan chevron geometris', () => {
    expect(markup.match(new RegExp(ARROW_PATH, 'g'))?.length).toBe(2)
    expect(markup).not.toContain(OLD_CHEVRON)
  })

  it('panah kiri dicerminkan', () => {
    expect(markup).toContain('-scale-x-100')
  })

  it('kontainer panah memakai kelas photo-arrows dan tombol tetap 44 px', () => {
    expect(markup).toContain('photo-arrows')
    expect(markup).toContain('h-11 w-11')
    expect(markup).toContain('aria-label="Foto sebelumnya"')
    expect(markup).toContain('aria-label="Foto berikutnya"')
  })

  it('track memberi ruang untuk selotip dan korsel tetap dekat judul', () => {
    expect(markup).toContain('pt-8')
    expect(markup).toContain('mt-4')
    expect(markup).not.toContain('top-2')
  })

  it('tidak berisi NaN', () => {
    expect(markup).not.toContain('NaN')
  })
})

describe('PhotoCarousel dengan satu foto', () => {
  const markup = renderToStaticMarkup(<PhotoCarousel photos={[makePhoto('a')]} />)

  it('tidak menampilkan tombol panah', () => {
    expect(markup).not.toContain('photo-arrows')
    expect(markup).not.toContain('Foto berikutnya')
  })
})

describe('PhotoCarousel tanpa foto', () => {
  const markup = renderToStaticMarkup(<PhotoCarousel photos={[]} />)

  it('menampilkan keadaan kosong', () => {
    expect(markup).toContain('Belum ada foto untuk ditampilkan.')
    expect(markup).not.toContain('photo-arrows')
  })
})
```

- [ ] **Step 2: Jalankan test, pastikan gagal**

Run: `npx vitest run src/components/PhotoCarousel.test.tsx`
Expected: FAIL karena chevron masih geometris dan kelas `photo-arrows` belum ada.

- [ ] **Step 3: Implementasi `src/components/PhotoCarousel.tsx`**

- Impor `DoodleArrow` dari `./doodle/DoodleArrow`; perbarui `@uses` header.
- Pembungkus: `className="photo-carousel relative mt-4"`.
- Track: `className="photo-track flex list-none gap-4 overflow-x-auto pt-8 pb-6"`.
- Kontainer panah: `className="photo-arrows pointer-events-none absolute -left-6 -right-6 z-10 flex items-center justify-between sm:-left-10 sm:-right-10"` (hapus `top-2 bottom-6`).
- Tombol kiri: `<DoodleArrow className="h-5 w-6 -scale-x-100" />`.
- Tombol kanan: `<DoodleArrow className="h-5 w-6" />`.
- Hapus kedua `<svg viewBox="0 0 24 24">` chevron.

- [ ] **Step 4: Implementasi `src/index.css`**

Setelah blok `.photo-carousel`:

```css
.photo-arrows {
  top: 2.5rem;
  height: calc((var(--photo-card-w) - 1rem) * 1.25);
}
```

- [ ] **Step 5: Jalankan test**

Run: `npx vitest run src/components/PhotoCarousel.test.tsx`
Expected: PASS.

- [ ] **Step 6: Gate + baris**

Run: `wc -l src/components/PhotoFrame.tsx src/components/PhotoCarousel.tsx src/components/PhotoFrame.test.tsx src/components/PhotoCarousel.test.tsx && npm run lint && npm run typecheck && npm test && npm run build`
Expected: baris < 250; semua lulus; JS < 150 KB gzip.

- [ ] **Step 7: Commit**

```bash
git add src/components/PhotoCarousel.tsx src/components/PhotoCarousel.test.tsx src/index.css
git commit -m "feat: use doodle arrows centered on the photo in the carousel"
```

---

### Task 4: Dokumen (`DESIGN.md`, `PRD.md`, `PHASES.md`)

**Files:**
- Modify: `DESIGN.md`, `PRD.md`, `PHASES.md`

- [ ] **Step 1: `DESIGN.md`**

- Status: "Phase 12A sampai 12C selesai: sampul dan surat (versi malam) sudah memakai doodle; section lain belum diubah." menjadi "Phase 12A sampai 12D selesai: sampul, surat (versi malam), dan foto sudah memakai doodle; section lain belum diubah."
- Bagian 3 Foto kenangan: kalimat panah menjadi "Panah navigasi memakai panah doodle di dalam tombol berbatas jelas, berada di tepi layar, sejajar tengah foto." dan tambahkan "Caption memakai line-height 1,5 tanpa hiasan tambahan." setelah kalimat bingkai.

- [ ] **Step 2: `PRD.md`**

- FR-4: "Panah berada di tepi layar dan berada di tengah tinggi kartu." menjadi "Panah berada di tepi layar dan sejajar tengah foto."

- [ ] **Step 3: `PHASES.md`**

- Tabel sub-fase: baris 12D status "Belum" menjadi "Selesai".
- Status 12: "12A sampai 12C selesai. 12D sampai 12F belum dikerjakan." menjadi "12A sampai 12D selesai. 12E sampai 12F belum dikerjakan."
- Tambahkan setelah bagian 12C:

```md
### 12D: Foto doodle (selesai 2026-12-19)

**Files:** ubah `src/components/PhotoFrame.tsx`, `src/components/PhotoCarousel.tsx`, `src/index.css`; tambah `src/components/PhotoFrame.test.tsx`, `src/components/PhotoCarousel.test.tsx`; ubah `PHASES.md`, `DESIGN.md`, `PRD.md`.

- [x] Selotip `DoodleTape` (pena ivory, miring 6°) di sudut kiri atas bingkai foto pertama saja, di tepi bingkai bukan di atas foto; track korsel diberi `pt-8` agar tidak terpotong.
- [x] Tombol panah korsel memakai `DoodleArrow` (kiri dicerminkan) di dalam tombol 44 px berbatas jelas; kontainer panah sejajar tengah foto lewat `.photo-arrows` dan `--photo-card-w`.
- [x] Caption Instrument Sans 14 px, line-height 1,5, tanpa doodle tambahan.
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus; QA browser 320 sampai 1440.

**Acceptance (12D):** selotip hanya di bingkai pertama dan tidak menutupi foto; panah doodle sejajar tengah foto; caption tetap terbaca; perilaku korsel, drift, dan reduced-motion tidak berubah.

**Dependensi:** 12A.
```

- [ ] **Step 4: Commit**

```bash
git add DESIGN.md PRD.md PHASES.md
git commit -m "docs: record the doodle photo carousel"
```

---

### Task 5: QA gate (browser + kontras + hitung mundur)

**Files:**
- Tidak ada file sumber berubah (kecuali penyesuaian kecil dari temuan QA).

- [ ] **Step 1: Gate otomatis**

Run: `npm run lint && npm run typecheck && npm test && npm run build`
Expected: lulus; JS < 150 KB gzip.

- [ ] **Step 2: Kontras**

Run: `python3 /home/rusmanadodi/.agents/skills/antislop-human/contrast-check.py` untuk caption hasil campur `text-ink/70` di atas ivory.
Expected: caption >= 4,5:1 PASS.

- [ ] **Step 3: QA browser build produksi**

Playwright Chromium headless, `npm run preview`, lebar 320, 375, 768, 1440:
- `?preview=1`, klik `Buka surat`, gulir ke `#foto`: ukur bounding box foto pertama, selotip, dan tombol panah.
  - Tepi bawah selotip <= tepi atas foto (tidak menutupi foto).
  - Puncak selotip >= tepi atas track (tidak terpotong).
  - Pusat vertikal tombol panah == pusat vertikal foto (toleransi 2 px).
  - Tombol 44 x 44 px; ikon `DoodleArrow` ada di kedua tombol; `-scale-x-100` pada tombol kiri.
  - Tanpa scroll horizontal; tanpa error console.
- Klik panah kanan: track bergulir satu halaman; tombol kiri aktif; klik panah kiri kembali.
- `?preview=0`: hitung mundur dan teks "Surat terbuka pada 31 Desember 2026, 00.00 WIB." tetap tampil; `#foto` tersembunyi.
- Reduced motion: korsel dan foto tampil, drift tidak berjalan.
- Tangkapan layar 320 dan 1440.

- [ ] **Step 4: Catat hasil**

Jika perlu penyesuaian offset/ukuran (spec mengizinkan), commit perbaikan kecil lalu ulangi gate.

## Self-Review

- **Spec coverage:** selotip -> Task 1 + Task 3 (`pt-8`, `mt-4`); panah -> Task 3 + CSS; caption -> Task 2; dokumen -> Task 4; kontras + QA + hitung mundur -> Task 5.
- **Step scan:** nilai ukuran, posisi, warna, dan perintah verifikasi tertulis pasti.
- **Type consistency:** `DoodleTape`/`DoodleArrow` menerima `{ className }`; `PhotoFrame`/`PhotoCarousel` props tidak berubah.
- **Review Focus:** kelima butir diverifikasi di Task 5.
- **Proportion:** rencana setara perubahan (dua komponen kecil, satu aturan CSS, dokumen).
