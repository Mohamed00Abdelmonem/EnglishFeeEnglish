import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  Flame,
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
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import EfeLogo from '../../components/common/EfeLogo';
import RoleSwitcher from '../../components/common/RoleSwitcher';
import {
  AmbientHeroBlobs,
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
    label: 'Next-Session Prep',
    icon: BookOpenCheck,
    title: 'Come to every live class 100% ready',
    arabic: 'جهّز الكلمات والـ Ice-Breaker في 5 دقايق قبل الحصة علشان تدخل تتكلم علطول.',
    bullets: [
      'Audio vocabulary flashcards with native pronunciation',
      'Short warm-up video + dialogue before class starts',
      'Live 0–100% readiness progress bar',
    ],
  },
  {
    id: 'games',
    label: 'English Games Arena',
    icon: Gamepad2,
    title: 'Practice vocabulary & grammar like a game',
    arabic: 'العب Flashcard Blitz و Memory Match و Word Scramble ونافس جروبك على الصدارة.',
    bullets: [
      '7 fast-paced mini-games with instant XP rewards',
      'Live group leaderboard & daily streak boosters',
      'Sound effects & visual combo feedback',
    ],
  },
  {
    id: 'notes',
    label: 'Smart Notebook',
    icon: NotebookPen,
    title: 'Your personal English vault from any screen',
    arabic: 'دفتر ذكي بمجلدات وألوان وتاجز بتفتحه من أي صفحة وتسجل فيه الجمل الجديدة فوراً.',
    bullets: [
      'Floating Quick-Note Drawer on every student screen',
      'Organize by lesson folders & tags (#Grammar, #Phrases)',
      'Instant auto-save in your browser',
    ],
  },
  {
    id: 'reports',
    label: 'Monthly Progress Reports',
    icon: BarChart3,
    title: 'Visual skill tracking & printable PDF reports',
    arabic: 'تقرير شهري واضح بيقيس السمع والمحادثة والجرامر والحضور بضغطة واحدة للطباعة.',
    bullets: [
      '5-skill Radar chart across Listening, Speaking, Vocab & Grammar',
      'Color-coded live Attendance Calendar',
      '1-click clean Print / Export PDF report',
    ],
  },
];

const LEVELS = [
  { code: 'A1', name: 'Starter', focus: 'Survival English, daily greetings, simple sentences', ar: 'البداية بدون خوف' },
  { code: 'A2', name: 'Elementary', focus: 'Ordering food, travel, talking about routines & past trips', ar: 'مواقف الحياة اليومية' },
  { code: 'B1', name: 'Intermediate', focus: 'Natural opinions, workplace calls, storytelling smoothly', ar: 'التفكير بالانجلش مباشرة' },
  { code: 'B2', name: 'Upper-Int', focus: 'Debates, idioms, spontaneous presentations & fluency', ar: 'طلاقة وثقة في الشغل والسفر' },
  { code: 'C1', name: 'Advanced', focus: 'Nuanced persuasion, executive communication & mastery', ar: 'احتراف كامل للغة' },
];

const TESTIMONIALS = [
  {
    name: 'Mariam Tarek',
    role: 'UI/UX Designer • Cairo',
    transition: 'A2 → B2 in 4 Months',
    quote:
      'كنت بعرف أقرأ انجلش بس أتوتر لما أتكلم. نظام الـ Session Prep خلاني أجهز أفكاري قبل السيشن وأتكلم ساعة كاملة من غير ما أترجم في دماغي.',
  },
  {
    name: 'Youssef Adel',
    role: 'Software Engineer • Alexandria',
    transition: 'B1 → B2',
    quote:
      'أحلى حاجة هي الـ Games Arena والـ Voice Notes. بقيت بمارس 10 دقايق كل يوم بالليل والـ Streak شجعني مبطلش.',
  },
  {
    name: 'Hagar Mahmoud',
    role: 'Medical Grad • Mansoura',
    transition: 'B1 → C1',
    quote:
      'المتابعة من الإنستراكتور وتقارير الأداء الشهرية خلتني شايفة تطوري بالأرقام. مفيش ملل ولا حفظ قواعد على الفاضي.',
  },
];

