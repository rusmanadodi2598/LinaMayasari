# Spesifikasi Perbaikan Kebocoran Panel Surat dan Font Muat Pertama (Phase 19)

**Tanggal:** 2026-12-19
**Kartu:** Lina Mayasari, 31 Desember 2026
**Status:** Disetujui dan selesai

## Masalah

1. **Amplop kecil dan cap pos mengintip saat muat pertama/refresh.** Panel surat (`#surat`) sempat dilepas dari `hidden` selama ±400 ms lalu disembunyikan lagi. Tinggi halaman melonjak 900 → 1862 px dan `EnvelopeFlap` (ikon amplop), `DoodlePostlines`, serta `DoodlePostmark` (cap pos) terlihat di tepi bawah layar sebelum hilang. Saat "Tutup surat" ditekan, panel juga sempat tersembunyi satu frame lalu muncul lagi untuk melipat.
2. **Font berganti saat refresh.** Frame pertama setelah refresh sempat memakai font fallback untuk judul `31.12`, lalu berpindah ke Fraunces satu frame kemudian dan teks bergeser (CLS 0,0089).

## Akar Masalah

1. `useLetterOpening` memperlakukan muat pertama (isOpen false) sama seperti "baru ditutup": effect memasang `closing=true` selama `LETTER_CLOSE_MS` (400 ms), sehingga `isLetterHidden` mengembalikan false dan panel surat dirender tanpa `hidden`. Efek yang sama membuat penutupan nyata menyembunyikan panel satu frame sebelum effect berjalan.
2. Render React terjadi sebelum font lokal selesai diaktifkan, sehingga teks sempat tampil dengan font fallback (`font-display: swap`).

## Keputusan Perbaikan

- `shouldHoldLetterClose(wasOpen, isOpen, reduced)` di `src/lib/letter.ts`: tahanan panel hanya saat transisi terbuka → tertutup dan bukan reduced-motion.
- `useLetterOpening` menurunkan status tahanan saat render dari state `{ prevOpen, closing }` (pola derived state React): muat pertama tidak menahan; penutupan nyata menahan 400 ms tanpa frame sembunyi; timer pelepas tetap di effect.
- `waitForFonts` di `src/lib/fonts.ts`: memuat empat font lokal (Fraunces 400, Fraunces italic 400, Instrument Sans 400, Caveat 400) lewat `document.fonts.load` dengan batas `FONT_WAIT_TIMEOUT_MS = 400`; gagal atau melewati batas tetap merender dengan font fallback.
- `src/main.tsx`: `createRoot().render` dijalankan setelah `waitForFonts` selesai.

## Batasan yang Dipegang

- Tidak mengubah konten, tata letak, ARIA, kontrol, urutan Tab, atau target sentuh.
- Tidak menambah dependency; JS 127,30 kB gzip.
- Durasi buka/tutup surat tidak berubah (flap 240 ms, kertas 600 ms, tutup 400 ms); reduced-motion tetap tanpa tahanan.
- Sistem reveal, loop sampul Phase 17, dan tick hitung mundur Phase 18 tidak berubah perilakunya.
