"use client";

import React from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";

export default function TentangPage() {
  return (
    <>
      <AppNavbar />

      <main className="w-full bg-white text-[#1F1713] select-none">
        {/* Hero Section of Tentang */}
        <section className="w-full min-h-screen min-h-[100dvh] px-4 sm:px-6 lg:px-12 pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto space-y-8 sm:space-y-10 my-auto">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-[#1F1713]">
                <span className="font-normal text-[#5C4A3E]">Tentang </span>
                <span className="font-bold text-[#1F1713]">Sanggar Sinau Budaya</span>
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-4 text-sm sm:text-base md:text-[17px] text-[#5C4A3E] leading-relaxed font-sans text-justify">
                <p>
                  <strong className="text-[#1F1713] font-semibold">Sanggar Sinau Budaya</strong> adalah
                  platform digital yang membantu kita mengenal dan menjaga kebudayaan Indonesia dari
                  Sabang sampai Merauke. Lewat riset yang terpercaya dan teknologi modern, platform ini
                  mengemas tradisi lokal jadi lebih seru dan relevan untuk anak muda bahkan semua kalangan.
                </p>
                <p>
                  Di sini, belajar budaya tidak cuma duduk manis mendengarkan teori di kelas. Para siswa
                  diajak untuk langsung turun tangan membuat karya nyata. Didampingi guru serta bekerja
                  sama langsung dengan para seniman dan sanggar daerah, Sanggar Sinau Budaya menjadi wadah
                  bagi generasi muda untuk menjaga warisan budaya bangsa agar tetap hidup dan tidak tergerus
                  zaman.
                </p>
              </div>

              <div className="lg:col-span-6 flex justify-center lg:justify-end items-center">
                <img
                  alt="Sanggar Sinau Budaya - Edukasi dan Pelestarian Kebudayaan Nusantara"
                  width={1438}
                  height={1094}
                  className="w-full max-w-lg lg:max-w-none h-auto object-contain select-none transition-transform duration-500 ease-out hover:scale-105 cursor-pointer"
                  src="/images/image-about-us.webp"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Fitur Menarik on Tentang */}
        <section className="w-full px-4 sm:px-6 lg:px-12 pt-16 sm:pt-20 pb-16 sm:pb-24 border-t border-[#EAE3D8]">
          <div className="w-full max-w-7xl mx-auto space-y-10 sm:space-y-14">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-[#1F1713]">
                <span className="font-normal text-[#5C4A3E]">Fitur Menarik </span>
                <span className="font-bold text-[#1F1713]">Sanggar Sinau Budaya</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-center">
              {/* Feature 1 */}
              <div className="flex flex-row items-center gap-5 sm:gap-7">
                <div className="relative w-32 sm:w-44 md:w-48 lg:w-40 xl:w-48 h-44 sm:h-60 md:h-64 lg:h-56 xl:h-64 shrink-0 flex items-center justify-center select-none overflow-hidden">
                  <img
                    alt="Fitur Jelajah Nusantara Sanggar Sinau Budaya"
                    className="w-full h-full object-contain transition-transform duration-500 ease-out hover:scale-105"
                    src="/images/feature-umum-portrait-clean.webp"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#1F1713]">
                    Jelajah Nusantara
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C4A3E] leading-relaxed">
                    Eksplorasi ragam kebudayaan, rumah adat, tarian, busana, dan senjata tradisional 38 provinsi di Nusantara secara interaktif.
                  </p>
                  <Link
                    href="/jelajah-budaya"
                    className="inline-block pt-1 text-xs sm:text-sm font-semibold text-[#B84A28] hover:underline"
                  >
                    Buka Jelajah Nusantara →
                  </Link>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex flex-row items-center gap-5 sm:gap-7">
                <div className="relative w-32 sm:w-44 md:w-48 lg:w-40 xl:w-48 h-44 sm:h-60 md:h-64 lg:h-56 xl:h-64 shrink-0 flex items-center justify-center select-none overflow-hidden">
                  <img
                    alt="Fitur Ruang Belajar Sanggar Sinau Budaya"
                    className="w-full h-full object-contain transition-transform duration-500 ease-out hover:scale-105"
                    src="/images/feature-pembelajaran-portrait-rounded.webp"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#1F1713]">
                    Ruang Belajar
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C4A3E] leading-relaxed">
                    Platform belajar mandiri dan terpandu dengan modul interaktif, evaluasi berkala, dan penugasan proyek kreatif budaya.
                  </p>
                  <Link
                    href="/ruang-belajar"
                    className="inline-block pt-1 text-xs sm:text-sm font-semibold text-[#B84A28] hover:underline"
                  >
                    Masuk Ruang Belajar →
                  </Link>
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