export default function LandingPage() {
  const { darkMode, toggleDarkMode, setActiveRole } = useApp();
  const [placementOpen, setPlacementOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeShowcase, setActiveShowcase] = useState('prep');
  const [previewStepDone, setPreviewStepDone] = useState(true);
  const [speakingWord, setSpeakingWord] = useState(false);

  const currentTab = SHOWCASE_TABS.find((t) => t.id === activeShowcase) || SHOWCASE_TABS[0];

  const handlePlayPreviewWord = () => {
    setSpeakingWord(true);
    speakText('Could I possibly get the dressing on the side, please?', {
      onEnd: () => setSpeakingWord(false),
    });
  };

  return (
    <div className="min-h-screen bg-brand-surface dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Seamless Single-Row Midnight Navy Glass Navbar */}
      <header className="sticky top-0 z-40 bg-efe-nav bg-[#0B132B]/95 backdrop-blur-xl border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-7 min-w-0">
            <a href="#" className="shrink-0 flex items-center">
              <EfeLogo size="xs" variant="onBlue" />
            </a>
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-blue-100">
              <a href="#features" className="hover:text-white transition">
                Features
              </a>
              <a href="#levels" className="hover:text-white transition">
                Levels
              </a>
              <a href="#methodology" className="hover:text-white transition">
                Methodology
              </a>
              <a href="#reviews" className="hover:text-white transition">
                Reviews
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <RoleSwitcher tone="onBlue" />

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={toggleDarkMode}
              aria-label="Toggle Dark Mode"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[#FBBF24] transition"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveRole('student')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FBBF24] hover:bg-amber-300 text-[#101E6B] px-4 py-1.5 text-xs font-extrabold shadow transition"
            >
              Start Demo
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              aria-label="Toggle navigation links"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white"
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
              className="lg:hidden overflow-hidden border-t border-white/10 bg-[#0B132B]"
            >
              <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-blue-100">
                <a href="#features" onClick={() => setMobileNavOpen(false)} className="hover:text-white">
                  Features
                </a>
                <a href="#levels" onClick={() => setMobileNavOpen(false)} className="hover:text-white">
                  Levels
                </a>
                <a href="#methodology" onClick={() => setMobileNavOpen(false)} className="hover:text-white">
                  Methodology
                </a>
                <a href="#reviews" onClick={() => setMobileNavOpen(false)} className="hover:text-white">
                  Reviews
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileNavOpen(false);
                    setActiveRole('student');
                  }}
                  className="rounded-full bg-[#FBBF24] text-[#101E6B] px-3 py-1 font-extrabold"
                >
                  Open Student Demo
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-efe-hero text-white py-12 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-efe-grid opacity-55" aria-hidden="true" />
        <AmbientHeroBlobs />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center rounded-full bg-white/15 border border-white/25 backdrop-blur-md px-4 py-1.5 text-xs font-bold text-[#FBBF24]">
              <span>Egypt’s Interactive English-in-English Learning Hub</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white">
              Learn English in English.
              <span className="block text-[#FBBF24] mt-1.5">
                Speak Naturally, Zero Translation.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
              Think, prepare, play, and speak English naturally. EFE combines flipped-classroom
              prep, gamified daily practice, voice feedback, and live coaching so you speak with
              zero hesitation.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setPlacementOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FBBF24] hover:bg-amber-300 text-[#101E6B] px-7 py-4 text-sm sm:text-base font-extrabold shadow-lg transition"
              >
                Take a 2-Minute Free Placement Test
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveRole('student')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border-2 border-white/40 text-white px-7 py-4 text-sm sm:text-base font-bold transition"
              >
                <Play className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                Open Live Student Demo
              </motion.button>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs sm:text-sm text-blue-100">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
                100% English Immersion
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
                Egyptian-Friendly Guidance
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
                A1 to C1 Guided Tracks
              </span>
            </div>
          </motion.div>

          {/* Animated Interactive Student Dashboard Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl text-slate-900 dark:text-white p-5 sm:p-6 shadow-elevated border border-white/30 dark:border-slate-700 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#1D35B3] text-white font-extrabold flex items-center justify-center shadow-sm">
                    OH
                  </div>
                  <div>
                    <p className="text-sm font-bold">Omar’s Live Preview</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Group B1-Evening • Session #14
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-xs font-bold">
                    <Flame className="w-3.5 h-3.5 text-orange-500" />
                    6d
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-blue-300 text-xs font-bold">
                    <Zap className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                    1,420 XP
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 p-4 border border-slate-200/80 dark:border-slate-700 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-brand-primary dark:text-brand-gold">
                    Next Session Readiness
                  </span>
                  <span>{previewStepDone ? '75%' : '50%'}</span>
                </div>
                <AnimatedProgressBar
                  percent={previewStepDone ? 75 : 50}
                  barClass="bg-gradient-to-r from-brand-primary to-brand-emerald"
                />
                <button
                  type="button"
                  onClick={() => setPreviewStepDone((v) => !v)}
                  className="w-full flex items-center justify-between text-left pt-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-primary"
                >
                  <span>✓ Step: Polite Restaurant Phrases</span>
                  <span className="text-brand-primary dark:text-brand-gold underline">
                    {previewStepDone ? 'Checked' : 'Mark done'}
                  </span>
                </button>
              </div>

              {/* Interactive Audio Phrase Card with Animated Equalizer */}
              <div className="rounded-2xl bg-efe-hero text-white p-4 space-y-2.5 shadow-soft">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                      Try Audio Phrase
                    </span>
                    <AudioEqualizer
                      active={speakingWord}
                      bars={7}
                      heightClass="h-4"
                      barColor="bg-brand-gold"
                      idleColor="bg-white/30"
                    />
                  </div>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={handlePlayPreviewWord}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition ${
                      speakingWord
                        ? 'bg-brand-gold text-brand-navy'
                        : 'bg-white/15 hover:bg-white/25 text-white'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {speakingWord ? 'Speaking...' : 'Listen'}
                  </motion.button>
                </div>
                <p className="text-base font-extrabold">
                  “Could I get the dressing on the side?”
                </p>
                <p className="text-xs text-blue-100 font-arabic">
                  يعني الصوص في طبق لوحده — جملة طبيعية جداً بدل ما تترجم حرفياً!
                </p>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveRole('student')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 dark:bg-brand-gold text-white dark:text-brand-navy py-2.5 text-xs font-bold hover:opacity-95 transition"
              >
                Jump Inside Full Student Workspace
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Bento Feature Showcase */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-brand-gold text-xs font-bold uppercase tracking-wider">
            Interactive Bento Showcase
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold">
            Everything you need to speak effortlessly
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-arabic">
            كل أدوات المذاكرة والفيديوهات والمهام والألعاب في مكان واحد بسيط ومنظم
          </p>
        </div>

        {/* Pill Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {SHOWCASE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeShowcase;
            return (
              <motion.button
                key={tab.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveShowcase(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition ${
                  active
                    ? 'bg-[#1D35B3] text-white shadow-soft'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-brand-primary/40'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    active ? 'text-brand-gold' : 'text-brand-primary dark:text-brand-gold'
                  }`}
                />
                {tab.label}
              </motion.button>
            );
          })}
        </div>

        {/* Animated Bento Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeShowcase}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid lg:grid-cols-12 gap-5"
          >
            <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-card p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {currentTab.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-arabic leading-relaxed">
                  {currentTab.arabic}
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
              </div>
              <div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveRole('student')}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-primary hover:bg-brand-navy text-white px-6 py-2.5 text-sm font-bold transition shadow-soft"
                >
                  Try It Live Now
                  <ArrowRight className="w-4 h-4 text-brand-gold" />
                </motion.button>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-card p-6 flex flex-col justify-between space-y-4">
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-5 space-y-3 flex-1 flex flex-col justify-center">
                {activeShowcase === 'prep' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-primary dark:text-brand-gold">
                        Session #14 • Flipped Prep
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                        4 Quick Steps
                      </span>
                    </div>
                    <p className="font-bold">Ordering at a Restaurant & Polite Requests</p>
                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                        <p className="font-bold">Appetizer</p>
                        <p className="text-slate-500 font-arabic">مقبلات قبل الأكل</p>
                      </div>
                      <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                        <p className="font-bold">Split the bill</p>
                        <p className="text-slate-500 font-arabic">نقسم الحساب بينا</p>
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
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                        +45 XP
                      </span>
                    </div>
                    <div className="flex justify-center gap-1.5 py-3">
                      {['F', 'L', 'U', 'E', 'N', 'C', 'Y'].map((ch, idx) => (
                        <motion.span
                          key={idx}
                          whileHover={{ y: -4 }}
                          className="w-9 h-10 rounded-xl bg-[#1D35B3] text-white font-extrabold flex items-center justify-center shadow"
                        >
                          {ch}
                        </motion.span>
                      ))}
                    </div>
                    <p className="text-xs text-center text-slate-500">
                      Flashcard Blitz • Memory Match • Word Guess • Listen & Spell • Speed Quiz
                    </p>
                  </>
                )}

                {activeShowcase === 'notes' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-primary dark:text-brand-gold">
                        📁 Restaurant & Dining
                      </span>
                      <span className="text-xs text-emerald-600 font-semibold">Auto-saved ✓</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border-l-4 border-l-brand-gold border border-slate-200 dark:border-slate-700 space-y-1">
                      <p className="text-sm font-bold">Would you mind + (-ing)</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        “Would you mind speaking a bit more slowly?” → Reply: “Not at all!”
                      </p>
                      <div className="flex gap-1.5 pt-1">
                        <span className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/50 text-brand-primary dark:text-blue-300 text-[10px] font-bold">
                          #Grammar
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-brand-gold text-[10px] font-bold">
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
                        Monthly Executive Report • Dec 2026
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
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
                          className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                        >
                          <p className="text-lg font-extrabold text-brand-primary dark:text-brand-gold">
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
                CEFR Course Roadmap
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                From Zero Hesitation to Confident Fluency
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setPlacementOpen(true)}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary dark:text-brand-gold hover:underline"
            >
              Not sure about your level? Take the 2-min test
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LEVELS.map((lvl, idx) => (
              <StaggerItem key={lvl.code}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="h-full rounded-2xl bg-brand-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between hover:border-brand-primary transition shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 rounded-full bg-[#1D35B3] text-white text-sm font-extrabold">
                        {lvl.code}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">Step {idx + 1}</span>
                    </div>
                    <h3 className="text-base font-extrabold">{lvl.name}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {lvl.focus}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 text-xs font-bold text-brand-primary dark:text-brand-gold font-arabic">
                    {lvl.ar}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Methodology */}
      <section id="methodology" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-brand-gold">
            The EFE Flipped Method
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1 font-arabic">
            ليه طريقة <span className="text-brand-primary dark:text-brand-gold">انجلش في انجلش</span> بتفرق؟
          </h2>
        </div>

        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              icon: BookOpenCheck,
              title: 'Prep Before Class (5 mins)',
              desc: 'Explore keywords with audio & answer the ice-breaker so your brain switches to English mode before joining.',
            },
            {
              step: '02',
              icon: MessageCircle,
              title: 'Speak 100% English Live',
              desc: 'No boring lectures or word-by-word translation. Real-life roleplays with instant instructor coaching.',
            },
            {
              step: '03',
              icon: Headphones,
              title: 'Practice, Play & Track Growth',
              desc: 'Reinforce what you spoke using voice notes, mini-games, smart notes, and monthly skill analytics.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.step}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="h-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-card space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-brand-gold flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-extrabold text-slate-200 dark:text-slate-700">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
              Student Stories
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Trusted by Egyptian Learners Across Every Level
            </h2>
          </div>

          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.name}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="h-full rounded-3xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-brand-gold">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-brand-gold" />
                        ))}
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-brand-gold/20 text-brand-gold text-xs font-bold">
                        {t.transition}
                      </span>
                    </div>
                    <p dir="rtl" className="text-sm text-slate-200 font-arabic leading-relaxed">
                      “{t.quote}”
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10">
                    <p className="text-sm font-bold">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B132B] text-blue-100 py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <EfeLogo size="sm" variant="onBlue" />
            <div>
              <p className="text-sm font-bold text-white">EFE — انجلش في انجلش</p>
              <p className="text-xs text-blue-200">Interactive English Learning Platform</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveRole('student')}
              className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              Student Demo
            </button>
            <button
              type="button"
              onClick={() => setActiveRole('instructor')}
              className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              Instructor Demo
            </button>
            <button
              type="button"
              onClick={() => setActiveRole('admin')}
              className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              Admin Demo
            </button>
          </div>

          <p className="text-xs text-blue-200 inline-flex items-center gap-1">
            <GraduationCap className="w-4 h-4 text-brand-gold" />
            © 2026 EFE English Platform
          </p>
        </div>
      </footer>

      <PlacementTestModal open={placementOpen} onClose={() => setPlacementOpen(false)} />
    </div>
  );
}
