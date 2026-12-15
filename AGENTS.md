# AGENTS.md: Aturan Wajib untuk AI Coding Agent (LinaMayasari)

> Dokumen ini berlaku untuk seluruh kode di repo ini. Baca sebelum membuat atau mengubah file. Jika sebuah perubahan tidak bisa memenuhi aturan ini, pecah pekerjaannya; jangan bypass.

**Stack:** Vite 8 · React 19 · TypeScript 7 · Tailwind CSS 4 · Motion · canvas-confetti · @fontsource
**Versi:** 1.0 · **Terakhir diperbarui:** 2026-12-06 · **Status:** Active

## Sebelum Menulis Kode

1. Baca `DESIGN.md` untuk arah visual, palette, tipografi, dan dials.
2. Baca `PRD.md` untuk scope, state, dan acceptance criteria.
3. Baca `PHASES.md` untuk fase yang sedang dikerjakan.
4. Baca file ini untuk aturan teknis.
5. Untuk pekerjaan UI, copy, atau aksesibilitas, ikuti sistem antislop dari `AGENTS.md` workspace dan skill di `~/.agents/skills/`.

Jika perubahan mengubah scope, state, atau arah desain, `PRD.md` / `DESIGN.md` / `PHASES.md` harus diperbarui di perubahan yang sama.

## 1. Aturan Source Code

### 1.1 Batas 250 Baris per File

Setiap file source baru atau yang diubah di `src/**` dan file config di root harus di bawah 250 baris.

- [ ] Cek jumlah baris sebelum mengedit.
- [ ] Berhenti menambah logika di sekitar 200 baris; pecah sebelum terpaksa.
- [ ] Build/CI gagal jika file source yang diubah melewati 250 baris.
- [ ] Pengecualian: file generated, asset, dan konten di `src/content/**/*.md`. Konten bukan source code; tetap jaga keterbacaan.
- [ ] File JSON (`package.json`, `tsconfig*.json`) dikecualikan karena JSON tidak mendukung komentar.

Perintah cek:

```bash
find src -type f \( -name '*.ts' -o -name '*.tsx' -o -name '*.css' \) -print0 | xargs -0 wc -l | sort -nr | head -30
wc -l index.html vite.config.ts
```

Alasan: file yang mendekati 250 baris biasanya mencampur beberapa tanggung jawab. Pecah sebelum batas tercapai.

### 1.2 Header Wajib Setiap File

Setiap file source baru atau yang diubah harus punya header. Contoh TS/TSX:

```ts
/**
 * @file      src/components/Countdown.tsx
 * @for       Menampilkan sisa waktu menuju 31 Desember 2026.
 * @uses      React, src/lib/date.ts, token dari src/index.css
 * @reason    Memberi struktur waktu sebelum surat terbuka.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-06
 */
```

- [ ] `@file` sesuai path relatif dari root repo.
- [ ] `@for` satu kalimat, tanggung jawab saja, tanpa detail implementasi.
- [ ] `@uses` dependensi utama, bukan setiap import.
- [ ] `@reason` alasan file ini ada, bukan apa yang dilakukannya.
- [ ] `@author` tetap `Dodi Rusmana <rusmanadodi@kentangtech.com>`.
- [ ] `@layer` salah satu: `app | section | component | hook | lib | content | style | config | test`.
- [ ] `@stability` salah satu: `experimental | stable | deprecated`. `deprecated` butuh `@deprecated-reason` dan `@deprecated-since`.
- [ ] `@since` tanggal ISO saat file pertama dibuat; jangan ubah saat edit.
- [ ] CSS memakai `/* ... */`, HTML memakai `<!-- ... -->`.
- [ ] File JSON dikecualikan.

### 1.3 Bahasa Error dan Copy

- Copy yang dilihat penerima memakai Bahasa Indonesia.
- Error developer, nama variabel, komentar teknis, dan log memakai Bahasa Inggris.
- Jangan menampilkan stack trace, path file, atau pesan internal ke penerima.
- Error state yang terlihat penerima harus menjelaskan apa yang gagal dan apa langkah berikutnya, dalam Bahasa Indonesia.

