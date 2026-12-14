/**
 * Centralized Business Data for Bryna Kos
 * Managed by Wening (Main Administrator & Project Manager)
 *
 * All components read business information from this single source of truth.
 */

export const kosData = {
  business: {
    name: 'Bryna Kos',
    tagline: 'Hunian Nyaman, Praktis & Strategis untuk Mahasiswa di Purwokerto',
    city: 'Purwokerto, Jawa Tengah',
    description:
      'Bryna Kos merupakan hunian yang berada di Purwokerto dan ditujukan terutama bagi mahasiswa yang membutuhkan tempat tinggal yang nyaman, praktis, dan strategis selama menjalani perkuliahan. Dengan lokasi yang mudah diakses, Bryna Kos memudahkan penghuni untuk bepergian ke kampus, pusat kota, tempat makan, pusat perbelanjaan, maupun berbagai fasilitas umum lainnya. Suasana yang nyaman serta akses yang mudah menjadikan Bryna Kos sebagai pilihan tempat tinggal yang praktis bagi mahasiswa di Purwokerto.',
    highlights: [
      {
        id: 'mahasiswa',
        title: 'Ideal untuk Mahasiswa',
        description:
          'Lingkungan tenang dan kondusif yang mendukung aktivitas perkuliahan dan belajar sehari-hari.',
      },
      {
        id: 'strategis',
        title: 'Akses Lokasi Strategis',
        description:
          'Mudah menjangkau area kampus, pusat kota, kuliner, pusat perbelanjaan, dan fasilitas umum.',
      },
      {
        id: 'praktis',
        title: 'Siap Huni & Praktis',
        description:
          'Dilengkapi kamar mandi pribadi, AC, perabot lengkap, dan listrik masing-masing kamar.',
      },
    ],
  },

  address: {
    full: 'Perum. Griya Tegal Sari Indah, Jl. Kenanga Blok J No. 2, RT 06/RW 10, Ledug, Kembaran, Purwokerto, Jawa Tengah.',
    area: 'Ledug, Kembaran, Purwokerto',
    googleMapsUrl: 'https://maps.app.goo.gl/cExsvMsZR7rfptQq9',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Perum.%20Griya%20Tegal%20Sari%20Indah%2C%20Ledug%2C%20Kembaran%2C%20Purwokerto&t=&z=15&ie=UTF8&iwloc=&output=embed',
    accessPoints: [
      { label: 'Area Kampus Purwokerto', note: 'Akses mudah menuju kawasan pendidikan' },
      { label: 'Pusat Kuliner & Kebutuhan Harian', note: 'Dekat tempat makan dan minimarket' },
      { label: 'Pusat Kota & Fasilitas Umum', note: 'Terjangkau dari jalur utama Ledug – Kembaran' },
    ],
  },

  room: {
    type: 'Reguler',
    totalRooms: 8,
    totalRoomsLabel: '8 kamar',
    priceFormatted: 'Rp10.000.000',
    pricePeriod: 'per tahun',
    priceFullLabel: 'Rp10.000.000 / tahun',
    availability: 'FULL',
    isAvailable: false,
    statusMessage: 'Seluruh kamar saat ini telah terisi.',
    ctaText: 'Tanyakan Informasi Kamar',
    image: '/images/rooms/WhatsApp%20Image%202026-12-14%20at%2019.51.47.jpeg',
    imageAlt: 'Foto Kamar Tipe Reguler Bryna Kos Purwokerto',
    facilities: [
      { id: 'ac', name: 'AC', detail: 'Pendingin ruangan di setiap kamar' },
      { id: 'kamar-mandi', name: 'Kamar mandi pribadi', detail: 'Privasi dan kebersihan lebih terjaga' },
      { id: 'kasur', name: 'Kasur', detail: 'Tempat tidur nyaman siap digunakan' },
      { id: 'lemari', name: 'Lemari pakaian', detail: 'Penyimpanan rapi untuk pakaian dan barang' },
      { id: 'meja', name: 'Meja belajar', detail: 'Area belajar dan mengerjakan tugas kuliah' },
      { id: 'listrik', name: 'Listrik masing-masing kamar', detail: 'Pengaturan daya mandiri per kamar' },
    ],
  },

  generalFacilities: [
    {
      id: 'wifi',
      name: 'Wi-Fi',
      description:
        'Koneksi internet nirkabel untuk mendukung kebutuhan kuliah daring, riset tugas, dan aktivitas harian.',
    },
    {
      id: 'parkir',
      name: 'Area parkir',
      description:
        'Area parkir tertata di lingkungan hunian sehingga penghuni dapat memarkirkan kendaraan dengan aman dan praktis.',
    },
  ],

  rules: [
    {
      number: 1,
      text: 'Tamu laki-laki tidak diperbolehkan masuk ke area lantai atas tanpa izin.',
    },
    {
      number: 2,
      text: 'Pesanan GrabFood, GoFood, dan layanan pengantaran makanan atau paket lainnya harus berhenti di gerbang depan.',
    },
    {
      number: 3,
      text: 'Penghuni wajib mengikuti batas jam malam pukul 00.00 WIB.',
    },
    {
      number: 4,
      text: 'Tidak ada biaya tambahan untuk tamu.',
    },
  ],

  contact: {
    person: 'Indri',
    role: 'Pengelola Bryna Kos',
    whatsappDisplay: '+62 819-5310-3751',
    whatsappBaseUrl: 'https://wa.me/6281953103751',
    whatsappInquiryUrl:
      'https://wa.me/6281953103751?text=Halo%20Kak%2C%20saya%20ingin%20bertanya%20mengenai%20Bryna%20Kos',
  },

  images: {
    hero: '/images/hero/WhatsApp%20Image%202026-12-14%20at%2020.21.54.jpeg',
    about: '/images/gallery/WhatsApp%20Image%202026-12-14%20at%2019.51.51.jpeg',
    room: '/images/rooms/WhatsApp%20Image%202026-12-14%20at%2019.51.47.jpeg',
    facilities: '/images/facilities/placeholder.svg',
  },

  gallery: [
    {
      id: 'galeri-bangunan',
      title: 'Tampak Depan & Lingkungan Hunian',
      category: 'Hunian',
      src: '/images/hero/placeholder.svg',
      caption: 'Suasana eksterior Bryna Kos yang rapi dan nyaman di Perum. Griya Tegal Sari Indah.',
    },
    {
      id: 'galeri-kamar',
      title: 'Kamar Tipe Reguler',
      category: 'Kamar',
      src: '/images/rooms/placeholder.svg',
      caption: 'Kamar dilengkapi AC, kasur, meja belajar, lemari pakaian, dan kamar mandi pribadi.',
    },
    {
      id: 'galeri-fasilitas',
      title: 'Fasilitas Bersama & Wi-Fi',
      category: 'Fasilitas',
      src: '/images/facilities/placeholder.svg',
      caption: 'Tersedia akses Wi-Fi dan area parkir untuk menunjang aktivitas penghuni.',
    },
    {
      id: 'galeri-lingkungan',
      title: 'Kawasan Ledug, Purwokerto',
      category: 'Hunian',
      src: '/images/gallery/placeholder.svg',
      caption: 'Lokasi strategis dengan akses mudah ke kampus dan fasilitas umum Purwokerto.',
    },
  ],

  navigation: [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Tentang', href: '#tentang' },
    { label: 'Kamar', href: '#kamar' },
    { label: 'Fasilitas', href: '#fasilitas' },
    { label: 'Galeri', href: '#galeri' },
    { label: 'Tata Tertib', href: '#tata-tertib' },
    { label: 'Lokasi', href: '#lokasi' },
    { label: 'Kontak', href: '#kontak' },
  ],
}

export default kosData
