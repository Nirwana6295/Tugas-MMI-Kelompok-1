"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Check, Globe } from "lucide-react";
import { appConfig } from "@/data/appConfig";

interface AppNavbarProps {
  onSectionClick?: (sectionId: string) => void;
  activeSection?: string;
}

const languages = [
  { code: "id", name: "Bahasa Indonesia (ID)", flag: "🇮🇩" },
  { code: "en", name: "English (EN)", flag: "🇬🇧" },
];

export function AppNavbar({ onSectionClick, activeSection }: AppNavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("id");

  const navLinks = [
    { label: "Beranda", href: "/" },
    { label: "Materi 6 Sfera", href: "/ruang-belajar" },
    { label: "Peta Tematik & Spasial", href: "/jelajah-budaya" },
    { label: "Profil & Mitra", href: "/tentang" },
    { label: "Kontak", href: "/kontak" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white border-b border-[#EAE3D8] shadow-sm px-4 sm:px-6 lg:px-12 transition-[top] duration-200 before:content-[''] before:absolute before:bottom-full before:left-0 before:right-0 before:h-20 before:bg-white">
        <div className="w-full max-w-7xl mx-auto h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-sans text-base sm:text-lg tracking-wide transition-opacity hover:opacity-90"
          >
            <div className="w-8 h-8 rounded-full bg-[#1F1713] text-white flex items-center justify-center font-bold text-xs shadow-sm">
              GX
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#1F1713] text-sm sm:text-base leading-tight">
                MMI Geografi <span className="font-normal text-[#5C4A3E]">Kelas X</span>
              </span>
              <span className="text-[10px] text-[#A89D93] font-medium leading-none">
                {appConfig.targetSchool.name}
              </span>
            </div>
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
                        ? "bg-[#1F1713] text-white hover:bg-[#1F1713] hover:text-white font-semibold"
                        : "text-[#5C4A3E] font-medium hover:text-[#1F1713] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Language / Region Badge */}
            <div className="relative notranslate inline-block">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="group w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm select-none hover:scale-105 active:scale-95 bg-[#FAF8F5] hover:bg-[#F2ECE1] border-[#EAE3D8]"
                aria-expanded={langMenuOpen}
                aria-label="Pilih Bahasa"
                title="Pilih Bahasa"
              >
                <img
                  alt="Pilih Bahasa"
                  width="20"
                  height="20"
                  className="w-5 h-5 object-contain transition-transform duration-200 opacity-80 group-hover:opacity-100"
                  src="/language.svg"
                />
              </button>

              {langMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setLangMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-52 py-2 bg-white rounded-2xl shadow-xl border border-[#EAE3D8] z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-3.5 py-1.5 text-[11px] font-semibold text-[#5C4A3E] border-b border-[#EAE3D8]/50 uppercase tracking-wider">
                      Bahasa Pengantar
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
                            ? "bg-[#FAF8F5] text-[#1F1713] font-bold"
                            : "text-[#5C4A3E] hover:bg-[#FAF8F5] hover:text-[#1F1713]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </span>
                        {currentLang === lang.code && (
                          <Check className="w-3.5 h-3.5 text-[#B84A28]" />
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
              className="md:hidden p-2 rounded-full text-[#1F1713] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center bg-[#FAF8F5] border border-[#EAE3D8]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#1F1713]" />
              ) : (
                <Menu className="w-5 h-5 text-[#1F1713]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#EAE3D8] bg-white py-4 px-4 space-y-2 animate-in slide-in-from-top-2 duration-200">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#1F1713] text-white"
                      : "text-[#5C4A3E] hover:bg-[#FAF8F5] hover:text-[#1F1713]"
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
