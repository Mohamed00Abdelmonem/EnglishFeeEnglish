import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  BookmarkPlus,
  CalendarCheck2,
  CheckCircle2,
  Circle,
  ClipboardList,
  Clock,
  Flame,
  Gamepad2,
  ListChecks,
  Megaphone,
  MessageSquare,
  MessageSquareHeart,
  PlayCircle,
  RefreshCw,
  Volume2,
  X,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  AnimatedProgressBar,
  AudioEqualizer,
  StaggerContainer,
  StaggerItem,
} from '../../components/common/MotionPrimitives';
import { speakText, stopSpeech } from '../../utils/speech';

const DAILY_PHRASES = [
  {
    phrase: 'Could I get the dressing on the side?',
    meaning: 'Asking politely for sauce in a separate small dish.',
    eg: 'يعني: "ممكن الصوص في طبق لوحده؟" — جملة طبيعية جداً في المطاعم.',
    sa: 'يعني: "ممكن الصوص في صحن لحاله؟" — جملة طبيعية جداً بالمطاعم.',
  },
  {
    phrase: 'Let’s play it by ear.',
    meaning: 'Decide plans casually as things happen instead of fixing a strict schedule.',
    eg: 'يعني: "خلينا نمشيها بالبركة / نشوف الظروف وقتها" بدل ما نقول خطة ثابتة.',
    sa: 'يعني: "خلّنا نشوف حسب الظروف وقتها" بدون ما نربط أنفسنا بجدول.',
  },
  {
    phrase: 'I’ll call it a day.',
    meaning: 'Stop working or studying because you have done enough for today.',
    eg: 'يعني: "كفاية شغل/مذاكرة النهاردة كده، هكمّل بكرة".',
    sa: 'يعني: "نكتفي بهذا القدر اليوم ونكمّل بكرة".',
  },
  {
    phrase: 'Would you mind giving me a hand?',
    meaning: 'A friendly, polite way to ask someone for help.',
    eg: 'يعني: "ممكن تساعدني ثواني بعد إذنك؟" بأسلوب مهذب ولطيف.',
    sa: 'يعني: "ممكن تساعدني شوي لو تكرمت؟" بأسلوب مهذب ولطيف.',
  },
  {
    phrase: 'That totally slipped my mind!',
    meaning: 'Used when you completely forgot to do something.',
    eg: 'يعني: "راحت من بالي خالص!" — أرقى بكتير من "I forgot".',
    sa: 'يعني: "راحت عن بالي تماماً!" — أرقى وأطبيعي بكثير من "I forgot".',
  },
];

