"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { Search, MapPin, Eye, Compass, Sparkles, Filter, ExternalLink } from "lucide-react";
import { thematicMaps, ThematicMapItem } from "@/data/mediaGallery";

const spheres = [
  "Semua Sfera",
  "Litosfer",
  "Atmosfer",
  "Hidrosfer",
  "Biosfer",
  "Antroposfer",
];

export default function JelajahBudayaPage() {
  const [selectedSphere, setSelectedSphere] = useState("Semua Sfera");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMap, setSelectedMap] = useState<ThematicMapItem | null>(null);

  const filteredMaps = thematicMaps.filter((item) => {
    const matchSphere =
      selectedSphere === "Semua Sfera" || item.sphere === selectedSphere;
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.source.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSphere && matchSearch;
  });

  return (
    <>
      <AppNavbar />

      <main className="w-full min-h-screen bg-white text-[#1F1713] select-none">
        {/* Top Header Banner */}
        <section className="w-full bg-[#FAF8F5] border-b border-[#EAE3D8] pt-14 pb-14 px-4 sm:px-6 lg:px-12">
          <div className="w-full max-w-7xl mx-auto space-y-6 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#EAE3D8] text-xs font-semibold text-[#5C4A3E]">
              <Compass className="w-3.5 h-3.5 text-[#B84A28]" />
              Integrasi Peta Tematik &amp; Geospasial (FR-05)
            </span>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight text-[#1F1713]">
              <span className="font-normal text-[#5C4A3E]">Eksplorasi Peta Tematik </span>
              <span className="font-bold text-[#1F1713]">Dinamika Geosfer</span>
            </h1>
            <p className="font-sans text-sm sm:text-base text-[#5C4A3E] max-w-2xl mx-auto">
              Visualisasi geospasial skala makro, meso, hingga mikro: lempeng tektonik dunia, perairan maritim nusantara, DAS Madiun, serta observasi lingkungan SMA Negeri 1 Mejayan.
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto pt-2">
              <div className="relative flex items-center">
                <Search className="w-5 h-5 absolute left-4 text-[#5C4A3E]/60 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Cari peta lempeng, angin muson, laut, DAS Madiun..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white border border-[#EAE3D8] text-sm text-[#1F1713] placeholder:text-[#5C4A3E]/50 focus:outline-none focus:border-[#B84A28] focus:ring-1 focus:ring-[#B84A28] shadow-sm transition-all"
                />
              </div>
            </div>

            {/* Sfera Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {spheres.map((sfera) => (
                <button
                  key={sfera}
                  onClick={() => setSelectedSphere(sfera)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    selectedSphere === sfera
                      ? "bg-[#1F1713] text-white shadow-sm font-semibold"
                      : "bg-white border border-[#EAE3D8] text-[#5C4A3E] hover:bg-[#F2ECE1] hover:text-[#1F1713]"
                  }`}
                >
                  {sfera}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Thematic Maps Grid */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16">
          <div className="flex items-center justify-between mb-8">
            <p className="text-xs sm:text-sm font-semibold text-[#5C4A3E]">
              Menampilkan{" "}
              <span className="text-[#1F1713] font-bold">
                {filteredMaps.length} Katalog Peta Tematik
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredMaps.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedMap(item)}
                className="group rounded-3xl border border-[#EAE3D8] bg-[#FAF8F5] overflow-hidden shadow-[0_8px_30px_rgba(31,23,19,0.03)] hover:shadow-[0_16px_40px_rgba(31,23,19,0.08)] hover:border-[#D4C8B8] transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col"
              >
                {/* Image Banner */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-stone-900">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 backdrop-blur-sm text-[#1F1713] shadow-sm">
                      {item.sphere}
                    </span>
                    {item.scale && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#1F1713]/85 text-white backdrop-blur-sm shadow-sm">
                        {item.scale}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#5C4A3E] font-medium mb-1">
                      <Compass className="w-3.5 h-3.5 text-[#B84A28]" />
                      <span>{item.category}</span>
                    </div>
                    <h3 className="font-sans text-base sm:text-lg font-bold text-[#1F1713] group-hover:text-[#B84A28] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#5C4A3E] line-clamp-2 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#EAE3D8]/60 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#B84A28] group-hover:underline">
                      Lihat Detail &amp; Lisensi →
                    </span>
                    <span className="text-[10px] text-[#A89D93] truncate max-w-[140px]">
                      {item.source}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredMaps.length === 0 && (
            <div className="text-center py-20 space-y-3">
              <p className="text-base font-semibold text-[#1F1713]">
                Tidak ada peta tematik ditemukan
              </p>
              <p className="text-xs text-[#5C4A3E]">
                Coba sesuaikan kata kunci pencarian atau pilih kategori sfera lainnya.
              </p>
            </div>
          )}
        </section>

        {/* Modal Detail Peta (NFR-03 Kepatuhan Lisensi Aset) */}
        {selectedMap && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setSelectedMap(null)}
          >
            <div
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#EAE3D8] animate-in zoom-in-95 duration-150"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video w-full bg-stone-900">
                <img
                  src={selectedMap.imageUrl}
                  alt={selectedMap.title}
                  className="w-full h-full object-contain"
                />
                <button
                  onClick={() => setSelectedMap(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FAF8F5] border border-[#EAE3D8] text-[#5C4A3E]">
                    {selectedMap.sphere}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FAF8F5] border border-[#EAE3D8] text-[#B84A28]">
                    {selectedMap.category}
                  </span>
                  {selectedMap.scale && (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#1F1713] text-white">
                      Skala {selectedMap.scale}
                    </span>
                  )}
                </div>
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#1F1713]">
                  {selectedMap.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C4A3E] leading-relaxed">
                  {selectedMap.description}
                </p>

                {/* Metadata Sumber & Lisensi (NFR-03) */}
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D8] text-xs text-[#5C4A3E] space-y-1">
                  <p>
                    <strong className="text-[#1F1713]">Sumber Data:</strong> {selectedMap.source}
                  </p>
                  <p>
                    <strong className="text-[#1F1713]">Lisensi Aset:</strong> {selectedMap.license}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#EAE3D8] flex items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedMap(null)}
                    className="px-5 py-2 rounded-full border border-[#EAE3D8] text-xs font-semibold text-[#5C4A3E] hover:bg-[#FAF8F5]"
                  >
                    Tutup
                  </button>
                  <Link
                    href="/ruang-belajar"
                    className="px-5 py-2 rounded-full bg-[#1F1713] text-white text-xs font-semibold hover:bg-[#B84A28] transition-colors"
                  >
                    Kaji dalam Materi 6 Sfera
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <AppFooter />
    </>
  );
}
