"use client";

import React from "react";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";

export default function KontakPage() {
  return (
    <>
      <AppNavbar />

      <main className="w-full min-h-screen bg-white text-[#1F1713] select-none">
        <section className="w-full min-h-screen min-h-[100dvh] px-4 sm:px-6 lg:px-12 pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto space-y-8 sm:space-y-10 my-auto">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-[#1F1713]">
                <span className="font-normal text-[#5C4A3E]">Kontak </span>
                <span className="font-bold text-[#1F1713]">Sanggar Sinau Budaya</span>
              </h1>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Customer Service Team Image */}
              <div className="lg:col-span-6 flex justify-center items-center">
                <img
                  alt="Tim Layanan Informasi dan Pelanggan Sanggar Sinau Budaya"
                  width={1467}
                  height={1072}
                  className="w-full max-w-lg lg:max-w-none h-auto object-contain select-none transition-transform duration-500 ease-out hover:scale-105 cursor-pointer"
                  src="/images/cheerful-customer-service-team.webp"
                />
              </div>

              {/* Right Contact Cards */}
              <div className="lg:col-span-6 space-y-6">
                <p className="font-sans text-sm sm:text-base text-[#5C4A3E] leading-relaxed">
                  Hubungi kami untuk kolaborasi pelestarian budaya, kemitraan sekolah, atau informasi seputar program pembelajaran Nusantara.
                </p>

                <div className="space-y-3.5 sm:space-y-4">
                  {/* Card 1: Alamat */}
                  <div className="rounded-2xl sm:rounded-3xl bg-[#FAF8F5] border border-[#EAE3D8] p-4 sm:p-5 flex items-center gap-4 sm:gap-5 shadow-[0_4px_20px_rgba(31,23,19,0.02)] transition-transform duration-200 hover:scale-105">
                    <img
                      alt="Ikon Lokasi"
                      width={32}
                      height={32}
                      className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
                      src="/gps.svg"
                    />
                    <div className="space-y-0.5 min-w-0">
                      <h3 className="font-sans text-base sm:text-lg font-bold text-[#1F1713]">
                        Alamat
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[#5C4A3E] leading-relaxed pt-0.5">
                        DIwek gg3, Kec. DIwek, Kab. Jombang, Jawa Timur
                      </p>
                    </div>
                  </div>

                  {/* Card 2: WhatsApp */}
                  <div className="rounded-2xl sm:rounded-3xl bg-[#FAF8F5] border border-[#EAE3D8] p-4 sm:p-5 flex items-center gap-4 sm:gap-5 shadow-[0_4px_20px_rgba(31,23,19,0.02)] transition-transform duration-200 hover:scale-105">
                    <img
                      alt="Ikon WhatsApp"
                      width={32}
                      height={32}
                      className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
                      src="/whatsapp.svg"
                    />
                    <div className="space-y-0.5 min-w-0">
                      <h3 className="font-sans text-base sm:text-lg font-bold text-[#1F1713]">
                        Telepon / WhatsApp
                      </h3>
                      <div className="pt-0.5">
                        <a
                          href="https://wa.me/6285608673357"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-sans text-xs sm:text-sm text-[#5C4A3E] leading-relaxed hover:text-[#B84A28] transition-colors inline-block"
                        >
                          0856 0867 3357
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Email */}
                  <div className="rounded-2xl sm:rounded-3xl bg-[#FAF8F5] border border-[#EAE3D8] p-4 sm:p-5 flex items-center gap-4 sm:gap-5 shadow-[0_4px_20px_rgba(31,23,19,0.02)] transition-transform duration-200 hover:scale-105">
                    <img
                      alt="Ikon Email"
                      width={32}
                      height={32}
                      className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
                      src="/mail.svg"
                    />
                    <div className="space-y-0.5 min-w-0">
                      <h3 className="font-sans text-base sm:text-lg font-bold text-[#1F1713]">
                        Email
                      </h3>
                      <div className="pt-0.5">
                        <a
                          href="mailto:rikoandri00@gmail.com"
                          className="font-sans text-xs sm:text-sm text-[#5C4A3E] leading-relaxed hover:text-[#B84A28] transition-colors inline-block"
                        >
                          rikoandri00@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>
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
