"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Check, Globe, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { appConfig } from "@/data/appConfig";
import { useLanguage, AppLanguage } from "@/context/LanguageContext";
import { useThemeAndAudio } from "@/context/ThemeAndAudioContext";

interface AppNavbarProps {
  onSectionClick?: (sectionId: string) => void;
  activeSection?: string;
  userRole?: string;
  userName?: string;
}

const languages: { code: AppLanguage; name: string; flag: string }[] = [
  { code: "id", name: "Bahasa Indonesia (ID)", flag: "🇮🇩" },
  { code: "en", name: "English (EN)", flag: "🇬🇧" },
];

export function AppNavbar({ onSectionClick, activeSection }: AppNavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const { lang: currentLang, setLang: setCurrentLang, t } = useLanguage();
  const { theme, toggleTheme, isMusicPlaying, toggleMusic } = useThemeAndAudio();

  const navLinks = [
    { label: t("Beranda", "Home"), href: "/" },
    { label: t("Materi 6 Sfera", "6 Spheres"), href: "/ruang-belajar" },
    { label: t("Game Geografi", "Geo Game"), href: "/game-geografi" },
    { label: t("Profil & Mitra", "About & Partners"), href: "/tentang" },
    { label: t("Kontak", "Contact"), href: "/kontak" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white border-b border-[#EAEDED] shadow-sm px-4 sm:px-6 lg:px-12 transition-[top] duration-200 before:content-[''] before:absolute before:bottom-full before:left-0 before:right-0 before:h-20 before:bg-white">
        <div className="w-full max-w-7xl mx-auto h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group inline-flex flex-col font-sans tracking-wide transition-opacity hover:opacity-85"
          >
            <span className="font-bold text-black text-base sm:text-lg leading-tight">
              {t("MMI Geografi", "MMI Geography")} <span className="font-normal text-black">{t("Kelas X", "Grade X")}</span>
            </span>
            <span className="text-[11px] text-black/80 font-medium leading-none mt-0.5">
              {appConfig.targetSchool.name}
            </span>
          </Link>

          {/* Right Action & Navigation */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 sm:gap-1.5 lg:gap-2">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-4 sm:px-5 py-2 rounded-full font-sans text-xs sm:text-sm tracking-wide transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer whitespace-nowrap inline-flex items-center justify-center ${
                      isActive
                        ? "bg-black text-white hover:bg-black hover:text-white font-semibold"
                        : "text-black font-medium hover:text-black hover:bg-[#EAEDED]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Study Music Toggle (Slow Ambient) */}
            <button
              type="button"
              onClick={toggleMusic}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm select-none hover:scale-105 active:scale-95 ${
                isMusicPlaying
                  ? "bg-[#005A8D] text-white border-[#005A8D]"
                  : "bg-[#EAEDED]/60 hover:bg-[#EAEDED] text-black border-black/15"
              }`}
              aria-label={isMusicPlaying ? t("Matikan Musik Belajar", "Mute Study Music") : t("Putar Musik Belajar", "Play Study Music")}
              title={isMusicPlaying ? t("Musik Belajar Aktif (Klik untuk Jeda)", "Study Music On (Click to Pause)") : t("Putar Musik Belajar Santai", "Play Relaxing Study Music")}
            >
              {isMusicPlaying ? <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" /> : <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm select-none hover:scale-105 active:scale-95 bg-[#EAEDED]/60 hover:bg-[#EAEDED] text-black border-black/15"
              aria-label={theme === "dark" ? t("Mode Terang", "Light Mode") : t("Mode Gelap", "Dark Mode")}
              title={theme === "dark" ? t("Beralih ke Mode Terang", "Switch to Light Mode") : t("Beralih ke Mode Gelap", "Switch to Dark Mode")}
            >
              {theme === "dark" ? <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            {/* Language / Region Badge */}
            <div className="relative notranslate inline-block">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="group w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm select-none hover:scale-105 active:scale-95 bg-[#EAEDED]/60 hover:bg-[#EAEDED] border-black/15"
                aria-expanded={langMenuOpen}
                aria-label={t("Pilih Bahasa", "Select Language")}
                title={t("Pilih Bahasa", "Select Language")}
              >
                <img
                  alt={t("Pilih Bahasa", "Select Language")}
                  width="20"
                  height="20"
                  className="w-5 h-5 object-contain transition-transform duration-200 brightness-0"
                  src="/language.svg"
                />
              </button>

              {langMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setLangMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-52 py-2 bg-white rounded-2xl shadow-xl border border-[#EAEDED] z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-3.5 py-1.5 text-[11px] font-semibold text-black border-b border-[#EAEDED] uppercase tracking-wider">
                      {t("Bahasa Pengantar", "Language")}
                    </div>
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setCurrentLang(lang.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-2 text-left text-xs font-medium flex items-center justify-between transition-colors ${
                          currentLang === lang.code
                            ? "bg-[#EAEDED] text-black font-bold"
                            : "text-black/80 hover:bg-[#EAEDED]/60 hover:text-black"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </span>
                        {currentLang === lang.code && (
                          <Check className="w-3.5 h-3.5 text-[#005A8D]" />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-full text-black transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center bg-[#EAEDED]/60 border border-black/15"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-black" />
              ) : (
                <Menu className="w-5 h-5 text-black" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#EAEDED] bg-white py-4 px-4 space-y-2 animate-in slide-in-from-top-2 duration-200">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-black text-white"
                      : "text-black hover:bg-[#EAEDED]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>
      <div className="h-16 sm:h-20" aria-hidden="true" />
    </>
  );
}
