# Pratinjau Doodle Art — 31 Desember 2026

Folder ini berisi pratinjau visual alur redesign kartu ulang tahun untuk Lina Mayasari. Pratinjau ini **bukan** kode aplikasi. Ia terpisah dari aplikasi React di cabang `main`.

## Isi folder

| File | Isi |
|---|---|
| `preview-style.html` | Pratinjau gaya doodle art tanpa hitung mundur, cocok untuk menilai gaya dan komposisi. |
| `preview-countdown.html` | Pratinjau lengkap dengan hitung mundur di bagian sebelum 31 Desember 2026. |
| `screenshots/desktop-style.png` | Tangkapan layar desktop 1366 × 820 dari pratinjau tanpa hitung mundur. |
| `screenshots/mobile-style.png` | Tangkapan layar ponsel 375 × 812 dari pratinjau tanpa hitung mundur. |
| `screenshots/desktop-countdown.png` | Tangkapan layar desktop 1366 × 820 dari pratinjau dengan hitung mundur. |
| `screenshots/mobile-countdown.png` | Tangkapan layar ponsel 375 × 812 dari pratinjau dengan hitung mundur. |

## Cara melihat

1. Unduh berkas HTML yang diinginkan ke komputer.
2. Buka berkas itu dengan peramban. Jadi tidak perlu menginstal aplikasi atau menjalankan npm.
3. Pratinjau berjalan sepenuhnya offline. Semua font, foto, dan musik disimpan di dalam berkas HTML. Tidak ada permintaan jaringan eksternal.
4. Setiap berkas HTML adalah salinan mandiri. Mengubahnya tidak memengaruhi aplikasi di `main`.

## Yang dapat dicoba

- Klik **Buka surat** untuk membuka surat, korsel foto, panel Kabar, lilin, dan pesan balas.
- Geser korsel foto atau pakai panah di sisi kanan dan kiri.
- Pilih salah satu opsi Kabar untuk membaca jawabannya.
- Klik **Tiup lilin** untuk memadamkan api dan membuka pesan penutup.
- Di `preview-countdown.html`, lihat hitung mundur di bawah kalimat pembuka. Tombol surat hanya muncul setelah tanggal ulang tahun dimulai.

## Perilaku waktu

Perilaku ini mengacu ke `DESIGN.md` dan aplikasi di `main`:

- Sebelum 31 Desember 2026: hitung mundur berjalan setiap detik.
- Tepat 00.00 WIB, 31 Desember 2026: hitung mundur berhenti dan tombol **Buka surat** muncul.
- Setelah 1 Januari 2027: surat tetap bisa dibuka sebagai arsip.

Pratinjau ini memakai waktu peramban. Membuka berkas sebelum 31 Desember 2026 akan menampilkan hitung mundur.

## Gambar dan konten

Foto, alinea, nama pengirim, dan pesan diambil dari konten aplikasi `LinaMayasari`. Pratinjau ini hanya menggambarkan cara tampil. Tidak ada data yang ditambahkan atau diubah.

## Status

- Pratinjau ini adalah dokumentasi dan referensi desain.
- Kode aplikasi belum diubah pada cabang ini.
- Gaya doodle art dan pelestarian hitung mundur sudah disetujui.
- Tahap berikutnya adalah penerapan ke kode aplikasi.

## Rujukan

- [DESIGN.md](../../DESIGN.md) — arah desain doodle art, palet, tipografi, dan anggaran warna.
- [README.md](../../README.md) — ringkasan aplikasi.
- [PHASES.md](../../PHASES.md) — riwayat pekerjaan dan kriteria penerimaan.
