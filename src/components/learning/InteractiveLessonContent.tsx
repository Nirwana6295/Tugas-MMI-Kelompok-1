"use client";

import React, { useState } from "react";
import {
  Layers,
  Flame,
  Shield,
  Compass,
  Thermometer,
  Ruler,
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Info,
  Sparkles,
  Zap,
} from "lucide-react";

interface InteractiveLessonContentProps {
  subMaterialId: string;
  subMaterialSlug: string;
  chapterSlug: string;
  themeColor: string;
  contentMarkdown: string;
}

// Data model for Earth's Internal Layers
interface EarthLayer {
  id: string;
  name: string;
  latinName: string;
  depth: string;
  temperature: string;
  density: string;
  composition: string;
  state: string;
  color: string;
  description: string;
  keyPoints: string[];
}

const earthLayers: EarthLayer[] = [
  {
    id: "crust",
    name: "Kerak Bumi",
    latinName: "Crust",
    depth: "5 – 70 km",
    temperature: "Hingga 870°C",
    density: "2.7 – 3.0 g/cm³",
    composition: "Granit (SiAl) & Basalt (SiMa)",
    state: "Padat & Rapuh (Rigid)",
    color: "#38BDF8",
    description:
      "Lapisan terluar dan paling tipis tempat seluruh kehidupan biosfer berada. Terbagi menjadi Kerak Benua (tebal 30-70 km, kaya silisium-aluminium) dan Kerak Samudra (tebal 5-10 km, kaya silisium-magnesium).",
    keyPoints: [
      "Kerak Benua: Densitas lebih ringan (±2.7 g/cm³), didominasi batuan granit tertua.",
      "Kerak Samudra: Densitas lebih padat (±3.0 g/cm³), didominasi batuan basalt dasar laut.",
      "Batas Moho (Mohorovičić Discontinuity): Zona transisi pembatas antara kerak dengan mantel atas.",
    ],
  },
  {
    id: "mantle",
    name: "Mantel Bumi",
    latinName: "Mantle & Astenosfer",
    depth: "70 – 2.900 km",
    temperature: "1.000°C – 3.000°C",
    density: "3.4 – 5.6 g/cm³",
    composition: "Peridotit, Besi & Magnesium",
    state: "Semi-cair / Plastis (Viscous)",
    color: "#F59E0B",
    description:
      "Lapisan terbesar mencakup 84% volume bumi. Bagian atasnya (astenosfer) bersifat plastis dan mengalami arus konveksi termal konstan yang menjadi motor penggerak pergeseran lempeng tektonik.",
    keyPoints: [
      "Astenosfer: Lapisan plastis pelumas tempat lempeng litosfer terapung dan bergerak.",
      "Arus Konveksi Mantel: Perpindahan panas dari inti bumi yang mendorong pemekaran samudra dan subduksi.",
      "Batas Gutenberg: Diskontinuitas seismik pada kedalaman 2.900 km pembatas mantel dan inti luar.",
    ],
  },
  {
    id: "outer-core",
    name: "Inti Luar",
    latinName: "Outer Core",
    depth: "2.900 – 5.150 km",
    temperature: "4.000°C – 5.000°C",
    density: "9.9 – 12.2 g/cm³",
    composition: "Besi (Fe) & Nikel (Ni) Cair",
    state: "Cair Pekat (Liquid Metal)",
    color: "#EF4444",
    description:
      "Lapisan logam cair bersuhu ekstrem. Aliran turbulen besi cair di sini bekerja layaknya dinamo raksasa yang membangkitkan medan magnet bumi (magnetosfer) penangkal radiasi kosmik matahari.",
    keyPoints: [
      "Efek Dinamo Geodinamik: Menghasilkan medan pelindung geomagnetik bumi.",
      "Zona Bayangan Gelombang-S (S-Wave Shadow Zone): Gelombang seismik sekunder (S) tidak dapat menembus inti cair ini.",
      "Batas Lehmann: Batas diskontinuitas transisi antara inti luar cair dan inti dalam padat.",
    ],
  },
  {
    id: "inner-core",
    name: "Inti Dalam",
    latinName: "Inner Core",
    depth: "5.150 – 6.371 km",
    temperature: "5.500°C – 6.000°C",
    density: "12.8 – 13.1 g/cm³",
    composition: "Paduan Besi murni & Nikel",
    state: "Padat Kristalin (Solid Crystal)",
    color: "#FBBF24",
    description:
      "Pusat terdalam bumi dengan suhu setara permukaan matahari (6.000°C). Meskipun suhunya amat tinggi, tekanan gravitasi ekstrem (3.6 juta atmosfer) memadatkannya menjadi bola kristal padat.",
    keyPoints: [
      "Tekanan Kompresi Ekstrem: Mencapai 360 GPa (3.6 juta kali tekanan atmosfer di permukaan laut).",
      "Perambatan Gelombang-P: Gelombang seismik primer (P) berakselerasi cepat melalui inti padat ini.",
      "Jari-jari Inti: Berdiameter sekitar 2.440 km, berukuran sedikit lebih kecil daripada bulan.",
    ],
  },
];

