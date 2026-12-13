import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  FolderKanban,
  Send,
  Users,
  BookOpenCheck,
  Calendar,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function InstructorOverview() {
  const {
    data,
    currentInstructor,
    setInstructorTab,
    sendEncouragement,
    tr,
  } = useApp();

  const [sentIds, setSentIds] = useState([]);

  const myGroups = data.groups.filter((g) => g.instructorId === currentInstructor?.id);
  const myStudents = data.students.filter((s) =>
    myGroups.some((g) => g.id === s.groupId)
  );

  // Identify students across all batches with low attendance (<80%) or dropping quiz scores (<72%)
  const alertStudents = data.students.filter(
    (s) => (s.skillScores?.Attendance ?? 100) < 80 || s.avgScore < 72
  );

  const handleEncourage = (stu) => {
    sendEncouragement(stu.id);
    setSentIds((prev) => [...prev, stu.id]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">
            {tr.instructorPages.hubTitle} — {currentInstructor?.name}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {tr.instructorPages.hubSub}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setInstructorTab('students')}
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-gold hover:bg-amber-300 text-brand-navy px-4 py-2.5 text-xs font-extrabold shadow"
          >
            <Users className="w-4 h-4" />
            All Students & Reports
          </button>
          <button
            type="button"
            onClick={() => setInstructorTab('content')}
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-4 py-2.5 text-xs font-extrabold shadow"
          >
            <FolderKanban className="w-4 h-4 text-brand-gold" />
            Manage Videos & Homework
          </button>
          <button
            type="button"
            onClick={() => setInstructorTab('prep')}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-extrabold"
          >
            <BookOpenCheck className="w-4 h-4 text-brand-primary dark:text-brand-gold" />
            Session Prep
          </button>
        </div>
      </div>

      {/* Assigned Groups */}
      <div className="grid md:grid-cols-2 gap-4">
        {myGroups.map((grp) => {
          const count = data.students.filter((s) => s.groupId === grp.id).length;
          return (
            <div
              key={grp.id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card flex flex-col justify-between space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-brand-gold text-xs font-extrabold">
                    Level {grp.level}
                  </span>
                  <h2 className="text-lg font-extrabold mt-2">{grp.name}</h2>
                  <p className="text-xs text-slate-500 inline-flex items-center gap-1 mt-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {grp.schedule}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-sm font-extrabold">
                    <Users className="w-4 h-4 text-brand-primary dark:text-brand-gold" />
                    {count}/{grp.capacity}
                  </span>
                  <p className="text-[11px] text-slate-400">Students</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setInstructorTab('attendance')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold hover:bg-brand-primary hover:text-white transition"
                >
                  Take Attendance
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setInstructorTab('homework')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold hover:bg-brand-primary hover:text-white transition"
                >
                  Grade Submissions
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Student Alerts */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 shadow-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-brand-coral" />
              Student Attention Alerts
            </h2>
            <p className="text-xs text-slate-500">
              Students with attendance under 80% or quiz average below 72% — send a 1-click boost!
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-700 text-xs font-extrabold">
            {alertStudents.length} Flagged
          </span>
        </div>

        <div className="space-y-3">
          {alertStudents.map((stu) => {
            const sent = sentIds.includes(stu.id);
            const att = stu.skillScores?.Attendance ?? 100;
            return (
              <div
                key={stu.id}
                className="p-4 rounded-2xl bg-red-50/50 dark:bg-red-950/20 border border-red-200/70 dark:border-red-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-extrabold">{stu.name}</p>
                  <div className="flex flex-wrap gap-3 text-xs mt-1">
                    <span className="text-red-700 dark:text-red-300 font-bold">
                      Attendance: {att}%
                    </span>
                    <span className="text-amber-700 dark:text-amber-300 font-bold">
                      Quiz Avg: {stu.avgScore}%
                    </span>
                    <span className="text-slate-500">Streak: {stu.streak}d</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleEncourage(stu)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition shrink-0 ${
                    sent
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-brand-primary hover:bg-brand-navy text-white'
                  }`}
                >
                  {sent ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Encouragement Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 text-brand-gold" />
                      Send 1-Click Encouragement
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
