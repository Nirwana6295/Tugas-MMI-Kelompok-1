"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { appConfig } from "@/data/appConfig";
import { useLanguage } from "@/context/LanguageContext";

const typewriterPhrasesByLang = {
  id: [
    "Penguatan Berpikir Tingkat Tinggi C4\nUntuk Generasi Geograf Masa Depan",
    "Memahami Dinamika Geosfer,\nMenghubungkan Ruang, Manusia & Alam",
    "Eksplorasi 6 Sfera Kebumian\nSecara Kontekstual & Multimedia",
    "Analisis Geospasial Interaktif\nStudi Kasus SMA Negeri 1 Mejayan",
  ],
  en: [
    "Strengthening C4 Higher-Order Thinking\nFor Future Geographers",
    "Understanding Geosphere Dynamics,\nConnecting Space, Humans & Nature",
    "Exploring 6 Earth Spheres\nContextually & Interactively",
    "Interactive Geospatial Analysis\nSMA Negeri 1 Mejayan Case Study",
  ],
};

export default function HomePage() {
  const { lang, t } = useLanguage();
  const typewriterPhrases = typewriterPhrasesByLang[lang];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState(
    typewriterPhrasesByLang.id[0]
  );
  const [isDeleting, setIsDeleting] = useState(true);
  const [typingSpeed, setTypingSpeed] = useState(2600);

  // Animated stats
  const [stats, setStats] = useState({
    sfera: 0,
    submateri: 0,
    hots: 0,
  });

  // Scroll parallax state for sticky Hero & sliding sheet effect
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY || 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setDisplayText(typewriterPhrasesByLang[lang][0]);
    setPhraseIndex(0);
    setIsDeleting(true);
    setTypingSpeed(2200);
  }, [lang]);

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

      <main className="relative min-h-screen bg-[#001F3F] flex flex-col">
        {/* ===================== HERO SECTION (Sticky Parallax) ===================== */}
        <section className="sticky top-16 sm:top-20 z-0 w-full h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] min-h-[640px] max-h-[960px] overflow-hidden bg-gradient-to-b from-[#001F3F] via-[#003B5C] to-[#005A8D] select-none flex flex-col justify-start">
          {/* Full-bleed Space & Indonesian Archipelago Geography Horizon Background */}
          <div
            className="absolute inset-0 z-0 pointer-events-none overflow-hidden will-change-transform"
            style={{
              transform: `translate3d(0, ${Math.min(scrollY * 0.14, 120)}px, 0) scale(${1 + Math.min(scrollY * 0.00015, 0.08)})`,
            }}
          >
            {/* Subtle Horizon Atmospheric Light Ray (Matching Image 1) */}
            <div className="absolute inset-x-0 bottom-[32%] h-[45%] bg-radial-[ellipse_at_68%_100%] from-[#7FB3D5]/25 via-[#005A8D]/10 to-transparent pointer-events-none" />
            {/* Subtle Stars in Deep Navy Sky */}
            <div className="absolute inset-x-0 top-0 h-[48%] pointer-events-none overflow-hidden">
              <span className="absolute top-[16%] left-[15%] w-1 h-1 rounded-full bg-white/75 animate-pulse" />
              <span className="absolute top-[26%] left-[27%] w-1 h-1 rounded-full bg-[#7FB3D5]/70 animate-pulse [animation-delay:0.7s]" />
              <span className="absolute top-[14%] left-[48%] w-1 h-1 rounded-full bg-white/65 animate-pulse [animation-delay:1.3s]" />
              <span className="absolute top-[20%] right-[32%] w-1 h-1 rounded-full bg-white/75 animate-pulse [animation-delay:0.4s]" />
              <span className="absolute top-[18%] right-[14%] w-1.5 h-1.5 rounded-full bg-[#7FB3D5]/80 animate-pulse [animation-delay:0.9s]" />
              <span className="absolute top-[34%] right-[8%] w-1 h-1 rounded-full bg-white/60 animate-pulse [animation-delay:1.5s]" />
            </div>
            {/* Geography-themed Curved Indonesian Archipelago */}
            <img
              alt="Ilustrasi 2D Kepulauan Geosfer Indonesia"
              src="/images/hero-geosfer-2d-illustrasi.jpg"
              className="absolute inset-x-0 bottom-0 w-full h-[320px] sm:h-[380px] md:h-[440px] lg:h-[490px] object-cover object-top contrast-[1.08] saturate-[1.15] select-none pointer-events-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_100%)]"
            />
            {/* Soft Bottom Transition towards White Sheet */}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/75 via-white/15 to-transparent pointer-events-none" />
          </div>

          {/* Centered Typewriter Headline with Smooth Scroll Fade & Wider Line Spacing */}
          <div
            className="relative z-20 w-full flex flex-col items-center justify-start text-center px-6 sm:px-10 lg:px-14 xl:px-16 pt-16 sm:pt-20 md:pt-24 lg:pt-28 pointer-events-none will-change-transform"
            style={{
              transform: `translate3d(0, ${-scrollY * 0.28}px, 0)`,
              opacity: Math.max(0, 1 - scrollY / 340),
            }}
          >
            <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[110px] sm:min-h-[130px] md:min-h-[150px] text-center pointer-events-auto">
              <h1 className="font-sans text-2xl sm:text-3xl md:text-4xl lg:text-[44px] xl:text-[48px] font-medium tracking-[-0.015em] text-white leading-[1.52] w-full text-center break-words [text-shadow:0_4px_24px_rgba(0,31,63,0.9)]">
                <span translate="no" className="notranslate whitespace-pre-line">
                  {displayText}
                  <span
                    className="inline-block w-[3px] h-[0.9em] ml-1.5 bg-[#7FB3D5] align-middle animate-pulse"
                    aria-hidden="true"
                  />
                </span>
              </h1>
            </div>
          </div>
        </section>

        {/* ===================== OVERLAPPING WHITE CONTENT SHEET ===================== */}
        <div className="relative z-20 -mt-12 sm:-mt-16 md:-mt-20 bg-white rounded-t-[36px] sm:rounded-t-[48px] md:rounded-t-[60px] lg:rounded-t-[72px] shadow-[0_-18px_50px_rgba(0,31,63,0.3)] overflow-hidden">
          {/* ===================== SECTION 1: ABOUT MMI GEOGRAFI ===================== */}
          <section id="about-us" className="relative w-full bg-white text-black pt-16 sm:pt-20 pb-0 select-none">
            <div className="w-full px-4 sm:px-6 lg:px-12">
              <div className="w-full max-w-7xl mx-auto pb-16 sm:pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Left Narrative */}
                  <div className="lg:col-span-6 space-y-6">
                    <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight text-black">
                      <span className="block font-normal text-black/80">{t("Geografi Kelas X", "Geography Grade X")}</span>
                      <span className="block font-bold text-black">{t("Dinamika Geosfer", "Geosphere Dynamics")}</span>
                    </h2>
                    <div className="space-y-4 text-sm sm:text-base md:text-[17px] text-black/85 leading-relaxed font-sans text-justify">
                      <p>
                        <strong className="text-black font-semibold">{t("Multimedia Interaktif (MMI) Geografi Kelas X SMA", "Interactive Multimedia (MMI) Geography Grade X")}</strong>{" "}
                        {t("adalah platform media pembelajaran digital terpadu yang dirancang khusus bagi peserta didik di", "is an integrated digital learning media platform designed specifically for students at")}{" "}
                        <strong className="text-black font-semibold">{appConfig.targetSchool.name}</strong>.{" "}
                        {t(
                          "Mengusung tema besar Dinamika Geosfer — Manusia, Ruang, dan Lingkungan, platform ini mengintegrasikan penjelasan materi terstruktur, video YouTube tersemat, serta peta tematik kontekstual.",
                          "Carrying the core theme Geosphere Dynamics — Humans, Space, and Environment, this platform integrates structured material explanations, embedded YouTube videos, and contextual thematic maps."
                        )}
                      </p>
                      <p>
                        {t("Dikembangkan oleh tim mahasiswa", "Developed by the student team of")}{" "}
                        <strong className="text-black font-semibold">{appConfig.institution}</strong>,{" "}
                        {t(
                          "media ini menerapkan alur pembelajaran berurutan dan evaluasi sumatif kognitif level C4 (menganalisis). Siswa tidak hanya menghafal fakta, melainkan dilatih mengkaji fenomena kebumian nyata—seperti dinamika lempeng tektonik, DAS Madiun, hingga interaksi ruang desa-kota—secara interaktif dan mandiri.",
                          "this media applies a sequential learning flow and C4 cognitive level (analyzing) summative evaluation. Students do not merely memorize facts, but are trained to examine real earth phenomena—such as tectonic plate dynamics, the Madiun watershed, and rural-urban spatial interactions—interactively and independently."
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Right Illustration (Gambar 6) */}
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

            {/* ===================== STATS BANNER (Palet Warna Biru) ===================== */}
            <div id="stats-section" className="relative w-full overflow-hidden bg-[#001F3F] group shadow-inner">
              <img
                alt="Ilustrasi Lanskap Geosfer Nusantara"
                className="object-cover object-center pointer-events-none transition-transform duration-1000 ease-out group-hover:scale-102 opacity-85"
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
              <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F]/75 via-[#003B5C]/45 to-[#001F3F]/75" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001F3F]/80 via-transparent to-[#001F3F]/80 pointer-events-none" />
              <div className="absolute inset-0 bg-radial-[circle_at_center] from-transparent via-[#001F3F]/25 to-[#001F3F]/65 pointer-events-none" />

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
                          {t("Bab Dinamika Geosfer", "Geosphere Dynamics Chapters")}
                        </p>
                        <span className="text-xs sm:text-sm text-white/85 block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                          {t("Litosfer, Pedosfer, Atmosfer, Hidrosfer, Biosfer, Antroposfer", "Lithosphere, Pedosphere, Atmosphere, Hydrosphere, Biosphere, Anthroposphere")}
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
          <section id="fitur-menarik" className="relative w-full bg-white text-black pt-16 sm:pt-20 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-12 select-none">
            <div className="w-full max-w-7xl mx-auto space-y-8 sm:space-y-10">
              {/* Heading */}
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-black">
                  <span className="font-normal text-black/80">Fitur Unggulan </span>
                  <span className="font-bold text-black">MMI Geografi Kelas X</span>
                </h2>
              </div>

              {/* Two Feature Cards */}
              <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
                {/* Card 1: Peta Tematik & Observasi Spasial */}
                <div className="group relative rounded-3xl border border-[#7FB3D5]/50 bg-[#EAEDED]/55 p-6 sm:p-8 lg:p-9 xl:p-10 flex flex-row items-center gap-5 sm:gap-8 lg:gap-7 xl:gap-9 shadow-[0_8px_30px_rgba(0,31,63,0.05)] hover:shadow-[0_16px_40px_rgba(0,59,92,0.1)] hover:border-[#005A8D]/60 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative w-32 sm:w-44 md:w-48 lg:w-44 xl:w-52 h-44 sm:h-60 md:h-64 lg:h-60 xl:h-72 aspect-[3/4] shrink-0 rounded-3xl flex items-center justify-center select-none overflow-hidden">
                    <img
                      alt="Fitur Peta Tematik MMI Geografi"
                      className="w-full h-full object-cover rounded-2xl transition-transform duration-500 ease-out group-hover:scale-105"
                      src="/images/card-peta-tematik-blue.jpg"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-3 sm:space-y-4">
                    <div>
                      <h3 className="font-sans text-xl sm:text-2xl lg:text-[23px] xl:text-[26px] font-bold text-black tracking-tight leading-tight whitespace-nowrap">
                        {t("Peta Tematik & Spasial", "Thematic & Spatial Maps")}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm md:text-[14px] text-black/80 mt-1 leading-snug">
                        {t("Eksplorasi Geospasial Skala Makro, Meso & Mikro", "Macro, Meso & Micro Scale Geospatial Exploration")}
                      </p>
                    </div>
                    <ul className="space-y-2.5 sm:space-y-3 pt-1">
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-black leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-black inline-block shrink-0 transition-colors"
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
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-black leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-black inline-block shrink-0 transition-colors"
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
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-black leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-black inline-block shrink-0 transition-colors"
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
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-black leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-black inline-block shrink-0 transition-colors"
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
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-black leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-black inline-block shrink-0 transition-colors"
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
                <div className="group relative rounded-3xl border border-[#7FB3D5]/50 bg-[#EAEDED]/55 p-6 sm:p-8 lg:p-9 xl:p-10 flex flex-row items-center gap-5 sm:gap-8 lg:gap-7 xl:gap-9 shadow-[0_8px_30px_rgba(0,31,63,0.05)] hover:shadow-[0_16px_40px_rgba(0,59,92,0.1)] hover:border-[#005A8D]/60 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative w-32 sm:w-44 md:w-48 lg:w-44 xl:w-52 h-44 sm:h-60 md:h-64 lg:h-60 xl:h-72 aspect-[3/4] shrink-0 rounded-3xl flex items-center justify-center select-none overflow-hidden">
                    <img
                      alt="Fitur Ruang Belajar 6 Sfera"
                      className="w-full h-full object-cover rounded-2xl transition-transform duration-500 ease-out group-hover:scale-105"
                      src="/images/feature-ruang-belajar-geosfer.jpg"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-3 sm:space-y-4">
                    <div>
                      <h3 className="font-sans text-xl sm:text-2xl lg:text-[23px] xl:text-[26px] font-bold text-black tracking-tight leading-tight whitespace-nowrap">
                        Ruang Belajar 6 Sfera
                      </h3>
                      <p className="font-sans text-xs sm:text-sm md:text-[14px] text-black/80 mt-1 leading-snug">
                        Modul Multimedia Terpadu &amp; Asesmen Kuis C4
                      </p>
                    </div>
                    <ul className="space-y-2.5 sm:space-y-3 pt-1">
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-black leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-black inline-block shrink-0 transition-colors"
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
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-black leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-black inline-block shrink-0 transition-colors"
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
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-black leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-black inline-block shrink-0 transition-colors"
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
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-black leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-black inline-block shrink-0 transition-colors"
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
                      <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[15px] font-medium text-black leading-snug">
                        <span
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-black inline-block shrink-0 transition-colors"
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

              {/* Collaboration CTA Banner (Palet Warna Biru) */}
              <div className="w-full relative overflow-hidden rounded-3xl border border-[#005A8D]/40 bg-[#001F3F] p-7 sm:p-9 lg:p-12 shadow-[0_16px_50px_rgba(0,31,63,0.28)] hover:border-[#7FB3D5]/50 transition-all duration-300">
                <div className="absolute top-0 left-0 bottom-0 w-full sm:w-4/5 md:w-3/5 lg:w-[58%] pointer-events-none select-none overflow-hidden">
                  <img
                    alt="Kolaborasi Edukasi Geografi SMAN 1 Mejayan dan UNESA"
                    className="object-cover object-left opacity-80 sm:opacity-90 transition-opacity"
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
                  <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F]/20 via-[#001F3F]/75 via-55% to-[#001F3F]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001F3F]/40 via-transparent to-[#001F3F]/40" />
                </div>

                <div className="relative z-10 w-full flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
                  <h3 className="font-sans text-2xl sm:text-3xl lg:text-[36px] font-bold text-white tracking-tight leading-tight max-w-xl drop-shadow-[0_3px_14px_rgba(0,31,63,0.9)]">
                    <span className="font-normal text-[#7FB3D5]">Mari Jelajahi Dinamika Geosfer Bersama </span>
                    <span className="block sm:inline">{appConfig.targetSchool.name} &amp; UNESA</span>
                  </h3>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
                    <Link
                      className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white text-black font-sans font-semibold text-xs sm:text-sm tracking-wide transition-transform duration-200 hover:scale-105 active:scale-95 shadow-md cursor-pointer whitespace-nowrap"
                      href="/capaian-pembelajaran"
                    >
                      <span
                        className="w-4 h-4 bg-black inline-block shrink-0"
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
                      <span>{t("Capaian Pembelajaran", "Learning Outcomes")}</span>
                    </Link>
                    <Link
                      className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#005A8D]/35 text-white border border-[#7FB3D5]/40 backdrop-blur-sm font-sans font-medium text-xs sm:text-sm tracking-wide transition-transform duration-200 hover:bg-[#005A8D]/55 hover:scale-105 active:scale-95 shadow-sm cursor-pointer whitespace-nowrap"
                      href="/ruang-belajar"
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
                      <span>Akses Ruang Belajar</span>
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
