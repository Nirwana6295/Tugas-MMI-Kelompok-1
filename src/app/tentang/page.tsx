"use client";

import React from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { appConfig } from "@/data/appConfig";
import { Users, School, BookOpen, Compass, Award } from "lucide-react";

export default function TentangPage() {
  return (
    <>
      <AppNavbar />

      <main className="w-full bg-white text-black select-none">
        {/* Hero Section of Tentang */}
        <section className="w-full min-h-[calc(100vh-5rem)] px-4 sm:px-6 lg:px-12 pt-10 sm:pt-12 md:pt-14 pb-16 sm:pb-20">
          <div className="w-full max-w-7xl mx-auto space-y-12 sm:space-y-14">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-black">
                <span className="font-normal text-black/80">Tentang </span>
                <span className="font-bold text-black">MMI Geografi Kelas X SMA</span>
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-2 sm:pt-4">
              <div className="lg:col-span-6 space-y-4 text-sm sm:text-base md:text-[17px] text-black/85 leading-relaxed font-sans text-justify">
                <p>
                  <strong className="text-black font-semibold">{appConfig.projectName}</strong> adalah
                  inovasi media pembelajaran digital terpadu pada mata pelajaran Geografi Fase E (Kelas X SMA),
                  berfokus pada materi inti <strong className="text-black font-semibold">{appConfig.themeTitle}</strong>.
                </p>
                <p>
                  Sistem ini dikembangkan atas kerja sama kemitraan strategis dengan{" "}
                  <strong className="text-black font-semibold">{appConfig.targetSchool.name}</strong>, Kabupaten Madiun,
                  oleh tim peneliti dan pengembang dari program studi{" "}
                  <strong className="text-black font-semibold">{appConfig.institution}</strong> ({appConfig.academicYear}).
                </p>
                <p>
                  Melalui prinsip <em>Decoupled Content Architecture</em> dan pelestarian tema visual antarmuka pengguna
                  berstandar tinggi, media ini menyajikan 6 bab dinamika geosfer terstruktur, visualisasi peta tematik
                  berlisensi sah, video pembelajaran acuan, serta evaluasi sumatif berbasis taksonomi kognitif Bloom level C4 (menganalisis).
                </p>
              </div>

              <div className="lg:col-span-6 flex justify-center lg:justify-end items-center">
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
        </section>

        {/* Tim Pengembang & Profil Mitra */}
        <section className="w-full px-4 sm:px-6 lg:px-12 pt-16 sm:pt-20 pb-16 sm:pb-24 border-t border-[#7FB3D5]/30 bg-[#EAEDED]/55">
          <div className="w-full max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-black">
                <span className="font-normal text-black/80">Profil Mitra &amp; </span>
                <span className="font-bold text-black">Tim Pengembang UNESA</span>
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
                  Sekolah menengah atas rujukan di Kabupaten Madiun yang berkomitmen pada penguatan literasi digital,
                  pembelajaran berdiferensiasi Kurikulum Merdeka, serta pembinaan kompetensi geospasial peserta didik.
                </p>
                <div className="pt-2 border-t border-[#7FB3D5]/30 text-xs text-black/80 space-y-1">
                  <p><strong>Alamat:</strong> {appConfig.targetSchool.address}</p>
                  <p><strong>Wilayah:</strong> {appConfig.targetSchool.district}, {appConfig.targetSchool.regency}, {appConfig.targetSchool.province}</p>
                </div>
              </div>

              {/* Card 2: Tim Pengembang UNESA */}
              <div className="rounded-3xl border border-[#7FB3D5]/50 bg-white p-7 sm:p-9 shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EAEDED] border border-[#7FB3D5]/40 flex items-center justify-center text-[#005A8D]">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-sans text-2xl font-bold text-black">
                  Tim Penyusun &amp; Pengembang
                </h3>
                <p className="text-xs sm:text-sm text-black/80 leading-relaxed">
                  {appConfig.institution}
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
