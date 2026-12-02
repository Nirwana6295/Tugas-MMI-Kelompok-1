"use client";

import React from "react";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { appConfig } from "@/data/appConfig";
import { useLanguage } from "@/context/LanguageContext";

export default function KontakPage() {
  const { t } = useLanguage();
  return (
    <>
      <AppNavbar />

      <main className="w-full bg-white text-black select-none">
        <section className="w-full min-h-[calc(100vh-5rem)] flex flex-col justify-center px-4 sm:px-6 lg:px-12 py-8 sm:py-10">
          <div className="w-full max-w-7xl mx-auto space-y-8 sm:space-y-10">
            {/* Header */}
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="font-sans text-2xl sm:text-3xl lg:text-[38px] tracking-tight leading-[1.6] text-black">
                <span className="font-normal text-black/80">{t("Kontak & ", "Contact & ")}</span>
                <span className="font-bold text-black">{t("Layanan Bantuan MMI Geografi", "MMI Geography Helpdesk")}</span>
              </h1>
            </div>

            {/* Content Grid (Tata letak selaras dengan halaman Tentang: narasi & kartu kiri, gambar kanan) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Narrative & Compact Contact Cards */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3 text-sm sm:text-base text-black/85 leading-relaxed text-justify">
                  <p>
                    {t(
                      "Hubungi tim fasilitasi kami untuk koordinasi kemitraan pembelajaran Geografi Kelas X di",
                      "Contact our facilitation team to coordinate Grade X Geography learning partnerships at"
                    )}{" "}
                    <strong className="text-black font-semibold">{appConfig.targetSchool.name}</strong>
                    {t(
                      ", pelaporan kendala teknis pemutaran video atau akses referensi ilmiah, maupun konsultasi pemanfaatan modul multimedia interaktif di kelas.",
                      ", report technical issues with video playback or scientific reference access, or consult on utilizing interactive multimedia modules in class."
                    )}
                  </p>
                  <p>
                    {t("Tim pengembang dari", "The development team from")}{" "}
                    <strong className="text-black font-semibold">
                      {t(appConfig.institution, "Bachelor of Educational Technology — State University of Surabaya (UNESA)")}
                    </strong>{" "}
                    {t(
                      "siap melayani pertanyaan guru dan peserta didik pada hari kerja (Senin–Jumat, 07.30–16.00 WIB) melalui kanal resmi di bawah ini.",
                      "is ready to assist teachers and students on weekdays (Monday–Friday, 07:30–16:00 WIB) through the official channels below."
                    )}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {/* Card 1: Alamat Mitra Sekolah */}
                  <div className="rounded-2xl bg-[#EAEDED]/55 border border-[#7FB3D5]/50 p-3 sm:p-3.5 flex items-center gap-3.5 shadow-[0_2px_12px_rgba(0,31,63,0.03)] transition-transform duration-200 hover:scale-[1.02]">
                    <img
                      alt={t("Ikon Lokasi", "Location Icon")}
                      width={20}
                      height={20}
                      className="w-5 h-5 object-contain shrink-0 brightness-0"
                      src="/gps.svg"
                    />
                    <div className="min-w-0">
                      <h3 className="font-sans text-xs sm:text-sm font-bold text-black leading-tight">
                        {t("Lokasi Mitra Sekolah", "Partner School Location")}
                      </h3>
                      <p className="font-sans text-[11px] sm:text-xs text-black/80 leading-snug mt-0.5">
                        {appConfig.targetSchool.name} — {appConfig.targetSchool.address}
                      </p>
                    </div>
                  </div>

                  {/* Card 2: WhatsApp Bantuan */}
                  <div className="rounded-2xl bg-[#EAEDED]/55 border border-[#7FB3D5]/50 p-3 sm:p-3.5 flex items-center gap-3.5 shadow-[0_2px_12px_rgba(0,31,63,0.03)] transition-transform duration-200 hover:scale-[1.02]">
                    <img
                      alt="WhatsApp"
                      width={20}
                      height={20}
                      className="w-5 h-5 object-contain shrink-0 brightness-0"
                      src="/whatsapp.svg"
                    />
                    <div className="min-w-0">
                      <h3 className="font-sans text-xs sm:text-sm font-bold text-black leading-tight">
                        {t("WhatsApp Layanan Bantuan", "WhatsApp Helpdesk")}
                      </h3>
                      <a
                        href={`https://wa.me/62${appConfig.contact.phone.replace(/^0/, "").replace(/\s+/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-[11px] sm:text-xs text-black/80 leading-snug hover:text-[#005A8D] transition-colors inline-block mt-0.5"
                      >
                        {appConfig.contact.phone}
                      </a>
                    </div>
                  </div>

                  {/* Card 3: Email Institusi */}
                  <div className="rounded-2xl bg-[#EAEDED]/55 border border-[#7FB3D5]/50 p-3 sm:p-3.5 flex items-center gap-3.5 shadow-[0_2px_12px_rgba(0,31,63,0.03)] transition-transform duration-200 hover:scale-[1.02]">
                    <img
                      alt="Email"
                      width={20}
                      height={20}
                      className="w-5 h-5 object-contain shrink-0 brightness-0"
                      src="/mail.svg"
                    />
                    <div className="min-w-0">
                      <h3 className="font-sans text-xs sm:text-sm font-bold text-black leading-tight">
                        {t("Email Resmi", "Official Email")}
                      </h3>
                      <a
                        href={`mailto:${appConfig.contact.email}`}
                        className="font-sans text-[11px] sm:text-xs text-black/80 leading-snug hover:text-[#005A8D] transition-colors inline-block mt-0.5"
                      >
                        {appConfig.contact.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Geography Helpdesk Image (Wide 4:3 selaras kanan-kiri) */}
              <div className="lg:col-span-6 flex items-stretch">
                <div className="w-full h-full min-h-[300px] rounded-3xl overflow-hidden shadow-lg border border-[#7FB3D5]/35">
                  <img
                    alt="Tim Layanan Informasi dan Fasilitasi Pembelajaran MMI Geografi"
                    width={1438}
                    height={1094}
                    className="w-full h-full object-cover object-center select-none transition-transform duration-500 ease-out hover:scale-105 cursor-pointer"
                    src="/images/kontak-geosfer-helpdesk.jpg"
                  />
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
