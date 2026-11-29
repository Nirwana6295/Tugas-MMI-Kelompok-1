"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { Search, MapPin, Eye, BookOpen, Sparkles, Filter } from "lucide-react";

interface CultureItem {
  id: string;
  name: string;
  category: string;
  province: string;
  island: string;
  image: string;
  description: string;
}

const mockCultures: CultureItem[] = [
  {
    id: "1",
    name: "Tari Saman Gayo",
    category: "Seni Tari",
    province: "Aceh",
    island: "Pulau Sumatera",
    image: "/images/feature-umum-portrait-clean.webp",
    description: "Tarian seribu tangan yang melambangkan kekompakan, keagamaan, dan pendidikan moral masyarakat Gayo.",
  },
  {
    id: "2",
    name: "Rumah Gadang Minangkabau",
    category: "Arsitektur Adat",
    province: "Sumatera Barat",
    island: "Pulau Sumatera",
    image: "/images/feature-pembelajaran-portrait-rounded.webp",
    description: "Rumah adat beratap runcing menyerupai tanduk kerbau dengan sistem kekerabatan matrilineal.",
  },
  {
    id: "3",
    name: "Batik Tulis Keraton",
    category: "Wastra Nusantara",
    province: "DI Yogyakarta",
    island: "Pulau Jawa",
    image: "/images/image-about-us.webp",
    description: "Warisan budaya tak benda dunia yang memuat filosofi kehidupan, keharmonisan alam, dan keluhuran budi pekerti.",
  },
  {
    id: "4",
    name: "Wayang Kulit Purwa",
    category: "Seni Pertunjukan",
    province: "Jawa Tengah",
    island: "Pulau Jawa",
    image: "/images/stats-culture-bg-illustrated.webp",
    description: "Seni tutur dan bayangan sarat nilai filosofis tentang kebaikan melawan angkara murka dalam lakon Mahabarata.",
  },
  {
    id: "5",
    name: "Tari Kecak Uluwatu",
    category: "Seni Tari",
    province: "Bali",
    island: "Pulau Bali",
    image: "/images/hero-earth-nusantara.webp",
    description: "Tarian dramatik ritual Sanghyang diiringi paduan suara puluhan pria duduk melingkar saat matahari terbenam.",
  },
  {
    id: "6",
    name: "Rumah Adat Tongkonan",
    category: "Arsitektur Adat",
    province: "Sulawesi Selatan",
    island: "Pulau Sulawesi",
    image: "/images/cta-gabung-budaya-left.webp",
    description: "Rumah panggung suku Toraja berbentuk perahu telungkup sebagai pusat spiritual dan kekerabatan adat.",
  },
  {
    id: "7",
    name: "Tari Mandau Dayak",
    category: "Seni Tari & Senjata",
    province: "Kalimantan Barat",
    island: "Pulau Kalimantan",
    image: "/images/feature-umum-portrait-clean.webp",
    description: "Tarian atraktif menggunakan pedang tradisional Dayak yang menggambarkan keberanian dan pertahanan suku.",
  },
  {
    id: "8",
    name: "Noken Papua",
    category: "Kerajinan Khas",
    province: "Papua",
    island: "Pulau Papua",
    image: "/images/cheerful-customer-service-team.webp",
    description: "Tas rajut tradisional dari serat kulit kayu khas Papua yang diakui UNESCO sebagai warisan budaya tak benda.",
  },
];

const islands = [
  "Semua Wilayah",
  "Pulau Sumatera",
  "Pulau Jawa",
  "Pulau Kalimantan",
  "Pulau Sulawesi",
  "Pulau Bali",
  "Pulau Papua",
];

