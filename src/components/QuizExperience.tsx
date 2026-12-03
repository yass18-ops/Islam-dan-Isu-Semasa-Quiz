"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Copy,
  Check,
  Flame,
  Info,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
  Zap,
} from "lucide-react";
import {
  getPersona,
  Lang,
  PILLARS,
  PillarId,
  QUIZ_QUESTIONS,
  QuizQuestion,
  UI_COPY,
} from "@/data/quizData";
import { soundFX } from "@/lib/sound";
import type { CompassMood } from "./CompassScene3D";
import TiltCard3D from "./TiltCard3D";
import SongketBorder from "./SongketBorder";
import { BoothQRModal, CreditsModal } from "./BoothModals";

const CompassScene3D = dynamic(() => import("./CompassScene3D"), {
  ssr: false,
});

type ScreenState = "welcome" | "quiz" | "result";
type QuizMode = "quick" | "full";

interface AnswerRecord {
  questionId: string;
  pillar: PillarId;
  selectedId: string;
  isCorrect: boolean;
}

const OPTION_KEYS = ["A", "B", "C", "D"];

function getPlatformStyle(platform: string) {
  switch (platform) {
    case "TikTok":
      return "bg-[#38D3B8]/15 text-[#7CF2DC] border-[#38D3B8]/35";
    case "Instagram":
      return "bg-[#F4A261]/15 text-[#FBC593] border-[#F4A261]/35";
    case "X":
      return "bg-[#60A5FA]/15 text-[#A5CEFD] border-[#60A5FA]/35";
    case "WhatsApp":
      return "bg-[#34D399]/15 text-[#86EFAC] border-[#34D399]/35";
    default:
      return "bg-[#E8B954]/15 text-[#F6D789] border-[#E8B954]/35";
  }
}