export function InteractiveLessonContent({
  subMaterialId,
  subMaterialSlug,
  chapterSlug,
  themeColor,
  contentMarkdown,
}: InteractiveLessonContentProps) {
  const [selectedLayerId, setSelectedLayerId] = useState<string>("crust");
  const selectedLayer = earthLayers.find((l) => l.id === selectedLayerId) || earthLayers[0];

  // Detect specific modules for interactive components
  const isEarthStructure =
    subMaterialSlug.includes("struktur") ||
    subMaterialSlug.includes("lit-01") ||
    subMaterialId.includes("sub-1-1");

  const isTectonics =
    subMaterialSlug.includes("tenaga") ||
    subMaterialSlug.includes("endogen") ||
    subMaterialSlug.includes("lit-02") ||
    subMaterialId.includes("sub-1-2");

  const isDisasterMitigation =
    subMaterialSlug.includes("mitigasi") ||
    subMaterialSlug.includes("lit-03") ||
    subMaterialId.includes("sub-1-3");

  return (
    <div className="space-y-8">
      {/* ============================================================== */}
      {/* 1. SPECIALIZED INTERACTIVE UI: EARTH'S INTERNAL LAYERS */}
      {/* ============================================================== */}
      {isEarthStructure && (
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
            <div>
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Infografis Geologis Interaktif
              </span>
              <h3 className="text-xl font-extrabold text-white mt-0.5">
                4 Lapisan Konsentris Internal Bumi
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              Kedalaman: 0 s/d 6.371 km
            </span>
          </div>

          {/* Interactive Split View: SVG Diagram (Left) + Detail Card (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#031122] p-5 sm:p-7 rounded-3xl border border-cyan-500/30 shadow-2xl">
            {/* Left: Interactive SVG Cutaway Diagram */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              <p className="text-xs text-slate-400 mb-2 font-medium text-center">
                Klik salah satu lapisan pada diagram untuk melihat data fisika:
              </p>

              <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
                <svg
                  viewBox="0 0 300 300"
                  className="w-full h-full drop-shadow-[0_0_25px_rgba(0,210,238,0.2)]"
                >
                  <defs>
                    <radialGradient id="grad-inner" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFFBEB" />
                      <stop offset="100%" stopColor="#F59E0B" />
                    </radialGradient>
                    <radialGradient id="grad-outer" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#F87171" />
                      <stop offset="100%" stopColor="#DC2626" />
                    </radialGradient>
                    <radialGradient id="grad-mantle" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FBBF24" />
                      <stop offset="100%" stopColor="#D97706" />
                    </radialGradient>
                    <radialGradient id="grad-crust" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#0284C7" />
                    </radialGradient>
                  </defs>

                  {/* Layer 1: Crust Outer Ring */}
                  <circle
                    cx="150"
                    cy="150"
                    r="140"
                    fill="url(#grad-crust)"
                    stroke={selectedLayerId === "crust" ? "#FFFFFF" : "#0284C7"}
                    strokeWidth={selectedLayerId === "crust" ? "4" : "1.5"}
                    className="cursor-pointer transition-all duration-300 hover:opacity-90"
                    onClick={() => setSelectedLayerId("crust")}
                  />

                  {/* Layer 2: Mantle */}
                  <circle
                    cx="150"
                    cy="150"
                    r="125"
                    fill="url(#grad-mantle)"
                    stroke={selectedLayerId === "mantle" ? "#FFFFFF" : "#B45309"}
                    strokeWidth={selectedLayerId === "mantle" ? "4" : "1.5"}
                    className="cursor-pointer transition-all duration-300 hover:opacity-90"
                    onClick={() => setSelectedLayerId("mantle")}
                  />

                  {/* Layer 3: Outer Core */}
                  <circle
                    cx="150"
                    cy="150"
                    r="75"
                    fill="url(#grad-outer)"
                    stroke={selectedLayerId === "outer-core" ? "#FFFFFF" : "#991B1B"}
                    strokeWidth={selectedLayerId === "outer-core" ? "4" : "1.5"}
                    className="cursor-pointer transition-all duration-300 hover:opacity-90"
                    onClick={() => setSelectedLayerId("outer-core")}
                  />

                  {/* Layer 4: Inner Core */}
                  <circle
                    cx="150"
                    cy="150"
                    r="35"
                    fill="url(#grad-inner)"
                    stroke={selectedLayerId === "inner-core" ? "#FFFFFF" : "#F59E0B"}
                    strokeWidth={selectedLayerId === "inner-core" ? "4" : "1.5"}
                    className="cursor-pointer transition-all duration-300 hover:opacity-90"
                    onClick={() => setSelectedLayerId("inner-core")}
                  />

                  {/* Cutaway Slice Line for Depth Reference */}
                  <line
                    x1="150"
                    y1="150"
                    x2="290"
                    y2="150"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeDasharray="4,4"
                  />
                  <circle cx="150" cy="150" r="3" fill="#FFFFFF" />
                  <text
                    x="210"
                    y="142"
                    fill="#FFFFFF"
                    fontSize="9"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    r = 6.371 km
                  </text>
                </svg>

                {/* Floating Indicator */}
                <div className="absolute bottom-1 bg-[#010B14]/90 px-3 py-1 rounded-full border border-cyan-500/40 text-[10px] font-mono text-cyan-300">
                  Terpilih: <strong className="text-white">{selectedLayer.name}</strong>
                </div>
              </div>

              {/* Layer Selection Pill Buttons */}
              <div className="grid grid-cols-2 gap-2 mt-4 w-full max-w-xs">
                {earthLayers.map((layer) => (
                  <button
                    key={layer.id}
                    onClick={() => setSelectedLayerId(layer.id)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all text-left flex items-center gap-1.5 ${
                      selectedLayerId === layer.id
                        ? "bg-white/15 text-white border-white shadow-sm"
                        : "bg-[#05182C] text-slate-300 border-slate-700/60 hover:border-cyan-500/40"
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: layer.color }}
                    />
                    <span className="truncate">{layer.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Detailed Scientific Parameters Card */}
            <div className="lg:col-span-7 bg-[#05182C] rounded-2xl p-6 border border-cyan-500/20 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${selectedLayer.color}25`,
                      color: selectedLayer.color,
                      border: `1px solid ${selectedLayer.color}55`,
                    }}
                  >
                    {selectedLayer.latinName}
                  </span>
                  <h4 className="text-2xl font-black text-white mt-1">
                    {selectedLayer.name}
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Keadaan Fisik:</span>
                  <span className="text-xs font-bold text-cyan-300 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                    {selectedLayer.state}
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {selectedLayer.description}
              </p>

              {/* 4 Quantitative Metric Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                <div className="bg-[#020B14] p-3 rounded-xl border border-white/10">
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Ruler className="w-3 h-3 text-cyan-400" />
                    Kedalaman
                  </span>
                  <p className="text-xs font-extrabold text-white mt-0.5">
                    {selectedLayer.depth}
                  </p>
                </div>

                <div className="bg-[#020B14] p-3 rounded-xl border border-white/10">
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Thermometer className="w-3 h-3 text-amber-400" />
                    Suhu
                  </span>
                  <p className="text-xs font-extrabold text-amber-300 mt-0.5">
                    {selectedLayer.temperature}
                  </p>
                </div>

                <div className="bg-[#020B14] p-3 rounded-xl border border-white/10">
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Activity className="w-3 h-3 text-emerald-400" />
                    Massa Jenis
                  </span>
                  <p className="text-xs font-extrabold text-emerald-300 mt-0.5">
                    {selectedLayer.density}
                  </p>
                </div>

                <div className="bg-[#020B14] p-3 rounded-xl border border-white/10">
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Layers className="w-3 h-3 text-purple-400" />
                    Unsur Pokok
                  </span>
                  <p className="text-[11px] font-bold text-purple-300 mt-0.5 truncate">
                    {selectedLayer.composition}
                  </p>
                </div>
              </div>

              {/* Key Bullet Insights */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <p className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                  Karakteristik Kunci & Perilaku Seismik:
                </p>
                <div className="space-y-1.5">
                  {selectedLayer.keyPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-slate-300"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                        style={{ backgroundColor: selectedLayer.color }}
                      />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 2. SPECIALIZED INTERACTIVE UI: TENAGA ENDOGEN & EKSOGEN */}
      {/* ============================================================== */}
      {isTectonics && (
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
            <div>
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" />
                Dinamika Pembentukan Morfologi
              </span>
              <h3 className="text-xl font-extrabold text-white mt-0.5">
                Komparasi Tenaga Endogen vs Eksogen Madiun
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Endogen Card */}
            <div className="bg-[#05182C] p-6 rounded-2xl border border-red-500/30 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-red-400 bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/30 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  TENAGA ENDOGEN (DARI DALAM)
                </span>
                <span className="text-[10px] text-slate-400 font-mono">Konstruksi Relief</span>
              </div>
              <h4 className="text-base font-bold text-white">
                Membangun Pegunungan, Lipatan, dan Jalur Sesar
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Energi termal dari mantel bumi yang menghasilkan deformasi tektonisme, erupsi vulkanik busur Jawa, dan gempa bumi seisme.
              </p>
              <div className="space-y-2 pt-2 border-t border-white/10 text-xs text-slate-300">
                <div className="p-2.5 rounded-xl bg-[#020B14] border border-white/10">
                  <strong className="text-white">1. Tektonisme:</strong> Subduksi lempeng Indo-Australia menunjam ke bawah Eurasia di selatan Jawa.
                </div>
                <div className="p-2.5 rounded-xl bg-[#020B14] border border-white/10">
                  <strong className="text-white">2. Vulkanisme:</strong> Lahirnya kompleks stratovolcano Gunung Wilis (2.563 mdpl).
                </div>
                <div className="p-2.5 rounded-xl bg-[#020B14] border border-white/10">
                  <strong className="text-white">3. Seisme:</strong> Pelepasan gelombang gempa di sepanjang patahan lokal Madiun.
                </div>
              </div>
            </div>

            {/* Eksogen Card */}
            <div className="bg-[#05182C] p-6 rounded-2xl border border-blue-500/30 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/30 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  TENAGA EKSOGEN (DARI LUAR)
                </span>
                <span className="text-[10px] text-slate-400 font-mono">Degradasi Relief</span>
              </div>
              <h4 className="text-base font-bold text-white">
                Pelapukan, Pengikisan Lereng, dan Sedimentasi Sungai
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Dipicu oleh energi radiasi matahari, curah hujan tropis, aliran air sungai Bengawan Madiun, dan aktivitas organisme vegetasi.
              </p>
              <div className="space-y-2 pt-2 border-t border-white/10 text-xs text-slate-300">
                <div className="p-2.5 rounded-xl bg-[#020B14] border border-white/10">
                  <strong className="text-white">1. Pelapukan:</strong> Batuan andesit Wilis dihancurkan oleh cuaca dan lumut menjadi regolit.
                </div>
                <div className="p-2.5 rounded-xl bg-[#020B14] border border-white/10">
                  <strong className="text-white">2. Erosi:</strong> Pengikisan tanah pucuk di lereng curam tanpa terasering konservasi.
                </div>
                <div className="p-2.5 rounded-xl bg-[#020B14] border border-white/10">
                  <strong className="text-white">3. Sedimentasi:</strong> Endapan aluvial subur di dataran rendah Caruban & Mejayan.
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 3. SPECIALIZED INTERACTIVE UI: MITIGASI BENCANA SMAN 1 MEJAYAN */}
      {/* ============================================================== */}
      {isDisasterMitigation && (
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
            <div>
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                Standar Operasional Keselamatan
              </span>
              <h3 className="text-xl font-extrabold text-white mt-0.5">
                Protokol Kesiapsiagaan Gempa Bumi di SMAN 1 Mejayan
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Phase 1 */}
            <div className="p-5 rounded-2xl bg-[#05182C] border border-amber-500/40 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                <span className="w-6 h-6 rounded-lg bg-amber-500/20 flex items-center justify-center font-bold">1</span>
                <span>PRA-BENCANA (Kesiapan)</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Pahami denah ruang kelas dan posisi jalur evakuasi menuju tangga darurat.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Pastikan jalur pintu kelas tidak terhalang tas atau meja tambahan.</span>
                </li>
              </ul>
            </div>

            {/* Phase 2 */}
            <div className="p-5 rounded-2xl bg-[#05182C] border border-red-500/40 space-y-3">
              <div className="flex items-center gap-2 text-red-400 font-bold text-xs">
                <span className="w-6 h-6 rounded-lg bg-red-500/20 flex items-center justify-center font-bold">2</span>
                <span>SAAT GEMPA (Rumus 3B)</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Berlutut (Drop):</strong> Turunkan posisi tubuh ke lantai agar tidak terlempar.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Berlindung (Cover):</strong> Masuk ke bawah kolong meja yang kokoh.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Bertahan (Hold On):</strong> Pegang erat kaki meja hingga guncangan mereda.</span>
                </li>
              </ul>
            </div>

            {/* Phase 3 */}
            <div className="p-5 rounded-2xl bg-[#05182C] border border-emerald-500/40 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                <span className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center font-bold">3</span>
                <span>PASCA-GEMPA (Evakuasi)</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Keluar kelas tertib, lindungi kepala dengan tas sekolah.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Kumpul di Titik Evakuasi Lapangan Utama SMAN 1 Mejayan (jauhi tiang dan kaca).</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 4. GENERAL RICH TEXT RENDERER (CLEAN MARKDOWN PARSER) */}
      {/* ============================================================== */}
      <section className="bg-[#04162B] p-6 sm:p-8 rounded-3xl border border-cyan-500/20 space-y-4">
        <div className="flex items-center gap-2 border-b border-cyan-500/20 pb-3">
          <Info className="w-4 h-4 text-cyan-400" />
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
            Naskah Materi Ajar & Uraian Konsep
          </h4>
        </div>

        <div className="text-slate-200 text-sm leading-relaxed space-y-4 font-body">
          {renderFormattedMarkdown(contentMarkdown)}
        </div>
      </section>
    </div>
  );
}

/**
 * Robust markdown line-by-line renderer without raw symbols
 */
function renderFormattedMarkdown(markdownText: string): React.ReactNode {
  if (!markdownText) return null;

  const lines = markdownText.split("\n");
  const elements: React.ReactNode[] = [];

  let listItems: string[] = [];
  let isNumberedList = false;

  const flushList = () => {
    if (listItems.length === 0) return;
    const currentItems = [...listItems];
    const isNum = isNumberedList;
    listItems = [];

    elements.push(
      <ul key={`list-${elements.length}`} className="my-3 space-y-2 pl-1">
        {currentItems.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-slate-300 text-sm leading-relaxed">
            {isNum ? (
              <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
            ) : (
              <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0 mt-2" />
            )}
            <div>{renderInlineFormatting(item)}</div>
          </li>
        ))}
      </ul>
    );
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) {
      flushList();
      continue;
    }

    // Heading 3: ###
    if (line.startsWith("### ")) {
      flushList();
      elements.push(
        <h3
          key={`h3-${i}`}
          className="text-lg sm:text-xl font-bold text-white mt-6 mb-2 flex items-center gap-2 border-l-4 border-cyan-400 pl-3"
        >
          {line.replace("### ", "")}
        </h3>
      );
      continue;
    }

    // Heading 2: ##
    if (line.startsWith("## ")) {
      flushList();
      elements.push(
        <h2
          key={`h2-${i}`}
          className="text-xl sm:text-2xl font-extrabold text-cyan-300 mt-7 mb-3 border-b border-cyan-500/20 pb-2"
        >
          {line.replace("## ", "")}
        </h2>
      );
      continue;
    }

    // Bullet points: - or *
    if (line.startsWith("- ") || line.startsWith("* ")) {
      isNumberedList = false;
      listItems.push(line.replace(/^[-*]\s+/, ""));
      continue;
    }

    // Numbered list: 1. 2.
    const numMatch = line.match(/^\d+\.\s+(.*)/);
    if (numMatch) {
      isNumberedList = true;
      listItems.push(numMatch[1]);
      continue;
    }

    // Blockquote: >
    if (line.startsWith("> ")) {
      flushList();
      elements.push(
        <blockquote
          key={`quote-${i}`}
          className="p-4 rounded-xl bg-cyan-950/40 border-l-4 border-cyan-400 my-4 text-cyan-100 italic text-sm"
        >
          {renderInlineFormatting(line.replace("> ", ""))}
        </blockquote>
      );
      continue;
    }

    // Regular Paragraph
    flushList();
    elements.push(
      <p key={`p-${i}`} className="text-slate-300 text-sm sm:text-base leading-relaxed my-2">
        {renderInlineFormatting(line)}
      </p>
    );
  }

  flushList();
  return elements;
}

/**
 * Handles inline bold (**text**), italics (*text*), and code (`code`)
 */
function renderInlineFormatting(text: string): React.ReactNode {
  // Split by bold (**...**)
  const parts = text.split(/(\*\*.*?\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const boldText = part.slice(2, -2);
      return (
        <strong key={index} className="font-bold text-white bg-white/5 px-1 py-0.5 rounded">
          {boldText}
        </strong>
      );
    }
    // Handle italics inside (*...*)
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={index} className="italic text-cyan-200">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

