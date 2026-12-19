# Revisi Phase 12C: Surat Malam + Aksen Doodle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menyeragamkan halaman surat dengan warna malam sampul (latar ink, teks terang) dan menambah sentuhan doodle: bingkai panel, aksen bintang, dan salam italic dengan sapuan.

**Architecture:** Panel `Letter.tsx` berpindah dari kertas gading ke latar malam; `LetterSeal` dan `SenderSignature` menyesuaikan warna; satu komponen baru `LetterFrame` untuk bingkai doodle; aksen bintang dan spark memakai primitive 12A (`DoodleStar`, `DoodleSpark`, `DoodleUnderline`). Nol dependency baru.

**Tech Stack:** Vite 8, React 19, TypeScript 7 (strict), Tailwind CSS 4, Motion, Vitest 5, Biome.

**Spec:** `docs/superpowers/specs/2026-12-19-surat-malam-design.md`

## Global Constraints

- Tanpa dependency npm baru. JS awal tetap < 150 KB gzip.
- Semua file baru/ubah di bawah 250 baris dan wajib header lengkap (`@since 2026-12-19` untuk file baru).
- Layer satu arah: `app -> section -> component -> hook/lib`; `component` tidak mengimpor `section`.
- Warna hanya token `--color-*` (`text-ivory`, `text-ivory/80`, `bg-ink`, `border-ivory/10`, `var(--color-amber)`), tanpa hex baru.
- Semua elemen doodle baru: `aria-hidden="true"`, `focusable="false"`, `pointer-events-none`, statis tanpa animasi.
- Motion buka/tutup surat, fokus, dan reduced-motion tidak berubah.
- Copy Indonesia, tanpa em dash; dokumen (`PHASES.md`, `DESIGN.md`, `PRD.md`) diperbarui di perubahan yang sama.

## Review Focus

1. **Kontras di latar malam:** paragraf `text-ivory/80` di ink harus >= 4,5:1 (hitung dengan `contrast-check.py`); label `31.12` ink di piringan amber tetap >= 4,5:1.
2. **320px:** bingkai doodle (`inset-3`), gugus bintang kiri atas, dan spark kanan bawah tidak menabrak salam, paragraf, segel, atau tanda tangan; tidak ada scroll horizontal.
3. **Segel di malam:** piringan amber `77%` menutup loop `DoodleSeal` sehingga garis ink terbaca; dua setengah tetap terpisah saat dibuka.
4. **Surat dibuka/tertutup:** bingkai, bintang, dan spark ikut ter-`clip-path` bersama panel; tidak ada sisa terlihat saat tertutup; reduced-motion tetap instan.
5. **Hitung mundur sampul:** di `?preview=0`, hitung mundur dan teks "Surat terbuka pada 31 Desember 2026, 00.00 WIB." tetap tampil.

---

### Task 1: Komponen `LetterFrame` (test-first)

**Files:**
- Create: `src/components/LetterFrame.tsx`
- Test: `src/components/LetterFrame.test.tsx`

**Interfaces:**
- Consumes: tidak ada.
- Produces: `export function LetterFrame({ className }: { className?: string }): ReactElement`

- [ ] **Step 1: Tulis test yang gagal**

`src/components/LetterFrame.test.tsx` (sertakan header file, `@layer test`, `@since 2026-12-19`):

```tsx
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { LetterFrame } from './LetterFrame'

const CASES = [undefined, 'absolute inset-3 text-ivory/30']

for (const className of CASES) {
  describe(`LetterFrame className=${String(className)}`, () => {
    const markup = renderToStaticMarkup(<LetterFrame className={className} />)

    it('dekoratif dan tidak bisa difokus', () => {
      expect(markup).toContain('aria-hidden="true"')
      expect(markup).toContain('focusable="false"')
      expect(markup).toContain('pointer-events-none')
    })

    it('meregang mengikuti panel dengan stroke tetap', () => {
      expect(markup).toContain('preserveAspectRatio="none"')
      expect(markup).toContain('vector-effect="non-scaling-stroke"')
      expect(markup).toContain('stroke="currentColor"')
    })

    it('memuat dua lengkung dan className', () => {
      expect(markup.match(/<path/g)?.length).toBe(2)
      if (className) expect(markup).toContain(className)
    })

    it('tidak berisi NaN', () => {
      expect(markup).not.toContain('NaN')
    })
  })
}
```

