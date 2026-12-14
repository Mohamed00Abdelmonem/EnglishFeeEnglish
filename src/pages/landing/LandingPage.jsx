import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Gamepad2,
  GraduationCap,
  Headphones,
  Menu,
  MessageCircle,
  Moon,
  NotebookPen,
  Play,
  Star,
  Sun,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { usePwa } from '../../context/PwaContext';
import EfeLogo from '../../components/common/EfeLogo';
import LanguageSwitcher from '../../components/common/LanguageSwitcher';
import {
  AnimatedProgressBar,
  AudioEqualizer,
  StaggerContainer,
  StaggerItem,
} from '../../components/common/MotionPrimitives';
import PlacementTestModal from './PlacementTestModal';
import { speakText } from '../../utils/speech';

const SHOWCASE_TABS = [
  {
    id: 'prep',
    slideNumber: '01',
    label: 'Next-Session Prep',
    icon: BookOpenCheck,
    image: '/images/landing/slide-prep.png',
    imageAlt: 'Student preparing before a live English session',
    title: 'Come to every live class 100% ready',
    descriptionEn: 'Preview key phrases and answer your 5-minute ice-breaker before class so you start speaking immediately.',
    arabic: 'جهّز الكلمات والـ Ice-Breaker في 5 دقايق قبل الحصة علشان تدخل تتكلم علطول.',
    bullets: [
      'Audio vocabulary flashcards with native pronunciation',
      'Short warm-up video + dialogue before class starts',
      'Live 0–100% readiness progress bar',
    ],
  },
  {
    id: 'games',
    slideNumber: '02',
    label: 'English Games Arena',
    icon: Gamepad2,
    image: '/images/landing/slide-games.png',
    imageAlt: 'Students practicing English vocabulary games together',
    title: 'Practice vocabulary & grammar like a game',
    descriptionEn: 'Play Flashcard Blitz, Memory Match, and Word Scramble while climbing your live group leaderboard.',
    arabic: 'العب Flashcard Blitz و Memory Match و Word Scramble ونافس جروبك على الصدارة.',
    bullets: [
      '7 fast-paced mini-games with instant XP rewards',
      'Live group leaderboard & daily streak boosters',
      'Sound effects & visual combo feedback',
    ],
  },
  {
    id: 'notes',
    slideNumber: '03',
    label: 'Smart Notebook',
    icon: NotebookPen,
    image: '/images/landing/slide-notes.png',
    imageAlt: 'Organized study desk with notebook and laptop',
    title: 'Your personal English vault from any screen',
    descriptionEn: 'Open your smart notebook from any screen to organize new phrases by lesson folder, color, and tag.',
    arabic: 'دفتر ذكي بمجلدات وألوان وتاجز بتفتحه من أي صفحة وتسجل فيه الجمل الجديدة فوراً.',
    bullets: [
      'Floating Quick-Note Drawer on every student screen',
      'Organize by lesson folders & tags (#Grammar, #Phrases)',
      'Instant auto-save in your browser',
    ],
  },
  {
    id: 'reports',
    slideNumber: '04',
    label: 'Monthly Progress Reports',
    icon: BarChart3,
    image: '/images/landing/slide-reports.png',
    imageAlt: 'Instructor reviewing monthly English progress with a student',
    title: 'Visual skill tracking & printable PDF reports',
    descriptionEn: 'Track listening, speaking, grammar, and live attendance each month with 1-click printable PDF reports.',
    arabic: 'تقرير شهري واضح بيقيس السمع والمحادثة والجرامر والحضور بضغطة واحدة للطباعة.',
    bullets: [
      '5-skill Radar chart across Listening, Speaking, Vocab & Grammar',
      'Color-coded live Attendance Calendar',
      '1-click clean Print / Export PDF report',
    ],
  },
];

const LEVELS = [
  { code: 'A1', name: 'Starter', focus: 'Survival English, daily greetings, simple sentences', taglineEn: 'Confident first steps', ar: 'البداية بدون خوف' },
  { code: 'A2', name: 'Elementary', focus: 'Ordering food, travel, talking about routines & past trips', taglineEn: 'Everyday real situations', ar: 'مواقف الحياة اليومية' },
  { code: 'B1', name: 'Intermediate', focus: 'Natural opinions, workplace calls, storytelling smoothly', taglineEn: 'Think directly in English', ar: 'التفكير بالانجلش مباشرة' },
  { code: 'B2', name: 'Upper-Int', focus: 'Debates, idioms, spontaneous presentations & fluency', taglineEn: 'Work & travel fluency', ar: 'طلاقة وثقة في الشغل والسفر' },
  { code: 'C1', name: 'Advanced', focus: 'Nuanced persuasion, executive communication & mastery', taglineEn: 'Full language mastery', ar: 'احتراف كامل للغة' },
];

