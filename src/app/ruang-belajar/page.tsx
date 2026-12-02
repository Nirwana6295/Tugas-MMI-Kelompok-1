"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { AppFooter } from "@/components/layout/AppFooter";
import {
  BookOpen,
  Award,
  Play,
  CheckCircle2,
  Lock,
  Unlock,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
  AlertCircle,
  ExternalLink,
  Library,
  LogOut,
  User,
  FileText,
  Clock,
  Download,
  Printer,
  ClipboardList,
} from "lucide-react";
import { geosferChapters } from "@/data/geosferData";
import { geosferChaptersEn } from "@/data/geosferDataEn";
import { c4QuizBank } from "@/data/quizData";
import { subchapterArticles } from "@/data/subchapterArticles";
import { useLanguage } from "@/context/LanguageContext";

interface StudentUser {
  name: string;
  email: string;
  gender: "Laki-laki" | "Perempuan";
  role: string;
  loggedInAt: string;
}

interface QuizAttemptRecord {
  score: number;
  answers: Record<string, "A" | "B" | "C" | "D">;
  submittedAt: string;
  durationSeconds?: number;
  studentName?: string;
  studentEmail?: string;
  chapterId?: string;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function RuangBelajarPage() {
  const { lang, t } = useLanguage();
  const [showArticlePanel, setShowArticlePanel] = useState(false);
  const [activeTab, setActiveTab] = useState<"materi" | "kuis" | "guru">("materi");
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);
  const [selectedSubIndex, setSelectedSubIndex] = useState(0);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [guruFilterChapter, setGuruFilterChapter] = useState<string>("all");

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