- [ ] **Step 2: Jalankan test, pastikan gagal**

Run: `npx vitest run src/components/LetterFrame.test.tsx`
Expected: FAIL karena gagal resolve `./LetterFrame`.

- [ ] **Step 3: Implementasi `src/components/LetterFrame.tsx`**

- Root `<svg viewBox="0 0 100 100" preserveAspectRatio="none" className={`pointer-events-none ${className ?? ''}`} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">`.
- Dua `<path vectorEffect="non-scaling-stroke">`:
  - loop utama: `M6 10C30 4 70 4 94 7C98 35 98 68 95 93C70 97 30 97 6 93C2 70 2 35 5 9Q5 4 12 5`
  - sapuan kedua: `M9 13Q50 9 91 11M92 89Q50 93 9 90` dengan `strokeWidth={1.5}`

- [ ] **Step 4: Jalankan test, pastikan lulus**

Run: `npx vitest run src/components/LetterFrame.test.tsx`
Expected: PASS (2 kasus).

- [ ] **Step 5: Commit**

```bash
git add src/components/LetterFrame.tsx src/components/LetterFrame.test.tsx
git commit -m "feat: add doodle frame for the night letter"
```

---

### Task 2: Surat jadi malam (recolor, test-first)

**Files:**
- Modify: `src/sections/Letter.tsx`
- Modify: `src/components/SenderSignature.tsx`
- Modify: `src/components/LetterSeal.tsx`
- Modify: `src/styles/motion.css`
- Test: `src/components/SenderSignature.test.tsx`, `src/components/LetterSeal.test.tsx`

**Interfaces:**
- Consumes: tidak ada.
- Produces: tidak ada ekspor baru.

- [ ] **Step 1: Tulis test yang gagal**

Tambahkan di `src/components/SenderSignature.test.tsx` (dalam describe yang ada):

```tsx
    it('memakai warna ivory untuk latar malam', () => {
      expect(markup).toContain('text-ivory')
    })
```

Tambahkan di `src/components/LetterSeal.test.tsx` (dalam describe yang ada):

```tsx
    it('piringan amber menutup loop doodle', () => {
      expect(markup).toContain('var(--color-amber) 77%')
    })
```

- [ ] **Step 2: Jalankan test, pastikan gagal**

Run: `npx vitest run src/components/SenderSignature.test.tsx src/components/LetterSeal.test.tsx`
Expected: FAIL, `text-ivory` dan `var(--color-amber) 77%` belum ada.

- [ ] **Step 3: Recolor**

- `src/components/SenderSignature.tsx`: ganti `text-ink` menjadi `text-ivory` pada `<p>` dan `DoodleUnderline`.
- `src/components/LetterSeal.tsx`: `AMBER_FIELD` menjadi `radial-gradient(circle, var(--color-amber) 77%, transparent 79%)`.
- `src/sections/Letter.tsx`:
  - section: `border-y border-amber/20 bg-ivory text-ink` menjadi `border-y border-ivory/10 bg-ink text-ivory`.
  - kedua `SceneSeam`: `tone="shade"` menjadi `tone="warm"`.
  - hapus `<div className="paper-grain" aria-hidden="true" />`.
  - paragraf: `text-ink/80` menjadi `text-ivory/80`.
- `src/styles/motion.css`: hapus blok `.paper-grain { ... }`.

- [ ] **Step 4: Jalankan test, pastikan lulus**

Run: `npm test`
Expected: PASS semua.

- [ ] **Step 5: Commit**

```bash
git add src/sections/Letter.tsx src/components/SenderSignature.tsx src/components/LetterSeal.tsx src/styles/motion.css src/components/SenderSignature.test.tsx src/components/LetterSeal.test.tsx
git commit -m "feat: unify the letter panel with the night cover"
```

---

### Task 3: Aksen doodle surat (A + B + C)

**Files:**
- Modify: `src/sections/Letter.tsx`

