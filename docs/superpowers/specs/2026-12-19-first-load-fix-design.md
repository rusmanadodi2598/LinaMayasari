# Spesifikasi Perbaikan Glitch Muat Pertama (Phase 18)

**Tanggal:** 2026-12-19
**Kartu:** Lina Mayasari, 31 Desember 2026
**Status:** Disetujui dan selesai

## Masalah

Pada buka pertama atau refresh, sampul sempat tampil tidak utuh sebelum lengkap:

- Header "Kartu untuk Lina" dan ikon amplop belum muncul.
- Paragraf "Hari terakhir tahun ini adalah hari ulang tahunmu." belum muncul.
- Ilustrasi surat di kanan belum muncul.
- Oval tanggal tampil sebagai garis vertikal tipis di kiri angka `31` (hasil `.reveal.wipe` dengan `scaleX(0.04)` sebelum digores).
- Keempat angka hitung mundur tampil redup dan bergeser (kelas `countdown-tick` sudah aktif sejak render pertama).
- Semua elemen tersebut kemudian menyusul masuk selama ±1 detik.

## Akar Masalah

1. Elemen di atas lipatan memakai `.reveal` / `.wipe` / `.draw` yang menyembunyikan elemen (`opacity: 0`, `scaleX(0.04)`, atau `stroke-dashoffset: 1`) sampai `useRevealObserver` menandai `data-revealed` setelah paint pertama, ditambah jeda `--reveal-delay` 160–520 ms dan durasi 0,6 dtk.
2. `Countdown` memasang kelas `countdown-tick` pada render pertama sehingga animasi denyut langsung berjalan dari opacity 0,35.

## Keputusan Perbaikan

- **Sampul tidak lagi memakai reveal.** Semua penanda `reveal`, `wipe`, `draw`, dan `--reveal-delay` dihapus dari `Hero` (header, `DoodleEnvelope`, busur margin kiri, `DoodleStar` margin, busur titik, `DoodleOval`, paragraf, `DoodleHatch`, `HeroDoodle`). Sampul tampil utuh pada frame pertama setelah aplikasi dirender, seperti sebelum Phase 13 untuk elemen-elemen itu. Kehidupan sampul datang dari loop Phase 17 yang tidak menyembunyikan apa pun.
- **Loop bintang tidak bergantung reveal.** Selektor di `motion-hero.css` menjadi `.hero-live .star-core` dan `.hero-star-loop .star-core` karena sampul tidak lagi punya `[data-revealed]`.
- **Denyut hitung mundur hanya saat nilai berubah.** `src/lib/tick.ts` mengekspor `changedUnits(prev, next)`; `Countdown` menyimpan pembacaan sebelumnya di `useRef` dan hanya memasang `countdown-tick` pada satuan yang nilainya berbeda. Render pertama tidak berdenyut; detik berdenyut mulai perubahan berikutnya.
- **Sistem reveal tetap dipakai di bawah lipatan.** Surat, foto, Kabar, lilin, dan balasan tetap memakai reveal bertahap saat terlihat/dibuka.

## Batasan yang Dipegang

- Tidak mengubah konten, tata letak, ARIA, kontrol, urutan Tab, atau target sentuh.
- Tidak menambah dependency; JS 127,08 kB gzip.
- Semua loop tetap di dalam `@media (prefers-reduced-motion: no-preference)`; saat reduced-motion konten tampil penuh dan diam.
- Keadaan normal (bukan muat pertama) tetap: build/lint/tes lulus dan QA browser bersih.
