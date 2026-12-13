import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpenCheck,
  CalendarCheck2,
  CheckCircle2,
  Circle,
  ClipboardList,
  ListChecks,
  Megaphone,
  MessageSquareHeart,
  PlayCircle,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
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
    tr,
    lang,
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
          className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 px-4 py-3.5 flex items-start justify-between gap-3"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
              <Megaphone className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{ann.title}</p>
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

      {/* Warm Ivory + Crisp Charcoal Student Hero Banner */}
      <section className="rounded-2xl bg-efe-stage border border-[#EAE2D3] dark:border-slate-800 p-5 sm:p-7 shadow-elevated">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200/80 dark:bg-amber-400/15 dark:text-[#FBBF24] dark:border-amber-400/30 font-extrabold">
                CEFR {currentStudent?.level}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-white/10 border border-[#E5DEC9] dark:border-white/15 text-slate-800 dark:text-slate-100 font-semibold tabular-nums">
                {currentStudent?.streak} {tr.common.dayStreak}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-white/10 border border-[#E5DEC9] dark:border-white/15 text-slate-900 dark:text-slate-100 font-bold tabular-nums">
                {currentStudent?.xp?.toLocaleString()} XP
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] dark:text-white">
              {tr.studentOverview.welcome}, {currentStudent?.name?.split(' ')[0]}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 font-arabic">
              {tr.studentOverview.welcomeSub}
            </p>
          </div>

          {/* High-Contrast Embedded Continue Card */}
          <div className="md:w-80 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-4 shadow-soft border border-[#EAE2D3] dark:border-slate-800 space-y-3 shrink-0">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {tr.studentOverview.continueLabel}
              </span>
              <span className="font-extrabold text-[#111827] dark:text-[#FBBF24] tabular-nums">
                {prepReadiness}% {tr.studentOverview.ready}
              </span>
            </div>
            <p className="text-sm font-bold leading-snug text-slate-900 dark:text-white">{prep.topic}</p>
            <AnimatedProgressBar
              percent={prepReadiness}
              heightClass="h-2"
              trackClass="bg-slate-200 dark:bg-slate-700"
              barClass="bg-[#111827] dark:bg-[#FBBF24]"
            />
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => setStudentTab('prep')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-efe-gold-btn hover:brightness-105 text-[#111827] py-2.5 text-xs font-extrabold transition"
            >
              {tr.studentOverview.resumePrep}
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Semantic-Accented 4-Card Snapshot Grid */}
      <StaggerContainer inView={false} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StaggerItem>
          <button
            type="button"
            onClick={() => setStudentTab('exams')}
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

      {/* Today's 3-Step Checklist + Instructor Feedback */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="min-w-0 lg:col-span-7 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
                {tr.studentOverview.checklistTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-arabic">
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
        <div className="min-w-0 lg:col-span-5 space-y-4">
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-brand-gold">
                <BookOpenCheck className="w-4 h-4" />
                {tr.studentOverview.nextLive}
              </span>
              <span className="text-xs font-semibold text-slate-500">{prep.dateLabel}</span>
            </div>
            <h3 className="text-base font-extrabold">{prep.topic}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-arabic">
              {prep.arabicSubtitle}
            </p>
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