export default function QuizExperience() {
  const [lang, setLang] = useState<Lang>("bm");
  const [screen, setScreen] = useState<ScreenState>("welcome");
  const [mode, setMode] = useState<QuizMode>("quick");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [streak, setStreak] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [qrOpen, setQrOpen] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedId !== null;
  const isCurrentCorrect =
    isAnswered && currentQuestion && selectedId === currentQuestion.correctId;

  const score = useMemo(
    () => answers.filter((a) => a.isCorrect).length,
    [answers]
  );

  const progress = useMemo(() => {
    if (screen === "welcome") return 0;
    if (screen === "result") return 1;
    if (questions.length === 0) return 0;
    return (currentIndex + (isAnswered ? 1 : 0)) / questions.length;
  }, [screen, currentIndex, isAnswered, questions.length]);

  const persona = useMemo(
    () => getPersona(score, questions.length || 1),
    [score, questions.length]
  );

  const compassMood: CompassMood = useMemo(() => {
    if (screen === "welcome") return "idle";
    if (screen === "result") return "victory";
    if (!isAnswered) return "active";
    return isCurrentCorrect ? "correct" : "wrong";
  }, [screen, isAnswered, isCurrentCorrect]);

  const pillarStats = useMemo(() => {
    const map: Record<PillarId, { correct: number; total: number }> = {
      influencer: { correct: 0, total: 0 },
      modern: { correct: 0, total: 0 },
      factcheck: { correct: 0, total: 0 },
      fortress: { correct: 0, total: 0 },
    };
    answers.forEach((a) => {
      map[a.pillar].total += 1;
      if (a.isCorrect) map[a.pillar].correct += 1;
    });
    return map;
  }, [answers]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundFX.enabled = next;
    if (next) soundFX.playTap();
  };

  const toggleLang = (next: Lang) => {
    setLang(next);
    soundFX.playTap();
  };

  const startQuiz = useCallback((chosenMode: QuizMode) => {
    soundFX.playTap();
    const deck =
      chosenMode === "quick"
        ? QUIZ_QUESTIONS.filter((q) => q.featuredInQuick)
        : [...QUIZ_QUESTIONS];
    setMode(chosenMode);
    setQuestions(deck);
    setCurrentIndex(0);
    setSelectedId(null);
    setAnswers([]);
    setStreak(0);
    setScreen("quiz");
  }, []);

  const handleSelectOption = useCallback(
    (optionId: string) => {
      if (!currentQuestion || isAnswered) return;
      const correct = optionId === currentQuestion.correctId;
      setSelectedId(optionId);
      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          pillar: currentQuestion.pillar,
          selectedId: optionId,
          isCorrect: correct,
        },
      ]);

      if (correct) {
        soundFX.playCorrect();
        setStreak((s) => {
          const next = s + 1;
          if (next >= 2) {
            confetti({
              particleCount: 28,
              spread: 55,
              origin: { y: 0.72 },
              colors: ["#E8B954", "#38D3B8", "#FFF3CF"],
              disableForReducedMotion: true,
            });
          }
          return next;
        });
      } else {
        soundFX.playWrong();
        setStreak(0);
      }
    },
    [currentQuestion, isAnswered]
  );

  const handleNext = useCallback(() => {
    soundFX.playTap();
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedId(null);
    } else {
      setScreen("result");
      soundFX.playVictory();
      confetti({
        particleCount: 75,
        spread: 85,
        origin: { y: 0.58 },
        colors: ["#E8B954", "#38D3B8", "#F7F3E9", "#F4A261"],
        disableForReducedMotion: true,
      });
    }
  }, [currentIndex, questions.length]);

  const resetToHome = useCallback(() => {
    soundFX.playTap();
    setScreen("welcome");
    setSelectedId(null);
    setCurrentIndex(0);
    setAnswers([]);
    setStreak(0);
  }, []);

  const handleCopyScore = useCallback(async () => {
    soundFX.playTap();
    const pct = Math.round((score / Math.max(questions.length, 1)) * 100);
    const summary =
      lang === "bm"
        ? `🧭 Kompas Gen Z (FPQS USIM)\nSkor saya: ${score}/${questions.length} (${pct}%)\nProfil: ${persona.title.bm} — ${persona.subtitle.bm}\nUji kompas digital anda di sini!`
        : `🧭 Gen Z Compass (FPQS USIM)\nMy score: ${score}/${questions.length} (${pct}%)\nProfile: ${persona.title.en} — ${persona.subtitle.en}\nTest your digital compass here!`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }, [score, questions.length, lang, persona]);

  // Keyboard shortcuts for snappy laptop/kiosk booth use
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (qrOpen || creditsOpen) {
        if (e.key === "Escape") {
          setQrOpen(false);
          setCreditsOpen(false);
        }
        return;
      }
      if (screen !== "quiz" || !currentQuestion) return;

      if (!isAnswered) {
        const idx = ["1", "2", "3", "4"].indexOf(e.key);
        if (idx !== -1 && currentQuestion.options[idx]) {
          handleSelectOption(currentQuestion.options[idx].id);
        }
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleNext();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    screen,
    currentQuestion,
    isAnswered,
    qrOpen,
    creditsOpen,
    handleSelectOption,
    handleNext,
  ]);

  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-x-hidden text-[#F7F3E9]">
      {/* Live Interactive 3D Astrolabe Backdrop */}
      <CompassScene3D
        mood={compassMood}
        progress={progress}
        accentHex={persona.accentColor}
      />

      {/* Minimal Floating Top Navigation Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-4xl items-center justify-between gap-2 px-4 py-4 sm:px-6">
        <button
          onClick={resetToHome}
          className="group flex items-center gap-2.5 rounded-full border border-[#E5B654]/30 bg-[#081931]/75 px-3.5 py-2 backdrop-blur-md transition hover:border-[#E5B654]/65"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#F2C96B] to-[#C88E2B] text-[#071830] shadow-md shadow-[#E8B954]/20 transition group-hover:rotate-45">
            <Compass className="h-4 w-4" />
          </span>
          <div className="text-left leading-tight">
            <p className="font-display text-xs font-bold tracking-wide text-[#FFF9EC] sm:text-sm">
              {UI_COPY.brand[lang]}
            </p>
            <p className="hidden text-[10px] text-[#9BB7D4] sm:block">
              {UI_COPY.courseTag[lang]}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* BM / EN Instant Toggle */}
          <div
            className="flex items-center rounded-full border border-white/15 bg-[#081931]/80 p-0.5 backdrop-blur-md"
            role="group"
            aria-label="Language toggle"
          >
            {(["bm", "en"] as Lang[]).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  onClick={() => toggleLang(code)}
                  className={`relative rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold uppercase transition ${
                    active ? "text-[#061428]" : "text-[#B5CBE2] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F2C96B] to-[#E5B654]"
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              );
            })}
          </div>

          {/* Sound FX Toggle */}
          <button
            onClick={toggleSound}
            aria-label={soundOn ? "Mute sound" : "Enable sound"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#081931]/80 text-[#CBE0F5] backdrop-blur-md transition hover:border-[#38D3B8]/50 hover:text-[#38D3B8]"
          >
            {soundOn ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-60" />
            )}
          </button>

          {/* Booth QR Button */}
          <button
            onClick={() => {
              soundFX.playTap();
              setQrOpen(true);
            }}
            className="flex items-center gap-1.5 rounded-full border border-[#38D3B8]/35 bg-[#081931]/80 px-3 py-2 text-xs font-medium text-[#8AF0DE] backdrop-blur-md transition hover:border-[#38D3B8]/70 hover:bg-[#38D3B8]/15"
          >
            <QrCode className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{UI_COPY.qrButton[lang]}</span>
          </button>

          {/* Group 6 & Sources Info */}
          <button
            onClick={() => {
              soundFX.playTap();
              setCreditsOpen(true);
            }}
            className="flex items-center gap-1.5 rounded-full border border-[#E5B654]/30 bg-[#081931]/80 px-3 py-2 text-xs font-medium text-[#F5D68E] backdrop-blur-md transition hover:border-[#E5B654]/65 hover:bg-[#E5B654]/15"
          >
            <Info className="h-3.5 w-3.5" />
            <span className="hidden md:inline">
              {UI_COPY.creditsButton[lang]}
            </span>
          </button>
        </div>
      </header>

      {/* Main Interactive Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 pb-6 pt-2 sm:px-6">
        <AnimatePresence mode="wait">
          {/* ===================== WELCOME / ATTRACT SCREEN ===================== */}
          {screen === "welcome" && (
            <motion.section
              key="welcome"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center text-center"
            >
              {/* Open window at top so bystanders admire the floating 3D Astrolabe */}
              <div className="mb-3 mt-4 inline-flex items-center gap-2 rounded-full border border-[#38D3B8]/35 bg-[#071830]/75 px-3.5 py-1.5 font-mono text-[11px] text-[#84EFE0] backdrop-blur-md sm:mt-8">
                <Sparkles className="h-3.5 w-3.5 text-[#E8B954]" />
                <span>{UI_COPY.heroBadge[lang]}</span>
              </div>

              <h1 className="font-display max-w-2xl text-3xl font-bold leading-[1.12] tracking-tight text-[#FFFDF7] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-5xl">
                {UI_COPY.heroTitleA[lang]}
                <span className="mt-1 block bg-gradient-to-r from-[#F6D686] via-[#E8B954] to-[#5BE4CE] bg-clip-text text-transparent">
                  {UI_COPY.heroTitleB[lang]}
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D0DFEE] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] sm:text-base">
                {UI_COPY.heroSubtitle[lang]}
              </p>

              {/* Two Tactile 3D Mode Launch Cards */}
              <div className="mt-7 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Quick Booth Mode (7 Questions) */}
                <TiltCard3D maxTilt={7}>
                  <button
                    onClick={() => startQuiz("quick")}
                    className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-[#E5B654]/55 bg-gradient-to-b from-[#0E274A]/90 to-[#07172E]/95 p-5 text-left shadow-2xl shadow-black/50 backdrop-blur-xl transition hover:border-[#F6D686]"
                  >
                    <SongketBorder className="mb-4 rounded-full opacity-90" />
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8B954]/20 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#F6D686]">
                        <Zap className="h-3 w-3" />
                        {UI_COPY.quickModeMeta[lang]}
                      </span>
                      <span className="rounded-full bg-[#38D3B8]/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#7CF2DC]">
                        {lang === "bm" ? "Disyorkan" : "Popular"}
                      </span>
                    </div>

                    <h2 className="font-display mt-3.5 text-xl font-bold text-[#FFFDF7]">
                      {UI_COPY.quickModeTitle[lang]}
                    </h2>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#BFD3E6]">
                      {UI_COPY.quickModeDesc[lang]}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#F6D686] transition group-hover:translate-x-1">
                      <span>{UI_COPY.startCta[lang]}</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </button>
                </TiltCard3D>

                {/* Full Challenge Mode (12 Questions) */}
                <TiltCard3D maxTilt={7}>
                  <button
                    onClick={() => startQuiz("full")}
                    className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-[#38D3B8]/40 bg-gradient-to-b from-[#0B2340]/88 to-[#061529]/94 p-5 text-left shadow-2xl shadow-black/50 backdrop-blur-xl transition hover:border-[#5BE4CE]"
                  >
                    <div className="mb-4 h-3 w-full rounded-full bg-gradient-to-r from-[#38D3B8]/40 via-[#60A5FA]/35 to-[#E8B954]/40" />
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38D3B8]/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#7CF2DC]">
                        <Compass className="h-3 w-3" />
                        {UI_COPY.fullModeMeta[lang]}
                      </span>
                    </div>

                    <h2 className="font-display mt-3.5 text-xl font-bold text-[#FFFDF7]">
                      {UI_COPY.fullModeTitle[lang]}
                    </h2>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#BFD3E6]">
                      {UI_COPY.fullModeDesc[lang]}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5BE4CE] transition group-hover:translate-x-1">
                      <span>{UI_COPY.startCta[lang]}</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </button>
                </TiltCard3D>
              </div>

              <p className="mt-5 font-mono text-[11px] text-[#8DA9C7]">
                ✦ {UI_COPY.hint3d[lang]} ✦
              </p>
            </motion.section>
          )}

          {/* ===================== ACTIVE QUIZ STAGE ===================== */}
          {screen === "quiz" && currentQuestion && (
            <motion.section
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              {/* Compact Progress & Telemetry Header */}
              <div className="mb-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-[#081931]/80 px-3 py-1 font-mono text-xs font-semibold text-[#F6D686] backdrop-blur-md">
                    {UI_COPY.questionOf[lang]} {currentIndex + 1} /{" "}
                    {questions.length}
                  </span>
                  <span
                    className="rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md"
                    style={{
                      borderColor: `${PILLARS[currentQuestion.pillar].color}55`,
                      backgroundColor: `${PILLARS[currentQuestion.pillar].color}18`,
                      color: PILLARS[currentQuestion.pillar].color,
                    }}
                  >
                    {PILLARS[currentQuestion.pillar].label[lang]}
                  </span>
                </div>

                {streak >= 2 && (
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex items-center gap-1 rounded-full border border-[#F4A261]/50 bg-[#F4A261]/20 px-2.5 py-1 font-mono text-xs font-bold text-[#FBC593]"
                  >
                    <Flame className="h-3.5 w-3.5" />
                    <span>
                      {streak} {UI_COPY.streak[lang]}
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Segmented Progress Bar */}
              <div className="mb-4 flex gap-1.5">
                {questions.map((q, idx) => {
                  const ans = answers[idx];
                  let barColor = "bg-white/15";
                  if (ans) {
                    barColor = ans.isCorrect ? "bg-[#38D3B8]" : "bg-[#F26D5B]";
                  } else if (idx === currentIndex) {
                    barColor = "bg-[#E8B954]";
                  }
                  return (
                    <div
                      key={q.id}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${barColor}`}
                    />
                  );
                })}
              </div>

              {/* 3D Interactive Question Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, x: 26, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -26, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 280, damping: 26 }}
                >
                  <TiltCard3D maxTilt={4}>
                    <div className="overflow-hidden rounded-3xl border border-[#E5B654]/30 bg-[#081A33]/88 shadow-2xl shadow-black/60 backdrop-blur-xl">
                      <SongketBorder />

                      <div className="p-5 sm:p-7">
                        {/* Optional Simulated Social Feed Snippet */}
                        {currentQuestion.snippet && (
                          <div className="mb-4 rounded-2xl border border-white/12 bg-[#040E1E]/80 p-3.5 sm:p-4">
                            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${getPlatformStyle(
                                    currentQuestion.snippet.platform
                                  )}`}
                                >
                                  {currentQuestion.snippet.platform}
                                </span>
                                <span className="font-mono text-xs text-[#C7D9EB]">
                                  {currentQuestion.snippet.handle}
                                </span>
                              </div>
                              <span className="font-mono text-[11px] text-[#8DA9C7]">
                                {currentQuestion.snippet.metric}
                              </span>
                            </div>
                            <p className="text-sm italic leading-relaxed text-[#FFF8E7]">
                              {currentQuestion.snippet.quote[lang]}
                            </p>
                          </div>
                        )}

                        {/* Question Prompt */}
                        <h2 className="font-display text-lg font-semibold leading-snug text-[#FFFDF7] sm:text-2xl">
                          {currentQuestion.prompt[lang]}
                        </h2>

                        {/* Tactile Option Buttons */}
                        <div className="mt-5 space-y-2.5">
                          {currentQuestion.options.map((opt, idx) => {
                            const isSelected = selectedId === opt.id;
                            const isCorrectOpt =
                              opt.id === currentQuestion.correctId;

                            let stateClasses =
                              "border-white/14 bg-white/[0.04] hover:border-[#E5B654]/60 hover:bg-[#E5B654]/10 text-[#ECF3FA]";
                            let keyClasses =
                              "border-white/20 bg-white/10 text-[#F5D68E]";

                            if (isAnswered) {
                              if (isCorrectOpt) {
                                stateClasses =
                                  "border-[#38D3B8] bg-[#38D3B8]/18 text-[#FFFDF7] shadow-lg shadow-[#38D3B8]/10";
                                keyClasses =
                                  "border-[#38D3B8] bg-[#38D3B8] text-[#051829]";
                              } else if (isSelected && !isCorrectOpt) {
                                stateClasses =
                                  "border-[#F26D5B] bg-[#F26D5B]/16 text-[#FFD9D3]";
                                keyClasses =
                                  "border-[#F26D5B] bg-[#F26D5B] text-[#1A0705]";
                              } else {
                                stateClasses =
                                  "border-white/8 bg-white/[0.02] text-[#8CA6C2] opacity-60";
                              }
                            }

                            return (
                              <motion.button
                                key={opt.id}
                                whileTap={!isAnswered ? { scale: 0.985 } : undefined}
                                disabled={isAnswered}
                                onClick={() => handleSelectOption(opt.id)}
                                className={`flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition duration-200 ${stateClasses}`}
                              >
                                <span
                                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold transition ${keyClasses}`}
                                >
                                  {OPTION_KEYS[idx]}
                                </span>
                                <span className="flex-1 text-sm font-medium leading-snug sm:text-[15px]">
                                  {opt.text[lang]}
                                </span>
                                {isAnswered && isCorrectOpt && (
                                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#38D3B8]" />
                                )}
                                {isAnswered && isSelected && !isCorrectOpt && (
                                  <XCircle className="h-5 w-5 shrink-0 text-[#F26D5B]" />
                                )}
                              </motion.button>
                            );
                          })}
                        </div>

                        {/* Instant "Kad Hikmah" Insight Drawer */}
                        <AnimatePresence>
                          {isAnswered && (
                            <motion.div
                              initial={{ opacity: 0, y: 12, height: 0 }}
                              animate={{ opacity: 1, y: 0, height: "auto" }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.28 }}
                              className="overflow-hidden"
                            >
                              <div
                                className={`mt-5 rounded-2xl border p-4 ${
                                  isCurrentCorrect
                                    ? "border-[#38D3B8]/40 bg-[#38D3B8]/10"
                                    : "border-[#E8B954]/40 bg-[#E8B954]/10"
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span
                                    className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                                      isCurrentCorrect
                                        ? "text-[#7CF2DC]"
                                        : "text-[#F6D686]"
                                    }`}
                                  >
                                    <ShieldCheck className="h-4 w-4" />
                                    {isCurrentCorrect
                                      ? UI_COPY.correctBadge[lang]
                                      : UI_COPY.wrongBadge[lang]}
                                  </span>
                                  <span className="rounded-full border border-white/15 bg-[#061428]/60 px-2.5 py-0.5 font-mono text-[10px] text-[#D7E4F1]">
                                    {currentQuestion.sourceBadge[lang]}
                                  </span>
                                </div>

                                <p className="mt-2 text-sm leading-relaxed text-[#F3F7FB]">
                                  <strong className="text-[#F6D686]">
                                    {UI_COPY.insightTitle[lang]}:{" "}
                                  </strong>
                                  {currentQuestion.insight[lang]}
                                </p>

                                <button
                                  onClick={handleNext}
                                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F2C96B] to-[#D9A441] px-5 py-3 text-sm font-bold text-[#061428] shadow-lg shadow-[#E8B954]/20 transition hover:brightness-105 active:scale-[0.99]"
                                >
                                  <span>
                                    {currentIndex + 1 < questions.length
                                      ? UI_COPY.nextQuestion[lang]
                                      : UI_COPY.seeResult[lang]}
                                  </span>
                                  <ArrowRight className="h-4 w-4" />
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </TiltCard3D>
                </motion.div>
              </AnimatePresence>
            </motion.section>
          )}

          {/* ===================== RESULT / PERSONA PROFILE ===================== */}
          {screen === "result" && (
            <motion.section
              key="result"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              className="w-full"
            >
              <TiltCard3D maxTilt={4}>
                <div className="overflow-hidden rounded-3xl border border-[#E5B654]/45 bg-[#081A33]/92 shadow-2xl shadow-black/65 backdrop-blur-xl">
                  <SongketBorder />

                  <div className="p-5 sm:p-7">
                    {/* Top Persona & Score Row */}
                    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-[#38D3B8]">
                          {UI_COPY.resultEyebrow[lang]}
                        </p>
                        <h2
                          className="font-display mt-1 text-2xl font-bold sm:text-3xl"
                          style={{ color: persona.accentColor }}
                        >
                          {persona.title[lang]}
                        </h2>
                        <p className="mt-0.5 text-xs font-medium text-[#D6E4F2]">
                          {persona.subtitle[lang]}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 rounded-2xl border border-[#E5B654]/35 bg-[#041022]/85 px-4 py-3">
                        <Award
                          className="h-7 w-7"
                          style={{ color: persona.accentColor }}
                        />
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#95B0CD]">
                            {UI_COPY.scoreLabel[lang]}
                          </p>
                          <p className="font-mono text-xl font-bold text-[#FFFDF7]">
                            {score} / {questions.length}{" "}
                            <span className="text-sm text-[#38D3B8]">
                              (
                              {Math.round(
                                (score / Math.max(questions.length, 1)) * 100
                              )}
                              %)
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#E3EDF7]">
                      {persona.description[lang]}
                    </p>

                    {/* 4-Pillar Mini Breakdown */}
                    <div className="mt-5 rounded-2xl border border-white/10 bg-[#041022]/65 p-4">
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[#9FB9D4]">
                        {UI_COPY.pillarBreakdown[lang]}
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {(Object.keys(PILLARS) as PillarId[]).map((pid) => {
                          const stat = pillarStats[pid];
                          const pct =
                            stat.total > 0
                              ? Math.round((stat.correct / stat.total) * 100)
                              : 0;
                          return (
                            <div key={pid}>
                              <div className="mb-1 flex items-center justify-between text-xs">
                                <span className="font-medium text-[#ECF3FA]">
                                  {PILLARS[pid].short[lang]}
                                </span>
                                <span className="font-mono text-[11px] text-[#B8CDE2]">
                                  {stat.correct}/{stat.total}
                                </span>
                              </div>
                              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ duration: 0.7, delay: 0.15 }}
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: PILLARS[pid].color }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Actionable Tip + Poster Quote */}
                    <div className="mt-4 rounded-2xl border border-[#38D3B8]/30 bg-[#38D3B8]/10 p-3.5 text-xs leading-relaxed text-[#E7F8F5]">
                      <strong className="text-[#7CF2DC]">
                        {UI_COPY.actionTipLabel[lang]}:{" "}
                      </strong>
                      {persona.tip[lang]}
                    </div>

                    <blockquote className="mt-4 border-l-2 border-[#E8B954] pl-3.5 text-xs italic leading-relaxed text-[#E9D7A9]">
                      {UI_COPY.posterQuote[lang]}
                    </blockquote>

                    {/* Booth & Share Action Buttons */}
                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      <button
                        onClick={resetToHome}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F2C96B] to-[#D9A441] px-5 py-3 text-sm font-bold text-[#061428] shadow-lg shadow-[#E8B954]/20 transition hover:brightness-105"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>{UI_COPY.playAgain[lang]}</span>
                      </button>

                      {mode === "quick" && (
                        <button
                          onClick={() => startQuiz("full")}
                          className="flex items-center justify-center gap-2 rounded-xl border border-[#38D3B8]/45 bg-[#38D3B8]/15 px-4 py-3 text-sm font-semibold text-[#84EFE0] transition hover:bg-[#38D3B8]/25"
                        >
                          <Compass className="h-4 w-4" />
                          <span>{UI_COPY.tryFull[lang]}</span>
                        </button>
                      )}

                      <button
                        onClick={handleCopyScore}
                        className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-[#E8F1FA] transition hover:bg-white/15"
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-[#38D3B8]" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                        <span>
                          {copied
                            ? UI_COPY.copied[lang]
                            : UI_COPY.copyResult[lang]}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Subtle Group 6 & FPQS USIM Attribution Footer */}
      <footer className="relative z-10 mx-auto w-full max-w-4xl px-4 pb-5 pt-2 text-center">
        <button
          onClick={() => {
            soundFX.playTap();
            setCreditsOpen(true);
          }}
          className="text-[11px] text-[#90ACC9] transition hover:text-[#F2C96B]"
        >
          {UI_COPY.footerCredit[lang]}
        </button>
      </footer>

      {/* Modals */}
      <BoothQRModal open={qrOpen} onClose={() => setQrOpen(false)} lang={lang} />
      <CreditsModal
        open={creditsOpen}
        onClose={() => setCreditsOpen(false)}
        lang={lang}
      />
    </div>
  );
}
