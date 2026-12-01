"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import {
  BookOpen,
  Award,
  Play,
  Volume2,
  VolumeX,
  CheckCircle2,
  Lock,
  Unlock,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  RotateCcw,
  Check,
  X,
  FileText,
  AlertCircle,
  ExternalLink,
  Library,
  LogOut,
  User,
} from "lucide-react";
import { geosferChapters, GeosferChapter, SubMaterial } from "@/data/geosferData";
import { c4QuizBank, QuizQuestion } from "@/data/quizData";

interface StudentUser {
  name: string;
  email: string;
  gender: "Laki-laki" | "Perempuan";
  role: string;
  loggedInAt: string;
}

export default function RuangBelajarPage() {
  const [activeTab, setActiveTab] = useState<"materi" | "kuis">("materi");
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);
  const [selectedSubIndex, setSelectedSubIndex] = useState(0);

  // Audio Player State
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  // Progress State (Client-Side Persistence via LocalStorage)
  const [completedSubMaterials, setCompletedSubMaterials] = useState<string[]>([]);
  const [studentName, setStudentName] = useState("Peserta Didik");

  // Student Login / Auth Gate State (2-Step Google Flow like sanggar-sinau-budaya)
  const [authLoaded, setAuthLoaded] = useState(false);
  const [currentUser, setCurrentUser] = useState<StudentUser | null>(null);
  const [loginStep, setLoginStep] = useState<"google" | "profile">("google");
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState<StudentUser[]>([]);
  const [googleEmailInput, setGoogleEmailInput] = useState("");
  const [googleModalError, setGoogleModalError] = useState("");
  const [loginName, setLoginName] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginGender, setLoginGender] = useState<"Laki-laki" | "Perempuan">("Laki-laki");
  const [loginRole, setLoginRole] = useState("Siswa Kelas X");
  const [loginError, setLoginError] = useState("");

  // Quiz State
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const currentChapter = geosferChapters[selectedChapterIndex];
  const currentSub = currentChapter.subMaterials[selectedSubIndex];

  // Load user auth, registered users list & progress from localStorage
  useEffect(() => {
    try {
      const savedRegistered = localStorage.getItem("geospatialx_registered_users");
      if (savedRegistered) {
        const parsedList: StudentUser[] = JSON.parse(savedRegistered);
        if (Array.isArray(parsedList)) {
          setRegisteredUsers(parsedList);
        }
      }

      const savedUser = localStorage.getItem("geospatialx_student_user");
      if (savedUser) {
        const parsedUser: StudentUser = JSON.parse(savedUser);
        if (parsedUser?.name) {
          setCurrentUser(parsedUser);
          setStudentName(parsedUser.name);
        }
      }

      const saved = localStorage.getItem("geospatialx_student_progress");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.completed_submaterials) {
          setCompletedSubMaterials(parsed.completed_submaterials);
        }
        if (parsed.student_name && !savedUser) {
          setStudentName(parsed.student_name);
        }
      }
    } catch (e) {
      console.warn("Could not load from localStorage", e);
    } finally {
      setAuthLoaded(true);
    }
  }, []);

  // Select or submit Google Email in Step 1 Modal
  const handleGoogleAccountSelect = (email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setGoogleModalError("Masukkan alamat email Google yang valid (contoh: nama@gmail.com).");
      return;
    }

    setGoogleModalError("");
    setShowGoogleModal(false);

    const existing = registeredUsers.find(
      (u) => u.email.toLowerCase() === cleanEmail
    );

    if (existing) {
      // Returning user: log directly into Ruang Belajar
      try {
        localStorage.setItem("geospatialx_student_user", JSON.stringify(existing));
        localStorage.setItem(
          "geospatialx_student_progress",
          JSON.stringify({
            student_name: existing.name,
            completed_submaterials: completedSubMaterials,
            updated_at: new Date().toISOString(),
          })
        );
      } catch (err) {
        console.warn("Could not save user session", err);
      }
      setCurrentUser(existing);
      setStudentName(existing.name);
    } else {
      // First-time user: go to Step 2 (Input Data Pengguna)
      setLoginEmail(cleanEmail);
      setLoginStep("profile");
    }
  };

  // Profile Submit Handler (Step 2)
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = loginName.trim();
    const trimmedEmail = loginEmail.trim();

    if (!trimmedName) {
      setLoginError("Nama lengkap wajib diisi sebelum masuk ke Ruang Belajar.");
      return;
    }
    if (!trimmedEmail) {
      setLoginError("Alamat Email (Google) wajib diisi.");
      return;
    }

    const user: StudentUser = {
      name: trimmedName,
      email: trimmedEmail,
      gender: loginGender,
      role: loginRole,
      loggedInAt: new Date().toISOString(),
    };

    const updatedList = [
      ...registeredUsers.filter((u) => u.email.toLowerCase() !== trimmedEmail.toLowerCase()),
      user,
    ];

    try {
      localStorage.setItem("geospatialx_registered_users", JSON.stringify(updatedList));
      localStorage.setItem("geospatialx_student_user", JSON.stringify(user));
      localStorage.setItem(
        "geospatialx_student_progress",
        JSON.stringify({
          student_name: trimmedName,
          completed_submaterials: completedSubMaterials,
          updated_at: new Date().toISOString(),
        })
      );
    } catch (err) {
      console.warn("Could not save user session", err);
    }

    setRegisteredUsers(updatedList);
    setLoginError("");
    setCurrentUser(user);
    setStudentName(trimmedName);
  };

  // Logout Handler
  const handleLogout = () => {
    try {
      localStorage.removeItem("geospatialx_student_user");
    } catch (err) {
      console.warn("Could not remove user session", err);
    }
    setCurrentUser(null);
    setLoginStep("google");
    setLoginName("");
    setLoginEmail("");
    setGoogleEmailInput("");
  };

  // Save progress to localStorage
  const markSubMaterialCompleted = (id: string) => {
    if (!completedSubMaterials.includes(id)) {
      const updated = [...completedSubMaterials, id];
      setCompletedSubMaterials(updated);
      try {
        localStorage.setItem(
          "geospatialx_student_progress",
          JSON.stringify({
            student_name: studentName,
            completed_submaterials: updated,
            updated_at: new Date().toISOString(),
          })
        );
      } catch (e) {
        console.warn("Could not save to localStorage", e);
      }
    }
  };

  // Check if all submaterials in current chapter are completed (Alur Gating FR-06)
  const isChapterCompleted = currentChapter.subMaterials.every((sub) =>
    completedSubMaterials.includes(sub.id)
  );

  // Filter quiz questions for current chapter
  const chapterQuestions = c4QuizBank.filter(
    (q) => q.chapter_id === currentChapter.id
  );

  // Audio Play/Pause Handler
  const toggleAudio = (url: string) => {
    if (isPlayingAudio && audioElement) {
      audioElement.pause();
      setIsPlayingAudio(false);
    } else {
      if (audioElement) {
        audioElement.pause();
      }
      const audio = new Audio(url);
      audio.play();
      audio.onended = () => setIsPlayingAudio(false);
      setAudioElement(audio);
      setIsPlayingAudio(true);
    }
  };

  // Stop audio when changing chapter or tab
  useEffect(() => {
    if (audioElement) {
      audioElement.pause();
      setIsPlayingAudio(false);
    }
  }, [selectedChapterIndex, activeTab]);

  // Calculate Quiz Score
  const calculateScore = () => {
    if (chapterQuestions.length === 0) return 0;
    let correct = 0;
    chapterQuestions.forEach((q) => {
      if (userAnswers[q.question_id] === q.correct_option) {
        correct++;
      }
    });
    return Math.round((correct / chapterQuestions.length) * 100);
  };

  if (!authLoaded) {
    return (
      <>
        <AppNavbar />
        <main className="w-full min-h-[calc(100vh-5rem)] bg-white" />
        <AppFooter />
      </>
    );
  }

  if (!currentUser) {
    return (
      <>
        <AppNavbar />

        <main className="w-full bg-white text-black select-none">
          <section className="w-full min-h-[calc(100vh-5rem)] flex flex-col justify-center px-4 sm:px-6 lg:px-12 py-8 sm:py-10">
            <div className="w-full max-w-6xl mx-auto space-y-8 sm:space-y-10">
              {/* Header */}
              <div className="text-center max-w-3xl mx-auto">
                <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-black">
                  <span className="font-normal text-black/80">Masuk ke </span>
                  <span className="font-bold text-black">Ruang Belajar</span>
                </h1>
              </div>

              {/* Login Grid (Kiri Ilustrasi Geografi, Kanan Form Input Data Pengguna) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Geography Login Illustration */}
                <div className="lg:col-span-6 flex items-center">
                  <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-[#7FB3D5]/35">
                    <img
                      alt="Ilustrasi Siswa Login Ruang Belajar Geografi"
                      width={1438}
                      height={1094}
                      className="w-full h-full object-cover object-center select-none"
                      src="/images/login-geosfer-siswa.jpg"
                    />
                  </div>
                </div>

                {/* Right Auth Panel (2-Step: Login atau Register -> Input Data Pengguna) */}
                <div className="lg:col-span-6">
                  {loginStep === "google" ? (
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <h2 className="font-sans text-2xl sm:text-3xl font-bold text-black tracking-tight">
                          Login atau Register
                        </h2>
                        <p className="text-xs sm:text-sm md:text-[15px] text-black/80 leading-relaxed">
                          Belum punya akun atau sudah pernah mendaftar? Anda tidak perlu membuat akun terpisah atau mengingat kata sandi. Cukup gunakan akun Google aktif untuk langsung masuk atau mendaftar otomatis dalam satu langkah.
                        </p>
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            setGoogleModalError("");
                            setShowGoogleModal(true);
                          }}
                          className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-black hover:bg-[#001F3F] text-white font-sans font-semibold text-sm tracking-wide shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                        >
                          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="#4285F4"
                              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                            />
                            <path
                              fill="#34A853"
                              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                            />
                            <path
                              fill="#EA4335"
                              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                            />
                          </svg>
                          <span>Masuk dengan Google</span>
                        </button>
                      </div>

                      <div className="pt-5 border-t border-[#7FB3D5]/35">
                        <ul className="space-y-2 text-xs sm:text-sm text-black/75 list-disc pl-5">
                          <li>Akun otomatis terdaftar saat pertama kali masuk</li>
                          <li>Data pengguna langsung tersimpan aman di sistem</li>
                          <li>Akses langsung materi 6 sfera, referensi ilmiah, dan evaluasi C4</li>
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleLoginSubmit}
                      className="space-y-4 sm:space-y-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-sans text-2xl sm:text-3xl font-bold text-black tracking-tight">
                          Input Data Pengguna
                        </h2>
                        <button
                          type="button"
                          onClick={() => setLoginStep("google")}
                          className="text-xs font-semibold text-[#005A8D] hover:underline cursor-pointer"
                        >
                          Ganti Akun
                        </button>
                      </div>

                      {loginError && (
                        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{loginError}</span>
                        </div>
                      )}

                      {/* Nama Lengkap */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-black">
                          Nama Lengkap <span className="text-[#B84A28]">*</span>
                        </label>
                        <input
                          type="text"
                          value={loginName}
                          onChange={(e) => setLoginName(e.target.value)}
                          placeholder="Contoh: Ridwan Putra Jaya Nirwana"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#7FB3D5]/60 bg-white text-sm text-black placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-[#005A8D] focus:border-transparent transition-all"
                        />
                      </div>

                      {/* Alamat Email (Google) - Pre-filled & Read-Only */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-black">
                          Alamat Email (Google)
                        </label>
                        <input
                          type="email"
                          value={loginEmail}
                          readOnly
                          className="w-full px-4 py-2.5 rounded-xl border border-[#7FB3D5]/40 bg-[#EAEDED]/70 text-sm text-black/70 cursor-not-allowed"
                        />
                      </div>

                      {/* Jenis Kelamin */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-black">
                          Jenis Kelamin <span className="text-[#B84A28]">*</span>
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setLoginGender("Laki-laki")}
                            className={`py-2.5 px-4 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                              loginGender === "Laki-laki"
                                ? "bg-[#001F3F] text-white border-[#001F3F] shadow-sm"
                                : "bg-white text-black border-[#7FB3D5]/60 hover:bg-[#EAEDED]/60"
                            }`}
                          >
                            ♂ Laki-laki
                          </button>
                          <button
                            type="button"
                            onClick={() => setLoginGender("Perempuan")}
                            className={`py-2.5 px-4 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                              loginGender === "Perempuan"
                                ? "bg-[#001F3F] text-white border-[#001F3F] shadow-sm"
                                : "bg-white text-black border-[#7FB3D5]/60 hover:bg-[#EAEDED]/60"
                            }`}
                          >
                            ♀ Perempuan
                          </button>
                        </div>
                      </div>

                      {/* Peran Pengguna */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-black">
                          Peran Pengguna <span className="text-[#B84A28]">*</span>
                        </label>
                        <select
                          value={loginRole}
                          onChange={(e) => setLoginRole(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#7FB3D5]/60 bg-white text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#005A8D] focus:border-transparent transition-all cursor-pointer"
                        >
                          <option value="Siswa Kelas X">Siswa Kelas X</option>
                          <option value="Guru Geografi">Guru Geografi</option>
                          <option value="Pengunjung Umum">Pengunjung Umum</option>
                        </select>
                      </div>

                      {/* Submit Button */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full py-3 px-6 rounded-full bg-black hover:bg-[#001F3F] text-white font-sans font-semibold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer active:scale-[0.99]"
                        >
                          <span>Simpan &amp; Masuk ke Ruang Belajar</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Google Account Picker Modal */}
        {showGoogleModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
            <div className="w-full max-w-md rounded-3xl bg-white border border-[#7FB3D5]/40 shadow-2xl p-6 sm:p-7 space-y-5 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                  </svg>
                  <h3 className="font-sans text-base font-bold text-black">
                    Pilih Akun Google
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGoogleModal(false)}
                  className="p-1.5 rounded-full hover:bg-[#EAEDED] text-black/60 hover:text-black cursor-pointer"
                  aria-label="Tutup"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-black/75">
                Pilih akun Google yang sudah terdaftar atau masukkan email Google Anda untuk melanjutkan ke <strong>MMI Geografi Kelas X</strong>.
              </p>

              {/* Previously Registered Accounts */}
              {registeredUsers.length > 0 && (
                <div className="space-y-2 max-h-40 overflow-y-auto thin-scrollbar pr-1">
                  {registeredUsers.map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      onClick={() => handleGoogleAccountSelect(acc.email)}
                      className="w-full p-3 rounded-2xl border border-[#7FB3D5]/40 bg-[#EAEDED]/40 hover:bg-[#EAEDED] flex items-center gap-3 text-left transition-colors cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-full bg-[#001F3F] text-white flex items-center justify-center font-bold text-xs shrink-0">
                        {acc.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-black truncate">{acc.name}</p>
                        <p className="text-[11px] text-black/70 truncate">{acc.email}</p>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-[#7FB3D5]/40 text-[#005A8D]">
                        {acc.role}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Use another Google email */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleGoogleAccountSelect(googleEmailInput);
                }}
                className="space-y-3 pt-2 border-t border-[#EAEDED]"
              >
                <label className="block text-xs font-semibold text-black">
                  Gunakan akun Google lain
                </label>
                {googleModalError && (
                  <p className="text-xs text-red-600 font-medium">{googleModalError}</p>
                )}
                <input
                  type="email"
                  value={googleEmailInput}
                  onChange={(e) => setGoogleEmailInput(e.target.value)}
                  placeholder="nama@gmail.com atau @mhs.unesa.ac.id"
                  autoFocus
                  className="w-full px-4 py-2.5 rounded-xl border border-[#7FB3D5]/60 bg-white text-sm text-black placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 px-5 rounded-full bg-[#001F3F] hover:bg-[#003B5C] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                >
                  Lanjutkan dengan Akun Ini
                </button>
              </form>
            </div>
          </div>
        )}

        <AppFooter />
      </>
    );
  }

  return (
    <>
      <AppNavbar />

      <main className="w-full min-h-screen bg-white text-[#1F1713] select-none">
        {/* ================= HEADER HUB (FR-02) ================= */}
        <section className="w-full bg-[#FAF8F5] border-b border-[#EAE3D8] pt-10 pb-8 px-4 sm:px-6 lg:px-12">
          <div className="w-full max-w-7xl mx-auto space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#EAE3D8] text-[11px] font-medium text-[#5C4A3E] mb-2">
                  <User className="w-3.5 h-3.5 text-[#005A8D]" />
                  <span>
                    <strong className="text-[#1F1713]">{currentUser.name}</strong> • {currentUser.role}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="ml-1.5 inline-flex items-center gap-1 text-[#B84A28] hover:underline font-semibold cursor-pointer"
                    title="Keluar atau ganti pengguna"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>Keluar</span>
                  </button>
                </div>
                <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-[#1F1713]">
                  <span className="font-normal text-[#5C4A3E]">Ruang Belajar </span>
                  <span className="font-bold text-[#1F1713]">Dinamika Geosfer</span>
                </h1>
                <p className="font-sans text-xs sm:text-sm text-[#5C4A3E] max-w-xl mt-1">
                  Kajian komprehensif 6 Sfera Kebumian dengan video acuan tersemat, audio narasi, diagram irisan melintang, dan evaluasi kognitif level C4.
                </p>
              </div>

              {/* Mode Switcher Tabs */}
              <div className="flex items-center p-1.5 rounded-full bg-white border border-[#EAE3D8] shadow-sm self-start md:self-auto">
                <button
                  onClick={() => setActiveTab("materi")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    activeTab === "materi"
                      ? "bg-[#1F1713] text-white shadow-sm"
                      : "text-[#5C4A3E] hover:text-[#1F1713]"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Menu Materi (6 Sfera)</span>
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
                  <span>Kuis Evaluasi (C4)</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TAB 1: MENU MATERI (6 SFERA) ================= */}
        {activeTab === "materi" && (
          <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 space-y-8">
            {/* 6 Chapters Selector Cards */}
            <div>
              <p className="text-xs font-bold text-[#5C4A3E] uppercase tracking-wider mb-3">
                Pilih Bab Dinamika Geosfer:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {geosferChapters.map((chap, idx) => {
                  const isSelected = selectedChapterIndex === idx;
                  const chapDone = chap.subMaterials.every((s) =>
                    completedSubMaterials.includes(s.id)
                  );
                  return (
                    <button
                      key={chap.id}
                      onClick={() => {
                        setSelectedChapterIndex(idx);
                        setSelectedSubIndex(0);
                        setQuizStarted(false);
                        setQuizSubmitted(false);
                      }}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? "bg-[#FAF8F5] border-[#B84A28] shadow-sm ring-1 ring-[#B84A28]"
                          : "bg-white border-[#EAE3D8] hover:border-[#D4C8B8]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold text-[#5C4A3E] uppercase">
                          Sfera 0{idx + 1}
                        </span>
                        {chapDone && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                      </div>
                      <span className="font-sans text-sm font-bold text-[#1F1713] block truncate">
                        {chap.sphereName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chapter Header Card with Objectives (FR-03) */}
            <div className="rounded-3xl border border-[#EAE3D8] bg-[#FAF8F5] p-6 sm:p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#1F1713]">
                    {currentChapter.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5C4A3E] mt-1 font-medium">
                    {currentChapter.subtitle}
                  </p>
                </div>

                {/* Audio Naration Player for Atmosfer & Biosfer (FR-04) */}
                {currentChapter.audioNarrationUrl && (
                  <button
                    onClick={() => toggleAudio(currentChapter.audioNarrationUrl!)}
                    className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EAE3D8] text-xs font-semibold text-[#1F1713] hover:bg-[#F2ECE1] transition-all shadow-sm"
                  >
                    {isPlayingAudio ? (
                      <>
                        <VolumeX className="w-4 h-4 text-[#B84A28] animate-pulse" />
                        <span>Hentikan Audio Narasi</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4 text-[#B84A28]" />
                        <span>Putar Audio Narasi ({currentChapter.sphereName})</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Learning Objective Box */}
              <div className="p-4 rounded-2xl bg-white border border-[#EAE3D8] text-xs sm:text-sm text-[#5C4A3E] leading-relaxed">
                <strong className="text-[#1F1713] block mb-1">
                  Tujuan Pembelajaran Spesifik:
                </strong>
                {currentChapter.learningObjective}
              </div>

              {/* Sub-Material Pill Navigation */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-semibold text-[#5C4A3E] mr-1">
                  Sub-Materi:
                </span>
                {currentChapter.subMaterials.map((sub, sIdx) => {
                  const isSubActive = selectedSubIndex === sIdx;
                  const isDone = completedSubMaterials.includes(sub.id);
                  return (
                    <button
                      key={sub.id}
                      onClick={() => setSelectedSubIndex(sIdx)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                        isSubActive
                          ? "bg-[#1F1713] text-white shadow-sm font-semibold"
                          : "bg-white border border-[#EAE3D8] text-[#5C4A3E] hover:bg-[#F2ECE1] hover:text-[#1F1713]"
                      }`}
                    >
                      {isDone && <Check className="w-3 h-3 text-emerald-500" />}
                      <span>{sIdx + 1}. {sub.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sub-Material Content & Embedded Media (FR-04) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Column: Explanatory Paragraphs */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="flex-1 flex flex-col justify-between rounded-3xl border border-[#EAE3D8] bg-white p-6 sm:p-8 space-y-6 shadow-sm">
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-bold text-[#B84A28] uppercase tracking-wider">
                        Materi Inti {selectedChapterIndex + 1}.{selectedSubIndex + 1}
                      </span>
                      <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#1F1713] mt-1">
                        {currentSub.title}
                      </h3>
                      <p className="text-xs text-[#5C4A3E] mt-1 italic">
                        {currentSub.summary}
                      </p>
                    </div>

                    {/* Text Paragraphs */}
                    <div className="space-y-3.5 text-xs sm:text-sm text-[#5C4A3E] leading-relaxed text-justify">
                      {currentSub.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  </div>

                  {/* Completion Action */}
                  <div className="pt-4 border-t border-[#EAE3D8] flex items-center justify-between">
                    <button
                      onClick={() => markSubMaterialCompleted(currentSub.id)}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all shadow-sm ${
                        completedSubMaterials.includes(currentSub.id)
                          ? "bg-emerald-600 text-white"
                          : "bg-[#1F1713] text-white hover:bg-[#B84A28]"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {completedSubMaterials.includes(currentSub.id)
                          ? "Sub-Materi Selesai Dipelajari"
                          : "Tandai Selesai Membaca"}
                      </span>
                    </button>

                    {/* Next / Previous Sub-Material */}
                    <div className="flex items-center gap-2">
                      {selectedSubIndex > 0 && (
                        <button
                          onClick={() => setSelectedSubIndex(selectedSubIndex - 1)}
                          className="p-2 rounded-full border border-[#EAE3D8] hover:bg-[#FAF8F5] text-[#5C4A3E]"
                          title="Sebelumnya"
                        >
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                      )}
                      {selectedSubIndex < currentChapter.subMaterials.length - 1 && (
                        <button
                          onClick={() => {
                            markSubMaterialCompleted(currentSub.id);
                            setSelectedSubIndex(selectedSubIndex + 1);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF8F5] border border-[#EAE3D8] text-xs font-medium text-[#1F1713] hover:bg-[#F2ECE1]"
                        >
                          <span>Lanjut</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Video Acuan, Referensi & Daftar Pustaka, dan Status Penyelesaian Bab */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                {/* YouTube Video Player (6 Tautan Acuan Utama) */}
                <div className="rounded-3xl border border-[#EAE3D8] bg-white p-5 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Play className="w-4 h-4 text-[#B84A28]" />
                      <span className="font-sans text-sm font-bold text-[#1F1713]">
                        Video Pembelajaran Acuan
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-700">
                      YouTube Tersemat
                    </span>
                  </div>

                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-inner">
                    <iframe
                      src={`https://www.youtube.com/embed/${currentChapter.youtubeId}?rel=0&modestbranding=1`}
                      title={`Video Pembelajaran ${currentChapter.title}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>

                  <p className="text-[11px] text-[#5C4A3E] leading-relaxed">
                    ID Acuan: <code className="bg-stone-100 px-1.5 py-0.5 rounded font-mono">{currentChapter.youtubeId}</code>. Video diputar langsung di dalam aplikasi untuk memvisualisasikan fenomena geosfer bab {currentChapter.sphereName}.
                  </p>
                </div>

                {/* Referensi, Artikel & Daftar Pustaka Card (Scrollable agar ringkas & sejajar) */}
                {currentChapter.references && currentChapter.references.length > 0 && (
                  <div className="rounded-3xl border border-[#EAE3D8] bg-white p-5 space-y-3 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Library className="w-4 h-4 text-[#B84A28]" />
                        <span className="font-sans text-sm font-bold text-[#1F1713]">
                          Referensi, Artikel &amp; Daftar Pustaka
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF8F5] border border-[#EAE3D8] text-[#5C4A3E]">
                        Gulir • {currentChapter.sphereName}
                      </span>
                    </div>

                    <ul className="max-h-[125px] overflow-y-auto pr-1.5 space-y-2 thin-scrollbar">
                      {currentChapter.references.map((refItem, rIdx) => (
                        <li
                          key={rIdx}
                          className="p-2.5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D8]/80 text-xs space-y-1 transition-colors hover:border-[#D4C8B8]"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-semibold text-[#1F1713] leading-snug">
                              {refItem.title}
                            </span>
                            <span
                              className={`shrink-0 text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                refItem.type === "Artikel"
                                  ? "bg-sky-100 text-sky-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {refItem.type}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-2 text-[11px] text-[#5C4A3E]">
                            <span className="truncate">{refItem.source}</span>
                            {refItem.url && (
                              <a
                                href={refItem.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#B84A28] hover:underline shrink-0"
                              >
                                <span>Buka</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Gating Status Card (FR-06) */}
                <div className="rounded-3xl border border-[#EAE3D8] bg-[#FAF8F5] p-5 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-sm font-bold text-[#1F1713]">
                      Status Penyelesaian Bab {selectedChapterIndex + 1}
                    </span>
                    {isChapterCompleted ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <Unlock className="w-3 h-3" />
                        Kuis Terbuka
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                        <Lock className="w-3 h-3" />
                        Kuis Terkunci
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#5C4A3E] leading-relaxed">
                    Selesaikan pembacaan seluruh sub-materi pada bab ini ({currentChapter.subMaterials.filter(s => completedSubMaterials.includes(s.id)).length} dari {currentChapter.subMaterials.length} selesai) untuk membuka evaluasi kuis sumatif C4.
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => setActiveTab("kuis")}
                      disabled={!isChapterCompleted}
                      className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                        isChapterCompleted
                          ? "bg-[#1F1713] text-white hover:bg-[#B84A28] shadow-sm cursor-pointer"
                          : "bg-stone-200 text-stone-500 cursor-not-allowed"
                      }`}
                    >
                      <Award className="w-4 h-4" />
                      <span>
                        {isChapterCompleted
                          ? `Buka Kuis Evaluasi ${currentChapter.sphereName} (C4)`
                          : "Selesaikan Semua Sub-Materi untuk Membuka Kuis"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= TAB 2: KUIS EVALUASI C4 (FR-06, FR-07, FR-08) ================= */}
        {activeTab === "kuis" && (
          <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 py-10 space-y-6">
            {/* Header Kuis */}
            <div className="rounded-3xl border border-[#EAE3D8] bg-[#FAF8F5] p-6 sm:p-8 space-y-3 text-center">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-white border border-[#EAE3D8] text-[#B84A28]">
                Asesmen Sumatif HOTS • Level Kognitif C4
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#1F1713]">
                Kuis Evaluasi Analitis: {currentChapter.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4A3E] max-w-xl mx-auto">
                Soal dirancang berbasis stimulus fenomena geosfer kontekstual (peta, citra, studi kasus nyata) untuk mengukur daya analisis sebab-akibat.
              </p>
            </div>

            {/* Quiz Body */}
            {!quizStarted && !quizSubmitted && (
              <div className="rounded-3xl border border-[#EAE3D8] bg-white p-7 sm:p-10 text-center space-y-6 shadow-sm">
                <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#EAE3D8] text-[#B84A28] flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-xl font-bold text-[#1F1713]">
                    Petunjuk Pengerjaan Asesmen
                  </h3>
                  <ul className="text-xs sm:text-sm text-[#5C4A3E] space-y-1.5 max-w-md mx-auto text-left list-disc pl-5">
                    <li>Jumlah soal: <strong>{chapterQuestions.length} butir soal C4</strong>.</li>
                    <li>Setiap soal dilengkapi stimulus gambar/peta/studi kasus.</li>
                    <li>Bacalah stimulus secara seksama sebelum memilih opsi analisis.</li>
                    <li>Pembahasan analitis mendalam akan ditampilkan setelah kuis selesai.</li>
                  </ul>
                </div>

                <div>
                  <button
                    onClick={() => {
                      setQuizStarted(true);
                      setCurrentQuestionIndex(0);
                    }}
                    className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#1F1713] text-white text-xs sm:text-sm font-semibold hover:bg-[#B84A28] transition-all shadow-md cursor-pointer"
                  >
                    <span>Mulai Kerjakan Kuis Sekarang</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Quiz Active Player (FR-07) */}
            {quizStarted && !quizSubmitted && chapterQuestions.length > 0 && (
              <div className="rounded-3xl border border-[#EAE3D8] bg-white p-6 sm:p-8 space-y-6 shadow-sm">
                {/* Progress bar question */}
                <div className="flex items-center justify-between text-xs font-semibold text-[#5C4A3E] pb-2 border-b border-[#EAE3D8]">
                  <span>Soal {currentQuestionIndex + 1} dari {chapterQuestions.length}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#EAE3D8] text-[#B84A28]">
                    Level Kognitif C4 (Menganalisis)
                  </span>
                </div>

                {/* Stimulus Panel */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D8] space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B84A28] block">
                    Stimulus Kontekstual ({chapterQuestions[currentQuestionIndex].stimulus_type.toUpperCase()}):
                  </span>
                  {chapterQuestions[currentQuestionIndex].stimulus_url && (
                    <div className="rounded-xl overflow-hidden max-h-[300px] bg-[#FAF8F5] border border-[#EAE3D8] flex items-center justify-center">
                      <img
                        src={chapterQuestions[currentQuestionIndex].stimulus_url}
                        alt="Stimulus Soal C4"
                        className="w-full h-auto max-h-[300px] object-contain mx-auto"
                      />
                    </div>
                  )}
                  <p className="text-xs sm:text-sm text-[#1F1713] font-medium leading-relaxed italic">
                    "{chapterQuestions[currentQuestionIndex].stimulus_text}"
                  </p>
                </div>

                {/* Question Text */}
                <div className="space-y-2">
                  <h4 className="font-sans text-base sm:text-lg font-bold text-[#1F1713] leading-snug">
                    {chapterQuestions[currentQuestionIndex].question_text}
                  </h4>
                </div>

                {/* Options List */}
                <div className="space-y-3 pt-2">
                  {chapterQuestions[currentQuestionIndex].options.map((opt) => {
                    const isSelected =
                      userAnswers[chapterQuestions[currentQuestionIndex].question_id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() =>
                          setUserAnswers({
                            ...userAnswers,
                            [chapterQuestions[currentQuestionIndex].question_id]: opt.id,
                          })
                        }
                        className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3.5 transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#FAF8F5] border-[#B84A28] ring-1 ring-[#B84A28] shadow-sm"
                            : "bg-white border-[#EAE3D8] hover:border-[#D4C8B8]"
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                            isSelected
                              ? "bg-[#B84A28] text-white"
                              : "bg-[#FAF8F5] border border-[#EAE3D8] text-[#5C4A3E]"
                          }`}
                        >
                          {opt.id}
                        </span>
                        <span className="text-xs sm:text-sm text-[#1F1713] leading-relaxed">
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Question Navigation */}
                <div className="pt-4 border-t border-[#EAE3D8] flex items-center justify-between">
                  {currentQuestionIndex > 0 ? (
                    <button
                      onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#EAE3D8] text-xs font-semibold text-[#5C4A3E] hover:bg-[#FAF8F5]"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Soal Sebelumnya</span>
                    </button>
                  ) : <div />}

                  {currentQuestionIndex < chapterQuestions.length - 1 ? (
                    <button
                      onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
                      disabled={!userAnswers[chapterQuestions[currentQuestionIndex].question_id]}
                      className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                        userAnswers[chapterQuestions[currentQuestionIndex].question_id]
                          ? "bg-[#1F1713] text-white hover:bg-[#B84A28]"
                          : "bg-stone-200 text-stone-400 cursor-not-allowed"
                      }`}
                    >
                      <span>Soal Berikutnya</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setQuizSubmitted(true)}
                      disabled={!userAnswers[chapterQuestions[currentQuestionIndex].question_id]}
                      className={`px-6 py-2 rounded-full text-xs font-semibold transition-all ${
                        userAnswers[chapterQuestions[currentQuestionIndex].question_id]
                          ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
                          : "bg-stone-200 text-stone-400 cursor-not-allowed"
                      }`}
                    >
                      Selesai &amp; Lihat Pembahasan
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Quiz Results & Feedback (FR-08) */}
            {quizSubmitted && (
              <div className="space-y-6">
                {/* Result Card */}
                <div className="rounded-3xl border border-[#EAE3D8] bg-white p-7 sm:p-10 text-center space-y-4 shadow-sm">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#FAF8F5] border border-[#EAE3D8]">
                    <span className="font-sans text-3xl font-extrabold text-[#1F1713]">
                      {calculateScore()}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-sans text-2xl font-bold text-[#1F1713]">
                      {calculateScore() >= 75
                        ? "Luar Biasa! Kemampuan Analisis C4 Tercapai"
                        : "Tetap Semangat! Pelajari Kembali Pembahasan"}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C4A3E] mt-1">
                      Peserta Didik: <strong className="text-[#1F1713]">{studentName}</strong> • Evaluasi Bab {currentChapter.sphereName}
                    </p>
                  </div>
                  <div>
                    <button
                      onClick={() => {
                        setQuizSubmitted(false);
                        setQuizStarted(false);
                        setUserAnswers({});
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#EAE3D8] text-xs font-semibold text-[#5C4A3E] hover:bg-[#FAF8F5]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Ulangi Pengerjaan Kuis</span>
                    </button>
                  </div>
                </div>

                {/* Detailed Feedback on Every Item (FR-08) */}
                <div className="space-y-4">
                  <h4 className="font-sans text-base sm:text-lg font-bold text-[#1F1713]">
                    Pembahasan Analitis Butir Soal (Feedback):
                  </h4>
                  {chapterQuestions.map((q, idx) => {
                    const chosen = userAnswers[q.question_id];
                    const isCorrect = chosen === q.correct_option;
                    return (
                      <div
                        key={q.question_id}
                        className={`rounded-2xl border p-5 space-y-3 bg-white ${
                          isCorrect ? "border-emerald-300" : "border-rose-300"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#1F1713]">
                            Soal {idx + 1}
                          </span>
                          {isCorrect ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                              <Check className="w-3.5 h-3.5" /> Jawaban Anda Benar (Opsi {chosen})
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full">
                              <X className="w-3.5 h-3.5" /> Jawaban Anda: Opsi {chosen || "-"} (Kunci: {q.correct_option})
                            </span>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm font-semibold text-[#1F1713]">
                          {q.question_text}
                        </p>

                        {/* Analytic Explanation */}
                        <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE3D8] text-xs text-[#5C4A3E] leading-relaxed">
                          <strong className="text-[#1F1713] block mb-1">
                            Pembahasan Analitis:
                          </strong>
                          {q.feedback_explanation}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      <AppFooter />
    </>
  );
}