### 1.4 Type Safety

- `tsconfig` memakai `strict: true`. Jangan menurunkan strictness untuk menghindari error.
- `any` dilarang. Di boundary yang tidak diketahui, pakai `unknown` lalu validasi.
- `@ts-ignore` dan `@ts-expect-error` dilarang tanpa alasan tertulis dan tiket.
- Jangan pakai non-null assertion (`!`) untuk menutupi kemungkinan `null`. Cek nilainya.
- Konten personal diketik di `src/content/`, bukan string tersebar di komponen.
- Query param seperti `?preview=1` divalidasi sebelum dipakai.
- Semua data dari luar (URL, file konten, localStorage jika ada) divalidasi di satu fungsi boundary.

### 1.5 Pemisahan Layer

Alur satu arah: `app -> section -> component -> hook/lib`.

- `src/app/` untuk komposisi halaman dan provider.
- `src/sections/` untuk scene besar: hero, letter, photos, candle.
- `src/components/` untuk elemen yang dipakai ulang.
- `src/hooks/` untuk state dan efek React.
- `src/lib/` untuk logika murni tanpa React: tanggal, format, validasi.
- `src/content/` untuk teks dan data personal.
- `src/styles/` untuk token dan style global.

Aturan:

- [ ] `lib` tidak mengimpor React atau komponen.
- [ ] `components` tidak mengimpor `sections`.
- [ ] Tidak ada import melingkar.
- [ ] Logika tanggal tidak ditulis di dalam JSX.
- [ ] Komponen tidak melakukan fetch. Tidak ada backend di proyek ini.

### 1.6 Resilience dan State

- [ ] Setiap UI yang menampilkan data punya empty, loading, dan error state yang jelas (R-27 antislop).
- [ ] Gambar punya fallback dan alt text. Jika gagal dimuat, tampilkan placeholder yang jujur.
- [ ] Tidak ada tombol atau tautan mati. Setiap kontrol punya perilaku nyata (R-26).
- [ ] Error boundary di level app menangkap error render dan menampilkan pesan yang bisa dibaca.
- [ ] `prefers-reduced-motion` dihormati di semua animasi.
- [ ] Tanggal memakai zona `Asia/Jakarta` dan diuji di batas hari.
- [ ] Tidak ada `console.log` yang tertinggal di production.

### 1.7 Konten dan Aset

- [ ] Tidak ada konten personal yang dikarang. Nama, kenangan, foto, dan pesan datang dari pengirim.
- [ ] Placeholder ditulis jelas: `[PESAN PENGIRIM]`, `[FOTO 1]`, `[CAPTION 1]`.
- [ ] Foto dikompres ke WebP/AVIF, punya dimensi eksplisit, dan dimuat lazy jika di bawah lipatan.
- [ ] Tidak ada request ke pihak ketiga saat halaman dibuka. Font di-host sendiri.
- [ ] Tidak ada analytics, cookie, atau pelacakan.
- [ ] `noindex, nofollow` ada di `index.html`.

### 1.8 Security (Frontend)

- [ ] Dilarang `dangerouslySetInnerHTML`, `innerHTML`, `eval`, atau `new Function` dengan input apa pun.
- [ ] Tidak ada secret, token, atau kredensial di kode client. Semua yang dikirim ke browser dianggap publik.
- [ ] Lockfile (`package-lock.json`) di-commit. Review dependency baru sebelum dipasang.
- [ ] Tidak ada script pihak ketiga, analytics, atau iframe eksternal.
- [ ] URL param divalidasi dan tidak pernah dimasukkan ke DOM mentah.
- [ ] CSP dan header keamanan ditambahkan saat deploy (Phase 5).

## 2. Testing dan Kualitas

### 2.1 TDD untuk Logika dan Interaksi