  // Quiz State & One-Time Attempt Persistence
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const QUIZ_DURATION_SECONDS = 15 * 60; // 15 menit hitungan mundur
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizAttempts, setQuizAttempts] = useState<Record<string, QuizAttemptRecord>>({});
  const [quizRemainingSeconds, setQuizRemainingSeconds] = useState(QUIZ_DURATION_SECONDS);

  const currentChapter = geosferChapters[selectedChapterIndex];
  const currentChapterEn = geosferChaptersEn[currentChapter.id];
  const currentSub = currentChapter.subMaterials[selectedSubIndex];
  const currentSubEn = currentChapterEn?.subMaterials?.[currentSub.id];
  const chapterSphereLabel = lang === "en" ? (currentChapterEn?.sphereName || currentChapter.sphereName) : currentChapter.sphereName;
  const chapterTitleLabel = lang === "en" ? (currentChapterEn?.title || currentChapter.title) : currentChapter.title;
  const chapterSubtitleLabel = lang === "en" ? (currentChapterEn?.subtitle || currentChapter.subtitle) : currentChapter.subtitle;
  const chapterObjectiveLabel = lang === "en" ? (currentChapterEn?.learningObjective || currentChapter.learningObjective) : currentChapter.learningObjective;
  const subTitleLabel = lang === "en" ? (currentSubEn?.title || currentSub.title) : currentSub.title;
  const subSummaryLabel = lang === "en" ? (currentSubEn?.summary || currentSub.summary) : currentSub.summary;
  const subParagraphs = lang === "en" ? (currentSubEn?.paragraphs || currentSub.paragraphs) : currentSub.paragraphs;
  const attemptKey = currentUser ? `${currentUser.email.toLowerCase()}_${currentChapter.id}` : currentChapter.id;
  const existingAttempt = quizAttempts[attemptKey];
  const isTeacher = currentUser?.role === "Guru Geografi";
  const isQuizLocked = activeTab === "kuis" && quizStarted && !quizSubmitted && !existingAttempt;

  // Countdown timer (15 minutes) while student is actively taking a quiz
  useEffect(() => {
    if (!isQuizLocked) return;
    const interval = setInterval(() => {
      setQuizRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isQuizLocked]);

  // Auto-submit when 15-minute countdown reaches 00:00
  useEffect(() => {
    if (isQuizLocked && quizRemainingSeconds === 0) {
      handleQuizSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isQuizLocked, quizRemainingSeconds]);

  // Load user auth, registered users list, quiz attempts & progress from localStorage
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
      let activeEmail = "";
      if (savedUser) {
        const parsedUser: StudentUser = JSON.parse(savedUser);
        if (parsedUser?.name) {
          setCurrentUser(parsedUser);
          setStudentName(parsedUser.name);
          activeEmail = parsedUser.email.toLowerCase();
          if (parsedUser.role === "Guru Geografi") {
            setActiveTab("guru");
          }
        }
      }

      if (activeEmail) {
        const savedPerUser = localStorage.getItem(`geospatialx_student_progress_${activeEmail}`);
        if (savedPerUser) {
          const parsed = JSON.parse(savedPerUser);
          if (Array.isArray(parsed.completed_submaterials)) {
            setCompletedSubMaterials(parsed.completed_submaterials);
          }
        }
      }

      const savedAttempts = localStorage.getItem("geospatialx_quiz_attempts");
      if (savedAttempts) {
        setQuizAttempts(JSON.parse(savedAttempts));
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
      setGoogleModalError(t("Masukkan alamat email Google yang valid (contoh: nama@gmail.com).", "Please enter a valid Google email address (e.g., name@gmail.com)."));
      return;
    }

    setGoogleModalError("");
    setShowGoogleModal(false);

    const existing = registeredUsers.find(
      (u) => u.email.toLowerCase() === cleanEmail
    );

    if (existing) {
      // Returning user: log directly into Ruang Belajar with their own saved progress
      let userCompleted: string[] = [];
      try {
        localStorage.setItem("geospatialx_student_user", JSON.stringify(existing));
        const savedPerUser = localStorage.getItem(`geospatialx_student_progress_${cleanEmail}`);
        if (savedPerUser) {
          const parsed = JSON.parse(savedPerUser);
          if (Array.isArray(parsed.completed_submaterials)) {
            userCompleted = parsed.completed_submaterials;
          }
        }
      } catch (err) {
        console.warn("Could not load/save user session", err);
      }
      setCompletedSubMaterials(userCompleted);
      setCurrentUser(existing);
      setStudentName(existing.name);
      setActiveTab(existing.role === "Guru Geografi" ? "guru" : "materi");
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
      setLoginError(t("Nama lengkap wajib diisi sebelum masuk ke Ruang Belajar.", "Full name is required before entering the Learning Space."));
      return;
    }
    if (!trimmedEmail) {
      setLoginError(t("Alamat Email (Google) wajib diisi.", "Google Email address is required."));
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
        `geospatialx_student_progress_${trimmedEmail.toLowerCase()}`,
        JSON.stringify({
          student_name: trimmedName,
          completed_submaterials: [],
          updated_at: new Date().toISOString(),
        })
      );
    } catch (err) {
      console.warn("Could not save user session", err);
    }

    setRegisteredUsers(updatedList);
    setCompletedSubMaterials([]);
    setLoginError("");
    setCurrentUser(user);
    setStudentName(trimmedName);
    setActiveTab(user.role === "Guru Geografi" ? "guru" : "materi");
  };

  // Logout Handler
  const handleLogout = () => {
    try {
      localStorage.removeItem("geospatialx_student_user");
    } catch (err) {
      console.warn("Could not remove user session", err);
    }
    setCurrentUser(null);
    setCompletedSubMaterials([]);
    setActiveTab("materi");
    setQuizStarted(false);
    setQuizSubmitted(false);
    setLoginStep("google");
    setLoginName("");
    setLoginEmail("");
    setGoogleEmailInput("");
  };

  // Save progress to localStorage (per-user)
  const markSubMaterialCompleted = (id: string) => {
    if (!completedSubMaterials.includes(id)) {
      const updated = [...completedSubMaterials, id];
      setCompletedSubMaterials(updated);
      try {
        const key = currentUser
          ? `geospatialx_student_progress_${currentUser.email.toLowerCase()}`
          : "geospatialx_student_progress";
        localStorage.setItem(
          key,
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

  // Calculate Quiz Score
  const calculateScore = (answersMap: Record<string, "A" | "B" | "C" | "D"> = userAnswers) => {
    if (chapterQuestions.length === 0) return 0;
    let correct = 0;
    chapterQuestions.forEach((q) => {
      if (answersMap[q.question_id] === q.correct_option) {
        correct++;
      }
    });
    return Math.round((correct / chapterQuestions.length) * 100);
  };

  // Submit Quiz (1-Time Only, Locked After Submission)
  const handleQuizSubmit = () => {
    const finalScore = calculateScore(userAnswers);
    const attempt: QuizAttemptRecord = {
      score: finalScore,
      answers: { ...userAnswers },
      submittedAt: new Date().toISOString(),
      durationSeconds: QUIZ_DURATION_SECONDS - quizRemainingSeconds,
      studentName: currentUser?.name || studentName,
      studentEmail: currentUser?.email || "-",
      chapterId: currentChapter.id,
    };
    const updatedAttempts = {
      ...quizAttempts,
      [attemptKey]: attempt,
    };
    setQuizAttempts(updatedAttempts);
    setQuizSubmitted(true);
    try {
      localStorage.setItem("geospatialx_quiz_attempts", JSON.stringify(updatedAttempts));
    } catch (err) {
      console.warn("Could not save quiz attempt", err);
    }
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
                  <span className="font-normal text-black/80">{t("Masuk ke ", "Enter the ")}</span>
                  <span className="font-bold text-black">{t("Ruang Belajar", "Learning Space")}</span>
                </h1>
              </div>

              {/* Login Grid (Kiri Ilustrasi Geografi, Kanan Form Input Data Pengguna) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Geography Login Illustration */}
                <div className="lg:col-span-6 flex items-center">
                  <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-[#7FB3D5]/35">
                    <img
                      alt={t("Ilustrasi Siswa Login Ruang Belajar Geografi", "Geography Learning Space Student Login Illustration")}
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
                          {t("Login atau Register", "Sign In or Register")}
                        </h2>
                        <p className="text-xs sm:text-sm md:text-[15px] text-black/80 leading-relaxed">
                          {t(
                            "Belum punya akun atau sudah pernah mendaftar? Anda tidak perlu membuat akun terpisah atau mengingat kata sandi. Cukup gunakan akun Google aktif untuk langsung masuk atau mendaftar otomatis dalam satu langkah.",
                            "New user or already registered? You do not need to create a separate account or remember a password. Simply use an active Google account to sign in or register automatically in one step."
                          )}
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
                          <span>{t("Masuk dengan Google", "Sign in with Google")}</span>
                        </button>
                      </div>

                      <div className="pt-5 border-t border-[#7FB3D5]/35">
                        <ul className="space-y-2 text-xs sm:text-sm text-black/75 list-disc pl-5">
                          <li>{t("Akun otomatis terdaftar saat pertama kali masuk", "Account automatically registered on first sign-in")}</li>
                          <li>{t("Data pengguna langsung tersimpan aman di sistem", "User progress is saved securely in the system")}</li>
                          <li>{t("Akses langsung materi 6 sfera, referensi ilmiah, dan evaluasi C4", "Direct access to 6-sphere materials, scientific references, and C4 evaluation")}</li>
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
                          {t("Input Data Pengguna", "User Profile Setup")}
                        </h2>
                        <button
                          type="button"
                          onClick={() => setLoginStep("google")}
                          className="text-xs font-semibold text-[#005A8D] hover:underline cursor-pointer"
                        >
                          {t("Ganti Akun", "Switch Account")}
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
                          {t("Nama Lengkap", "Full Name")} <span className="text-[#B84A28]">*</span>
                        </label>
                        <input
                          type="text"
                          value={loginName}
                          onChange={(e) => setLoginName(e.target.value)}
                          placeholder={t("Contoh: Ridwan Putra Jaya Nirwana", "e.g., Ridwan Putra Jaya Nirwana")}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#7FB3D5]/60 bg-white text-sm text-black placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-[#005A8D] focus:border-transparent transition-all"
                        />
                      </div>

                      {/* Alamat Email (Google) - Pre-filled & Read-Only */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-black">
                          {t("Alamat Email (Google)", "Google Email Address")}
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
                          {t("Jenis Kelamin", "Gender")} <span className="text-[#B84A28]">*</span>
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
                            ♂ {t("Laki-laki", "Male")}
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
                            ♀ {t("Perempuan", "Female")}
                          </button>
                        </div>
                      </div>

                      {/* Peran Pengguna */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-black">
                          {t("Peran Pengguna", "User Role")} <span className="text-[#B84A28]">*</span>
                        </label>
                        <select
                          value={loginRole}
                          onChange={(e) => setLoginRole(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#7FB3D5]/60 bg-white text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#005A8D] focus:border-transparent transition-all cursor-pointer"
                        >
                          <option value="Siswa Kelas X">{t("Siswa Kelas X", "Grade X Student")}</option>
                          <option value="Guru Geografi">{t("Guru Geografi", "Geography Teacher")}</option>
                          <option value="Pengunjung Umum">{t("Pengunjung Umum", "General Visitor")}</option>
                        </select>
                      </div>

                      {/* Submit Button */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full py-3 px-6 rounded-full bg-black hover:bg-[#001F3F] text-white font-sans font-semibold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer active:scale-[0.99]"
                        >
                          <span>{t("Simpan & Masuk ke Ruang Belajar", "Save & Enter Learning Space")}</span>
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
                    {t("Pilih Akun Google", "Choose a Google Account")}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGoogleModal(false)}
                  className="p-1.5 rounded-full hover:bg-[#EAEDED] text-black/60 hover:text-black cursor-pointer"
                  aria-label={t("Tutup", "Close")}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-black/75">
                {t("Pilih akun Google yang sudah terdaftar atau masukkan email Google Anda untuk melanjutkan ke", "Select a registered Google account or enter your Google email to continue to")}{" "}
                <strong>{t("MMI Geografi Kelas X", "MMI Geography Grade X")}</strong>.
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
                  {t("Gunakan akun Google lain", "Use another Google account")}
                </label>
                {googleModalError && (
                  <p className="text-xs text-red-600 font-medium">{googleModalError}</p>
                )}
                <input
                  type="email"
                  value={googleEmailInput}
                  onChange={(e) => setGoogleEmailInput(e.target.value)}
                  placeholder={t("nama@gmail.com atau @mhs.unesa.ac.id", "name@gmail.com or school email")}
                  autoFocus
                  className="w-full px-4 py-2.5 rounded-xl border border-[#7FB3D5]/60 bg-white text-sm text-black placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 px-5 rounded-full bg-[#001F3F] hover:bg-[#003B5C] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                >
                  {t("Lanjutkan dengan Akun Ini", "Continue with This Account")}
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

      <main className="w-full min-h-screen bg-white text-black select-none">
        {/* ================= HEADER HUB (FR-02) ================= */}
        <section className="w-full bg-[#EAEDED]/55 border-b border-[#7FB3D5]/40 pt-10 pb-8 px-4 sm:px-6 lg:px-12">
          <div className="w-full max-w-7xl mx-auto space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#7FB3D5]/50 text-[11px] font-medium text-black/80 mb-2">
                  <User className="w-3.5 h-3.5 text-[#005A8D]" />
                  <span>
                    <strong className="text-black">{currentUser.name}</strong> • {currentUser.role}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="ml-1.5 inline-flex items-center gap-1 text-[#005A8D] hover:underline font-semibold cursor-pointer"
                    title={t("Keluar atau ganti pengguna", "Log out or switch account")}
                  >
                    <LogOut className="w-3 h-3" />
                    <span>{t("Keluar", "Logout")}</span>
                  </button>
                </div>
                <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight text-black">
                  <span className="font-normal text-black/80">{t("Ruang Belajar ", "Learning Space ")}</span>
                  <span className="font-bold text-black">{t("Dinamika Geosfer", "Geosphere Dynamics")}</span>
                </h1>
                <p className="font-sans text-xs sm:text-sm text-black/80 max-w-xl mt-1">
                  {t(
                    "Kajian komprehensif 6 Sfera Kebumian dengan video acuan tersemat, referensi ilmiah terverifikasi, dan evaluasi kognitif level C4.",
                    "Comprehensive study of 6 Earth Spheres featuring embedded reference videos, verified scientific literature, and C4 analytical assessment."
                  )}
                </p>
              </div>

              {/* Mode Switcher Tabs */}
              <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
                <div className="flex items-center p-1.5 rounded-full bg-white border border-[#7FB3D5]/50 shadow-sm">
                  <button
                    onClick={() => {
                      if (!isQuizLocked) setActiveTab("materi");
                    }}
                    disabled={isQuizLocked}
                    title={isQuizLocked ? t("Selesaikan kuis terlebih dahulu", "Finish the quiz first") : undefined}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                      isQuizLocked
                        ? "text-black/40 cursor-not-allowed"
                        : activeTab === "materi"
                        ? "bg-[#001F3F] text-white shadow-sm cursor-pointer"
                        : "text-black/75 hover:text-black cursor-pointer"
                    }`}
                  >
                    {isQuizLocked ? <Lock className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
                    <span>{t("Menu Materi (6 Sfera)", "Materials (6 Spheres)")}</span>
                  </button>
                  <button
                    onClick={() => {
                      if (isChapterCompleted || existingAttempt || isTeacher) {
                        setActiveTab("kuis");
                      }
                    }}
                    disabled={!isChapterCompleted && !existingAttempt && !isTeacher}
                    title={
                      !isChapterCompleted && !existingAttempt && !isTeacher
                        ? t("Selesaikan semua sub-materi terlebih dahulu untuk membuka kuis", "Complete all sub-materials first to unlock the quiz")
                        : t("Buka Kuis Evaluasi (C4)", "Open Evaluation Quiz (C4)")
                    }
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                      !isChapterCompleted && !existingAttempt && !isTeacher
                        ? "text-black/40 cursor-not-allowed"
                        : activeTab === "kuis"
                        ? "bg-[#001F3F] text-white shadow-sm cursor-pointer"
                        : "text-black/75 hover:text-black cursor-pointer"
                    }`}
                  >
                    {!isChapterCompleted && !existingAttempt && !isTeacher ? (
                      <Lock className="w-3.5 h-3.5" />
                    ) : (
                      <Award className="w-3.5 h-3.5" />
                    )}
                    <span>{t("Kuis Evaluasi (C4)", "Evaluation Quiz (C4)")}</span>
                  </button>
                  {isTeacher && (
                    <button
                      onClick={() => {
                        if (!isQuizLocked) setActiveTab("guru");
                      }}
                      disabled={isQuizLocked}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                        activeTab === "guru"
                          ? "bg-[#005A8D] text-white shadow-sm cursor-pointer"
                          : "text-[#005A8D] hover:bg-[#EBF5FB] cursor-pointer"
                      }`}
                    >
                      <ClipboardList className="w-3.5 h-3.5" />
                      <span>{t("Panel Guru Geografi", "Teacher Dashboard")}</span>
                    </button>
                  )}
                </div>

                {!isTeacher && !isQuizLocked && (
                  <button
                    type="button"
                    onClick={() => setShowCertificateModal(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#005A8D] text-white text-xs font-semibold hover:bg-[#003B5C] transition-all shadow-sm cursor-pointer"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>{t("Sertifikat Nilai", "Score Certificate")}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================= TAB 1: MENU MATERI (6 SFERA) ================= */}
        {activeTab === "materi" && (
          <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 space-y-8">
            {/* 6 Chapters Selector Cards */}
            <div>
              <p className="text-xs font-bold text-black/75 uppercase tracking-wider mb-3">
                {t("Pilih Bab Dinamika Geosfer:", "Select Geosphere Chapter:")}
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
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#EAEDED]/75 border-[#005A8D] shadow-sm ring-1 ring-[#005A8D]"
                          : "bg-white border-[#7FB3D5]/40 hover:border-[#005A8D]/60"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold text-[#005A8D] uppercase">
                          {t("Sfera", "Sphere")} 0{idx + 1}
                        </span>
                        {chapDone && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                      </div>
                      <span className="font-sans text-sm font-bold text-black block truncate">
                        {lang === "en" ? (geosferChaptersEn[chap.id]?.sphereName || chap.sphereName) : chap.sphereName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chapter Header Card with Objectives (FR-03) */}
            <div className="rounded-3xl border border-[#7FB3D5]/50 bg-[#EAEDED]/55 p-6 sm:p-8 space-y-4">
              <div>
                <h2 className="font-sans text-2xl sm:text-3xl font-bold text-black">
                  {chapterTitleLabel}
                </h2>
                <p className="text-xs sm:text-sm text-black/80 mt-1 font-medium">
                  {chapterSubtitleLabel}
                </p>
              </div>

              {/* Learning Objective Box */}
              <div className="p-4 rounded-2xl bg-white border border-[#7FB3D5]/40 text-xs sm:text-sm text-black/85 leading-relaxed">
                <strong className="text-black block mb-1">
                  {t("Tujuan Pembelajaran Spesifik:", "Specific Learning Objective:")}
                </strong>
                {chapterObjectiveLabel}
              </div>

              {/* Sub-Material Pill Navigation */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-semibold text-black/80 mr-1">
                  {t("Sub-Materi:", "Sub-Materials:")}
                </span>
                {currentChapter.subMaterials.map((sub, sIdx) => {
                  const isSubActive = selectedSubIndex === sIdx;
                  const isDone = completedSubMaterials.includes(sub.id);
                  const pillTitle = lang === "en" ? (currentChapterEn?.subMaterials?.[sub.id]?.title || sub.title) : sub.title;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => setSelectedSubIndex(sIdx)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        isSubActive
                          ? "bg-[#001F3F] text-white shadow-sm font-semibold"
                          : "bg-white border border-[#7FB3D5]/50 text-black/80 hover:bg-[#EAEDED] hover:text-black"
                      }`}
                    >
                      {isDone && <Check className="w-3 h-3 text-emerald-500" />}
                      <span>{sIdx + 1}. {pillTitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sub-Material Content & Embedded Media (FR-04) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Column: Explanatory Paragraphs */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="flex-1 flex flex-col justify-between rounded-3xl border border-[#7FB3D5]/50 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-bold text-[#005A8D] uppercase tracking-wider">
                        {t("Materi Inti", "Core Material")} {selectedChapterIndex + 1}.{selectedSubIndex + 1}
                      </span>
                      <h3 className="font-sans text-xl sm:text-2xl font-bold text-black mt-1">
                        {subTitleLabel}
                      </h3>
                      <p className="text-xs text-black/70 mt-1 italic">
                        {subSummaryLabel}
                      </p>
                    </div>

                    {/* Text Paragraphs */}
                    <div className="space-y-3.5 text-xs sm:text-sm text-black/85 leading-relaxed text-justify">
                      {subParagraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  </div>

                  {/* Completion Action */}
                  <div className="pt-4 border-t border-[#7FB3D5]/30 flex items-center justify-between">
                    <button
                      onClick={() => markSubMaterialCompleted(currentSub.id)}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all shadow-sm cursor-pointer ${
                        completedSubMaterials.includes(currentSub.id)
                          ? "bg-emerald-600 text-white"
                          : "bg-[#001F3F] text-white hover:bg-[#005A8D]"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {completedSubMaterials.includes(currentSub.id)
                          ? t("Sub-Materi Selesai Dipelajari", "Sub-Material Completed")
                          : t("Tandai Selesai Membaca", "Mark as Completed")}
                      </span>
                    </button>

                    {/* Next / Previous Sub-Material */}
                    <div className="flex items-center gap-2">
                      {selectedSubIndex > 0 && (
                        <button
                          onClick={() => setSelectedSubIndex(selectedSubIndex - 1)}
                          className="p-2 rounded-full border border-[#7FB3D5]/50 hover:bg-[#EAEDED] text-black cursor-pointer"
                          title={t("Sebelumnya", "Previous")}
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
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EAEDED]/70 border border-[#7FB3D5]/50 text-xs font-medium text-black hover:bg-[#EAEDED] cursor-pointer"
                        >
                          <span>{t("Lanjut", "Next")}</span>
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
                <div className="rounded-3xl border border-[#7FB3D5]/50 bg-white p-5 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Play className="w-4 h-4 text-[#005A8D]" />
                      <span className="font-sans text-sm font-bold text-black">
                        {t("Video Pembelajaran Acuan", "Reference Learning Video")}
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EAEDED] border border-[#7FB3D5]/40 text-[#003B5C]">
                      {t("YouTube Tersemat", "Embedded YouTube")}
                    </span>
                  </div>

                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#001F3F] shadow-inner">
                    <iframe
                      src={`https://www.youtube.com/embed/${currentChapter.youtubeId}?rel=0&modestbranding=1`}
                      title={`${t("Video Pembelajaran", "Learning Video")} ${chapterTitleLabel}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>

                  <p className="text-[11px] text-black/75 leading-relaxed">
                    {t("ID Acuan:", "Reference ID:")}{" "}
                    <code className="bg-[#EAEDED] px-1.5 py-0.5 rounded font-mono text-black">{currentChapter.youtubeId}</code>.{" "}
                    {t(
                      `Video diputar langsung di dalam aplikasi untuk memvisualisasikan fenomena geosfer bab ${chapterSphereLabel}.`,
                      `Video plays directly inside the app to visualize geosphere phenomena for the ${chapterSphereLabel} chapter.`
                    )}
                  </p>

                  {/* Artikel Kontekstual Sub-Bab (Dapat Dibuka Sesuai Sub-Bab Aktif) */}
                  {(() => {
                    const articles = subchapterArticles[currentChapter.id] || [];
                    const activeArticle = articles[selectedSubIndex] || articles[0];
                    if (!activeArticle) return null;
                    return (
                      <div className="pt-2 border-t border-[#7FB3D5]/30">
                        <button
                          type="button"
                          onClick={() => setShowArticlePanel((prev) => !prev)}
                          className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F4F9FC] hover:bg-[#EBF5FB] border border-[#7FB3D5]/50 text-left transition-colors"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <FileText className="w-4 h-4 text-[#005A8D] shrink-0" />
                            <div className="min-w-0">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-[#005A8D]">
                                {t(`Artikel Sub-Bab ${selectedSubIndex + 1}`, `Sub-Chapter ${selectedSubIndex + 1} Article`)}
                              </p>
                              <p className="text-xs font-semibold text-black truncate">
                                {t(activeArticle.title, activeArticle.titleEn)}
                              </p>
                            </div>
                          </div>
                          <span className="text-[11px] font-bold text-[#005A8D] shrink-0">
                            {showArticlePanel ? t("Tutup", "Close") : t("Buka Artikel", "Open Article")}
                          </span>
                        </button>

                        {showArticlePanel && (
                          <div className="mt-2.5 rounded-2xl bg-[#001F3F] text-white p-4 space-y-2.5 shadow-md animate-in fade-in duration-200">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-sm font-bold leading-snug">
                                {t(activeArticle.title, activeArticle.titleEn)}
                              </h4>
                              <button
                                type="button"
                                onClick={() => setShowArticlePanel(false)}
                                className="text-white/70 hover:text-white p-0.5"
                                aria-label="Tutup artikel"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-xs text-white/85 leading-relaxed">
                              {t(activeArticle.summary, activeArticle.summaryEn)}
                            </p>
                            <div className="flex items-center justify-between pt-1 border-t border-white/15 text-[11px]">
                              <span className="text-[#7FB3D5] font-medium">{activeArticle.source}</span>
                              <a
                                href={activeArticle.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#7FB3D5] transition-colors"
                              >
                                {t("Sumber Resmi", "Official Source")}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>

                {/* Referensi, Artikel & Daftar Pustaka Card (Scrollable agar ringkas & sejajar) */}
                {currentChapter.references && currentChapter.references.length > 0 && (
                  <div className="rounded-3xl border border-[#7FB3D5]/50 bg-white p-5 space-y-3 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Library className="w-4 h-4 text-[#005A8D]" />
                        <span className="font-sans text-sm font-bold text-black">
                          {t("Referensi, Artikel & Daftar Pustaka", "References, Articles & Bibliography")}
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EAEDED] border border-[#7FB3D5]/40 text-[#003B5C]">
                        {t("Gulir", "Scroll")} • {chapterSphereLabel}
                      </span>
                    </div>

                    <ul className="max-h-[125px] overflow-y-auto pr-1.5 space-y-2 thin-scrollbar">
                      {currentChapter.references.map((refItem, rIdx) => (
                        <li
                          key={rIdx}
                          className="p-2.5 rounded-2xl bg-[#EAEDED]/55 border border-[#7FB3D5]/40 text-xs space-y-1 transition-colors hover:border-[#005A8D]/60"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-semibold text-black leading-snug">
                              {refItem.title}
                            </span>
                            <span
                              className={`shrink-0 text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                refItem.type === "Artikel"
                                  ? "bg-[#7FB3D5]/30 text-[#001F3F]"
                                  : "bg-[#001F3F]/10 text-[#003B5C]"
                              }`}
                            >
                              {refItem.type === "Artikel" ? t("Artikel", "Article") : t("Daftar Pustaka", "Bibliography")}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-2 text-[11px] text-black/75">
                            <span className="truncate">{refItem.source}</span>
                            {refItem.url && (
                              <a
                                href={refItem.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#005A8D] hover:underline shrink-0"
                              >
                                <span>{t("Buka", "Open")}</span>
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
                <div className="rounded-3xl border border-[#7FB3D5]/50 bg-[#EAEDED]/55 p-5 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-sm font-bold text-black">
                      {t(`Status Penyelesaian Bab ${selectedChapterIndex + 1}`, `Chapter ${selectedChapterIndex + 1} Completion Status`)}
                    </span>
                    {existingAttempt ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#003B5C] bg-[#7FB3D5]/30 px-2.5 py-0.5 rounded-full border border-[#7FB3D5]">
                        <CheckCircle2 className="w-3 h-3" />
                        {t(`Selesai (Skor ${existingAttempt.score})`, `Completed (Score ${existingAttempt.score})`)}
                      </span>
                    ) : isChapterCompleted ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <Unlock className="w-3 h-3" />
                        {t("Kuis Terbuka", "Quiz Unlocked")}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                        <Lock className="w-3 h-3" />
                        {t("Kuis Terkunci", "Quiz Locked")}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-black/80 leading-relaxed">
                    {existingAttempt
                      ? t(
                          `Anda telah menyelesaikan evaluasi bab ${chapterSphereLabel} dengan skor ${existingAttempt.score} (1x kesempatan, tidak dapat diulang).`,
                          `You have completed the ${chapterSphereLabel} chapter evaluation with a score of ${existingAttempt.score} (single attempt, cannot be retaken).`
                        )
                      : t(
                          `Selesaikan pembacaan seluruh sub-materi pada bab ini (${currentChapter.subMaterials.filter((s) => completedSubMaterials.includes(s.id)).length} dari ${currentChapter.subMaterials.length} selesai) untuk membuka evaluasi kuis sumatif C4.`,
                          `Complete all sub-materials in this chapter (${currentChapter.subMaterials.filter((s) => completedSubMaterials.includes(s.id)).length} of ${currentChapter.subMaterials.length} completed) to unlock the C4 summative quiz.`
                        )}
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => setActiveTab("kuis")}
                      disabled={!isChapterCompleted && !existingAttempt}
                      className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                        existingAttempt || isChapterCompleted
                          ? "bg-[#001F3F] text-white hover:bg-[#005A8D] shadow-sm cursor-pointer"
                          : "bg-slate-200 text-slate-500 cursor-not-allowed"
                      }`}
                    >
                      <Award className="w-4 h-4" />
                      <span>
                        {existingAttempt
                          ? t(`Lihat Hasil & Pembahasan ${chapterSphereLabel}`, `View Results & Review ${chapterSphereLabel}`)
                          : isChapterCompleted
                          ? t(`Buka Kuis Evaluasi ${chapterSphereLabel} (C4)`, `Open ${chapterSphereLabel} Evaluation Quiz (C4)`)
                          : t("Selesaikan Semua Sub-Materi untuk Membuka Kuis", "Complete All Sub-Materials to Unlock Quiz")}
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
            <div className="rounded-3xl border border-[#7FB3D5]/50 bg-[#EAEDED] p-6 sm:p-8 space-y-3 text-center">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-white border border-[#7FB3D5]/60 text-[#005A8D]">
                {t("Asesmen Sumatif HOTS • Level Kognitif C4", "HOTS Summative Assessment • Cognitive Level C4")}
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#001F3F]">
                {t("Kuis Evaluasi Analitis:", "Analytical Evaluation Quiz:")} {chapterTitleLabel}
              </h2>
              <p className="text-xs sm:text-sm text-black max-w-xl mx-auto leading-relaxed">
                {t(
                  "Soal dirancang berbasis stimulus fenomena geosfer kontekstual (peta, diagram, studi kasus nyata) untuk mengukur daya analisis sebab-akibat.",
                  "Questions are designed around contextual geosphere stimuli (maps, diagrams, real case studies) to measure cause-and-effect analytical reasoning."
                )}
              </p>
            </div>

            {/* Guard: Kunci Kuis Jika Materi Belum Diselesaikan (Siswa) */}
            {!isChapterCompleted && !existingAttempt && !isTeacher ? (
              <div className="rounded-3xl border border-[#7FB3D5]/60 bg-white p-7 sm:p-10 text-center space-y-5 shadow-sm">
                <div className="w-16 h-16 rounded-full bg-[#EAEDED] border border-[#7FB3D5]/60 text-[#003B5C] flex items-center justify-center mx-auto">
                  <Lock className="w-8 h-8" />
                </div>
                <div className="space-y-2 max-w-lg mx-auto">
                  <h3 className="font-sans text-xl font-bold text-[#001F3F]">
                    {t("Kuis Evaluasi Masih Terkunci", "Evaluation Quiz Is Locked")}
                  </h3>
                  <p className="text-xs sm:text-sm text-black leading-relaxed">
                    {t(
                      "Anda harus menandai selesai seluruh sub-materi pada bab ini terlebih dahulu sebelum dapat membuka dan mengerjakan Kuis Evaluasi (C4).",
                      "You must mark all sub-materials in this chapter as completed before unlocking and taking the Evaluation Quiz (C4)."
                    )}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("materi")}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#001F3F] text-white text-xs sm:text-sm font-semibold hover:bg-[#005A8D] transition-all shadow-md cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t("Kembali ke Materi Sfera", "Back to Sphere Materials")}</span>
                </button>
              </div>
            ) : (
              <>
                {/* Quiz Intro / Instructions */}
                {!quizStarted && !quizSubmitted && !existingAttempt && (
                  <div className="rounded-3xl border border-[#7FB3D5]/50 bg-white p-7 sm:p-10 text-center space-y-6 shadow-sm">
                    <div className="w-16 h-16 rounded-full bg-[#EAEDED] border border-[#7FB3D5]/60 text-[#005A8D] flex items-center justify-center mx-auto">
                      <Award className="w-8 h-8" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-sans text-xl font-bold text-[#001F3F]">
                        {t("Petunjuk Pengerjaan Asesmen", "Assessment Instructions")}
                      </h3>
                      <ul className="text-xs sm:text-sm text-black space-y-2 max-w-md mx-auto text-left list-disc pl-5">
                        <li>
                          {t("Jumlah soal:", "Number of questions:")}{" "}
                          <strong>{chapterQuestions.length} {t("butir soal C4", "C4 analytical items")}</strong>.
                        </li>
                        <li>
                          {t(
                            "Setiap soal dilengkapi stimulus gambar/peta/diagram yang selaras dengan materi bab.",
                            "Each question includes an image/map/diagram stimulus aligned with the chapter material."
                          )}
                        </li>
                        <li>
                          {t(
                            "Bacalah stimulus secara seksama sebelum memilih opsi analisis.",
                            "Read the stimulus carefully before selecting your analytical answer."
                          )}
                        </li>
                        <li>
                          {t(
                            "Pembahasan analitis mendalam akan ditampilkan setelah kuis selesai.",
                            "Detailed analytical feedback will be shown after you submit the quiz."
                          )}
                        </li>
                      </ul>

                      <div className="max-w-md mx-auto rounded-2xl border border-[#005A8D]/40 bg-[#EAEDED] px-4 py-3 text-left text-xs sm:text-sm text-[#001F3F] font-medium leading-relaxed">
                        <strong>{t("Perhatian (1x Pengerjaan):", "Notice (Single Attempt Only):")}</strong>{" "}
                        {t(
                          "Kuis evaluasi pada setiap sfera hanya dapat dikerjakan 1 kali dan tidak dapat diulang setelah jawaban dikirimkan.",
                          "The evaluation quiz for each sphere can only be taken once and cannot be retaken after submission."
                        )}
                      </div>
                    </div>

                    <div>
                      <button
                        onClick={() => {
                          setQuizRemainingSeconds(QUIZ_DURATION_SECONDS);
                          setQuizStarted(true);
                          setCurrentQuestionIndex(0);
                        }}
                        className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#001F3F] text-white text-xs sm:text-sm font-semibold hover:bg-[#005A8D] transition-all shadow-md cursor-pointer"
                      >
                        <span>{t("Mulai Kerjakan Kuis Sekarang", "Start Quiz Now")}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Quiz Active Player (FR-07) */}
                {quizStarted && !quizSubmitted && !existingAttempt && chapterQuestions.length > 0 && (
                  <div className="rounded-3xl border border-[#7FB3D5]/50 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
                    {/* Progress bar question + 15-Min Countdown Timer */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#003B5C] pb-2 border-b border-[#7FB3D5]/40">
                      <span>
                        {t("Soal", "Question")} {currentQuestionIndex + 1} {t("dari", "of")} {chapterQuestions.length}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs ${
                            quizRemainingSeconds <= 120
                              ? "bg-rose-600 text-white animate-pulse"
                              : "bg-[#001F3F] text-white"
                          }`}
                          title={t("Sisa Waktu Pengerjaan (15 Menit)", "Remaining Time (15 Minutes)")}
                        >
                          <Clock className="w-3.5 h-3.5 text-[#7FB3D5]" />
                          <span>{formatDuration(quizRemainingSeconds)}</span>
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[#EAEDED] border border-[#7FB3D5]/60 text-[#005A8D]">
                          {t("Level Kognitif C4 (Menganalisis)", "Cognitive Level C4 (Analyzing)")}
                        </span>
                      </div>
                    </div>

                    {/* Stimulus Panel */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-[#EAEDED] border border-[#7FB3D5]/50 space-y-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#005A8D] block">
                        {t("Stimulus Kontekstual", "Contextual Stimulus")} ({chapterQuestions[currentQuestionIndex].stimulus_type.toUpperCase()}):
                      </span>
                      {chapterQuestions[currentQuestionIndex].stimulus_url && (
                        <div className="rounded-xl overflow-hidden max-h-[320px] bg-white border border-[#7FB3D5]/50 flex items-center justify-center">
                          <img
                            src={chapterQuestions[currentQuestionIndex].stimulus_url}
                            alt="Stimulus Soal C4"
                            className="w-full h-auto max-h-[320px] object-contain mx-auto"
                          />
                        </div>
                      )}
                      <p className="text-xs sm:text-sm text-black font-medium leading-relaxed italic">
                        "{chapterQuestions[currentQuestionIndex].stimulus_text}"
                      </p>
                    </div>

                    {/* Question Text */}
                    <div className="space-y-2">
                      <h4 className="font-sans text-base sm:text-lg font-bold text-[#001F3F] leading-snug">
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
                                ? "bg-[#EAEDED] border-[#005A8D] ring-1 ring-[#005A8D] shadow-sm"
                                : "bg-white border-[#7FB3D5]/50 hover:border-[#005A8D]/70"
                            }`}
                          >
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                                isSelected
                                  ? "bg-[#005A8D] text-white"
                                  : "bg-[#EAEDED] border border-[#7FB3D5]/60 text-[#003B5C]"
                              }`}
                            >
                              {opt.id}
                            </span>
                            <span className="text-xs sm:text-sm text-black leading-relaxed">
                              {opt.text}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Question Navigation */}
                    <div className="pt-4 border-t border-[#7FB3D5]/40 flex items-center justify-between">
                      {currentQuestionIndex > 0 ? (
                        <button
                          onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#7FB3D5]/60 text-xs font-semibold text-[#003B5C] hover:bg-[#EAEDED] cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>{t("Soal Sebelumnya", "Previous Question")}</span>
                        </button>
                      ) : <div />}

                      {currentQuestionIndex < chapterQuestions.length - 1 ? (
                        <button
                          onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
                          disabled={!userAnswers[chapterQuestions[currentQuestionIndex].question_id]}
                          className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                            userAnswers[chapterQuestions[currentQuestionIndex].question_id]
                              ? "bg-[#001F3F] text-white hover:bg-[#005A8D] cursor-pointer"
                              : "bg-slate-200 text-slate-400 cursor-not-allowed"
                          }`}
                        >
                          <span>{t("Soal Berikutnya", "Next Question")}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          onClick={handleQuizSubmit}
                          disabled={!userAnswers[chapterQuestions[currentQuestionIndex].question_id]}
                          className={`px-6 py-2 rounded-full text-xs font-semibold transition-all ${
                            userAnswers[chapterQuestions[currentQuestionIndex].question_id]
                              ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm cursor-pointer"
                              : "bg-slate-200 text-slate-400 cursor-not-allowed"
                          }`}
                        >
                          {t("Selesai & Kirim Jawaban (1x)", "Finish & Submit (1x Only)")}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Quiz Results & Feedback (FR-08) — 1x Pengerjaan Permanen */}
                {(quizSubmitted || existingAttempt) && (() => {
                  const finalScore = existingAttempt ? existingAttempt.score : calculateScore();
                  const finalAnswers = existingAttempt ? existingAttempt.answers : userAnswers;
                  return (
                    <div className="space-y-6">
                      {/* Result Card */}
                      <div className="rounded-3xl border border-[#7FB3D5]/50 bg-white p-7 sm:p-10 text-center space-y-4 shadow-sm">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#EAEDED] border border-[#7FB3D5]/60">
                          <span className="font-sans text-3xl font-extrabold text-[#001F3F]">
                            {finalScore}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-sans text-2xl font-bold text-[#001F3F]">
                            {finalScore >= 75
                              ? t("Luar Biasa! Kemampuan Analisis C4 Tercapai", "Great Job! C4 Analytical Mastery Achieved")
                              : t("Tetap Semangat! Pelajari Kembali Pembahasan", "Keep Learning! Review the Analytical Explanations")}
                          </h3>
                          <p className="text-xs sm:text-sm text-black mt-1">
                            {t("Peserta Didik:", "Student:")} <strong className="text-[#001F3F]">{studentName}</strong> • {t("Evaluasi Bab", "Chapter Evaluation")} {chapterSphereLabel}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EAEDED] border border-[#7FB3D5]/60 text-xs font-semibold text-[#003B5C]">
                            <Lock className="w-3.5 h-3.5 text-[#005A8D]" />
                            <span>
                              {t(
                                "Kuis Selesai Dikerjakan (1x Kesempatan — Tidak Dapat Diulang)",
                                "Quiz Completed (Single Attempt — Cannot Be Retaken)"
                              )}
                            </span>
                          </div>
                          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EBF5FB] border border-[#7FB3D5]/60 text-xs font-semibold text-[#001F3F]">
                            <Clock className="w-3.5 h-3.5 text-[#005A8D]" />
                            <span>
                              {t("Waktu Pengerjaan:", "Duration:")}{" "}
                              {formatDuration(existingAttempt?.durationSeconds ?? (QUIZ_DURATION_SECONDS - quizRemainingSeconds))}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowCertificateModal(true)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#001F3F] text-white text-xs font-semibold hover:bg-[#005A8D] transition-colors cursor-pointer"
                          >
                            <Award className="w-3.5 h-3.5" />
                            <span>{t("Lihat Sertifikat Nilai (6 Sfera)", "View Score Certificate (6 Spheres)")}</span>
                          </button>
                        </div>
                      </div>

                      {/* Detailed Feedback on Every Item (FR-08) */}
                      <div className="space-y-4">
                        <h4 className="font-sans text-base sm:text-lg font-bold text-[#001F3F]">
                          {t("Pembahasan Analitis Butir Soal (Feedback):", "Analytical Item Feedback:")}
                        </h4>
                        {chapterQuestions.map((q, idx) => {
                          const chosen = finalAnswers[q.question_id];
                          const isCorrect = chosen === q.correct_option;
                          return (
                            <div
                              key={q.question_id}
                              className={`rounded-2xl border p-5 space-y-3 bg-white ${
                                isCorrect ? "border-emerald-400" : "border-rose-300"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span className="text-xs font-bold text-[#001F3F]">
                                  {t("Soal", "Question")} {idx + 1}
                                </span>
                                {isCorrect ? (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                                    <Check className="w-3.5 h-3.5" /> {t("Jawaban Anda Benar", "Correct Answer")} ({t("Opsi", "Option")} {chosen})
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full">
                                    <X className="w-3.5 h-3.5" /> {t("Jawaban Anda: Opsi", "Your Answer: Option")} {chosen || "-"} ({t("Kunci:", "Key:")} {q.correct_option})
                                  </span>
                                )}
                              </div>

                              <p className="text-xs sm:text-sm font-semibold text-black">
                                {q.question_text}
                              </p>

                              {/* Analytic Explanation */}
                              <div className="p-3.5 rounded-xl bg-[#EAEDED] border border-[#7FB3D5]/50 text-xs text-black leading-relaxed">
                                <strong className="text-[#001F3F] block mb-1">
                                  {t("Pembahasan Analitis:", "Analytical Explanation:")}
                                </strong>
                                {q.feedback_explanation}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}
              </>
            )}
          </section>
        )}

        {/* ================= TAB 3: PANEL GURU GEOGRAFI (SEMUA PEMBAHASAN, NILAI, WAKTU, EXPORT SPREADSHEET) ================= */}
        {activeTab === "guru" && isTeacher && (() => {
          const allAttemptEntries = Object.entries(quizAttempts).map(([key, rec]) => {
            const parts = key.split("_");
            const chapId = rec.chapterId || (parts.length > 1 ? parts[parts.length - 1] : key);
            const email = rec.studentEmail || (parts.length > 1 ? parts.slice(0, -1).join("_") : "-");
            const matchedUser = registeredUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
            const chap = geosferChapters.find((c) => c.id === chapId);
            const qs = c4QuizBank.filter((q) => q.chapter_id === chapId);
            const correctCount = qs.filter((q) => rec.answers?.[q.question_id] === q.correct_option).length;
            return {
              key,
              studentName: rec.studentName || matchedUser?.name || email,
              email,
              chapterId: chapId,
              sphereName: chap?.sphereName || chapId,
              score: rec.score,
              correctCount,
              wrongCount: qs.length - correctCount,
              questions: qs,
              answers: rec.answers || {},
              durationSeconds: rec.durationSeconds ?? 0,
              submittedAt: rec.submittedAt,
            };
          });

          const exportToSpreadsheet = () => {
            const headers = [
              "Nama Siswa",
              "Email / NISN",
              "Bab Sfera",
              "Nilai Akhir",
              "Jumlah Benar",
              "Jumlah Salah",
              "Waktu Pengerjaan (MM:SS)",
              "Detail Benar/Salah (Soal 1-10)",
              "Waktu Submit",
            ];
            const rows = allAttemptEntries.map((row) => {
              const detail = row.questions
                .map((q, idx) => `S${idx + 1}:${row.answers[q.question_id] === q.correct_option ? "Benar" : "Salah"}`)
                .join(" | ");
              return [
                `"${row.studentName.replace(/"/g, '""')}"`,
                `"${row.email}"`,
                `"${row.sphereName}"`,
                row.score,
                row.correctCount,
                row.wrongCount,
                `"${formatDuration(row.durationSeconds)}"`,
                `"${detail}"`,
                `"${new Date(row.submittedAt).toLocaleString("id-ID")}"`,
              ].join(",");
            });
            const csv = "\uFEFF" + [headers.join(","), ...rows].join("\n");
            const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "Rekap_Nilai_Geografi_SMAN1Mejayan.csv";
            a.click();
            URL.revokeObjectURL(url);
          };

          const filteredQuestions =
            guruFilterChapter === "all"
              ? c4QuizBank
              : c4QuizBank.filter((q) => q.chapter_id === guruFilterChapter);

          return (
            <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 space-y-10">
              {/* Banner Guru */}
              <div className="rounded-3xl bg-[#001F3F] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#7FB3D5]">
                    {t("Mode Khusus Guru Pengampu Geografi Kelas X", "Geography Teacher Special Mode")}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold">
                    {t("Rekap Nilai Siswa, Waktu Pengerjaan & Pembahasan Lengkap", "Student Scores, Completion Time & Full Answer Keys")}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={exportToSpreadsheet}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow-md transition-colors cursor-pointer shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>{t("Konversi ke Spreadsheet (.CSV)", "Export to Spreadsheet (.CSV)")}</span>
                </button>
              </div>

              {/* Output Nilai Siswa (Benar/Salah Terlihat + Waktu Pengerjaan) */}
              <div className="rounded-3xl bg-white border border-[#7FB3D5]/50 p-6 sm:p-8 shadow-sm space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-lg font-bold text-[#001F3F]">
                    {t("1. Output Nilai Siswa & Waktu Pengerjaan", "1. Student Scores & Completion Times")}
                  </h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#EBF5FB] text-[#005A8D]">
                    {allAttemptEntries.length} {t("Rekaman Pengerjaan", "Attempt Records")}
                  </span>
                </div>

                {allAttemptEntries.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-[#F4F9FC] border border-[#7FB3D5]/40 text-center text-xs sm:text-sm text-black/70">
                    {t(
                      "Belum ada data pengerjaan kuis siswa di perangkat ini. Saat siswa mengerjakan kuis, nilai, detail benar/salah tiap soal, dan waktu pengerjaan akan tampil otomatis di sini.",
                      "No student quiz attempts recorded on this browser yet. Once students submit quizzes, scores, per-item results, and completion times will appear here."
                    )}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-[#7FB3D5]/50 text-[#001F3F] bg-[#F4F9FC]">
                          <th className="py-3 px-3 font-bold">{t("Nama Siswa", "Student Name")}</th>
                          <th className="py-3 px-3 font-bold">{t("Bab Sfera", "Sphere Chapter")}</th>
                          <th className="py-3 px-3 font-bold">{t("Nilai", "Score")}</th>
                          <th className="py-3 px-3 font-bold">{t("Benar / Salah", "Correct / Wrong")}</th>
                          <th className="py-3 px-3 font-bold">{t("Waktu", "Duration")}</th>
                          <th className="py-3 px-3 font-bold">{t("Rincian Nomor 1–10", "Items 1–10 Breakdown")}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#7FB3D5]/30">
                        {allAttemptEntries.map((row) => (
                          <tr key={row.key} className="hover:bg-[#F8FBFD]">
                            <td className="py-3 px-3 font-semibold text-black">
                              <div>{row.studentName}</div>
                              <div className="text-[11px] text-black/60 font-normal">{row.email}</div>
                            </td>
                            <td className="py-3 px-3 font-medium text-[#005A8D]">
                              {lang === "en" ? (geosferChaptersEn[row.chapterId]?.sphereName || row.sphereName) : row.sphereName}
                            </td>
                            <td className="py-3 px-3 font-extrabold text-[#001F3F]">{row.score}</td>
                            <td className="py-3 px-3">
                              <span className="text-emerald-700 font-bold">{row.correctCount} {t("Benar", "Correct")}</span>
                              {" / "}
                              <span className="text-rose-600 font-bold">{row.wrongCount} {t("Salah", "Wrong")}</span>
                            </td>
                            <td className="py-3 px-3 font-mono font-semibold text-[#001F3F]">
                              {formatDuration(row.durationSeconds)}
                            </td>
                            <td className="py-3 px-3">
                              <div className="flex flex-wrap gap-1">
                                {row.questions.map((q, i) => {
                                  const ok = row.answers[q.question_id] === q.correct_option;
                                  return (
                                    <span
                                      key={q.question_id}
                                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                        ok ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                                      }`}
                                    >
                                      {i + 1}:{ok ? "✓" : "✗"}
                                    </span>
                                  );
                                })}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Semua Pembahasan Materi & Kunci Soal (6 Sfera) */}
              <div className="rounded-3xl bg-white border border-[#7FB3D5]/50 p-6 sm:p-8 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-[#001F3F]">
                    {t("2. Semua Pembahasan Materi & Kunci Evaluasi C4 (60 Soal)", "2. All Material Explanations & C4 Answer Keys (60 Questions)")}
                  </h3>
                  <select
                    value={guruFilterChapter}
                    onChange={(e) => setGuruFilterChapter(e.target.value)}
                    className="px-3.5 py-2 rounded-xl border border-[#7FB3D5]/60 bg-[#F4F9FC] text-xs font-semibold text-[#001F3F]"
                  >
                    <option value="all">{t("Semua 6 Sfera (60 Soal)", "All 6 Spheres (60 Questions)")}</option>
                    {geosferChapters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {lang === "en" ? (geosferChaptersEn[c.id]?.sphereName || c.sphereName) : c.sphereName} ({t("10 Soal", "10 Questions")})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredQuestions.map((q) => (
                    <div
                      key={q.question_id}
                      className="rounded-2xl border border-[#7FB3D5]/40 bg-[#F8FBFD] p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-[#005A8D] uppercase">{q.question_id} • {q.chapter_id}</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          {t("Kunci:", "Key:")} {q.correct_option}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-[#001F3F] leading-snug">{q.question_text}</p>
                      <p className="text-[11px] text-black/80 leading-relaxed">
                        <strong>{t("Pembahasan:", "Explanation:")}</strong> {q.feedback_explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })()}
      </main>

      {/* Modal Sertifikat Nilai Evaluasi Geosfer (Bertandatangan Guru Pengampu) */}
      {showCertificateModal && (() => {
        const sphereScores = geosferChapters.map((chap) => {
          const k = currentUser ? `${currentUser.email.toLowerCase()}_${chap.id}` : chap.id;
          const rec = quizAttempts[k];
          return {
            id: chap.id,
            name: chap.sphereName,
            score: rec ? rec.score : null,
            duration: rec?.durationSeconds ?? 0,
          };
        });
        const completedScores = sphereScores.filter((s) => s.score !== null) as {
          id: string;
          name: string;
          score: number;
          duration: number;
        }[];
        const avgScore =
          completedScores.length > 0
            ? Math.round(completedScores.reduce((acc, s) => acc + s.score, 0) / geosferChapters.length)
            : 0;
        const allSixDone = completedScores.length === geosferChapters.length;

        return (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:p-0 print:bg-white">
            <div
              id="printable-certificate"
              className="bg-[#FDFBF5] rounded-xl max-w-5xl w-full p-4 sm:p-6 shadow-2xl relative my-4 overflow-hidden print:my-0 print:rounded-none"
            >
              {/* Hologram / Watermark Transparan Logo SMAN 1 Mejayan di Tengah Belakang */}
              <img
                src="/images/logo-sman1-mejayan.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 h-72 sm:h-96 object-contain opacity-[0.11] z-0"
              />

              {/* Geometric Navy & Gold Stepped Corner Accent (Bottom-Left persis seperti contoh) */}
              <svg
                viewBox="0 0 280 280"
                className="pointer-events-none absolute bottom-0 left-0 w-44 sm:w-60 h-auto z-0"
                aria-hidden="true"
              >
                {/* Upper stepped chevron */}
                <polygon points="0,15 72,88 30,130 0,100" fill="#0B2347" />
                <polyline points="0,30 56,86 18,124" fill="none" stroke="#D4AF37" strokeWidth="2.2" />
                {/* Middle stepped chevron */}
                <polygon points="0,68 95,163 45,213 0,168" fill="#13386C" />
                <polyline points="0,84 79,163 32,210" fill="none" stroke="#D4AF37" strokeWidth="2.2" />
                {/* Main lower diagonal */}
                <polygon points="0,192 98,132 246,280 0,280" fill="#0B2347" />
                <line x1="86" y1="142" x2="224" y2="280" stroke="#D4AF37" strokeWidth="2.5" />
                <line x1="74" y1="152" x2="202" y2="280" stroke="#D4AF37" strokeWidth="2" />
              </svg>

              {/* Inner Crisp Gold Frame */}
              <div className="relative z-10 border-[2px] border-[#C9A227] p-5 sm:p-8 print:p-5 space-y-4 print:space-y-3 print:h-full print:flex print:flex-col print:justify-between">
                <button
                  type="button"
                  onClick={() => setShowCertificateModal(false)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#001F3F]/10 hover:bg-[#001F3F]/20 flex items-center justify-center text-[#001F3F] cursor-pointer print:hidden"
                  aria-label="Tutup sertifikat"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Kop Surat Resmi SMA Negeri 1 Mejayan (Terpusat) */}
                <div className="relative flex flex-col md:flex-row print:flex-row items-center justify-center gap-4 md:gap-8 print:gap-8 border-b-2 border-[#0B2347] pb-3 px-6">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/logo-sman1-mejayan.jpg"
                      alt="Logo SMA Negeri 1 Mejayan"
                      className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0"
                    />
                    <div className="font-serif text-left leading-snug">
                      <h3 className="text-base sm:text-xl font-extrabold uppercase tracking-wide text-[#0B2347]">
                        SMA NEGERI 1 MEJAYAN
                      </h3>
                      <p className="text-[11px] sm:text-xs font-bold uppercase text-[#0B2347]">
                        PEMBELAJARAN GEOGRAFI FASE E (KELAS X)
                      </p>
                      <p className="text-[10px] sm:text-[11px] font-bold uppercase text-[#0B2347]/85">
                        MULTIMEDIA INTERAKTIF DINAMIKA GEOSFER
                      </p>
                      <p className="text-[10px] sm:text-[11px] font-semibold uppercase text-[#005A8D]">
                        KEMITRAAN S-1 TEKNOLOGI PENDIDIKAN UNESA
                      </p>
                    </div>
                  </div>

                  <div className="font-serif text-left text-[10px] sm:text-[11px] text-[#0B2347]/85 leading-tight space-y-0.5 shrink-0">
                    <p className="font-bold text-[#0B2347]">SMA Negeri 1 Mejayan</p>
                    <p>Jl. P. Sudirman Kecamatan Mejayan</p>
                    <p>NPSN 20507733</p>
                    <p className="text-[#005A8D] underline">E sman1mjyn@gmail.com</p>
                    <p>T. +62 85792788307</p>
                  </div>
                </div>

                {/* Judul Sertifikat (Bersih Tanpa Segel Medali) */}
                <div className="relative flex items-center justify-center pt-1">
                  <div className="text-center space-y-1.5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.12em] text-[#0B2347] uppercase">
                      {t("SERTIFIKAT PENCAPAIAN", "CERTIFICATE OF ACHIEVEMENT")}
                    </h2>
                    <div className="inline-block border-2 border-[#0B2347] px-5 py-0.5 text-[11px] font-bold tracking-[0.18em] text-[#0B2347] uppercase bg-[#FDFBF5]">
                      {t("EVALUASI DINAMIKA GEOSFER • LEVEL KOGNITIF C4", "GEOSPHERE DYNAMICS EVALUATION • COGNITIVE LEVEL C4")}
                    </div>
                  </div>
                </div>

                {/* Penerima Sertifikat */}
                <div className="text-center space-y-2">
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#0B2347]/75">
                    {t("SERTIFIKAT INI DIBERIKAN DENGAN BANGGA KEPADA", "THIS CERTIFICATE IS PROUDLY PRESENTED TO")}
                  </p>
                  <p className="font-serif italic text-3xl sm:text-4xl font-bold text-[#0B2347] border-b-2 border-[#0B2347]/70 inline-block px-10 pb-1">
                    {studentName}
                  </p>
                  <p className="text-xs text-[#0B2347]/80 max-w-2xl mx-auto leading-relaxed">
                    {t("Peserta didik SMA Negeri 1 Mejayan", "Student of SMA Negeri 1 Mejayan")} ({currentUser?.email || "-"}) {t("yang telah menyelesaikan", "who has completed")}{" "}
                    <strong>{completedScores.length} {t("dari 6 Sfera", "of 6 Spheres")}</strong> {t("asesmen kognitif level C4 Geografi Fase E (Kelas X) dengan predikat", "of Phase E (Grade X) Geography Level C4 cognitive assessments with predicate")}{" "}
                    <strong>
                      {allSixDone ? (avgScore >= 75 ? t("Sangat Baik", "Excellent") : t("Baik", "Good")) : t("Dalam Proses", "In Progress")}
                    </strong>.
                  </p>
                </div>

                {/* Rincian Nilai 6 Sfera (Landscape 6 Kolom) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 print:grid-cols-6 gap-2.5 print:gap-2 pt-1">
                  {sphereScores.map((s) => (
                    <div
                      key={s.id}
                      className="rounded-lg border border-[#C9A227]/60 bg-white/90 p-2.5 text-center shadow-sm"
                    >
                      <p className="text-[10px] font-bold text-[#005A8D] uppercase truncate">
                        {lang === "en" ? (geosferChaptersEn[s.id]?.sphereName || s.name) : s.name}
                      </p>
                      <p className="text-xl font-extrabold text-[#0B2347] mt-0.5">
                        {s.score !== null ? s.score : "-"}
                      </p>
                      <p className="text-[10px] text-black/60">
                        {s.score !== null ? `${formatDuration(s.duration)}` : t("Belum", "Pending")}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Pengesahan (TTD Dikosongkan untuk Tanda Tangan Langsung Guru) */}
                <div className="flex flex-col sm:flex-row print:flex-row items-end justify-between gap-6 pt-3 print:pt-1">
                  <div className="text-xs text-[#0B2347]/80 space-y-1 text-center sm:text-left print:text-left sm:pl-24 print:pl-24">
                    <p className="font-semibold">
                      Madiun, {new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                    <p className="text-[11px] text-[#0B2347]/65">
                      Serahkan cetak sertifikat ini kepada Guru Pengampu untuk tanda tangan langsung.
                    </p>
                  </div>
                  <div className="text-center min-w-[230px]">
                    <p className="text-xs font-semibold text-[#0B2347]">Mengetahui,</p>
                    <p className="text-xs font-semibold text-[#0B2347]">Guru Pengampu Geografi Kelas X</p>
                    {/* Ruang Kosong TTD Basah */}
                    <div className="h-16 print:h-12" aria-label="Ruang kosong tanda tangan guru" />
                    <p className="text-xs font-bold text-[#0B2347] border-t border-[#0B2347] pt-1">
                      Yasinta Mujiariskasari, S.Pd
                    </p>
                    <p className="text-[11px] text-[#0B2347]/75">NIP. 19930125 202521 2 099</p>
                  </div>
                </div>

                <div className="flex justify-center pt-1 print:hidden">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B2347] text-white text-xs font-bold hover:bg-[#005A8D] cursor-pointer shadow-md"
                  >
                    <Printer className="w-4 h-4" />
                    <span>{t("Cetak / Simpan PDF Sertifikat (F4 - 1 Halaman)", "Print / Save F4 Certificate PDF (1 Page)")}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      <AppFooter />
    </>
  );
}