export default function JelajahBudayaPage() {
  const [selectedIsland, setSelectedIsland] = useState("Semua Wilayah");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<CultureItem | null>(null);

  const filteredCultures = mockCultures.filter((item) => {
    const matchIsland =
      selectedIsland === "Semua Wilayah" || item.island === selectedIsland;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.province.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchIsland && matchSearch;
  });

  return (
    <>
      <AppNavbar />

      <main className="w-full min-h-screen bg-white text-[#1F1713] select-none">
        {/* Top Header Banner */}
        <section className="w-full bg-[#FAF8F5] border-b border-[#EAE3D8] pt-14 pb-14 px-4 sm:px-6 lg:px-12">
          <div className="w-full max-w-7xl mx-auto space-y-6 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#EAE3D8] text-xs font-semibold text-[#5C4A3E]">
              <Sparkles className="w-3.5 h-3.5 text-[#B84A28]" />
              Eksplorasi Kebudayaan 38 Provinsi
            </span>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight text-[#1F1713]">
              <span className="font-normal text-[#5C4A3E]">Persebaran Budaya </span>
              <span className="font-bold text-[#1F1713]">Wilayah Nusantara</span>
            </h1>
            <p className="font-sans text-sm sm:text-base text-[#5C4A3E] max-w-2xl mx-auto">
              Telusuri ribuan kekayaan tradisi, arsitektur adat, tarian sakral, dan wastra warisan leluhur bangsa Indonesia yang telah terverifikasi.
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto pt-2">
              <div className="relative flex items-center">
                <Search className="w-5 h-5 absolute left-4 text-[#5C4A3E]/60 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Cari tarian, rumah adat, wastra, atau provinsi..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white border border-[#EAE3D8] text-sm text-[#1F1713] placeholder:text-[#5C4A3E]/50 focus:outline-none focus:border-[#B84A28] focus:ring-1 focus:ring-[#B84A28] shadow-sm transition-all"
                />
              </div>
            </div>

            {/* Island Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {islands.map((island) => (
                <button
                  key={island}
                  onClick={() => setSelectedIsland(island)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    selectedIsland === island
                      ? "bg-[#1F1713] text-white shadow-sm"
                      : "bg-white border border-[#EAE3D8] text-[#5C4A3E] hover:bg-[#F2ECE1] hover:text-[#1F1713]"
                  }`}
                >
                  {island}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Culture Cards Grid */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16">
          <div className="flex items-center justify-between mb-8">
            <p className="text-xs sm:text-sm font-semibold text-[#5C4A3E]">
              Menampilkan{" "}
              <span className="text-[#1F1713] font-bold">
                {filteredCultures.length} Warisan Budaya
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {filteredCultures.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group rounded-3xl border border-[#EAE3D8] bg-[#FAF8F5] overflow-hidden shadow-[0_8px_30px_rgba(31,23,19,0.03)] hover:shadow-[0_16px_40px_rgba(31,23,19,0.08)] hover:border-[#D4C8B8] transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col"
              >
                {/* Image Poster */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-stone-200">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 backdrop-blur-sm text-[#1F1713] shadow-sm">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#5C4A3E] font-medium mb-1">
                      <MapPin className="w-3.5 h-3.5 text-[#B84A28]" />
                      <span>{item.province}</span>
                    </div>
                    <h3 className="font-sans text-base sm:text-lg font-bold text-[#1F1713] group-hover:text-[#B84A28] transition-colors leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#5C4A3E] line-clamp-2 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#EAE3D8]/60 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#B84A28]">
                      Lihat Rincian →
                    </span>
                    <span className="text-[11px] text-[#A89D93]">Terverifikasi</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCultures.length === 0 && (
            <div className="text-center py-20 space-y-3">
              <p className="text-base font-semibold text-[#1F1713]">
                Tidak ada warisan budaya ditemukan
              </p>
              <p className="text-xs text-[#5C4A3E]">
                Coba sesuaikan kata kunci pencarian atau pilih wilayah lain.
              </p>
            </div>
          )}
        </section>

        {/* Modal Detail Item */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#EAE3D8] animate-in zoom-in-95 duration-150"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video w-full bg-stone-100">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FAF8F5] border border-[#EAE3D8] text-[#5C4A3E]">
                    {selectedItem.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-[#B84A28] font-semibold">
                    <MapPin className="w-3.5 h-3.5" />
                    {selectedItem.province} ({selectedItem.island})
                  </span>
                </div>
                <h3 className="font-sans text-2xl font-bold text-[#1F1713]">
                  {selectedItem.name}
                </h3>
                <p className="text-sm text-[#5C4A3E] leading-relaxed">
                  {selectedItem.description}
                </p>
                <div className="pt-3 border-t border-[#EAE3D8] flex items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="px-5 py-2 rounded-full border border-[#EAE3D8] text-xs font-semibold text-[#5C4A3E] hover:bg-[#FAF8F5]"
                  >
                    Tutup
                  </button>
                  <Link
                    href="/ruang-belajar"
                    className="px-5 py-2 rounded-full bg-[#1F1713] text-white text-xs font-semibold hover:bg-[#B84A28] transition-colors"
                  >
                    Pelajari di Ruang Belajar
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
