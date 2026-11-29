"use client";

import React from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { appConfig } from "@/data/appConfig";
import { GraduationCap, Users, School, BookOpen, Compass, Award } from "lucide-react";

export default function TentangPage() {
  return (
    <>
      <AppNavbar />

      <main className="w-full bg-white text-[#1F1713] select-none">
        {/* Hero Section of Tentang */}
        <section className="w-full min-h-screen min-h-[100dvh] px-4 sm:px-6 lg:px-12 pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto space-y-8 sm:space-y-10 my-auto">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#EAE3D8] text-xs font-semibold text-[#5C4A3E] mb-2">
                <GraduationCap className="w-3.5 h-3.5 text-[#B84A28]" />
                Spesifikasi Teknis &amp; Arsitektur Sistem
              </span>
              <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-[#1F1713]">
                <span className="font-normal text-[#5C4A3E]">Tentang </span>
                <span className="font-bold text-[#1F1713]">MMI Geografi Kelas X SMA</span>
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-4 text-sm sm:text-base md:text-[17px] text-[#5C4A3E] leading-relaxed font-sans text-justify">
                <p>
                  <strong className="text-[#1F1713] font-semibold">{appConfig.projectName}</strong> adalah
                  inovasi media pembelajaran digital terpadu pada mata pelajaran Geografi Fase E (Kelas X SMA),
                  berfokus pada materi inti <strong className="text-[#1F1713] font-semibold">{appConfig.themeTitle}</strong>.
                </p>
                <p>
                  Sistem ini dikembangkan atas kerja sama kemitraan strategis dengan{" "}
                  <strong className="text-[#1F1713] font-semibold">{appConfig.targetSchool.name}</strong>, Kabupaten Madiun,
                  oleh tim peneliti dan pengembang dari program studi{" "}
                  <strong className="text-[#1F1713] font-semibold">{appConfig.institution}</strong> ({appConfig.academicYear}).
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
        <section className="w-full px-4 sm:px-6 lg:px-12 pt-16 sm:pt-20 pb-16 sm:pb-24 border-t border-[#EAE3D8] bg-[#FAF8F5]">
          <div className="w-full max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-[#1F1713]">
                <span className="font-normal text-[#5C4A3E]">Profil Mitra &amp; </span>
                <span className="font-bold text-[#1F1713]">Tim Pengembang UNESA</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {/* Card 1: Mitra Sekolah */}
              <div className="rounded-3xl border border-[#EAE3D8] bg-white p-7 sm:p-9 shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D8] flex items-center justify-center text-[#B84A28]">
                  <School className="w-6 h-6" />
                </div>
                <h3 className="font-sans text-2xl font-bold text-[#1F1713]">
                  {appConfig.targetSchool.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C4A3E] leading-relaxed">
                  Sekolah menengah atas rujukan di Kabupaten Madiun yang berkomitmen pada penguatan literasi digital,
                  pembelajaran berdiferensiasi Kurikulum Merdeka, serta pembinaan kompetensi geospasial peserta didik.
                </p>
                <div className="pt-2 border-t border-[#EAE3D8]/60 text-xs text-[#5C4A3E] space-y-1">
                  <p><strong>Alamat:</strong> {appConfig.targetSchool.address}</p>
                  <p><strong>Wilayah:</strong> {appConfig.targetSchool.district}, {appConfig.targetSchool.regency}, {appConfig.targetSchool.province}</p>
                </div>
              </div>

              {/* Card 2: Tim Pengembang UNESA */}
              <div className="rounded-3xl border border-[#EAE3D8] bg-white p-7 sm:p-9 shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D8] flex items-center justify-center text-[#B84A28]">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-sans text-2xl font-bold text-[#1F1713]">
                  Tim Penyusun &amp; Pengembang
                </h3>
                <p className="text-xs sm:text-sm text-[#5C4A3E] leading-relaxed">
                  {appConfig.institution}
                </p>
                <div className="pt-2 border-t border-[#EAE3D8]/60 space-y-2">
                  {appConfig.teamMembers.map((member, idx) => (
                    <div key={member.name} className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#1F1713]">{idx + 1}. {member.name}</span>
                      <span className="text-[#5C4A3E]">{member.role}</span>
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
