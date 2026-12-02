"use client";

import React, { useState, useEffect } from "react";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { useLanguage } from "@/context/LanguageContext";
import {
  Gamepad2,
  Trophy,
  RotateCcw,
  CheckCircle2,
  Compass,
  Layers,
  Star,
} from "lucide-react";

type SphereKey = "Litosfer" | "Pedosfer" | "Atmosfer" | "Hidrosfer" | "Biosfer" | "Antroposfer";

interface SortItem {
  id: string;
  label: string;
  labelEn: string;
  sphere: SphereKey;
}

const sphereLabelsEn: Record<SphereKey, string> = {
  Litosfer: "Lithosphere",
  Pedosfer: "Pedosphere",
  Atmosfer: "Atmosphere",
  Hidrosfer: "Hydrosphere",
  Biosfer: "Biosphere",
  Antroposfer: "Anthroposphere",
};

const sortItemsData: SortItem[] = [
  { id: "s1", label: "Subduksi Lempeng Indo-Australia & Palung Jawa", labelEn: "Indo-Australian Plate Subduction & Java Trench", sphere: "Litosfer" },
  { id: "s2", label: "Patahan Aktif Sesar Semangko & Sesar Lembang", labelEn: "Active Semangko & Lembang Fault Lines", sphere: "Litosfer" },
  { id: "s3", label: "Tanah Vulkanik Andosol di Lereng Merapi", labelEn: "Volcanic Andosol Soil on Mount Merapi Slopes", sphere: "Pedosfer" },
  { id: "s4", label: "Konservasi Terasering & Rumput Vetiver", labelEn: "Terracing Conservation & Vetiver Grass", sphere: "Pedosfer" },
  { id: "s5", label: "Angin Muson Timur Pemicu Kemarau Jawa Timur", labelEn: "East Monsoon Wind Triggering East Java Dry Season", sphere: "Atmosfer" },
  { id: "s6", label: "Lapisan Ozon (O₃) Penyerap Sinar UV Stratosfer", labelEn: "Stratospheric Ozone Layer (O₃) Absorbing UV Rays", sphere: "Atmosfer" },
  { id: "s7", label: "Batas ZEE 200 Mil Laut Menurut UNCLOS 1982", labelEn: "200-Nautical-Mile EEZ Boundary under UNCLOS 1982", sphere: "Hidrosfer" },
  { id: "s8", label: "Danau Kawah Tiga Warna Kelimutu, Flores", labelEn: "Tri-Colored Kelimutu Crater Lake, Flores", sphere: "Hidrosfer" },
  { id: "s9", label: "Garis Wallace & Weber Pembatas Fauna Nusantara", labelEn: "Wallace & Weber Biogeographic Lines in Indonesia", sphere: "Biosfer" },
  { id: "s10", label: "Rehabilitasi Mangrove Desa Lalombi, Donggala", labelEn: "Mangrove Rehabilitation in Lalombi, Donggala", sphere: "Biosfer" },
  { id: "s11", label: "Aglomerasi Kawasan Industri Rungkut (SIER)", labelEn: "Rungkut Industrial Estate Agglomeration (SIER)", sphere: "Antroposfer" },
  { id: "s12", label: "Kewajiban Ruang Terbuka Hijau 30% (UU 26/2007)", labelEn: "Mandatory 30% Urban Green Open Space (Law 26/2007)", sphere: "Antroposfer" },
];

const sphereBuckets: SphereKey[] = [
  "Litosfer",
  "Pedosfer",
  "Atmosfer",
  "Hidrosfer",
  "Biosfer",
  "Antroposfer",
];

interface MemoryCard {
  uid: string;
  pairId: string;
  text: string;
  textEn: string;
  kind: "fenomena" | "konsep";
}

