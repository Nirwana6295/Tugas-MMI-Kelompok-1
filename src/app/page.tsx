"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { appConfig } from "@/data/appConfig";

const typewriterPhrases = [
  "Penguatan Berpikir Tingkat Tinggi C4\nUntuk Generasi Geograf Masa Depan",
  "Memahami Dinamika Geosfer,\nMenghubungkan Ruang, Manusia & Alam",
  "Eksplorasi 6 Sfera Kebumian\nSecara Kontekstual & Multimedia",
  "Analisis Geospasial Interaktif\nStudi Kasus SMA Negeri 1 Mejayan",
];

export default function HomePage() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState(
    "Penguatan Berpikir Tingkat Tinggi C4\nUntuk Generasi Geograf Masa Depan"
  );
  const [isDeleting, setIsDeleting] = useState(true);
  const [typingSpeed, setTypingSpeed] = useState(2600);

  // Animated stats
  const [stats, setStats] = useState({
    sfera: 0,
    submateri: 0,
    hots: 0,
  });

  // Typewriter effect logic
  useEffect(() => {
    const currentPhrase = typewriterPhrases[phraseIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentPhrase.length) {
          setTypingSpeed(2200);
          setIsDeleting(true);
        } else {
          setTypingSpeed(60);
        }
      } else {
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % typewriterPhrases.length);
          setTypingSpeed(400);
        } else {
          setTypingSpeed(30);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, typingSpeed]);

  // Animate stats counter on mount
  useEffect(() => {
    let step = 0;
    const interval = setInterval(() => {
      step++;
      const progress = Math.min(step / 35, 1);
      setStats({
        sfera: Math.floor(progress * 6),
        submateri: Math.floor(progress * 18),
        hots: Math.floor(progress * 100),
      });
      if (progress >= 1) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <AppNavbar />

      <main className="min-h-screen bg-[#1a0f0a] flex flex-col">
        {/* ===================== HERO SECTION ===================== */}
        <section className="relative w-full h-[calc(100vh+60px)] min-h-[720px] max-h-[1050px] overflow-hidden bg-[#1a0f0a] select-none contain-paint flex flex-col justify-start">
          {/* Full-bleed Space & Earth Horizon Background */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <img
              alt="Ilustrasi 2D Dinamika Geosfer SMA"
              src="/images/hero-geosfer-2d-illustrasi.jpg"
              className="w-full h-full object-cover object-[center_70%] select-none pointer-events-none"
            />
            {/* Top Vignette for Navbar Readability */}
            <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#1a0f0a]/90 via-[#1a0f0a]/40 to-transparent pointer-events-none" />
            {/* Soft Bottom Transition towards White Sheet */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/95 via-white/30 to-transparent pointer-events-none" />
          </div>

          {/* Centered Typewriter Headline & Action Pill (Proporsi Persis Gambar 1) */}
          <div className="relative z-20 w-full flex flex-col items-center justify-start text-center px-6 sm:px-10 lg:px-14 xl:px-16 pt-24 sm:pt-28 md:pt-32 lg:pt-36 pointer-events-none">
            <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[85px] sm:min-h-[105px] md:min-h-[120px] text-center pointer-events-auto">
              <h1 className="font-sans text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-medium tracking-tight text-white leading-[1.26] w-full text-center break-words [text-shadow:0_4px_24px_rgba(26,15,10,0.9)]">
                <span translate="no" className="notranslate whitespace-pre-line">
                  {displayText}
                  <span
                    className="inline-block w-[3px] h-[0.9em] ml-1.5 bg-amber-400 align-middle animate-pulse"
                    aria-hidden="true"
                  />
                </span>
              </h1>
            </div>

            {/* Pill Button from Gambar 1 */}
            <div className="mt-6 sm:mt-7 flex justify-center pointer-events-auto">
              <Link
                href="/ruang-belajar"
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-white text-[#1F1713] text-xs sm:text-sm font-semibold shadow-[0_8px_24px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.3)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1F1713]" />
                <span>Eksplorasi Sekarang</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ===================== OVERLAPPING WHITE CONTENT SHEET ===================== */}
        <div className="relative z-20 -mt-12 sm:-mt-16 md:-mt-20 bg-white rounded-t-[36px] sm:rounded-t-[48px] md:rounded-t-[60px] lg:rounded-t-[72px] overflow-hidden">
          {/* ===================== SECTION 1: ABOUT MMI GEOGRAFI ===================== */}
          <section id="about-us" className="relative w-full bg-white text-[#1F1713] pt-16 sm:pt-20 pb-0 select-none">
            <div className="w-full px-4 sm:px-6 lg:px-12">
              <div className="w-full max-w-7xl mx-auto pb-16 sm:pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Left Narrative */}
                  <div className="lg:col-span-6 space-y-6">
                    <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight text-[#1F1713]">
                      <span className="block font-normal text-[#5C4A3E]">Geografi Kelas X</span>
                      <span className="block font-bold text-[#1F1713]">Dinamika Geosfer</span>
                    </h2>
                    <div className="space-y-4 text-sm sm:text-base md:text-[17px] text-[#5C4A3E] leading-relaxed font-sans text-justify">
                      <p>
                        <strong className="text-[#1F1713] font-semibold">Multimedia Interaktif (MMI) Geografi Kelas X SMA</strong> adalah
                        platform media pembelajaran digital terpadu yang dirancang khusus bagi peserta didik di{" "}
                        <strong className="text-[#1F1713] font-semibold">{appConfig.targetSchool.name}</strong>. Mengusung tema besar{" "}
                        <em>Dinamika Geosfer — Manusia, Ruang, dan Lingkungan</em>, platform ini mengintegrasikan penjelasan materi terstruktur,
                        video YouTube tersemat, narasi audio geospasial, serta peta tematik kontekstual.
                      </p>
                      <p>
                        Dikembangkan oleh tim mahasiswa <strong className="text-[#1F1713] font-semibold">{appConfig.institution}</strong>,
                        media ini menerapkan alur pembelajaran berurutan dan evaluasi sumatif kognitif level C4 (menganalisis). Siswa tidak hanya
                        menghafal fakta, melainkan dilatih mengkaji fenomena kebumian nyata—seperti dinamika lempeng tektonik, DAS Madiun,
                        hingga interaksi ruang desa-kota—secara interaktif dan mandiri.
                      </p>
                    </div>
                  </div>

                  {/* Right 3D Illustration */}
                  <div className="lg:col-span-6 flex justify-center items-center">
                    <img
                      alt="MMI Geografi Dinamika Geosfer SMA Negeri 1 Mejayan"
                      width={1438}
                      height={1094}
                      className="w-full max-w-lg lg:max-w-none h-auto rounded-3xl object-contain select-none transition-transform duration-500 ease-out hover:scale-105 cursor-pointer shadow-lg"
                      src="/images/about-geosfer-mmi.jpg"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ===================== STATS BANNER ===================== */}
            <div id="stats-section" className="relative w-full overflow-hidden bg-[#1a120b] group shadow-inner">
              <img
                alt="Ilustrasi Lanskap Geosfer Nusantara"
                className="object-cover object-center pointer-events-none transition-transform duration-1000 ease-out group-hover:scale-102"
                style={{
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  left: 0,
                  top: 0,
                  right: 0,
                  bottom: 0,
                }}
                src="/images/stats-geosfer-bg.jpg"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/65 pointer-events-none" />
              <div className="absolute inset-0 bg-radial-[circle_at_center] from-transparent via-black/20 to-black/50 pointer-events-none" />

              <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12">
                <div className="w-full max-w-7xl mx-auto py-24 sm:py-28 lg:py-32">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
                    {/* Stat 1 */}
                    <div className="flex flex-col items-center text-center space-y-3 group/item">
                      <div className="flex items-center justify-center gap-3.5 sm:gap-4 transition-transform duration-300 group-hover/item:scale-105">
                        <img
                          alt="Ikon Peta Wilayah"
                          width={48}
                          height={48}
                          className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 opacity-95 shrink-0 object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.85)]"
                          src="/map.svg"
                        />
                        <span className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                          {stats.sfera}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm sm:text-base font-semibold text-white tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                          Bab Dinamika Geosfer
                        </p>
                        <span className="text-xs sm:text-sm text-white/85 block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                          Litosfer, Pedosfer, Atmosfer, Hidrosfer, Biosfer, Antroposfer
                        </span>
                      </div>
                    </div>

                    {/* Stat 2 */}
                    <div className="flex flex-col items-center text-center space-y-3 group/item">
                      <div className="flex items-center justify-center gap-3.5 sm:gap-4 transition-transform duration-300 group-hover/item:scale-105">
                        <img
                          alt="Ikon Media Interaktif"
                          width={48}
                          height={48}
                          className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 opacity-95 shrink-0 object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.85)]"
                          src="/multimedia-geosfer.svg"
                        />
                        <span className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                          {stats.submateri}+
                        </span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm sm:text-base font-semibold text-white tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                          Sub-Materi &amp; Media Terpadu
                        </p>
                        <span className="text-xs sm:text-sm text-white/85 block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                          Video YouTube, Audio Narasi, Diagram &amp; Peta Tematik
                        </span>
                      </div>
                    </div>

                    {/* Stat 3 */}
                    <div className="flex flex-col items-center text-center space-y-3 group/item">
                      <div className="flex items-center justify-center gap-3.5 sm:gap-4 transition-transform duration-300 group-hover/item:scale-105">
                        <img
                          alt="Ikon Asesmen Kuis"
                          width={48}
                          height={48}
                          className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 opacity-95 shrink-0 object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.85)]"
                          src="/file.svg"
                        />
                        <span className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                          {stats.hots}%
                        </span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm sm:text-base font-semibold text-white tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                          Asesmen Kognitif Level C4
                        </p>
                        <span className="text-xs sm:text-sm text-white/85 block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                          Soal HOTS Berbasis Stimulus Peta &amp; Studi Kasus
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===================== SECTION 2: FITUR UNGGULAN ===================== */}
          <section id="fitur-menarik" className="relative w-full bg-white text-[#1F1713] pt-16 sm:pt-20 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-12 select-none">
            <div className="w-full max-w-7xl mx-auto space-y-8 sm:space-y-10">
              {/* Heading */}
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-[#1F1713]">
                  <span className="font-normal text-[#5C4A3E]">Fitur Unggulan </span>
                  <span className="font-bold text-[#1F1713]">MMI Geografi Kelas X</span>
                </h2>
              </div>

              {/* Two Feature Cards */}
              <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
                {/* Card 1: Peta Tematik & Observasi Spasial */}
                <div className="group relative rounded-3xl border border-[#EAE3D8] bg-[#FAF8F5] p-6 sm:p-8 lg:p-9 xl:p-10 flex flex-row items-center gap-5 sm:gap-8 lg:gap-7 xl:gap-9 shadow-[0_8px_30px_rgba(31,23,19,0.04)] hover:shadow-[0_16px_40px_rgba(31,23,19,0.08)] hover:border-[#D4C8B8] transition-all duration-300 hover:-translate-y-1">
                  <div className="relative w-32 sm:w-44 md:w-48 lg:w-44 xl:w-52 h-44 sm:h-60 md:h-64 lg:h-60 xl:h-72 aspect-[3/4] shrink-0 rounded-3xl flex items-center justify-center select-none overflow-hidden">
                    <img
                      alt="Fitur Peta Tematik MMI Geografi"
                      className="w-full h-full object-cover rounded-2xl transition-transform duration-500 ease-out group-hover:scale-105"
                      src="/images/feature-peta-tematik.jpg"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-3 sm:space-y-4">
                    <div>
                      <h3 className="font-sans text-xl sm:text-2xl lg:text-[23px] xl:text-[26px] font-bold text-[#1F1713] tracking-tight leading-tight whitespace-nowrap">
                        Peta Tematik &amp; Spasial
                      </h3>
                      <p className="font-sans text-xs sm:text-sm md:text-[14px] text-[#5C4A3E] mt-1 leading-snug">
                        Eksplorasi Geospasial Skala Makro, Meso &amp; Mikro
                      </p>
                    </div>
                    <ul className="space-y-2.5 sm:space-y-3 pt-1">
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-[#2E241E] leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#5C4A3E] inline-block shrink-0 transition-colors"
                          style={{
                            maskImage: "url(/map.svg)",
                            WebkitMaskImage: "url(/map.svg)",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                          }}
                          aria-hidden="true"
                        />
                        <span>Peta Jalur Ring of Fire &amp; Seismisitas</span>
                      </li>
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-[#2E241E] leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#5C4A3E] inline-block shrink-0 transition-colors"
                          style={{
                            maskImage: "url(/image-gallery.svg)",
                            WebkitMaskImage: "url(/image-gallery.svg)",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                          }}
                          aria-hidden="true"
                        />
                        <span>Peta Angin Muson &amp; Iklim Indonesia</span>
                      </li>
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-[#2E241E] leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#5C4A3E] inline-block shrink-0 transition-colors"
                          style={{
                            maskImage: "url(/pin.svg)",
                            WebkitMaskImage: "url(/pin.svg)",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                          }}
                          aria-hidden="true"
                        />
                        <span>Wilayah Ruang Laut &amp; Batas ZEE</span>
                      </li>
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-[#2E241E] leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#5C4A3E] inline-block shrink-0 transition-colors"
                          style={{
                            maskImage: "url(/badge.svg)",
                            WebkitMaskImage: "url(/badge.svg)",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                          }}
                          aria-hidden="true"
                        />
                        <span>Biogeografi Garis Wallace &amp; Weber</span>
                      </li>
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-[#2E241E] leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#5C4A3E] inline-block shrink-0 transition-colors"
                          style={{
                            maskImage: "url(/badge.svg)",
                            WebkitMaskImage: "url(/badge.svg)",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                          }}
                          aria-hidden="true"
                        />
                        <span>Studi Kasus SMAN 1 Mejayan &amp; DAS Madiun</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Card 2: Ruang Belajar 6 Sfera */}
                <div className="group relative rounded-3xl border border-[#EAE3D8] bg-[#FAF8F5] p-6 sm:p-8 lg:p-9 xl:p-10 flex flex-row items-center gap-5 sm:gap-8 lg:gap-7 xl:gap-9 shadow-[0_8px_30px_rgba(31,23,19,0.04)] hover:shadow-[0_16px_40px_rgba(31,23,19,0.08)] hover:border-[#D4C8B8] transition-all duration-300 hover:-translate-y-1">
                  <div className="relative w-32 sm:w-44 md:w-48 lg:w-44 xl:w-52 h-44 sm:h-60 md:h-64 lg:h-60 xl:h-72 aspect-[3/4] shrink-0 rounded-3xl flex items-center justify-center select-none overflow-hidden">
                    <img
                      alt="Fitur Ruang Belajar 6 Sfera"
                      className="w-full h-full object-cover rounded-2xl transition-transform duration-500 ease-out group-hover:scale-105"
                      src="/images/feature-ruang-belajar-geosfer.jpg"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-3 sm:space-y-4">
                    <div>
                      <h3 className="font-sans text-xl sm:text-2xl lg:text-[23px] xl:text-[26px] font-bold text-[#1F1713] tracking-tight leading-tight whitespace-nowrap">
                        Ruang Belajar 6 Sfera
                      </h3>
                      <p className="font-sans text-xs sm:text-sm md:text-[14px] text-[#5C4A3E] mt-1 leading-snug">
                        Modul Multimedia Terpadu &amp; Asesmen Kuis C4
                      </p>
                    </div>
                    <ul className="space-y-2.5 sm:space-y-3 pt-1">
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-[#2E241E] leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#5C4A3E] inline-block shrink-0 transition-colors"
                          style={{
                            maskImage: "url(/book.svg)",
                            WebkitMaskImage: "url(/book.svg)",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                          }}
                          aria-hidden="true"
                        />
                        <span>Video YouTube Tersemat 6 Bab Acuan</span>
                      </li>
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-[#2E241E] leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#5C4A3E] inline-block shrink-0 transition-colors"
                          style={{
                            maskImage: "url(/quiz.svg)",
                            WebkitMaskImage: "url(/quiz.svg)",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                          }}
                          aria-hidden="true"
                        />
                        <span>Audio Narasi Laporan Cuaca &amp; Alam</span>
                      </li>
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-[#2E241E] leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#5C4A3E] inline-block shrink-0 transition-colors"
                          style={{
                            maskImage: "url(/start-up.svg)",
                            WebkitMaskImage: "url(/start-up.svg)",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                          }}
                          aria-hidden="true"
                        />
                        <span>Diagram Irisan Melintang Geosfer</span>
                      </li>
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-[#2E241E] leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#5C4A3E] inline-block shrink-0 transition-colors"
                          style={{
                            maskImage: "url(/user.svg)",
                            WebkitMaskImage: "url(/user.svg)",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                          }}
                          aria-hidden="true"
                        />
                        <span>Bank Soal Kontekstual Level C4 (HOTS)</span>
                      </li>
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-[#2E241E] leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#5C4A3E] inline-block shrink-0 transition-colors"
                          style={{
                            maskImage: "url(/briefcase.svg)",
                            WebkitMaskImage: "url(/briefcase.svg)",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                          }}
                          aria-hidden="true"
                        />
                        <span>Alur Gating &amp; Pembahasan Analitis</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Collaboration CTA Banner */}
              <div className="w-full relative overflow-hidden rounded-3xl border border-[#2E221A] bg-[#140F0C] p-7 sm:p-9 lg:p-12 shadow-[0_16px_50px_rgba(20,15,12,0.22)] hover:border-[#4A382C] transition-all duration-300">
                <div className="absolute top-0 left-0 bottom-0 w-full sm:w-4/5 md:w-3/5 lg:w-[55%] pointer-events-none select-none overflow-hidden">
                  <img
                    alt="Kolaborasi Edukasi Geografi SMAN 1 Mejayan dan UNESA"
                    className="object-cover object-left opacity-75 sm:opacity-85 transition-opacity"
                    style={{
                      position: "absolute",
                      height: "100%",
                      width: "100%",
                      left: 0,
                      top: 0,
                      right: 0,
                      bottom: 0,
                    }}
                    src="/images/cta-geosfer-collab.jpg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#140F0C]/25 via-[#140F0C]/75 via-45% to-[#140F0C]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140F0C]/40 via-transparent to-[#140F0C]/40" />
                </div>

                <div className="relative z-10 w-full flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
                  <h3 className="font-sans text-2xl sm:text-3xl lg:text-[36px] font-bold text-white tracking-tight leading-tight max-w-xl drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)]">
                    <span className="font-normal text-[#C8BDB3]">Mari Jelajahi Dinamika Geosfer Bersama </span>
                    <span className="block sm:inline">{appConfig.targetSchool.name} &amp; UNESA</span>
                  </h3>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
                    <Link
                      className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white text-[#140F0C] font-sans font-semibold text-xs sm:text-sm tracking-wide transition-transform duration-200 hover:scale-105 active:scale-95 shadow-md cursor-pointer whitespace-nowrap"
                      href="/ruang-belajar"
                    >
                      <span
                        className="w-4 h-4 bg-[#140F0C] inline-block shrink-0"
                        style={{
                          maskImage: "url(/briefcase.svg)",
                          WebkitMaskImage: "url(/briefcase.svg)",
                          maskRepeat: "no-repeat",
                          WebkitMaskRepeat: "no-repeat",
                          maskPosition: "center",
                          WebkitMaskPosition: "center",
                          maskSize: "contain",
                          WebkitMaskSize: "contain",
                        }}
                        aria-hidden="true"
                      />
                      <span>Mulai Belajar 6 Sfera</span>
                    </Link>
                    <Link
                      className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white/10 text-white border border-white/25 backdrop-blur-sm font-sans font-medium text-xs sm:text-sm tracking-wide transition-transform duration-200 hover:scale-105 active:scale-95 shadow-sm cursor-pointer whitespace-nowrap"
                      href="/jelajah-budaya"
                    >
                      <span
                        className="w-4 h-4 bg-white inline-block shrink-0"
                        style={{
                          maskImage: "url(/education.svg)",
                          WebkitMaskImage: "url(/education.svg)",
                          maskRepeat: "no-repeat",
                          WebkitMaskRepeat: "no-repeat",
                          maskPosition: "center",
                          WebkitMaskPosition: "center",
                          maskSize: "contain",
                          WebkitMaskSize: "contain",
                        }}
                        aria-hidden="true"
                      />
                      <span>Akses Peta Tematik</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <AppFooter />
    </>
  );
}
