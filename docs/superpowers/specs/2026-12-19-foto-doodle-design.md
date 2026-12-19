# Draft Desain: Foto Doodle (Phase 12D)

**Tanggal:** 2026-12-19
**Penulis:** Dodi Rusmana
**Status:** Disetujui 2026-12-19 (pemilik kartu menyetujui tiga poin: selotip bingkai pertama, panah korsel doodle, caption rapi)
**Dokumen terkait:** `DESIGN.md` (bagian 3 Foto kenangan, tabel Cara menggambar baris Kertas dan foto, tabel Huruf, Interaksi dan gerak), `PRD.md` (FR-4), `PHASES.md` (12D)

## Niat dan alasan

Phase 12A sudah menyiapkan `DoodleTape` dan `DoodleArrow`, tetapi belum dipakai di korsel foto. DESIGN meminta satu selotip bergerigi di tepi bingkai foto pertama dan panah navigasi yang tetap punya batas tombol jelas. 12D memakai dua primitif itu tanpa menambah aksen lain: anggaran "maksimal dua aksen kecil di sekitar gambar utama" habis di selotip dan panah, jadi caption dibiarkan bersih.

## Isi

### 1. Selotip bingkai pertama

- Hanya bingkai foto pertama (`index === 0`); bingkai lain polos.
- `DoodleTape` yang sudah ada dipasang di sudut kiri atas figure, `absolute -top-6 left-6 w-20 -rotate-6 text-ivory`.
- Figure menjadi `relative` supaya selotip menempel ke bingkai dan ikut terangkat saat kartu di-hover.
- Warna `text-ivory` (pena terang di malam hari): bagian selotip di atas latar ink terlihat, bagian di atas bingkai gading menyatu dengan kertas dan hanya menyisakan dua gurat ink tipis milik `DoodleTape`.
- Geometri "di tepi bingkai, bukan di atas foto": figure memberi padding 8 px (`p-2`), tinggi selotip 22,4 px, tepi bawah terjauh setelah rotasi ada di ~2,5 px dari tepi atas figure. Celah ke foto minimal ~5 px.
- Pangkal potong area gulir: track korsel memakai `pt-8` (32 px) dan pembungkus korsel `mt-4` (16 px), sehingga puncak selotip setelah rotasi (~28 px di atas tepi figure) tidak terpotong dan jarak judul ke foto tetap dekat seperti sebelumnya.
- Dekoratif: `aria-hidden="true"`, `focusable="false"`, `pointer-events-none` (sudah dibawa `DoodleTape`), statis tanpa animasi.

### 2. Panah korsel

- Chevron geometris di kedua tombol diganti `DoodleArrow` (viewBox 30x24) ukuran `h-5 w-6`; panah kiri dicerminkan dengan `-scale-x-100`.
- Tombol tetap 44 x 44 px (`h-11 w-11`) dengan `border border-ivory/30 bg-ink/85 text-ivory`, hover border amber, disabled `opacity-30`, dan `aria-label` yang sama. Batas tombol tetap jelas, coretan panah hanya berada di dalam tombol navigasi.
- Kontainer panah disejajarkan ke tengah foto, bukan tengah kartu termasuk caption. Aturan CSS baru di `src/index.css`:
  - `.photo-arrows { top: 2.5rem; height: calc((var(--photo-card-w) - 1rem) * 1.25); }`
  - `2.5rem` = `pt-8` track (32 px) + `p-2` figure (8 px) = tepi atas foto.
  - `(var(--photo-card-w) - 1rem)` = lebar foto (lebar kartu dikurangi padding kiri kanan figure); dikali 1,25 = tinggi rasio 4:5.
  - Kontainer tetap `absolute -left-6 -right-6 z-10 flex items-center justify-between sm:-left-10 sm:-right-10`, tanpa `top-2 bottom-6`.
  - Nilai mengikuti `--photo-card-w` di kedua breakpoint, jadi panah tetap di tengah foto saat lebar kartu berubah.

### 3. Caption

- Tetap Instrument Sans 14 px (`text-sm`), warna `text-ink/70` di atas gading.
- Line-height disamakan ke 1,5 (`leading-normal`, sebelumnya `leading-relaxed` 1,625) sesuai tabel Huruf DESIGN untuk caption.
- Berlaku untuk caption asli dan keterangan pengganti `[CAPTION n]` saat foto gagal atau kosong.
- Tanpa doodle tambahan di caption: anggaran dua aksen sudah dipakai selotip dan panah, dan garis bawah paragraf dilarang.

## Non-goals

- Tidak mengubah perilaku korsel: geser bebas di ponsel, satu halaman per klik, tombol disabled di ujung, drift Ken Burns foto aktif, reduced-motion.
- Tidak menutupi atau mewarnai ulang foto; tidak membuat foto pengganti.
- Tidak menambah selotip di bingkai kedua dan seterusnya.
- Tidak menyentuh section lain (Kabar, lilin, balasan).
- Tanpa dependency baru; JS tetap < 150 KB gzip.

## Kontras

- Caption `text-ink/70` di atas ivory: dihitung ulang dengan `contrast-check.py` saat QA; target >= 4,5:1.
- Panah: ikon dekoratif di dalam tombol ber-`aria-label`; batas tombol `border-ivory/40` di atas ink 3,42:1 (di atas 3:1 untuk batas kontrol) dan ikon `text-ivory` tetap terbaca.
- Selotip dekoratif dan `aria-hidden`, boleh di bawah 3:1.
