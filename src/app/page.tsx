"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { appConfig } from "@/data/appConfig";

const typewriterPhrases = [
  "Memahami Dinamika Geosfer,\nMenghubungkan Ruang, Manusia & Alam",
  "Eksplorasi 6 Sfera Kebumian\nSecara Kontekstual & Multimedia",
  "Analisis Geospasial Interaktif\nStudi Kasus SMA Negeri 1 Mejayan",
  "Penguatan Berpikir Tingkat Tinggi C4\nUntuk Generasi Geograf Masa Depan",
];

export default function HomePage() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(70);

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

      <main className="min-h-screen bg-[#020511] flex flex-col">
        {/* ===================== HERO SECTION ===================== */}
        <section className="relative w-full h-[calc(100vh+180px)] min-h-[780px] overflow-hidden bg-[#061834] select-none pt-16 sm:pt-20 contain-paint">
          {/* Sky Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#061834] via-[#0C2D54] via-40% via-[#154B80] via-68% to-[#4AA8DB] pointer-events-none" />

          {/* Twinkling Stars */}
          <div className="absolute inset-0 pointer-events-none z-1" aria-hidden="true">
            <span
              className="absolute rounded-full bg-white"
              style={{
                top: "6%",
                left: "12%",
                width: "2px",
                height: "2px",
                opacity: 0.7,
                boxShadow: "0 0 4px 1px rgba(255, 255, 255, 0.65)",
              }}
            />
            <span
              className="absolute rounded-full bg-white"
              style={{
                top: "14%",
                left: "24%",
                width: "2.5px",
                height: "2.5px",
                opacity: 0.8,
                boxShadow: "0 0 6px 1px rgba(255, 255, 255, 0.85)",
              }}
            />
            <span
              className="absolute rounded-full bg-white"
              style={{
                top: "7%",
                left: "44%",
                width: "1.5px",
                height: "1.5px",
                opacity: 0.6,
                boxShadow: "0 0 4px 1px rgba(255, 255, 255, 0.65)",
              }}
            />
            <span
              className="absolute rounded-full bg-white"
              style={{
                top: "15%",
                left: "64%",
                width: "2px",
                height: "2px",
                opacity: 0.7,
                boxShadow: "0 0 4px 1px rgba(255, 255, 255, 0.65)",
              }}
            />
            <span
              className="absolute rounded-full bg-white"
              style={{
                top: "6%",
                left: "82%",
                width: "2.5px",
                height: "2.5px",
                opacity: 0.8,
                boxShadow: "0 0 6px 1px rgba(255, 255, 255, 0.85)",
              }}
            />
            <span
              className="absolute rounded-full bg-white"
              style={{
                top: "16%",
                left: "93%",
                width: "2px",
                height: "2px",
                opacity: 0.7,
                boxShadow: "0 0 4px 1px rgba(255, 255, 255, 0.65)",
              }}
            />
            <span
              className="absolute rounded-full bg-white"
              style={{
                top: "26%",
                left: "7%",
                width: "2px",
                height: "2px",
                opacity: 0.55,
                boxShadow: "0 0 4px 1px rgba(255, 255, 255, 0.65)",
              }}
            />
            <span
              className="absolute rounded-full bg-white"
              style={{
                top: "34%",
                left: "18%",
                width: "1.5px",
                height: "1.5px",
                opacity: 0.5,
                boxShadow: "0 0 4px 1px rgba(255, 255, 255, 0.65)",
              }}
            />
            <span
              className="absolute rounded-full bg-white"
              style={{
                top: "25%",
                left: "86%",
                width: "2px",
                height: "2px",
                opacity: 0.6,
                boxShadow: "0 0 4px 1px rgba(255, 255, 255, 0.65)",
              }}
            />
            <span
              className="absolute rounded-full bg-white"
              style={{
                top: "35%",
                left: "95%",
                width: "1.5px",
                height: "1.5px",
                opacity: 0.5,
                boxShadow: "0 0 4px 1px rgba(255, 255, 255, 0.65)",
              }}
            />
          </div>

          {/* Lower Horizon Cyan Glow */}
          <div
            className="absolute bottom-[16%] left-1/2 -translate-x-1/2 w-[180vw] h-[65vh] rounded-t-[100%] pointer-events-none z-2"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 50% 100%, rgba(114, 210, 248, 0.3) 0%, rgba(63, 170, 224, 0.14) 45%, transparent 75%)",
            }}
            aria-hidden="true"
          />

          {/* Golden Sun & Rays */}
          <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden" aria-hidden="true">
            <div className="absolute left-[62%] sm:left-[64%] md:left-[66%] lg:left-[68%] -translate-x-1/2 bottom-[39%] sm:bottom-[40%] md:bottom-[41%] lg:bottom-[42%] flex items-center justify-center">
              <div
                className="absolute w-[700px] h-[700px] sm:w-[950px] sm:h-[950px] md:w-[1200px] md:h-[1200px] rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(254, 240, 138, 0.35) 0%, rgba(251, 191, 36, 0.18) 32%, rgba(56, 189, 248, 0.05) 55%, transparent 70%)",
                }}
              />
              <div className="absolute w-[700px] h-[700px] sm:w-[950px] sm:h-[950px] md:w-[1200px] md:h-[1200px] pointer-events-none flex items-center justify-center">
                <div
                  className="w-full h-full opacity-35 mix-blend-screen pointer-events-none"
                  style={{
                    background:
                      "repeating-conic-gradient(from -18deg at 50% 50%, transparent 0deg, rgba(255, 245, 210, 0.22) 5deg, rgba(255, 238, 185, 0.32) 11deg, rgba(255, 245, 210, 0.18) 17deg, transparent 24deg, transparent 38deg)",
                    maskImage:
                      "radial-gradient(circle at center, black 0%, rgba(0,0,0,0.5) 32%, transparent 66%)",
                    WebkitMaskImage:
                      "radial-gradient(circle at center, black 0%, rgba(0,0,0,0.5) 32%, transparent 66%)",
                  }}
                />
              </div>
              <div className="absolute w-[400px] sm:w-[600px] md:w-[800px] h-[4px] bg-gradient-to-r from-transparent via-amber-100/40 via-white/30 to-transparent opacity-45 -rotate-12" />
              <div className="w-[110px] h-[110px] sm:w-[140px] sm:h-[140px] md:w-[160px] md:h-[160px] rounded-full bg-gradient-to-br from-white via-amber-100/85 via-amber-300/30 to-transparent opacity-90 shadow-[0_0_36px_rgba(255,230,150,0.5)]" />
            </div>

            <div
              className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[160vw] h-[45vh] rounded-t-[100%] pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 60% 45% at 50% 100%, rgba(251, 191, 36, 0.14) 0%, rgba(56, 189, 248, 0.1) 40%, transparent 72%)",
              }}
            />
          </div>

          {/* Earth Illustration Horizon */}
          <div
            className="absolute inset-x-0 bottom-0 z-10 w-full overflow-hidden flex justify-center items-end pointer-events-none"
            aria-hidden="true"
          >
            <div className="relative w-[136vw] sm:w-[126vw] md:w-[118vw] lg:w-[114vw] xl:w-[110vw] min-w-[1550px] max-w-[2600px] 2xl:max-w-none flex justify-center items-end translate-y-[3%] sm:translate-y-[2%] md:translate-y-[1%] lg:translate-y-[0%] xl:-translate-y-[1%]">
              <div
                className="w-full flex justify-center items-end will-change-transform"
                style={{ transformOrigin: "50% 65%" }}
              >
                <img
                  alt="Bumi Geosfer Indonesia dengan representasi ruang dan litosfer"
                  width={2752}
                  height={1536}
                  className="w-full h-auto object-contain object-top select-none pointer-events-none"
                  src="/images/hero-earth-nusantara.webp"
                />
              </div>
            </div>
          </div>

          {/* Centered Typewriter & CTA */}
          <div className="relative z-20 w-full h-screen flex flex-col items-center justify-center text-center px-6 sm:px-10 lg:px-14 xl:px-16 pointer-events-none -translate-y-[18vh] sm:-translate-y-[21vh] md:-translate-y-[25vh] lg:-translate-y-[27vh] xl:-translate-y-[28vh] will-change-transform">
            <div className="w-full max-w-screen-2xl mx-auto flex flex-col items-center justify-center pointer-events-auto">
              <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center min-h-[130px] sm:min-h-[105px] md:min-h-[130px] lg:min-h-[140px] xl:min-h-[150px] text-center">
                <h1 className="font-sans text-2xl sm:text-3xl md:text-5xl lg:text-[52px] xl:text-[56px] font-normal sm:font-medium tracking-tight text-white leading-[1.24] w-full text-center break-words [text-shadow:0_4px_24px_rgba(4,20,45,0.7)]">
                  <span translate="no" className="notranslate whitespace-pre-line">
                    {displayText}
                    <span
                      className="inline-block w-[3px] h-[0.9em] ml-1.5 bg-cyan-400 align-middle animate-pulse"
                      aria-hidden="true"
                    />
                  </span>
                </h1>
              </div>

              {/* Exploration CTA Button */}
              <div className="mt-5 sm:mt-7 flex justify-center">
                <Link
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-white text-[#1F1713] font-sans font-medium text-xs sm:text-sm tracking-wide transition-transform duration-200 hover:scale-105 active:scale-95 shadow-[0_8px_24px_rgba(4,20,45,0.2)] cursor-pointer"
                  href="/ruang-belajar"
                >
                  <img
                    alt="Search"
                    width={16}
                    height={16}
                    className="w-4 h-4 opacity-90 shrink-0"
                    src="/search.svg"
                  />
                  <span>Mulai Belajar 6 Sfera</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== OVERLAPPING WHITE CONTENT SHEET ===================== */}
        <div className="relative z-20 -mt-[180px] bg-white rounded-t-[36px] sm:rounded-t-[48px] md:rounded-t-[60px] lg:rounded-t-[72px] overflow-hidden">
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
                      className="w-full max-w-lg lg:max-w-none h-auto object-contain select-none transition-transform duration-500 ease-out hover:scale-105 cursor-pointer"
                      src="/images/image-about-us.webp"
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
                src="/images/stats-culture-bg-illustrated.webp"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-black/55" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/60 pointer-events-none" />
              <div className="absolute inset-0 bg-radial-[circle_at_center] from-transparent via-black/15 to-black/45 pointer-events-none" />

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
                          src="/wayang.svg"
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
                      className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                      src="/images/feature-umum-portrait-clean.webp"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-3 sm:space-y-4">
                    <div>
                      <h3 className="font-sans text-2xl sm:text-3xl lg:text-[30px] font-bold text-[#1F1713] tracking-tight leading-tight">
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
                            maskImage: "url(/parthenon.svg)",
                            WebkitMaskImage: "url(/parthenon.svg)",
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
                            maskImage: "url(/t-shirt.svg)",
                            WebkitMaskImage: "url(/t-shirt.svg)",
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
                      className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                      src="/images/feature-pembelajaran-portrait-rounded.webp"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-3 sm:space-y-4">
                    <div>
                      <h3 className="font-sans text-2xl sm:text-3xl lg:text-[30px] font-bold text-[#1F1713] tracking-tight leading-tight">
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
                    src="/images/cta-gabung-budaya-left.webp"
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
