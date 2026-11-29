export interface MediaItem {
  type: "image" | "diagram" | "audio" | "map";
  url: string;
  caption: string;
  licenseSource: string;
}

export interface SubMaterial {
  id: string;
  slug: string;
  order: number;
  title: string;
  summary: string;
  paragraphs: string[];
  media: MediaItem[];
  audioUrl?: string;
}

export interface GeosferChapter {
  id: string;
  slug: string;
  order: number;
  title: string;
  subtitle: string;
  sphereName: string;
  themeColor: string;
  learningObjective: string;
  mainVideoUrl: string;
  youtubeId: string;
  audioNarrationUrl?: string;
  audioDescription?: string;
  subMaterials: SubMaterial[];
}

export const geosferChapters: GeosferChapter[] = [
  {
    id: "litosfer",
    slug: "litosfer",
    order: 1,
    title: "Dinamika Litosfer",
    subtitle: "Struktur Perlapisan Bumi, Tenaga Endogen-Eksogen & Mitigasi Bencana Geologis",
    sphereName: "Litosfer",
    themeColor: "#D9480F",
    learningObjective:
      "Mengidentifikasi karakteristik lapisan bumi dan tenaga pembentuk muka bumi serta merumuskan solusi mitigasi bencana geologis secara kontekstual.",
    mainVideoUrl: "https://www.youtube.com/embed/UFEtgNYnYGs",
    youtubeId: "UFEtgNYnYGs",
    subMaterials: [
      {
        id: "litosfer-1",
        slug: "struktur-perlapisan-bumi",
        order: 1,
        title: "Struktur Perlapisan Bumi dan Jenis Batuan",
        summary: "Karakteristik lapisan kerak, mantel, inti luar cair, dan inti dalam padat penyusun litosfer bumi.",
        paragraphs: [
          "Kerak Bumi (Crust): Lapisan terluar bumi yang bersifat padat dan kaku dengan ketebalan 5–70 km. Terbagi atas kerak benua (granitis, tebal 30–70 km, massa jenis ±2.7 g/cm³) dan kerak samudra (basaltis, tebal 5–10 km, massa jenis ±3.0 g/cm³).",
          "Mantel Bumi (Mantle): Lapisan terbesar yang membentang hingga kedalaman 2.900 km, bersuhu 1.000°C–3.700°C. Terdiri dari astenosfer semi-cair yang menjadi alas konveksi penggerak lempeng tektonik.",
          "Inti Bumi (Core): Terbagi menjadi Inti Luar (Outer Core) setebal 2.900–5.150 km berwujud cair yang menghasilkan medan magnet bumi, serta Inti Dalam (Inner Core) berwujud padat dari paduan besi-nikel (NiFe) bersuhu 5.400°C.",
        ],
        media: [
          {
            type: "diagram",
            url: "/assets/images/stimulus/stimulus_lempeng_dunia.png",
            caption: "Diagram Irisan Melintang Struktur Perlapisan Bumi & Konveksi Mantel",
            licenseSource: "Acuan Visual Pendidikan Geografi Kelas X Kemendikbudristek",
          },
        ],
      },
      {
        id: "litosfer-2",
        slug: "tenaga-endogen-eksogen",
        order: 2,
        title: "Dinamika Tenaga Endogen dan Tenaga Eksogen",
        summary: "Tektonisme, vulkanisme, seisme serta pengaruh pelapukan dan erosi dalam pembentukan bentang lahan.",
        paragraphs: [
          "Tenaga Endogen: Tenaga pembentuk muka bumi yang berasal dari dalam interior bumi, meliputi tektonisme (orogenesa & epirogenesa), vulkanisme (erupsi efusif dan eksplosif), serta seisme (gempa bumi tektonik dan vulkanik).",
          "Tenaga Eksogen: Tenaga perombak bentang alam yang berasal dari luar atmosfer dan hidrosfer, meliputi pelapukan (mekanis, kimiawi, biologis), mass wasting (tanah longsor), erosi (air, angin, gletser), dan sedimentasi.",
          "Interaksi Kedua Tenaga: Di wilayah Jawa Timur bagian barat (koridor Caruban dan lereng Gunung Wilis), aktivitas vulkanik purba bersinergi dengan proses denudasi dan sedimentasi aluvial Bengawan Madiun.",
        ],
        media: [
          {
            type: "image",
            url: "/assets/images/stimulus/stimulus_sesar_graben.png",
            caption: "Morfologi Patahan Horst dan Graben Akibat Tegangan Tektonik Diferensial",
            licenseSource: "Pusat Survei Geologi & Atlas Geomorfologi Indonesia",
          },
        ],
      },
      {
        id: "litosfer-3",
        slug: "mitigasi-bencana-geologis",
        order: 3,
        title: "Mitigasi Bencana Geologis & Jalur Ring of Fire",
        summary: "Strategi adaptasi dan mitigasi risiko gempa bumi, tsunami, serta erupsi gunung berapi di Indonesia.",
        paragraphs: [
          "Jalur Cincin Api Pasifik (Ring of Fire): Pertemuan lempeng Indo-Australia, Eurasia, dan Pasifik menjadikan Indonesia memiliki lebih dari 127 gunung api aktif dan intensitas kegempaan yang tinggi.",
          "Mitigasi Struktural: Penerapan standar bangunan tahan gempa, pembangunan talud penahan longsor, sistem sabo dam penahan lahar dingin, dan penataan ruang berbasis zonasi Kawasan Rawan Bencana (KRB).",
          "Mitigasi Non-Struktural: Edukasi simulasi evakuasi mandiri di lingkungan sekolah SMA Negeri 1 Mejayan, pemanfaatan sistem peringatan dini (EWS), dan penyusunan jalur evakuasi tanggap darurat.",
        ],
        media: [
          {
            type: "map",
            url: "/assets/images/stimulus/stimulus_zonasi_vulkanik.png",
            caption: "Peta Zonasi Kawasan Rawan Bencana (KRB) Vulkanik & Sesar Aktif Pulau Jawa",
            licenseSource: "Badan Geologi PVMBG & BNPB Indonesia",
          },
        ],
      },
    ],
  },
  {
    id: "pedosfer",
    slug: "pedosfer",
    order: 2,
    title: "Dinamika Pedosfer",
    subtitle: "Proses & Faktor Pembentuk Tanah, Profil Horizon O-A-E-B-C-R & Konservasi Lahan",
    sphereName: "Pedosfer",
    themeColor: "#D97706",
    learningObjective:
      "Menganalisis proses pembentukan, sifat fisik-kimia profil horizon tanah, serta merumuskan teknik konservasi tanah berkelanjutan.",
    mainVideoUrl: "https://www.youtube.com/embed/iAPOAQAunEg",
    youtubeId: "iAPOAQAunEg",
    subMaterials: [
      {
        id: "pedosfer-1",
        slug: "proses-faktor-pembentuk-tanah",
        order: 1,
        title: "Proses dan Faktor Pembentuk Tanah",
        summary: "Interaksi iklim, organisme, bahan induk, topografi, dan waktu dalam genesis tanah.",
        paragraphs: [
          "Faktor Pembentuk Tanah: Menurut Dokuchaev dan Jenny, tanah terbentuk dari fungsi Iklim (suhu & curah hujan), Organisme (vegetasi & mikroba), Bahan Induk (batuan beku/sedimen), Topografi (kemiringan lereng), dan Waktu pelapukan.",
          "Pelapukan Batuan: Tahap awal pembentukan tanah dimulai dari pelapukan fisik dan kimiawi batuan induk menjadi regolit yang kaya mineral makro dan mikro.",
        ],
        media: [
          {
            type: "image",
            url: "/images/feature-umum-portrait-clean.webp",
            caption: "Siklus Pedogenesis dan Faktor Pembentukan Tanah Tropis",
            licenseSource: "Balai Penelitian Tanah Departemen Pertanian RI",
          },
        ],
      },
      {
        id: "pedosfer-2",
        slug: "profil-horizon-tanah",
        order: 2,
        title: "Profil dan Karakteristik Horizon Tanah (O-A-E-B-C-R)",
        summary: "Identifikasi lapisan tanah vertikal dari seresah organik hingga batuan dasar padas.",
        paragraphs: [
          "Horizon O (Organik): Lapisan seresah permukaan daun dan humus yang mengalami dekomposisi aktif.",
          "Horizon A (Topsoil): Lapisan tanah atas yang kaya bahan organik dan mineral terlapuk, paling subur untuk perakaran tanaman pangan.",
          "Horizon E (Eluviasi): Lapisan pencucian mineral liat dan besi berwarna lebih pucat.",
          "Horizon B (Subsoil / Iluviasi): Lapisan penimbunan liat dan oksida besi-aluminium dari lapisan di atasnya.",
          "Horizon C (Regolit): Lapisan batuan induk yang telah mengalami pelapukan parsial.",
          "Horizon R (Bedrock): Batuan dasar padat yang belum terlapuk.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/feature-pembelajaran-portrait-rounded.webp",
            caption: "Diagram Profil Penampang Vertikal Horizon Tanah Tropika Basah",
            licenseSource: "Buku Pedoman Klasifikasi Tanah Nasional",
          },
        ],
      },
      {
        id: "pedosfer-3",
        slug: "erosi-konservasi-lahan",
        order: 3,
        title: "Dampak Erosi dan Metode Konservasi Lahan Kritis",
        summary: "Metode vegetatif, mekanik/sipil teknis, dan kimiawi untuk mencegah degradasi tanah.",
        paragraphs: [
          "Bentuk-Bentuk Erosi: Erosi percik (splash), erosi lembar (sheet), erosi alur (rill), dan erosi parit (gully) yang mengikis lapisan tanah subur.",
          "Metode Konservasi Vegetatif: Penanaman tanaman penutup tanah (cover crop), wanatani (agroforestry), dan penanaman sejajar kontur (strip cropping).",
          "Metode Konservasi Mekanik: Pembuatan terasering (teras bangku), guludan, saluran pembuangan air (SPA), dan dam pengendali sedimen.",
        ],
        media: [
          {
            type: "image",
            url: "/images/stats-culture-bg-illustrated.webp",
            caption: "Penerapan Teras Bangku dan Rorak untuk Mitigasi Erosi Lereng Curam",
            licenseSource: "Kementerian LHK — Balai Pengelolaan DAS Solo",
          },
        ],
      },
    ],
  },
  {
    id: "atmosfer",
    slug: "atmosfer",
    order: 3,
    title: "Dinamika Atmosfer",
    subtitle: "5 Lapisan Atmosfer, Unsur Cuaca-Iklim, Angin Muson & Mitigasi Perubahan Iklim Global",
    sphereName: "Atmosfer",
    themeColor: "#38BDF8",
    learningObjective:
      "Menganalisis struktur lapisan atmosfer, dinamika unsur cuaca-iklim, pola angin muson, serta dampak perubahan iklim terhadap ketahanan pangan.",
    mainVideoUrl: "https://www.youtube.com/embed/hm7N4uQV8Fw",
    youtubeId: "hm7N4uQV8Fw",
    audioNarrationUrl: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3",
    audioDescription: "Audio Narasi Guru & Laporan Cuaca/Badai Tropis Dinamika Atmosfer",
    subMaterials: [
      {
        id: "atmosfer-1",
        slug: "lapisan-atmosfer-bumi",
        order: 1,
        title: "Struktur Vertikal 5 Lapisan Atmosfer",
        summary: "Troposfer, Stratosfer, Mesosfer, Termosfer/Ionosfer, dan Eksosfer dengan gradien suhu vertikal.",
        paragraphs: [
          "Troposfer (0–12 km): Tempat terjadinya seluruh dinamika fenomena cuaca (awan, hujan, angin, petir) dengan gradien termal vertikal penurunan suhu 0.6°C tiap kenaikan 100 meter.",
          "Stratosfer (12–50 km): Mengandung lapisan ozon (O3) pelindung dari radiasi ultraviolet berbahaya dan jalur jelajah pesawat jet komersial.",
          "Mesosfer (50–85 km): Lapisan pelindung bumi dari serbuan meteorid yang terbakar akibat gesekan gas padat.",
          "Termosfer & Ionosfer (85–500 km): Terjadi ionisasi gas yang memantulkan gelombang radio telekomunikasi dan memicu fenomena aurora.",
          "Eksosfer (>500 km): Lapisan terluar bertekanan hampa udara tempat satelit geostasioner mengorbit.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/image-about-us.webp",
            caption: "Diagram Struktur Vertikal Suhu dan Ketinggian 5 Lapisan Atmosfer Bumi",
            licenseSource: "Badan Meteorologi, Klimatologi, dan Geofisika (BMKG)",
          },
        ],
      },
      {
        id: "atmosfer-2",
        slug: "unsur-cuaca-iklim-angin-muson",
        order: 2,
        title: "Dinamika Unsur Cuaca, Iklim & Sirkulasi Angin Muson",
        summary: "Radiasi surya, suhu, kelembapan, presipitasi, dan angin muson barat serta muson timur di Indonesia.",
        paragraphs: [
          "Unsur-Unsur Cuaca: Suhu udara, tekanan udara, kelembapan nisbi (relatif), kecepatan & arah angin, perawanan, dan curah hujan.",
          "Angin Muson Barat (Oktober–April): Bertiup dari Benua Asia ke Benua Australia melintasi Samudra Hindia yang membawa uap air melimpah sehingga Indonesia mengalami musim hujan.",
          "Angin Muson Timur (April–Oktober): Bertiup dari Benua Australia yang kering dan gurun ke Benua Asia sehingga Indonesia mengalami musim kemarau.",
        ],
        media: [
          {
            type: "map",
            url: "/images/hero-earth-nusantara.webp",
            caption: "Peta Arah Sirkulasi Angin Muson Barat dan Muson Timur Wilayah Kepulauan Indonesia",
            licenseSource: "Pusat Riset Iklim dan Atmosfer BRIN / BMKG",
          },
        ],
      },
      {
        id: "atmosfer-3",
        slug: "perubahan-iklim-global",
        order: 3,
        title: "Perubahan Iklim Global, Efek Rumah Kaca & Dampaknya",
        summary: "Peningkatan konsentrasi gas rumah kaca (CO2, CH4, N2O), anomali El Nino/La Nina, dan kenaikan muka air laut.",
        paragraphs: [
          "Efek Rumah Kaca & Pemanasan Global: Peningkatan emisi karbon industri dan transportasi menahan radiasi infra merah gelombang panjang di troposfer.",
          "Anomali Iklim El Niño & La Niña: Perubahan suhu anomali permukaan laut di Samudra Pasifik ekuator tengah yang menyebabkan kekeringan ekstrem (El Niño) atau curah hujan di atas normal (La Niña) di wilayah Madiun dan Jawa Timur.",
        ],
        media: [
          {
            type: "image",
            url: "/images/cta-gabung-budaya-left.webp",
            caption: "Grafik Tren Anomali Suhu Permukaan Global dan Pola Kejadian El Nino",
            licenseSource: "IPCC (Intergovernmental Panel on Climate Change) Report",
          },
        ],
      },
    ],
  },
  {
    id: "hidrosfer",
    slug: "hidrosfer",
    order: 4,
    title: "Dinamika Hidrosfer",
    subtitle: "Tahapan Siklus Hidrologi, Perairan Darat-Laut & Konservasi DAS Kali Madiun",
    sphereName: "Hidrosfer",
    themeColor: "#0284C7",
    learningObjective:
      "Menganalisis siklus hidrologi, morfologi daerah aliran sungai (DAS), potensi laut teritorial/ZEE, serta mitigasi banjir limpasan.",
    mainVideoUrl: "https://www.youtube.com/embed/kVdE-6l7_CA",
    youtubeId: "kVdE-6l7_CA",
    subMaterials: [
      {
        id: "hidrosfer-1",
        slug: "tahapan-siklus-hidrologi",
        order: 1,
        title: "Tahapan Lengkap Siklus Hidrologi Bumi",
        summary: "Evaporasi, transpirasi, kondensasi, presipitasi, infiltrasi, perkolasi, dan limpasan permukaan.",
        paragraphs: [
          "Siklus Pendek: Evaporasi air laut → kondensasi menjadi awan di atas laut → presipitasi hujan langsung kembali ke laut.",
          "Siklus Sedang: Evaporasi & transpirasi vegetasi darat → awan terbawa angin ke daratan (adveksi) → hujan di darat → infiltrasi dan limpasan sungai kembali ke laut.",
          "Siklus Panjang: Uap air mengalami sublimasi menjadi kristal es/salju di pegunungan tinggi → pembentukan gletser → mencair perlahan mengalir ke sungai dan laut.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/feature-umum-portrait-clean.webp",
            caption: "Diagram Komprehensif Tahapan Siklus Hidrologi Global",
            licenseSource: "Direktorat Sumber Daya Air Kementerian PUPR",
          },
        ],
      },
      {
        id: "hidrosfer-2",
        slug: "perairan-darat-konservasi-das",
        order: 2,
        title: "Perairan Darat dan Pengelolaan Terpadu DAS Madiun",
        summary: "Karakteristik alur sungai hulu-tengah-hilir, danau, rawa, air tanah freatik-artesis, serta konservasi DAS.",
        paragraphs: [
          "Pembagian Zona DAS: Bagian Hulu (zona tangkapan air berlereng curam, erosi vertikal), Bagian Tengah (transportasi sedimen dan meander), serta Bagian Hilir (sedimentasi dan dataran limpasan banjir).",
          "Studi Kasus DAS Bengawan Madiun: Debit puncak sungai meningkat signifikan pada musim hujan akibat penurunan tutupan vegetasi hutan di hulu Gunung Wilis, memerlukan retensi biopori dan kolam retensi di Mejayan.",
        ],
        media: [
          {
            type: "map",
            url: "/assets/images/stimulus/stimulus_das_madiun.png",
            caption: "Peta Zonasi Tata Guna Lahan dan Sub-DAS Bengawan Madiun",
            licenseSource: "Balai Besar Wilayah Sungai (BBWS) Bengawan Solo",
          },
        ],
      },
      {
        id: "hidrosfer-3",
        slug: "perairan-laut-ruang-maritim",
        order: 3,
        title: "Potensi Perairan Laut dan Zonasi Wilayah Maritim Indonesia",
        summary: "Zona Laut Teritorial (12 mil), Landas Kontinen, dan Zona Ekonomi Eksklusif (ZEE 200 mil).",
        paragraphs: [
          "Deklarasi Djuanda 1957 & UNCLOS 1982: Pengakuan internasional atas kedaulatan negara kepulauan (Archipelagic State) yang menyatukan laut di antara pulau-pulau Indonesia.",
          "Morfologi Dasar Laut: Paparan benua (continental shelf), lereng benua (continental slope), lubuk laut (basin), dan palung laut (trench).",
        ],
        media: [
          {
            type: "map",
            url: "/images/hero-earth-nusantara.webp",
            caption: "Peta Batas Wilayah Ruang Laut dan ZEE Republik Indonesia",
            licenseSource: "Badan Informasi Geospasial (BIG) & Pushidrosal TNI AL",
          },
        ],
      },
    ],
  },
  {
    id: "biosfer",
    slug: "biosfer",
    order: 5,
    title: "Dinamika Biosfer",
    subtitle: "Faktor Persebaran Flora-Fauna, Bioma Dunia, Garis Wallace-Weber & Konservasi Hayati",
    sphereName: "Biosfer",
    themeColor: "#10B981",
    learningObjective:
      "Menganalisis faktor edafik, klimatik, geomorfologis, dan biotik persebaran makhluk hidup serta memetakan zona fauna Asiatis, Peralihan, dan Australis.",
    mainVideoUrl: "https://www.youtube.com/embed/ZI3z9okAnrU",
    youtubeId: "ZI3z9okAnrU",
    audioNarrationUrl: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c970420793.mp3",
    audioDescription: "Audio Suara Satwa & Ekosistem Hutan Hujan Tropis Nusantara",
    subMaterials: [
      {
        id: "biosfer-1",
        slug: "faktor-persebaran-flora-fauna",
        order: 1,
        title: "Faktor Pengaruh Persebaran Flora dan Fauna",
        summary: "Klimatik (suhu, curah hujan, angin), edafik (tanah), fisiografis (topografi), dan biotik (manusia/hewan).",
        paragraphs: [
          "Faktor Klimatik: Suhu, sinar matahari, kelembapan, dan presipitasi menjadi penentu utama zonasi bioma tumbuhan di permukaan bumi.",
          "Faktor Edafik: Tekstur, struktur, tingkat keasaman (pH), dan kandungan hara tanah menentukan jenis tanaman yang mampu beradaptasi.",
          "Faktor Fisiografis & Biotik: Ketinggian tempat (hukum Junghuhn) serta intervensi manusia baik dalam pelestarian maupun fragmentasi habitat.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/feature-pembelajaran-portrait-rounded.webp",
            caption: "Diagram Hubungan Zona Ketinggian Fisiografis Junghuhn Terhadap Jenis Vegetasi",
            licenseSource: "Laboratorium Biogeografi Fakultas Geografi UGM",
          },
        ],
      },
      {
        id: "biosfer-2",
        slug: "garis-wallace-weber-fauna-indonesia",
        order: 2,
        title: "Garis Wallace, Garis Weber & Tiga Zona Hayati Nusantara",
        summary: "Kawasan Fauna Asiatis (Barat), Peralihan (Wallacea), dan Australis (Timur).",
        paragraphs: [
          "Zona Asiatis (Dangkalan Sunda): Meliputi Sumatera, Jawa, Kalimantan, dan Bali. Didominasi mamalia besar (gajah, badak, harimau) dan kera.",
          "Zona Peralihan (Wallacea): Meliputi Sulawesi, Maluku, dan Nusa Tenggara. Dihuni satwa endemik purba khas seperti anoa, babirusa, komodo, dan burung maleo.",
          "Zona Australis (Dangkalan Sahul): Meliputi Papua dan pulau-pulau sekitarnya. Didominasi binatang berkantung (kangguru pohon, kuskus) dan burung berbulu indah (cenderawasih, kasuari).",
        ],
        media: [
          {
            type: "map",
            url: "/images/feature-umum-portrait-clean.webp",
            caption: "Peta Garis Pemisah Wallace dan Weber untuk Persebaran Fauna Nusantara",
            licenseSource: "Kementerian Lingkungan Hidup dan Kehutanan (KLHK)",
          },
        ],
      },
      {
        id: "biosfer-3",
        slug: "konservasi-keanekaragaman-hayati",
        order: 3,
        title: "Upaya Konservasi In-Situ dan Ex-Situ Keanekaragaman Hayati",
        summary: "Taman Nasional, Suaka Margasatwa, Cagar Alam, Kebun Raya, dan Bank Plasma Nutfah.",
        paragraphs: [
          "Konservasi In-Situ: Perlindungan spesies flora dan fauna di dalam habitat aslinya, seperti Taman Nasional Ujung Kulon, Taman Nasional Komodo, dan Suaka Margasatwa.",
          "Konservasi Ex-Situ: Pelestarian di luar habitat asli melalui penangkaran buatan, seperti Kebun Raya Bogor, kebun binatang, dan taman safari.",
        ],
        media: [
          {
            type: "image",
            url: "/images/stats-culture-bg-illustrated.webp",
            caption: "Kawasan Suaka Konservasi Satwa Endemik Hutan Tropika",
            licenseSource: "Yayasan Konservasi Alam Nusantara & BKSDA Jawa Timur",
          },
        ],
      },
    ],
  },
  {
    id: "antroposfer",
    slug: "antroposfer",
    order: 6,
    title: "Dinamika Antroposfer",
    subtitle: "Dinamika Kependudukan, Struktur Piramida, Interaksi Desa-Kota & Dampak Aktivitas Manusia",
    sphereName: "Antroposfer",
    themeColor: "#8B5CF6",
    learningObjective:
      "Menganalisis komposisi, kepadatan, dan pertumbuhan penduduk, interaksi spasial desa-kota, serta dampak aktivitas manusia terhadap kualitas lingkungan hidup.",
    mainVideoUrl: "https://www.youtube.com/embed/8GeRlzTmdHI",
    youtubeId: "8GeRlzTmdHI",
    subMaterials: [
      {
        id: "antroposfer-1",
        slug: "dinamika-kependudukan-piramida",
        order: 1,
        title: "Kuantitas, Kualitas, dan Bentuk Piramida Penduduk",
        summary: "Natalitas, mortalitas, migrasi, angka beban ketergantungan (dependency ratio), dan bonus demografi.",
        paragraphs: [
          "Faktor Demografi: Pertumbuhan penduduk alami dihitung dari selisih kelahiran (natalitas) dan kematian (mortalitas), ditambah migrasi neto (imigrasi minus emigrasi).",
          "Piramida Penduduk: Tiga bentuk utama, yaitu Ekspansif (muda/tinggi kelahiran), Stasioner (seimbang), dan Konstruktif (tua/rendah kelahiran).",
          "Bonus Demografi Indonesia: Periode emas di mana proporsi penduduk usia produktif (15–64 tahun) mendominasi, menuntut peningkatan mutu pendidikan dan literasi spasial.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/cheerful-customer-service-team.webp",
            caption: "Bagan Tiga Tipe Utama Piramida Penduduk Berdasarkan Karakteristik Demografis",
            licenseSource: "Badan Pusat Statistik (BPS) Indonesia",
          },
        ],
      },
      {
        id: "antroposfer-2",
        slug: "interaksi-spasial-desa-kota",
        order: 2,
        title: "Pemanfaatan Ruang dan Interaksi Spasial Desa-Kota",
        summary: "Teori gravitasi Reilly, indeks konektivitas Kansky, urbanisasi, dan alih fungsi lahan pertanian.",
        paragraphs: [
          "Interaksi Desa-Kota: Hubungan saling mempengaruhi antara desa sebagai penyedia bahan pangan baku dan tenaga kerja dengan kota sebagai pusat manufaktur, teknologi, dan layanan jasa.",
          "Fenomena Urban Sprawl di Madiun Raya: Pertumbuhan fisik kawasan terbangun di sepanjang jalur arteri Caruban-Mejayan yang memicu alih fungsi lahan sawah irigasi teknis menjadi permukiman dan pergudangan.",
        ],
        media: [
          {
            type: "map",
            url: "/assets/images/stimulus/stimulus_satelit_tekstur.png",
            caption: "Citra Penginderaan Jauh Pola Perubahan Tutupan Lahan Koridor Desa-Kota",
            licenseSource: "Badan Informasi Geospasial (BIG)",
          },
        ],
      },
      {
        id: "antroposfer-3",
        slug: "dampak-aktivitas-daya-dukung-lingkungan",
        order: 3,
        title: "Dampak Aktivitas Manusia dan Daya Dukung Lingkungan Hidup",
        summary: "Pembangunan berkelanjutan (SDGs), jejak ekologis (ecological footprint), dan pelestarian lingkungan hidup.",
        paragraphs: [
          "Daya Dukung Lingkungan (Carrying Capacity): Batas kemampuan ekosistem dalam menopang kehidupan populasi manusia tanpa mengalami degradasi kualitas tanah, air, dan udara.",
          "Prinsip Pembangunan Berkelanjutan: Mengintegrasikan pertumbuhan ekonomi, keadilan sosial, dan kelestarian ekologis guna menjamin ketersediaan sumber daya bagi generasi mendatang.",
        ],
        media: [
          {
            type: "image",
            url: "/images/image-about-us.webp",
            caption: "Model Pengelolaan Lingkungan Berkelanjutan Berbasis Partisipasi Komunitas Sekolah",
            licenseSource: "Pusat Penelitian Lingkungan Hidup UNESA",
          },
        ],
      },
    ],
  },
];
