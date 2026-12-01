export interface SubchapterArticle {
  title: string;
  titleEn: string;
  source: string;
  summary: string;
  summaryEn: string;
  url: string;
}

export const subchapterArticles: Record<string, SubchapterArticle[]> = {
  litosfer: [
    {
      title: "Struktur Lapisan Bumi & Dinamika Lempeng Tektonik",
      titleEn: "Earth's Layered Structure & Plate Tectonics",
      source: "PVMBG — Badan Geologi KESDM",
      summary:
        "Kerak samudra (SiMa, ±3,0 g/cm³) menunjam di bawah kerak benua (SiAl, ±2,7 g/cm³) pada zona subduksi, memicu pembentukan palung laut, busur vulkanik, dan gempa bumi tektonik di Indonesia.",
      summaryEn:
        "Oceanic crust (SiMa, ±3.0 g/cm³) subducts beneath continental crust (SiAl, ±2.7 g/cm³) at convergent boundaries, forming trenches, volcanic arcs, and tectonic earthquakes across Indonesia.",
      url: "https://magma.esdm.go.id/",
    },
    {
      title: "Tenaga Endogen: Vulkanisme, Lipatan & Patahan Nusantara",
      titleEn: "Endogenic Forces: Volcanism, Folding & Faulting",
      source: "BMKG — Informasi Gempabumi & Tsunami",
      summary:
        "Tekanan horizontal lambat pada batuan plastis membentuk lipatan (Pegunungan Tengger), sedangkan tekanan cepat pada batuan keras membentuk patahan aktif (Sesar Semangko & Sesar Lembang).",
      summaryEn:
        "Slow horizontal compression on ductile rock forms folds (Tengger Mountains), while rapid stress on brittle rock creates active faults (Semangko Fault & Lembang Fault).",
      url: "https://www.bmkg.go.id/gempabumi/",
    },
    {
      title: "Tenaga Eksogen, Pelapukan & Mitigasi Longsor Banaran",
      titleEn: "Exogenic Forces, Weathering & Landslide Mitigation",
      source: "BNPB — Data Informasi Bencana Indonesia",
      summary:
        "Pelapukan batuan yang diperkuat curah hujan tinggi pada lereng curam memicu gerakan massa tanah seperti longsor Desa Banaran, Ponorogo. Terasering dan vegetasi berakar dalam efektif menekan risiko.",
      summaryEn:
        "Intense rainfall saturating weathered slopes triggers mass wasting such as the Banaran landslide in Ponorogo. Terracing and deep-rooted vegetation effectively reduce slope failure risks.",
      url: "https://dibi.bnpb.go.id/",
    },
  ],
  pedosfer: [
    {
      title: "Profil Horizon Tanah & Faktor Pembentuk Tanah (Jenny)",
      titleEn: "Soil Horizon Profile & Soil-Forming Factors",
      source: "Balai Besar Litbang Sumberdaya Lahan Pertanian",
      summary:
        "Tanah tersusun atas Horizon O, A, B, C, dan R yang terbentuk oleh interaksi bahan induk, iklim, organisme, topografi, dan waktu. Horizon O dan A menyimpan humus paling vital bagi tanaman.",
      summaryEn:
        "Soil consists of Horizons O, A, B, C, and R shaped by parent material, climate, organisms, relief, and time. Horizons O and A hold the organic humus essential for plant growth.",
      url: "https://bbsdlp.litbang.pertanian.go.id/",
    },
    {
      title: "Persebaran Tanah Vulkanik, Aluvial & Gambut Indonesia",
      titleEn: "Distribution of Volcanic, Alluvial & Peat Soils",
      source: "Kementerian Pertanian RI",
      summary:
        "Tanah vulkanik (Andosol) di Jawa kaya mineral primer dari abu letusan gunung api, tanah aluvial subur di dataran banjir sungai, sedangkan tanah gambut (Organosol) di Sumatra–Kalimantan bersifat masam.",
      summaryEn:
        "Volcanic soils (Andosols) in Java are rich in primary minerals, alluvial soils thrive along river floodplains, while peat soils (Histosols) in Sumatra and Kalimantan are acidic and carbon-rich.",
      url: "https://www.pertanian.go.id/",
    },
    {
      title: "Konservasi Lahan Kritis & Pencegahan Degradasi Tanah",
      titleEn: "Critical Land Conservation & Degradation Control",
      source: "KLHK — Direktorat Jenderal PDASHL",
      summary:
        "Erosi lembar dan pengeringan gambut berlebihan menurunkan daya dukung lahan. Metode mekanik (terasering, biopori) dan vegetatif (rumput vetiver, reboisasi) menjaga kelestarian tanah.",
      summaryEn:
        "Sheet erosion and excessive peat drainage degrade land capacity. Mechanical methods (terracing, biopores) and vegetative practices (vetiver grass, reforestation) preserve soil health.",
      url: "https://www.menlhk.go.id/",
    },
  ],
  atmosfer: [
    {
      title: "Lapisan Vertikal Atmosfer & Fungsi Ozon Stratosfer",
      titleEn: "Vertical Atmospheric Layers & Stratospheric Ozone",
      source: "BMKG — Meteorologi & Klimatologi",
      summary:
        "Cuaca dan awan hujan terjadi di Troposfer (0–12 km), sedangkan lapisan ozon (O₃) di Stratosfer menyerap radiasi UV berbahaya dan memicu inversi suhu seiring ketinggian.",
      summaryEn:
        "Weather and rain clouds form in the Troposphere (0–12 km), while the ozone layer (O₃) in the Stratosphere absorbs harmful UV radiation and causes temperature inversion with altitude.",
      url: "https://www.bmkg.go.id/",
    },
    {
      title: "Angin Muson Barat–Timur & Prakiraan Kemarau Jawa Timur",
      titleEn: "West–East Monsoons & East Java Dry Season Forecast",
      source: "Stasiun Klimatologi Malang — BMKG",
      summary:
        "Angin Muson Barat (Okt–Apr) membawa uap air dari Asia/Samudra Hindia memicu musim hujan, sedangkan Muson Timur (Apr–Okt) membawa udara kering dari Australia dengan puncak kemarau sekitar Agustus.",
      summaryEn:
        "The West Monsoon (Oct–Apr) brings moist air triggering the rainy season, while the East Monsoon (Apr–Oct) carries dry air from Australia, peaking around August in East Java.",
      url: "https://www.bmkg.go.id/iklim/",
    },
    {
      title: "Perubahan Iklim Global & Fenomena Urban Heat Island",
      titleEn: "Global Climate Change & Urban Heat Island",
      source: "United Nations — Climate Action",
      summary:
        "Perubahan iklim mengacu pada pergeseran jangka panjang suhu dan pola cuaca akibat aktivitas manusia, terutama pembakaran bahan bakar fosil, yang diperparah efek pulau bahang perkotaan.",
      summaryEn:
        "Climate change refers to long-term shifts in temperatures and weather patterns driven mainly by human activities such as burning fossil fuels, amplified locally by Urban Heat Islands.",
      url: "https://www.un.org/en/climatechange",
    },
  ],
  hidrosfer: [
    {
      title: "Siklus Hidrologi & Pengelolaan Daerah Aliran Sungai (DAS)",
      titleEn: "Hydrological Cycle & Watershed (DAS) Management",
      source: "Kementerian PUPR — Ditjen Sumber Daya Air",
      summary:
        "Kerusakan tutupan hutan di hulu DAS mempercepat aliran permukaan (run-off) dan memicu banjir di hilir, seperti kasus Sungai Ciliwung–Krukut di koridor Bogor–Jakarta.",
      summaryEn:
        "Deforestation in upper watersheds accelerates surface run-off and triggers downstream flooding, as seen along the Ciliwung–Krukut corridor from Bogor to Jakarta.",
      url: "https://sda.pu.go.id/",
    },
    {
      title: "Klasifikasi Perairan Darat: Danau, Rawa & Air Tanah",
      titleEn: "Inland Waters Classification: Lakes, Swamps & Groundwater",
      source: "BRIN — Pusat Riset Limnologi dan Sumber Daya Air",
      summary:
        "Indonesia memiliki danau tektonik, vulkanik (Kelimutu), dan tekto-vulkanik (Toba). Pengambilan air tanah pesisir berlebihan memicu penurunan muka tanah dan intrusi air laut.",
      summaryEn:
        "Indonesia hosts tectonic, volcanic (Kelimutu), and volcano-tectonic (Toba) lakes. Excessive coastal groundwater extraction causes land subsidence and saltwater intrusion.",
      url: "https://www.brin.go.id/",
    },
    {
      title: "Wilayah Ruang Laut Indonesia & Hukum Laut UNCLOS 1982",
      titleEn: "Indonesian Maritime Zones & UNCLOS 1982",
      source: "BIG & Pushidros TNI AL",
      summary:
        "Ruang laut Indonesia terbagi atas Laut Teritorial (12 mil), Zona Tambahan (24 mil), Zona Ekonomi Eksklusif / ZEE (200 mil), serta Landas Kontinen sebagai wujud negara kepulauan.",
      summaryEn:
        "Indonesia's maritime territory comprises the Territorial Sea (12 nm), Contiguous Zone (24 nm), Exclusive Economic Zone / EEZ (200 nm), and Continental Shelf under UNCLOS 1982.",
      url: "https://www.big.go.id/",
    },
  ],
  biosfer: [
    {
      title: "Biogeografi Nusantara: Garis Wallace & Garis Weber",
      titleEn: "Archipelago Biogeography: Wallace & Weber Lines",
      source: "LIPI / BRIN — Biosistematika Fauna",
      summary:
        "Garis Wallace dan Weber membagi fauna Indonesia menjadi tipe Asiatis (Paparan Sunda), Peralihan/Wallacea (endemik Sulawesi), dan Australis (Paparan Sahul).",
      summaryEn:
        "The Wallace and Weber lines divide Indonesian fauna into Asiatis (Sundaland), Transitional/Wallacea (endemic Sulawesi), and Australis (Sahul Shelf) zones.",
      url: "https://www.brin.go.id/",
    },
    {
      title: "Zonasi Vegetasi Ketinggian Junghuhn & Bioma Tropis",
      titleEn: "Junghuhn Altitudinal Vegetation Zones & Tropical Biomes",
      source: "KLHK — Konservasi Sumber Daya Alam & Ekosistem",
      summary:
        "Ketinggian tempat menentukan suhu dan jenis tanaman budidaya (Zona Panas, Sedang, Sejuk, Dingin), sementara curah hujan membedakan Hutan Hujan Tropis hingga Sabana di NTT.",
      summaryEn:
        "Elevation governs temperature and crop suitability (Hot, Temperate, Cool, Cold zones), while rainfall gradients shape Tropical Rainforests to Savannas in East Nusa Tenggara.",
      url: "https://ksdae.menlhk.go.id/",
    },
    {
      title: "Rehabilitasi Mangrove Desa Lalombi & Konservasi In-Situ",
      titleEn: "Mangrove Rehabilitation in Lalombi & In-Situ Conservation",
      source: "Jurnal GeoTadulako & Taman Nasional Indonesia",
      summary:
        "Alih fungsi mangrove di Desa Lalombi, Donggala (71 ha menjadi 30 ha) meningkatkan risiko abrasi. Pelestarian mangrove dan konservasi in-situ menjaga keanekaragaman hayati pesisir.",
      summaryEn:
        "Mangrove conversion in Lalombi Village, Donggala (from 71 ha to 30 ha) heightens coastal abrasion. Mangrove restoration and in-situ conservation protect coastal biodiversity.",
      url: "https://www.menlhk.go.id/",
    },
  ],
  antroposfer: [
    {
      title: "Dinamika Kependudukan, Bonus Demografi & Ketimpangan Jawa",
      titleEn: "Population Dynamics, Demographic Bonus & Java Concentration",
      source: "BPS — Statistik Kependudukan Indonesia",
      summary:
        "Lebih dari 56% penduduk Indonesia tinggal di Pulau Jawa. Pemanfaatan Bonus Demografi menuntut peningkatan kualitas pendidikan vokasi, kesehatan, dan lapangan kerja produktif.",
      summaryEn:
        "Over 56% of Indonesia's population lives on Java. Harnessing the Demographic Bonus requires investments in vocational education, healthcare, and productive job creation.",
      url: "https://www.bps.go.id/",
    },
    {
      title: "Interpretasi Citra Penginderaan Jauh & Tata Ruang Kota",
      titleEn: "Remote Sensing Image Interpretation & Urban Spatial Planning",
      source: "Modul Ajar Geografi Fase E — SMAN 1 Mejayan",
      summary:
        "Unsur interpretasi citra (bentuk, ukuran, pola, situs, asosiasi) membantu mengidentifikasi pelabuhan, bandara, stadion, sekolah, dan pola permukiman linear di pinggiran kota.",
      summaryEn:
        "Image interpretation keys (shape, size, pattern, site, association) help identify ports, airports, stadiums, schools, and linear settlement patterns along urban fringes.",
      url: "https://www.big.go.id/",
    },
    {
      title: "Aglomerasi Industri Rungkut (SIER) & Wajib RTH 30%",
      titleEn: "Rungkut Industrial Agglomeration (SIER) & 30% Green Space",
      source: "UU No. 26 Tahun 2007 tentang Penataan Ruang",
      summary:
        "Aglomerasi industri di kawasan terencana menekan biaya logistik dan memudahkan pengelolaan limbah, sementara UU No. 26/2007 mewajibkan 30% Ruang Terbuka Hijau (RTH) di wilayah kota.",
      summaryEn:
        "Industrial agglomeration in planned estates reduces logistics costs and centralizes waste treatment, while Law No. 26/2007 mandates 30% Urban Green Open Space (RTH).",
      url: "https://www.atrbpn.go.id/",
    },
  ],
};
