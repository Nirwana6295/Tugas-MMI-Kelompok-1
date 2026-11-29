export interface ThematicMapItem {
  id: string;
  title: string;
  category: string;
  sphere: string;
  imageUrl: string;
  description: string;
  source: string;
  license: string;
  scale?: string;
  location?: {
    lat: number;
    lng: number;
    zoom: number;
  };
}

export const thematicMaps: ThematicMapItem[] = [
  {
    id: "map-ring-of-fire",
    title: "Peta Jalur Ring of Fire & Kerawanan Seismik Indonesia",
    category: "Peta Geologi & Mitigasi Bencana",
    sphere: "Litosfer",
    imageUrl: "/assets/images/stimulus/stimulus_lempeng_dunia.png",
    description:
      "Memvisualisasikan zona subduksi pertemuan lempeng tektonik Indo-Australia, Eurasia, dan Pasifik yang membentuk busur vulkanik serta episentrum gempa bumi di sepanjang selatan kepulauan Indonesia.",
    source: "Badan Geologi, PVMBG & Pusat Studi Gempa Nasional (PuSGeN)",
    license: "Lisensi Terbuka Pendidikan Geografi (Creative Commons BY-NC-ND)",
    scale: "1 : 5.000.000",
    location: {
      lat: -2.5489,
      lng: 118.0149,
      zoom: 5,
    },
  },
  {
    id: "map-angin-muson",
    title: "Peta Sirkulasi Angin Muson Barat dan Muson Timur",
    category: "Peta Klimatologi & Cuaca",
    sphere: "Atmosfer",
    imageUrl: "/images/hero-earth-nusantara.webp",
    description:
      "Menunjukkan pola pergerakan massa udara musiman akibat perbedaan tekanan udara antara Benua Asia dan Benua Australia yang mengatur siklus musim kemarau dan penghujan di Indonesia.",
    source: "Badan Meteorologi, Klimatologi, dan Geofisika (BMKG)",
    license: "Data Terbuka BMKG untuk Pendidikan",
    scale: "1 : 7.500.000",
  },
  {
    id: "map-ruang-laut",
    title: "Peta Batas Wilayah Ruang Laut & ZEE Indonesia (UNCLOS 1982)",
    category: "Peta Oseanografi & Batas Negara",
    sphere: "Hidrosfer",
    imageUrl: "/images/image-about-us.webp",
    description:
      "Visualisasi komprehensif perairan kepulauan (archipelagic waters), laut teritorial 12 mil laut, zona tambahan 24 mil, landas kontinen, dan Zona Ekonomi Eksklusif (ZEE) 200 mil laut Republik Indonesia.",
    source: "Badan Informasi Geospasial (BIG) & Pushidrosal TNI AL",
    license: "Data Geospasial Resmi Pemerintah Republik Indonesia",
    scale: "1 : 5.000.000",
  },
  {
    id: "map-wallace-weber",
    title: "Peta Biogeografi Garis Wallace & Weber Nusantara",
    category: "Peta Biogeografi Hayati",
    sphere: "Biosfer",
    imageUrl: "/images/feature-umum-portrait-clean.webp",
    description:
      "Garis khayal pembagi tiga kawasan fauna di Indonesia: Zona Asiatis (Dangkalan Sunda), Zona Peralihan (Kepulauan Wallacea), dan Zona Australis (Dangkalan Sahul).",
    source: "Kementerian Lingkungan Hidup dan Kehutanan (KLHK)",
    license: "Atribusi Pendidikan Geografi & Konservasi Hayati",
    scale: "1 : 6.000.000",
  },
  {
    id: "map-das-madiun",
    title: "Peta Morfologi & Tata Guna Lahan Sub-DAS Bengawan Madiun",
    category: "Peta Hidrografi & Daerah Aliran Sungai",
    sphere: "Hidrosfer",
    imageUrl: "/assets/images/stimulus/stimulus_das_madiun.png",
    description:
      "Analisis spasial daerah tangkapan air Gunung Wilis, alur meander sungai Bengawan Madiun, dan daerah rawan limpasan banjir bandang di koridor Kabupaten Madiun dan Caruban.",
    source: "Balai Pengelolaan Daerah Aliran Sungai Solo (BPDAS Solo)",
    license: "Data Spasial Tata Kelola DAS Lingkungan Hidup",
    scale: "1 : 100.000",
    location: {
      lat: -7.6298,
      lng: 111.5239,
      zoom: 11,
    },
  },
  {
    id: "map-sman1-mejayan",
    title: "Peta Geospasial Lingkungan SMA Negeri 1 Mejayan, Kab. Madiun",
    category: "Peta Fasilitas Pendidikan & Studi Kasus",
    sphere: "Antroposfer",
    imageUrl: "/images/feature-pembelajaran-portrait-rounded.webp",
    description:
      "Lokasi observasi mikrokosmos spasial SMA Negeri 1 Mejayan di Jalan Panglima Sudirman No. 82 Caruban, menganalisis interaksi ruang sekolah dengan sistem drainase perkotaan dan koridor vegetasi pelindung.",
    source: "Google Maps Platform & Data Spasial SMAN 1 Mejayan",
    license: "Google Maps Platform Educational Fair Use",
    scale: "1 : 5.000",
    location: {
      lat: -7.5458,
      lng: 111.6601,
      zoom: 17,
    },
  },
];
