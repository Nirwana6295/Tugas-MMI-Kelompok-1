"use client";

import React, { useState, useEffect } from "react";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import { useLanguage } from "@/context/LanguageContext";
import {
  Gamepad2,
  Trophy,
  Timer,
  Flame,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Compass,
  Zap,
} from "lucide-react";

interface BlitzQuestion {
  prompt: string;
  options: string[];
  answer: string;
  sphere: string;
}

const blitzPool: BlitzQuestion[] = [
  {
    prompt: "Lempeng samudra (SiMa ±3,0 g/cm³) menunjam ke bawah lempeng benua membentuk palung di selatan Jawa. Proses ini disebut...",
    options: ["Subduksi", "Divergen", "Transform", "Orogenesa"],
    answer: "Subduksi",
    sphere: "Litosfer",
  },
  {
    prompt: "Patahan aktif yang membelah Pulau Sumatra dari Aceh hingga Teluk Semangko adalah...",
    options: ["Sesar Semangko", "Sesar Lembang", "Sesar Palu-Koro", "Sesar Opak"],
    answer: "Sesar Semangko",
    sphere: "Litosfer",
  },
  {
    prompt: "Gejala pascavulkanik berupa semburan air panas berkala di Sukabumi dikenal sebagai...",
    options: ["Geiser Cisolok", "Solfatar Bromo", "Mofet Dieng", "Kaldera Toba"],
    answer: "Geiser Cisolok",
    sphere: "Litosfer",
  },
  {
    prompt: "Horizon tanah yang paling kaya akan humus dan bahan organik permukaan adalah...",
    options: ["Horizon O & A", "Horizon B", "Horizon C", "Horizon R"],
    answer: "Horizon O & A",
    sphere: "Pedosfer",
  },
  {
    prompt: "Tanah subur di lereng Gunung Merapi yang terbentuk dari pelapukan abu vulkanik disebut...",
    options: ["Andosol / Vulkanik", "Organosol / Gambut", "Podsolik", "Mediteran Karst"],
    answer: "Andosol / Vulkanik",
    sphere: "Pedosfer",
  },
  {
    prompt: "Metode konservasi vegetatif di bibir terasering untuk mengikat agregat tanah menggunakan tanaman...",
    options: ["Rumput Vetiver", "Eceng Gondok", "Teratai Rawa", "Lumut Kerak"],
    answer: "Rumput Vetiver",
    sphere: "Pedosfer",
  },
  {
    prompt: "Lapisan atmosfer tempat terjadinya awan, hujan, dan badai petir adalah...",
    options: ["Troposfer", "Stratosfer", "Mesosfer", "Termosfer"],
    answer: "Troposfer",
    sphere: "Atmosfer",
  },
  {
    prompt: "Angin yang bertiup dari Benua Australia menuju Asia pada April–Oktober dan memicu musim kemarau di Jawa Timur adalah...",
    options: ["Angin Muson Timur", "Angin Muson Barat", "Angin Fohn", "Angin Darat"],
    answer: "Angin Muson Timur",
    sphere: "Atmosfer",
  },
  {
    prompt: "Pembangkit Listrik Tenaga Hibrid (PLTH) angin dan surya di pesisir DIY terletak di...",
    options: ["Pantai Pandansimo", "Pantai Parangtritis", "Pantai Kuta", "Pantai Anyer"],
    answer: "Pantai Pandansimo",
    sphere: "Atmosfer",
  },
  {
    prompt: "Batas Zona Ekonomi Eksklusif (ZEE) Indonesia menurut UNCLOS 1982 diukur sejauh...",
    options: ["200 mil laut", "12 mil laut", "24 mil laut", "350 mil laut"],
    answer: "200 mil laut",
    sphere: "Hidrosfer",
  },
  {
    prompt: "Danau kawah tiga warna di Pulau Flores yang termasuk tipe danau vulkanik adalah...",
    options: ["Danau Kelimutu", "Danau Singkarak", "Danau Poso", "Rawa Pening"],
    answer: "Danau Kelimutu",
    sphere: "Hidrosfer",
  },
  {
    prompt: "Pola aliran sungai yang menyebar menjauhi puncak kerucut gunung api disebut...",
    options: ["Radial Sentrifugal", "Dendritik", "Trellis", "Rektangular"],
    answer: "Radial Sentrifugal",
    sphere: "Hidrosfer",
  },
  {
    prompt: "Garis khayal yang memisahkan fauna tipe Asiatis (Paparan Sunda) dengan fauna Peralihan (Wallacea) adalah...",
    options: ["Garis Wallace", "Garis Weber", "Garis Khatulistiwa", "Garis Lintang"],
    answer: "Garis Wallace",
    sphere: "Biosfer",
  },
  {
    prompt: "Menurut Junghuhn, ketinggian 600–1.500 mdpl (kopi, teh, kina) termasuk dalam zona...",
    options: ["Zona Sedang", "Zona Panas", "Zona Sejuk", "Zona Dingin"],
    answer: "Zona Sedang",
    sphere: "Biosfer",
  },
  {
    prompt: "Studi kasus rehabilitasi hutan mangrove di Sulawesi Tengah dalam buku IPS Kelas X berlokasi di...",
    options: ["Desa Lalombi, Donggala", "Desa Banaran, Ponorogo", "Rungkut, Surabaya", "Mejayan, Madiun"],
    answer: "Desa Lalombi, Donggala",
    sphere: "Biosfer",
  },
  {
    prompt: "Menurut UU No. 26 Tahun 2007, proporsi minimal Ruang Terbuka Hijau (RTH) di wilayah kota adalah...",
    options: ["30%", "10%", "20%", "50%"],
    answer: "30%",
    sphere: "Antroposfer",
  },
  {
    prompt: "Kawasan aglomerasi industri manufaktur terkenal di Surabaya bagian tenggara adalah...",
    options: ["Rungkut (SIER)", "Cikarang", "Cilegon", "Batamindo"],
    answer: "Rungkut (SIER)",
    sphere: "Antroposfer",
  },
  {
    prompt: "Pekerja yang tinggal di Caruban/Mejayan dan pulang-pergi harian bekerja ke Kota Madiun disebut...",
    options: ["Komuter (Penglaju)", "Transmigran", "Urbanisan Permanen", "Emigran"],
    answer: "Komuter (Penglaju)",
    sphere: "Antroposfer",
  },
];