const memoryPairs = [
  { pairId: "m1", fenomena: "Gumuk Pasir Parangtritis", fenomenaEn: "Parangtritis Sand Dunes", konsep: "Sedimentasi Aeolis (Litosfer)", konsepEn: "Aeolian Sedimentation (Lithosphere)" },
  { pairId: "m2", fenomena: "Horizon O & A Tanah", fenomenaEn: "Soil Horizons O & A", konsep: "Lapisan Humus Subur (Pedosfer)", konsepEn: "Fertile Humus Layer (Pedosphere)" },
  { pairId: "m3", fenomena: "PLTH Pantai Pandansimo", fenomenaEn: "Pandansimo Coastal Wind Power", konsep: "Energi Angin Pesisir (Atmosfer)", konsepEn: "Coastal Wind Energy (Atmosphere)" },
  { pairId: "m4", fenomena: "Banjir Koridor Bogor–Jakarta", fenomenaEn: "Bogor–Jakarta Corridor Flooding", konsep: "Dinamika DAS Ciliwung (Hidrosfer)", konsepEn: "Ciliwung Watershed Dynamics (Hydrosphere)" },
  { pairId: "m5", fenomena: "Zonasi Ketinggian Junghuhn", fenomenaEn: "Junghuhn Altitude Zonation", konsep: "Kopi–Teh 600–1.500 m (Biosfer)", konsepEn: "Coffee–Tea 600–1,500 m (Biosphere)" },
  { pairId: "m6", fenomena: "Penglaju Caruban–Madiun", fenomenaEn: "Caruban–Madiun Commuters", konsep: "Mobilitas Komuter (Antroposfer)", konsepEn: "Commuter Mobility (Anthroposphere)" },
];

