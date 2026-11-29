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
  // ================= LITOSFER =================
  {
    question_id: "GEO-LIT-C4-01",
    chapter_id: "litosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/assets/images/stimulus/stimulus_lempeng_dunia.png",
    stimulus_text:
      "Peta tektonik menunjukkan batas lempeng konvergen di mana lempeng samudera Indo-Australia menunjam ke bawah lempeng benua Eurasia di palung selatan Pulau Jawa dengan kecepatan pergerakan sekitar 6–7 cm per tahun.",
    question_text:
      "Berdasarkan analisis mekanisme penunjaman lempeng tektonik tersebut, bagaimanakah keterkaitannya dengan karakteristik kegempaan dan morfologi vulkanik di kawasan selatan Jawa Timur?",
    options: [
      {
        id: "A",
        text: "Terbentuknya pegunungan lipatan non-vulkanik akibat tumbukan dua lempeng benua yang memiliki kerapatan massa sama.",
      },
      {
        id: "B",
        text: "Pemekaran kerak dasar samudera yang hanya menghasilkan gempa bumi dangkal berkekuatan rendah tanpa aktivitas magma.",
      },
      {
        id: "C",
        text: "Pelelehan parsial kerak samudera di zona subduksi membentuk kantong magma andesitik yang memicu deretan busur gunung api aktif (volcanic arc) dan gempa berkekuatan tinggi.",
      },
      {
        id: "D",
        text: "Penurunan muka air laut global akibat pengangkatan lempeng benua secara eustatik di sepanjang pantai selatan.",
      },
    ],
    correct_option: "C",
    feedback_explanation:
      "Penunjaman lempeng samudera berkepadatan tinggi ke bawah lempeng benua menyebabkan dehidrasi dan pelelehan parsial batuan mantel di kedalaman 100-200 km, menghasilkan magma andesitik yang naik membentuk rangkaian gunung api (Ring of Fire) dan zona seismik gempa megathrust/intra-slab.",
  },
  {
    question_id: "GEO-LIT-C4-02",
    chapter_id: "litosfer",
    order: 2,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/assets/images/stimulus/stimulus_zonasi_vulkanik.png",
    stimulus_text:
      "Kompleks bangunan SMA Negeri 1 Mejayan terletak di dataran aluvial dekat koridor lembah aliran sungai yang berhulu di lereng vulkanik Gunung Wilis. Saat gempa tektonik darat terjadi pada kedalaman hiposentrum 10 km di zona sesar lokal, guncangan terasa kuat di area sekolah.",
    question_text:
      "Rekomendasi mitigasi struktural dan tata ruang paling analitis untuk meningkatkan resiliensi lingkungan sekolah terhadap bahaya seismik lokal adalah:",
    options: [
      {
        id: "A",
        text: "Membangun dinding penahan batu kali setinggi 5 meter di sekeliling ruang kelas tanpa tulangan beton bertulang.",
      },
      {
        id: "B",
        text: "Merancang penguatan perkuatan pondasi fleksibel berbasis isolasi seismik (base isolation) pada gedung bertingkat serta menetapkan jalur evakuasi bebas rintangan menuju lapangan terbuka.",
      },
      {
        id: "C",
        text: "Menghentikan seluruh aktivitas belajar mengajar permanen dan memindahkan sekolah ke luar pulau Jawa.",
      },
      {
        id: "D",
        text: "Menimbun sungai di dekat sekolah untuk memperluas ruang terbuka bagi area parkir kendaraan darurat.",
      },
    ],
    correct_option: "B",
    feedback_explanation:
      "Mitigasi struktural terhadap bahaya gempa bumi pada dataran aluvial lunak menuntut penguatan rekayasa teknik pondasi berdaya lentur/tahan gempa serta penataan alur evakuasi horisontal ke area terbuka yang aman dari risiko reruntuhan fasad bangunan.",
  },

  // ================= PEDOSFER =================
  {
    question_id: "GEO-PED-C4-01",
    chapter_id: "pedosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "diagram",
    stimulus_url: "/images/feature-pembelajaran-portrait-rounded.webp",
    stimulus_text:
      "Data profil tanah pada lereng atas menunjukkan Horizon A telah tererosi parah sehingga tersisa setebal 3 cm, sementara pada lereng bawah yang menerapkan terasering bangku, Horizon A mencapai ketebalan 28 cm dengan kandungan bahan organik 4,8%.",
    question_text:
      "Berdasarkan fenomena perbedaan ketebalan horizon tersebut, kesimpulan geomorfologis dan konservasi apakah yang paling tepat?",
    options: [
      {
        id: "A",
        text: "Kecepatan erosi lembar (sheet erosion) di lereng atas jauh melampaui laju pedogenesis alami akibat ketiadaan penghambat laju aliran permukaan (runoff).",
      },
      {
        id: "B",
        text: "Tanah di lereng atas secara alami tidak pernah membentuk horizon organik karena proses pelapukan kimiawi tidak terjadi.",
      },
      {
        id: "C",
        text: "Terasering di lereng bawah mempercepat pencucian mineral kalsium dan magnesium sehingga tanah menjadi tandus.",
      },
      {
        id: "D",
        text: "Penggunaan pupuk anorganik di lereng atas memicu pengangkatan batuan induk (Horizon R) ke permukaan tanah secara cepat.",
      },
    ],
    correct_option: "A",
    feedback_explanation:
      "Lereng curam tanpa rekayasa terasering memiliki energi kinetik aliran permukaan yang tinggi, mengikis lapisan humus subur (Horizon A) lebih cepat dibandingkan laju pembentukan tanah baru, membuktikan efektivitas terasering dalam menahan laju erosi tanah.",
  },

  // ================= ATMOSFER =================
  {
    question_id: "GEO-ATM-C4-01",
    chapter_id: "atmosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/hero-earth-nusantara.webp",
    stimulus_text:
      "Pada bulan Desember hingga Februari, posisi semu matahari berada di Belahan Bumi Selatan (BBS). Hal ini menyebabkan terbentuknya pusat tekanan udara minimum di Australia dan tekanan maksimum di Asia.",
    question_text:
      "Analisislah pengaruh dinamika tekanan udara tersebut terhadap pola angin dan distribusi curah hujan di wilayah Madiun dan Jawa Timur!",
    options: [
      {
        id: "A",
        text: "Bertiup angin muson timur yang kering dari gurun Australia sehingga memicu kemarau berkepanjangan.",
      },
      {
        id: "B",
        text: "Bertiup angin muson barat yang sarat uap air dari Samudra Hindia dan Laut Natuna, mengakibatkan puncak musim penghujan dan peningkatan potensi banjir luapan.",
      },
      {
        id: "C",
        text: "Terjadinya fenomena angin fohn panas yang mengeringkan tanaman padi petani di Caruban.",
      },
      {
        id: "D",
        text: "Penurunan suhu udara ekstrem hingga di bawah 0°C dan terjadinya badai salju di dataran rendah Madiun.",
      },
    ],
    correct_option: "B",
    feedback_explanation:
      "Pergerakan massa udara dari kawasan bertekanan tinggi di Benua Asia menuju tekanan rendah di Benua Australia (Angin Muson Barat) melewati perairan hangat tropis yang luas, membawa kelembapan tinggi dan memicu presipitasi lebat di wilayah Jawa.",
  },

  // ================= HIDROSFER =================
  {
    question_id: "GEO-HID-C4-01",
    chapter_id: "hidrosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/assets/images/stimulus/stimulus_das_madiun.png",
    stimulus_text:
      "Debit puncak Sungai Bengawan Madiun saat musim hujan meningkat 320% dibanding musim kemarau, dan waktu konsentrasi banjir bandang memendek dari 14 jam menjadi hanya 5 jam setelah hujan lebat di hulu Gunung Wilis.",
    question_text:
      "Faktor geomorfologis dan tata guna lahan manakah yang paling dominan memicu percepatan waktu konsentrasi limpasan banjir tersebut?",
    options: [
      {
        id: "A",
        text: "Perluasan hutan lindung primer di zona tangkapan air hulu pegunungan.",
      },
      {
        id: "B",
        text: "Tingginya koefisien limpasan (runoff) akibat berkurangnya tutupan vegetasi hutan di hulu dan meningkatnya pendangkalan alur sungai oleh sedimentasi.",
      },
      {
        id: "C",
        text: "Pelebaran kelokan (meander) sungai secara alami di bagian hilir Caruban.",
      },
      {
        id: "D",
        text: "Pembangunan bendung gerak pengatur debit di muara sungai Bengawan Solo.",
      },
    ],
    correct_option: "B",
    feedback_explanation:
      "Hilangnya tutupan tajuk pohon di daerah hulu menurunkan kapasitas infiltrasi air tanah dan memperbesar koefisien limpasan air permukaan secara drastis, sehingga volume air hujan langsung terkonsentrasi ke badan sungai utama dalam waktu yang sangat singkat.",
  },

  // ================= BIOSFER =================
  {
    question_id: "GEO-BIO-C4-01",
    chapter_id: "biosfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "map",
    stimulus_url: "/images/feature-umum-portrait-clean.webp",
    stimulus_text:
      "Peta biogeografi Alfred Russel Wallace dan Max Weber menunjukkan batas pemisah fauna di kepulauan Indonesia. Pulau Sulawesi yang berada di antara kedua garis memiliki keunikan satwa anoa dan babirusa yang tidak ditemukan di Jawa maupun Papua.",
    question_text:
      "Berdasarkan kajian sejarah geologi lempeng dan biogeografi, faktor apakah yang menyebabkan tingginya tingkat endemisitas fauna di zona peralihan (Wallacea) tersebut?",
    options: [
      {
        id: "A",
        text: "Kepulauan Sulawesi pernah menyatu secara daratan utuh dengan Benua Australia pada zaman Glasial Pleistosen.",
      },
      {
        id: "B",
        text: "Kawasan Wallacea merupakan kepulauan terisolasi oleh palung laut dalam yang tidak pernah tersambung daratan dengan Dangkalan Sunda maupun Dangkalan Sahul, memicu spesiasi evolutif unik.",
      },
      {
        id: "C",
        text: "Adanya introduksi satwa liar peliharaan pedagang rempah-rempah Portugis pada abad ke-16.",
      },
      {
        id: "D",
        text: "Curah hujan di Sulawesi berfluktuasi ekstrem hingga satwa bermigrasi terbang melintasi samudra.",
      },
    ],
    correct_option: "B",
    feedback_explanation:
      "Kawasan Wallacea dikelilingi oleh perairan laut dalam yang bertindak sebagai penghalang fisik (geographical barrier) abadi, sehingga satwa yang mendiami pulau-pulau tersebut mengalami isolasi reproduksi dan proses radiasi adaptif membentuk spesies endemik khas.",
  },

  // ================= ANTROPOSFER =================
  {
    question_id: "GEO-ANT-C4-01",
    chapter_id: "antroposfer",
    order: 1,
    cognitive_level: "C4",
    stimulus_type: "case_study",
    stimulus_url: "/assets/images/stimulus/stimulus_satelit_tekstur.png",
    stimulus_text:
      "Hasil interpretasi citra satelit multitemporal di koridor Mejayan-Caruban selama 10 tahun terakhir menunjukkan penyusutan luasan lahan pertanian beririgasi teknis sebesar 24% yang terkonversi menjadi ruko, gudang logistik, dan kompleks perumahan baru.",
    question_text:
      "Analisislah dampak sosio-spasial jangka panjang dari fenomena alih fungsi lahan tersebut terhadap daya dukung lingkungan dan ketahanan pangan daerah!",
    options: [
      {
        id: "A",
        text: "Meningkatnya luas resapan air tanah dan penurunan suhu mikro kawasan perkotaan Caruban.",
      },
      {
        id: "B",
        text: "Terjadinya kerentanan ketersediaan surplus beras lokal, meningkatnya koefisien debit limpasan banjir lokal saat hujan deras, dan pergeseran mata pencaharian petani menjadi buruh non-formal.",
      },
      {
        id: "C",
        text: "Terbentuknya zonasi industri hijau yang ramah lingkungan secara mandiri tanpa regulasi pemerintah.",
      },
      {
        id: "D",
        text: "Penurunan kepadatan penduduk secara signifikan akibat migrasi massal warga Mejayan ke desa terpencil.",
      },
    ],
    correct_option: "B",
    feedback_explanation:
      "Konversi sawah produktif menjadi lahan terbangun kedap air (impervious surfaces) memicu dua ancaman simultan: penurunan produksi komoditas pangan pokok regional serta lonjakan volume limpasan permukaan yang memperparah genangan air di kawasan permukiman.",
  },
];
