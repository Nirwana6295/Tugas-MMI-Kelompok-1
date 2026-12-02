"use client";

import React from "react";
import Link from "next/link";
import { appConfig } from "@/data/appConfig";
import { useLanguage } from "@/context/LanguageContext";

export function AppFooter() {
  const { t } = useLanguage();
  const sferas = [
    { name: t("1. Dinamika Litosfer", "1. Lithosphere Dynamics"), href: "/ruang-belajar" },
    { name: t("2. Dinamika Pedosfer", "2. Pedosphere Dynamics"), href: "/ruang-belajar" },
    { name: t("3. Dinamika Atmosfer", "3. Atmosphere Dynamics"), href: "/ruang-belajar" },
    { name: t("4. Dinamika Hidrosfer", "4. Hydrosphere Dynamics"), href: "/ruang-belajar" },
    { name: t("5. Dinamika Biosfer", "5. Biosphere Dynamics"), href: "/ruang-belajar" },
    { name: t("6. Dinamika Antroposfer", "6. Anthroposphere Dynamics"), href: "/ruang-belajar" },
  ];

  return (
    <footer className="relative w-full bg-[#001F3F] text-[#EAEDED] border-t border-[#7FB3D5]/20 pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-12 select-none">
      {/* Top Ambient Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-[#005A8D]/30 to-transparent blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full max-w-7xl mx-auto space-y-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand & Project Identity */}
          <div className="lg:col-span-2 space-y-4">
            <Link className="inline-block group" href="/">
              <div className="font-sans text-xl sm:text-2xl tracking-wide">
                <span className="font-normal text-[#7FB3D5]">{t("MMI Geografi ", "MMI Geography ")}</span>
                <span className="font-bold text-white">{t("Kelas X SMA", "Grade X High School")}</span>
              </div>
            </Link>
            <p className="font-sans text-xs sm:text-sm text-[#EAEDED]/85 leading-relaxed max-w-sm">
              {t("Multimedia Interaktif Berbasis Website bertema", "Web-Based Interactive Multimedia themed")}{" "}
              <strong className="text-white">{t("Dinamika Geosfer", "Geosphere Dynamics")}</strong>{" "}
              {t("untuk peserta didik", "for students of")}{" "}
              <strong className="text-white">{appConfig.targetSchool.name}</strong>.{" "}
              {t("Dikembangkan oleh tim", "Developed by the team from")}{" "}
              <strong className="text-white">
                {t(appConfig.institution, "Bachelor of Educational Technology — State University of Surabaya (UNESA)")}
              </strong>.
            </p>
            <div className="pt-2 text-[11px] text-[#7FB3D5] space-y-1">
              <p className="font-semibold text-white">
                {t("Tim Penyusun UNESA (2026):", "UNESA Authoring Team (2026):")}
              </p>
              <p>{appConfig.teamMembers.map((m) => m.name).join(" • ")}</p>
            </div>
          </div>

          {/* 6 Sfera */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm font-bold tracking-wider uppercase text-white">
              {t("Sub Bab Geosfer", "Geosphere Sub-Chapters")}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#EAEDED]/80">
              {sferas.map((sfera) => (
                <li key={sfera.name}>
                  <Link
                    href={sfera.href}
                    className="hover:text-[#7FB3D5] transition-colors block py-0.5 text-left cursor-pointer active:scale-95"
                  >
                    {sfera.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Fitur Utama */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm font-bold tracking-wider uppercase text-white">
              {t("Fitur Utama", "Main Features")}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#EAEDED]/80">
              <li>
                <Link
                  className="hover:text-[#7FB3D5] transition-colors block py-0.5"
                  href="/ruang-belajar"
                >
                  {t("Menu Materi (6 Sfera)", "Materials Menu (6 Spheres)")}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#7FB3D5] transition-colors block py-0.5"
                  href="/ruang-belajar"
                >
                  {t("Kuis Evaluasi Kognitif C4", "C4 Cognitive Evaluation Quiz")}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#7FB3D5] transition-colors block py-0.5"
                  href="/tentang"
                >
                  {t("Profil Mitra & Pengembang", "Partners & Developers")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak & Sekolah */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm font-bold tracking-wider uppercase text-white">
              {t("Mitra & Kontak", "Partners & Contact")}
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-[#EAEDED]/85">
              <p className="leading-relaxed">
                <strong className="text-white block">{appConfig.targetSchool.name}</strong>
                {appConfig.targetSchool.address}
              </p>
              <p>
                <span className="font-bold text-[#7FB3D5]">Email: </span>
                <a
                  href={`mailto:${appConfig.contact.email}`}
                  className="text-[#EAEDED]/85 no-underline hover:text-white transition-colors inline-block"
                >
                  {appConfig.contact.email}
                </a>
              </p>
              <div className="pt-1.5 flex items-center gap-3">
                <a
                  href={`https://wa.me/62${appConfig.contact.phone.replace(/^0/, "").replace(/\s+/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#7FB3D5] text-[#001F3F] hover:bg-white transition-all duration-200 hover:scale-105 active:scale-95"
                  aria-label={t("WhatsApp Bantuan MMI Geografi", "MMI Geography WhatsApp Helpdesk")}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.14 0-.36.05-.55.26-.19.21-.72.7-.72 1.72s.74 2 0.84 2.14c.1.14 1.44 2.2 3.5 3.08.49.21.87.33 1.17.43.5.15.95.13 1.31.08.4-.06 1.22-.5 1.39-.98.17-.49.17-.9.12-.98-.05-.09-.19-.14-.4-.25s-1.22-.6-1.41-.67c-.19-.07-.33-.1-.47.1-.14.21-.55.69-.67.83-.13.14-.25.16-.46.05-.21-.1-.89-.33-1.7-1.05-.63-.56-1.05-1.26-1.18-1.47-.12-.21-.01-.33.09-.43.09-.1.21-.25.32-.38.1-.12.14-.21.21-.35.07-.14.03-.26-.02-.37-.05-.1-.47-1.14-.65-1.56-.17-.41-.35-.35-.48-.36l-.41-.01Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-[#7FB3D5]/20 pt-8 text-center text-xs text-[#7FB3D5]">
          <p>© 2026 MMI Geografi Kelas X — SMA Negeri 1 Mejayan &amp; S-1 Teknologi Pendidikan UNESA. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