- [ ] Logika tanggal, state waktu, dan validasi konten ditest sebelum atau bersama implementasi.
- [ ] Setiap test memakai tabel kasus (minimal 3 sampai 5 variasi), bukan satu input statis.
- [ ] Kasus mencakup nilai normal, batas, kosong/null, dan nilai ekstrem jika relevan.
- [ ] Tidak ada `test.skip`, `describe.skip`, atau test yang dikomentari di diff yang di-merge.
- [ ] `npm run test` dan `npm run build` lulus sebelum diserahkan.
- [ ] Interaksi kunci diuji dengan Testing Library atau Playwright.

### 2.2 Component dan Content-Driven

- [ ] Setiap section ada karena kontennya, bukan karena template.
- [ ] Tidak ada komponen yang hanya ada untuk mengisi layout kosong.
- [ ] Nama komponen mencerminkan peran nyata: `Countdown`, `Letter`, `PhotoStrip`, `Candle`, bukan `Card1`, `Section2`.
- [ ] Konten dipisahkan dari presentasi. Surat dan caption ada di `src/content/`, bukan di JSX.

### 2.3 Kontrak Konten

- [ ] Tipe konten didefinisikan di `src/content/types.ts`.
- [ ] Data konten memakai `satisfies` agar typo dan field hilang gagal di build.
- [ ] Perubahan bentuk konten memperbarui tipe dan semua pemakai dalam perubahan yang sama.

## 3. UI, Copy, dan Aksesibilitas

- [ ] Ikuti `DESIGN.md`: palette, tipografi, dials, dan motif.
- [ ] Ikuti antislop mode `during`. Baca skill UI, copywriting, human, dan layoutmobile sebelum mengerjakan UI.
- [ ] Tidak ada em dash di teks yang ditulis agent.
- [ ] Kontras teks minimal 4.5:1; teks besar minimal 3:1. Verifikasi dengan `contrast-check.py`.
- [ ] Semua kontrol bisa dijangkau dengan keyboard dan punya focus state yang terlihat.
- [ ] Tap target minimal 44 x 44 px.
- [ ] Tidak ada horizontal overflow di 320px sampai 1440px.
- [ ] Copy tidak memakai buzzword, emoji dekoratif, atau klaim palsu.
- [ ] Delivery Gate antislop harus PASS sebelum rilis.

## 4. Stack dan Performa

- **Vite 8** untuk build dan dev server.
- **React 19 + TypeScript 7** untuk UI.
- **Tailwind CSS 4** untuk styling, tanpa runtime CSS-in-JS.
- **Motion** untuk animasi yang punya alasan.
- **canvas-confetti** untuk satu momen perayaan.
- **@fontsource-variable** untuk Fraunces dan Instrument Sans.
- **Biome** untuk lint dan format.
- **Vitest + Testing Library + Playwright** untuk test.
- **Static hosting** (Vercel, Netlify, atau GitHub Pages). Tanpa backend.

Aturan performa:

- [ ] LCP adalah teks tanggal, bukan gambar.
- [ ] JS awal di bawah 150 KB gzip sebelum foto.
- [ ] Font di-subset dan di-preload seperlunya.
- [ ] Gambar punya `width`/`height` untuk mencegah layout shift.
- [ ] Tidak menambah dependency baru tanpa alasan yang ditulis di PR/commit.

## 5. Dokumentasi

- [ ] Perubahan scope, state, atau desain memperbarui `PRD.md`, `DESIGN.md`, atau `PHASES.md` di perubahan yang sama.
- [ ] Commit/PR menyebut dokumen mana yang dicek dan apakah perlu update.
- [ ] `AGENTS.md` ini tidak diedit ad hoc; perubahan mengikuti review yang sama.

## Checklist Kepatuhan per Perubahan

- [ ] File source di bawah 250 baris.
- [ ] Header lengkap di setiap file source.
- [ ] Tidak ada `any`, `@ts-ignore`, atau non-null assertion tanpa alasan.
- [ ] Layer dan import sesuai aturan.
- [ ] Test tabel lulus; tidak ada test yang di-skip.
- [ ] Tidak ada konten personal palsu.
- [ ] Empty/loading/error state ada.
- [ ] Keyboard, focus, kontras, dan reduced motion dicek.
- [ ] Build dan lint lulus.
- [ ] Dokumen terkait diperbarui atau ditandai N/A.