export default function GameGeografiPage() {
  const { lang, t } = useLanguage();
  const [gameMode, setGameMode] = useState<"sort" | "memory">("sort");

  // Mode 1: Klasifikasi 6 Sfera (Adil: 12 kartu, 10 poin per kartu benar, maks 120 poin)
  const [deck, setDeck] = useState<SortItem[]>([]);
  const [deckIndex, setDeckIndex] = useState(0);
  const [sortScore, setSortScore] = useState(0);
  const [sortCorrect, setSortCorrect] = useState(0);
  const [sortFeedback, setSortFeedback] = useState<string | null>(null);
  const [bestSortScore, setBestSortScore] = useState(0);

  // Mode 2: Kartu Memori Flip 6 Sfera
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [memoryMoves, setMemoryMoves] = useState(0);

  const initSortGame = () => {
    setDeck([...sortItemsData].sort(() => Math.random() - 0.5));
    setDeckIndex(0);
    setSortScore(0);
    setSortCorrect(0);
    setSortFeedback(null);
  };

  const initMemoryGame = () => {
    const raw: MemoryCard[] = [];
    memoryPairs.forEach((p) => {
      raw.push({ uid: `${p.pairId}-a`, pairId: p.pairId, text: p.fenomena, textEn: p.fenomenaEn, kind: "fenomena" });
      raw.push({ uid: `${p.pairId}-b`, pairId: p.pairId, text: p.konsep, textEn: p.konsepEn, kind: "konsep" });
    });
    setCards(raw.sort(() => Math.random() - 0.5));
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMemoryMoves(0);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mmi_geo_sort_best");
      if (saved) setBestSortScore(Number(saved) || 0);
    } catch {
      // ignore
    }
    initSortGame();
    initMemoryGame();
  }, []);

  const handleChooseBucket = (bucket: SphereKey) => {
    if (deckIndex >= deck.length || sortFeedback) return;
    const current = deck[deckIndex];
    const isRight = current.sphere === bucket;
    const nextScore = isRight ? sortScore + 10 : sortScore;
    const itemLabel = lang === "en" ? current.labelEn : current.label;
    const sphereLabel = lang === "en" ? sphereLabelsEn[current.sphere] : current.sphere;
    if (isRight) {
      setSortScore(nextScore);
      setSortCorrect((prev) => prev + 1);
      setSortFeedback(t(`Benar! "${itemLabel}" termasuk ${sphereLabel}.`, `Correct! "${itemLabel}" belongs to ${sphereLabel}.`));
    } else {
      setSortFeedback(t(`Kurang tepat. "${itemLabel}" seharusnya masuk ${sphereLabel}.`, `Not quite. "${itemLabel}" belongs to ${sphereLabel}.`));
    }

    setTimeout(() => {
      setSortFeedback(null);
      const nextIdx = deckIndex + 1;
      setDeckIndex(nextIdx);
      if (nextIdx >= deck.length && nextScore > bestSortScore) {
        setBestSortScore(nextScore);
        try {
          localStorage.setItem("mmi_geo_sort_best", String(nextScore));
        } catch {
          // ignore
        }
      }
    }, 900);
  };

  const handleFlipCard = (card: MemoryCard) => {
    if (flippedUids.length >= 2 || flippedUids.includes(card.uid) || matchedPairIds.includes(card.pairId)) {
      return;
    }
    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemoryMoves((prev) => prev + 1);
      const [firstUid, secondUid] = nextFlipped;
      const firstCard = cards.find((c) => c.uid === firstUid);
      const secondCard = cards.find((c) => c.uid === secondUid);
      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        setMatchedPairIds((prev) => [...prev, firstCard.pairId]);
        setFlippedUids([]);
      } else {
        setTimeout(() => setFlippedUids([]), 750);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FBFD] text-black">
      <AppNavbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 space-y-8">
        {/* Header Hero */}
        <section className="rounded-3xl bg-[#001F3F] text-white p-7 sm:p-9 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#7FB3D5]">
              <Gamepad2 className="w-4 h-4" />
              <span>{t("Arena Edukasi Interaktif • Geografi Kelas X", "Interactive Learning Arena • Grade X Geography")}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {t("Game Geografi Nusantara", "Archipelago Geography Game")}
            </h1>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              {t(
                "Belajar sambil bermain secara adil tanpa kejar-kejaran klik: klasifikasikan 12 fenomena geografis Indonesia ke 6 Sfera atau taklukkan papan Kartu Memori Geosfer.",
                "Play and learn fairly without button-spamming: classify 12 Indonesian geographical phenomena into the 6 Geospheres or solve the Geosphere Memory Card board."
              )}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-5 py-3.5 shrink-0">
            <Trophy className="w-8 h-8 text-amber-400" />
            <div>
              <p className="text-[11px] text-[#7FB3D5] font-semibold uppercase">{t("Skor Terbaik Klasifikasi", "Best Classification Score")}</p>
              <p className="text-2xl font-extrabold">{bestSortScore} / 120</p>
            </div>
          </div>
        </section>

        {/* Mode Switcher */}
        <div className="flex items-center justify-center">
          <div className="inline-flex p-1.5 rounded-full bg-white border border-[#7FB3D5]/50 shadow-sm">
            <button
              type="button"
              onClick={() => setGameMode("sort")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                gameMode === "sort" ? "bg-[#001F3F] text-white shadow-sm" : "text-black/75 hover:text-black"
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>{t("Klasifikasi 6 Sfera (Skor Adil 0–120)", "6-Sphere Classification (0–120)")}</span>
            </button>
            <button
              type="button"
              onClick={() => setGameMode("memory")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                gameMode === "memory" ? "bg-[#001F3F] text-white shadow-sm" : "text-black/75 hover:text-black"
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>{t("Kartu Memori Geosfer", "Geosphere Memory Cards")}</span>
            </button>
          </div>
        </div>

        {/* MODE 1: KLASIFIKASI 6 SFERA */}
        {gameMode === "sort" && (
          <section className="rounded-3xl bg-white border border-[#7FB3D5]/50 p-6 sm:p-10 shadow-sm space-y-6">
            {deckIndex >= deck.length && deck.length > 0 ? (
              <div className="text-center space-y-4 py-6 max-w-md mx-auto">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
                <h2 className="text-2xl font-extrabold text-[#001F3F]">
                  {t("Permainan Selesai!", "Game Completed!")}
                </h2>
                <p className="text-sm text-black/80">
                  {t(
                    `Anda mengklasifikasikan ${sortCorrect} dari ${deck.length} fenomena dengan benar.`,
                    `You classified ${sortCorrect} out of ${deck.length} phenomena correctly.`
                  )}
                </p>
                <div className="inline-block px-6 py-3 rounded-2xl bg-[#001F3F] text-white text-2xl font-extrabold">
                  {t("Skor Akhir:", "Final Score:")} {sortScore} / 120
                </div>
                <div>
                  <button
                    type="button"
                    onClick={initSortGame}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#005A8D] hover:bg-[#003B5C] text-white text-xs sm:text-sm font-bold cursor-pointer shadow-md"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t("Mainkan Ulang", "Play Again")}</span>
                  </button>
                </div>
              </div>
            ) : deck.length > 0 ? (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#7FB3D5]/40 text-xs font-bold">
                  <span className="text-[#005A8D]">
                    {t("Kartu", "Card")} {deckIndex + 1} / {deck.length}
                  </span>
                  <span className="px-3.5 py-1 rounded-full bg-[#001F3F] text-white">
                    {t("Skor:", "Score:")} {sortScore} / 120
                  </span>
                </div>

                {/* Active Phenomenon Card */}
                <div className="rounded-2xl bg-[#F4F9FC] border-2 border-[#7FB3D5]/60 p-6 text-center space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#005A8D]">
                    {t("Termasuk Sfera Manakah Fenomena Ini?", "Which Geosphere Does This Phenomenon Belong To?")}
                  </p>
                  <h3 className="text-lg sm:text-2xl font-extrabold text-[#001F3F]">
                    {lang === "en" ? deck[deckIndex].labelEn : deck[deckIndex].label}
                  </h3>
                  {sortFeedback && (
                    <p className="text-xs sm:text-sm font-bold text-[#005A8D] pt-1">
                      {sortFeedback}
                    </p>
                  )}
                </div>

                {/* 6 Sphere Buckets */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {sphereBuckets.map((bucket) => (
                    <button
                      key={bucket}
                      type="button"
                      disabled={Boolean(sortFeedback)}
                      onClick={() => handleChooseBucket(bucket)}
                      className="p-4 rounded-2xl border border-[#7FB3D5]/60 bg-white hover:bg-[#001F3F] hover:text-white text-[#001F3F] font-bold text-sm transition-all cursor-pointer shadow-sm disabled:opacity-60"
                    >
                      {lang === "en" ? sphereLabelsEn[bucket] : bucket}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </section>
        )}

        {/* MODE 2: KARTU MEMORI FLIP */}
        {gameMode === "memory" && (
          <section className="rounded-3xl bg-white border border-[#7FB3D5]/50 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#7FB3D5]/40">
              <div>
                <h2 className="text-lg font-bold text-[#001F3F]">
                  {t("Kartu Memori Fenomena & Konsep 6 Sfera", "6-Sphere Memory Card Board")}
                </h2>
                <p className="text-xs text-black/70">
                  {t("Buka 2 kartu yang saling berpasangan antara fenomena Nusantara dan konsep geosfernya.", "Flip 2 matching cards pairing Indonesian phenomena with their geosphere concepts.")}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#EBF5FB] text-[#005A8D]">
                  {matchedPairIds.length}/{memoryPairs.length} {t("Pasang", "Pairs")} • {memoryMoves} {t("Langkah", "Moves")}
                </span>
                <button
                  type="button"
                  onClick={initMemoryGame}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#001F3F] text-white text-xs font-semibold hover:bg-[#005A8D] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t("Acak Ulang", "Shuffle")}</span>
                </button>
              </div>
            </div>

            {matchedPairIds.length === memoryPairs.length ? (
              <div className="text-center py-8 space-y-3">
                <div className="flex items-center justify-center gap-1 text-amber-400">
                  <Star className="w-8 h-8 fill-amber-400" />
                  <Star className={`w-8 h-8 ${memoryMoves <= 12 ? "fill-amber-400" : "text-slate-300"}`} />
                  <Star className={`w-8 h-8 ${memoryMoves <= 8 ? "fill-amber-400" : "text-slate-300"}`} />
                </div>
                <h3 className="text-2xl font-extrabold text-[#001F3F]">
                  {t("Luar Biasa! Semua 6 Pasangan Ditemukan", "Awesome! All 6 Pairs Matched")}
                </h3>
                <p className="text-sm text-black/75">
                  {t(`Selesai dalam ${memoryMoves} langkah.`, `Completed in ${memoryMoves} moves.`)}
                </p>
                <button
                  type="button"
                  onClick={initMemoryGame}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#001F3F] text-white text-xs font-bold hover:bg-[#005A8D] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t("Main Lagi", "Play Again")}</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {cards.map((card) => {
                  const isFlipped = flippedUids.includes(card.uid) || matchedPairIds.includes(card.pairId);
                  const isMatched = matchedPairIds.includes(card.pairId);
                  return (
                    <button
                      key={card.uid}
                      type="button"
                      onClick={() => handleFlipCard(card)}
                      className={`min-h-[110px] p-3.5 rounded-2xl border-2 text-center flex items-center justify-center transition-all cursor-pointer ${
                        isMatched
                          ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                          : isFlipped
                          ? "bg-white border-[#005A8D] text-[#001F3F] shadow-md"
                          : "bg-[#001F3F] border-[#001F3F] text-white hover:bg-[#003B5C]"
                      }`}
                    >
                      {isFlipped ? (
                        <span className="text-xs font-bold leading-snug">{lang === "en" ? card.textEn : card.text}</span>
                      ) : (
                        <Compass className="w-7 h-7 text-[#7FB3D5]" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>

      <AppFooter />
    </div>
  );
}