const TESTIMONIALS = [
  {
    name: 'Mariam Tarek',
    role: 'UI/UX Designer • Cairo',
    transition: 'A2 → B2 in 4 Months',
    quoteEn:
      'I used to read English fine but froze whenever I had to speak. Session Prep helped me organize my thoughts beforehand and hold a full 1-hour conversation without translating in my head.',
    quote:
      'كنت بعرف أقرأ انجلش بس أتوتر لما أتكلم. نظام الـ Session Prep خلاني أجهز أفكاري قبل السيشن وأتكلم ساعة كاملة من غير ما أترجم في دماغي.',
  },
  {
    name: 'Youssef Adel',
    role: 'Software Engineer • Alexandria',
    transition: 'B1 → B2',
    quoteEn:
      'The Games Arena and Voice Notes made practice addictive. Ten minutes every night kept my streak alive and made speaking at work feel completely natural.',
    quote:
      'أحلى حاجة هي الـ Games Arena والـ Voice Notes. بقيت بمارس 10 دقايق كل يوم بالليل والـ Streak شجعني مبطلش.',
  },
  {
    name: 'Hagar Mahmoud',
    role: 'Medical Grad • Mansoura',
    transition: 'B1 → C1',
    quoteEn:
      'Having instructor feedback alongside monthly skill reports let me see real numerical progress every week. Zero boredom and zero mindless memorization.',
    quote:
      'المتابعة من الإنستراكتور وتقارير الأداء الشهرية خلتني شايفة تطوري بالأرقام. مفيش ملل ولا حفظ قواعد على الفاضي.',
  },
];

