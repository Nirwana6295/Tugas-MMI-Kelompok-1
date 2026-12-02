export interface ThematicMapItem {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  categoryEn: string;
  sphere: string;
  sphereEn: string;
  imageUrl: string;
  description: string;
  descriptionEn: string;
  source: string;
  license: string;
  licenseEn: string;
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
    titleEn: "Indonesia Ring of Fire & Seismic Hazard Map",
    category: "Peta Geologi & Mitigasi Bencana",
    categoryEn: "Geological & Disaster Mitigation Map",
    sphere: "Litosfer",
    sphereEn: "Lithosphere",
    imageUrl: "/assets/images/stimulus/stimulus_lempeng_dunia.png",
    description:
      "Memvisualisasikan zona subduksi pertemuan lempeng tektonik Indo-Australia, Eurasia, dan Pasifik yang membentuk busur vulkanik serta episentrum gempa bumi di sepanjang selatan kepulauan Indonesia.",
    descriptionEn:
      "Visualizes the subduction zone where the Indo-Australian, Eurasian, and Pacific tectonic plates converge, forming volcanic arcs and earthquake epicenters along southern Indonesia.",
    source: "Badan Geologi, PVMBG & Pusat Studi Gempa Nasional (PuSGeN)",
    license: "Lisensi Terbuka Pendidikan Geografi (Creative Commons BY-NC-ND)",
    licenseEn: "Open Geography Education License (Creative Commons BY-NC-ND)",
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
    titleEn: "West & East Monsoon Wind Circulation Map",
    category: "Peta Klimatologi & Cuaca",
    categoryEn: "Climatology & Weather Map",
    sphere: "Atmosfer",
    sphereEn: "Atmosphere",
    imageUrl: "/images/hero-geosfer-earth.jpg",
    description:
      "Menunjukkan pola pergerakan massa udara musiman akibat perbedaan tekanan udara antara Benua Asia dan Benua Australia yang mengatur siklus musim kemarau dan penghujan di Indonesia.",
    descriptionEn:
      "Illustrates seasonal air mass movement driven by pressure differences between Asia and Australia that governs Indonesia's dry and rainy seasons.",
    source: "Badan Meteorologi, Klimatologi, dan Geofisika (BMKG)",
    license: "Data Terbuka BMKG untuk Pendidikan",
    licenseEn: "BMKG Open Data for Education",
    scale: "1 : 7.500.000",
  },
  {
    id: "map-ruang-laut",
    title: "Peta Batas Wilayah Ruang Laut & ZEE Indonesia (UNCLOS 1982)",
    titleEn: "Indonesian Maritime Territory & EEZ Boundaries Map (UNCLOS 1982)",
    category: "Peta Oseanografi & Batas Negara",
    categoryEn: "Oceanography & Maritime Boundary Map",
    sphere: "Hidrosfer",
    sphereEn: "Hydrosphere",
    imageUrl: "/images/about-geosfer-mmi.jpg",
    description:
      "Visualisasi komprehensif perairan kepulauan (archipelagic waters), laut teritorial 12 mil laut, zona tambahan 24 mil, landas kontinen, dan Zona Ekonomi Eksklusif (ZEE) 200 mil laut Republik Indonesia.",
    descriptionEn:
      "Comprehensive visualization of archipelagic waters, 12-nautical-mile territorial sea, 24-mile contiguous zone, continental shelf, and Indonesia's 200-nautical-mile Exclusive Economic Zone (EEZ).",
    source: "Badan Informasi Geospasial (BIG) & Pushidrosal TNI AL",
    license: "Data Geospasial Resmi Pemerintah Republik Indonesia",
    licenseEn: "Official Geospatial Data of the Republic of Indonesia",
    scale: "1 : 5.000.000",
  },
  {
    id: "map-wallace-weber",
    title: "Peta Biogeografi Garis Wallace & Weber Nusantara",
    titleEn: "Wallace & Weber Line Biogeography Map",
    category: "Peta Biogeografi Hayati",
    categoryEn: "Biogeography & Biodiversity Map",
    sphere: "Biosfer",
    sphereEn: "Biosphere",
    imageUrl: "/images/feature-peta-tematik.jpg",
    description:
      "Garis khayal pembagi tiga kawasan fauna di Indonesia: Zona Asiatis (Dangkalan Sunda), Zona Peralihan (Kepulauan Wallacea), dan Zona Australis (Dangkalan Sahul).",
    descriptionEn:
      "Imaginary biogeographic lines dividing Indonesia's three fauna zones: Asiatic (Sunda Shelf), Transitional (Wallacea Archipelago), and Australis (Sahul Shelf).",
    source: "Kementerian Lingkungan Hidup dan Kehutanan (KLHK)",
    license: "Atribusi Pendidikan Geografi & Konservasi Hayati",
    licenseEn: "Geography Education & Biodiversity Conservation Attribution",
    scale: "1 : 6.000.000",
  },
  {
    id: "map-das-madiun",
    title: "Peta Morfologi & Tata Guna Lahan Sub-DAS Bengawan Madiun",
    titleEn: "Bengawan Madiun Sub-Watershed Morphology & Land Use Map",
    category: "Peta Hidrografi & Daerah Aliran Sungai",
    categoryEn: "Hydrography & Watershed Map",
    sphere: "Hidrosfer",
    sphereEn: "Hydrosphere",
    imageUrl: "/assets/images/stimulus/stimulus_das_madiun.png",
    description:
      "Analisis spasial daerah tangkapan air Gunung Wilis, alur meander sungai Bengawan Madiun, dan daerah rawan limpasan banjir bandang di koridor Kabupaten Madiun dan Caruban.",
    descriptionEn:
      "Spatial analysis of Mount Wilis catchment area, Bengawan Madiun river meanders, and flash flood runoff zones across the Madiun Regency and Caruban corridor.",
    source: "Balai Pengelolaan Daerah Aliran Sungai Solo (BPDAS Solo)",
    license: "Data Spasial Tata Kelola DAS Lingkungan Hidup",
    licenseEn: "Watershed Environmental Governance Spatial Data",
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
    titleEn: "SMA Negeri 1 Mejayan Local Geospatial Environment Map",
    category: "Peta Fasilitas Pendidikan & Studi Kasus",
    categoryEn: "Educational Facility & Case Study Map",
    sphere: "Antroposfer",
    sphereEn: "Anthroposphere",
    imageUrl: "/images/feature-ruang-belajar-geosfer.jpg",
    description:
      "Lokasi observasi mikrokosmos spasial SMA Negeri 1 Mejayan di Jalan Panglima Sudirman No. 82 Caruban, menganalisis interaksi ruang sekolah dengan sistem drainase perkotaan dan koridor vegetasi pelindung.",
    descriptionEn:
      "Micro-scale spatial observation site at SMA Negeri 1 Mejayan on Jl. Panglima Sudirman No. 82 Caruban, analyzing school spatial interactions with urban drainage and protective vegetation corridors.",
    source: "Google Maps Platform & Data Spasial SMAN 1 Mejayan",
    license: "Google Maps Platform Educational Fair Use",
    licenseEn: "Google Maps Platform Educational Fair Use",
    scale: "1 : 5.000",
    location: {
      lat: -7.5458,
      lng: 111.6601,
      zoom: 17,
    },
  },
];