interface MatchPair {
  id: string;
  phenomenon: string;
  concept: string;
}

const matchPairsData: MatchPair[] = [
  { id: "1", phenomenon: "Gumuk Pasir Parangtritis", concept: "Litosfer • Sedimentasi Aeolis" },
  { id: "2", phenomenon: "Tanah Andosol Lereng Merapi", concept: "Pedosfer • Pelapukan Abu Vulkanik" },
  { id: "3", phenomenon: "Angin Muson Timur (Agustus)", concept: "Atmosfer • Puncak Kemarau Jatim" },
  { id: "4", phenomenon: "ZEE 200 Mil Laut (UNCLOS)", concept: "Hidrosfer • Hak Berdaulat Maritim" },
  { id: "5", phenomenon: "Anoa & Maleo di Sulawesi", concept: "Biosfer • Zona Peralihan Wallacea" },
  { id: "6", phenomenon: "Kawasan Industri Rungkut SIER", concept: "Antroposfer • Aglomerasi Industri" },
];

export default function GameGeografiPage() {
  const { t } = useLanguage();
  const [gameMode, setGameMode] = useState<"blitz" | "match">("blitz");

  // Blitz State
  const [blitzPlaying, setBlitzPlaying] = useState(false);
  const [blitzTimeLeft, setBlitzTimeLeft] = useState(60);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzStreak, setBlitzStreak] = useState(0);
  const [blitzIndex, setBlitzIndex] = useState(0);
  const [blitzQuestions, setBlitzQuestions] = useState<BlitzQuestion[]>(blitzPool);
  const [blitzBestScore, setBlitzBestScore] = useState(0);
  const [blitzFeedback, setBlitzFeedback] = useState<"correct" | "wrong" | null>(null);

  // Match State
  const [selectedPhenomenon, setSelectedPhenomenon] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchMoves, setMatchMoves] = useState(0);
  const [shuffledConcepts, setShuffledConcepts] = useState<MatchPair[]>([]);

  useEffect(() => {
    try {
      const best = localStorage.getItem("mmi_geo_blitz_best");
      if (best) setBlitzBestScore(Number(best) || 0);
    } catch {
      // ignore
    }
    setShuffledConcepts([...matchPairsData].sort(() => Math.random() - 0.5));
  }, []);

  useEffect(() => {
    if (!blitzPlaying) return;
    if (blitzTimeLeft <= 0) {
      setBlitzPlaying(false);
      if (blitzScore > blitzBestScore) {
        setBlitzBestScore(blitzScore);
        try {
          localStorage.setItem("mmi_geo_blitz_best", String(blitzScore));
        } catch {
          // ignore
        }
      }
      return;
    }
    const timer = setInterval(() => {
      setBlitzTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [blitzPlaying, blitzTimeLeft, blitzScore, blitzBestScore]);

  const startBlitz = () => {
    const shuffled = [...blitzPool].sort(() => Math.random() - 0.5).map((q) => ({
      ...q,
      options: [...q.options].sort(() => Math.random() - 0.5),
    }));
    setBlitzQuestions(shuffled);
    setBlitzIndex(0);
    setBlitzScore(0);
    setBlitzStreak(0);
    setBlitzTimeLeft(60);
    setBlitzFeedback(null);
    setBlitzPlaying(true);
  };

  const handleBlitzAnswer = (choice: string) => {
    if (!blitzPlaying) return;
    const current = blitzQuestions[blitzIndex % blitzQuestions.length];
    if (choice === current.answer) {
      const nextStreak = blitzStreak + 1;
      setBlitzStreak(nextStreak);
      setBlitzScore((prev) => prev + 10 + Math.min(nextStreak * 2, 10));
      setBlitzFeedback("correct");
    } else {
      setBlitzStreak(0);
      setBlitzFeedback("wrong");
    }
    setTimeout(() => {
      setBlitzFeedback(null);
      setBlitzIndex((prev) => prev + 1);
    }, 350);
  };

  const handleSelectConcept = (conceptId: string) => {
    if (!selectedPhenomenon || matchedIds.includes(conceptId)) return;
    setMatchMoves((prev) => prev + 1);
    if (selectedPhenomenon === conceptId) {
      setMatchedIds((prev) => [...prev, conceptId]);
    }
    setSelectedPhenomenon(null);
  };

  const resetMatch = () => {
    setMatchedIds([]);
    setSelectedPhenomenon(null);
    setMatchMoves(0);
    setShuffledConcepts([...matchPairsData].sort(() => Math.random() - 0.5));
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
                "Uji ketangkasan dan pemahaman konsep 6 Sfera Geosfer melalui tantangan kuis cepat 60 detik atau permainan mencocokkan fenomena geografis Indonesia.",
                "Test your speed and mastery of the 6 Geospheres through a 60-second blitz challenge or Indonesian geographical concept matching."
              )}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-5 py-3.5 shrink-0">
            <Trophy className="w-8 h-8 text-amber-400" />
            <div>
              <p className="text-[11px] text-[#7FB3D5] font-semibold uppercase">{t("Skor Terbaik Blitz", "Blitz High Score")}</p>
              <p className="text-2xl font-extrabold">{blitzBestScore}</p>
            </div>
          </div>
        </section>

        {/* Mode Switcher */}
        <div className="flex items-center justify-center">
          <div className="inline-flex p-1.5 rounded-full bg-white border border-[#7FB3D5]/50 shadow-sm">
            <button
              type="button"
              onClick={() => setGameMode("blitz")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                gameMode === "blitz" ? "bg-[#001F3F] text-white shadow-sm" : "text-black/75 hover:text-black"
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>{t("Tebak Cepat 60 Detik", "60-Second Blitz")}</span>
            </button>
            <button
              type="button"
              onClick={() => setGameMode("match")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                gameMode === "match" ? "bg-[#001F3F] text-white shadow-sm" : "text-black/75 hover:text-black"
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>{t("Cocokkan Fenomena Geosfer", "Match Geosphere Concepts")}</span>
            </button>
          </div>
        </div>

        {/* MODE 1: BLITZ */}
        {gameMode === "blitz" && (
          <section className="rounded-3xl bg-white border border-[#7FB3D5]/50 p-6 sm:p-10 shadow-sm">
            {!blitzPlaying ? (
              <div className="text-center space-y-5 max-w-lg mx-auto py-4">
                <div className="w-16 h-16 rounded-2xl bg-[#EBF5FB] text-[#005A8D] flex items-center justify-center mx-auto">
                  <Sparkles className="w-8 h-8" />
                </div>
                {blitzTimeLeft === 0 ? (
                  <>
                    <h2 className="text-2xl font-extrabold text-[#001F3F]">
                      {t("Waktu Habis! Skor Akhir Anda:", "Time's Up! Your Final Score:")} {blitzScore}
                    </h2>
                    <p className="text-sm text-black/75">
                      {blitzScore >= 100
                        ? t("Hebat! Penguasaan konsep 6 Sfera Geosfer Anda sangat cepat dan akurat.", "Awesome! Your 6-Geosphere mastery is fast and accurate.")
                        : t("Bagus! Coba mainkan lagi untuk mencetak rekor baru.", "Nice try! Play again to set a new high score.")}
                    </p>
                  </>
                ) : (
                  <>
                    <h2 className="text-2xl font-extrabold text-[#001F3F]">
                      {t("Siap Tantangan Geosfer 60 Detik?", "Ready for the 60-Second Geosphere Blitz?")}
                    </h2>
                    <p className="text-sm text-black/75">
                      {t(
                        "Jawab sebanyak mungkin soal cepat seputar Litosfer, Pedosfer, Atmosfer, Hidrosfer, Biosfer, dan Antroposfer dalam 60 detik. Jawaban beruntun memberi bonus kombo!",
                        "Answer as many rapid-fire questions across all 6 Geospheres in 60 seconds. Consecutive streaks earn combo bonuses!"
                      )}
                    </p>
                  </>
                )}
                <button
                  type="button"
                  onClick={startBlitz}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#001F3F] hover:bg-[#005A8D] text-white text-sm font-bold shadow-md transition-all cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  <span>{blitzTimeLeft === 0 ? t("Main Lagi", "Play Again") : t("Mulai Permainan", "Start Game")}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* HUD */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#7FB3D5]/40">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#EBF5FB] text-[#005A8D] text-xs font-bold uppercase">
                      {blitzQuestions[blitzIndex % blitzQuestions.length].sphere}
                    </span>
                    {blitzStreak >= 2 && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                        <Flame className="w-3.5 h-3.5" />
                        <span>Kombo ×{blitzStreak}</span>
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-4 py-1.5 rounded-full bg-[#F4F9FC] border border-[#7FB3D5]/50 text-xs font-bold text-[#001F3F]">
                      Skor: {blitzScore}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-mono text-xs font-bold ${
                        blitzTimeLeft <= 10 ? "bg-rose-600 text-white animate-pulse" : "bg-[#001F3F] text-white"
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      <span>{blitzTimeLeft}s</span>
                    </span>
                  </div>
                </div>

                {/* Question */}
                <h3 className="text-lg sm:text-xl font-bold text-[#001F3F] leading-snug">
                  {blitzQuestions[blitzIndex % blitzQuestions.length].prompt}
                </h3>

                {/* Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {blitzQuestions[blitzIndex % blitzQuestions.length].options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleBlitzAnswer(opt)}
                      className={`p-4 rounded-2xl border text-left text-sm font-semibold transition-all cursor-pointer ${
                        blitzFeedback === "correct" && opt === blitzQuestions[blitzIndex % blitzQuestions.length].answer
                          ? "bg-emerald-100 border-emerald-500 text-emerald-900"
                          : "bg-[#F8FBFD] hover:bg-[#EBF5FB] border-[#7FB3D5]/60 text-[#001F3F]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* MODE 2: MATCH */}
        {gameMode === "match" && (
          <section className="rounded-3xl bg-white border border-[#7FB3D5]/50 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#7FB3D5]/40">
              <div>
                <h2 className="text-lg font-bold text-[#001F3F]">
                  {t("Pasangkan Fenomena Nusantara dengan Sfera & Konsepnya", "Match Indonesian Phenomena to Their Geosphere Concepts")}
                </h2>
                <p className="text-xs text-black/70">
                  {t("Klik satu kartu fenomena di kiri, lalu klik pasangan konsepnya di kanan.", "Click a phenomenon card on the left, then click its matching concept on the right.")}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#EBF5FB] text-[#005A8D]">
                  {matchedIds.length}/{matchPairsData.length} Cocok • {matchMoves} Langkah
                </span>
                <button
                  type="button"
                  onClick={resetMatch}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#001F3F] text-white text-xs font-semibold hover:bg-[#005A8D] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t("Ulang", "Reset")}</span>
                </button>
              </div>
            </div>

            {matchedIds.length === matchPairsData.length ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <h3 className="text-2xl font-extrabold text-[#001F3F]">
                  {t("Sempurna! Semua Pasangan Geosfer Terhubung", "Perfect! All Geosphere Pairs Matched")}
                </h3>
                <p className="text-sm text-black/75">
                  {t(`Diselesaikan dalam ${matchMoves} langkah.`, `Completed in ${matchMoves} moves.`)}
                </p>
                <button
                  type="button"
                  onClick={resetMatch}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#001F3F] text-white text-xs font-bold hover:bg-[#005A8D] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t("Mainkan Lagi", "Play Again")}</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#005A8D]">
                    {t("1. Fenomena Geografis", "1. Geographical Phenomenon")}
                  </p>
                  {matchPairsData.map((p) => {
                    const isMatched = matchedIds.includes(p.id);
                    const isSelected = selectedPhenomenon === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => setSelectedPhenomenon(p.id)}
                        className={`w-full p-3.5 rounded-2xl border text-left text-xs sm:text-sm font-bold transition-all ${
                          isMatched
                            ? "bg-emerald-50 border-emerald-400 text-emerald-800 opacity-75 cursor-default"
                            : isSelected
                            ? "bg-[#001F3F] border-[#001F3F] text-white shadow-md cursor-pointer"
                            : "bg-[#F8FBFD] border-[#7FB3D5]/50 text-[#001F3F] hover:bg-[#EBF5FB] cursor-pointer"
                        }`}
                      >
                        {p.phenomenon}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#005A8D]">
                    {t("2. Sfera & Konsep Utama", "2. Sphere & Core Concept")}
                  </p>
                  {shuffledConcepts.map((c) => {
                    const isMatched = matchedIds.includes(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        disabled={isMatched || !selectedPhenomenon}
                        onClick={() => handleSelectConcept(c.id)}
                        className={`w-full p-3.5 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition-all ${
                          isMatched
                            ? "bg-emerald-50 border-emerald-400 text-emerald-800 opacity-75 cursor-default"
                            : selectedPhenomenon
                            ? "bg-white border-[#005A8D]/60 text-[#001F3F] hover:bg-[#EBF5FB] cursor-pointer"
                            : "bg-[#F4F9FC] border-[#7FB3D5]/40 text-black/60 cursor-not-allowed"
                        }`}
                      >
                        {c.concept}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      <AppFooter />
    </div>
  );
}
