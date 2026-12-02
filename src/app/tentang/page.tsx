"use client";

import React from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { appConfig } from "@/data/appConfig";
import { Users, School, BookOpen, Compass, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function TentangPage() {
  const { t } = useLanguage();
  return (
    <>
      <AppNavbar />

      <main className="w-full bg-white text-black select-none">
        {/* Hero Section of Tentang */}
        <section className="w-full min-h-[calc(100vh-5rem)] flex flex-col justify-center px-4 sm:px-6 lg:px-12 py-8 sm:py-10">
          <div className="w-full max-w-7xl mx-auto space-y-8 sm:space-y-10">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-black">
                <span className="font-normal text-black/80">{t("Tentang ", "About ")}</span>
                <span className="font-bold text-black">{t("MMI Geografi Kelas X SMA", "MMI Geography Grade X")}</span>
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4 text-sm sm:text-base md:text-[16.5px] text-black/85 leading-relaxed font-sans text-justify">
                  <p>
                    <strong className="text-black font-semibold">
                      {t(appConfig.projectName, "Website-Based Interactive Multimedia Development — Grade X Geography")}
                    </strong>{" "}
                    {t(
                      "adalah inovasi media pembelajaran digital terpadu pada mata pelajaran Geografi Fase E (Kelas X SMA), berfokus pada materi inti",
                      "is an integrated digital learning media innovation for Grade X Phase E Geography, focusing on the core topic"
                    )}{" "}
                    <strong className="text-black font-semibold">
                      {t(appConfig.themeTitle, "Geosphere Dynamics — Humans, Space, and Environment")}
                    </strong>.
                  </p>
                  <p>
                    {t(
                      "Sistem ini dikembangkan atas kerja sama kemitraan strategis dengan",
                      "This system was developed through a strategic partnership with"
                    )}{" "}
                    <strong className="text-black font-semibold">{appConfig.targetSchool.name}</strong>,{" "}
                    {t(
                      "Kabupaten Madiun, oleh tim peneliti dan pengembang dari program studi",
                      "Madiun Regency, by the research and development team from"
                    )}{" "}
                    <strong className="text-black font-semibold">
                      {t(appConfig.institution, "Bachelor of Educational Technology — State University of Surabaya (UNESA)")}
                    </strong> ({appConfig.academicYear}).
                  </p>
                  <p>
                    {t(
                      "Melalui prinsip Decoupled Content Architecture dan pelestarian tema visual antarmuka pengguna berstandar tinggi, media ini menyajikan 6 bab dinamika geosfer terstruktur, video pembelajaran acuan, referensi ilmiah terverifikasi, serta evaluasi sumatif berbasis taksonomi kognitif Bloom level C4 (menganalisis).",
                      "Through the Decoupled Content Architecture principle and high-standard user interface design, this media presents 6 structured geosphere dynamics chapters, reference learning videos, verified scientific references, and summative evaluations based on Bloom's Cognitive Taxonomy Level C4 (analyzing)."
                    )}
                  </p>
                </div>

                {/* Highlight Bar Sejajar dengan Bagian Bawah Gambar */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <div className="rounded-2xl bg-[#EAEDED]/65 border border-[#7FB3D5]/50 p-3.5 text-center">
                    <span className="block font-sans text-lg sm:text-xl font-bold text-[#001F3F]">
                      {t("6 Sfera", "6 Spheres")}
                    </span>
                    <span className="text-[11px] font-medium text-black/75">
                      {t("18 Sub-Materi", "18 Sub-Materials")}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-[#EAEDED]/65 border border-[#7FB3D5]/50 p-3.5 text-center">
                    <span className="block font-sans text-lg sm:text-xl font-bold text-[#001F3F]">
                      {t("Terpadu", "Integrated")}
                    </span>
                    <span className="text-[11px] font-medium text-black/75">
                      {t("Video & Referensi", "Videos & References")}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-[#EAEDED]/65 border border-[#7FB3D5]/50 p-3.5 text-center">
                    <span className="block font-sans text-lg sm:text-xl font-bold text-[#001F3F]">
                      HOTS C4
                    </span>
                    <span className="text-[11px] font-medium text-black/75">
                      {t("Asesmen Kognitif", "Cognitive Assessment")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex items-stretch">
                <div className="w-full h-full min-h-[320px] rounded-3xl overflow-hidden shadow-lg border border-[#7FB3D5]/30">
                  <img
                    alt="MMI Geografi Dinamika Geosfer SMA Negeri 1 Mejayan"
                    width={1438}
                    height={1094}
                    className="w-full h-full object-cover select-none transition-transform duration-500 ease-out hover:scale-105 cursor-pointer"
                    src="/images/about-geosfer-mmi.jpg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tim Pengembang & Profil Mitra */}
        <section className="w-full px-4 sm:px-6 lg:px-12 pt-16 sm:pt-20 pb-16 sm:pb-24 border-t border-[#7FB3D5]/30 bg-[#EAEDED]/55">
          <div className="w-full max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-black">
                <span className="font-normal text-black/80">{t("Profil Mitra & ", "Partners & ")}</span>
                <span className="font-bold text-black">{t("Tim Pengembang UNESA", "UNESA Development Team")}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {/* Card 1: Mitra Sekolah */}
              <div className="rounded-3xl border border-[#7FB3D5]/50 bg-white p-7 sm:p-9 shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EAEDED] border border-[#7FB3D5]/40 flex items-center justify-center text-[#005A8D]">
                  <School className="w-6 h-6" />
                </div>
                <h3 className="font-sans text-2xl font-bold text-black">
                  {appConfig.targetSchool.name}
                </h3>
                <p className="text-xs sm:text-sm text-black/80 leading-relaxed">
                  {t(
                    "Sekolah menengah atas rujukan di Kabupaten Madiun yang berkomitmen pada penguatan literasi digital, pembelajaran berdiferensiasi Kurikulum Merdeka, serta pembinaan kompetensi geospasial peserta didik.",
                    "A leading senior high school in Madiun Regency committed to strengthening digital literacy, Merdeka Curriculum differentiated learning, and fostering students' geospatial competence."
                  )}
                </p>
                <div className="pt-2 border-t border-[#7FB3D5]/30 text-xs text-black/80 space-y-1">
                  <p><strong>{t("Alamat:", "Address:")}</strong> {appConfig.targetSchool.address}</p>
                  <p><strong>{t("Wilayah:", "Region:")}</strong> {appConfig.targetSchool.district}, {appConfig.targetSchool.regency}, {appConfig.targetSchool.province}</p>
                  <p><strong>{t("Guru Pengampu Geografi Kelas X:", "Grade X Geography Teacher:")}</strong> Yasinta Mujiariskasari, S.Pd (NIP. 19930125 202521 2 099)</p>
                </div>
              </div>

              {/* Card 2: Tim Pengembang UNESA */}
              <div className="rounded-3xl border border-[#7FB3D5]/50 bg-white p-7 sm:p-9 shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EAEDED] border border-[#7FB3D5]/40 flex items-center justify-center text-[#005A8D]">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-sans text-2xl font-bold text-black">
                  {t("Tim Penyusun & Pengembang", "Authors & Development Team")}
                </h3>
                <p className="text-xs sm:text-sm text-black/80 leading-relaxed">
                  {t(appConfig.institution, "Bachelor of Educational Technology — State University of Surabaya (UNESA)")}
                </p>
                <div className="pt-2 border-t border-[#7FB3D5]/30 space-y-2">
                  {appConfig.teamMembers.map((member, idx) => (
                    <div key={member.name} className="flex items-center justify-between text-xs">
                      <span className="font-bold text-black">{idx + 1}. {member.name}</span>
                      <span className="text-black/75">{member.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </>
  );
}
