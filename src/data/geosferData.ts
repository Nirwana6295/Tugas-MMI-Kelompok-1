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

export interface ReferenceItem {
  title: string;
  source: string;
  type: "Artikel" | "Daftar Pustaka";
  url?: string;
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
  references: ReferenceItem[];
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
          "Kerak Bumi (Crust): Lapisan terluar bumi yang bersifat padat, getas, dan kaku dengan ketebalan 5–70 km. Terbagi atas kerak benua (tersusun atas batuan granitis kaya silika-aluminium/SiAl, tebal 30–70 km, massa jenis ±2,7 g/cm³) dan kerak samudra (tersusun atas batuan basaltis kaya silika-magnesium/SiMa, tebal 5–10 km, massa jenis ±3,0 g/cm³). Perbedaan densitas inilah yang menyebabkan kerak samudra menunjam ke bawah kerak benua saat terjadi tumbukan lempeng konvergen.",
          "Mantel Bumi (Mantle): Lapisan terbesar yang menyusun sekitar 84% volume bumi dan membentang hingga kedalaman 2.900 km dengan suhu 1.000°C–3.700°C. Bagian atasnya mencakup astenosfer yang bersifat semi-cair plastis; di zona inilah arus konveksi termal bergerak lambat menggeser lempeng-lempeng tektonik di atasnya, dipisahkan dari kerak oleh Diskontinuitas Mohorovičić.",
          "Inti Bumi (Core): Terbagi menjadi Inti Luar (Outer Core) pada kedalaman 2.900–5.150 km yang berwujud cair logam besi-nikel dan menghasilkan efek dinamo pembentuk medan magnet bumi (magnetosfer), serta Inti Dalam (Inner Core) pada kedalaman 5.150–6.371 km yang tetap berwujud padat akibat tekanan hidrostatik ekstrem meski bersuhu 5.400°C.",
          "Siklus & Klasifikasi Batuan: Litosfer tersusun atas tiga kelompok batuan utama yang saling bertransformasi dalam siklus geologi: (1) Batuan Beku (igneous) hasil pembekuan magma baik di dalam kerak (plutonik/granit) maupun di permukaan (vulkanik/basalt, andesit); (2) Batuan Sedimen hasil pelapukan, transportasi, dan litifikasi material klastik maupun organik (batupasir, konglomerat, batu gamping); serta (3) Batuan Metamorf yang berubah struktur mineralnya akibat tekanan dan suhu tinggi (marmer, sabak, kuarsit).",
          "Implikasi Kontekstual di Jawa Timur: Struktur batuan di kawasan Madiun dan lereng Gunung Wilis didominasi oleh batuan vulkanik Kuarter (andesit dan tuf) di bagian pegunungan selatan-timur serta endapan aluvial berbutir halus di dataran rendah Bengawan Madiun, yang secara langsung memengaruhi daya dukung fondasi bangunan, kesuburan lahan, serta potensi kerentanan guncangan gempa.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/diagram-litosfer-lapisan-bumi.svg",
            caption: "Diagram Irisan Melintang Struktur Interior Bumi (Kerak, Mantel, Inti) & Klasifikasi Batuan",
            licenseSource: "Acuan Visual Pendidikan Geografi Kelas X Kemendikbudristek & USGS",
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
          "Tenaga Endogen (Konstruktif): Tenaga pembentuk muka bumi yang bersumber dari energi panas interior bumi dan bersifat membangun relief baru. Mekanisme utamanya meliputi tektonisme—baik gerak epirogenesa (pengangkatan/penurunan daratan secara lambat dan luas) maupun orogenesa (pembentukan pegunungan lipatan antiklin-sinklin dan patahan horst-graben secara cepat)—serta vulkanisme dan seisme.",
          "Vulkanisme & Aktivitas Magma: Proses naiknya magma dari astenosfer menuju litosfer melalui intrusi (batholit, lakolit, sill, diatrema) maupun ekstrusi ke permukaan. Karakteristik erupsi sangat dipengaruhi oleh viskositas dan kandungan silika magma: magma basaltis yang encer memicu erupsi efusif (lelehan lava), sedangkan magma andesitik-riolitik yang kental dan kaya gas memicu erupsi eksplosif seperti pada gunung api tipe Strato di Pulau Jawa.",
          "Seisme (Gempa Bumi): Getaran permukaan bumi akibat pelepasan energi regangan elastis secara tiba-tiba pada zona subduksi maupun sesar aktif. Analisis seismik membedakan hiposentrum (titik pusat gempa di kedalaman), episentrum (proyeksi tegak lurus di permukaan), serta gelombang primer (longitudinal), sekunder (transversal), dan gelombang permukaan (Love & Rayleigh) yang paling merusak.",
          "Tenaga Eksogen (Destruktif): Tenaga perombak bentang alam yang berasal dari atmosfer, hidrosfer, dan biosfer. Prosesnya meliputi pelapukan mekanis/fisis (akibat pemuaian termal dan pembekuan), pelapukan kimiawi (karbonasi pada bentang alam karst), dan pelapukan biologis; diikuti oleh gerakan massa tanah (mass wasting), erosi oleh air/angin/gelombang, serta sedimentasi di wilayah dataran rendah dan muara.",
          "Interaksi Kedua Tenaga di Koridor Madiun–Wilis: Bentang alam Jawa Timur bagian barat merupakan hasil keseimbangan dinamis antara tenaga endogen pengangkatan kompleks vulkanik Gunung Wilis dan Lawu dengan tenaga eksogen berupa pelapukan intensif beriklim tropis basah, pengikisan lereng, dan pengendapan material aluvial subur di dataran banjir Bengawan Madiun–Caruban.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/diagram-litosfer-tenaga-endogen-eksogen.svg",
            caption: "Morfologi Patahan Horst dan Graben Akibat Tegangan Tektonik Diferensial & Vulkanisme",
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
          "Posisi Strategis di Jalur Cincin Api Pasifik (Ring of Fire): Pertemuan tiga lempeng tektonik aktif utama—Lempeng Indo-Australia yang bergerak ke utara ±6–7 cm/tahun, Lempeng Eurasia, dan Lempeng Pasifik—menjadikan kepulauan Indonesia memiliki lebih dari 127 gunung api aktif tipe A serta zona subduksi dan sesar darat aktif (seperti Sesar Kendeng dan Sesar Grindulu di Jawa Timur) dengan intensitas kegempaan tinggi.",
          "Analisis Risiko Bencana (HOTS C4): Tingkat risiko bencana geologis di suatu wilayah tidak hanya ditentukan oleh besarnya bahaya (hazard), tetapi juga oleh tingkat kerentanan (vulnerability) fisik, sosial, dan ekonomi serta rendahnya kapasitas (capacity) masyarakat. Oleh karena itu, kajian geografi menekankan pemetaan Kawasan Rawan Bencana (KRB) I, II, dan III sebelum penetapan zonasi permukiman dan fasilitas publik.",
          "Mitigasi Struktural: Upaya pengurangan risiko melalui rekayasa fisik dan infrastruktur tahan bencana, antara lain penerapan standar bangunan tahan gempa (SNI 1726), pembangunan talud dan bronjong penahan lereng rawan longsor, pembangunan sistem sabo dam untuk mengendalikan aliran lahar dingin vulkanik, serta pemasangan sensor seismograf dan pemecah gelombang (breakwater) di pesisir rawan tsunami.",
          "Mitigasi Non-Struktural & Kesiapsiagaan Sekolah: Penguatan kapasitas masyarakat melalui regulasi Rencana Tata Ruang Wilayah (RTRW) berbasis kebencanaan, pemanfaatan Sistem Peringatan Dini (Early Warning System/InaTEWS BMKG), serta pelaksanaan simulasi evakuasi mandiri secara berkala di lingkungan sekolah seperti SMA Negeri 1 Mejayan.",
          "Prosedur Evakuasi & Respons Cepat: Pemahaman titik kumpul aman (assembly point) di ruang terbuka bebas kabel listrik dan bangunan tinggi, penerapan teknik perlindungan diri 'Drop, Cover, and Hold On' saat gempa berlangsung, serta penyediaan tas siaga bencana berisi dokumen penting, P3K, air minum, dan senter untuk fase tanggap darurat 72 jam pertama.",
        ],
        media: [
          {
            type: "map",
            url: "/images/peta-mitigasi-ring-of-fire.svg",
            caption: "Peta Zonasi Kawasan Rawan Bencana (KRB) Vulkanik & Jalur Ring of Fire Indonesia",
            licenseSource: "Badan Geologi PVMBG & BNPB Indonesia",
          },
        ],
      },
    ],
    references: [
      {
        title: "Struktur Litosfer & Lempeng Tektonik Pembentuk Muka Bumi",
        source: "Ensiklopedia Geografi Ilmiah Terbuka",
        type: "Artikel",
        url: "https://id.wikipedia.org/wiki/Litosfer",
      },
      {
        title: "Jalur Cincin Api Pasifik (Ring of Fire) & Aktivitas Vulkanik",
        source: "Kajian Geologi Sabuk Alpide–Pasifik",
        type: "Artikel",
        url: "https://id.wikipedia.org/wiki/Cincin_Api_Pasifik",
      },
      {
        title: "Katili, J.A. (1980). Geotectonics of Indonesia: A Modern View.",
        source: "Google Scholar — Referensi Tektonik Indonesia",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=Geotectonics+of+Indonesia+Katili",
      },
      {
        title: "Somantri, L., & Huda, N. (2022). Geografi SMA/MA Kelas X Kurikulum Merdeka.",
        source: "Google Scholar — Dinamika Litosfer",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=Geografi+Kelas+X+Dinamika+Litosfer",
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
          "Konsep Genesis Tanah (Pedogenesis): Menurut V.V. Dokuchaev dan Hans Jenny, tanah bukan sekadar hancuran batu mati, melainkan tubuh alam dinamis hasil interaksi lima faktor pembentuk utama: Iklim (cl), Organisme (o), Topografi/Relief (r), Bahan Induk (p), dan Waktu (t). Perubahan salah satu faktor saja akan menghasilkan jenis dan kesuburan tanah yang berbeda meski berasal dari batuan induk yang sama.",
          "Peran Iklim & Pelapukan Tropis: Di wilayah beriklim tropis basah seperti Indonesia, suhu udara yang hangat sepanjang tahun dan curah hujan tinggi (>2.000 mm/tahun) mempercepat laju pelapukan kimiawi (hidrolisis, oksidasi, dan pelarutan mineral). Kondisi ini membuat pembentukan profil tanah tropis berlangsung jauh lebih cepat dan dalam dibandingkan wilayah beriklim sedang atau kutub.",
          "Kontribusi Bahan Induk & Organisme: Bahan induk vulkanik seperti abu dan lahar Gunung Wilis menghasilkan tanah Andosol yang gembur, berpori, serta kaya unsur hara fosfat dan kalium; sementara batuan gamping menghasilkan tanah Mediteran atau Renzina yang lebih basa. Mikroorganisme tanah, cacing tanah, dan akar vegetasi berperan menguraikan seresah menjadi humus yang memperbaiki struktur agregat tanah.",
          "Pengaruh Topografi & Waktu: Pada lereng curam (>30%), laju erosi permukaan sering lebih cepat daripada pembentukan tanah sehingga menghasilkan solum tanah tipis (Entisol/Inceptisol). Sebaliknya, pada dataran landai dan lembah sungai, akumulasi bahan halus berlangsung stabil dalam jangka waktu ratusan hingga ribuan tahun membentuk tanah Aluvial yang subur.",
          "Sifat Fisik & Kimia Tanah: Evaluasi kesuburan pedosfer dilakukan melalui pengukuran tekstur tanah (perbandingan fraksi pasir, debu, dan liat dalam segitiga tekstur), struktur granular/remah, porositas, kapasitas tukar kation (KTK), serta derajat keasaman (pH tanah optimum 6,0–7,0 agar unsur hara tersedia maksimal bagi akar tanaman).",
        ],
        media: [
          {
            type: "image",
            url: "/images/feature-peta-tematik.jpg",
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
          "Konsep Profil Tanah Vertikal: Jika tanah digali secara vertikal hingga batuan dasar, akan tampak lapisan-lapisan horizontal yang berbeda warna, tekstur, dan komposisi kimianya yang disebut horizon tanah. Keterbacaan profil O-A-E-B-C-R menjadi indikator utama tingkat perkembangan umur dan kesuburan suatu lahan.",
          "Horizon O (Organik) & Horizon A (Topsoil): Horizon O merupakan lapisan teratas di lantai hutan atau kebun yang tersusun atas seresah daun, ranting, dan humus terdekomposisi berwarna cokelat kehitaman. Di bawahnya terdapat Horizon A (lapisan olah/topsoil) setebal 15–35 cm yang bercampur erat antara mineral batuan terlapuk dan bahan organik sehingga menjadi zona utama perakaran tanaman pangan.",
          "Horizon E (Eluviasi / Pencucian): Lapisan berwarna pucat keabuan yang umum dijumpai pada tanah hutan bercurah hujan tinggi. Pada zona ini terjadi proses eluviasi, yaitu pencucian partikel liat, senyawa besi, aluminium, dan bahan organik ke bawah oleh perkolasi air hujan sehingga menyisakan butiran kuarsa dan debu yang lebih terang.",
          "Horizon B (Subsoil / Iluviasi): Lapisan penimbunan (akumulasi) material hasil pencucian dari Horizon A dan E. Teksturnya lebih padat, lebih liat, dan sering berwarna kemerahan hingga kekuningan akibat oksidasi senyawa besi (Fe) dan aluminium (Al). Meski kurang subur dibanding Horizon A, lapisan ini penting sebagai penyimpan cadangan air tanah.",
          "Horizon C (Regolit) & Horizon R (Bedrock): Horizon C tersusun atas pecahan batuan induk yang telah mengalami pelapukan parsial dan belum banyak dipengaruhi aktivitas biologis akar tanaman. Paling dasar adalah Horizon R berupa batuan induk padat (bedrock) yang masih utuh dan keras, yang menjadi sumber mineral primer bagi lapisan-lapisan tanah di atasnya.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/diagram-pedosfer-horizon-tanah.svg",
            caption: "Diagram Profil Penampang Vertikal Horizon Tanah Tropika Basah (O-A-E-B-C-R)",
            licenseSource: "Buku Pedoman Klasifikasi Tanah Nasional & IPB",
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
          "Tahapan & Bentuk Erosi Air: Degradasi tanah paling masif di wilayah tropis disebabkan oleh erosi air hujan yang berlangsung bertahap: dimulai dari erosi percik (splash) saat butir hujan menghantam agregat tanah terbuka, berlanjut menjadi erosi lembar (sheet) yang mengikis lapisan topsoil secara merata, erosi alur (rill) membentuk parit kecil, hingga erosi parit dalam (gully) yang merusak struktur lahan secara permanen.",
          "Dampak Ekologis & Ekonomi Degradasi Lahan: Hilangnya Horizon A yang kaya humus menurunkan produktivitas pertanian secara drastis sekaligus memicu pendangkalan (sedimentasi) pada saluran irigasi, waduk, dan sungai di hilir—seperti meningkatnya kekeruhan dan pendangkalan di aliran Kali Madiun saat puncak musim penghujan.",
          "Metode Konservasi Vegetatif: Strategi perlindungan tanah memanfaatkan tanaman hidup untuk menahan energi kinetik tetesan hujan dan memperkuat ikatan akar, antara lain melalui penanaman tanaman penutup tanah (cover crop), sistem wanatani (agroforestry) yang memadukan pohon keras dengan tanaman semusim, pergiliran tanaman (crop rotation), serta penanaman berjalur sejajar garis kontur (contour strip cropping).",
          "Metode Konservasi Mekanik / Sipil Teknis: Rekayasa fisik permukaan lahan untuk memperlambat kecepatan aliran permukaan (surface runoff) dan memperpanjang waktu resapan air. Teknik utamanya meliputi pembuatan terasering bangku (bench terrace) pada lereng miring, guludan bersaluran, saluran pembuangan air (SPA) berumput, rorak (lubang resapan), dan cekdam pengendali sedimen.",
          "Metode Konservasi Kimiawi & Biopori Perkotaan: Penggunaan pembenah tanah (soil conditioner) alami maupun sintetis untuk memantapkan agregat tanah agar tidak mudah terdispersi air, pengapuran (dolomit) pada tanah asam, serta pembuatan lubang resapan biopori (LRB) di lingkungan permukiman dan halaman sekolah SMA Negeri 1 Mejayan guna mengurangi genangan sekaligus menghasilkan kompos alami.",
        ],
        media: [
          {
            type: "image",
            url: "/images/stats-geosfer-bg.jpg",
            caption: "Penerapan Teras Bangku dan Rorak untuk Mitigasi Erosi Lereng Curam",
            licenseSource: "Kementerian LHK — Balai Pengelolaan DAS Solo",
          },
        ],
      },
    ],
    references: [
      {
        title: "FAO Soils Portal — Global Soil Classification, Properties & Conservation",
        source: "Food and Agriculture Organization (FAO PBB)",
        type: "Artikel",
        url: "https://www.fao.org/soils-portal/en/",
      },
      {
        title: "Proses Pedogenesis, Horizon Tanah O-A-E-B-C-R & Pelapukan Batuan",
        source: "Ensiklopedia Ilmu Tanah Terbuka",
        type: "Artikel",
        url: "https://id.wikipedia.org/wiki/Pedosfer",
      },
      {
        title: "Hardjowigeno, S. (2015). Ilmu Tanah: Genesis, Klasifikasi & Kesuburan.",
        source: "Google Scholar — Akademika Pressindo",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=Ilmu+Tanah+Hardjowigeno",
      },
      {
        title: "Arsyad, S. (2010). Konservasi Tanah dan Air (Edisi Kedua).",
        source: "Google Scholar — IPB Press, Bogor",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=Konservasi+Tanah+dan+Air+Arsyad",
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
          "Komposisi & Fungsi Atmosfer: Selubung gas yang menyelimuti bumi dengan ketebalan lebih dari 1.000 km, tersusun atas Nitrogen (78,08%), Oksigen (20,95%), Argon (0,93%), Karbon Dioksida (0,04%), serta uap air dan aerosol. Atmosfer berfungsi menjaga stabilitas suhu bumi, menyediakan gas pernapasan, serta menyaring radiasi berenergi tinggi dari luar angkasa.",
          "Troposfer (0–12 km; di ekuator ±16–18 km): Lapisan terbawah yang menampung hampir 80% massa udara dan uap air. Seluruh dinamika cuaca (awan, hujan, angin, badai petir) terjadi di sini. Suhu udara turun rata-rata 0,6°C setiap kenaikan ketinggian 100 meter (gradien termal vertikal), yang menjelaskan mengapa kawasan lereng Gunung Wilis jauh lebih sejuk dibandingkan dataran rendah Mejayan.",
          "Stratosfer (12–50 km): Pada lapisan ini suhu justru meningkat seiring ketinggian akibat keberadaan lapisan ozon (O₃) pada ketinggian 20–35 km yang menyerap radiasi ultraviolet (UV-B dan UV-C) berbahaya dari matahari. Udara di stratosfer sangat stabil dan minim awan turbulensi sehingga menjadi jalur jelajah ideal bagi pesawat jet komersial jarak jauh.",
          "Mesosfer (50–85 km): Lapisan atmosfer terdingin dengan suhu puncak mencapai -90°C di mesopouse. Meski kerapatan udaranya tipis, gesekan molekul gas pada lapisan ini cukup kuat untuk membakar dan menghancurkan jutaan meteorid yang jatuh ke bumi setiap hari sebelum sempat menghantam permukaan.",
          "Termosfer/Ionosfer (85–500 km) & Eksosfer (>500 km): Pada termosfer terjadi penyerapan radiasi surya ekstrem yang mengionisasi gas (membentuk ionosfer), berperan memantulkan gelombang radio komunikasi jarak jauh serta memunculkan fenomena aurora di wilayah kutub. Di atasnya terletak eksosfer yang berangsur-angsur menyatu dengan ruang hampa antarplanet, tempat orbit berbagai satelit cuaca dan komunikasi.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/diagram-atmosfer-vertikal.svg",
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
          "Perbedaan Cuaca & Iklim: Cuaca (weather) merupakan kondisi fisis atmosfer pada suatu tempat dalam waktu singkat (jam hingga hari) yang cepat berubah, sedangkan iklim (climate) adalah pola statistik rata-rata unsur cuaca dalam periode panjang (minimal 30 tahun menurut standar WMO). Unsur pengukurnya meliputi penyinaran matahari, suhu, tekanan udara, angin, kelembapan, awan, dan curah hujan.",
          "Mekanisme Terbentuknya Angin & Tekanan Udara: Angin bergerak dari zona bertekanan udara tinggi (maksimum/dingin) menuju zona bertekanan rendah (minimum/hangat) sesuai hukum Buys Ballot, dan mengalami pembelokan akibat gaya Coriolis rotasi bumi (berbelok ke kanan di belahan bumi utara dan ke kiri di belahan bumi selatan).",
          "Angin Muson Barat (Oktober–April): Saat matahari berada di belahan bumi selatan, Benua Australia mengalami pemanasan intensif (tekanan rendah) sementara Benua Asia mendingin (tekanan tinggi). Angin bertiup dari Asia menuju Australia melewati Laut Cina Selatan dan Samudra Hindia sambil mengangkut massa uap air melimpah, sehingga memicu musim penghujan di sebagian besar wilayah Indonesia.",
          "Angin Muson Timur (April–Oktober): Sebaliknya, ketika matahari berada di belahan bumi utara, Benua Asia bertekanan rendah dan Benua Australia bertekanan tinggi. Angin bertiup dari gurun Australia yang kering menuju Asia dengan kandungan uap air sangat sedikit, sehingga menyebabkan musim kemarau di Jawa, Bali, dan Nusa Tenggara.",
          "Tipe Hujan & Klasifikasi Iklim Lokal: Selain hujan konvektif/zenital di daerah khatulistiwa, wilayah pegunungan seperti lereng Wilis dan Lawu sering mengalami hujan orografis akibat pengangkatan massa udara lembap menuruni/menaiki lereng gunung. Menurut klasifikasi Schmidt-Ferguson dan Oldeman, pola curah hujan ini menentukan kalender tanam padi dan palawija bagi petani di Kabupaten Madiun.",
        ],
        media: [
          {
            type: "map",
            url: "/images/hero-geosfer-earth.jpg",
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
          "Mekanisme Efek Rumah Kaca (Greenhouse Effect): Secara alami, gas rumah kaca seperti uap air (H₂O), karbon dioksida (CO₂), metana (CH₄), dan dinitrogen oksida (N₂O) menjaga suhu rata-rata bumi tetap hangat di kisaran 15°C. Namun, pembakaran bahan bakar fosil, deforestasi, dan aktivitas industri meningkatkan konsentrasi gas tersebut secara drastis sehingga memerangkap radiasi inframerah gelombang panjang dan memicu pemanasan global.",
          "Anomali Iklim El Niño & La Niña (ENSO): Fenomena interaksi laut-atmosfer di Samudra Pasifik ekuatorial yang berdampak kuat pada iklim Indonesia. Saat El Niño terjadi, suhu muka laut Pasifik timur menghangat dan melemahkan angin pasat, menarik massa awan hujan menjauh dari Indonesia sehingga memicu kekeringan ekstrem, gagal panen, dan kebakaran hutan.",
          "Dampak La Niña & Cuaca Ekstrem Lokal: Sebaliknya, fase La Niña menguatkan angin pasat yang mendorong lebih banyak uap air ke perairan Nusantara, meningkatkan curah hujan di atas normal (hingga +20% sampai +40%). Di wilayah Jawa Timur dan DAS Madiun, kondisi ini memperbesar risiko banjir genangan, tanah longsor lereng, serta serangan hama pertanian akibat kelembapan berlebih.",
          "Kenaikan Muka Air Laut & Krisis Ekosistem: Mencairnya es kutub dan pemuaian termal air laut mengancam wilayah pesisir dataran rendah (rob dan abrasi), memicu pemutihan terumbu karang (coral bleaching) akibat pengasaman laut, serta menggeser zona kesesuaian iklim berbagai komoditas pangan strategis nasional.",
          "Strategi Mitigasi & Adaptasi Perubahan Iklim: Upaya menekan emisi melalui transisi energi terbarukan (surya, panas bumi), reboisasi hutan penyerap karbon, pengembangan varietas tanaman tahan kekeringan, serta peran aktif generasi muda SMA dalam kampanye pengurangan jejak karbon (hemat energi, pengelolaan sampah organik, dan transportasi ramah lingkungan).",
        ],
        media: [
          {
            type: "image",
            url: "/images/cta-geosfer-collab.jpg",
            caption: "Grafik Tren Anomali Suhu Permukaan Global dan Pola Kejadian El Nino",
            licenseSource: "IPCC (Intergovernmental Panel on Climate Change) Report",
          },
        ],
      },
    ],
    references: [
      {
        title: "NASA Global Climate Change — Vital Signs of the Planet & Greenhouse Gases",
        source: "NASA Climate Science Portal",
        type: "Artikel",
        url: "https://climate.nasa.gov/",
      },
      {
        title: "Struktur Vertikal 5 Lapisan Atmosfer Bumi & Karakteristik Termal",
        source: "Ensiklopedia Ilmu Atmosfer Terbuka",
        type: "Artikel",
        url: "https://id.wikipedia.org/wiki/Atmosfer_Bumi",
      },
      {
        title: "Tjasyono, B. (2004). Klimatologi (Edisi Revisi).",
        source: "Google Scholar — Penerbit ITB, Bandung",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=Klimatologi+Bayong+Tjasyono",
      },
      {
        title: "Lakitan, B. (2002). Dasar-Dasar Klimatologi untuk Pertanian Tropis.",
        source: "Google Scholar — RajaGrafindo Persada",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=Dasar+Dasar+Klimatologi+Lakitan",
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
          "Keseimbangan Air Global: Sekitar 97,2% air di bumi berada di lautan sebagai air asin, sementara hanya 2,8% berupa air tawar (yang sebagian besar tersimpan dalam gletser kutub dan air tanah dalam). Melalui energi radiasi matahari dan gaya gravitasi bumi, air terus bersirkulasi secara tertutup tanpa bertambah maupun berkurang jumlah totalnya melalui siklus hidrologi.",
          "Tahapan Utama Penguapan & Pembentukan Awan: Air mengalami evaporasi dari permukaan laut, danau, dan sungai, serta transpirasi dari stomata daun vegetasi (gabungannya disebut evapotranspirasi). Uap air yang naik mengalami pendinginan adiabatik di troposfer hingga mencapai titik jenuh dan berkondensasi di sekitar inti kondensasi membentuk awan.",
          "Siklus Pendek, Sedang, dan Panjang: (1) Siklus Pendek terjadi ketika air laut menguap, berkondensasi, dan turun sebagai hujan langsung di atas laut; (2) Siklus Sedang terjadi saat angin membawa uap air menuju daratan (adveksi), turun sebagai hujan, meresap ke tanah, dan kembali ke laut melalui aliran sungai; (3) Siklus Panjang terjadi di wilayah dingin/pegunungan tinggi saat uap air mengalami sublimasi menjadi salju/gletser sebelum mencair perlahan.",
          "Infiltrasi, Perkolasi & Aliran Permukaan (Runoff): Air hujan yang mencapai permukaan daratan sebagian mengalami intersepsi oleh tajuk pohon, lalu meresap ke dalam pori-pori tanah atas (infiltrasi) dan turun lebih dalam menuju zona jenuh akuifer (perkolasi). Apabila intensitas hujan melebihi kapasitas infiltrasi tanah (misalnya pada permukaan beton perkotaan atau lahan gundul), kelebihan air berubah menjadi limpasan permukaan (surface runoff).",
          "Neraca Air & Pengendalian Banjir: Perubahan tutupan lahan dari kawasan bervegetasi menjadi kawasan terbangun secara drastis meningkatkan koefisien limpasan permukaan dan menurunkan cadangan air tanah. Oleh karena itu, penerapan prinsip 'zero delta Q' melalui sumur resapan, biopori, dan ruang terbuka hijau sangat krusial untuk menjaga keseimbangan siklus hidrologi lokal.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/feature-peta-tematik.jpg",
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
          "Karakteristik Zona Daerah Aliran Sungai (DAS): Suatu wilayah daratan yang dibatasi punggung bukit/pegunungan tempat air hujan berkumpul menuju satu sungai utama. Bagian Hulu dicirikan oleh lereng curam, arus deras, lembah berbentuk huruf V, dan erosi vertikal dominan; Bagian Tengah berlereng landai dengan erosi lateral dan pengendapan seimbang; sedangkan Bagian Hilir memiliki lembah lebar berbentuk U, arus lambat, berkelok-kelok (meander), serta rawan genangan banjir.",
          "Pola Aliran Sungai & Kontrol Geologis: Bentuk jaringan sungai mencerminkan struktur geologi batuan di bawahnya: pola dendritik (mirip ranting pohon) pada batuan homogen dataran rendah, pola radial sentrifugal pada puncak kerucut gunung api seperti Gunung Wilis dan Lawu, pola trelis pada daerah lipatan, serta pola rektangular pada zona patahan batuan keras.",
          "Perairan Darat Lainnya (Danau, Rawa & Air Tanah): Selain sungai, perairan darat mencakup danau (tektonik, vulkanik/kaldera, karst, tapal kuda/oxbow lake), rawa pasang surut maupun rawa air tawar, serta air tanah yang terbagi atas air tanah freatik (dangkal di atas lapisan kedap air, sumber sumur warga) dan air tanah artesis (tertekan di antara dua lapisan kedap air).",
          "Studi Kasus Sub-DAS Bengawan Madiun: Sebagai anak sungai utama Bengawan Solo di Jawa Timur bagian barat, Sub-DAS Kali Madiun menampung aliran dari lereng Gunung Wilis di timur dan Gunung Lawu di barat. Penurunan tutupan hutan di zona hulu dalam beberapa dekade terakhir mempercepat waktu konsentrasi aliran banjir menuju dataran rendah Madiun, Caruban, dan Mejayan.",
          "Strategi Pengelolaan Terpadu (One River, One Plan): Konservasi DAS menuntut koordinasi lintas kabupaten antara wilayah hulu dan hilir melalui reboisasi daerah tangkapan air (catchment area), normalisasi tanggul sungai, pembangunan embung serta kolam retensi di koridor Mejayan, dan pelarangan pembuangan limbah domestik maupun alih fungsi sempadan sungai.",
        ],
        media: [
          {
            type: "map",
            url: "/images/stats-geosfer-bg.jpg",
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
          "Deklarasi Djuanda 1957 & UNCLOS 1982: Tonggak hukum maritim yang mengakui Indonesia sebagai Negara Kepulauan (Archipelagic State), sehingga perairan di antara pulau-pulau bukan lagi pemisah melainkan pemersatu wilayah kedaulatan Republik Indonesia yang diukur dari garis pangkal kepulauan terluar.",
          "Tiga Zona Batas Laut Hukum Internasional: (1) Laut Teritorial selebar 12 mil laut dari garis pangkal di mana negara memiliki kedaulatan penuh atas air, dasar laut, dan ruang udara di atasnya; (2) Zona Tambahan (12–24 mil) untuk pengawasan bea cukai, imigrasi, dan fiskal; serta (3) Zona Ekonomi Eksklusif (ZEE) hingga 200 mil laut dan Landas Kontinen yang memberi hak berdaulat mengeksplorasi serta mengelola sumber daya hayati maupun mineral dasar laut.",
          "Morfologi Dasar Laut & Sirkulasi Arlindo: Relief dasar samudra mencakup paparan benua dangkal (Dangkalan Sunda & Sahul <200 m), lereng benua curam, dataran abisal, punggungan tengah samudra, lubuk laut (basin), dan palung laut dalam (Palung Jawa sedalam >7.000 m). Indonesia juga menjadi lintasan Arus Lintas Indonesia (Arlindo) dari Samudra Pasifik ke Samudra Hindia yang memengaruhi kesuburan perikanan dan iklim regional.",
          "Potensi Ekonomi Biru (Blue Economy): Laut Nusantara menyimpan kekayaan sumber daya perikanan tangkap dan budidaya, ekosistem terumbu karang tertinggi di dunia (Segitiga Terumbu Karang/Coral Triangle), hutan mangrove penyerap karbon, cadangan energi minyak-gas lepas pantai, serta jalur perdagangan maritim strategis ALKI I, II, dan III.",
          "Tantangan & Konservasi Ekosistem Laut: Ancaman utama meliputi penangkapan ikan ilegal (illegal fishing), polusi sampah plastik mikro di samudra, pemutihan terumbu karang akibat kenaikan suhu laut, serta abrasi pantai. Diperlukan pengawasan satelit kelautan, penetapan Kawasan Konservasi Perairan (KKP), dan rehabilitasi sabuk hijau mangrove pesisir.",
        ],
        media: [
          {
            type: "map",
            url: "/images/hero-geosfer-earth.jpg",
            caption: "Peta Batas Wilayah Ruang Laut dan ZEE Republik Indonesia",
            licenseSource: "Badan Informasi Geospasial (BIG) & Pushidrosal TNI AL",
          },
        ],
      },
    ],
    references: [
      {
        title: "Tahapan Siklus Hidrologi Pendek, Sedang & Panjang serta Neraca Air",
        source: "Ensiklopedia Hidrologi Terbuka",
        type: "Artikel",
        url: "https://id.wikipedia.org/wiki/Siklus_air",
      },
      {
        title: "United Nations Convention on the Law of the Sea (UNCLOS 1982) Official Text",
        source: "United Nations (PBB) — Hukum Laut & ZEE",
        type: "Artikel",
        url: "https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf",
      },
      {
        title: "Asdak, C. (2018). Hidrologi dan Pengelolaan Daerah Aliran Sungai.",
        source: "Google Scholar — UGM Press, Yogyakarta",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=Hidrologi+dan+Pengelolaan+DAS+Asdak",
      },
      {
        title: "Seyhan, E. (1990). Dasar-Dasar Hidrologi.",
        source: "Google Scholar — UGM Press, Yogyakarta",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=Dasar+Dasar+Hidrologi+Ersin+Seyhan",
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
    mainVideoUrl: "https://www.youtube.com/embed/Jb55BC-g1Pw",
    youtubeId: "Jb55BC-g1Pw",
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
          "Konsep Biosfer & Ekosistem: Biosfer merupakan lapisan tipis di permukaan bumi (mencakup litosfer atas, hidrosfer, dan troposfer bawah) tempat seluruh makhluk hidup berinteraksi dengan komponen abiotik membentuk bioma-bioma besar dunia seperti hutan hujan tropis, sabana, stepa, gurun, hutan gugur, taiga, hingga tundra.",
          "Faktor Klimatik (Iklim): Suhu udara, intensitas cahaya matahari, kelembapan udara, curah hujan, dan angin merupakan penentu utama distribusi flora dan fauna. Tumbuhan di zona iklim tropis basah berdaun lebar dan selalu hijau (evergreen), sedangkan di daerah sabana musim kering panjang seperti Indonesia bagian timur didominasi padang rumput dan semak tahan kering (xerofit).",
          "Faktor Edafik (Tanah): Kesuburan fisik dan kimia tanah—seperti tekstur, ketebalan humus, aerasi, kadar air tanah, serta tingkat keasaman (pH)—sangat menentukan jenis tumbuhan yang mampu tumbuh optimal. Misalnya, kawasan kapur berdrainase cepat mendukung pertumbuhan hutan jati (Tectona grandis) seperti di hutan jati wilayah Madiun utara dan Bojonegoro.",
          "Faktor Fisiografis (Relief & Ketinggian): Perbedaan ketinggian tempat mengubah suhu dan tekanan udara secara drastis. Sesuai zonasi iklim Junghuhn di Indonesia, zona panas (0–600 mdpl) cocok untuk padi, tebu, dan kelapa; zona sedang (600–1.500 mdpl) untuk kopi, teh, dan karet; zona sejuk (1.500–2.500 mdpl) untuk cemara dan pinus; serta zona dingin (>2.500 mdpl) untuk lumut.",
          "Faktor Biotik & Sejarah Geologi: Interaksi antarorganisme (simbiosis, penyerbukan oleh serangga/burung, rantai makanan) serta intervensi manusia turut mengubah peta sebaran hayati. Manusia dapat memperluas penyebaran tanaman budidaya unggul di satu sisi, namun juga mengancam satwa liar melalui fragmentasi habitat dan pembukaan lahan.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/diagram-biosfer-zona-junghuhn.svg",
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
          "Sejarah Geologi Zaman Es (Pleistosen): Keunikan keanekaragaman fauna Indonesia terbentuk akibat fluktuasi muka air laut global jutaan tahun lalu. Saat Zaman Es, wilayah barat Nusantara menyatu dengan daratan Asia membentuk Dangkalan Sunda, sedangkan wilayah timur menyatu dengan Australia membentuk Dangkalan Sahul, sementara kawasan tengah tetap dipisahkan oleh palung laut dalam.",
          "Garis Wallace & Garis Weber: Alfred Russel Wallace menarik garis imajiner pemisah antara zona fauna Asiatis dan Peralihan (melewati Selat Makassar dan Selat Lombok). Selanjutnya, Max Weber menetapkan batas keseimbangan perbandingan fauna Asiatis-Australis (melewati sebelah timur Sulawesi dan Nusa Tenggara menuju Kepulauan Maluku).",
          "Zona Fauna Asiatis (Indonesia Bagian Barat): Meliputi Sumatra, Jawa, Kalimantan, dan Bali. Didominasi oleh mamalia berukuran besar (gajah Sumatra, badak bercula satu, harimau, banteng Jawa), beragam primata (orangutan, owa Jawa), serta burung berkicau berwarna sederhana namun bersuara merdu (jalak Bali, murai batu).",
          "Zona Fauna Peralihan / Wallacea (Indonesia Bagian Tengah): Meliputi Pulau Sulawesi, Kepulauan Maluku, dan Nusa Tenggara. Karena terisolasi laut dalam selama jutaan tahun, wilayah ini memiliki tingkat endemisitas tertinggi di dunia dengan satwa purba unik yang tidak ditemukan di benua Asia maupun Australia, seperti komodo, anoa, babirusa, tarsius, dan burung maleo.",
          "Zona Fauna Australis (Indonesia Bagian Timur): Meliputi Pulau Papua dan kepulauan di sekitarnya. Memiliki kesamaan karakteristik dengan fauna Australia, yaitu minimnya mamalia besar bertubuh plasenta, banyaknya hewan berkantung (marsupialia) seperti kanguru pohon, kuskus, dan walabi, serta kekayaan burung berbulu sangat cerah dan indah seperti cenderawasih dan kasuari.",
        ],
        media: [
          {
            type: "map",
            url: "/images/feature-peta-tematik.jpg",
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
          "Urgensi Konservasi Megabiodiversitas: Sebagai salah satu negara dengan tingkat keanekaragaman hayati (megabiodiversity) terbesar di dunia, Indonesia menghadapi tekanan serius berupa deforestasi, perburuan liar, perdagangan satwa dilindungi, dan spesies invasif yang mendorong ribuan spesies masuk daftar merah terancam punah (IUCN Red List).",
          "Konservasi In-Situ (Pelestarian di Habitat Asli): Upaya melindungi spesies flora dan fauna secara alami di dalam ekosistem asalnya agar proses evolusi dan rantai makanan tetap berjalan utuh. Bentuknya meliputi Cagar Alam (perlindungan ekosistem ketat), Suaka Margasatwa (fokus pada satwa khas dan habitatnya), serta Taman Nasional yang terbagi ke dalam zona inti, rimba, dan pemanfaatan ekowisata terbatas.",
          "Contoh Kawasan Konservasi In-Situ Nasional: Taman Nasional Ujung Kulon (habitat terakhir badak Jawa), Taman Nasional Tanjung Puting (rehabilitasi orangutan Kalimantan), Taman Nasional Bromo Tengger Semeru dan Alas Purwo di Jawa Timur, Taman Nasional Baluran (ekosistem sabana banteng), serta Taman Nasional Komodo di Nusa Tenggara Timur.",
          "Konservasi Ex-Situ (Pelestarian di Luar Habitat Asli): Strategi penyelamatan plasma nutfah apabila habitat alaminya rusak atau populasi liar sudah terlalu kritis untuk bertahan sendiri. Dilakukan melalui penangkaran terkelola, Kebun Raya (seperti Kebun Raya Bogor dan Kebun Raya Purwodadi Pasuruan), arboretum, taman safari, serta penyimpanan benih pada bank genetik (seed bank).",
          "Peran Masyarakat & Pendidikan Lingkungan: Keberhasilan konservasi modern bergantung pada keterlibatan komunitas lokal melalui skema perhutanan sosial, ekowisata berbasis masyarakat (community-based ecotourism), serta penanaman kesadaran ekologis di kalangan pelajar SMA melalui gerakan penghijauan sekolah dan bank bibit tanaman lokal.",
        ],
        media: [
          {
            type: "image",
            url: "/images/stats-geosfer-bg.jpg",
            caption: "Kawasan Suaka Konservasi Satwa Endemik Hutan Tropika",
            licenseSource: "Yayasan Konservasi Alam Nusantara & BKSDA Jawa Timur",
          },
        ],
      },
    ],
    references: [
      {
        title: "Biogeografi Garis Wallace & Pembagian Tiga Zona Fauna Nusantara",
        source: "Ensiklopedia Biogeografi Terbuka",
        type: "Artikel",
        url: "https://id.wikipedia.org/wiki/Garis_Wallace",
      },
      {
        title: "NASA Earth Observatory — Global Vegetation, Biomes & Biosphere Maps",
        source: "NASA Earth Observatory",
        type: "Artikel",
        url: "https://earthobservatory.nasa.gov/global-maps",
      },
      {
        title: "Wallace, A.R. (1869). The Malay Archipelago: Land of the Orang-utan and Bird of Paradise.",
        source: "Google Scholar — Macmillan and Co.",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=The+Malay+Archipelago+Wallace",
      },
      {
        title: "Whitten, T., Soeriaatmadja, R.E., & Afiff, S.A. (1996). The Ecology of Java and Bali.",
        source: "Google Scholar — Periplus Editions",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=The+Ecology+of+Java+and+Bali+Whitten",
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
          "Dinamika Kuantitas Penduduk: Perubahan jumlah penduduk suatu wilayah dipengaruhi oleh tiga komponen demografi utama: kelahiran (natalitas), kematian (mortalitas), dan perpindahan (migrasi). Pertumbuhan penduduk total dirumuskan dari pertumbuhan alami (kelahiran dikurangi kematian) ditambah migrasi neto (imigrasi dikurangi emigrasi), yang datanya dihimpun lewat sensus, survei, dan registrasi penduduk.",
          "Tiga Bentuk Utama Piramida Penduduk: Komposisi penduduk menurut umur dan jenis kelamin divisualisasikan dalam tiga tipe piramida: (1) Piramida Ekspansif (kerucut muda) dengan angka kelahiran tinggi, khas negara berkembang; (2) Piramida Stasioner (granat) dengan angka kelahiran dan kematian seimbang; serta (3) Piramida Konstruktif (batu nisan) dengan angka kelahiran rendah dan proporsi lansia tinggi.",
          "Rasio Ketergantungan (Dependency Ratio): Indikator ekonomi-demografis yang membandingkan jumlah penduduk usia nonproduktif (0–14 tahun dan ≥65 tahun) terhadap penduduk usia produktif (15–64 tahun). Semakin rendah rasio ketergantungan, semakin ringan beban ekonomi yang harus ditanggung oleh angkatan kerja aktif dalam suatu wilayah.",
          "Bonus Demografi Indonesia (2020–2035): Indonesia sedang berada pada jendela peluang emas di mana proporsi penduduk usia produktif mencapai ±68–70%. Namun, bonus ini hanya akan berubah menjadi akselerasi ekonomi apabila diimbangi dengan peningkatan kualitas SDM (pendidikan vokasi, literasi digital, kesehatan, dan penciptaan lapangan kerja).",
          "Kualitas Penduduk & Indeks Pembangunan Manusia (IPM): Selain kuantitas, dinamika antroposfer menilai kualitas hidup melalui tiga dimensi IPM: umur panjang dan hidup sehat (angka harapan hidup), pengetahuan (rata-rata dan harapan lama sekolah), serta standar hidup layak (pengeluaran per kapita riil) sebagai tolok ukur keberhasilan pembangunan wilayah.",
        ],
        media: [
          {
            type: "diagram",
            url: "/images/about-geosfer-mmi.jpg",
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
          "Hakikat Interaksi Spasial Desa–Kota: Hubungan timbal balik saling memengaruhi antara wilayah perdesaan (penyuplai bahan pangan, bahan mentah industri, dan tenaga kerja) dengan wilayah perkotaan (pusat pengolahan, teknologi, perdagangan, dan layanan pendidikan-kesehatan). Menurut Edward Ullman, interaksi wilayah terjadi karena tiga faktor: adanya wilayah saling melengkapi (regional complementarity), kesempatan berintervensi (intervening opportunity), dan kemudahan transfer ruang (spatial transfer ability).",
          "Analisis Kekuatan Interaksi (Teori Gravitasi & Konektivitas): Kekuatan interaksi antara dua wilayah dapat dihitung menggunakan model gravitasi W.J. Reilly yang berbanding lurus dengan hasil kali jumlah penduduk kedua kota dan berbanding terbalik dengan kuadrat jaraknya. Sementara kelancaran akses transportasi diukur melalui indeks konektivitas K.J. Kansky berdasarkan perbandingan jumlah jaringan jalan dan jumlah simpul kota.",
          "Dampak Positif & Negatif Urbanisasi: Perpindahan penduduk dan perluasan gaya hidup kota memicu peningkatan pendapatan, transfer inovasi teknologi ke desa, dan pertumbuhan sektor jasa. Sebaliknya, urbanisasi tak terkendali menyebabkan munculnya kawasan kumuh (slum area), kemacetan lalu lintas, polusi udara, serta berkurangnya tenaga kerja muda sektor pertanian di desa.",
          "Fenomena Urban Sprawl di Koridor Caruban–Mejayan: Sebagai Pusat Kegiatan Wilayah (PKW) dan ibu kota administratif Kabupaten Madiun, kawasan Mejayan–Caruban mengalami pertumbuhan fisik kawasan terbangun yang pesat di sepanjang koridor arteri nasional. Perkembangan permukiman, ruko, dan kawasan industri memicu alih fungsi lahan sawah irigasi teknis secara signifikan.",
          "Penataan Ruang Berbasis RTRW: Untuk mencegah konflik pemanfaatan ruang dan menyusutnya Lahan Pertanian Pangan Berkelanjutan (LP2B), pemerintah daerah menetapkan Rencana Tata Ruang Wilayah (RTRW) yang membagi zona budidaya pertanian, zona lindung resapan air, serta zona permukiman dan jasa perkotaan secara terukur.",
        ],
        media: [
          {
            type: "map",
            url: "/images/feature-peta-tematik.jpg",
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
          "Konsep Daya Dukung & Daya Tampung Lingkungan: Daya dukung lingkungan (carrying capacity) adalah batas kemampuan ekosistem dalam menyokong kehidupan manusia dan organisme lain tanpa mengalami kerusakan permanen, sedangkan daya tampung adalah kemampuan lingkungan menyerap zat, energi, atau limbah yang masuk ke dalamnya. Jika populasi dan konsumsi melampaui batas ini, terjadi krisis air bersih, pencemaran, dan kelangkaan pangan.",
          "Jejak Ekologis (Ecological Footprint): Ukuran luas lahan dan perairan produktif yang dibutuhkan untuk menghasilkan sumber daya yang dikonsumsi suatu populasi sekaligus menyerap limbah yang dihasilkannya. Gaya hidup konsumtif perkotaan dengan ketergantungan tinggi pada energi fosil dan plastik sekali pakai menghasilkan jejak ekologis jauh lebih besar daripada kapasitas regenerasi bumi.",
          "Dampak Aktivitas Antropogenik terhadap 5 Sfera Lain: Aktivitas manusia menjadi pendorong utama perubahan geosfer modern (era Antroposen)—mulai dari penambangan masif (litosfer), pencemaran pestisida dan degradasi lahan (pedosfer), emisi gas rumah kaca (atmosfer), pembuangan limbah cair ke sungai (hidrosfer), hingga menyusutnya keanekaragaman hayati (biosfer).",
          "Prinsip Pembangunan Berkelanjutan (Sustainable Development Goals/SDGs): Strategi pembangunan yang memenuhi kebutuhan generasi masa kini tanpa mengorbankan hak dan kemampuan generasi masa depan. Konsep ini bertumpu pada keseimbangan tiga pilar utama: pertumbuhan ekonomi yang inklusif, keadilan sosial masyarakat, dan kelestarian ekosistem lingkungan hidup.",
          "Aksi Nyata Sekolah Adiwiyata & Komunitas Pelajar: Implementasi etika lingkungan dapat dimulai dari lingkup terdekat di SMA Negeri 1 Mejayan melalui penerapan ekonomi sirkular (3R: Reduce, Reuse, Recycle), pemilahan sampah terpadu, konservasi energi listrik dan air bersih, serta pemanfaatan teknologi geospasial untuk memantau kondisi lingkungan sekitar.",
        ],
        media: [
          {
            type: "image",
            url: "/images/about-geosfer-mmi.jpg",
            caption: "Model Pengelolaan Lingkungan Berkelanjutan Berbasis Partisipasi Komunitas Sekolah",
            licenseSource: "Pusat Penelitian Lingkungan Hidup UNESA",
          },
        ],
      },
    ],
    references: [
      {
        title: "World Population Trends, Demographic Dividend & Urbanization Analysis",
        source: "United Nations Population Fund (UNFPA PBB)",
        type: "Artikel",
        url: "https://www.unfpa.org/world-population-trends",
      },
      {
        title: "Sustainable Development Goals (SDGs) — 17 Tujuan Pembangunan Berkelanjutan",
        source: "United Nations Department of Economic and Social Affairs",
        type: "Artikel",
        url: "https://sdgs.un.org/goals",
      },
      {
        title: "Bintarto, R. (1989). Interaksi Desa–Kota dan Permasalahannya.",
        source: "Google Scholar — Ghalia Indonesia",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=Interaksi+Desa+Kota+Bintarto",
      },
      {
        title: "Mantra, I.B. (2015). Demografi Umum (Edisi Kedua).",
        source: "Google Scholar — Pustaka Pelajar",
        type: "Daftar Pustaka",
        url: "https://scholar.google.com/scholar?q=Demografi+Umum+Ida+Bagoes+Mantra",
      },
    ],
  },
];
