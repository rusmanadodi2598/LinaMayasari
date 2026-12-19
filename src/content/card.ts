/**
 * @file      src/content/card.ts
 * @for       Menyimpan isi kartu: surat, foto, dan penutup.
 * @uses      src/content/types.ts
 * @reason    Menjadi satu sumber konten personal yang diisi pengirim.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     content
 * @stability experimental
 * @since     2026-12-06
 */
import type { CardContent } from './types'

/**
 * Foto asli ada di public/assets. File WebP yang dipakai di halaman,
 * file JPEG disimpan sebagai sumber. Caption di bawah menuliskan cerita
 * singkat dari pengirim di balik setiap foto.
 */
export const card = {
  recipient: 'Lina',
  greeting: 'Untuk Lina,',
  sender: 'Dodi Rusmana',
  letterHighlight: 'hari itu juga hari ulang tahunmu.',
  notes: {
    openHint: 'buka pelan-pelan →',
    letterNote: 'dibaca pelan-pelan ya…',
  },
  paragraphs: [
    'Tanggal 31 Desember selalu sibuk. Semua orang menutup tahun, menghitung yang sudah lewat, dan menyiapkan yang akan datang. Tapi ada satu hal yang sering terlewat: hari itu juga hari ulang tahunmu.',
    'Tahun ini kamu genap 27. Aku harap angka itu tidak terasa seperti tuntutan untuk buru-buru. Kalau ada hal yang belum selesai, tidak apa-apa. Kalau ada hal yang ingin kamu mulai, semoga tahun ini memberi keberanian untuk melangkah.',
    'Aku tidak tahu semua yang kamu lewati tahun ini. Tapi aku tahu kamu masih di sini, masih bertumbuh, dan masih jadi Lina. Itu bukan hal kecil.',
    'Di bawah ini ada beberapa foto yang aku pilih. Ada yang tenang, ada yang lucu, dan ada yang menunjukkan sisi lain dari kamu. Semoga melihatnya membuat kamu ingat bahwa kamu pernah melewati banyak hal, dan tetap sampai di sini.',
    'Selamat ulang tahun, Lina. Semoga tahun ke-27 ini memberi kamu ruang untuk berhenti sebentar, menarik napas, dan merayakan dirimu sendiri. Tidak perlu jadi versi lain. Cukup jadi kamu.',
  ],
  photos: [
    {
      id: 'foto-1',
      src: '/assets/photo_2026-12-06_17-44-17.webp',
      width: 480,
      height: 480,
      alt: 'Potret close-up perempuan berhijab putih, tangan di dekat dagu, dengan tirai merah di latar belakang.',
      caption:
        'Di depan tirai merah itu, putihnya hijabmu jadi yang paling tenang menonjol. Tatapanmu menyimpan jeda yang sepertinya sengaja kamu rawat.',
      dateLabel: '06 · 12 · 2026',
    },
    {
      id: 'foto-2',
      src: '/assets/photo_2026-12-06_17-44-32.webp',
      width: 960,
      height: 1280,
      alt: 'Potret perempuan berhijab hitam di depan dinding hijau.',
      caption:
        'Hijau dinding dan hitam hijabmu bertemu rapi, seolah warna apa pun memang pantas kamu kenakan. Ada ketegasan di matamu yang bikin foto ini sulit dilewati begitu saja.',
      dateLabel: '06 · 12 · 2026',
    },
    {
      id: 'foto-3',
      src: '/assets/photo_2026-12-06_17-44-36.webp',
      width: 459,
      height: 641,
      alt: 'Perempuan berhijab hitam memegang boneka Doraemon biru besar.',
      caption:
        'Boneka besar itu kamu peluk santai, dan justru di situ sisi paling menyenangkan darimu kelihatan. Serius di wajah, hangat di cara memeluknya.',
      dateLabel: '06 · 12 · 2026',
    },
    {
      id: 'foto-4',
      src: '/assets/photo_2026-12-06_17-44-30.webp',
      width: 640,
      height: 640,
      alt: 'Potret perempuan berhijab biru dengan filter telinga kelinci dan kumis kucing.',
      caption:
        'Filter kelinci dan kumis kucing itu konyol, tapi kamu tetap punya cara membuat konyol jadi menggemaskan. Foto ini bikin orang yang melihatnya ikut tersenyum.',
      dateLabel: '06 · 12 · 2026',
    },
    {
      id: 'foto-5',
      src: '/assets/photo_2026-12-06_17-44-33.webp',
      width: 640,
      height: 640,
      alt: 'Perempuan berhijab hitam dan topi camo memegang replika senapan di latar hijau.',
      caption:
        'Topi camo dan senapan replika itu membuat gayamu beda dari biasanya. Sisi berani yang jarang tampil, kali ini terlihat jelas.',
      dateLabel: '06 · 12 · 2026',
    },
  ],
  closing:
    'Lilinnya sudah padam, tapi tahunnya baru saja menyala. Semoga tahun ke-27 ini baik kepadamu, Lina.',
  kabar: {
    question: 'Tahun ke-27 ini, yang mana yang paling kamu harapkan?',
    questionHighlight: 'harapkan',
    choices: [
      {
        id: 'ketenangan',
        label: 'Ketenangan',
        message:
          'Semoga tahun ini kamu punya ruang untuk diam dan menarik napas. Tidak harus selalu kuat; pelan-pelan pun tetap perjalanan.',
      },
      {
        id: 'keberanian',
        label: 'Keberanian',
        message:
          'Semoga langkah kecil pun terasa berani. Kamu sudah melewati begitu banyak hal, jadi yang satu ini pun pasti bisa.',
      },
      {
        id: 'keberuntungan',
        label: 'Keberuntungan',
        message:
          'Semoga hal baik datang tanpa kamu harus terus mencari. Kadang cukup menunggu, sambil tetap berharap.',
      },
    ],
  },
  reply: {
    label: 'Kirim pesan balik ke Dodi',
    note: 'Membuka percakapan WhatsApp dengan Dodi.',
    whatsappNumber: '6287792290998',
    prefilledText:
      'Hai Dodi, terima kasih untuk kartu ini. Detail-detailnya benar-benar membuatku merasa dipikirkan.',
    draft: {
      label: 'Tulis pesanmu',
      hint: 'Opsional. Pesanmu akan ikut terkirim lewat WhatsApp.',
      placeholder: 'Tulis apa yang ingin kamu sampaikan ke Dodi…',
      maxLength: 300,
    },
    share: {
      label: 'Bagikan kartu',
      shareText: 'Sebuah kartu ulang tahun untukmu, dari Dodi.',
      copied: 'Tautan kartu disalin ke papan klip.',
      failed: 'Gagal membagikannya otomatis. Salin tautan di bawah ini.',
      manualHint: 'Tautan kartu:',
    },
  },
  music: {
    src: '/music/selamat-ulang-tahun.mp3',
    title: 'Selamat Ulang Tahun',
    artist: 'Jamrud',
  },
} satisfies CardContent
