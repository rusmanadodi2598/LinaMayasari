# Spesifikasi Loop Sampul (Phase 17)

**Tanggal:** 2026-12-19
**Kartu:** Lina Mayasari, 31 Desember 2026
**Status:** Disetujui dan selesai

## Tujuan

Halaman utama (halaman tunggu dan hitung mundur) terasa hidup terus. Setelah Phase 16, ilustrasi surat di sampul hanya beranimasi sekali saat muncul lalu diam. Phase 17 memberi loop ambient pada ilustrasi surat doodle, bintang, hati, dan garis putus-putus supaya ikon surat terasa hidup selama menunggu.

## Keputusan

- Loop ditaruh di `src/styles/motion-hero.css` (dimuat setelah `motion-advanced.css`), semuanya di dalam `@media (prefers-reduced-motion: no-preference)`. Saat reduced-motion semua gambar diam di keadaan akhir.
- Animasi ilustrasi dipasang di grup `<g class="hero-doodle-float">` di dalam `HeroDoodle`, bukan di svg akar yang membawa `.reveal`, supaya `transform` tidak bentrok dengan `reveal-rise`.
- Kelip bintang sampul memakai keyframe sendiri `hero-star-twinkle` yang tanpa henti lewat selektor lebih spesifik (`.hero-live[data-revealed] .star-core`, `.reveal.hero-star-loop[data-revealed] .star-core`) sehingga menimpa kelip satu kali Phase 16 hanya di sampul. Bintang di section lain tetap satu kali.
- Jeda antar bintang memakai variabel terpisah `--star-loop-delay` (indeks × 420 ms) supaya satu bintang berkelip tiap ±0,42 dtk dan tidak berkelompok; `--star-delay` tetap dipakai untuk reveal satu kali.
- Hati amber di amplop header dan amplop blok Balasan memakai kelas `envelope-heart` dan berdenyut dua kali tiap 2,8 dtk. Hati di surat ilustrasi memakai `hero-heartbeat`.
- Goyang amplop header (`envelope-float`, 4,4 dtk) dan lompatan hover (`envelope-hop`) dari Phase 14 tidak diubah.

## Inventaris

| Unsur | Penanda | Keyframe | Waktu | Iterasi |
|---|---|---|---|---|
| Ilustrasi surat | `hero-doodle-float` (g) | `hero-doodle-float` | 5,6 dtk, translateY 0 → -7 px, rotate 0 → 0,45° | infinite |
| Bintang ilustrasi | `hero-live[data-revealed] .star-core` | `hero-star-twinkle` | 3,4 dtk, jeda indeks × 420 ms (0–2,94 dtk) | infinite |
| Bintang margin | `.reveal.hero-star-loop[data-revealed] .star-core` | `hero-star-twinkle` | 3,4 dtk, jeda 0,9 dtk | infinite |
| Hati surat | `hero-heart` | `hero-heartbeat` | 2,8 dtk, dua denyut (1 → 1,14 → 1 → 1,09 → 1) | infinite |
| Hati amplop | `envelope-heart` | `envelope-heartbeat` | 2,8 dtk, dua denyut (1 → 1,18 → 1 → 1,12 → 1) | infinite |
| Busur putus-putus | `hero-arc-flow` | `hero-arc-flow` | 9 dtk linear, dashoffset 0 → -60 | infinite |

## Batasan yang Dipegang

- Tidak mengubah tata letak, konten, ARIA, kontrol, atau urutan Tab.
- Tidak menambah dependency; JS 127,06 kB gzip.
- Tidak ada horizontal overflow di 320–1440 px selama loop berjalan (rotasi 0,45° di sekitar sumbu kotak gambar dicek di semua lebar).
- Loop hanya di halaman sampul; section lain tetap memakai gerak satu kali Phase 16.
