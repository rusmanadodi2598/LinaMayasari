# Draft Desain: Segel Doodle dan Garis Bawah Nama Pengirim Surat (Phase 12C)

> Revisi 2026-12-19: latar surat menjadi malam; lihat 2026-12-19-surat-malam-design.md.

**Tanggal:** 2026-12-19
**Penulis:** Dodi Rusmana
**Status:** Setujui 2026-12-19 (arah disetujui di sesi kerja; gaya mengikuti pratinjau doodle art yang disetujui)
**Dokumen terkait:** `PRD.md` (FR-3, FR-11), `DESIGN.md` (Surat · Letter), `PHASES.md` (Phase 12C), `docs/doodle-art/preview-style.html` (referensi visual)

## Niat dan alasan

Sampul (12B) sudah memakai bahasa doodle; surat masih memakai segel geometris lama (dua setengah lingkaran CSS `rounded-full`). Fase ini menyelesaikan bagian surat: segel `31.12` diganti doodle dan nama pengirim diberi satu sapuan garis bawah, persis seperti pratinjau yang disetujui di `docs/doodle-art/`. Perilaku kartu tidak berubah (FR-3, FR-11).

## Referensi doodle art (sumber gaya, wajib diikuti)

Dari `docs/doodle-art/preview-style.html`:

**Segel (`.seal` / `.stamp`)**
- Kotak 76px di desktop, 58px di ponsel; `position:absolute; right:0; top:-20px` (ponsel `top:-10px`), `rotate(10deg)`.
- Lapisan amber: `background: radial-gradient(circle, var(--color-amber) 61%, transparent 62%)` membentuk bidang amber lembut di dalam garis pena.
- Garis doodle: SVG segel (dua lengkung yang sedikit berbeda) warna ink (`currentColor` = `--color-ink` di kertas).
- Label `31.12` di tengah: Fraunces 560, 17px desktop / 14px ponsel, warna ink.

**Tanda tangan (`.signature` / `.under`)**
- Nama pengirim italic Fraunces, `width:fit-content`, `margin-top:40px`.
- Di bawahnya garis doodle selebar nama (tinggi 16px, menempel dengan overlap 4px), stroke ink.

## Fitur

### F1. Segel doodle di surat

- Ganti blok segel lama di `src/sections/Letter.tsx` dengan komponen `src/components/LetterSeal.tsx`: dua elemen setengah (atas/bawah), masing-masing berisi (a) bidang amber radial-gradient, (b) SVG primitif `DoodleSeal` ink, dan (c) label `31.12` ink (teks HTML, bukan SVG).
- Setiap setengah memakai `clip-path` (atas `inset(0 0 50% 0)`, bawah `inset(50% 0 0 0)`) agar dua lengkung dan bidang amber ikut terpisah saat surat terbuka.
- Motion dipertahankan dari Phase 5B: atas `y:-11, rotate:-17°` (0,42 s), bawah `y:+11, rotate:+17°`, label memudar 0,22 s; `reduced-motion` durasi 0.
- Posisi: absolut kanan atas di dalam kolom teks surat (di luar elemen kertas yang di-`clip-path`, agar tidak terpotong saat terbuka).
- Segel dekoratif: `aria-hidden="true"` menyeluruh; `31.12` tidak harus dibacakan karena tanggal sudah diumumkan di sampul.
- Warna memakai token `--color-*` (aturan DESIGN.md), bukan hex.

### F2. Garis bawah nama pengirim

- Komponen `src/components/SenderSignature.tsx`: nama pengirim italic Fraunces (24px, dalam rentang 20–24px DESIGN.md) + SVG primitif `DoodleUnderline` selebar nama, tinggi 16px, stroke ink, menempel dengan overlap 4px.
- Tampil bersama badan surat (opacity badan, tanpa animasi menggambar, sesuai "coretan ikut kertas").
- Tidak ada hiasan di sela paragraf.

## Non-goals (fase ini)

- Sampul, hitung mundur, dan sequence kedatangan tidak diubah. Hitung mundur state "sebelum" di sampul dipertahankan dan diverifikasi lagi di QA (permintaan pengirim: halaman tunggu pertama tetap menampilkan hitung mundur sebelum surat terbuka).
- Selotip foto (12D), garis bawah pilihan Kabar + lilin doodle + amplop (12E), QA rilis (12F).
- Tidak menambah dependency; tidak menambah konten personal; segel tidak membawa informasi yang hanya ada di gambar.

## Keputusan pembuat kode (catatan)

- Ukuran/posisi presisi mengikuti pratinjau; bila render 320px kurang pas, sesuaikan hanya offset/ukuran, bentuk doodle tidak diubah.
- Nama pengirim pakai 24px italic (pratinjau 26px sedikit melebihi rentang DESIGN.md; 24px tetap dalam rentang).