**Interfaces:**
- Consumes: `LetterFrame` (Task 1), `DoodleStar`, `DoodleSpark`, `DoodleUnderline` dari `src/components/doodle/`.
- Produces: tidak ada ekspor baru.

- [ ] **Step 1: Pasang bingkai (A)**

Di dalam `m.div` kertas, sebelum `LetterSeal`: `<LetterFrame className="absolute inset-3 text-ivory/30 sm:inset-5" />`; impor `LetterFrame` dari `../components/LetterFrame`.

- [ ] **Step 2: Pasang aksen sudut (B)**

- Kiri atas (sebelum `LetterSeal`):
```tsx
<div
  aria-hidden="true"
  className="pointer-events-none absolute left-5 top-6 flex items-start gap-1.5 sm:left-8 sm:top-9"
>
  <DoodleStar filled className="w-5 text-amber sm:w-6" />
  <DoodleStar className="mt-4 w-3 text-ivory/70" />
</div>
```
- Kanan bawah (setelah `m.div` body, di dalam `div.relative.z-10`):
```tsx
<DoodleSpark className="absolute bottom-6 right-5 w-[88px] text-ivory/60 sm:bottom-8 sm:right-8" />
```

- [ ] **Step 3: Salam italic + sapuan (C)**

Ganti blok h2 menjadi:
```tsx
<div className="mt-8 w-fit">
  <h2 id="letter-title" className="font-display text-4xl italic leading-tight sm:text-5xl">
    {card.greeting}
  </h2>
  <DoodleUnderline className="-mt-1 block h-4 w-full text-ivory" />
</div>
```
Impor `DoodleSpark`, `DoodleStar`, `DoodleUnderline` dari `../components/doodle/...`.

- [ ] **Step 4: Gate + baris**

Run: `wc -l src/sections/Letter.tsx && npm run lint && npm run typecheck && npm test && npm run build`
Expected: baris < 250; semua lulus; JS < 150 KB gzip.

- [ ] **Step 5: Commit**

```bash
git add src/sections/Letter.tsx
git commit -m "feat: add doodle frame, star accents, and italic greeting to the letter"
```

---

### Task 4: Dokumen (`DESIGN.md`, `PRD.md`, `PHASES.md`)

**Files:**
- Modify: `DESIGN.md`, `PRD.md`, `PHASES.md`
- Modify: `docs/superpowers/specs/2026-12-19-surat-doodle-design.md` (catatan revisi)

- [ ] **Step 1: `DESIGN.md`**

- Konsep: "Sampulnya biru malam, bagian dalamnya kertas gading. Di atas latar gelap, gambar seperti dibuat dengan pena gel putih. Di kertas, penanya berganti tinta biru tua." menjadi "Sampul dan suratnya biru malam; gambar di keduanya seperti dibuat dengan pena gel putih, dengan amber sebagai aksen."
- Tabel "Cara menggambar" baris "Garis bawah": "Di bawah nama pengirim atau jawaban Kabar yang dipilih." menjadi "Di bawah nama pengirim, salam surat, atau jawaban Kabar yang dipilih."
- "Warna dan bahan": kalimat "Di kertas, pakai ink untuk teks, garis kontrol dan fokus. Segel amber boleh berada di kertas karena dekoratif, dengan tulisan ink." menjadi "Di malam, teks dan garis pena memakai ivory, amber menandai segel dan aksi penting. Segel amber dengan tulisan ink."
- "Surat · Letter": "lembar gading terbuka dari atas" menjadi "panel malam terbuka dari atas"; tambahkan kalimat: "Surat memakai latar malam yang sama dengan sampul: bingkai doodle di tepi panel, gugus bintang kecil di kiri atas, sapuan pena di kanan bawah, salam italic dengan satu sapuan, nama pengirim dengan satu sapuan. Bagian tengah surat tetap bersih."
- Status: "Phase 12A sampai 12C selesai: sampul dan surat sudah memakai doodle" menjadi "Phase 12A sampai 12C selesai: sampul dan surat (versi malam) sudah memakai doodle".

- [ ] **Step 2: `PRD.md`**

