export interface QuizOption {
  id: "A" | "B" | "C" | "D";
  text: string;
}

export interface QuizQuestion {
  question_id: string;
  chapter_id: string;
  order: number;
  cognitive_level: "C4";
  stimulus_type: "map" | "diagram" | "image" | "case_study";
  stimulus_url?: string;
  stimulus_text: string;
  question_text: string;
  options: QuizOption[];
  correct_option: "A" | "B" | "C" | "D";
  feedback_explanation: string;
}

export const c4QuizBank: QuizQuestion[] = [
  // ================= 1. LITOSFER (10 SOAL C4) =================
  {
    question_id: "GEO-LIT-C4-01",
    chapter_id: "litosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-litosfer-lapisan-bumi.svg",
    stimulus_text:
      "Diagram irisan bumi menunjukkan kerak samudra tersusun atas batuan basaltis (massa jenis ±3,0 g/cm³, tebal 5–10 km) sedangkan kerak benua tersusun atas batuan granitis (massa jenis ±2,7 g/cm³, tebal 30–70 km).",
    question_text:
      "Ketika kedua kerak tersebut bertumbukan secara konvergen di selatan Pulau Jawa, mengapa kerak samudra selalu menunjam ke bawah kerak benua?",
    options: [
      { id: "A", text: "Karena kerak samudra lebih tebal sehingga terdorong ke bawah oleh gaya gravitasi." },
      { id: "B", text: "Karena kerak samudra memiliki massa jenis lebih tinggi (±3,0 g/cm³) dibanding kerak benua (±2,7 g/cm³)." },
      { id: "C", text: "Karena suhu kerak benua lebih panas sehingga mengapung di atas inti luar cair." },
      { id: "D", text: "Karena kerak samudra hanya tersusun atas batuan sedimen lepas yang mudah larut." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Berdasarkan prinsip isostasi dan densitas, kerak samudra basaltis (SiMa) lebih padat (3,0 g/cm³) dibandingkan kerak benua granitis (SiAl, 2,7 g/cm³), sehingga kerak samudra menunjam (subduksi) masuk ke astenosfer.",
  },
  {
    question_id: "GEO-LIT-C4-02",
    chapter_id: "litosfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-litosfer-lapisan-bumi.svg",
    stimulus_text:
      "Pada kedalaman 100–350 km di bagian atas mantel bumi terdapat lapisan astenosfer bersuhu 1.000°C–3.700°C yang bersifat semi-cair plastis.",
    question_text:
      "Bagaimana peran mekanis arus konveksi pada lapisan astenosfer tersebut terhadap pergerakan lempeng litosfer di atasnya?",
    options: [
      { id: "A", text: "Menahan lempeng agar tetap diam dan mencegah terjadinya gempa tektonik." },
      { id: "B", text: "Menghasilkan medan magnet bumi melalui putaran besi-nikel padat." },
      { id: "C", text: "Menggerakkan lempeng litosfer melalui aliran panas naik dan turun secara perlahan." },
      { id: "D", text: "Membekukan seluruh magma menjadi batuan sedimen klastik di dasar laut." },
    ],
    correct_option: "C",
    feedback_explanation:
      "Panas dari inti bumi memicu arus konveksi di astenosfer plastis: massa panas naik ke punggungan tengah samudra dan massa mendingin turun di zona subduksi, menyeret lempeng litosfer di atasnya.",
  },
  {
    question_id: "GEO-LIT-C4-03",
    chapter_id: "litosfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-litosfer-lapisan-bumi.svg",
    stimulus_text:
      "Inti Luar (2.900–5.150 km) berwujud cair logam besi-nikel, sedangkan Inti Dalam (5.150–6.371 km) bersuhu lebih tinggi (5.400°C) namun tetap berwujud padat.",
    question_text:
      "Faktor fisis apakah yang menyebabkan Inti Dalam tetap berwujud padat meskipun suhunya lebih tinggi daripada Inti Luar?",
    options: [
      { id: "A", text: "Tekanan hidrostatik dari seluruh lapisan di atasnya sangat ekstrem sehingga titik lebur logam meningkat." },
      { id: "B", text: "Kandungan air laut yang meresap hingga pusat bumi mendinginkan inti dalam." },
      { id: "C", text: "Inti dalam tersusun atas batuan apung ringan yang tidak dapat mencair." },
      { id: "D", text: "Tidak adanya gaya gravitasi di pusat bumi sehingga atom tidak bergerak." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Tekanan litostatik jutaan atmosfer di pusat bumi memaksa atom besi-nikel (NiFe) tersusun rapat dalam fase padat meskipun suhunya mencapai 5.400°C.",
  },
  {
    question_id: "GEO-LIT-C4-04",
    chapter_id: "litosfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-litosfer-lapisan-bumi.svg",
    stimulus_text:
      "Di kawasan lereng Gunung Wilis ditemukan banyak batuan andesit bertekstur halus, sedangkan di wilayah selatan Tulungagung ditemukan batuan marmer hasil ubahan batu gamping.",
    question_text:
      "Berdasarkan siklus batuan, bagaimanakah perbedaan proses pembentukan kedua jenis batuan tersebut?",
    options: [
      { id: "A", text: "Andesit terbentuk dari pengendapan sungai, sedangkan marmer berasal dari pembekuan lava cepat." },
      { id: "B", text: "Andesit merupakan batuan beku luar hasil pembekuan magma di permukaan, sedangkan marmer adalah batuan metamorf akibat tekanan dan suhu tinggi." },
      { id: "C", text: "Keduanya merupakan batuan sedimen organik yang terbentuk di laut dalam." },
      { id: "D", text: "Marmer terbentuk dari pelapukan mekanis andesit akibat angin." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Andesit adalah batuan beku vulkanik (ekstrusif) khas busur gunung api Jawa, sedangkan marmer adalah batuan metamorf kontak/regional hasil rekristalisasi batu gamping akibat panas dan tekanan tinggi.",
  },
  {
    question_id: "GEO-LIT-C4-05",
    chapter_id: "litosfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-litosfer-tenaga-endogen-eksogen.svg",
    stimulus_text:
      "Diagram morfologi memperlihatkan bagian kerak bumi yang terangkat tinggi (horst) berdampingan dengan blok kerak yang amblas membentuk lembah (graben) akibat tegangan tektonik diferensial.",
    question_text:
      "Jika terjadi hujan berintensitas tinggi pada zona patahan graben yang dikelilingi tebing horst curam, risiko geomorfologis apakah yang paling dominan terjadi?",
    options: [
      { id: "A", text: "Pembentukan pulau atol karang di puncak horst." },
      { id: "B", text: "Gerakan massa tanah (longsor) dari tebing sesar dan akumulasi sedimentasi/banjir di lembah graben." },
      { id: "C", text: "Pemekaran lantai samudra di tengah lembah graben." },
      { id: "D", text: "Pengangkatan blok graben menjadi gunung api perisai dalam semalam." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Lereng patahan horst yang curam rentan mengalami longsor (mass wasting) saat jenuh air, sementara cekungan graben menjadi zona penampungan limpasan air dan endapan sedimen.",
  },
  {
    question_id: "GEO-LIT-C4-06",
    chapter_id: "litosfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-litosfer-tenaga-endogen-eksogen.svg",
    stimulus_text:
      "Gunung api tipe Strato di Pulau Jawa memiliki magma bersifat andesitik dengan kandungan silika dan gas terlarut tinggi, berbeda dengan gunung api perisai di Hawaii yang magmanya basaltis encer.",
    question_text:
      "Mengapa gunung api tipe Strato di Jawa cenderung mengalami erupsi eksplosif (letusan dahsyat) dibandingkan tipe perisai?",
    options: [
      { id: "A", text: "Magma andesitik sangat encer sehingga langsung mengalir tenang keluar kawah." },
      { id: "B", text: "Magma kental kaya silika memerangkap tekanan gas tinggi hingga akhirnya meledak secara eksplosif." },
      { id: "C", text: "Dapur magma gunung api strato berada di bawah dasar laut dalam." },
      { id: "D", text: "Gunung api strato tidak memiliki kawah utama maupun saluran diatrema." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Viskositas magma yang tinggi (kaya SiO₂) menghambat pelepasan gas vulkanik secara perlahan, sehingga tekanan terakumulasi di dapur magma dan memicu letusan eksplosif.",
  },
  {
    question_id: "GEO-LIT-C4-07",
    chapter_id: "litosfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-litosfer-tenaga-endogen-eksogen.svg",
    stimulus_text:
      "Di koridor Caruban–Mejayan dan lereng Gunung Wilis, batuan vulkanik purba terus-menerus mengalami pelapukan kimiawi tropis serta pengangkutan material oleh aliran sungai menuju dataran rendah.",
    question_text:
      "Bagaimanakah keterkaitan antara tenaga endogen dan eksogen dalam membentuk kesuburan dataran aluvial Bengawan Madiun?",
    options: [
      { id: "A", text: "Tenaga endogen menyediakan material vulkanik kaya mineral, lalu tenaga eksogen (pelapukan & sedimentasi sungai) mengendapkannya di dataran rendah." },
      { id: "B", text: "Tenaga eksogen melelehkan kerak bumi menjadi magma subur di dataran rendah." },
      { id: "C", text: "Tenaga endogen mengikis seluruh lapisan tanah atas hingga tersisa batuan induk." },
      { id: "D", text: "Kedua tenaga bekerja terpisah dan tidak pernah memengaruhi bentang lahan." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Tenaga endogen (vulkanisme Wilis-Lawu) memasok batuan vulkanik kaya mineral, kemudian tenaga eksogen (pelapukan, erosi, dan sedimentasi sungai) merombak dan mengendapkannya menjadi tanah aluvial subur.",
  },
  {
    question_id: "GEO-LIT-C4-08",
    chapter_id: "litosfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-mitigasi-ring-of-fire.svg",
    stimulus_text:
      "Peta Ring of Fire Indonesia menunjukkan zona subduksi di selatan Jawa dengan potensi gempa megathrust dan sesar aktif daratan seperti Sesar Kendeng di Jawa Timur.",
    question_text:
      "Dalam analisis mitigasi struktural untuk gedung sekolah bertingkat di kawasan rawan gempa Jawa Timur, langkah rekayasa manakah yang paling tepat diprioritaskan?",
    options: [
      { id: "A", text: "Membangun gedung tinggi tanpa tulangan baja agar lebih ringan." },
      { id: "B", text: "Menerapkan standar konstruksi tahan gempa (SNI 1726) dengan kolom ikat daktail serta menghindari pendirian bangunan tepat di atas jalur sesar aktif." },
      { id: "C", text: "Menutup seluruh ruang terbuka hijau sekolah dengan beton tebal." },
      { id: "D", text: "Memasang jendela kaca penuh tanpa rangka penguat di lantai dasar." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Mitigasi struktural gempa berfokus pada ketahanan struktur bangunan (SNI 1726) yang lentur/daktail terhadap gelombang permukaan serta sempadan aman dari jalur sesar aktif.",
  },
  {
    question_id: "GEO-LIT-C4-09",
    chapter_id: "litosfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-mitigasi-ring-of-fire.svg",
    stimulus_text:
      "Saat terjadi erupsi gunung api di jalur Ring of Fire, material piroklastik halus menumpuk di lereng atas dan berpotensi terbawa hujan lebat menjadi aliran lahar dingin.",
    question_text:
      "Mengapa pembangunan sabo dam di alur sungai berhulu gunung api menjadi strategi mitigasi struktural yang efektif?",
    options: [
      { id: "A", text: "Untuk menghentikan aktivitas magma di dalam dapur magma gunung api." },
      { id: "B", text: "Untuk menahan dan memperlambat energi aliran material batu serta pasir lahar dingin agar tidak menerjang permukiman hilir." },
      { id: "C", text: "Untuk mengubah arah angin agar abu vulkanik tidak jatuh ke daratan." },
      { id: "D", text: "Untuk mempercepat erosi tebing sungai agar aliran air lebih deras." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Sabo dam berfungsi sebagai bendung penahan sedimen yang menyaring bongkah batu dan meredam kecepatan aliran lahar hujan sebelum mencapai permukiman di hilir.",
  },
  {
    question_id: "GEO-LIT-C4-10",
    chapter_id: "litosfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-mitigasi-ring-of-fire.svg",
    stimulus_text:
      "SMA Negeri 1 Mejayan melaksanakan program Sekolah Siaga Bencana sebagai bagian dari mitigasi non-struktural di Kabupaten Madiun.",
    question_text:
      "Ketika guncangan gempa kuat tiba-tiba terjadi saat kegiatan belajar di ruang kelas lantai 2, tindakan mitigasi mandiri apakah yang paling tepat dilakukan siswa?",
    options: [
      { id: "A", text: "Berlari berdesakan menuruni tangga saat guncangan masih berlangsung kencang." },
      { id: "B", text: "Berdiri tepat di samping lemari buku tinggi dan kaca jendela." },
      { id: "C", text: "Melakukan teknik Drop, Cover, and Hold On di bawah meja kokoh hingga guncangan mereda, lalu evakuasi tertib menuju titik kumpul terbuka." },
      { id: "D", text: "Menggunakan lift sekolah agar lebih cepat mencapai halaman." },
    ],
    correct_option: "C",
    feedback_explanation:
      "Saat guncangan berlangsung, melindungi kepala dan leher di bawah meja kokoh mencegah cedera akibat reruntuhan plafon/perabot; evakuasi lewat tangga dilakukan tertib menuju lapangan terbuka setelah guncangan berhenti.",
  },

  // ================= 2. PEDOSFER (10 SOAL C4) =================
  {
    question_id: "GEO-PED-C4-01",
    chapter_id: "pedosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Menurut Dokuchaev dan Jenny, pembentukan tanah dipengaruhi lima faktor: Iklim (cl), Organisme (o), Relief/Topografi (r), Bahan Induk (p), dan Waktu (t).",
    question_text:
      "Mengapa profil solum tanah di wilayah beriklim tropis basah seperti Jawa Timur umumnya lebih dalam dibandingkan daerah gurun kering meskipun berasal dari bahan induk yang sama?",
    options: [
      { id: "A", text: "Suhu hangat dan curah hujan tinggi (>2.000 mm/tahun) mempercepat laju pelapukan kimiawi batuan induk." },
      { id: "B", text: "Daerah gurun tidak memiliki batuan induk maupun gaya gravitasi." },
      { id: "C", text: "Curah hujan tinggi membekukan batuan dasar sehingga tidak mudah hancur." },
      { id: "D", text: "Faktor waktu di daerah tropis berjalan lebih lambat dibanding daerah kutub." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Air dan suhu tinggi adalah katalis utama reaksi hidrolisis, oksidasi, dan pelarutan mineral batuan induk, sehingga pedogenesis di iklim tropis basah membentuk solum tanah yang jauh lebih tebal.",
  },
  {
    question_id: "GEO-PED-C4-02",
    chapter_id: "pedosfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Kawasan lereng Gunung Wilis memiliki jenis tanah Andosol yang gembur dan subur, sedangkan dataran rendah Caruban–Madiun didominasi tanah Aluvial.",
    question_text:
      "Faktor pembentuk tanah apakah yang paling dominan membedakan karakteristik kesuburan Andosol di lereng gunung dengan Aluvial di dataran banjir?",
    options: [
      { id: "A", text: "Perbedaan jenis bahan induk (abu vulkanik vs endapan sungai) serta topografi lereng vs dataran." },
      { id: "B", text: "Perbedaan jarak kedua lokasi terhadap garis khatulistiwa." },
      { id: "C", text: "Perbedaan kecepatan rotasi bumi di wilayah pegunungan." },
      { id: "D", text: "Pengaruh pasang surut air laut yang menggenangi lereng Gunung Wilis." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Andosol berkembang dari bahan induk abu/material vulkanik di lereng gunung berapi, sedangkan Aluvial terbentuk dari akumulasi material halus hasil erosi yang diendapkan aliran sungai di dataran rendah.",
  },
  {
    question_id: "GEO-PED-C4-03",
    chapter_id: "pedosfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Hasil uji sampel tanah kebun menunjukkan pH sangat masam (4,5) dan struktur tanah padat sehingga pertumbuhan akar tanaman pangan terhambat.",
    question_text:
      "Tindakan perbaikan sifat kimia dan fisik tanah manakah yang paling tepat dilakukan secara terpadu?",
    options: [
      { id: "A", text: "Menyiram lahan dengan air garam laut agar pH naik seketika." },
      { id: "B", text: "Melakukan pengapuran (dolomit) untuk menaikkan pH ke kisaran 6,0–7,0 serta menambah bahan organik/kompos guna membentuk struktur remah." },
      { id: "C", text: "Memadatkan tanah menggunakan alat berat agar air tidak meresap." },
      { id: "D", text: "Membakar seluruh seresah di permukaan agar horizon O hilang." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Kapur dolomit menetralkan keasaman tanah (meningkatkan pH menuju 6,0–7,0 agar unsur hara tersedia optimal), sedangkan kompos memperbaiki aerasi, porositas, dan struktur granular tanah.",
  },
  {
    question_id: "GEO-PED-C4-04",
    chapter_id: "pedosfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Diagram penampang vertikal profil tanah menampilkan urutan lapisan dari atas ke bawah: Horizon O, A, E, B, C, dan R.",
    question_text:
      "Apabila suatu lahan hutan mengalami pencucian mineral liat dan besi berwarna pucat pada lapisan di bawah topsoil, lalu terakumulasi pada lapisan di bawahnya, manakah pasangan horizon yang mengalami proses eluviasi dan iluviasi tersebut?",
    options: [
      { id: "A", text: "Eluviasi di Horizon R dan iluviasi di Horizon O." },
      { id: "B", text: "Eluviasi (pencucian) terjadi di Horizon E dan iluviasi (penimbunan) terjadi di Horizon B." },
      { id: "C", text: "Eluviasi di Horizon C dan iluviasi di Horizon A." },
      { id: "D", text: "Eluviasi dan iluviasi hanya terjadi pada batuan dasar (Bedrock)." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Horizon E (Eluviasi) mengalami pencucian partikel liat, Fe, dan Al oleh perkolasi air hujan sehingga berwarna pucat, lalu material tersebut mengendap di Horizon B (Iluviasi / subsoil).",
  },
  {
    question_id: "GEO-PED-C4-05",
    chapter_id: "pedosfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Pada tebing galian jalan terlihat lapisan paling atas berwarna cokelat gelap penuh akar halus, sementara di bagian paling bawah terdapat batuan padas keras yang belum lapuk.",
    question_text:
      "Berdasarkan karakteristik profil tanah, lapisan manakah yang paling krusial dilindungi dari erosi agar kesuburan pertanian tetap terjaga?",
    options: [
      { id: "A", text: "Horizon R (Bedrock) karena merupakan batuan padat keras." },
      { id: "B", text: "Horizon O dan Horizon A (Topsoil) karena mengandung humus, mikroorganisme, dan unsur hara utama bagi akar tanaman." },
      { id: "C", text: "Horizon C (Regolit) karena belum dipengaruhi aktivitas biologis." },
      { id: "D", text: "Lapisan batuan induk di bawah kedalaman 5 meter." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Horizon O (seresah/humus) dan Horizon A (topsoil) merupakan zona utama akumulasi bahan organik dan hara yang menopang pertumbuhan vegetasi pangan.",
  },
  {
    question_id: "GEO-PED-C4-06",
    chapter_id: "pedosfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Sebuah lahan miring >35% di daerah perbukitan hanya memiliki ketebalan tanah (solum) tipis (<20 cm) di atas Horizon C dan R.",
    question_text:
      "Mengapa lahan berlereng curam tersebut cenderung memiliki solum tanah yang sangat tipis?",
    options: [
      { id: "A", text: "Karena laju pengikisan (erosi) oleh aliran permukaan lebih cepat daripada laju pelapukan pembentukan tanah." },
      { id: "B", text: "Karena sinar matahari tidak pernah mengenai daerah berlereng miring." },
      { id: "C", text: "Karena di lereng curam tidak terdapat batuan induk pembentuk tanah." },
      { id: "D", text: "Karena air hujan selalu membeku sebelum menyentuh permukaan lereng." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Kemiringan lereng mempercepat energi kinetik aliran permukaan (runoff), sehingga material tanah baru yang terbentuk terus terangkut ke lembah sebelum menebal.",
  },
  {
    question_id: "GEO-PED-C4-07",
    chapter_id: "pedosfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/stats-geosfer-bg.jpg",
    stimulus_text:
      "Lahan terbuka tanpa penutup vegetasi di perbukitan mengalami erosi percik (splash) saat hujan turun, berkembang menjadi erosi alur (rill) dan parit dalam (gully).",
    question_text:
      "Bagaimanakah mekanisme terjadinya erosi parit (gully) dapat merusak lahan pertanian dan ekosistem sungai di hilir sekaligus?",
    options: [
      { id: "A", text: "Erosi parit membentuk saluran air dalam yang memutus lahan olah serta mengangkut volume sedimen besar yang mendangkalkan sungai hilir." },
      { id: "B", text: "Erosi parit menambah ketebalan humus di lereng atas secara alami." },
      { id: "C", text: "Erosi parit mencegah masuknya sinar UV ke lapisan atmosfer." },
      { id: "D", text: "Erosi parit mengubah batu gamping menjadi batuan beku granit." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Erosi parit (gully) mengoyak solum tanah hingga membentuk jurang kecil yang menyulitkan pengolahan lahan dan mengirim muatan sedimen tinggi pemicu pendangkalan sungai/waduk di hilir.",
  },
  {
    question_id: "GEO-PED-C4-08",
    chapter_id: "pedosfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/stats-geosfer-bg.jpg",
    stimulus_text:
      "Petani di lereng perbukitan menerapkan metode konservasi vegetatif dengan memadukan pohon keras berakar dalam (alpukat/kopi) bersama tanaman semusim penutup tanah.",
    question_text:
      "Mengapa sistem wanatani (agroforestry) dan tanaman penutup tanah (cover crop) efektif menekan laju erosi pada lereng?",
    options: [
      { id: "A", text: "Tajuk daun memecah energi kinetik tetesan hujan sebelum menghantam tanah, sementara perakaran mengikat agregat tanah dan meningkatkan infiltrasi." },
      { id: "B", text: "Akar pohon membuat permukaan tanah menjadi kedap air seperti beton." },
      { id: "C", text: "Tanaman penutup tanah mempercepat aliran limpasan permukaan menuju sungai." },
      { id: "D", text: "Pohon keras menghentikan proses fotosintesis di lereng gunung." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Konservasi vegetatif bekerja melalui intersepsi tajuk terhadap energi kinetik hujan (mencegah erosi percik) serta pengikatan struktur agregat tanah oleh jaringan akar.",
  },
  {
    question_id: "GEO-PED-C4-09",
    chapter_id: "pedosfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/stats-geosfer-bg.jpg",
    stimulus_text:
      "Pada lahan pertanian berlereng curam, petani membangun teras bangku (bench terrace) yang dilengkapi saluran pembuangan air (SPA) berumput dan rorak.",
    question_text:
      "Apakah fungsi utama pembuatan teras bangku secara mekanik/sipil teknis dalam pengelolaan lahan lereng?",
    options: [
      { id: "A", text: "Memperpanjang lereng agar air hujan mengalir semakin cepat ke hilir." },
      { id: "B", text: "Memperpendek panjang lereng dan mengurangi kemiringan bidang olah sehingga kecepatan aliran permukaan menurun dan air lebih banyak meresap." },
      { id: "C", text: "Mengubah tanah aluvial menjadi batuan induk padat." },
      { id: "D", text: "Menghilangkan seluruh unsur hara nitrogen di lapisan topsoil." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Teras bangku memotong lereng panjang menjadi bidang-bidang datar bertangga, memperlambat aliran permukaan (runoff), memberi waktu infiltrasi, dan menyalurkan kelebihan air lewat SPA.",
  },
  {
    question_id: "GEO-PED-C4-10",
    chapter_id: "pedosfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Di halaman sekolah SMA Negeri 1 Mejayan banyak area berpaving yang sering mengalami genangan air saat hujan deras.",
    question_text:
      "Bagaimana penerapan lubang resapan biopori (LRB) yang diisi sampah organik daun dapat mengatasi genangan sekaligus memperbaiki kualitas pedosfer?",
    options: [
      { id: "A", text: "Biopori menutup seluruh pori-pori tanah agar air mengalir ke jalan raya." },
      { id: "B", text: "Lubang biopori memicu aktivitas cacing/fauna tanah membentuk pori kapiler resapan air sekaligus menguraikan daun menjadi kompos penyubur tanah." },
      { id: "C", text: "Biopori meningkatkan suhu tanah hingga 100°C untuk menguapkan air hujan." },
      { id: "D", text: "Sampah organik di dalam biopori mengubah tanah liat menjadi pasir kuarsa." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Lubang resapan biopori mempercepat daya resap air ke dalam tanah melalui lorong biologis aktivitas fauna tanah dan menghasilkan kompos organik alami.",
  },

  // ================= 3. ATMOSFER (10 SOAL C4) =================
  {
    question_id: "GEO-ATM-C4-01",
    chapter_id: "atmosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Diagram vertikal atmosfer menunjukkan suhu di dataran rendah Mejayan (ketinggian ±65 mdpl) tercatat 32°C. Sesuai gradien termal vertikal troposfer, suhu turun rata-rata 0,6°C setiap kenaikan 100 meter.",
    question_text:
      "Berapakah perkiraan suhu udara di kawasan wisata lereng Gunung Wilis pada ketinggian 1.065 mdpl berdasarkan hukum gradien termal tersebut?",
    options: [
      { id: "A", text: "Sekitar 38°C karena lebih dekat dengan matahari." },
      { id: "B", text: "Sekitar 26°C karena terjadi kenaikan ketinggian 1.000 meter yang menurunkan suhu sebesar 6°C." },
      { id: "C", text: "Sekitar 20°C karena berada di lapisan mesosfer." },
      { id: "D", text: "Tetap 32°C karena tekanan udara tidak memengaruhi suhu troposfer." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Selisih ketinggian = 1.065 - 65 = 1.000 m (10 × 100 m). Penurunan suhu = 10 × 0,6°C = 6°C. Jadi suhu di lereng Wilis = 32°C - 6°C = 26°C.",
  },
  {
    question_id: "GEO-ATM-C4-02",
    chapter_id: "atmosfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Pada diagram suhu vertikal atmosfer, di troposfer suhu menurun terhadap ketinggian, namun di lapisan stratosfer (12–50 km) suhu justru kembali meningkat.",
    question_text:
      "Mengapa terjadi pembalikan tren suhu (meningkat seiring ketinggian) pada lapisan stratosfer?",
    options: [
      { id: "A", text: "Adanya lapisan ozon (O₃) yang menyerap energi radiasi ultraviolet (UV) matahari dan mengubahnya menjadi panas." },
      { id: "B", text: "Banyaknya awan kumulonimbus dan petir yang memanaskan stratosfer." },
      { id: "C", text: "Gesekan meteorid yang terbakar habis di lapisan stratosfer bawah." },
      { id: "D", text: "Pantulan gelombang radio AM/FM oleh ion gas stratosfer." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Molekul ozon (O₃) pada ketinggian 20–35 km menyerap radiasi UV-B dan UV-C berenergi tinggi dari matahari, menyebabkan suhu udara di stratosfer bagian atas meningkat.",
  },
  {
    question_id: "GEO-ATM-C4-03",
    chapter_id: "atmosfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Pesawat jet komersial jarak jauh memilih terbang di batas atas troposfer hingga stratosfer bawah (ketinggian ±11–13 km), sementara gelombang radio jarak jauh dipantulkan pada ketinggian >85 km.",
    question_text:
      "Mengapa pesawat komersial menghindari terbang lama di tengah troposfer yang penuh awan tebal, dan lapisan apakah yang memantulkan gelombang radio tersebut?",
    options: [
      { id: "A", text: "Troposfer bebas awan sehingga membosankan; gelombang radio dipantulkan eksosfer." },
      { id: "B", text: "Stratosfer bawah tenang dan minim turbulensi cuaca; gelombang radio dipantulkan oleh Ionosfer (Termosfer)." },
      { id: "C", text: "Mesosfer sangat panas untuk mesin pesawat; gelombang radio dipantulkan ozon." },
      { id: "D", text: "Pesawat menghindari ionosfer karena penuh hujan asam; radio dipantulkan troposfer." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Stratosfer bawah sangat stabil dan bebas badai/awan cuaca, sedangkan lapisan Termosfer mengandung ion bermuatan (Ionosfer) yang memantulkan gelombang radio telekomunikasi.",
  },
  {
    question_id: "GEO-ATM-C4-04",
    chapter_id: "atmosfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Setiap hari jutaan batuan meteorid dari luar angkasa memasuki atmosfer bumi, tetapi hampir seluruhnya habis terbakar sebelum mencapai permukaan bumi.",
    question_text:
      "Di lapisan atmosfer manakah meteorid tersebut terbakar habis dan mengapa lapisan tersebut sangat dingin?",
    options: [
      { id: "A", text: "Di Troposfer karena curah hujan memadamkan meteorid." },
      { id: "B", text: "Di Mesosfer (50–85 km) akibat gesekan dengan molekul gas padat, dan suhunya paling dingin (hingga -90°C) karena minim penyerapan radiasi surya." },
      { id: "C", text: "Di Eksosfer karena hampa udara sempurna." },
      { id: "D", text: "Di Stratosfer karena ozon membekukan meteorid." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Mesosfer berfungsi sebagai perisai meteorid melalui gesekan udara berkecepatan tinggi, sekaligus menjadi lapisan terdingin karena tidak ada ozon penyerap UV seperti di stratosfer.",
  },
  {
    question_id: "GEO-ATM-C4-05",
    chapter_id: "atmosfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/hero-geosfer-2d-illustrasi.jpg",
    stimulus_text:
      "Pada bulan Desember–Februari, matahari berada di belahan bumi selatan sehingga Benua Australia mengalami pemanasan intensif (tekanan rendah), sedangkan Benua Asia mengalami musim dingin (tekanan tinggi).",
    question_text:
      "Berdasarkan hukum Buys Ballot, bagaimana arah pergerakan angin dan dampaknya terhadap musim di sebagian besar wilayah Indonesia pada periode tersebut?",
    options: [
      { id: "A", text: "Angin Muson Timur bertiup dari Australia ke Asia membawa udara kering sehingga terjadi musim kemarau." },
      { id: "B", text: "Angin Muson Barat bertiup dari Asia menuju Australia melintasi Laut Cina Selatan dan Samudra Hindia membawa uap air melimpah sehingga memicu musim penghujan." },
      { id: "C", text: "Angin berhenti bertiup di seluruh kepulauan Indonesia." },
      { id: "D", text: "Seluruh kepulauan Indonesia mengalami musim salju akibat udara dingin Asia." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Udara mengalir dari tekanan maksimum (Asia) ke minimum (Australia). Lintasan di atas perairan luas membuat angin Muson Barat jenuh uap air dan menurunkan hujan di Indonesia.",
  },
  {
    question_id: "GEO-ATM-C4-06",
    chapter_id: "atmosfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/hero-geosfer-2d-illustrasi.jpg",
    stimulus_text:
      "Sebaliknya, pada bulan Juni–Agustus matahari berada di belahan bumi utara sehingga Benua Australia bertekanan tinggi dan Benua Asia bertekanan rendah.",
    question_text:
      "Mengapa angin Muson Timur yang bertiup dari Australia melewati wilayah Nusa Tenggara dan Jawa Timur menyebabkan musim kemarau?",
    options: [
      { id: "A", text: "Karena melewati wilayah gurun luas di Australia sehingga massa udaranya kering dan miskin uap air." },
      { id: "B", text: "Karena angin tersebut berasal dari Samudra Pasifik yang penuh uap air." },
      { id: "C", text: "Karena suhu udara di Pulau Jawa turun di bawah 0°C." },
      { id: "D", text: "Karena gaya Coriolis membelokkan seluruh awan ke Kutub Selatan." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Angin Muson Timur berasal dari daratan/gurun kering Australia di musim dinginnya dan hanya melewati laut sempit menuju Indonesia, sehingga kandungan uap airnya rendah.",
  },
  {
    question_id: "GEO-ATM-C4-07",
    chapter_id: "atmosfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/stats-geosfer-bg.jpg",
    stimulus_text:
      "Massa udara lembap yang bergerak dari dataran rendah tertahan oleh lereng curam pegunungan Gunung Wilis sehingga dipaksa naik secara vertikal, mendingin, dan membentuk awan hujan.",
    question_text:
      "Jenis hujan apakah yang terjadi pada lereng hadap angin pegunungan tersebut, dan bagaimana kondisi sisi lereng baliknya (bayangan hujan)?",
    options: [
      { id: "A", text: "Hujan frontal; sisi baliknya mengalami badai salju." },
      { id: "B", text: "Hujan orografis; sisi lereng baliknya menerima udara turun yang kering dan hangat (angin fohn)." },
      { id: "C", text: "Hujan zenital; sisi baliknya selalu tergenang banjir." },
      { id: "D", text: "Hujan asam; kedua sisi lereng memiliki curah hujan identik." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Pengangkatan massa udara lembap oleh topografi gunung menghasilkan hujan orografis di sisi hadap angin, sementara udara yang melewati puncak turun menjadi kering dan hangat (efek fohn/bayangan hujan).",
  },
  {
    question_id: "GEO-ATM-C4-08",
    chapter_id: "atmosfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Peningkatan emisi gas rumah kaca (CO₂, CH₄, N₂O) dari pembakaran bahan bakar fosil dan deforestasi telah meningkatkan suhu rata-rata permukaan bumi secara global.",
    question_text:
      "Bagaimanakah mekanisme fisis gas rumah kaca di troposfer memicu pemanasan global?",
    options: [
      { id: "A", text: "Gas rumah kaca memblokir seluruh cahaya matahari agar tidak masuk ke bumi." },
      { id: "B", text: "Gas rumah kaca meloloskan radiasi gelombang pendek matahari masuk ke permukaan bumi, namun memerangkap radiasi panas inframerah gelombang panjang yang dipantulkan bumi." },
      { id: "C", text: "Gas CO₂ menghasilkan panas nuklir di lapisan eksosfer." },
      { id: "D", text: "Gas metana mendinginkan lautan sehingga es kutub bertambah tebal." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Seperti kaca pada rumah kaca, GRK transparan terhadap sinar surya gelombang pendek tetapi menyerap dan memancarkan kembali radiasi inframerah gelombang panjang dari permukaan bumi.",
  },
  {
    question_id: "GEO-ATM-C4-09",
    chapter_id: "atmosfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/hero-geosfer-2d-illustrasi.jpg",
    stimulus_text:
      "Data BMKG menunjukkan terjadinya anomali El Niño kuat di Samudra Pasifik ekuatorial tengah dan timur pada tahun berjalan.",
    question_text:
      "Dampak apakah yang paling mungkin dialami sektor pertanian di Kabupaten Madiun dan Jawa Timur akibat fenomena El Niño tersebut?",
    options: [
      { id: "A", text: "Curah hujan meningkat +40% memicu banjir bandang sepanjang kemarau." },
      { id: "B", text: "Massa awan hujan tertarik ke Pasifik timur sehingga wilayah Indonesia mengalami kemarau lebih panjang, kekeringan ekstrem, dan risiko gagal panen." },
      { id: "C", text: "Angin Muson Barat bertiup sepanjang tahun tanpa henti." },
      { id: "D", text: "Terbentuknya lapisan es abadi di dataran rendah Madiun." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Saat El Niño, suhu muka laut Pasifik timur menghangat dan melemahkan angin pasat, menggeser pusat konveksi awan menjauh dari Indonesia sehingga memicu defisit hujan dan kekeringan.",
  },
  {
    question_id: "GEO-ATM-C4-10",
    chapter_id: "atmosfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Sebaliknya, saat terjadi anomali La Niña, penguatan angin pasat timur mendorong massa air hangat dan uap air melimpah ke perairan Indonesia.",
    question_text:
      "Langkah adaptasi apakah yang paling tepat dilakukan petani dan pemerintah daerah di DAS Madiun ketika BMKG memprediksi munculnya La Niña?",
    options: [
      { id: "A", text: "Membuka hutan di hulu Gunung Wilis agar air cepat turun ke sungai." },
      { id: "B", text: "Menyesuaikan kalender tanam, membersihkan saluran drainase/irigasi, serta mewaspadai risiko banjir genangan dan tanah longsor lereng." },
      { id: "C", text: "Menghentikan seluruh aktivitas penanaman padi selama dua tahun." },
      { id: "D", text: "Membuang limbah padat ke sungai untuk menahan arus air." },
    ],
    correct_option: "B",
    feedback_explanation:
      "La Niña meningkatkan curah hujan di atas normal, sehingga adaptasi terbaik adalah penyesuaian jadwal tanam varietas tahan genangan, normalisasi drainase, dan kesiapsiagaan banjir-longsor.",
  },

  // ================= 4. HIDROSFER (10 SOAL C4) =================
  {
    question_id: "GEO-HID-C4-01",
    chapter_id: "hidrosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-hidrosfer-siklus-das.svg",
    stimulus_text:
      "Diagram siklus hidrologi menunjukkan tiga variasi lintasan air di bumi: siklus pendek, siklus sedang, dan siklus panjang.",
    question_text:
      "Mengapa curah hujan yang turun di wilayah pedalaman pegunungan Jawa Timur seperti Kabupaten Madiun dikategorikan ke dalam siklus hidrologi sedang?",
    options: [
      { id: "A", text: "Karena uap air dari laut langsung jatuh sebagai hujan di atas permukaan laut yang sama." },
      { id: "B", text: "Karena uap air hasil evaporasi laut mengalami adveksi angin menuju daratan, terkondensasi, turun sebagai hujan darat, lalu kembali ke laut melalui aliran sungai." },
      { id: "C", text: "Karena seluruh air hujan langsung membeku menjadi gletser abadi di Sungai Madiun." },
      { id: "D", text: "Karena air tidak pernah mengalami proses evaporasi maupun kondensasi." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Siklus sedang melibatkan penguapan laut, adveksi uap air ke daratan, presipitasi hujan di darat, infiltrasi, serta pengaliran kembali ke laut lewat sungai (runoff).",
  },
  {
    question_id: "GEO-HID-C4-02",
    chapter_id: "hidrosfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-hidrosfer-siklus-das.svg",
    stimulus_text:
      "Di sebuah kawasan perkotaan yang berkembang pesat, luas lahan hijau berkurang 45% dan digantikan oleh jalan aspal serta atap beton bangunan.",
    question_text:
      "Bagaimanakah dampak perubahan tutupan lahan tersebut terhadap komponen infiltrasi dan surface runoff dalam siklus hidrologi?",
    options: [
      { id: "A", text: "Infiltrasi meningkat tajam dan cadangan air tanah artesis melimpah." },
      { id: "B", text: "Kapasitas infiltrasi menurun drastis sehingga kelebihan air berubah menjadi limpasan permukaan (surface runoff) pemicu banjir genangan." },
      { id: "C", text: "Proses evaporasi laut terhenti sepenuhnya akibat aspal perkotaan." },
      { id: "D", text: "Air hujan mengalami sublimasi menjadi kristal salju di atas aspal." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Permukaan kedap air (beton/aspal) menghalangi air meresap ke pori tanah (infiltrasi), sehingga hampir seluruh volume hujan langsung menjadi aliran permukaan yang memicu banjir cepat.",
  },
  {
    question_id: "GEO-HID-C4-03",
    chapter_id: "hidrosfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-hidrosfer-siklus-das.svg",
    stimulus_text:
      "Dalam neraca air tanah, air hujan yang masuk ke lapisan topsoil bergerak turun ke zona jenuh air (akuifer) dan menyumbang cadangan air sumur.",
    question_text:
      "Apa perbedaan mendasar antara proses infiltrasi dan perkolasi dalam tahapan siklus hidrologi darat?",
    options: [
      { id: "A", text: "Infiltrasi adalah penguapan air dari daun, sedangkan perkolasi adalah hujan es." },
      { id: "B", text: "Infiltrasi adalah meresapnya air dari permukaan ke dalam pori tanah atas, sedangkan perkolasi adalah gerak turun air lebih dalam menembus zona tak jenuh menuju akuifer." },
      { id: "C", text: "Infiltrasi terjadi di laut dalam, sedangkan perkolasi hanya di puncak gunung api." },
      { id: "D", text: "Keduanya berarti aliran air di permukaan jalan raya." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Infiltrasi merupakan masuknya air melintasi permukaan tanah ke lapisan tanah atas, sedangkan perkolasi adalah pergerakan gravitasi air lebih dalam menuju muka air tanah/akuifer.",
  },
  {
    question_id: "GEO-HID-C4-04",
    chapter_id: "hidrosfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-hidrosfer-siklus-das.svg",
    stimulus_text:
      "Penampang memanjang Daerah Aliran Sungai (DAS) terbagi menjadi tiga zona utama: Hulu, Tengah, dan Hilir dengan ciri morfologi lembah dan arus yang berbeda.",
    question_text:
      "Mengapa sungai di zona Hilir cenderung membentuk alur berkelok-kelok (meander) dan rawan banjir luapan dibandingkan zona Hulu?",
    options: [
      { id: "A", text: "Karena kemiringan lereng di hilir landai sehingga arus melambat, erosi lateral serta sedimentasi mendominasi pada lembah berbentuk U." },
      { id: "B", text: "Karena di hilir lereng sangat curam sehingga erosi vertikal membentuk lembah V." },
      { id: "C", text: "Karena di zona hilir tidak pernah terjadi proses sedimentasi lumpur." },
      { id: "D", text: "Karena debit air di zona hilir selalu lebih kecil daripada mata air di hulu." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Di dataran rendah hilir, gradien kemiringan kecil memperlambat aliran sehingga energi sungai mengikis tebing samping (erosi lateral) dan mengendapkan sedimen, membentuk meander dan dataran banjir.",
  },
  {
    question_id: "GEO-HID-C4-05",
    chapter_id: "hidrosfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/stats-geosfer-bg.jpg",
    stimulus_text:
      "Pada peta jaringan sungai di puncak kerucut Gunung Wilis, anak-anak sungai memancar menyebar ke segala arah dari puncak menuju kaki gunung.",
    question_text:
      "Pola aliran sungai apakah yang terbentuk pada morfologi kerucut vulkanik tersebut, dan struktur apa yang mengontrolnya?",
    options: [
      { id: "A", text: "Pola dendritik yang dikontrol oleh dataran sedimen homogen." },
      { id: "B", text: "Pola radial sentrifugal yang dikontrol oleh lereng kerucut gunung api yang tinggi di pusat." },
      { id: "C", text: "Pola rektangular yang dikontrol oleh patahan tegak lurus di dataran pantai." },
      { id: "D", text: "Pola radial sentripetal menuju pusat cekungan danau kaldera." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Puncak kerucut gunung api menjadi pusat penyebaran aliran air menuruni lereng ke segala arah keluar (sentrifugal), membentuk pola aliran radial sentrifugal.",
  },
  {
    question_id: "GEO-HID-C4-06",
    chapter_id: "hidrosfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-hidrosfer-siklus-das.svg",
    stimulus_text:
      "Pengeboran sumur dalam pada cekungan batuan sedimen menemukan air tanah yang memancar naik sendiri ke permukaan tanpa pompa, berbeda dengan sumur gali dangkal warga.",
    question_text:
      "Mengapa air tanah pada pengeboran dalam tersebut mampu memancar ke permukaan, dan disebut jenis air tanah apakah itu?",
    options: [
      { id: "A", text: "Air tanah freatik karena terletak di atas lapisan kedap air pertama." },
      { id: "B", text: "Air tanah artesis (tertekan) karena terkurung di antara dua lapisan kedap air (akiklud) dengan tekanan hidrostatik tinggi." },
      { id: "C", text: "Air permukaan rawa pasang surut yang mengalir menyamping." },
      { id: "D", text: "Air kondensasi atmosfer yang langsung masuk ke pipa bor." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Akuifer tertekan yang diapit dua lapisan kedap air memiliki tekanan hidrostatik dari daerah resapan lebih tinggi (lereng gunung), sehingga ketika dibor air memancar sebagai sumur artesis.",
  },
  {
    question_id: "GEO-HID-C4-07",
    chapter_id: "hidrosfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/stats-geosfer-bg.jpg",
    stimulus_text:
      "Debit puncak Sub-DAS Kali Madiun di Caruban–Mejayan meningkat signifikan setiap puncak musim hujan akibat degradasi tutupan hutan di lereng hulu Gunung Wilis.",
    question_text:
      "Berdasarkan prinsip pengelolaan terpadu 'One River, One Plan', solusi manakah yang paling efektif memadukan penanganan di hulu dan hilir?",
    options: [
      { id: "A", text: "Membeton seluruh dasar sungai di hulu dan mendirikan rumah di sempadan sungai hilir." },
      { id: "B", text: "Reboisasi daerah tangkapan air di hulu Wilis dipadukan dengan kolam retensi, sumur resapan, dan penertiban sempadan sungai di hilir Mejayan." },
      { id: "C", text: "Menutup muara Bengawan Madiun agar air tidak mengalir ke Bengawan Solo." },
      { id: "D", text: "Mengalihfungsikan seluruh sawah irigasi menjadi kawasan pergudangan." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Reboisasi di hulu memperlambat waktu konsentrasi limpasan, sementara kolam retensi, biopori, dan perlindungan sempadan di hilir menambah daya tampung banjir.",
  },
  {
    question_id: "GEO-HID-C4-08",
    chapter_id: "hidrosfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/hero-geosfer-2d-illustrasi.jpg",
    stimulus_text:
      "Deklarasi Djuanda 1957 yang dikukuhkan dalam UNCLOS 1982 mengakui Indonesia sebagai Negara Kepulauan (Archipelagic State) dengan tiga zona batas laut internasional.",
    question_text:
      "Apakah perbedaan hak hukum negara Indonesia pada zona Laut Teritorial (12 mil) dibandingkan Zona Ekonomi Eksklusif (200 mil)?",
    options: [
      { id: "A", text: "Di Laut Teritorial Indonesia memiliki kedaulatan penuh atas air, dasar laut, dan ruang udara; di ZEE memiliki hak berdaulat untuk eksplorasi sumber daya alam sementara pelayaran internasional tetap bebas." },
      { id: "B", text: "Di ZEE Indonesia melarang seluruh kapal asing melintas tanpa izin militer." },
      { id: "C", text: "Di Laut Teritorial Indonesia hanya boleh menangkap ikan tanpa hak kedaulatan wilayah." },
      { id: "D", text: "Kedua zona memiliki jarak yang sama yaitu 200 mil dari garis pantai." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Laut Teritorial (12 mil) adalah wilayah kedaulatan penuh negara, sedangkan ZEE (hingga 200 mil) memberikan hak berdaulat pengelolaan sumber daya hayati/mineral dengan kebebasan navigasi internasional.",
  },
  {
    question_id: "GEO-HID-C4-09",
    chapter_id: "hidrosfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-hidrosfer-siklus-das.svg",
    stimulus_text:
      "Morfologi dasar laut Indonesia barat (Dangkalan Sunda) berupa paparan dangkal <200 meter, sedangkan di selatan Pulau Jawa terdapat Palung Jawa sedalam >7.000 meter.",
    question_text:
      "Mengapa perairan paparan benua dangkal (continental shelf) seperti Dangkalan Sunda memiliki produktivitas perikanan tangkap yang sangat tinggi?",
    options: [
      { id: "A", text: "Karena sinar matahari mampu menembus hingga dasar laut dangkal, mendukung fotosintesis fitoplankton, serta kaya nutrien aliran sungai daratan." },
      { id: "B", text: "Karena tekanan air di laut dangkal lebih besar daripada di palung laut." },
      { id: "C", text: "Karena tidak ada gelombang maupun arus laut di paparan benua." },
      { id: "D", text: "Karena suhu air di zona fotik selalu di bawah 0°C." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Zona neritik/paparan benua mendapat penetrasi cahaya matahari penuh untuk fitoplankton (dasar rantai makanan laut) serta pasokan mineral hara dari muara sungai.",
  },
  {
    question_id: "GEO-HID-C4-10",
    chapter_id: "hidrosfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/hero-geosfer-2d-illustrasi.jpg",
    stimulus_text:
      "Kawasan pesisir mengalami abrasi pantai akibat hilangnya hutan mangrove yang ditebang untuk tambak tanpa sabuk hijau, disertai meningkatnya suhu laut.",
    question_text:
      "Bagaimana strategi terpadu ekosistem pesisir untuk menahan abrasi sekaligus menjaga keberlanjutan ekonomi biru?",
    options: [
      { id: "A", text: "Mengeruk terumbu karang di lepas pantai untuk bahan bangunan." },
      { id: "B", text: "Rehabilitasi sabuk hijau mangrove sebagai peredam energi gelombang alami, perlindungan terumbu karang, dan budidaya silvofishery ramah lingkungan." },
      { id: "C", text: "Membuang limbah plastik ke laut agar membentuk tanggul baru." },
      { id: "D", text: "Membuka seluruh vegetasi pantai untuk memperluas area parkir." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Akar tunjang mangrove meredam energi gelombang dan menjebak sedimen (mencegah abrasi), sekaligus menjadi tempat pemijahan ikan yang mendukung ekonomi nelayan (silvofishery).",
  },

  // ================= 5. BIOSFER (10 SOAL C4) =================
  {
    question_id: "GEO-BIO-C4-01",
    chapter_id: "biosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-biosfer-zona-junghuhn.svg",
    stimulus_text:
      "Diagram Junghuhn membagi zona vegetasi berdasarkan ketinggian: Zona Panas (0–600 m), Zona Sedang (600–1.500 m), Zona Sejuk (1.500–2.500 m), dan Zona Dingin (>2.500 m).",
    question_text:
      "Mengapa perkebunan kopi arabika dan teh di Jawa Timur lebih optimal dibudidayakan pada ketinggian 800–1.400 mdpl daripada di dataran rendah Mejayan (65 mdpl)?",
    options: [
      { id: "A", text: "Karena pada ketinggian 600–1.500 mdpl (Zona Sedang) suhu udara lebih sejuk (17°C–22°C) dan kelembapan sesuai fisiologi tanaman kopi/teh." },
      { id: "B", text: "Karena di dataran rendah tidak terdapat tanah maupun curah hujan." },
      { id: "C", text: "Karena tanaman teh hanya tumbuh di wilayah bersalju abadi." },
      { id: "D", text: "Karena di ketinggian 1.000 mdpl intensitas gravitasi nol." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Faktor fisiografis ketinggian memengaruhi penurunan suhu (gradien termal) dan kelembapan udara; zona sedang Junghuhn sangat ideal untuk komoditas perkebunan kopi, teh, dan kina.",
  },
  {
    question_id: "GEO-BIO-C4-02",
    chapter_id: "biosfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-biosfer-zona-junghuhn.svg",
    stimulus_text:
      "Di wilayah Madiun bagian utara hingga Bojonegoro yang berbatuan kapur berdrainase cepat dan memiliki musim kemarau tegas, tumbuh subur hutan jati (Tectona grandis).",
    question_text:
      "Faktor pembatas persebaran flora apakah yang paling dominan memengaruhi dominasi hutan jati di kawasan tersebut, dan bagaimana adaptasinya saat kemarau?",
    options: [
      { id: "A", text: "Faktor edafik (tanah berkapur) dan klimatik; jati menggugurkan daunnya (meranggas) di musim kemarau untuk mengurangi penguapan." },
      { id: "B", text: "Faktor pasang surut air laut; jati memiliki akar napas seperti bakau." },
      { id: "C", text: "Faktor vulkanik salju; jati berdaun jarum sepanjang tahun." },
      { id: "D", text: "Faktor biotik hewan berkantung yang menyebarkan biji jati." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Jati merupakan tumbuhan tropofit yang beradaptasi terhadap tanah berkapur (edafik) dan musim kering tegas (klimatik) dengan cara meranggas guna menekan transpirasi.",
  },
  {
    question_id: "GEO-BIO-C4-03",
    chapter_id: "biosfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-biosfer-zona-junghuhn.svg",
    stimulus_text:
      "Wilayah Indonesia bagian timur (Nusa Tenggara Timur) didominasi bioma sabana padang rumput dan semak berduri, sangat berbeda dengan hutan hujan tropis lebat di Kalimantan.",
    question_text:
      "Faktor klimatik apakah yang menyebabkan perbedaan bioma antara Kalimantan dan Nusa Tenggara Timur?",
    options: [
      { id: "A", text: "Curah hujan di Kalimantan tinggi merata sepanjang tahun, sedangkan di NTT curah hujan tahunan lebih rendah dengan bulan kering yang panjang." },
      { id: "B", text: "Kalimantan berada di zona lintang kutub sedangkan NTT di ekuator." },
      { id: "C", text: "Di Kalimantan tidak ada sinar matahari sehingga pohon tidak berdaun." },
      { id: "D", text: "NTT seluruhnya terdiri atas gurun es dan tundra." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Ketersediaan air (presipitasi) menentukan tipe vegetasi: curah hujan tinggi merata menopang kanopi hutan hujan tropis, sedangkan iklim kering berperiode kemarau panjang membentuk sabana.",
  },
  {
    question_id: "GEO-BIO-C4-04",
    chapter_id: "biosfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-wallace-weber-nusantara.svg",
    stimulus_text:
      "Peta biogeografi Alfred Russel Wallace dan Max Weber menunjukkan batas pemisah fauna di kepulauan Indonesia. Pulau Sulawesi yang berada di antara kedua garis memiliki keunikan satwa anoa dan babirusa yang tidak ditemukan di Jawa maupun Papua.",
    question_text:
      "Berdasarkan kajian sejarah geologi lempeng dan biogeografi, faktor apakah yang menyebabkan tingginya tingkat endemisitas fauna di zona peralihan (Wallacea) tersebut?",
    options: [
      { id: "A", text: "Pulau Sulawesi pernah menyatu dengan Benua Afrika hingga abad ke-19." },
      { id: "B", text: "Isolasi geografis oleh palung laut dalam selama Zaman Es Pleistosen mencegah pencampuran langsung dengan Dangkalan Sunda maupun Sahul sehingga satwa berevolusi secara endemik." },
      { id: "C", text: "Iklim di Pulau Sulawesi bersuhu beku sepanjang tahun." },
      { id: "D", text: "Seluruh satwa di Sulawesi didatangkan oleh pelaut Eropa." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Saat Zaman Es muka air laut turun, Dangkalan Sunda menyatu dengan Asia dan Sahul dengan Australia, namun Wallacea tetap terpisah laut dalam sehingga menghasilkan evolusi satwa endemik unik.",
  },
  {
    question_id: "GEO-BIO-C4-05",
    chapter_id: "biosfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-wallace-weber-nusantara.svg",
    stimulus_text:
      "Seorang peneliti mengamati keberadaan gajah Sumatra, badak bercula satu, dan harimau di bagian barat garis Wallace, lalu membandingkannya dengan cenderawasih dan kanguru pohon di sebelah timur garis Weber.",
    question_text:
      "Mengapa fauna di zona Asiatis didominasi mamalia besar bertubuh plasenta sedangkan zona Australis dicirikan oleh hewan berkantung (marsupialia)?",
    options: [
      { id: "A", text: "Karena secara historis geologis wilayah barat merupakan bagian dari paparan benua Asia (Dangkalan Sunda) dan wilayah timur terhubung ke paparan benua Australia (Dangkalan Sahul)." },
      { id: "B", text: "Karena arah angin Muson Timur memindahkan mamalia besar ke Pulau Jawa." },
      { id: "C", text: "Karena kadar oksigen di Papua tidak mendukung mamalia plasenta." },
      { id: "D", text: "Karena tidak ada tumbuhan hijau di sebelah timur Garis Weber." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Koneksi daratan purba pada zaman Pleistosen memungkinkan migrasi fauna Asia ke Dangkalan Sunda dan migrasi fauna marsupialia Australia ke Dangkalan Sahul (Papua).",
  },
  {
    question_id: "GEO-BIO-C4-06",
    chapter_id: "biosfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-wallace-weber-nusantara.svg",
    stimulus_text:
      "Pada peta biogeografi Nusantara, Garis Wallace melewati Selat Makassar dan Selat Lombok, sedangkan Garis Weber ditarik di sebelah timur Sulawesi dan Nusa Tenggara.",
    question_text:
      "Bagaimanakah perbedaan dasar penetapan Garis Wallace dan Garis Weber oleh kedua ilmuwan tersebut?",
    options: [
      { id: "A", text: "Garis Wallace memisahkan batas fauna Asiatis dengan Peralihan, sedangkan Garis Weber merupakan garis keseimbangan proporsi 50:50 antara fauna Asiatis dan Australis." },
      { id: "B", text: "Garis Wallace hanya membatasi jenis ikan laut dalam, sedangkan Weber membatasi jenis batu." },
      { id: "C", text: "Keduanya merupakan garis batas administrasi provinsi di Indonesia." },
      { id: "D", text: "Garis Weber berada di sebelah barat Pulau Sumatra." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Wallace menandai batas terluar dominasi fauna Asiatis di timur Kalimantan-Bali, sementara Weber menghitung keseimbangan distribusi fauna Asia dan Australia di timur Maluku-NTT.",
  },
  {
    question_id: "GEO-BIO-C4-07",
    chapter_id: "biosfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/stats-geosfer-bg.jpg",
    stimulus_text:
      "Populasi badak Jawa (Rhinoceros sondaicus) hanya tersisa puluhan ekor di habitat aslinya di Semenanjung Ujung Kulon yang dilindungi ketat sebagai Taman Nasional.",
    question_text:
      "Mengapa penetapan Taman Nasional Ujung Kulon diklasifikasikan sebagai konservasi In-Situ, dan apa keunggulan utamanya dibanding Ex-Situ?",
    options: [
      { id: "A", text: "Karena pelestarian dilakukan di kebun binatang kota agar mudah ditonton wisatawan." },
      { id: "B", text: "Karena spesies dilindungi langsung di dalam ekosistem aslinya sehingga perilaku alami, rantai makanan, dan adaptasi genetiknya tetap terjaga." },
      { id: "C", text: "Karena seluruh satwa dipindahkan ke bank benih laboratorium di luar negeri." },
      { id: "D", text: "Karena taman nasional mengizinkan perburuan komersial di zona inti." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Konservasi In-Situ menjaga satwa beserta seluruh jaringan ekosistem asalnya (hutan, pakan alami, dan interaksi ekologis), mempertahankan kebugaran evolusioner spesies.",
  },
  {
    question_id: "GEO-BIO-C4-08",
    chapter_id: "biosfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/stats-geosfer-bg.jpg",
    stimulus_text:
      "Sebuah spesies anggrek langka hampir punah akibat kebakaran hutan yang menghancurkan habitat aslinya, sehingga peneliti menyelamatkan bibitnya untuk dibudidayakan di Kebun Raya Bogor dan Kebun Raya Purwodadi.",
    question_text:
      "Strategi konservasi apakah yang diterapkan oleh peneliti tersebut dan mengapa langkah ini penting saat habitat asli terancam?",
    options: [
      { id: "A", text: "Konservasi Ex-Situ di luar habitat asli untuk menyelamatkan plasma nutfah dan memperbanyak populasi sebelum reintroduksi ke alam." },
      { id: "B", text: "Konservasi In-Situ karena Kebun Raya berada di tengah samudra." },
      { id: "C", text: "Eksploitasi komersial untuk menggantikan seluruh tanaman pangan." },
      { id: "D", text: "Pembukaan hutan baru untuk mempercepat kepunahan spesies." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Ketika habitat alami rusak parah, konservasi Ex-Situ (Kebun Raya, penangkaran, bank benih) menjadi penyelamat darurat agar plasma nutfah spesies tidak punah permanen.",
  },
  {
    question_id: "GEO-BIO-C4-09",
    chapter_id: "biosfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/stats-geosfer-bg.jpg",
    stimulus_text:
      "Pembangunan jalan tol membelah kawasan hutan menjadi dua bagian terpisah sehingga satwa liar sulit melintas mencari pasangan dan sumber makanan.",
    question_text:
      "Dampak ekologis apakah yang timbul akibat fragmentasi habitat tersebut, dan bagaimana solusi rekayasa ekologisnya?",
    options: [
      { id: "A", text: "Fragmentasi meningkatkan keragaman genetik; solusinya menebang sisa hutan." },
      { id: "B", text: "Fragmentasi memicu isolasi populasi dan perkawinan sedarah (inbreeding); solusinya membangun koridor satwa (jembatan/terowongan ekologis)." },
      { id: "C", text: "Fragmentasi mengubah fauna Asiatis menjadi fauna Australis." },
      { id: "D", text: "Fragmentasi tidak memengaruhi rantai makanan ekosistem hutan." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Terputusnya habitat mempersempit ruang jelajah dan menurunkan variasi genetik satwa; koridor satwa menghubungkan kembali fragmen hutan agar migrasi aman.",
  },
  {
    question_id: "GEO-BIO-C4-10",
    chapter_id: "biosfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-biosfer-zona-junghuhn.svg",
    stimulus_text:
      "Di kawasan penyangga Taman Nasional Bromo Tengger Semeru dan hutan Jawa Timur, masyarakat desa dilibatkan dalam skema perhutanan sosial dan ekowisata.",
    question_text:
      "Mengapa pelibatan masyarakat lokal melalui ekowisata berbasis komunitas lebih berkelanjutan daripada sekadar pemasangan pagar larangan?",
    options: [
      { id: "A", text: "Karena masyarakat memperoleh manfaat ekonomi langsung dari kelestarian hutan sehingga turut aktif menjaga kawasan dari perburuan dan pembalakan liar." },
      { id: "B", text: "Karena ekowisata mengizinkan penebangan seluruh pohon jati setiap tahun." },
      { id: "C", text: "Karena masyarakat tidak memerlukan sumber penghidupan di sekitar hutan." },
      { id: "D", text: "Karena pagar kawat otomatis menumbuhkan kembali bibit hutan." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Pendekatan partisipatif menyelaraskan konservasi ekologi dengan kesejahteraan ekonomi warga sekitar hutan sehingga tercipta pengawasan sosial yang kuat.",
  },

  // ================= 6. ANTROPOSFER (10 SOAL C4) =================
  {
    question_id: "GEO-ANT-C4-01",
    chapter_id: "antroposfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-antroposfer-piramida-ruang.svg",
    stimulus_text:
      "Diagram menampilkan tiga tipe piramida penduduk: Ekspansif (alas lebar, puncak runcing), Stasioner (bentuk granat seimbang), dan Konstruktif (alas sempit, bagian tengah-atas melebar).",
    question_text:
      "Jika suatu negara berkembang memiliki Piramida Ekspansif yang sangat lebar di bagian alas (kelompok usia 0–14 tahun), kebijakan pembangunan prioritas apakah yang harus disiapkan pemerintah?",
    options: [
      { id: "A", text: "Menutup sekolah dasar dan hanya membangun panti jompo dalam jumlah besar." },
      { id: "B", text: "Memperluas fasilitas kesehatan ibu-anak, sarana pendidikan dasar-menengah, serta merencanakan penciptaan lapangan kerja untuk gelombang usia kerja mendatang." },
      { id: "C", text: "Mendorong angka kelahiran lebih tinggi lagi agar rasio ketergantungan naik." },
      { id: "D", text: "Mengurangi anggaran pendidikan karena penduduk lansia mendominasi." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Piramida ekspansif menunjukkan dominasi penduduk usia muda yang membutuhkan investasi besar di bidang kesehatan, sekolah, dan pelatihan kerja agar siap menjadi SDM produktif.",
  },
  {
    question_id: "GEO-ANT-C4-02",
    chapter_id: "antroposfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-antroposfer-piramida-ruang.svg",
    stimulus_text:
      "Sebuah negara maju memiliki Piramida Konstruktif dengan angka kelahiran sangat rendah dan proporsi penduduk lansia (>65 tahun) terus meningkat tajam.",
    question_text:
      "Tantangan sosio-ekonomis apakah yang dihadapi negara berpiramida konstruktif tersebut dalam 20 tahun ke depan?",
    options: [
      { id: "A", text: "Kelebihan tenaga kerja muda sehingga tidak ada yang pensiun." },
      { id: "B", text: "Menyusutnya angkatan kerja produktif disertai lonjakan beban biaya jaminan pensiun dan layanan kesehatan lansia." },
      { id: "C", text: "Ledakan jumlah siswa sekolah dasar secara tiba-tiba." },
      { id: "D", text: "Hilangnya seluruh kawasan perkotaan akibat urbanisasi." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Piramida konstruktif menandakan penuaan penduduk (ageing population) yang menurunkan pasokan tenaga kerja dan meningkatkan rasio ketergantungan lansia.",
  },
  {
    question_id: "GEO-ANT-C4-03",
    chapter_id: "antroposfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-antroposfer-piramida-ruang.svg",
    stimulus_text:
      "Indonesia memasuki periode Bonus Demografi (2020–2035) di mana proporsi penduduk usia produktif (15–64 tahun) mencapai ±68–70% sehingga rasio ketergantungan berada di titik terendah.",
    question_text:
      "Mengapa bonus demografi bisa berubah menjadi beban demografi apabila tidak diimbangi peningkatan kualitas SDM dan pendidikan?",
    options: [
      { id: "A", text: "Karena usia produktif yang tidak terampil dan sulit terserap pasar kerja justru memicu pengangguran massal dan kemiskinan." },
      { id: "B", text: "Karena penduduk usia produktif tidak membutuhkan lapangan pekerjaan." },
      { id: "C", text: "Karena tingginya angka harapan hidup otomatis menurunkan kualitas udara." },
      { id: "D", text: "Karena bonus demografi hanya terjadi di wilayah perdesaan terpencil." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Bonus demografi hanya menghasilkan akselerasi ekonomi jika angkatan kerja produktif memiliki kompetensi, pendidikan, kesehatan, dan terserap sektor kerja produktif.",
  },
  {
    question_id: "GEO-ANT-C4-04",
    chapter_id: "antroposfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-antroposfer-piramida-ruang.svg",
    stimulus_text:
      "Sebuah kecamatan mencatat angka kelahiran 2.400 jiwa, kematian 900 jiwa, imigrasi masuk 600 jiwa, dan emigrasi keluar 300 jiwa dalam satu tahun.",
    question_text:
      "Berapakah pertumbuhan penduduk total (alami + migrasi neto) kecamatan tersebut dalam satu tahun?",
    options: [
      { id: "A", text: "1.200 jiwa." },
      { id: "B", text: "1.500 jiwa." },
      { id: "C", text: "1.800 jiwa." },
      { id: "D", text: "2.400 jiwa." },
    ],
    correct_option: "C",
    feedback_explanation:
      "Pertumbuhan Total = (Lahir - Mati) + (Imigrasi - Emigrasi) = (2.400 - 900) + (600 - 300) = 1.500 + 300 = 1.800 jiwa.",
  },
  {
    question_id: "GEO-ANT-C4-05",
    chapter_id: "antroposfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-antroposfer-piramida-ruang.svg",
    stimulus_text:
      "Kota A berpenduduk 400.000 jiwa dan Kota B berpenduduk 100.000 jiwa terpisah jarak jalan raya sepanjang 20 km. Di antara keduanya juga terdapat wilayah desa penghasil padi.",
    question_text:
      "Menurut model gravitasi W.J. Reilly dan teori interaksi ruang Edward Ullman, faktor apakah yang membuat arus interaksi barang dan mobilitas penduduk antar-wilayah menjadi sangat kuat?",
    options: [
      { id: "A", text: "Jumlah penduduk kedua wilayah besar, jarak relatif dekat, serta adanya komoditas yang saling melengkapi (complementarity)." },
      { id: "B", text: "Kedua wilayah menghasilkan barang yang sama persis tanpa jalan penghubung." },
      { id: "C", text: "Jarak antar-kota semakin jauh hingga ribuan kilometer tanpa transportasi." },
      { id: "D", text: "Tidak adanya penduduk yang bekerja di sektor jasa maupun pangan." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Kekuatan interaksi berbanding lurus dengan besarnya populasi dan berbanding terbalik dengan kuadrat jarak, diperkuat oleh perbedaan komoditas saling melengkapi dan kemudahan akses jalan.",
  },
  {
    question_id: "GEO-ANT-C4-06",
    chapter_id: "antroposfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-antroposfer-piramida-ruang.svg",
    stimulus_text:
      "Koridor Jalan Panglima Sudirman di Caruban–Mejayan sebagai Pusat Kegiatan Wilayah (PKW) mengalami pertumbuhan ruko, perumahan, dan pergudangan di atas lahan sawah irigasi teknis.",
    question_text:
      "Dampak jangka panjang apakah yang paling mengancam apabila fenomena urban sprawl di koridor Mejayan dibiarkan tanpa pengendalian RTRW?",
    options: [
      { id: "A", text: "Menyusutnya Lahan Pertanian Pangan Berkelanjutan (LP2B), menurunnya area resapan air, dan meningkatnya risiko banjir genangan." },
      { id: "B", text: "Produksi beras daerah meningkat dua kali lipat di atas beton ruko." },
      { id: "C", text: "Suhu udara koridor kota turun menjadi lebih dingin dibanding puncak Wilis." },
      { id: "D", text: "Terbentuknya hutan hujan tropis baru di sepanjang jalan arteri." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Alih fungsi sawah irigasi teknis secara masif menggerus ketahanan pangan lokal sekaligus menghilangkan zona resapan air alami yang memperparah limpasan banjir.",
  },
  {
    question_id: "GEO-ANT-C4-07",
    chapter_id: "antroposfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-antroposfer-piramida-ruang.svg",
    stimulus_text:
      "Pembangunan jalan lingkar baru menghubungkan tiga desa pertanian terpencil menuju pasar induk di pusat kota dalam waktu tempuh 15 menit.",
    question_text:
      "Berdasarkan indeks konektivitas Kansky dan interaksi desa-kota, dampak positif apakah yang langsung dirasakan wilayah perdesaan tersebut?",
    options: [
      { id: "A", text: "Pemasaran hasil pertanian lebih cepat dan segar, biaya logistik turun, serta akses pendidikan dan layanan kesehatan kota lebih terjangkau." },
      { id: "B", text: "Seluruh penduduk desa dilarang menjual hasil panen ke luar desa." },
      { id: "C", text: "Harga bahan pokok di desa naik sepuluh kali lipat karena macet." },
      { id: "D", text: "Lahan pertanian desa otomatis berubah menjadi laut teritorial." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Peningkatan indeks konektivitas jaringan jalan (transfer ability) memperlancar arus distribusi komoditas pangan desa serta meningkatkan aksesibilitas pelayanan publik bagi warga desa.",
  },
  {
    question_id: "GEO-ANT-C4-08",
    chapter_id: "antroposfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-antroposfer-piramida-ruang.svg",
    stimulus_text:
      "Sebuah kota industri mengalami pertumbuhan populasi pesat hingga konsumsi air tanah dan volume limbah cair domestiknya melampaui kapasitas regenerasi sungai dan akuifer lokal.",
    question_text:
      "Kondisi ekologis apakah yang telah terlampaui oleh aktivitas manusia pada kasus kota industri tersebut?",
    options: [
      { id: "A", text: "Daya dukung (carrying capacity) dan daya tampung lingkungan hidup telah terlampaui." },
      { id: "B", text: "Lapisan inti dalam bumi berubah wujud menjadi cair." },
      { id: "C", text: "Angin muson barat berhenti membawa uap air ke Indonesia." },
      { id: "D", text: "Piramida penduduk otomatis berubah menjadi bentuk ekspansif." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Ketika kebutuhan sumber daya (air bersih) dan beban limbah melebihi kemampuan ekosistem memulihkan diri, daya dukung dan daya tampung lingkungan terlampaui sehingga memicu krisis ekologis.",
  },
  {
    question_id: "GEO-ANT-C4-09",
    chapter_id: "antroposfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-antroposfer-piramida-ruang.svg",
    stimulus_text:
      "Konsep Pembangunan Berkelanjutan (SDGs) menuntut keseimbangan tiga pilar utama dalam setiap proyek pembangunan wilayah modern.",
    question_text:
      "Manakah contoh kebijakan pembangunan yang mencerminkan integrasi ketiga pilar SDGs (Ekonomi, Sosial, dan Ekologi) secara seimbang?",
    options: [
      { id: "A", text: "Mengeksploitasi tambang batu bara besar-besaran tanpa reklamasi demi keuntungan cepat." },
      { id: "B", text: "Mengembangkan kawasan industri ramah lingkungan berbasis energi surya, mempekerjakan warga lokal secara adil, dan mengelola limbah dengan instalasi pengolahan tertutup (IPAL)." },
      { id: "C", text: "Menutup seluruh aktivitas ekonomi masyarakat agar lingkungan tidak tersentuh." },
      { id: "D", text: "Membuang limbah pabrik ke sungai hilir untuk menghemat biaya produksi." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Pembangunan berkelanjutan menyatukan pertumbuhan ekonomi (industri hijau), keadilan sosial (tenaga kerja lokal), dan pelestarian ekologi (energi bersih & IPAL).",
  },
  {
    question_id: "GEO-ANT-C4-10",
    chapter_id: "antroposfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/about-geosfer-mmi.jpg",
    stimulus_text:
      "Peserta didik SMA Negeri 1 Mejayan menginisiasi program Sekolah Adiwiyata untuk menekan jejak ekologis (ecological footprint) lingkungan sekolah.",
    question_text:
      "Kombinasi aksi nyata manakah yang paling efektif menurunkan jejak ekologis sekolah sehari-hari?",
    options: [
      { id: "A", text: "Menggunakan kemasan plastik sekali pakai di kantin dan membiarkan AC menyala sepanjang malam." },
      { id: "B", text: "Menerapkan prinsip 3R (tumbler guna ulang, bank sampah terpilah), pengomposan daun menjadi pupuk biopori, serta penghematan listrik dan air." },
      { id: "C", text: "Membakar seluruh sampah plastik di lapangan terbuka setiap sore." },
      { id: "D", text: "Mengganti seluruh taman hijau sekolah dengan lapisan aspal hitam." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Prinsip ekonomi sirkular 3R, pengomposan organik, dan efisiensi energi-air secara langsung mengurangi volume limbah serta konsumsi sumber daya yang menjadi komponen utama jejak ekologis.",
  },
];