export default function StudentOverview() {
  const {
    data,
    currentStudent,
    studentAttendanceStats,
    studentExamAvg,
    setStudentTab,
    setExamsSubTab,
    toggleChecklistItem,
    dismissedAnnouncementIds,
    dismissAnnouncement,
    addNote,
    addXp,
    tr,
    lang,
    isRtl,
  } = useApp();

  const [phraseIdx, setPhraseIdx] = useState(0);
  const [speakingPhrase, setSpeakingPhrase] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const currentPhrase = DAILY_PHRASES[phraseIdx % DAILY_PHRASES.length];
  const studentXp = currentStudent?.xp || 0;
  const xpLevel = Math.floor(studentXp / 500) + 1;
  const xpInLevel = studentXp % 500;
  const xpRemaining = 500 - xpInLevel;
  const xpPercent = Math.round((xpInLevel / 500) * 100);

  const handleListenPhrase = () => {
    if (speakingPhrase) {
      stopSpeech();
      setSpeakingPhrase(false);
      return;
    }
    setSpeakingPhrase(true);
    speakText(currentPhrase.phrase, { onEnd: () => setSpeakingPhrase(false) });
  };

  const handleSaveDailyPhrase = () => {
    addNote({
      title: currentPhrase.phrase,
      folder: 'Travel & Daily Life',
      tags: ['#Phrases', '#Vocabulary'],
      color: 'gold',
      content:
        lang === 'en'
          ? currentPhrase.meaning
          : `${currentPhrase.meaning}\n${lang === 'sa' ? currentPhrase.sa : currentPhrase.eg}`,
    });
    addXp(10, 'Saved Phrase of the Day');
  };

  const prep = data.sessionPrep;
  const completedPrepCount = (prep.completedSteps || []).filter(Boolean).length;
  const prepReadiness = Math.round((completedPrepCount / 4) * 100);

  const pendingCount = (data.assignments || []).filter((a) => a.status === 'pending').length;
  const videos = data.videos || [];
  const watchedVideos = videos.filter((v) => v.watched).length;
  const tasksLeft = (data.studyTasks || []).filter((t) => t.status !== 'done').length;
  const reviewedAssignment = (data.assignments || []).find(
    (a) => a.status === 'reviewed' && a.feedback
  );

  const activeAnnouncements = (data.announcements || []).filter(
    (a) => !dismissedAnnouncementIds.includes(a.id)
  );

  return (
    <div className="space-y-6">
      {/* Admin Global Announcements */}
      {activeAnnouncements.map((ann) => (
        <div
          key={ann.id}
          className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 px-4 py-3.5 flex items-start justify-between gap-3"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
              <Megaphone className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{ann.title}</p>
              <p
                dir={isRtl ? 'rtl' : 'ltr'}
                className={`text-xs text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed text-start ${
                  lang === 'en' ? '' : 'font-arabic'
                }`}
              >
                {lang === 'en' ? (ann.messageEn || ann.message) : ann.message}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dismissAnnouncement(ann.id)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
            aria-label="Dismiss announcement"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}

      {/* Student Hero Bento Pair: Left Cobalt Progress Card + Right Visual Session Mission Card */}
      <section className="grid lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Left Bento Card: Deep Slate-to-Cobalt Editorial Greeting + Weekly Streak Tracker */}
        <div className="min-w-0 lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#152452] to-[#1D35B3] text-white p-5 sm:p-6 shadow-elevated relative overflow-hidden flex flex-col justify-between gap-5">
          {/* Subtle Architectural Corner Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -end-20 w-64 h-64 rounded-full bg-blue-400/15 blur-2xl"
          />

          <div className="relative z-10 space-y-4">
            {/* Top Pills Row */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="w-7 h-7 rounded-lg bg-[#FBBF24] text-[#0F172A] font-extrabold text-[11px] flex items-center justify-center shrink-0 shadow-xs">
                {(currentStudent?.name || 'Omar Hassan')
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#FBBF24]/15 text-[#FBBF24] border border-[#FBBF24]/30 font-extrabold">
                CEFR {currentStudent?.level || 'B1'}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white font-semibold tabular-nums">
                <Flame className="w-3.5 h-3.5 text-[#FBBF24]" />
                {currentStudent?.streak || 0} {tr.common.dayStreak}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white font-bold tabular-nums">
                <Zap className="w-3.5 h-3.5 text-[#FBBF24]" />
                {(currentStudent?.xp || 0).toLocaleString()} XP
              </span>
            </div>

            {/* Personalized Greeting */}
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {tr.studentOverview.welcome}, {currentStudent?.name?.split(' ')[0]}
              </h1>
              <p
                className={`text-sm text-blue-100/85 max-w-xl leading-relaxed ${
                  lang === 'en' ? '' : 'font-arabic'
                }`}
              >
                {tr.studentOverview.welcomeSub}
              </p>
            </div>
          </div>

          {/* Bottom Frosted Inset Strip: XP Rank Progress + 7-Day Weekly Streak */}
          <div className="relative z-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                <span className="text-[#FBBF24]">
                  {lang === 'sa'
                    ? `المستوى ${xpLevel}`
                    : lang === 'eg'
                    ? `ليفل ${xpLevel}`
                    : `Rank Level ${xpLevel}`}
                </span>
                <span className="text-blue-100/80 tabular-nums">
                  {lang === 'sa'
                    ? `باقي ${xpRemaining} XP على المستوى ${xpLevel + 1}`
                    : lang === 'eg'
                    ? `فاضل ${xpRemaining} XP وتطلع ليفل ${xpLevel + 1}`
                    : `${xpRemaining} XP to Level ${xpLevel + 1}`}
                </span>
              </div>
              <AnimatedProgressBar
                percent={xpPercent}
                heightClass="h-2"
                trackClass="bg-white/15"
                barClass="bg-gradient-to-r from-[#FBBF24] to-[#F59E0B]"
              />
            </div>

            {/* 7-Day Weekly Streak Strip */}
            <div className="shrink-0 sm:ps-4 sm:border-s border-white/15 space-y-1.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-100/80">
                {lang === 'sa'
                  ? 'التزام الأسبوع'
                  : lang === 'eg'
                  ? 'سلسلة الأسبوع'
                  : 'Weekly Streak'}
              </p>
              <div className="flex items-center gap-1.5">
                {(lang === 'en'
                  ? ['M', 'T', 'W', 'T', 'F', 'S', 'S']
                  : ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج']
                ).map((dayChar, idx) => {
                  const activeDays = Math.min(7, currentStudent?.streak || 0);
                  const lit = idx < activeDays;
                  return (
                    <span
                      key={idx}
                      className={`w-6 h-6 rounded-full text-[10px] font-extrabold flex items-center justify-center transition ${
                        lit
                          ? 'bg-emerald-400 text-[#0F172A] shadow-xs'
                          : 'bg-white/10 text-blue-100/60 border border-white/15'
                      }`}
                    >
                      {dayChar}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Bento Card: Visual Up Next / Continue Learning Mission */}
        <div className="min-w-0 lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-[#DCE6F9] dark:border-slate-800 shadow-elevated overflow-hidden flex flex-col justify-between">
          {/* Photographic Top Banner */}
          <div className="relative h-28 sm:h-32 overflow-hidden bg-slate-900">
            <img
              src="/images/landing/slide-prep.png"
              alt={prep.topic}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/30 to-transparent" />

            <span className="absolute top-2.5 start-3 px-2.5 py-0.5 rounded-full bg-[#0F172A]/80 backdrop-blur-md border border-white/15 text-[11px] font-bold text-white">
              Session #{prep.sessionNumber}
            </span>
            <span className="absolute top-2.5 end-3 px-2.5 py-0.5 rounded-full bg-[#FBBF24] text-[#0F172A] text-[11px] font-extrabold tabular-nums">
              {prepReadiness}% {tr.studentOverview.ready}
            </span>
            <span className="absolute bottom-2.5 start-3 text-[11px] font-bold uppercase tracking-wider text-blue-100">
              {tr.studentOverview.continueLabel}
            </span>
          </div>

          {/* Card Body */}
          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
            <div className="space-y-1.5">
              <p className="text-base font-extrabold leading-snug text-slate-900 dark:text-white">
                {prep.topic}
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <Clock className="w-3.5 h-3.5 text-[#1D35B3] dark:text-[#FBBF24] shrink-0" />
                <span>{prep.dateLabel}</span>
              </p>
            </div>

            {/* 4-Step Segmented Readiness Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                <span>
                  {lang === 'en' ? 'Pre-Class Prep Steps' : 'خطوات التحضير'}
                </span>
                <span className="text-[#1D35B3] dark:text-[#FBBF24] tabular-nums">
                  {completedPrepCount}/4
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {[0, 1, 2, 3].map((stepIdx) => {
                  const done = Boolean((prep.completedSteps || [])[stepIdx]);
                  return (
                    <span
                      key={stepIdx}
                      className={`h-2 rounded-full transition-colors ${
                        done
                          ? 'bg-gradient-to-r from-[#1D35B3] to-emerald-500'
                          : 'bg-slate-200 dark:bg-slate-700'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => setStudentTab('prep')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-efe-gold-btn hover:brightness-105 text-[#0F172A] py-2.5 text-xs sm:text-sm font-extrabold transition"
            >
              {tr.studentOverview.resumePrep}
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Semantic-Accented 4-Card Snapshot Grid */}
      <StaggerContainer inView={false} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StaggerItem>
          <button
            type="button"
            onClick={() => {
              setExamsSubTab('attendance');
              setStudentTab('exams');
            }}
            className="w-full text-start rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 border-t-2 border-t-emerald-500 p-4 sm:p-5 shadow-card hover:-translate-y-0.5 hover:shadow-elevated transition-all duration-200"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {tr.studentOverview.attendanceRate}
              </span>
              <span className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <CalendarCheck2 className="w-4 h-4" />
              </span>
            </div>
            <p className="text-xl sm:text-2xl font-extrabold mt-2 tabular-nums text-slate-950 dark:text-white">
              {studentAttendanceStats.rate}%
            </p>
            <p className="text-[11px] text-slate-500 mt-1 truncate tabular-nums">
              {studentAttendanceStats.present} present · {studentExamAvg}% avg
            </p>
          </button>
        </StaggerItem>

        <StaggerItem>
          <button
            type="button"
            onClick={() => setStudentTab('videos')}
            className="w-full text-start rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 border-t-2 border-t-[#1D35B3] p-4 sm:p-5 shadow-card hover:-translate-y-0.5 hover:shadow-elevated transition-all duration-200"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {tr.studentOverview.lessonVideos}
              </span>
              <span className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-[#1D35B3] dark:text-blue-300 flex items-center justify-center shrink-0">
                <PlayCircle className="w-4 h-4" />
              </span>
            </div>
            <p className="text-xl sm:text-2xl font-extrabold mt-2 tabular-nums text-slate-950 dark:text-white">
              {watchedVideos}/{videos.length}
            </p>
            <p className="text-[11px] text-slate-500 mt-1 truncate">{tr.studentOverview.watched}</p>
          </button>
        </StaggerItem>

        <StaggerItem>
          <button
            type="button"
            onClick={() => setStudentTab('tasks')}
            className="w-full text-start rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 border-t-2 border-t-amber-500 p-4 sm:p-5 shadow-card hover:-translate-y-0.5 hover:shadow-elevated transition-all duration-200"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {tr.studentOverview.studyTasks}
              </span>
              <span className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0">
                <ListChecks className="w-4 h-4" />
              </span>
            </div>
            <p className="text-xl sm:text-2xl font-extrabold mt-2 tabular-nums text-slate-950 dark:text-white">
              {tasksLeft}
            </p>
            <p className="text-[11px] text-slate-500 mt-1 truncate">{tr.studentOverview.tasksLeft}</p>
          </button>
        </StaggerItem>

        <StaggerItem>
          <button
            type="button"
            onClick={() => setStudentTab('assignments')}
            className="w-full text-start rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 border-t-2 border-t-indigo-500 p-4 sm:p-5 shadow-card hover:-translate-y-0.5 hover:shadow-elevated transition-all duration-200"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {tr.studentOverview.homework}
              </span>
              <span className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
                <ClipboardList className="w-4 h-4" />
              </span>
            </div>
            <p className="text-xl sm:text-2xl font-extrabold mt-2 tabular-nums text-slate-950 dark:text-white">
              {pendingCount}
            </p>
            <p className="text-[11px] text-slate-500 mt-1 truncate">{tr.studentOverview.pending}</p>
          </button>
        </StaggerItem>
      </StaggerContainer>

      {/* 3-Minute Quick Boosts (Anti-Boredom Micro-Missions) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
            {lang === 'sa'
              ? 'جرعات تعلّم سريعة (١–٣ دقائق)'
              : lang === 'eg'
              ? 'كبسولات مذاكرة سريعة من غير ملل (١–٣ دقايق)'
              : '1–3 Minute Quick Boosts'}
          </h2>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {lang === 'sa'
              ? 'اختر نشاط خفيف الآن'
              : lang === 'eg'
              ? 'اختار حاجة خفيفة تسليك دلوقتي'
              : 'Pick a light activity'}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              tab: 'games',
              time: lang === 'sa' ? '١ دقيقة' : lang === 'eg' ? '١ دقيقة' : '1 min',
              title: lang === 'sa' ? 'لعبة كلمات سريعة' : lang === 'eg' ? 'لعبة كلمات سريعة' : '60s Word Game',
              sub: lang === 'sa' ? 'اكسر الرقم القياسي' : lang === 'eg' ? 'العب واكسب XP بسرعة' : 'Fast XP & combo',
              icon: Gamepad2,
              accent: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-[#FBBF24]',
            },
            {
              tab: 'practice',
              time: lang === 'sa' ? '٣ دقائق' : lang === 'eg' ? '٣ دقايق' : '3 min',
              title: lang === 'sa' ? 'قصة قراءة قصيرة' : lang === 'eg' ? 'قصة قراءة قصيرة' : 'Short Reading Story',
              sub: lang === 'sa' ? 'قراءة + سؤالين فهم' : lang === 'eg' ? 'اقرا وحل ٣ أسئلة' : 'Read & check understanding',
              icon: BookOpen,
              accent: 'bg-blue-50 text-[#1D35B3] dark:bg-blue-950/50 dark:text-blue-300',
            },
            {
              tab: 'community',
              time: lang === 'sa' ? '٢ دقيقة' : lang === 'eg' ? 'دقيقتين' : '2 min',
              title: lang === 'sa' ? 'شات قروب مستواك' : lang === 'eg' ? 'شات جروب مستواك' : 'Level Group Chat',
              sub: lang === 'sa' ? 'شارك بصوتك بالإنجليزي' : lang === 'eg' ? 'ابعت فويس بالانجلش' : 'Drop a voice note',
              icon: MessageSquare,
              accent: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
            },
            {
              tab: 'videos',
              time: lang === 'sa' ? '٢ دقيقة' : lang === 'eg' ? 'دقيقتين' : '2 min',
              title: lang === 'sa' ? 'مقطع فيديو سريع' : lang === 'eg' ? 'فيديو خفيف وممتع' : 'Quick Video Clip',
              sub: lang === 'sa' ? 'اسمع جمل واقعية' : lang === 'eg' ? 'اتفرج واحفظ جملة' : 'Watch & save phrases',
              icon: PlayCircle,
              accent: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
            },
          ].map((boost) => {
            const Icon = boost.icon;
            return (
              <button
                key={boost.tab}
                type="button"
                onClick={() => setStudentTab(boost.tab)}
                className="text-start rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#1D35B3]/45 p-3.5 sm:p-4 shadow-card hover:-translate-y-0.5 transition-all space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${boost.accent}`}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                    {boost.time}
                  </span>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white truncate">
                    {boost.title}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {boost.sub}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Today's 3-Step Checklist + Instructor Feedback */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="min-w-0 lg:col-span-7 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
                {tr.studentOverview.checklistTitle}
              </h2>
              <p className={`text-xs text-slate-500 dark:text-slate-400 ${lang === 'en' ? '' : 'font-arabic'}`}>
                {tr.studentOverview.checklistSub}
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 tabular-nums">
              {data.dailyChecklist.filter((i) => i.done).length} / {data.dailyChecklist.length}
            </span>
          </div>

          <div className="space-y-3">
            {data.dailyChecklist.map((item) => (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border transition ${
                  item.done
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50'
                    : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleChecklistItem(item.id)}
                  className="flex items-start gap-3 text-start flex-1 min-w-0"
                >
                  {item.done ? (
                    <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-bold ${
                        item.done ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {item.title}
                    </p>
                    {(lang === 'en' ? item.subtitleEn : item.subtitleAr) && (
                      <p className={`text-xs text-slate-500 dark:text-slate-400 mt-0.5 ${lang === 'en' ? '' : 'font-arabic'}`}>
                        {lang === 'en' ? item.subtitleEn : item.subtitleAr}
                      </p>
                    )}
                  </div>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-brand-gold text-[11px] font-bold">
                    +{item.xp} XP
                  </span>
                  <button
                    type="button"
                    onClick={() => setStudentTab(item.targetTab)}
                    className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-brand-primary dark:text-brand-gold hover:bg-brand-primary hover:text-white transition"
                    aria-label={`Go to ${item.title}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Phrase of the Day + Next Live Class + Feedback */}
        <div className="min-w-0 lg:col-span-5 space-y-4">
          {/* Interactive Phrase of the Day */}
          <div className="rounded-xl bg-[#0F172A] text-white p-5 shadow-card border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#FBBF24]">
                  {lang === 'sa' ? 'جملة اليوم' : lang === 'eg' ? 'جملة اليوم' : 'Phrase of the Day'}
                </span>
                <AudioEqualizer
                  active={speakingPhrase}
                  bars={6}
                  heightClass="h-3.5"
                  barColor="bg-[#FBBF24]"
                  idleColor="bg-white/30"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  setSpeakingPhrase(false);
                  setPhraseIdx((i) => (i + 1) % DAILY_PHRASES.length);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-300 hover:text-white transition"
              >
                <RefreshCw className="w-3 h-3" />
                {lang === 'sa' ? 'جملة ثانية' : lang === 'eg' ? 'جملة تانية' : 'Next'}
              </button>
            </div>

            <p dir="ltr" className="text-base font-extrabold text-white text-left">
              “{currentPhrase.phrase}”
            </p>
            <p className={`text-xs text-slate-300 leading-relaxed ${lang === 'en' ? '' : 'font-arabic'}`}>
              {lang === 'sa' ? currentPhrase.sa : lang === 'eg' ? currentPhrase.eg : currentPhrase.meaning}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleListenPhrase}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  speakingPhrase
                    ? 'bg-[#FBBF24] text-[#111827]'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                {speakingPhrase
                  ? lang === 'en'
                    ? 'Stop'
                    : 'إيقاف'
                  : lang === 'en'
                  ? 'Listen'
                  : 'اسمع النطق'}
              </button>

              <button
                type="button"
                onClick={handleSaveDailyPhrase}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/30 text-[#FBBF24] text-xs font-bold transition"
              >
                <BookmarkPlus className="w-3.5 h-3.5" />
                {lang === 'en' ? 'Save (+10 XP)' : 'احفظها (+10 XP)'}
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-brand-gold">
                <BookOpenCheck className="w-4 h-4" />
                {tr.studentOverview.nextLive}
              </span>
              <span className="text-xs font-semibold text-slate-500">{prep.dateLabel}</span>
            </div>
            <h3 className="text-base font-extrabold">{prep.topic}</h3>
            {(lang === 'en' ? prep.englishSubtitle : prep.arabicSubtitle) && (
              <p className={`text-xs text-slate-500 dark:text-slate-400 ${lang === 'en' ? '' : 'font-arabic'}`}>
                {lang === 'en' ? prep.englishSubtitle : prep.arabicSubtitle}
              </p>
            )}
            <div className="pt-1 flex items-center justify-between text-xs">
              <span className="text-slate-500">
                {lang === 'sa' ? 'المدرب:' : lang === 'eg' ? 'المدرس:' : 'Instructor:'} {prep.instructorName}
              </span>
              <button
                type="button"
                onClick={() => setStudentTab('prep')}
                className="font-bold text-brand-primary dark:text-brand-gold hover:underline"
              >
                {tr.studentOverview.openPrep}
              </button>
            </div>
          </div>

          {reviewedAssignment && (
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-emerald">
                  <MessageSquareHeart className="w-4 h-4" />
                  {tr.studentOverview.latestFeedback}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-xs font-extrabold tabular-nums">
                  {reviewedAssignment.grade}/100
                </span>
              </div>
              <p className="text-sm font-bold">{reviewedAssignment.title}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                “{reviewedAssignment.feedback}”
              </p>
              <button
                type="button"
                onClick={() => setStudentTab('assignments')}
                className="text-xs font-bold text-brand-primary dark:text-brand-gold hover:underline"
              >
                {tr.studentOverview.viewAllReviewed}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