- Ganti kalimat "Panel surat memakai grain halus (CSS/SVG, tanpa gambar) agar terasa seperti kertas. Statis, tidak mengganggu kontras atau reduced-motion." menjadi "Panel surat memakai latar malam yang sama dengan sampul (tanpa grain kertas), dengan bingkai doodle dan aksen sudut yang statis, tidak mengganggu kontras atau reduced-motion."
- Kalimat "Panel ivory, tipografi Fraunces, satu segel amber." menjadi "Panel malam, tipografi Fraunces, satu segel amber."
- FR-11: "segel `31.12` yang pecah dan kertas yang terangkat" menjadi "segel `31.12` yang pecah dan panel yang terangkat".

- [ ] **Step 3: `PHASES.md`**

Di blok 12C: tambahkan baris `**Revisi 2026-12-19:** surat diseragamkan ke latar malam sampul; bingkai doodle, gugus bintang kiri atas, spark kanan bawah, salam italic dengan sapuan.` dan perluas **Files** dengan `src/components/LetterFrame.tsx` (+ tes), `src/components/SenderSignature.tsx`, `src/components/LetterSeal.tsx`, `src/styles/motion.css`.

- [ ] **Step 4: Catatan di spec lama**

Tambahkan di baris setelah judul `2026-12-19-surat-doodle-design.md`: `> Revisi 2026-12-19: latar surat menjadi malam; lihat 2026-12-19-surat-malam-design.md.`

- [ ] **Step 5: Commit**

```bash
git add DESIGN.md PRD.md PHASES.md docs/superpowers/specs/2026-12-19-surat-doodle-design.md
git commit -m "docs: record the night letter and doodle accents"
```

---

### Task 5: QA gate (browser + kontras + hitung mundur)

**Files:**
- Tidak ada file sumber berubah.

- [ ] **Step 1: Gate otomatis**

Run: `npm run lint && npm run typecheck && npm test && npm run build`
Expected: lulus; JS < 150 KB gzip.

- [ ] **Step 2: Kontras**

Run: `python3 /home/rusmanadodi/.agents/skills/antislop-human/contrast-check.py "#F4EBDD" "#0A101C"` dan `"#0A101C" "#E7B45C"` (setelah campur alpha ivory/80 di ink).
Expected: ivory di ink 16,1:1 PASS; ink di amber 10,04:1 PASS; ivory/80 di ink >= 4,5:1 PASS.

- [ ] **Step 3: QA browser build produksi**

Playwright Chromium headless, `npm run preview`, lebar 320, 375, 768, 1440:
- `?preview=1`, klik `Buka surat`, tunggu 1 s: panel surat berlatar ink (bukan ivory), teks terang, bingkai doodle terlihat, gugus bintang kiri atas + spark kanan bawah terlihat, salam italic dengan sapuan, segel doodle dengan piringan amber, garis bawah nama tampil; tanpa scroll horizontal; tanpa error console.
- Tidak ada tumpang tindih antara bintang/bingkai dengan salam/teks (ukur bounding box teks vs aksen).
- `?preview=0`: hitung mundur dan teks "Surat terbuka pada 31 Desember 2026, 00.00 WIB." tetap tampil.
- Reduced motion: buka surat, semua tampil langsung.
- Tangkapan layar 320 dan 1440.

- [ ] **Step 4: Catat hasil**

Jika perlu penyesuaian offset/ukuran (spec mengizinkan), commit perbaikan kecil lalu ulangi gate.

## Self-Review

- **Spec coverage:** warna → Task 2; bingkai → Task 1 + Task 3; aksen sudut → Task 3; salam italic + sapuan → Task 3; dokumen → Task 4; kontras + QA + hitung mundur → Task 5.
- **Step scan:** nilai ukuran, posisi, warna, dan perintah verifikasi tertulis pasti.
- **Type consistency:** `LetterFrame({ className })` dipakai Task 1 dan Task 3; primitive 12A dipakai apa adanya.
- **Review Focus:** kelima butir diverifikasi di Task 5.
- **Proportion:** rencana setara perubahan (1 komponen kecil, recolor, aksen, dokumen).
