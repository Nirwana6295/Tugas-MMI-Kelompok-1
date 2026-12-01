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
      "Berdasarkan modul struktur bumi, kerak samudra tersusun atas batuan basaltis (SiMa) dengan massa jenis ±3,0 g/cm³ dan tebal 5–10 km, sedangkan kerak benua tersusun atas batuan granitis (SiAl) dengan massa jenis ±2,7 g/cm³ dan tebal 30–70 km.",
    question_text:
      "Ketika Lempeng Indo-Australia (kerak samudra) bertumbukan secara konvergen dengan Lempeng Eurasia (kerak benua) di selatan Pulau Jawa, mengapa kerak samudra selalu menunjam ke bawah kerak benua?",
    options: [
      { id: "A", text: "Karena kerak samudra lebih tebal sehingga terdorong ke bawah oleh gaya gravitasi." },
      { id: "B", text: "Karena kerak samudra memiliki massa jenis lebih tinggi (±3,0 g/cm³) dibanding kerak benua (±2,7 g/cm³)." },
      { id: "C", text: "Karena suhu kerak benua lebih panas sehingga mengapung di atas inti luar cair." },
      { id: "D", text: "Karena kerak samudra hanya tersusun atas batuan sedimen lepas yang mudah larut." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Sesuai prinsip isostasi pada struktur litosfer, kerak samudra (SiMa) bermassa jenis lebih besar (±3,0 g/cm³) dibandingkan kerak benua (SiAl, ±2,7 g/cm³), sehingga saat bertumbukan (subduksi) kerak samudra menunjam ke bawah menuju astenosfer.",
  },
  {
    question_id: "GEO-LIT-C4-02",
    chapter_id: "litosfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/modul-apersepsi-2-gempa.jpg",
    stimulus_text:
      "Gambar Apersepsi 2 (Modul Ajar Geografi Fase E): Foto dampak gempa bumi tektonik yang meruntuhkan struktur bangunan beton bertingkat di kawasan permukiman padat.",
    question_text:
      "Berdasarkan analisis keruangan dan litosfer pada Gambar Apersepsi 2 tersebut, faktor utama yang menyebabkan tingginya tingkat kerusakan bangunan saat terjadi gempa tektonik dangkal adalah...",
    options: [
      { id: "A", text: "Kombinasi gelombang seismik permukaan berenergi tinggi pada batuan sedimen lunak serta struktur bangunan yang tidak memenuhi standar tahan gempa." },
      { id: "B", text: "Karena bangunan tersebut terletak di atas kerak samudra yang sangat tipis." },
      { id: "C", text: "Karena gempa tektonik hanya merusak bangunan yang dicat warna cerah." },
      { id: "D", text: "Karena gelombang tsunami langsung menghantam bangunan di tengah pegunungan." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Gempa dangkal menghasilkan gelombang permukaan (Rayleigh & Love) dengan amplitudo besar. Jika diperkuat oleh tanah sedimen lunak (efek amplifikasi) dan konstruksi non-tahan gempa, bangunan mudah mengalami kegagalan struktur.",
  },
  {
    question_id: "GEO-LIT-C4-03",
    chapter_id: "litosfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-episentrum-tsunami.svg",
    stimulus_text:
      "Gambar 4.38 Buku Siswa IPS Kelas X menunjukkan hiposentrum gempa di dasar laut, episentrum di permukaan, dan syarat terjadinya tsunami: pusat gempa di dasar laut, kedalaman hiposentrum dangkal (<100 km), serta magnitudo besar (>7,0 SR).",
    question_text:
      "Jika terjadi gempa tektonik bermagnitudo 7,4 SR dengan kedalaman hiposentrum 280 km di bawah Laut Banda, bagaimana analisis potensi terjadinya tsunami berdasarkan diagram tersebut?",
    options: [
      { id: "A", text: "Berpotensi besar menimbulkan tsunami raksasa karena magnitudonya melampaui 7,0 SR." },
      { id: "B", text: "Peluang tsunami sangat kecil karena hiposentrum tergolong dalam (>100 km) sehingga deformasi dasar laut minim." },
      { id: "C", text: "Tsunami pasti terjadi karena seluruh gempa di Laut Banda memicu patahan naik vertikal." },
      { id: "D", text: "Gelombang tsunami hanya muncul jika episentrum berada di tengah daratan Pulau Seram." },
    ],
    correct_option: "B",
    feedback_explanation:
      "Salah satu syarat mutlak tsunami adalah gempa dangkal (<100 km) yang mampu mematahkan atau mengangkat dasar laut secara vertikal. Gempa dalam (280 km) energinya banyak teredam sebelum mencapai dasar laut sehingga tidak memicu perpindahan massa air laut secara masif.",
  },
  {
    question_id: "GEO-LIT-C4-04",
    chapter_id: "litosfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/modul-apersepsi-3-tambang.jpg",
    stimulus_text:
      "Gambar Apersepsi 3 (Modul Ajar Geografi Fase E): Peta Persebaran Barang Tambang dan Mineral Indonesia (Skala 1:9.867.000) yang menunjukkan konsentrasi minyak bumi, gas alam, batu bara, timah, bauksit, nikel, emas, tembaga, dan belerang di berbagai pulau.",
    question_text:
      "Berdasarkan analisis geologis pada Peta Persebaran Barang Tambang tersebut, mengapa cebakan mineral logam (emas, tembaga, nikel) banyak ditemukan di busur magmatik Sulawesi, Sumatra, dan Papua, sedangkan batu bara terkonsentrasi di Sumatra Selatan dan Kalimantan Timur?",
    options: [
      { id: "A", text: "Mineral logam terbentuk dari proses magmatisme/hidrotermal di zona tumbukan lempeng, sedangkan batu bara terbentuk dari pembusukan tumbuhan rawa purba di cekungan sedimen." },
      { id: "B", text: "Karena pemerintah memindahkan seluruh tambang batu bara ke Kalimantan dengan kapal tongkang." },
      { id: "C", text: "Karena batu bara hanya dapat terbentuk di puncak gunung api aktif yang bersalju." },
      { id: "D", text: "Karena mineral logam berasal dari endapan daun mangrove di pantai dangkal." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Persebaran barang tambang mengikuti sejarah geologi litosfer: mineral logam berasosiasi dengan intrusi magma dan zona subduksi/obduksi, sedangkan hidrokarbon dan batu bara terakumulasi di cekungan sedimen Tersier yang kaya bahan organik.",
  },
  {
    question_id: "GEO-LIT-C4-05",
    chapter_id: "litosfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-litosfer-tenaga-endogen-eksogen.svg",
    stimulus_text:
      "Studi Kasus Buku Siswa IPS Kelas X: Bencana longsor di Desa Banaran, Kecamatan Pulung, Kabupaten Ponorogo (2017) terjadi pada lereng perbukitan curam setelah hujan lebat mengguyur selama beberapa hari, menimbun puluhan rumah warga di kaki lereng.",
    question_text:
      "Berdasarkan analisis keterkaitan tenaga endogen dan eksogen, bagaimana mekanisme utama pemicu bencana longsor di Desa Banaran, Ponorogo?",
    options: [
      { id: "A", text: "Kombinasi morfologi lereng curam (hasil tenaga endogen) dengan pelapukan serta kejenuhan air hujan (tenaga eksogen)." },
      { id: "B", text: "Letusan freatik gunung api bawah tanah yang mendorong tanah ke atas secara tiba-tiba." },
      { id: "C", text: "Pengikisan pantai oleh gelombang pasang Samudra Hindia yang mencapai Ponorogo." },
      { id: "D", text: "Pembekuan air tanah di puncak bukit yang memecah batuan beku menjadi pasir." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Tenaga endogen membentuk topografi lereng curam, sedangkan tenaga eksogen (curah hujan tinggi) menjenuhkan pori-pori tanah lapuk sehingga bobot massa tanah meningkat dan gaya gesek antarbutir menurun drastis, memicu gerakan massa tanah (longsor).",
  },
  {
    question_id: "GEO-LIT-C4-06",
    chapter_id: "litosfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/modul-sinabung.jpg",
    stimulus_text:
      "Gambar 4.19 (Modul Ajar Geografi Fase E): Dampak Letusan Gunung Sinabung di Kabupaten Karo, Sumatra Utara yang memperlihatkan permukiman dan lahan pertanian warga tertimbun tebal oleh abu vulkanik dan material piroklastik.",
    question_text:
      "Berdasarkan analisis dampak bencana vulkanik pada Gambar 4.19 tersebut, langkah mitigasi tata ruang jangka panjang yang paling tepat bagi permukiman di zona merah erupsi Gunung Sinabung adalah...",
    options: [
      { id: "A", text: "Relokasi permukiman warga ke zona aman di luar radius bahaya awan panas dan menetapkan zona merah sebagai kawasan lindung/non-hunian." },
      { id: "B", text: "Membangun atap rumah dari bahan plastik tipis agar mudah diganti setiap hari." },
      { id: "C", text: "Menutup kawah Gunung Sinabung menggunakan cor beton bertulang." },
      { id: "D", text: "Membiarkan warga tetap tinggal di kaki kawah tanpa jalur evakuasi." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Erupsi Sinabung bersifat berkepanjangan dengan ancaman awan panas guguran. Mitigasi struktural dan non-struktural paling efektif adalah relokasi permanen dari zona rawan bencana (KRB III) ke kawasan aman.",
  },
  {
    question_id: "GEO-LIT-C4-07",
    chapter_id: "litosfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-litosfer-tenaga-endogen-eksogen.svg",
    stimulus_text:
      "Fenomena pascavulkanik di Indonesia antara lain berupa kemunculan sumber air panas dan geiser (seperti Geiser Cisolok di Sukabumi) serta solfatar dan fumarol di kawasan pegunungan api.",
    question_text:
      "Bagaimana proses geologis yang menyebabkan terbentuknya Geiser Cisolok di Sukabumi sebagai gejala pascavulkanik?",
    options: [
      { id: "A", text: "Air tanah meresap ke rekahan batuan, terpanaskan oleh sisa magma di bawah permukaan, lalu menyembur akibat tekanan uap." },
      { id: "B", text: "Air laut masuk melalui terowongan bawah tanah dan terdorong keluar oleh pasang surut bulan." },
      { id: "C", text: "Sungai permukaan membeku di malam hari lalu mencair secara eksplosif saat siang hari." },
      { id: "D", text: "Batuan kapur larut oleh hujan asam sehingga menghasilkan semburan gas metana murni." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Geiser adalah gejala pascavulkanik yang terjadi ketika air tanah di dalam rongga batuan dipanaskan oleh batuan panas/sisa dapur magma hingga mendidih dan menyembur ke permukaan akibat tekanan uap air.",
  },
  {
    question_id: "GEO-LIT-C4-08",
    chapter_id: "litosfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-litosfer-tenaga-endogen-eksogen.svg",
    stimulus_text:
      "Di pesisir selatan DIY terdapat fenomena Gumuk Pasir Parangtritis (tipe barchan) yang merupakan satu-satunya gumuk pasir aktif di Asia Tenggara dengan iklim tropis basah.",
    question_text:
      "Berdasarkan analisis tenaga eksogen, mengapa Gumuk Pasir Parangtritis dapat terbentuk di wilayah tropis yang memiliki curah hujan cukup tinggi?",
    options: [
      { id: "A", text: "Pasokan material pasir vulkanik Merapi dibawa Sungai Opak–Progo ke laut, lalu diendapkan gelombang dan dibentuk angin tenggara yang kuat." },
      { id: "B", text: "Karena wilayah Parangtritis tidak pernah mengalami hujan sepanjang tahun seperti Gurun Sahara." },
      { id: "C", text: "Karena letusan Gunung Merapi langsung melemparkan pasir sejauh 60 km ke Pantai Parangtritis." },
      { id: "D", text: "Karena erosi gletser di Pegunungan Sewu mengikis batu gamping menjadi butiran pasir kuarsa." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Gumuk Pasir Parangtritis terbentuk oleh interaksi unik: material pasir vulkanik Gunung Merapi terbawa Sungai Opak dan Progo ke Samudra Hindia, dihempaskan kembali ke pantai oleh gelombang laut, lalu ditiup angin musim tenggara yang konstan membentuk gundukan pasir (deflasi & sedimentasi aeolis).",
  },
  {
    question_id: "GEO-LIT-C4-09",
    chapter_id: "litosfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-litosfer-lapisan-bumi.svg",
    stimulus_text:
      "Dalam siklus batuan litosfer, batuan beku yang tersingkap di permukaan bumi mengalami pelapukan dan erosi menjadi sedimen, lalu mengalami kompaksi dan sementasi menjadi batuan sedimen, serta dapat berubah menjadi batuan metamorf akibat tekanan dan suhu tinggi.",
    question_text:
      "Mengapa batuan marmer banyak ditemukan di kawasan pegunungan lipatan atau zona kontak intrusi magma, bukan di permukaan dataran aluvial muda?",
    options: [
      { id: "A", text: "Karena marmer adalah batuan metamorf yang terbentuk dari batu kapur akibat suhu dan tekanan tinggi di dalam kerak bumi." },
      { id: "B", text: "Karena marmer hanya terbentuk dari pembekuan langsung lava basaltis di dasar samudra." },
      { id: "C", text: "Karena marmer merupakan hasil pengendapan lumpur sungai di muara delta." },
      { id: "D", text: "Karena marmer terbentuk akibat pelapukan kimiawi air hujan di permukaan tanah." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Marmer adalah batuan malihan (metamorf) yang berasal dari batu gamping/kapur yang mengalami rekristalisasi akibat tekanan tektonik tinggi atau panas intrusi magma di dalam kerak bumi.",
  },
  {
    question_id: "GEO-LIT-C4-10",
    chapter_id: "litosfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-episentrum-tsunami.svg",
    stimulus_text:
      "Sistem Peringatan Dini Tsunami Indonesia (InaTEWS) BMKG memantau sensor seismograf darat dan buoy laut untuk menentukan parameter gempa (lokasi, kedalaman, magnitudo) dalam waktu kurang dari 5 menit.",
    question_text:
      "Jika seorang siswa di pesisir selatan Jawa merasakan guncangan gempa bumi sangat kuat hingga sulit berdiri selama lebih dari 30 detik, tindakan mitigasi paling tepat sebelum sirene tsunami berbunyi adalah...",
    options: [
      { id: "A", text: "Segera mengevakuasi diri ke tempat tinggi atau menjauhi pantai tanpa menunggu informasi resmi lebih lanjut." },
      { id: "B", text: "Pergi ke bibir pantai untuk memastikan apakah air laut benar-benar surut." },
      { id: "C", text: "Tetap berada di dalam bangunan bertingkat sambil menunggu pengumuman resmi di media sosial." },
      { id: "D", text: "Menggunakan kendaraan bermotor menuju pusat kota di tepi pantai." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Dalam prinsip mitigasi gempa–tsunami, guncangan kuat (>30 detik) di wilayah pesisir merupakan peringatan dini alami paling cepat. Warga harus segera melakukan evakuasi mandiri ke dataran tinggi (TES/tempat evakuasi sementara) karena waktu tiba tsunami lokal bisa hanya 20–30 menit.",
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
      "Diagram profil tanah menunjukkan urutan Horizon O (bahan organik/humus), Horizon A (lapisan atas kaya mineral & humus), Horizon B (zona akumulasi/iluviasi lempung dan oksida besi), Horizon C (batuan induk lapuk), dan Horizon R (batuan induk utuh).",
    question_text:
      "Apabila lahan pertanian di lereng perbukitan mengalami erosi lembar (sheet erosion) secara terus-menerus tanpa terasering sehingga Horizon O dan A terkikis habis, dampak utama terhadap produktivitas tanaman adalah...",
    options: [
      { id: "A", text: "Kesuburan tanah menurun drastis karena lapisan kaya humus, unsur hara, dan mikroorganisme pengurai telah hilang." },
      { id: "B", text: "Tanaman tumbuh lebih cepat karena akar langsung menyentuh batuan induk Horizon R yang keras." },
      { id: "C", text: "Kapasitas infiltrasi air meningkat karena Horizon B lebih gembur daripada Horizon O." },
      { id: "D", text: "Kandungan nitrogen alami tanah bertambah akibat terpaparnya Horizon C ke udara bebas." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Horizon O dan A adalah zona perakaran utama yang menyimpan bahan organik (humus), unsur hara esensial, serta ruang pori gembur. Hilangnya kedua horizon ini menyisakan Horizon B yang padat dan miskin hara.",
  },
  {
    question_id: "GEO-PED-C4-02",
    chapter_id: "pedosfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Dalam Buku Siswa IPS Kelas X, wilayah sekitar Gunung Merapi, Kelud, dan Bromo di Pulau Jawa memiliki kepadatan penduduk agraris yang sangat tinggi karena jenis tanah vulkanik (Andosol/Regosol) yang terbentuk dari pelapukan abu vulkanik.",
    question_text:
      "Mengapa tanah vulkanik di Pulau Jawa memiliki tingkat kesuburan fisik dan kimiawi yang jauh lebih tinggi dibandingkan tanah podsolik merah-kuning di sebagian besar Kalimantan?",
    options: [
      { id: "A", text: "Karena tanah vulkanik kaya mineral primer dari abu letusan gunung api yang mudah lapuk dan melepaskan unsur hara." },
      { id: "B", text: "Karena tanah vulkanik tidak pernah terkena air hujan sehingga unsur haranya tidak pernah tercuci." },
      { id: "C", text: "Karena tanah podsolik di Kalimantan terbentuk dari lava pijar yang terlalu panas." },
      { id: "D", text: "Karena tanah vulkanik memiliki pH sangat asam (<3,5) yang disukai semua tanaman pangan." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Abu vulkanik mengandung banyak mineral primer (seperti Ca, Mg, K, P) yang belum mengalami pencucian lanjut. Pelapukan mineral tersebut secara bertahap menyuplai unsur hara melimpah bagi tanaman.",
  },
  {
    question_id: "GEO-PED-C4-03",
    chapter_id: "pedosfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Dataran rendah Madiun dan pantai utara Jawa didominasi oleh tanah aluvial yang terbentuk dari endapan lumpur sungai, sedangkan kawasan pesisir timur Sumatra dan Kalimantan Barat banyak memiliki tanah gambut (Organosol).",
    question_text:
      "Jika pemerintah daerah merencanakan pengembangan lahan sawah irigasi teknis, mengapa tanah aluvial di dataran banjir lebih unggul dibandingkan tanah gambut?",
    options: [
      { id: "A", text: "Tanah aluvial memiliki tekstur lempung-debu dengan pH mendekati netral dan hara terbawa sedimen sungai, sedangkan gambut sangat asam dan miskin mineral." },
      { id: "B", text: "Tanah gambut tidak dapat menyimpan air sama sekali sehingga padi selalu mati kekeringan." },
      { id: "C", text: "Tanah aluvial tersusun atas 100% sisa-sisa kayu lapuk yang mudah terbakar saat kemarau." },
      { id: "D", text: "Tanah gambut hanya ditemukan di puncak pegunungan tinggi bersuhu dingin." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Tanah aluvial merupakan endapan sedimen sungai yang kaya mineral dan ber-pH relatif netral sehingga ideal untuk sawah. Sebaliknya, tanah gambut (Organosol) terbentuk dari akumulasi bahan organik tergenang yang bersifat sangat masam (pH 3–4,5) dan miskin hara mineral.",
  },
  {
    question_id: "GEO-PED-C4-04",
    chapter_id: "pedosfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Lima faktor pembentuk tanah menurut Jenny (1941) meliputi: bahan induk (parent material), iklim (climate), organisme (organisms), topografi/relief (relief), dan waktu (time).",
    question_text:
      "Pada lereng pegunungan yang sangat curam (>40°), profil tanah umumnya tipis dan belum berkembang sempurna (solum dangkal) dibandingkan daerah kaki lereng yang landai. Faktor pembentuk tanah manakah yang paling dominan menyebabkan perbedaan tersebut?",
    options: [
      { id: "A", text: "Topografi/relief, karena lereng curam mempercepat aliran permukaan dan erosi sehingga tanah sulit menebal." },
      { id: "B", text: "Waktu, karena lereng curam baru terbentuk kemarin sore dibanding kaki lereng." },
      { id: "C", text: "Organisme, karena tidak ada bakteri yang mampu hidup di kemiringan >40°." },
      { id: "D", text: "Bahan induk, karena lereng curam tidak memiliki batuan sama sekali." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Topografi/kemiringan lereng mengontrol kecepatan limpasan air permukaan (run-off). Pada lereng curam, laju erosi lebih cepat daripada laju pelapukan batuan sehingga solum tanah tetap tipis.",
  },
  {
    question_id: "GEO-PED-C4-05",
    chapter_id: "pedosfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Di kawasan Pegunungan Sewu (Gunungkidul, DIY) berkembang tanah kapur (Mediteran/Terra Rossa) di atas batuan gamping berpori yang mudah meloloskan air hujan ke sungai bawah tanah.",
    question_text:
      "Berdasarkan analisis sifat fisik tanah kapur di Pegunungan Sewu, kendala utama budidaya pertanian di wilayah tersebut adalah...",
    options: [
      { id: "A", text: "Rendahnya daya simpan air permukaan akibat porositas batuan gamping tinggi serta solum tanah yang dangkal." },
      { id: "B", text: "Kelebihan genangan air rawa permanen sepanjang tahun." },
      { id: "C", text: "Suhu tanah yang selalu membeku di bawah 0°C." },
      { id: "D", text: "Kadar belerang sangat tinggi akibat aktivitas gunung api aktif." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Kawasan karst/kapur memiliki sistem drainase bawah tanah yang kuat sehingga air hujan cepat meresap ke dalam celah batuan gamping, menyebabkan permukaan lahan mudah mengalami kekeringan saat musim kemarau.",
  },
  {
    question_id: "GEO-PED-C4-06",
    chapter_id: "pedosfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Tekstur tanah ditentukan oleh perbandingan fraksi pasir (sand), debu (silt), dan lempung (clay). Tanah lempung memiliki pori-pori mikro yang sangat rapat, sedangkan tanah pasir memiliki pori-pori makro yang besar.",
    question_text:
      "Mengapa tanah bertekstur lempung murni kurang baik bagi pernapasan akar tanaman jika sering tergenang air, dibandingkan tanah bertekstur geluh (loam)?",
    options: [
      { id: "A", text: "Karena pori mikro tanah lempung menahan air terlalu kuat sehingga aerasi (pertukaran oksigen) akar terhambat." },
      { id: "B", text: "Karena tanah lempung langsung meloloskan semua air ke lapisan inti bumi dalam hitungan detik." },
      { id: "C", text: "Karena tanah lempung tidak memiliki muatan listrik untuk mengikat unsur hara." },
      { id: "D", text: "Karena tanah geluh tidak mengandung air maupun udara sama sekali." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Tanah lempung memiliki permeabilitas sangat lambat dan didominasi pori mikro. Saat jenuh air, ruang pori tertutup air sehingga oksigen untuk respirasi akar berkurang (kondisi anaerob).",
  },
  {
    question_id: "GEO-PED-C4-07",
    chapter_id: "pedosfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Petani di lereng perbukitan Jawa Timur menerapkan metode konservasi tanah mekanik berupa terasering (sengkedan) dan saluran pembuangan air (SPA) serta metode vegetatif berupa penanaman rumput vetiver di bibir teras.",
    question_text:
      "Bagaimana prinsip kerja kombinasi terasering dan rumput vetiver dalam menekan laju degradasi lahan?",
    options: [
      { id: "A", text: "Terasering memperpendek panjang lereng untuk mengurangi kecepatan aliran air, sementara akar vetiver mengikat agregat tanah." },
      { id: "B", text: "Terasering mempercepat aliran air agar segera sampai ke laut tanpa meresap ke tanah." },
      { id: "C", text: "Rumput vetiver berfungsi mengeringkan seluruh air tanah agar lereng menjadi ringan." },
      { id: "D", text: "Terasering mengubah batuan induk Horizon R menjadi abu vulkanik secara instan." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Konservasi mekanik (terasering) memotong kemiringan dan panjang lereng sehingga energi kinetik aliran permukaan berkurang, sedangkan konservasi vegetatif (vetiver) memperkuat struktur tanah dengan perakaran dalam.",
  },
  {
    question_id: "GEO-PED-C4-08",
    chapter_id: "pedosfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Penggunaan pupuk kimia sintetis dan pestisida secara berlebihan dalam jangka panjang pada lahan sawah intensif menyebabkan tanah mengeras (bantat) dan populasi cacing tanah menurun drastis.",
    question_text:
      "Dari sudut pandang ilmu tanah, mengapa penurunan populasi cacing tanah dan bahan organik memperburuk kualitas fisik tanah?",
    options: [
      { id: "A", text: "Karena cacing tanah berperan membentuk biopori dan mencampur bahan organik yang menjaga kegemburan serta aerasi tanah." },
      { id: "B", text: "Karena cacing tanah menghasilkan pupuk urea sintetis di dalam tubuhnya." },
      { id: "C", text: "Karena tanpa cacing tanah, batuan induk akan mencair menjadi magma." },
      { id: "D", text: "Karena cacing tanah berfungsi menghalangi masuknya air hujan ke dalam tanah." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Organisme tanah seperti cacing berperan penting dalam dekomposisi bahan organik dan pembentukan agregat serta pori-pori makro (biopori) yang menjaga struktur tanah tetap gembur.",
  },
  {
    question_id: "GEO-PED-C4-09",
    chapter_id: "pedosfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Di daerah tropis basah dengan curah hujan >2.500 mm/tahun, proses pencucian basa-basa (leaching) berlangsung sangat intensif sehingga menyisakan oksida besi dan aluminium di lapisan atas.",
    question_text:
      "Mengapa tanah hasil pencucian intensif (seperti Latosol/Podsolik) umumnya berwarna merah hingga kuning kecokelatan dan bersifat agak masam?",
    options: [
      { id: "A", text: "Karena unsur basa (Ca, Mg, K) tercuci air hujan sehingga tertinggal akumulasi oksida besi (Fe) dan aluminium (Al)." },
      { id: "B", text: "Karena tanah tersebut selalu disiram limbah pewarna tekstil dari kawasan industri." },
      { id: "C", text: "Karena tingginya kadar garam natrium dari penguapan air laut." },
      { id: "D", text: "Karena bahan induknya selalu berasal dari batu bara hitam." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Curah hujan tinggi melarutkan dan mencuci kation-kation basa (Ca, Mg, K, Na) ke lapisan bawah, meninggalkan oksida besi (memberi warna merah/kuning) dan aluminium yang bersifat masam.",
  },
  {
    question_id: "GEO-PED-C4-10",
    chapter_id: "pedosfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-pedosfer-horizon-tanah.svg",
    stimulus_text:
      "Lahan gambut yang dikeringkan secara berlebihan melalui pembuatan kanal-kanal drainase di Sumatra dan Kalimantan sering mengalami fenomena 'kering tak balik' (irreversible drying) dan sangat rawan terbakar pada musim kemarau.",
    question_text:
      "Apa implikasi ekologis paling serius jika lapisan gambut mengalami kering tak balik dan terbakar?",
    options: [
      { id: "A", text: "Hilangnya kemampuan gambut menyerap air, terjadinya penurunan muka tanah (subsiden), dan pelepasan emisi karbon raksasa ke atmosfer." },
      { id: "B", text: "Lahan gambut otomatis berubah menjadi tanah vulkanik yang sangat subur untuk tanaman padi." },
      { id: "C", text: "Kadar oksigen atmosfer meningkat tajam karena asap kebakaran gambut." },
      { id: "D", text: "Permukaan tanah naik setinggi gunung akibat pemuaian abu gambut." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Gambut menyimpan cadangan karbon dan air dalam jumlah sangat besar. Pengeringan berlebihan merusak sifat hidrofilik gambut (kering tak balik), memicu subsiden, dan saat terbakar melepaskan karbon masif ke atmosfer.",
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
      "Diagram lapisan atmosfer menunjukkan bahwa di lapisan Troposfer (0–12 km) suhu turun rata-rata 0,6°C setiap kenaikan 100 meter (lapse rate), sedangkan di Stratosfer (12–50 km) suhu justru meningkat seiring ketinggian.",
    question_text:
      "Mengapa di lapisan Stratosfer terjadi inversi suhu (suhu meningkat seiring bertambahnya ketinggian), berbeda dengan Troposfer?",
    options: [
      { id: "A", text: "Karena terdapat lapisan ozon (O₃) di Stratosfer yang menyerap radiasi ultraviolet matahari." },
      { id: "B", text: "Karena Stratosfer paling dekat dengan permukaan bumi yang memantulkan panas." },
      { id: "C", text: "Karena di Stratosfer terjadi pembentukan awan kumulonimbus dan hujan petir." },
      { id: "D", text: "Karena lapisan Stratosfer tersusun atas gas helium beku yang memancarkan panas." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Lapisan ozon (O₃) di Stratosfer menyerap sebagian besar radiasi sinar ultraviolet (UV) dari matahari dan mengubahnya menjadi energi panas, sehingga suhu meningkat pada bagian atas Stratosfer.",
  },
  {
    question_id: "GEO-ATM-C4-02",
    chapter_id: "atmosfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/modul-apersepsi-4-kemarau-jatim.jpg",
    stimulus_text:
      "Gambar Apersepsi 4 (Modul Ajar Geografi Fase E): Peta Prakiraan Puncak Musim Kemarau Tahun 2021 Zona Musim di Provinsi Jawa Timur (BMKG Stasiun Klimatologi Malang) yang menunjukkan dominasi puncak kemarau pada bulan Agustus (warna merah) serta Juli dan September di sejumlah zona.",
    question_text:
      "Berdasarkan analisis pola iklim muson pada Peta Prakiraan Puncak Musim Kemarau Jawa Timur tersebut, mengapa puncak kemarau di wilayah Jawa Timur (termasuk Madiun dan Mejayan) umumnya terjadi pada bulan Agustus?",
    options: [
      { id: "A", text: "Karena pada bulan Agustus Angin Muson Timur dari daratan Benua Australia bertiup paling kuat membawa massa udara kering." },
      { id: "B", text: "Karena pada bulan Agustus matahari berada tepat di atas Pulau Jawa sehingga mengeringkan seluruh sungai." },
      { id: "C", text: "Karena pada bulan Agustus seluruh gunung api di Jawa Timur meletus bersamaan." },
      { id: "D", text: "Karena pada bulan Agustus tidak ada penguapan air laut di Samudra Hindia." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Pada periode Juni–Agustus–September, matahari berada di belahan bumi utara sehingga Australia bertekanan tinggi dan Asia bertekanan rendah. Angin Muson Timur bertiup kering dari Australia menuju Indonesia dan mencapai puncaknya sekitar Agustus.",
  },
  {
    question_id: "GEO-ATM-C4-03",
    chapter_id: "atmosfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/diagram-angin-muson.svg",
    stimulus_text:
      "Pada periode April–Oktober, posisi semu matahari berada di belahan bumi utara. Benua Australia mengalami musim dingin (tekanan udara tinggi) sedangkan Benua Asia mengalami musim panas (tekanan udara rendah), memicu Angin Muson Timur.",
    question_text:
      "Mengapa wilayah Nusa Tenggara Timur (NTT) mengalami musim kemarau yang jauh lebih kering dan panjang saat Angin Muson Timur bertiup dibanding wilayah Sumatra bagian barat?",
    options: [
      { id: "A", text: "Karena Angin Muson Timur berasal dari daratan gurun Australia yang kering dan langsung mencapai NTT sebelum banyak menyerap uap air." },
      { id: "B", text: "Karena NTT berada di garis lintang 60° LS yang selalu tertutup salju." },
      { id: "C", text: "Karena Sumatra barat tidak pernah dilalui angin muson sama sekali." },
      { id: "D", text: "Karena di NTT tidak terdapat laut di sekitarnya." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Angin Muson Timur bertiup dari daratan kering Benua Australia. Wilayah NTT yang letaknya paling dekat dengan Australia langsung menerima massa udara kering tersebut sebelum angin sempat membawa banyak uap air.",
  },
  {
    question_id: "GEO-ATM-C4-04",
    chapter_id: "atmosfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Studi Kasus Buku Siswa IPS Kelas X: Pembangkit Listrik Tenaga Hibrid (PLTH) di Pantai Pandansimo, Kabupaten Bantul, DIY memanfaatkan energi angin laut-darat dan radiasi matahari untuk menggerakkan turbin angin serta panel surya bagi nelayan.",
    question_text:
      "Berdasarkan prinsip sirkulasi atmosfer lokal, mengapa kecepatan angin di kawasan Pantai Pandansimo relatif stabil dan potensial untuk pembangkit listrik?",
    options: [
      { id: "A", text: "Karena perbedaan pemanasan antara daratan dan lautan memicu angin laut (siang) dan angin darat (malam) tanpa hambatan topografi." },
      { id: "B", text: "Karena di Pantai Pandansimo terjadi badai siklon tropis setiap hari." },
      { id: "C", text: "Karena suhu air laut di selatan Jawa selalu lebih panas dari daratan sepanjang siang dan malam." },
      { id: "D", text: "Karena tidak ada gravitasi di tepi pantai sehingga udara bergerak bebas." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Perbedaan kapasitas panas antara darat dan laut menghasilkan gradien tekanan harian yang konsisten (angin laut pada siang hari dan angin darat pada malam hari), serta minimnya penghalang di pesisir membuat angin bertiup optimal.",
  },
  {
    question_id: "GEO-ATM-C4-05",
    chapter_id: "atmosfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Pesawat komersial jarak jauh umumnya terbang pada ketinggian jelajah sekitar 10–12 km (batas atas Troposfer / Tropopause hingga bagian bawah Stratosfer).",
    question_text:
      "Apa alasan ilmiah utama dunia penerbangan memilih ketinggian jelajah di lapisan Tropopause–Stratosfer bawah?",
    options: [
      { id: "A", text: "Karena di ketinggian tersebut bebas dari awan badai konvektif (kumulonimbus) dan turbulensi cuaca Troposfer." },
      { id: "B", text: "Karena kadar oksigen di Stratosfer lebih tinggi daripada di permukaan laut." },
      { id: "C", text: "Karena di Stratosfer tidak ada gaya gesek udara sama sekali (ruang hampa)." },
      { id: "D", text: "Karena suhu di Tropopause sangat panas sehingga menghemat bahan bakar jet." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Hampir seluruh fenomena cuaca, awan hujan, dan badai petir terjadi di Troposfer. Terbang di batas Tropopause–Stratosfer bawah membuat penerbangan lebih aman dan stabil dari turbulensi cuaca.",
  },
  {
    question_id: "GEO-ATM-C4-06",
    chapter_id: "atmosfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-angin-muson.svg",
    stimulus_text:
      "Fenomena El Niño terjadi ketika suhu muka laut di Samudra Pasifik bagian tengah dan timur menghangat di atas normal, sehingga melemahkan angin pasat timur dan menggeser pusat pembentukan awan hujan ke arah Pasifik tengah.",
    question_text:
      "Dampak langsung fenomena El Niño kuat terhadap sektor pertanian pangan di Pulau Jawa dan Indonesia bagian timur adalah...",
    options: [
      { id: "A", text: "Kekeringan panjang, mundurnya awal musim hujan, dan meningkatnya risiko gagal panen (puso) serta kebakaran lahan." },
      { id: "B", text: "Curah hujan meningkat dua kali lipat sepanjang tahun sehingga sawah selalu kebanjiran." },
      { id: "C", text: "Terjadinya badai salju di seluruh dataran tinggi Pulau Jawa." },
      { id: "D", text: "Menurunnya suhu udara harian hingga 5°C di seluruh Indonesia." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Saat El Niño, massa udara lembap bergeser menjauhi wilayah Indonesia menuju Pasifik tengah/timur, menyebabkan berkurangnya pembentukan awan hujan dan memicu kekeringan panjang.",
  },
  {
    question_id: "GEO-ATM-C4-07",
    chapter_id: "atmosfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Hujan orografis terjadi ketika massa udara lembap dari laut dipaksa naik menaiki lereng pegunungan tinggi, mengalami pendinginan adiabatik, berkondensasi, dan menurunkan hujan di lereng depan (windward).",
    question_text:
      "Setelah melewati puncak pegunungan dan turun ke sisi lereng belakang (leeward / daerah bayangan hujan), bagaimana karakteristik udara yang turun tersebut?",
    options: [
      { id: "A", text: "Menjadi angin kering dan panas (angin fohn) karena uap airnya sudah habis dijatuhkan di lereng depan." },
      { id: "B", text: "Menjadi lebih lembap dan menurunkan hujan jauh lebih lebat di lereng belakang." },
      { id: "C", text: "Berubah menjadi kabut es permanen di dasar lembah." },
      { id: "D", text: "Berhenti bergerak selamanya di puncak gunung." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Udara yang turun di sisi bayangan hujan (leeward) telah kehilangan kandungan uap airnya di sisi windward dan mengalami pemanasan adiabatik saat turun, membentuk angin fohn yang kering dan panas (seperti Angin Bahorok atau Angin Gending).",
  },
  {
    question_id: "GEO-ATM-C4-08",
    chapter_id: "atmosfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Efek rumah kaca alami menjaga suhu rata-rata Bumi tetap hangat (±15°C). Namun, peningkatan gas rumah kaca antropogenik (CO₂, CH₄, N₂O) memerangkap lebih banyak radiasi inframerah yang dipantulkan permukaan bumi.",
    question_text:
      "Mengapa peningkatan suhu rata-rata global akibat emisi gas rumah kaca berlebih dapat memicu kenaikan muka air laut secara bersamaan melalui dua mekanisme berbeda?",
    options: [
      { id: "A", text: "Pemuaian termal air laut (thermal expansion) dan mencairnya es kutub serta gletser daratan." },
      { id: "B", text: "Peningkatan curah hujan di tengah samudra dan berkurangnya penguapan air laut." },
      { id: "C", text: "Menunjamnya seluruh kerak benua ke bawah kerak samudra." },
      { id: "D", text: "Berkurangnya gaya gravitasi bulan terhadap pasang surut air laut." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Pemanasan global menaikkan muka air laut melalui dua mekanisme utama: (1) pemuaian volume air laut akibat suhu meningkat, dan (2) tambahan massa air dari pencairan es daratan (Greenland, Antartika, dan gletser pegunungan).",
  },
  {
    question_id: "GEO-ATM-C4-09",
    chapter_id: "atmosfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Di kawasan perkotaan padat seperti Jakarta dan Surabaya, suhu udara malam hari sering kali tercatat 2–4°C lebih tinggi dibandingkan wilayah perdesaan di sekitarnya (fenomena Urban Heat Island / Pulau Bahang Perkotaan).",
    question_text:
      "Faktor fisik permukaan perkotaan manakah yang paling berkontribusi terhadap terjadinya Urban Heat Island?",
    options: [
      { id: "A", text: "Dominasi permukaan beton dan aspal yang menyerap panas siang hari lalu melepaskannya lambat di malam hari, serta minimnya RTH." },
      { id: "B", text: "Banyaknya sungai dan danau buatan di tengah kota yang memanaskan udara." },
      { id: "C", text: "Posisi kota yang selalu berada di ketinggian lebih dari 2.000 mdpl." },
      { id: "D", text: "Tingginya albedo atap gedung putih yang memantulkan seluruh cahaya ke angkasa." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Material beton, aspal, dan gedung bertingkat memiliki kapasitas simpan panas tinggi serta albedo rendah, ditambah minimnya vegetasi (evapotranspirasi) dan tingginya panas buangan kendaraan/AC.",
  },
  {
    question_id: "GEO-ATM-C4-10",
    chapter_id: "atmosfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-atmosfer-vertikal.svg",
    stimulus_text:
      "Lapisan Termosfer/Ionosfer (85–500 km) mengandung partikel-partikel bermuatan listrik (ion) hasil ionisasi radiasi matahari dan tempat terjadinya fenomena aurora di wilayah kutub.",
    question_text:
      "Peran vital lapisan Ionosfer bagi kehidupan manusia modern di permukaan bumi adalah...",
    options: [
      { id: "A", text: "Memantulkan gelombang radio jarak jauh (HF) sehingga mendukung sistem komunikasi radio antardaerah." },
      { id: "B", text: "Menyediakan oksigen utama bagi pernapasan manusia di pegunungan." },
      { id: "C", text: "Membentuk awan kumulonimbus penghasil hujan bagi pertanian." },
      { id: "D", text: "Menghalangi pergerakan lempeng tektonik agar tidak terjadi gempa." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Ionosfer memiliki kerapatan elektron bebas yang mampu memantulkan gelombang radio frekuensi tinggi (HF) kembali ke bumi, memungkinkan komunikasi radio jarak jauh.",
  },

  // ================= 4. HIDROSFER (10 SOAL C4) =================
  {
    question_id: "GEO-HID-C4-01",
    chapter_id: "hidrosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-ruang-laut-indonesia.svg",
    stimulus_text:
      "Gambar 4.46 Buku Siswa IPS Kelas X (sumber: BIG & Pushidros TNI AL) membagi wilayah ruang laut Indonesia berdasarkan UNCLOS 1982: Laut Teritorial (12 mil laut), Zona Tambahan (24 mil laut), ZEE (200 mil laut), dan Landas Kontinen.",
    question_text:
      "Berdasarkan pembagian hukum laut internasional tersebut, bagaimana perbedaan kewenangan negara Indonesia antara wilayah Laut Teritorial (12 mil) dengan Zona Ekonomi Eksklusif / ZEE (200 mil)?",
    options: [
      { id: "A", text: "Di Laut Teritorial Indonesia memiliki kedaulatan penuh (udara, laut, dasar laut), sedangkan di ZEE memiliki hak berdaulat atas eksplorasi sumber daya alam dengan tetap menjamin kebebasan pelayaran internasional." },
      { id: "B", text: "Di ZEE Indonesia berhak melarang seluruh kapal asing melintas, sedangkan di Laut Teritorial kapal asing bebas menangkap ikan." },
      { id: "C", text: "Laut Teritorial hanya berlaku untuk penelitian ilmiah, sedangkan ZEE hanya untuk pangkalan militer." },
      { id: "D", text: "Tidak ada perbedaan kewenangan hukum antara Laut Teritorial dan ZEE." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Pada Laut Teritorial (12 mil dari garis pangkal), negara memiliki kedaulatan penuh (termasuk ruang udara di atasnya), dengan hak lintas damai. Pada ZEE (200 mil), negara memiliki hak berdaulat untuk mengelola SDA hayati/nonhayati, namun kapal dan pesawat asing tetap memiliki kebebasan navigasi.",
  },
  {
    question_id: "GEO-HID-C4-02",
    chapter_id: "hidrosfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/modul-apersepsi-1-banjir.jpg",
    stimulus_text:
      "Gambar Apersepsi 1 (Modul Ajar Geografi Fase E): Foto udara luapan banjir sungai yang merendam permukiman warga dan lahan persawahan di dataran rendah sepanjang bantaran sungai.",
    question_text:
      "Jika fenomena banjir pada Gambar Apersepsi 1 dianalisis menggunakan Pendekatan Kompleks Wilayah (sesuai LKPD-1 Modul Ajar), keterkaitan faktor hulu dan hilir yang paling tepat adalah...",
    options: [
      { id: "A", text: "Tingginya curah hujan dan alih fungsi hutan di daerah hulu memicu limpasan besar, sementara penyempitan sempadan sungai oleh permukiman di hilir menghambat aliran keluar." },
      { id: "B", text: "Banjir semata-mata disebabkan oleh air laut yang membeku di muara sungai." },
      { id: "C", text: "Persawahan di hilir menghasilkan air hujan sendiri tanpa pengaruh wilayah hulu." },
      { id: "D", text: "Banjir hanya terjadi karena rumah warga dicat warna merah." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Pendekatan kompleks wilayah memadukan analisis keruangan dan kelingkungan antarwilayah: kerusakan daerah tangkapan air di hulu berinteraksi dengan kerentanan tata ruang permukiman di bantaran sungai hilir.",
  },
  {
    question_id: "GEO-HID-C4-03",
    chapter_id: "hidrosfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-hidrosfer-siklus-das.svg",
    stimulus_text:
      "Buku Siswa IPS Kelas X mengklasifikasikan danau berdasarkan proses pembentukannya: danau tektonik (Danau Singkarak, Poso), danau vulkanik (Danau Kelimutu), danau tekto-vulkanik (Danau Toba), danau karst (dolina), dan danau buatan/waduk.",
    question_text:
      "Danau Kelimutu di Flores memiliki tiga warna air yang dapat berubah-ubah dari waktu ke waktu. Analisis geologis yang paling tepat menjelaskan fenomena danau tersebut adalah...",
    options: [
      { id: "A", text: "Danau Kelimutu adalah danau kawah vulkanik yang warna airnya dipengaruhi oleh reaksi kimia mineral, gas vulkanik, serta pembiasan cahaya matahari." },
      { id: "B", text: "Danau Kelimutu adalah danau glasial yang mencair akibat pemanasan global." },
      { id: "C", text: "Danau Kelimutu terbentuk dari pelarutan batu kapur oleh air hujan asam." },
      { id: "D", text: "Danau Kelimutu adalah waduk buatan untuk irigasi pertanian masyarakat Flores." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Danau Kelimutu merupakan danau vulkanik (kawah gunung api). Perubahan warna airnya disebabkan oleh aktivitas gas vulkanik dari bawah kawah yang melarutkan mineral tertentu dan bereaksi secara kimiawi.",
  },
  {
    question_id: "GEO-HID-C4-04",
    chapter_id: "hidrosfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-hidrosfer-siklus-das.svg",
    stimulus_text:
      "Studi Kasus: Rawa Pening di Kabupaten Semarang mengalami pendangkalan cepat akibat pertumbuhan gulma eceng gondok yang tidak terkendali dan sedimentasi dari sungai-sungai kecil di sekitarnya.",
    question_text:
      "Dari sudut pandang ekologi perairan darat, mengapa ledakan populasi eceng gondok (eutrofikasi) di Rawa Pening mengancam kelestarian ikan lokal?",
    options: [
      { id: "A", text: "Menutup permukaan air sehingga menghalangi penetrasi cahaya matahari, menurunkan oksigen terlarut, dan mempercepat pendangkalan saat membusuk." },
      { id: "B", text: "Eceng gondok memakan seluruh ikan besar di dasar rawa secara langsung." },
      { id: "C", text: "Akar eceng gondok mengubah air tawar rawa menjadi air laut bersalinitas tinggi." },
      { id: "D", text: "Eceng gondok menyerap seluruh oksigen dari atmosfer di atas Pulau Jawa." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Eutrofikasi akibat limpasan pupuk pertanian memicu ledakan eceng gondok. Tutupan rapat di permukaan menghambat fotosintesis fitoplankton, menurunkan kadar oksigen terlarut (DO), dan mempercepat sedimentasi organik.",
  },
  {
    question_id: "GEO-HID-C4-05",
    chapter_id: "hidrosfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/modul-citra-5-sungai.jpg",
    stimulus_text:
      "Citra 5 (Modul Ajar Penginderaan Jauh & SIG): Foto udara yang memperlihatkan alur sungai bermeander (berkelok-kelok) dengan vegetasi tepi sungai yang dikelilingi oleh permukiman padat perkotaan.",
    question_text:
      "Berdasarkan interpretasi citra penginderaan jauh pada Citra 5, mengapa permukiman yang dibangun sangat rapat di tepi kelokan luar (outer bend) meander sungai memiliki risiko bencana tinggi?",
    options: [
      { id: "A", text: "Karena pada kelokan luar meander terjadi kecepatan arus tertinggi dan erosi lateral (pengikisan tebing) yang dapat memicu longsor tebing sungai serta banjir." },
      { id: "B", text: "Karena air sungai pada kelokan luar selalu membeku sepanjang tahun." },
      { id: "C", text: "Karena di kelokan luar tidak pernah terjadi aliran air sama sekali." },
      { id: "D", text: "Karena vegetasi di tepi sungai menarik sambaran petir setiap hari." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Pada sungai bermeander, energi arus terbesar menghantam sisi luar kelokan (cut bank) sehingga memicu erosi tebing secara terus-menerus, sedangkan sisi dalam mengalami pengendapan (point bar).",
  },
  {
    question_id: "GEO-HID-C4-06",
    chapter_id: "hidrosfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-hidrosfer-siklus-das.svg",
    stimulus_text:
      "Di wilayah pesisir utara Jakarta, pengambilan air tanah dalam secara berlebihan oleh gedung dan industri menyebabkan penurunan muka tanah (land subsidence) dan intrusi air laut ke dalam akuifer air tawar.",
    question_text:
      "Bagaimana mekanisme terjadinya intrusi air laut akibat eksploitasi air tanah berlebihan di kawasan pesisir?",
    options: [
      { id: "A", text: "Penurunan tekanan hidrostatik air tanah tawar membuat air laut yang lebih rapat menyusup masuk mengisi pori-pori akuifer daratan." },
      { id: "B", text: "Air laut menguap lalu turun sebagai hujan garam di sumur-sumur warga." },
      { id: "C", text: "Gelombang tsunami kecil setiap hari mendorong air laut masuk ke pipa PDAM." },
      { id: "D", text: "Batuan kapur di bawah kota berubah menjadi garam dapur murni." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Dalam kondisi seimbang, tekanan air tanah tawar menahan batas air asin di pesisir. Jika air tanah tawar disedot berlebihan, tekanan turun dan air laut masuk menggantikan ruang akuifer (intrusi).",
  },
  {
    question_id: "GEO-HID-C4-07",
    chapter_id: "hidrosfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-ruang-laut-indonesia.svg",
    stimulus_text:
      "Wilayah perairan Indonesia Timur (seperti Laut Banda dan Laut Maluku) memiliki kedalaman laut mencapai lebih dari 5.000 meter dengan relief dasar laut berupa palung dan cekungan, berbeda dengan Laut Jawa di Paparan Sunda yang dangkal (±40–80 m).",
    question_text:
      "Mengapa Laut Jawa relatif dangkal dibandingkan Laut Banda?",
    options: [
      { id: "A", text: "Laut Jawa terletak di atas Paparan Sunda (landas kontinen stabil yang tergenang pasca-zaman es), sedangkan Laut Banda berada di zona tumbukan aktif tiga lempeng." },
      { id: "B", text: "Karena Laut Jawa sudah penuh tertimbun sampah plastik dari Pulau Jawa." },
      { id: "C", text: "Karena di Laut Banda tidak pernah terjadi sedimentasi sungai sama sekali." },
      { id: "D", text: "Karena suhu air di Laut Jawa lebih dingin sehingga airnya menyusut." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Laut Jawa adalah laut transgresi dangkal di atas Paparan Sunda yang dahulu merupakan daratan saat zaman es. Sebaliknya, Laut Banda terbentuk oleh dinamika tektonik kompleks pertemuan lempeng.",
  },
  {
    question_id: "GEO-HID-C4-08",
    chapter_id: "hidrosfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-hidrosfer-siklus-das.svg",
    stimulus_text:
      "Di daerah perkotaan yang padat, pembuatan lubang resapan biopori dan sumur resapan diwajibkan pada setiap bangunan baru untuk mengurangi genangan saat hujan deras.",
    question_text:
      "Dalam komponen siklus hidrologi, fungsi utama lubang resapan biopori dan sumur resapan adalah...",
    options: [
      { id: "A", text: "Meningkatkan laju infiltrasi dan perkolasi air hujan ke dalam tanah sekaligus mengurangi volume limpasan permukaan." },
      { id: "B", text: "Mempercepat penguapan (evaporasi) air hujan sebelum menyentuh tanah." },
      { id: "C", text: "Mengalirkan seluruh air hujan langsung ke sungai terdekat agar cepat sampai ke laut." },
      { id: "D", text: "Menghilangkan kandungan mineral di dalam air tanah." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Biopori dan sumur resapan memperbesar daya serap tanah (infiltrasi) sehingga cadangan air tanah terjaga dan volume air yang melimpas di permukaan (banjir genangan) berkurang.",
  },
  {
    question_id: "GEO-HID-C4-09",
    chapter_id: "hidrosfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-ruang-laut-indonesia.svg",
    stimulus_text:
      "Arus Lintas Indonesia (ARLINDO / Indonesian Throughflow) mengalirkan massa air hangat dari Samudra Pasifik menuju Samudra Hindia melalui selat-selat dalam di Indonesia seperti Selat Makassar.",
    question_text:
      "Apa pengaruh penting ARLINDO bagi ekosistem laut dan iklim regional di perairan Indonesia?",
    options: [
      { id: "A", text: "Mendistribusikan panas, nutrien, dan memengaruhi produktivitas perikanan serta pola curah hujan regional." },
      { id: "B", text: "Membekukan perairan Selat Makassar sepanjang musim kemarau." },
      { id: "C", text: "Menghilangkan seluruh pasang surut air laut di Indonesia." },
      { id: "D", text: "Mencegah terjadinya gempa bumi di Pulau Sulawesi." },
    ],
    correct_option: "A",
    feedback_explanation:
      "ARLINDO berperan penting dalam sirkulasi termohalin global, membawa massa air hangat dan nutrien yang mendukung keanekaragaman hayati laut serta memengaruhi dinamika iklim lokal.",
  },
  {
    question_id: "GEO-HID-C4-10",
    chapter_id: "hidrosfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-hidrosfer-siklus-das.svg",
    stimulus_text:
      "Di bagian hilir sungai besar seperti Sungai Bengawan Solo atau Sungai Musi sering dijumpai danau tapal kuda (oxbow lake) di sekitar dataran banjir.",
    question_text:
      "Bagaimana proses geomorfologis terbentuknya danau tapal kuda (oxbow lake) pada sungai bermeander?",
    options: [
      { id: "A", text: "Erosi lateral pada kelokan sungai (meander) memutus leher kelokan sehingga aliran utama melurus dan meninggalkan kelokan lama yang terisi air." },
      { id: "B", text: "Letusan gunung api kecil tepat di tengah dataran banjir sungai." },
      { id: "C", text: "Patahan tektonik vertikal yang membelah sungai menjadi dua bagian." },
      { id: "D", text: "Penggalian pasir oleh warga secara melingkar di tengah hutan." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Pada sungai stadium tua di dataran landai, erosi samping (lateral) mengikis leher meander hingga terputus saat banjir, lalu endapan sedimen menutup mulut kelokan lama membentuk oxbow lake.",
  },

  // ================= 5. BIOSFER (10 SOAL C4) =================
  {
    question_id: "GEO-BIO-C4-01",
    chapter_id: "biosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-wallace-weber-nusantara.svg",
    stimulus_text:
      "Peta biogeografi Indonesia membagi persebaran fauna menjadi tiga zona oleh Garis Wallace (antara Kalimantan–Sulawesi dan Bali–Lombok) dan Garis Weber (antara Sulawesi–Maluku/Papua): Asiatis, Peralihan (Wallacea), dan Australis.",
    question_text:
      "Mengapa fauna di Pulau Sulawesi (zona Peralihan) memiliki banyak spesies endemik seperti Anoa, Babirusa, dan Maleo yang tidak ditemukan di Kalimantan maupun Papua?",
    options: [
      { id: "A", text: "Karena Sulawesi dipisahkan oleh palung laut dalam (Selat Makassar dan Laut Maluku) yang tidak pernah menyatu dengan daratan Asia maupun Australia saat zaman es." },
      { id: "B", text: "Karena Sulawesi merupakan pulau buatan manusia pada abad ke-15." },
      { id: "C", text: "Karena iklim di Sulawesi bersuhu di bawah 0°C sepanjang tahun." },
      { id: "D", text: "Karena semua hewan dari Kalimantan berenang menyeberangi Selat Makassar lalu berubah bentuk." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Isolasi geografis jangka panjang akibat laut dalam di sekitar Sulawesi mencegah percampuran langsung fauna Asia dan Australia saat permukaan laut turun di zaman es, sehingga memicu evolusi spesies endemik khas Wallacea.",
  },
  {
    question_id: "GEO-BIO-C4-02",
    chapter_id: "biosfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-biosfer-zona-junghuhn.svg",
    stimulus_text:
      "Klasifikasi iklim dan vegetasi Junghuhn membagi zona ketinggian di Indonesia: Zona Panas (0–600 m: padi, tebu, kelapa), Zona Sedang (600–1.500 m: kopi, teh, kina, sayuran), Zona Sejuk (1.500–2.500 m: pinus, cemara), dan Zona Dingin (>2.500 m: lumut).",
    question_text:
      "Seorang petani di lereng Gunung Lawu pada ketinggian 1.200 mdpl ingin mengembangkan komoditas perkebunan bernilai ekonomi tinggi. Berdasarkan diagram Junghuhn, tanaman yang paling sesuai adalah...",
    options: [
      { id: "A", text: "Kopi arabika, teh, dan sayuran dataran tinggi karena sesuai dengan Zona Sedang (600–1.500 m)." },
      { id: "B", text: "Kelapa sawit dan bakau karena membutuhkan suhu panas pesisir." },
      { id: "C", text: "Lumut kerak kutub karena berada di atas batas salju abadi." },
      { id: "D", text: "Tebu dan padi rawa pasang surut." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Ketinggian 1.200 mdpl termasuk Zona Sedang (600–1.500 m, suhu 17,1°C–22°C) menurut Junghuhn, yang optimal untuk komoditas kopi, teh, kina, dan hortikultura sayuran.",
  },
  {
    question_id: "GEO-BIO-C4-03",
    chapter_id: "biosfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-biosfer-zona-junghuhn.svg",
    stimulus_text:
      "Studi Kasus Buku Siswa IPS Kelas X: Kelompok masyarakat di Desa Lalombi, Kabupaten Donggala, Sulawesi Tengah melakukan rehabilitasi dan pelestarian ekosistem hutan mangrove di pesisir desa mereka.",
    question_text:
      "Apa manfaat ekologis dan mitigasi bencana utama dari pelestarian ekosistem hutan mangrove di Desa Lalombi, Donggala?",
    options: [
      { id: "A", text: "Meredam energi gelombang pasang/abrasi pantai, menjebak sedimen, serta menjadi habitat pemijahan ikan dan kepiting." },
      { id: "B", text: "Mengubah air laut menjadi air tawar siap minum bagi seluruh penduduk kota." },
      { id: "C", text: "Menarik gempa bumi tektonik agar menjauhi Pulau Sulawesi." },
      { id: "D", text: "Menghilangkan seluruh unsur hara di perairan pesisir." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Akar tunjang dan napas mangrove efektif memecah energi gelombang laut (mencegah abrasi dan mengurangi dampak tsunami kecil), memerangkap lumpur, serta menyediakan nursery ground bagi biota laut.",
  },
  {
    question_id: "GEO-BIO-C4-04",
    chapter_id: "biosfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-wallace-weber-nusantara.svg",
    stimulus_text:
      "Di wilayah Indonesia bagian barat (Sumatra, Kalimantan, Jawa) terdapat mamalia besar seperti gajah, harimau, badak, dan orangutan, sedangkan di Papua ditemukan kanguru pohon, kasuari, dan cenderawasih.",
    question_text:
      "Fakta biogeografi tersebut membuktikan bahwa pada masa Pleistosen (zaman es), wilayah Indonesia bagian barat dan timur...",
    options: [
      { id: "A", text: "Indonesia barat pernah menyatu dengan Benua Asia (Paparan Sunda) dan Papua pernah menyatu dengan Benua Australia (Paparan Sahul)." },
      { id: "B", text: "Seluruh kepulauan Indonesia dahulu merupakan satu daratan es di Kutub Selatan." },
      { id: "C", text: "Hewan-hewan tersebut bermigrasi menggunakan kapal laut purba." },
      { id: "D", text: "Papua dahulu merupakan bagian dari daratan Eropa." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Penurunan muka air laut hingga ±120 m saat zaman es menyatukan Sumatra–Jawa–Kalimantan dengan Asia (Paparan Sunda) dan Papua dengan Australia (Paparan Sahul), memungkinkan migrasi fauna darat.",
  },
  {
    question_id: "GEO-BIO-C4-05",
    chapter_id: "biosfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-biosfer-zona-junghuhn.svg",
    stimulus_text:
      "Persebaran bioma di Indonesia bervariasi dari barat ke timur: Hutan Hujan Tropis di Sumatra dan Kalimantan, Hutan Musim di Jawa Tengah–Timur, hingga Sabana Tropis di Nusa Tenggara Timur.",
    question_text:
      "Mengapa bioma Sabana Tropis (padang rumput diselingi semak/pohon jarang) mendominasi wilayah Nusa Tenggara Timur dibandingkan Kalimantan?",
    options: [
      { id: "A", text: "Karena NTT memiliki curah hujan tahunan lebih rendah dan musim kemarau panjang akibat pengaruh Angin Muson Timur dari Australia." },
      { id: "B", text: "Karena di NTT tidak ada tanah sama sekali, hanya batu bara." },
      { id: "C", text: "Karena suhu udara di NTT selalu di bawah titik beku." },
      { id: "D", text: "Karena seluruh pohon besar di NTT ditebang oleh gajah purba." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Curah hujan dan panjang musim kering menentukan tipe vegetasi. Wilayah dengan kemarau panjang dan curah hujan rendah seperti NTT membentuk bioma sabana tropis.",
  },
  {
    question_id: "GEO-BIO-C4-06",
    chapter_id: "biosfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/peta-wallace-weber-nusantara.svg",
    stimulus_text:
      "Pembukaan hutan hujan tropis secara besar-besaran untuk perkebunan monokultur di Sumatra dan Kalimantan menyebabkan fragmentasi habitat satwa liar seperti Orangutan dan Harimau Sumatra.",
    question_text:
      "Apa dampak ekologis paling berbahaya dari fragmentasi habitat (terpecahnya hutan menjadi petak-petak kecil terpisah) bagi satwa liar?",
    options: [
      { id: "A", text: "Menyempitnya ruang jelajah, terputusnya koridor migrasi/kawin (inbreeding), dan meningkatnya konflik satwa–manusia." },
      { id: "B", text: "Populasi satwa liar langsung berlipat ganda dalam satu bulan." },
      { id: "C", text: "Satwa liar berubah menjadi hewan ternak jinak secara otomatis." },
      { id: "D", text: "Keanekaragaman genetik meningkat pesat karena terisolasi di petak kecil." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Fragmentasi memutus konektivitas populasi satwa, menurunkan keragaman genetik, mengurangi ketersediaan pakan, dan memaksa satwa masuk ke permukiman/perkebunan warga.",
  },
  {
    question_id: "GEO-BIO-C4-07",
    chapter_id: "biosfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-biosfer-zona-junghuhn.svg",
    stimulus_text:
      "Konservasi keanekaragaman hayati di Indonesia dilakukan secara in-situ (di dalam habitat aslinya, seperti Taman Nasional Ujung Kulon dan Taman Nasional Komodo) dan ex-situ (di luar habitat asli, seperti Kebun Raya Bogor).",
    question_text:
      "Mengapa pelestarian Badak Jawa di Taman Nasional Ujung Kulon lebih diutamakan menggunakan metode in-situ dibandingkan memindahkan seluruh populasinya ke kebun binatang?",
    options: [
      { id: "A", text: "Karena metode in-situ menjaga keutuhan rantai makanan, interaksi ekologis alami, dan adaptasi spesies di habitat aslinya." },
      { id: "B", text: "Karena di kebun binatang tidak ada udara untuk bernapas." },
      { id: "C", text: "Karena metode in-situ tidak memerlukan perlindungan hukum sama sekali." },
      { id: "D", text: "Karena Badak Jawa hanya bisa hidup di dalam kandang beton." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Konservasi in-situ mempertahankan spesies sekaligus seluruh ekosistem pendukungnya (tumbuhan pakan, mikroklimat, dan perilaku alami) sehingga lebih berkelanjutan.",
  },
  {
    question_id: "GEO-BIO-C4-08",
    chapter_id: "biosfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-biosfer-zona-junghuhn.svg",
    stimulus_text:
      "Tumbuhan kaktus di gurun memiliki daun berbentuk duri dan batang berlapis lilin tebal, sedangkan tumbuhan teratai di rawa memiliki daun lebar dan tipis serta batang berongga.",
    question_text:
      "Perbedaan morfologi kedua tumbuhan tersebut merupakan contoh nyata dari...",
    options: [
      { id: "A", text: "Adaptasi fisiologis dan morfologis flora terhadap faktor iklim dan ketersediaan air di lingkungannya." },
      { id: "B", text: "Rekayasa genetika oleh manusia purba." },
      { id: "C", text: "Pengaruh gaya gravitasi bulan terhadap pertumbuhan daun." },
      { id: "D", text: "Perbedaan jenis batuan beku di bawah akar tumbuhan." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Kaktus (xerofit) beradaptasi mengurangi penguapan di lingkungan kering, sedangkan teratai (hidrofit) mempercepat penguapan dan mengapung di lingkungan berair.",
  },
  {
    question_id: "GEO-BIO-C4-09",
    chapter_id: "biosfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-wallace-weber-nusantara.svg",
    stimulus_text:
      "Terumbu karang di kawasan Segitiga Terumbu Karang (Coral Triangle) Indonesia Timur seperti Raja Ampat memiliki keanekaragaman hayati laut tertinggi di dunia.",
    question_text:
      "Faktor geografis dan oseanografis yang mendukung tingginya produktivitas terumbu karang di Raja Ampat adalah...",
    options: [
      { id: "A", text: "Perairan laut dangkal yang jernih, suhu hangat tropis (25–30°C), dan kaya penetrasi cahaya matahari serta sirkulasi arus." },
      { id: "B", text: "Air laut yang sangat keruh oleh lumpur sungai besar dan bersuhu 5°C." },
      { id: "C", text: "Kedalaman laut lebih dari 8.000 meter yang gelap gulita." },
      { id: "D", text: "Salinitas air tawar murni tanpa kandungan garam laut." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Terumbu karang bersimbiosis dengan alga zooxanthellae yang membutuhkan cahaya matahari cukup, air jernih, salinitas normal, dan suhu hangat tropis.",
  },
  {
    question_id: "GEO-BIO-C4-10",
    chapter_id: "biosfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/diagram-biosfer-zona-junghuhn.svg",
    stimulus_text:
      "Ekosistem hutan hujan tropis di Kalimantan dikenal memiliki kanopi bertingkat-tingkat yang sangat rapat sehingga lantai hutannya relatif teduh dan lembap.",
    question_text:
      "Mengapa tanah di bawah hutan hujan tropis sebenarnya relatif miskin hara mineral, meskipun vegetasi di atasnya sangat lebat?",
    options: [
      { id: "A", text: "Karena sebagian besar unsur hara tersimpan di dalam biomassa tumbuhan dan langsung diserap kembali secara cepat saat serasah membusuk." },
      { id: "B", text: "Karena tidak ada daun yang pernah gugur di hutan hujan tropis." },
      { id: "C", text: "Karena di Kalimantan tidak ada sinar matahari sepanjang tahun." },
      { id: "D", text: "Karena akar pohon hutan hujan tropis tidak membutuhkan unsur hara." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Siklus hara di hutan hujan tropis berlangsung sangat cepat di lapisan permukaan (humus). Begitu hutan ditebang, siklus hara terputus dan tanah cepat menjadi tandus akibat pencucian hujan.",
  },

  // ================= 6. ANTROPOSFER (10 SOAL C4) =================
  {
    question_id: "GEO-ANT-C4-01",
    chapter_id: "antroposfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/peta-kepadatan-penduduk-indonesia.svg",
    stimulus_text:
      "Data BPS dalam Buku Siswa IPS Kelas X menunjukkan lebih dari 56% penduduk Indonesia terkonsentrasi di Pulau Jawa yang luasnya hanya sekitar 6,7% dari total daratan Indonesia, sedangkan Kalimantan dan Papua memiliki kepadatan sangat rendah.",
    question_text:
      "Berdasarkan analisis keruangan, faktor historis dan geografis utama yang memicu ketimpangan kepadatan penduduk di Pulau Jawa dibandingkan pulau lain adalah...",
    options: [
      { id: "A", text: "Kesuburan tanah vulkanik untuk pertanian intensif, kelengkapan infrastruktur, serta pemusatan pusat pemerintahan dan industri." },
      { id: "B", text: "Karena Pulau Jawa tidak pernah mengalami bencana alam apa pun." },
      { id: "C", text: "Karena pulau-pulau lain di Indonesia tidak memiliki sumber air tawar." },
      { id: "D", text: "Karena luas Pulau Jawa sebenarnya paling besar di seluruh Indonesia." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Tanah vulkanik yang subur mendukung pertumbuhan penduduk agraris sejak masa lampau, lalu diperkuat oleh aglomerasi ekonomi, pendidikan, dan infrastruktur modern di Jawa.",
  },
  {
    question_id: "GEO-ANT-C4-02",
    chapter_id: "antroposfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/diagram-antroposfer-piramida-ruang.svg",
    stimulus_text:
      "Piramida penduduk Indonesia saat ini menunjukkan bentuk transisi menuju konstruktif/stasioner dengan proporsi penduduk usia produktif (15–64 tahun) yang sangat besar (era Bonus Demografi).",
    question_text:
      "Agar Bonus Demografi tidak berubah menjadi 'bencana demografi' (pengangguran massal), kebijakan strategis antroposfer yang paling mendesak dilakukan adalah...",
    options: [
      { id: "A", text: "Meningkatkan kualitas pendidikan vokasi, keterampilan digital, kesehatan, dan penciptaan lapangan kerja produktif." },
      { id: "B", text: "Melarang penduduk usia produktif untuk bekerja di sektor industri dan jasa." },
      { id: "C", text: "Menutup seluruh sekolah menengah kejuruan dan perguruan tinggi." },
      { id: "D", text: "Mendorong peningkatan angka kelahiran setinggi-tingginya tanpa perencanaan." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Bonus demografi hanya menghasilkan pertumbuhan ekonomi jika angkatan kerja usia produktif memiliki kualitas SDM unggul (terdidik, sehat, terampil) dan terserap pasar kerja.",
  },
  {
    question_id: "GEO-ANT-C4-03",
    chapter_id: "antroposfer",
    order: 3,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/modul-citra-2-pelabuhan.jpg",
    stimulus_text:
      "Citra 2 (Modul Ajar Penginderaan Jauh & SIG): Foto udara kawasan pesisir yang memperlihatkan dermaga menjorok ke laut, kapal-kapal bersandar, area penumpukan peti kemas (kontainer) berbentuk persegi panjang beraturan, serta jaringan jalan penghubung ke daratan.",
    question_text:
      "Berdasarkan unsur interpretasi citra (bentuk, ukuran, pola, dan situs) pada Citra 2 tersebut, objek utama yang tampak dan fungsi keruangannya adalah...",
    options: [
      { id: "A", text: "Kawasan pelabuhan laut dan terminal peti kemas yang berfungsi sebagai simpul konektivitas logistik maritim serta pusat aglomerasi pergudangan." },
      { id: "B", text: "Kawasan persawahan terasering di lereng pegunungan tinggi." },
      { id: "C", text: "Kawasan bandar udara perintis di tengah hutan hujan tropis." },
      { id: "D", text: "Kawasan cagar alam terumbu karang yang bebas dari aktivitas manusia." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Unsur situs di tepi laut, pola dermaga menjorok ke perairan, serta tekstur/bentuk kotak-kotak teratur peti kemas secara jelas mengidentifikasi kawasan pelabuhan laut sebagai simpul transportasi dan logistik.",
  },
  {
    question_id: "GEO-ANT-C4-04",
    chapter_id: "antroposfer",
    order: 4,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/peta-kepadatan-penduduk-indonesia.svg",
    stimulus_text:
      "Undang-Undang Nomor 26 Tahun 2007 tentang Penataan Ruang mengamanatkan bahwa setiap wilayah kota wajib menyediakan Ruang Terbuka Hijau (RTH) minimal sebesar 30% dari total luas wilayah kota (20% RTH publik dan 10% RTH privat).",
    question_text:
      "Jika sebuah kota metropolitan hanya memiliki RTH kurang dari 10% akibat alih fungsi lahan menjadi mal dan apartemen, dampak ekologis dan sosial yang paling langsung dirasakan warga adalah...",
    options: [
      { id: "A", text: "Meningkatnya suhu udara kota (Urban Heat Island), berkurangnya resapan air (banjir genangan), dan menurunnya ruang interaksi sosial sehat." },
      { id: "B", text: "Suhu udara kota menjadi sangat dingin seperti pegunungan tinggi." },
      { id: "C", text: "Kualitas udara kota menjadi jauh lebih bersih karena tidak ada dedaunan." },
      { id: "D", text: "Cadangan air tanah dangkal meningkat drastis di bawah gedung beton." },
    ],
    correct_option: "A",
    feedback_explanation:
      "RTH berfungsi sebagai paru-paru kota (penyerap CO₂ dan penghasil O₂), peredam suhu panas, daerah resapan air hujan, serta ruang publik bagi kesehatan mental dan sosial warga.",
  },
  {
    question_id: "GEO-ANT-C4-05",
    chapter_id: "antroposfer",
    order: 5,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/modul-citra-4-bandara.jpg",
    stimulus_text:
      "Citra 4 (Modul Ajar Penginderaan Jauh & SIG): Foto udara yang memperlihatkan jalur lurus panjang berwarna gelap dengan marka putih di tengah area terbuka hijau, terhubung dengan apron dan bangunan terminal di sisi utaranya.",
    question_text:
      "Berdasarkan interpretasi citra pada Citra 4, mengapa pembangunan fasilitas bandar udara tersebut memerlukan area terbuka luas dengan orientasi landasan pacu (runway) yang bebas hambatan bangunan tinggi?",
    options: [
      { id: "A", text: "Untuk menjamin keselamatan lepas landas dan pendaratan pesawat sesuai arah angin dominan serta memenuhi zona bebas hambatan (KKOP)." },
      { id: "B", text: "Agar landasan pacu dapat digunakan sebagai jalan tol kendaraan pribadi setiap malam." },
      { id: "C", text: "Karena pesawat hanya dapat mendarat di atas lahan persawahan basah." },
      { id: "D", text: "Agar kebisingan pesawat langsung masuk ke dalam gedung perkantoran pusat kota." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Bandar udara memiliki ciri spasial landasan pacu lurus panjang (runway) dan membutuhkan Kawasan Keselamatan Operasi Penerbangan (KKOP) yang bebas dari bangunan tinggi serta memperhatikan arah angin.",
  },
  {
    question_id: "GEO-ANT-C4-06",
    chapter_id: "antroposfer",
    order: 6,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/modul-citra-1-alun-alun.jpg",
    stimulus_text:
      "Citra 1 (Modul Ajar Penginderaan Jauh & SIG): Citra Google Earth kawasan pusat kota lama (Alun-alun dan Kauman) yang memperlihatkan lapangan terbuka hijau berbentuk persegi dengan jalur silang di tengah, dikelilingi bangunan padat berpola grid.",
    question_text:
      "Berdasarkan analisis pola keruangan kota pada Citra 1, keberadaan ruang terbuka hijau berbentuk persegi (Alun-alun) di pusat kota memiliki fungsi ekologis dan sosial berupa...",
    options: [
      { id: "A", text: "Daerah resapan air hujan, penyejuk iklim mikro kota, serta ruang publik interaksi sosial dan budaya masyarakat." },
      { id: "B", text: "Tempat pembuangan akhir sampah industri berat di pusat kota." },
      { id: "C", text: "Lahan parkir pesawat terbang komersial jarak jauh." },
      { id: "D", text: "Zona terlarang yang tidak boleh diakses oleh penduduk sekitar." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Alun-alun sebagai Ruang Terbuka Hijau (RTH) publik di pusat kota berfungsi ekologis (infiltrasi air, penyerap karbon, peredam panas) sekaligus fungsi sosial-budaya bagi warga.",
  },
  {
    question_id: "GEO-ANT-C4-07",
    chapter_id: "antroposfer",
    order: 7,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/images/peta-kepadatan-penduduk-indonesia.svg",
    stimulus_text:
      "Grafik pertambahan penduduk Indonesia (1951–2005) dalam Buku Siswa IPS Kelas X menunjukkan lonjakan populasi yang sangat cepat dari sekitar 77 juta jiwa menjadi lebih dari 219 juta jiwa, dan kini melampaui 275 juta jiwa.",
    question_text:
      "Implikasi langsung dari pertumbuhan penduduk yang cepat terhadap daya dukung lingkungan (carrying capacity) adalah...",
    options: [
      { id: "A", text: "Meningkatnya tekanan terhadap kebutuhan pangan, air bersih, energi, dan konversi lahan pertanian menjadi permukiman." },
      { id: "B", text: "Luas daratan bumi otomatis bertambah luas mengikuti jumlah penduduk." },
      { id: "C", text: "Volume sampah domestik dan limbah cair berkurang dengan sendirinya." },
      { id: "D", text: "Cadangan minyak bumi dan batu bara bertambah dua kali lipat." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Daya dukung lingkungan memiliki batas. Pertambahan penduduk meningkatkan konsumsi sumber daya alam dan mempercepat alih fungsi lahan produktif menjadi permukiman.",
  },
  {
    question_id: "GEO-ANT-C4-08",
    chapter_id: "antroposfer",
    order: 8,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/modul-citra-3-stadion.jpg",
    stimulus_text:
      "Citra 3 (Modul Ajar Penginderaan Jauh & SIG): Foto udara kawasan perkotaan yang memperlihatkan bangunan stadion olahraga berbentuk oval dengan lapangan hijau di tengahnya, dikelilingi jaringan jalan arteri dan permukiman padat.",
    question_text:
      "Berdasarkan analisis keterjangkauan (aksesibilitas) dalam tata ruang kota pada Citra 3, mengapa fasilitas publik skala besar seperti stadion selalu ditempatkan terhubung langsung dengan jaringan jalan utama?",
    options: [
      { id: "A", text: "Untuk memudahkan mobilisasi ribuan pengunjung secara cepat dan mencegah kemacetan parah di jalan lingkungan permukiman." },
      { id: "B", text: "Agar suara sorakan penonton dapat terdengar hingga ke desa sebelah." },
      { id: "C", text: "Karena rumput lapangan stadion hanya tumbuh di dekat aspal jalan raya." },
      { id: "D", text: "Supaya stadion tidak dapat diakses oleh kendaraan umum." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Fasilitas publik berkapasitas besar membutuhkan tingkat aksesibilitas tinggi (jalan arteri/kolektor) untuk mendistribusikan arus lalu lintas dan evakuasi darurat secara efisien.",
  },
  {
    question_id: "GEO-ANT-C4-09",
    chapter_id: "antroposfer",
    order: 9,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/modul-citra-6-permukiman.jpg",
    stimulus_text:
      "Citra 6 (Modul Ajar Penginderaan Jauh & SIG): Foto udara yang memperlihatkan kompleks bangunan berpola huruf U dan persegi panjang beratap genteng cokelat dengan halaman tengah (objek bertanda X) di antara permukiman dan lahan pertanian.",
    question_text:
      "Berdasarkan kunci interpretasi citra (bentuk, ukuran, pola, dan asosiasi halaman upacara) pada Citra 6, objek bertanda X tersebut paling tepat diidentifikasi sebagai...",
    options: [
      { id: "A", text: "Kompleks fasilitas pendidikan/sekolah yang berasosiasi dengan lapangan/halaman tengah serta akses jalan lingkungan." },
      { id: "B", text: "Pelabuhan peti kemas internasional di laut dalam." },
      { id: "C", text: "Kawah gunung api aktif yang mengeluarkan lava pijar." },
      { id: "D", text: "Bendungan pembangkit listrik tenaga air raksasa." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Dalam interpretasi citra penginderaan jauh, bangunan berbentuk memanjang/huruf L atau U dengan ukuran lebih besar dari rumah tinggal dan berasosiasi dengan lapangan terbuka merupakan ciri khas kompleks sekolah.",
  },
  {
    question_id: "GEO-ANT-C4-10",
    chapter_id: "antroposfer",
    order: 10,
    cognitive_level: "C4",
    stimulus_type: "image",
    stimulus_url: "/images/modul-citra-7-sucofindo.jpg",
    stimulus_text:
      "Citra 7 (Modul Ajar Penginderaan Jauh & SIG, sumber: Sucofindo): Foto udara kawasan pinggiran kota (suburban) yang memperlihatkan jalan raya arteri membelah permukiman memanjang, berbatasan langsung dengan petak persawahan hijau di kiri atas dan hutan/ruang hijau di kanan.",
    question_text:
      "Berdasarkan analisis keruangan pada Citra 7, fenomena perkembangan permukiman yang memanjang mengikuti jalur jalan raya arteri tersebut menunjukkan...",
    options: [
      { id: "A", text: "Pola permukiman linear (memanjang jalan) akibat tingginya daya tarik aksesibilitas transportasi serta proses alih fungsi lahan pertanian pinggiran kota." },
      { id: "B", text: "Pola permukiman terpusat di puncak gunung berapi aktif." },
      { id: "C", text: "Kawasan industri berat bebas penduduk di tengah samudra." },
      { id: "D", text: "Wilayah gurun pasir yang tidak memiliki jaringan jalan sama sekali." },
    ],
    correct_option: "A",
    feedback_explanation:
      "Citra 7 memperlihatkan zona transisi desa–kota (urban fringe): permukiman berkembang secara linear mengikuti jalur jalan raya karena kemudahan aksesibilitas, berdampingan dengan sisa lahan pertanian.",
  },
];
