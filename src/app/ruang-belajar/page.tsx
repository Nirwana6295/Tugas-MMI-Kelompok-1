"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import {
  BookOpen,
  Award,
  Compass,
  Sparkles,
} from "lucide-react";
import { allGeosphereLessons } from "@/lib/curriculumData";
import { ContextualLessonViewer } from "@/components/learning/ContextualLessonViewer";
import { SpatialExplorer } from "@/components/map/SpatialExplorer";
import { C4QuizPlayer } from "@/components/quiz/C4QuizPlayer";

export default function RuangBelajarPage() {
  const [activeTab, setActiveTab] = useState<"modul" | "spatial" | "kuis">("modul");
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);
  const [selectedTopicIndex, setSelectedTopicIndex] = useState(0);

  const chapters = Object.values(allGeosphereLessons);
  const currentChapter = chapters[selectedChapterIndex] || chapters[0];
  const currentTopic = currentChapter?.subMaterials?.[selectedTopicIndex] || currentChapter?.subMaterials?.[0];

  return (
    <>
      <AppNavbar />

      <main className="w-full min-h-screen bg-white text-[#1F1713] select-none">
        {/* Top Header of Ruang Belajar */}
        <section className="w-full bg-[#FAF8F5] border-b border-[#EAE3D8] pt-14 pb-10 px-4 sm:px-6 lg:px-12">
          <div className="w-full max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#EAE3D8] text-xs font-semibold text-[#5C4A3E] mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#B84A28]" />
                  Portal Pembelajaran &amp; Evaluasi Budaya Nusantara
                </span>
                <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-[#1F1713]">
                  <span className="font-normal text-[#5C4A3E]">Ruang Belajar </span>
                  <span className="font-bold text-[#1F1713]">Sanggar Sinau Budaya</span>
                </h1>
                <p className="font-sans text-xs sm:text-sm text-[#5C4A3E] max-w-xl mt-1">
                  Eksplorasi materi kebudayaan dan dinamika geosfer nusantara terpadu, lengkap dengan observasi spasial dan asesmen sumatif.
                </p>
              </div>

              {/* Mode Switcher Tabs */}
              <div className="flex items-center p-1.5 rounded-full bg-white border border-[#EAE3D8] shadow-sm self-start md:self-auto">
                <button
                  onClick={() => setActiveTab("modul")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    activeTab === "modul"
                      ? "bg-[#1F1713] text-white shadow-sm"
                      : "text-[#5C4A3E] hover:text-[#1F1713]"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Modul Pembelajaran</span>
                </button>
                <button
                  onClick={() => setActiveTab("spatial")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    activeTab === "spatial"
                      ? "bg-[#1F1713] text-white shadow-sm"
                      : "text-[#5C4A3E] hover:text-[#1F1713]"
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Peta Spasial GIS</span>
                </button>
                <button
                  onClick={() => setActiveTab("kuis")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    activeTab === "kuis"
                      ? "bg-[#1F1713] text-white shadow-sm"
                      : "text-[#5C4A3E] hover:text-[#1F1713]"
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Asesmen Kuis C4</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Tab 1: Modul Pembelajaran */}
        {activeTab === "modul" && currentChapter && currentTopic && (
          <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
            {/* Chapter Selector */}
            <div className="mb-8">
              <p className="text-xs font-bold text-[#5C4A3E] uppercase tracking-wider mb-3">
                Pilih Bab Modul
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {chapters.map((chap, idx) => (
                  <button
                    key={chap.slug}
                    onClick={() => {
                      setSelectedChapterIndex(idx);
                      setSelectedTopicIndex(0);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      selectedChapterIndex === idx
                        ? "bg-[#FAF8F5] border-[#B84A28] shadow-sm ring-1 ring-[#B84A28]"
                        : "bg-white border-[#EAE3D8] hover:border-[#D4C8B8]"
                    }`}
                  >
                    <span className="text-[11px] font-semibold text-[#5C4A3E] block">
                      Modul {idx + 1}
                    </span>
                    <span className="font-sans text-sm font-bold text-[#1F1713] block truncate">
                      {chap.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sub-Material Pills */}
            <div className="mb-6 flex flex-wrap items-center gap-2 pb-2">
              <span className="text-xs font-semibold text-[#5C4A3E] mr-2">
                Submateri:
              </span>
              {currentChapter.subMaterials.map((sub, sIdx) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedTopicIndex(sIdx)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedTopicIndex === sIdx
                      ? "bg-[#1F1713] text-white shadow-sm"
                      : "bg-[#FAF8F5] border border-[#EAE3D8] text-[#5C4A3E] hover:bg-[#F2ECE1] hover:text-[#1F1713]"
                  }`}
                >
                  {sub.title}
                </button>
              ))}
            </div>

            {/* Viewer Component */}
            <div className="rounded-3xl border border-[#EAE3D8] overflow-hidden bg-slate-950 p-2 sm:p-4 shadow-lg">
              <ContextualLessonViewer
                chapter={currentChapter}
                subMaterial={currentTopic}
              />
            </div>
          </section>
        )}

        {/* Tab 2: Peta Spasial GIS */}
        {activeTab === "spatial" && (
          <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
            <div className="rounded-3xl border border-[#EAE3D8] overflow-hidden bg-slate-950 p-2 sm:p-4 shadow-lg">
              <SpatialExplorer />
            </div>
          </section>
        )}

        {/* Tab 3: Asesmen Kuis C4 */}
        {activeTab === "kuis" && currentChapter && (
          <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
            <div className="rounded-3xl border border-[#EAE3D8] overflow-hidden bg-slate-950 p-4 sm:p-6 shadow-lg">
              <C4QuizPlayer chapterSlug={currentChapter.slug} />
            </div>
          </section>
        )}
      </main>

      <AppFooter />
    </>
  );
}
