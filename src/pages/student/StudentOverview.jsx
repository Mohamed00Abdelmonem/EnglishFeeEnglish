import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CalendarCheck2,
  CheckCircle2,
  Circle,
  ClipboardList,
  Flame,
  ListChecks,
  Megaphone,
  MessageSquareHeart,
  PlayCircle,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  AmbientHeroBlobs,
  AnimatedProgressBar,
  StaggerContainer,
  StaggerItem,
} from '../../components/common/MotionPrimitives';

export default function StudentOverview() {
  const {
    data,
    currentStudent,
    studentAttendanceStats,
    studentExamAvg,
    setStudentTab,
    toggleChecklistItem,
    dismissedAnnouncementIds,
    dismissAnnouncement,
  } = useApp();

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
          className="rounded-2xl bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/40 dark:to-slate-900 border border-amber-200 dark:border-amber-800/60 px-4 py-3.5 flex items-start justify-between gap-3"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-gold text-brand-navy flex items-center justify-center shrink-0">
              <Megaphone className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">{ann.title}</p>
              <p dir="rtl" className="text-xs text-slate-700 dark:text-slate-300 font-arabic mt-0.5 leading-relaxed text-right">
                {ann.message}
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

      {/* Welcome Hero Banner */}
      <section className="rounded-3xl bg-efe-hero text-white p-6 sm:p-7 shadow-elevated relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-efe-grid opacity-40" aria-hidden="true" />
        <AmbientHeroBlobs />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-brand-gold">
                CEFR Level {currentStudent?.level}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-300/30 text-xs font-bold text-amber-200">
                <Flame className="w-3.5 h-3.5 text-brand-gold" />
                {currentStudent?.streak}-Day Streak
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-white">
                <Zap className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                {currentStudent?.xp?.toLocaleString()} XP
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Welcome back, {currentStudent?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-sm text-blue-100 font-arabic">
              أهلاً يا عمر! خطوة بسيطة كل يوم بتفرق جداً في ثقتك وإنت بتتكلم انجلش.
            </p>
          </div>

          {/* Continue Where You Left Off */}
          <div className="md:w-80 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-brand-gold uppercase tracking-wider">
                Continue Where You Left Off
              </span>
              <span className="font-extrabold">{prepReadiness}% Ready</span>
            </div>
            <p className="text-sm font-bold leading-snug">{prep.topic}</p>
            <AnimatedProgressBar
              percent={prepReadiness}
              heightClass="h-2"
              trackClass="bg-white/20"
              barClass="bg-brand-gold"
            />
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setStudentTab('prep')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold hover:bg-amber-300 text-brand-navy py-2 text-xs font-extrabold transition shadow-gold-glow"
            >
              Resume Session #{prep.sessionNumber} Prep
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Quick Jump Strip: Videos, Tasks, Homework */}
      <StaggerContainer inView={false} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StaggerItem>
          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setStudentTab('videos')}
            className="w-full text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card hover:border-brand-primary/50 transition flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-brand-gold flex items-center justify-center shrink-0">
                <PlayCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold">Lesson Videos</p>
                <p className="text-xs text-slate-500">
                  {watchedVideos}/{videos.length} Watched
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </motion.button>
        </StaggerItem>

        <StaggerItem>
          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setStudentTab('tasks')}
            className="w-full text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card hover:border-brand-primary/50 transition flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-brand-gold flex items-center justify-center shrink-0">
                <ListChecks className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold">Study Tasks</p>
                <p className="text-xs text-slate-500">
                  {tasksLeft} Tasks Left
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </motion.button>
        </StaggerItem>

        <StaggerItem>
          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setStudentTab('assignments')}
            className="w-full text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card hover:border-brand-primary/50 transition flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-brand-emerald flex items-center justify-center shrink-0">
                <ClipboardList className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold">Homework</p>
                <p className="text-xs text-slate-500">
                  {pendingCount} Pending
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </motion.button>
        </StaggerItem>
      </StaggerContainer>

      {/* Quick Stats Row */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => setStudentTab('exams')}
          className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card hover:border-brand-primary/40 transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Attendance Rate</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-brand-emerald flex items-center justify-center">
              <CalendarCheck2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold mt-2">{studentAttendanceStats.rate}%</p>
          <p className="text-xs text-slate-500 mt-1">
            {studentAttendanceStats.present} present • {studentAttendanceStats.late} late
          </p>
        </button>

        <button
          type="button"
          onClick={() => setStudentTab('exams')}
          className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card hover:border-brand-primary/40 transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Average Exam Score</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-brand-primary dark:text-blue-300 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold mt-2">{studentExamAvg}%</p>
          <p className="text-xs text-slate-500 mt-1">Above group target (75%)</p>
        </button>

        <button
          type="button"
          onClick={() => setStudentTab('assignments')}
          className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card hover:border-brand-primary/40 transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Pending Assignments</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-brand-gold flex items-center justify-center">
              <ClipboardList className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold mt-2">{pendingCount}</p>
          <p className="text-xs text-slate-500 mt-1">
            {pendingCount > 0 ? 'Tap to finish & earn XP' : 'All caught up! عاش'}
          </p>
        </button>
      </section>

      {/* Today's 3-Step Checklist + Instructor Feedback */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-gold" />
                Today’s 3-Step Checklist
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-arabic">
                خلّص الـ 3 خطوات البسيطة دي النهاردة واحصل على نقط XP إضافية
              </p>
            </div>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-blue-300">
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
                  className="flex items-start gap-3 text-left flex-1 min-w-0"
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
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-arabic mt-0.5">
                      {item.subtitleAr}
                    </p>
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

        {/* Instructor Feedback & Next Live Class Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-brand-gold">
                <BookOpenCheck className="w-4 h-4" />
                Next Live Session
              </span>
              <span className="text-xs font-semibold text-slate-500">{prep.dateLabel}</span>
            </div>
            <h3 className="text-base font-extrabold">{prep.topic}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-arabic">
              {prep.arabicSubtitle}
            </p>
            <div className="pt-1 flex items-center justify-between text-xs">
              <span className="text-slate-500">Instructor: {prep.instructorName}</span>
              <button
                type="button"
                onClick={() => setStudentTab('prep')}
                className="font-bold text-brand-primary dark:text-brand-gold hover:underline"
              >
                Open Prep →
              </button>
            </div>
          </div>

          {reviewedAssignment && (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-emerald">
                  <MessageSquareHeart className="w-4 h-4" />
                  Latest Instructor Feedback
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold">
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
                View all reviewed work →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
