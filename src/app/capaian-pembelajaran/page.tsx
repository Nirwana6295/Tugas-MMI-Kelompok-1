"use client";

import React from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { useLanguage } from "@/context/LanguageContext";
import {
  BookOpen,
  CheckCircle2,
  Compass,
  Layers,
  Target,
  GraduationCap,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function CapaianPembelajaranPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FBFD] text-black">
      <AppNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Header Hero */}
        <section className="rounded-3xl bg-[#001F3F] text-white p-8 md:p-10 shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#7FB3D5]">
              <GraduationCap className="w-4 h-4" />
              <span>{t("Kurikulum Merdeka • Geografi Fase E (Kelas X SMA)", "Merdeka Curriculum • Geography Phase E (Grade X)")}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
              {t("Capaian Pembelajaran & Tujuan Pembelajaran", "Learning Outcomes & Objectives")}
            </h1>
            <p className="text-sm md:text-base text-white/85 leading-relaxed">
              {t(
                "Disusun secara terpadu berdasarkan Buku Guru IPS Kelas X, Buku Siswa IPS Kelas X (Kemendikbudristek), serta Modul Ajar Geografi Fase E SMA Negeri 1 Mejayan (Tahun Ajaran 2026/2027).",
                "Integrated from the Grade X Social Studies Teacher's Book, Student's Book (Kemendikbudristek), and SMA Negeri 1 Mejayan Phase E Geography Teaching Module (2026/2027)."
              )}
            </p>
          </div>
        </section>

        {/* Identitas Umum Modul */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: BookOpen,
              label: t("Satuan Pendidikan", "School"),
              value: "SMA Negeri 1 Mejayan",
            },
            {
              icon: Layers,
              label: t("Fase / Kelas", "Phase / Grade"),
              value: t("Fase E / Kelas X", "Phase E / Grade X"),
            },
            {
              icon: Clock,
              label: t("Alokasi Waktu", "Time Allocation"),
              value: t("15 JP (3 JP × 45 Menit)", "15 Learning Hours (3 × 45 Minutes)"),
            },
            {
              icon: Compass,
              label: t("Domain Utama", "Core Domain"),
              value: t("Dinamika Geosfer & SIG", "Geosphere Dynamics & GIS"),
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-[#7FB3D5]/40 p-5 shadow-sm flex items-start gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EBF5FB] text-[#005A8D] flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-black/60">{item.label}</p>
                <p className="text-sm font-bold text-[#001F3F] mt-0.5">{item.value}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Capaian Pembelajaran (2 Elemen Utama) */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-[#005A8D]" />
            <h2 className="text-xl md:text-2xl font-bold text-[#001F3F]">
              {t("Capaian Pembelajaran (CP) Fase E", "Phase E Learning Outcomes (CP)")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-[#7FB3D5]/50 p-6 shadow-sm space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EBF5FB] text-[#005A8D]">
                {t("Elemen 1: Pemahaman Konsep", "Element 1: Conceptual Understanding")}
              </span>
              <p className="text-sm text-black/80 leading-relaxed">
                {t(
                  "Pada akhir Fase E, murid memiliki kemampuan menjelaskan konsep dasar geografi, fenomena geografi fisik melalui litosfer, pedosfer, atmosfer, hidrosfer, biosfer, dan antroposfer sebagai ruang hidup, serta mengimplementasikan teknologi geospasial berupa peta, penginderaan jauh, dan Sistem Informasi Geografis (SIG) dalam menganalisis fenomena geosfer di lingkungan sekitar.",
                  "By the end of Phase E, students can explain fundamental geographical concepts, physical and human phenomena across the lithosphere, pedosphere, atmosphere, hydrosphere, biosphere, and anthroposphere as living spaces, and apply geospatial technologies (maps, remote sensing, and GIS) to analyze local geosphere phenomena."
                )}
              </p>
            </div>

            <div className="rounded-3xl bg-white border border-[#7FB3D5]/50 p-6 shadow-sm space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EBF5FB] text-[#005A8D]">
                {t("Elemen 2: Keterampilan Proses", "Element 2: Process Skills")}
              </span>
              <p className="text-sm text-black/80 leading-relaxed">
                {t(
                  "Mengamati fenomena kehidupan manusia dalam dimensi ruang dan waktu secara sistematis; membuat pertanyaan mandiri; mengumpulkan informasi dari sumber primer/sekunder (observasi, survei spasial, dan interpretasi citra); menarik simpulan; mengomunikasikan hasil analisis dalam media digital/non-digital; serta merefleksikan dan menyusun rencana tindak lanjut mitigasi.",
                  "Systematically observing human-environment phenomena across space and time; formulating inquiry questions; gathering primary/secondary data (field observation, spatial survey, image interpretation); drawing conclusions; communicating findings via digital/non-digital media; and reflecting on mitigation action plans."
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Tujuan Pembelajaran & Dimensi Profil Lulusan */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-3xl bg-white border border-[#7FB3D5]/50 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-[#001F3F]">
              {t("Tujuan Pembelajaran (Modul Ajar & Buku Panduan)", "Learning Objectives (Teaching Module & Textbooks)")}
            </h2>
            <ul className="space-y-3">
              {[
                t(
                  "Menjelaskan konsep dasar, prinsip, dan tiga pendekatan geografi (keruangan, kelingkungan, dan kompleks wilayah) dalam mengkaji fenomena geosfer.",
                  "Explain basic concepts, principles, and the three geographical approaches (spatial, ecological, and regional complex) in analyzing geosphere phenomena."
                ),
                t(
                  "Menganalisis dinamika perubahan litosfer, pedosfer, atmosfer, hidrosfer, biosfer, dan antroposfer serta dampaknya terhadap kehidupan manusia dan mitigasi bencana.",
                  "Analyze dynamics of the lithosphere, pedosphere, atmosphere, hydrosphere, biosphere, and anthroposphere, including human impacts and disaster mitigation."
                ),
                t(
                  "Memahami konsep dasar peta, syarat pembuatan peta, dan teknik overlay peta tematik daerah rawan bencana.",
                  "Understand fundamental cartography, map requirements, and thematic map overlay techniques for disaster-prone areas."
                ),
                t(
                  "Mengimplementasikan teknologi geospasial penginderaan jauh (interpretasi citra) dan Sistem Informasi Geografis (SIG) dalam kehidupan sehari-hari.",
                  "Implement remote sensing (image interpretation) and Geographic Information Systems (GIS) in daily spatial decision-making."
                ),
              ].map((goal, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-black/85 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#005A8D] shrink-0 mt-1" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#F4F9FC] border border-[#7FB3D5]/50 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#005A8D]" />
              <h2 className="text-lg font-bold text-[#001F3F]">
                {t("Dimensi Profil Lulusan", "Graduate Profile Dimensions")}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-black/85">
              {[
                t("1. Keimanan dan Ketakwaan terhadap Tuhan YME", "1. Faith and Piety toward Almighty God"),
                t("2. Penalaran Kritis (Evaluasi HOTS C4)", "2. Critical Reasoning (HOTS C4 Evaluation)"),
                t("3. Kolaborasi (Diskusi & Survei Spasial)", "3. Collaboration (Discussion & Spatial Survey)"),
                t("4. Komunikasi (Presentasi Peta & Laporan)", "4. Communication (Map & Report Presentation)"),
              ].map((dim, i) => (
                <li key={i} className="px-3.5 py-2.5 rounded-xl bg-white border border-[#7FB3D5]/30 font-medium">
                  {dim}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA ke Ruang Belajar */}
        <section className="rounded-3xl bg-[#001F3F] text-white p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
          <div>
            <h3 className="text-lg font-bold">
              {t("Siap Mempelajari 6 Bab Dinamika Geosfer?", "Ready to Explore the 6 Geosphere Chapters?")}
            </h3>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              {t(
                "Masuk ke Ruang Belajar untuk mengakses materi interaktif, video, artikel, dan kuis C4.",
                "Enter the Learning Room to access interactive materials, videos, articles, and C4 quizzes."
              )}
            </p>
          </div>
          <Link
            href="/ruang-belajar"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#001F3F] font-bold text-sm hover:bg-[#EBF5FB] transition-colors shrink-0"
          >
            <span>{t("Akses Ruang Belajar", "Access Learning Room")}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>

      <AppFooter />
    </div>
  );
}
