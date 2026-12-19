# Draft Desain: Surat Malam + Aksen Doodle (Revisi Phase 12C)

**Tanggal:** 2026-12-19
**Penulis:** Dodi Rusmana
**Status:** Setujui 2026-12-19 (keputusan pemilik kartu di sesi kerja: seragamkan warna surat dengan halaman sampul, perkuat sentuhan doodle di surat)
**Menggantikan bagian dari:** `docs/superpowers/specs/2026-12-19-surat-doodle-design.md` (asumsi "kertas gading" untuk surat)
**Dokumen terkait:** `DESIGN.md` (Surat, Warna dan bahan), `PRD.md` (FR-3, catatan grain), `PHASES.md` (12C)

## Niat dan alasan

Halaman surat adalah satu-satunya section yang terang di kartu yang serba malam, sehingga terasa seperti kertas putih asing di tengah alur. Keputusan pemilik kartu:
1. Surat diseragamkan ke halaman 1 (sampul malam): latar ink, teks terang, aksen amber.
2. Surat mendapat sentuhan doodle yang lebih kuat (terlihat masih polos): bingkai doodle, aksen bintang, dan salam italic dengan sapuan.

## Perubahan dari desain 12C awal

- Panel surat: `bg-ink text-ivory` (bukan lagi `bg-ivory text-ink`).
- Tekstur kertas (grain multiply) dihapus: tidak berfungsi di latar gelap dan identitas "kertas gading" diganti.
- Garis doodle di surat mengikuti bahasa sampul: pena terang di malam, aksen amber.
- Piringan amber segel diperbesar (`77%`) agar loop doodle ink tetap duduk di atas piringan.
- Aturan garis bawah diperluas: boleh di bawah salam, bukan hanya nama pengirim / pilihan Kabar.

## Isi

### Warna

- Section surat: `bg-ink text-ivory`, `border-y border-ivory/10`, seam atas dan bawah `warm` (satu suhu dengan section gelap lain).
- Salam: `text-ivory`, italic Fraunces.
- Paragraf: `text-ivory/80` (kontras ~10:1 di ink).
- `SenderSignature`: nama dan `DoodleUnderline` menjadi `text-ivory` (pena terang di malam).
- `LetterSeal`: piringan `radial-gradient(circle, var(--color-amber) 77%, transparent 79%)`; garis `DoodleSeal` tetap ink (duduk di atas piringan amber); label `31.12` tetap ink.
- Semua warna memakai token `--color-*`, tanpa hex.

### Doodle

- **Bingkai** (A): komponen baru `src/components/LetterFrame.tsx`: loop pena tangan dua-lengkung mengelilingi panel, `preserveAspectRatio="none"` + `non-scaling-stroke`, warna `text-ivory/30`, dekoratif (`aria-hidden`, `pointer-events-none`), statis tanpa animasi.
- **Aksen sudut** (B): gugus dua bintang doodle di kiri atas (satu amber terisi, satu ivory kecil); `DoodleSpark` ivory di kanan bawah. Tidak menabur bintang di belakang teks; badan surat tetap bersih.
- **Salam** (C): italic + `DoodleUnderline` selebar salam, `text-ivory`.
- Segel dan garis bawah tanda tangan dari 12C dipertahankan, hanya warna menyesuaikan.

## Non-goals

- Tidak mengubah perilaku surat: buka/tutup, fokus, reduced-motion, dan motion 5B tetap seperti sekarang.
- Tidak mengubah section lain (sampul, foto, Kabar, lilin, balasan).
- Hitung mundur di sampul (state sebelum) tetap tampil; tidak disentuh.
- Tanpa dependency baru.

## Kontras

- ivory di ink 16,1:1; ivory/80 di ink ~10:1; label ink di piringan amber 10,04:1.
- Garis doodle dekoratif (bingkai, bintang, spark, sapuan) dibolehkannya di bawah 3:1 karena dekoratif dan `aria-hidden`.
- Verifikasi dengan `contrast-check.py` saat QA.