export default function LandingPage() {
  const { darkMode, toggleDarkMode, setActiveRole, lang, isRtl, tr } = useApp();
  const { isStandalone, openInstallModal } = usePwa();
  const installAppLabel = lang === 'en' ? 'Install App' : 'تثبيت التطبيق';
  const [placementOpen, setPlacementOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeShowcase, setActiveShowcase] = useState('prep');
  const [previewStepDone, setPreviewStepDone] = useState(true);
  const [speakingWord, setSpeakingWord] = useState(false);

  const activeIndex = Math.max(
    0,
    SHOWCASE_TABS.findIndex((t) => t.id === activeShowcase)
  );
  const currentTab = SHOWCASE_TABS[activeIndex] || SHOWCASE_TABS[0];

  const handlePrevSlide = () => {
    const prevIdx = (activeIndex - 1 + SHOWCASE_TABS.length) % SHOWCASE_TABS.length;
    setActiveShowcase(SHOWCASE_TABS[prevIdx].id);
  };

  const handleNextSlide = () => {
    const nextIdx = (activeIndex + 1) % SHOWCASE_TABS.length;
    setActiveShowcase(SHOWCASE_TABS[nextIdx].id);
  };

  const handlePlayPreviewWord = () => {
    setSpeakingWord(true);
    speakText('Could I possibly get the dressing on the side, please?', {
      onEnd: () => setSpeakingWord(false),
    });
  };

  return (
    <div className="min-h-screen bg-brand-surface dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Frosted Cool White Navbar Harmonized with EFE Blue Logo */}
      <header className="sticky top-0 z-40 bg-efe-nav backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 text-slate-900 dark:text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-7 min-w-0">
            <a href="#" className="shrink-0 flex items-center">
              <EfeLogo size="xs" variant="badge" />
            </a>
            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300">
              <a href="#features" className="hover:text-[#1D35B3] dark:hover:text-white transition">
                {tr.landing.nav.features}
              </a>
              <a href="#levels" className="hover:text-[#1D35B3] dark:hover:text-white transition">
                {tr.landing.nav.levels}
              </a>
              <a href="#methodology" className="hover:text-[#1D35B3] dark:hover:text-white transition">
                {tr.landing.nav.methodology}
              </a>
              <a href="#reviews" className="hover:text-[#1D35B3] dark:hover:text-white transition">
                {tr.landing.nav.reviews}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {!isStandalone && (
              <button
                type="button"
                onClick={openInstallModal}
                aria-label={installAppLabel}
                title={installAppLabel}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 md:px-3 rounded-lg bg-[#EEF2FF] hover:bg-blue-100 border border-[#1D35B3]/20 text-[#1D35B3] dark:bg-blue-950/60 dark:hover:bg-blue-950 dark:border-blue-400/25 dark:text-[#FBBF24] text-xs font-bold transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{installAppLabel}</span>
              </button>
            )}

            <LanguageSwitcher />

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle Dark Mode"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-[#FBBF24] transition"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setActiveRole('login')}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 rounded-xl bg-[#1D35B3] hover:bg-[#16288A] text-white dark:bg-[#FBBF24] dark:hover:bg-amber-300 dark:text-[#0F172A] px-4 text-xs font-bold transition"
            >
              {tr.auth.signInBtn}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              aria-label="Toggle navigation links"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 transition"
            >
              {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Clean Collapsible Mobile Anchor Links */}
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
            >
              <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <a href="#features" onClick={() => setMobileNavOpen(false)} className="hover:text-[#1D35B3] dark:hover:text-white">
                  {tr.landing.nav.features}
                </a>
                <a href="#levels" onClick={() => setMobileNavOpen(false)} className="hover:text-[#1D35B3] dark:hover:text-white">
                  {tr.landing.nav.levels}
                </a>
                <a href="#methodology" onClick={() => setMobileNavOpen(false)} className="hover:text-[#1D35B3] dark:hover:text-white">
                  {tr.landing.nav.methodology}
                </a>
                <a href="#reviews" onClick={() => setMobileNavOpen(false)} className="hover:text-[#1D35B3] dark:hover:text-white">
                  {tr.landing.nav.reviews}
                </a>
                <div className="flex items-center gap-2">
                  {!isStandalone && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileNavOpen(false);
                        openInstallModal();
                      }}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#EEF2FF] text-[#1D35B3] border border-[#1D35B3]/20 dark:bg-blue-950/60 dark:text-[#FBBF24] dark:border-blue-400/25 px-3 py-1.5 font-bold"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {installAppLabel}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileNavOpen(false);
                      setActiveRole('login');
                    }}
                    className="rounded-xl bg-[#1D35B3] dark:bg-[#FBBF24] text-white dark:text-[#0F172A] px-3.5 py-1.5 font-bold"
                  >
                    {tr.auth.signInBtn}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Airy Ice-Blue Mist + EFE Cobalt & Gold Hero Section */}
      <section className="bg-efe-stage border-b border-[#DCE6F9] dark:border-slate-800 py-10 sm:py-16 lg:py-20 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="min-w-0 lg:col-span-6 space-y-5 sm:space-y-6"
          >
            <div className="inline-flex items-center rounded-full bg-[#EEF2FF] border border-[#1D35B3]/20 text-[#1D35B3] dark:bg-blue-950/60 dark:border-blue-400/25 dark:text-[#FBBF24] px-3.5 py-1.5 text-[11px] sm:text-xs font-bold">
              <span>{tr.landing.hero.eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.15] tracking-tight text-slate-950 dark:text-white">
              {tr.landing.hero.title1}
              <span className="inline-block text-[#1D35B3] dark:text-[#60A5FA] mt-1.5 relative pb-2">
                {tr.landing.hero.title2}
                <svg
                  viewBox="0 0 260 12"
                  fill="none"
                  aria-hidden="true"
                  className="w-44 sm:w-64 h-3 mt-1 text-[#FBBF24]"
                >
                  <path
                    d="M3 8.5C68 2.5 182 2 257 7.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              {tr.landing.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setPlacementOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-efe-gold-btn hover:brightness-105 text-[#0F172A] px-6 sm:px-7 py-3.5 text-sm sm:text-base font-extrabold transition"
              >
                {tr.landing.hero.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveRole('login')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D35B3] hover:bg-[#16288A] text-white dark:bg-white/10 dark:hover:bg-white/20 dark:border dark:border-white/20 px-6 sm:px-7 py-3.5 text-sm sm:text-base font-bold transition"
              >
                <Play className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                {tr.auth.signInBtn}
              </motion.button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                {tr.landing.hero.trust1}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                {tr.landing.hero.trust2}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                {tr.landing.hero.trust3}
              </span>
            </div>

            {/* Social Proof Pill */}
            <div className="inline-flex items-center gap-3 pt-1">
              <div className="flex -space-x-2 rtl:space-x-reverse">
                {['OH', 'MT', 'YA', 'HM'].map((initials, i) => (
                  <span
                    key={initials}
                    className={`w-7 h-7 rounded-full border-2 border-white dark:border-[#0D1324] text-[10px] font-extrabold flex items-center justify-center ${
                      i === 0
                        ? 'bg-[#FBBF24] text-[#0F172A]'
                        : i === 1
                        ? 'bg-emerald-500 text-white'
                        : i === 2
                        ? 'bg-[#1D35B3] text-white'
                        : 'bg-sky-600 text-white'
                    }`}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold tabular-nums">
                <span className="text-[#1D35B3] dark:text-[#FBBF24] font-extrabold">+2,400</span> active learners ·{' '}
                <span className="text-slate-900 dark:text-white font-bold">4.9/5</span>
              </p>
            </div>
          </motion.div>

          {/* Layered Editorial Photo + Interactive Live Product Collage */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: 'easeOut' }}
            className="min-w-0 lg:col-span-6"
          >
            <div className="rounded-2xl overflow-hidden border border-[#DCE6F9] dark:border-slate-800 shadow-elevated bg-white dark:bg-slate-900">
              {/* Top Interactive Session Readiness Bar (Clean header above photo, zero face overlap) */}
              <button
                type="button"
                onClick={() => setPreviewStepDone((v) => !v)}
                className="w-full text-start border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 space-y-2 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span className="inline-flex items-center gap-2 text-[#1D35B3] dark:text-[#FBBF24] truncate">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        previewStepDone ? 'bg-emerald-500' : 'bg-[#1D35B3] dark:bg-[#FBBF24]'
                      }`}
                    />
                    <span className="truncate">
                      Session #14 · {tr.landing.hero.readiness}
                    </span>
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-slate-900 dark:text-white tabular-nums font-extrabold">
                      {previewStepDone ? '75%' : '50%'}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        previewStepDone
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                          : 'bg-blue-50 text-[#1D35B3] border border-[#1D35B3]/20 dark:bg-blue-950/60 dark:text-[#FBBF24] dark:border-blue-400/25'
                      }`}
                    >
                      {previewStepDone
                        ? lang === 'sa'
                          ? 'جاهز ✓'
                          : lang === 'eg'
                          ? 'تم ✓'
                          : 'Checked ✓'
                        : lang === 'sa'
                        ? 'حدّد تم'
                        : lang === 'eg'
                        ? 'علّم تم'
                        : 'Mark done'}
                    </span>
                  </div>
                </div>
                <AnimatedProgressBar
                  percent={previewStepDone ? 75 : 50}
                  heightClass="h-1.5"
                  trackClass="bg-slate-100 dark:bg-slate-800"
                  barClass="bg-gradient-to-r from-[#1D35B3] to-emerald-500"
                />
                <p dir="ltr" className="text-[11px] font-medium text-slate-500 dark:text-slate-400 text-start">
                  Polite Restaurant Phrases
                </p>
              </button>

              {/* Photographic Stage (100% Unobstructed Faces) */}
              <div className="relative">
                <img
                  src="/images/landing/hero-efe.png"
                  alt="Students practicing live English conversation"
                  className="w-full aspect-[16/10] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/50 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 start-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0F172A]/75 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <span>
                    {lang === 'sa'
                      ? 'قروب B1 مسائي · جلسة محادثة مباشرة'
                      : lang === 'eg'
                      ? 'جروب B1 مسائي · سيشن محادثة لايف'
                      : 'B1-Evening · Live Speaking Session'}
                  </span>
                </div>
              </div>

              {/* Anchored Deep Cobalt-Slate Audio Phrase Panel */}
              <div className="bg-gradient-to-br from-[#0F172A] via-[#132046] to-[#16288A] text-white p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FBBF24]">
                      {tr.landing.hero.tryPhrase}
                    </span>
                    <AudioEqualizer
                      active={speakingWord}
                      bars={7}
                      heightClass="h-4"
                      barColor="bg-[#FBBF24]"
                      idleColor="bg-white/30"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handlePlayPreviewWord}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      speakingWord
                        ? 'bg-[#FBBF24] text-[#0F172A]'
                        : 'bg-white/10 hover:bg-white/20 border border-white/15 text-white'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {speakingWord ? tr.landing.hero.speaking : tr.landing.hero.listen}
                  </button>
                </div>

                <div>
                  <p dir="ltr" className="text-base sm:text-lg font-extrabold text-white text-left leading-snug">
                    “Could I get the dressing on the side?”
                  </p>
                  <p
                    dir={lang === 'en' ? 'ltr' : 'rtl'}
                    className={`text-xs text-blue-100/85 mt-1.5 leading-relaxed ${
                      lang === 'en' ? 'text-left' : 'font-arabic text-right'
                    }`}
                  >
                    {lang === 'sa'
                      ? 'يعني الصوص في صحن لحاله — جملة طبيعية جداً بدل الترجمة الحرفية!'
                      : lang === 'eg'
                      ? 'يعني الصوص في طبق لوحده — جملة طبيعية جداً بدل ما تترجم حرفياً!'
                      : 'Natural, polite way to ask for sauce separately — concise and native-sounding.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveRole('login')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-blue-50 text-[#0F172A] py-2.5 px-4 text-xs sm:text-sm font-extrabold shadow-sm transition"
                >
                  {tr.landing.hero.jumpWorkspace}
                  <ArrowRight className="w-4 h-4 text-[#1D35B3]" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Animated Impact Metrics Strip */}
      <section className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { val: '+2,400', label: 'Active Learners', accent: 'border-s-4 border-s-[#1D35B3]' },
              { val: '94%', label: 'Avg. Live Attendance', accent: 'border-s-4 border-s-emerald-500' },
              { val: '7', label: 'Interactive English Games', accent: 'border-s-4 border-s-amber-400' },
              { val: 'A1 → C1', label: 'Structured CEFR Track', accent: 'border-s-4 border-s-indigo-500' },
            ].map((stat) => (
              <StaggerItem key={stat.label}>
                <div
                  className={`rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 ${stat.accent} px-4 py-3.5`}
                >
                  <p className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white tabular-nums">
                    {stat.val}
                  </p>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                    {stat.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Interactive Bento Feature Showcase */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8 sm:mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-brand-gold text-xs font-bold uppercase tracking-wider">
            {tr.landing.showcase.badge}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold">
            {tr.landing.showcase.title}
          </h2>
          <p className={`text-sm sm:text-base text-slate-600 dark:text-slate-400 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {tr.landing.showcase.subtitle}
          </p>
        </div>

        {/* Segmented Tabs */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 mb-8">
          {SHOWCASE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeShowcase;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveShowcase(tab.id)}
                className={`inline-flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  active
                    ? 'bg-[#1D35B3] text-white border-b-2 border-b-[#FBBF24] shadow-soft'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#1D35B3]/40'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    active ? 'text-[#FBBF24]' : 'text-[#1D35B3] dark:text-[#FBBF24]'
                  }`}
                />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Showcase Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeShowcase}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="grid lg:grid-cols-12 gap-5"
          >
            <div className="min-w-0 lg:col-span-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card p-5 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-block text-xs font-mono font-bold text-slate-400">
                  {currentTab.slideNumber} / 0{SHOWCASE_TABS.length}
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {currentTab.title}
                </h3>
                <p className={`text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed ${lang === 'en' ? '' : 'font-arabic'}`}>
                  {lang === 'en' ? currentTab.descriptionEn : currentTab.arabic}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {currentTab.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveRole('login')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1D35B3] hover:bg-[#16288A] text-white px-5 py-2.5 text-sm font-bold transition"
                  >
                    Try It Live Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Clean Slide Carousel Controls */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  {SHOWCASE_TABS.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveShowcase(tab.id)}
                      aria-label={`Slide ${idx + 1}: ${tab.label}`}
                      className={`h-1.5 rounded-full transition-all ${
                        tab.id === activeShowcase
                          ? 'w-6 bg-[#1D35B3] dark:bg-[#FBBF24]'
                          : 'w-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={isRtl ? handleNextSlide : handlePrevSlide}
                    aria-label="Previous slide"
                    className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={isRtl ? handlePrevSlide : handleNextSlide}
                    aria-label="Next slide"
                    className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-elevated overflow-hidden flex flex-col">
              <div className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
                <motion.img
                  key={currentTab.image}
                  initial={{ opacity: 0.5, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  src={currentTab.image}
                  alt={currentTab.imageAlt}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover"
                />
                <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1535]/85 backdrop-blur-md border border-white/15 text-[11px] font-bold text-[#FBBF24]">
                  {currentTab.slideNumber} · {currentTab.label}
                </span>
              </div>
              <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-800/60 flex-1 space-y-2.5 flex flex-col justify-center">
                {activeShowcase === 'prep' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-primary dark:text-brand-gold">
                        Session #14 · Flipped Prep
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-xs font-bold">
                        4 Quick Steps
                      </span>
                    </div>
                    <p className="text-sm font-bold">Ordering at a Restaurant & Polite Requests</p>
                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                        <p className="font-bold">Appetizer</p>
                        <p className={`text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
                          {lang === 'en' ? 'Small dish served before the main meal' : 'مقبلات قبل الأكل'}
                        </p>
                      </div>
                      <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                        <p className="font-bold">Split the bill</p>
                        <p className={`text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
                          {lang === 'en' ? 'Divide the bill evenly among everyone' : 'نقسم الحساب بينا'}
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {activeShowcase === 'games' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-primary dark:text-brand-gold">
                        7 Playable Mini-Games
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-xs font-bold">
                        +45 XP
                      </span>
                    </div>
                    <div className="flex justify-center gap-1 sm:gap-1.5 py-1.5">
                      {['F', 'L', 'U', 'E', 'N', 'C', 'Y'].map((ch, idx) => (
                        <span
                          key={idx}
                          className="w-7 h-8 sm:w-8 sm:h-9 rounded-lg bg-[#1D35B3] text-white text-xs sm:text-sm font-extrabold flex items-center justify-center"
                        >
                          {ch}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-center text-slate-500">
                      Flashcard Blitz · Memory Match · Word Guess · Listen & Spell · Speed Quiz
                    </p>
                  </>
                )}

                {activeShowcase === 'notes' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-primary dark:text-brand-gold">
                        Restaurant & Dining
                      </span>
                      <span className="text-xs text-emerald-600 font-semibold">Auto-saved ✓</span>
                    </div>
                    <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border-l-4 border-l-brand-gold border border-slate-200 dark:border-slate-700 space-y-1">
                      <p className="text-sm font-bold">Would you mind + (-ing)</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        “Would you mind speaking a bit more slowly?” → Reply: “Not at all!”
                      </p>
                      <div className="flex gap-1.5 pt-1">
                        <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/50 text-brand-primary dark:text-blue-300 text-[10px] font-bold">
                          #Grammar
                        </span>
                        <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-brand-gold text-[10px] font-bold">
                          #Phrases
                        </span>
                      </div>
                    </div>
                  </>
                )}

                {activeShowcase === 'reports' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-primary dark:text-brand-gold">
                        Monthly Executive Report · Dec 2026
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-xs font-bold">
                        92% Attendance
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center pt-1">
                      {[
                        { label: 'Vocabulary', val: '90%' },
                        { label: 'Speaking', val: '86%' },
                        { label: 'Grammar', val: '82%' },
                      ].map((m) => (
                        <div
                          key={m.label}
                          className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                        >
                          <p className="text-base font-extrabold text-brand-primary dark:text-brand-gold tabular-nums">
                            {m.val}
                          </p>
                          <p className="text-[11px] text-slate-500">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Course Roadmap */}
      <section
        id="levels"
        className="bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800 py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-brand-gold">
                {tr.landing.levels.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                {tr.landing.levels.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setPlacementOpen(true)}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary dark:text-brand-gold hover:underline"
            >
              {tr.landing.levels.cta}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LEVELS.map((lvl, idx) => {
              const levelThemes = [
                { border: 'border-t-4 border-t-emerald-500', badge: 'bg-emerald-600 text-white' },
                { border: 'border-t-4 border-t-sky-500', badge: 'bg-sky-600 text-white' },
                { border: 'border-t-4 border-t-[#1D35B3]', badge: 'bg-[#1D35B3] text-white' },
                { border: 'border-t-4 border-t-indigo-600', badge: 'bg-indigo-600 text-white' },
                { border: 'border-t-4 border-t-amber-500', badge: 'bg-amber-500 text-[#0B1535]' },
              ];
              const theme = levelThemes[idx % levelThemes.length];
              return (
                <StaggerItem key={lvl.code}>
                  <div
                    className={`h-full rounded-xl bg-brand-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${theme.border} p-5 flex flex-col justify-between shadow-card hover:-translate-y-1 hover:shadow-elevated transition-all duration-200`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-2.5 py-0.5 rounded-md ${theme.badge} text-xs font-extrabold`}>
                          {lvl.code}
                        </span>
                        <span className="text-xs font-semibold text-slate-400">Step {idx + 1}</span>
                      </div>
                      <h3 className="text-base font-extrabold">{lvl.name}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        {lvl.focus}
                      </p>
                    </div>
                    <p className={`mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 text-xs font-bold text-[#1D35B3] dark:text-[#FBBF24] ${lang === 'en' ? '' : 'font-arabic'}`}>
                      {lang === 'en' ? lvl.taglineEn : lvl.ar}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Methodology */}
      <section id="methodology" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-brand-gold">
            {tr.landing.methodology.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
            {tr.landing.methodology.title}
          </h2>
        </div>

        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              icon: BookOpenCheck,
              accent: 'border-t-4 border-t-[#1D35B3]',
              iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-[#1D35B3] dark:text-blue-300',
              title: 'Prep Before Class (5 mins)',
              desc: 'Explore keywords with audio & answer the ice-breaker so your brain switches to English mode before joining.',
            },
            {
              step: '02',
              icon: MessageCircle,
              accent: 'border-t-4 border-t-amber-400',
              iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-[#FBBF24]',
              title: 'Speak 100% English Live',
              desc: 'No boring lectures or word-by-word translation. Real-life roleplays with instant instructor coaching.',
            },
            {
              step: '03',
              icon: Headphones,
              accent: 'border-t-4 border-t-emerald-500',
              iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400',
              title: 'Practice, Play & Track Growth',
              desc: 'Reinforce what you spoke using voice notes, mini-games, smart notes, and monthly skill analytics.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.step}>
                <div
                  className={`h-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${item.accent} p-6 shadow-card hover:-translate-y-1 hover:shadow-elevated transition-all duration-200 space-y-3`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-lg ${item.iconBg} flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold font-mono text-slate-300 dark:text-slate-700">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-[#0F172A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
              {tr.landing.reviews.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              {tr.landing.reviews.title}
            </h2>
          </div>

          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.name}>
                <div className="h-full rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 transition p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-brand-gold">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-brand-gold" />
                        ))}
                      </div>
                      <span className="px-2.5 py-0.5 rounded-md bg-brand-gold/15 text-brand-gold text-xs font-bold">
                        {t.transition}
                      </span>
                    </div>
                    <p
                      dir={lang === 'en' ? 'ltr' : 'rtl'}
                      className={`text-sm text-slate-200 leading-relaxed ${lang === 'en' ? '' : 'font-arabic'}`}
                    >
                      “{lang === 'en' ? t.quoteEn : t.quote}”
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10">
                    <p className="text-sm font-bold">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Final Airy Ice-Blue CTA Banner */}
          <div className="mt-12 rounded-2xl bg-efe-stage border border-[#DCE6F9] dark:border-slate-800 p-7 sm:p-10 shadow-elevated flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1D35B3] dark:text-[#FBBF24]">
                {tr.landing.hero.eyebrow}
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                {tr.landing.hero.title1}{' '}
                <span className="text-[#1D35B3] dark:text-[#60A5FA]">{tr.landing.hero.title2}</span>
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPlacementOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-efe-gold-btn hover:brightness-105 text-[#0F172A] px-6 py-3.5 text-sm font-extrabold transition"
              >
                {tr.landing.hero.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveRole('login')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D35B3] hover:bg-[#16288A] text-white dark:bg-white/10 dark:hover:bg-white/20 dark:border dark:border-white/20 px-6 py-3.5 text-sm font-bold transition"
              >
                {tr.auth.signInBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 py-10 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <EfeLogo size="xs" variant="badge" />
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'en' ? 'EFE — English in English' : 'EFE — انجلش في انجلش'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Interactive English Learning Platform</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveRole('login')}
              className="px-4 py-2 rounded-lg bg-[#1D35B3] hover:bg-[#16288A] text-white font-bold transition"
            >
              {tr.auth.signInBtn}
            </button>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4 text-[#1D35B3] dark:text-[#FBBF24]" />
            © 2026 EFE English Platform
          </p>
        </div>
      </footer>

      <PlacementTestModal open={placementOpen} onClose={() => setPlacementOpen(false)} />
    </div>
  );
}
