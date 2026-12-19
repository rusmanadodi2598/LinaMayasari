# Spesifikasi Gerak Lanjutan (Phase 16)

**Tanggal:** 2026-12-19
**Kartu:** Lina Mayasari, 31 Desember 2026
**Status:** Disetujui dan selesai (16A–16C)

## Tujuan

Membuat art doodle, ikon, dan transisi konten terasa lebih hidup dan dinamis setelah Phase 13–15 menghidupkan reveal, garis pena, amplop, lilin, dan bibir amplop. Gerak baru harus tetap terasa seperti pena di kertas: satu kali main, kecil, dan punya alasan. Tidak ada loop ambient baru (loop yang sudah ada tetap: api, amplop, drift foto aktif, visualizer).

## Batasan yang Dipegang

- Semua aturan gerak baru di dalam `@media (prefers-reduced-motion: no-preference)`; di luar guard hanya keadaan akhir (stabilo penuh, opacity 1).
- Tidak mengubah state, konten, ARIA, urutan Tab, atau target sentuh.
- Tidak menambah dependency; JS awal tetap < 150 KB gzip.
- File source < 250 baris; aturan baru ditaruh di `src/styles/motion-advanced.css` (motion.css sudah 372 baris).
- Nama kelas penanda harus stabil karena dipakai CSS dan dikunci tes unit.
- Hindari `.reveal` pada elemen yang punya kelas `opacity-*` sendiri atau yang berada di margin bawah IntersectionObserver (footer status `before`).

## Inventaris Gerak

| Unsur | Penanda | Keyframe | Waktu | Pemicu |
|---|---|---|---|---|
| Bintang | `star-core` | `star-twinkle` | 0,8 dtk, jeda 220–815 ms | `.reveal[data-revealed]` induk |
| Inti spark | `spark-core` (g) | `spark-pop` | 0,7 dtk, mulai `--draw-delay + 1,05s` | `.draw[data-revealed]` |
| Selotip | `tape-settle` | `tape-settle` | 0,55 dtk, jeda 160 ms | `.reveal[data-revealed]` leluhur |
| Stabilo | `doodle-highlight` | `highlight-sweep` (background-size) | 0,55 dtk, jeda `--reveal-delay + 180 ms` | `.reveal[data-revealed]` leluhur |
| Nomor section | `reveal draw` + `doodle-line` | `doodle-draw` | 0,95 dtk + 0,32 dtk | observer `.reveal` |
| Ikon Kabar | `doodle-icon[data-icon]` | `icon-rock`, `icon-jolt`, `icon-turn` | 0,6 / 0,55 / 0,65 dtk | `.group:hover` |
| Cap pos surat | `postmark-stamp` | `stamp-in` | 0,42 dtk, jeda 0,5 dtk | section keluar dari `hidden` |
| Drop cap | `letter-drop` | `drop-settle` | 0,55 dtk, jeda `--reveal-delay + 220 ms` | `.reveal[data-revealed]` leluhur |
| Hitung mundur | `countdown-tick` | `countdown-tick` | 0,32 dtk | remount angka saat nilai berubah |
| Pesan masuk | `rise-in` | `kabar-reveal` | 0,35 dtk | elemen baru dipasang |
| Foto | `opacity-0` → `opacity-100` | transisi opacity | 0,5 dtk | `onLoad` |
| Kartu Kabar kembali | `initial`/`animate` Motion | skala 0,9 → 1, y 8 → 0 | 0,22 dtk | tombol "Ganti pilihan" |

## Jadwal Surat Terbuka

`LETTER_FLAP_MS = 240 ms` menjadi jangkar semua jeda `.reveal` di dalam surat.

| Unsur | Jeda (ms) |
|---|---|
| Bibir amplop (flap) | 0–240 |
| Bingkai `LetterFrame` | 240 |
| Bintang sudut | 320 |
| Baris salam | 360 |
| Garis bawah salam | 520 |
| Paragraf 1–5 | 500 / 590 / 680 / 770 / 860 |
| Spark pojok | 760 |
| Tanda tangan (`delay` prop) | 1000 |
| Drop cap | paragraf 1 + 220 |
| Sapuan stabilo | paragraf 1 + 180 |
| Cap pos | 500 (CSS, mulai saat section tampil) |

## Keputusan yang Ditolak

- Loop kelip bintang tanpa henti: melanggar aturan satu loop ambient per section.
- Animasi `transform` pada `<g>` yang punya atribut `transform` (bintang `HeroDoodle`/`CandleDoodle`): akan menimpa posisi; animasi dipasang pada `<path>` di dalamnya.
- `.reveal` pada footer status sampul: tidak pernah terpicu di state `before` karena margin bawah observer.
- `pathLength` dash pada bingkai/oval ber-`vector-effect`: tidak dipakai (dash dihitung di ruang layar).
- Spin 360° semanggi: diganti putaran 90° karena bentuknya simetris empat daun.
