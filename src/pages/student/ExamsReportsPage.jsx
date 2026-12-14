import React, { useEffect, useState } from 'react';
import {
  Award,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileBarChart2,
  FileCheck2,
  Printer,
  XCircle,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { CURRENT_STUDENT_ID } from '../../data/mockData';
import EfeLogo from '../../components/common/EfeLogo';

export default function ExamsReportsPage() {
  const {
    data,
    currentStudent,
    studentAttendanceStats,
    studentExamAvg,
    completeExam,
    examsSubTab: subTab,
    setExamsSubTab: setSubTab,
    lang,
    tr,
  } = useApp();

  const [activeExamId, setActiveExamId] = useState(null);
  const [examSecondsLeft, setExamSecondsLeft] = useState(0);
  const [examAnswers, setExamAnswers] = useState({});
  const [reviewExamId, setReviewExamId] = useState(null);
  const [selectedCalDay, setSelectedCalDay] = useState(null);

  const activeExam = data.exams.find((e) => e.id === activeExamId) || null;

  const submitCurrentExam = () => {
    if (!activeExam) return;
    const total = activeExam.questions.length;
    const correct = activeExam.questions.reduce(
      (acc, q, idx) => (examAnswers[idx] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const score = Math.round((correct / total) * 100);
    completeExam(activeExam.id, examAnswers, score);
    setReviewExamId(activeExam.id);
    setActiveExamId(null);
  };

  useEffect(() => {
    if (!activeExam) return undefined;
    const id = setInterval(() => {
      setExamSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          submitCurrentExam();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [activeExamId, examAnswers]);

  const startExam = (exam) => {
    setActiveExamId(exam.id);
    setExamSecondsLeft(exam.durationSeconds || 300);
    setExamAnswers({});
    setReviewExamId(null);
  };

  // December 2026 calendar matrix (Dec 1, 2026 is a Tuesday => offset 2 in Sun-Sat)
  const decDays = Array.from({ length: 31 }, (_, i) => {
    const day = i + 1;
    const iso = `2026-12-${String(day).padStart(2, '0')}`;
    const sess = (data.attendanceSessions || []).find((s) => s.date === iso);
    const recordStatus = sess?.records?.[CURRENT_STUDENT_ID] || null;
    const isUpcoming = (data.upcomingSessionDates || []).includes(iso);
    return {
      day,
      iso,
      status: recordStatus || (isUpcoming ? 'upcoming' : null),
      topic: sess?.topic || (isUpcoming ? 'Upcoming Live Session (8:00 PM)' : null),
    };
  });

  // Radar & Bar Data for Monthly Report
  const skills = currentStudent?.skillScores || {
    Listening: 84,
    Vocabulary: 90,
    Grammar: 82,
    Speaking: 86,
    Attendance: studentAttendanceStats.rate,
  };

  const radarData = [
    { skill: 'Listening', score: skills.Listening },
    { skill: 'Vocabulary', score: skills.Vocabulary },
    { skill: 'Grammar', score: skills.Grammar },
    { skill: 'Speaking', score: skills.Speaking },
    { skill: 'Attendance', score: studentAttendanceStats.rate },
  ];

  const barData = [
    { month: 'Sep', score: 71 },
    { month: 'Oct', score: 77 },
    { month: 'Nov', score: 83 },
    { month: 'Dec', score: studentExamAvg },
  ];

  const reviewedExam = data.exams.find((e) => e.id === reviewExamId) || null;

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">{tr.studentPages.examsTitle}</h1>
          <p className={`text-sm text-slate-500 dark:text-slate-400 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Timed exams, monthly attendance calendar, and printable PDF performance reports.'
              : 'الامتحانات الموقوتة، سجل الحضور الشهري، وتقرير الأداء القابل للطباعة PDF'}
          </p>
        </div>

        <div className="inline-flex rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
          {[
            { id: 'exams', label: 'Exams', icon: FileCheck2 },
            { id: 'attendance', label: 'Attendance', icon: CalendarDays },
            { id: 'report', label: 'Monthly Report', icon: FileBarChart2 },
          ].map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  active
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-brand-gold' : ''}`} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. EXAMS TAB */}
      {subTab === 'exams' && (
        <div className="space-y-6">
          {activeExam ? (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-xs font-bold text-brand-primary dark:text-brand-gold uppercase">
                    Active Timed Exam
                  </span>
                  <h2 className="text-xl font-extrabold">{activeExam.title}</h2>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-red-50 dark:bg-red-950/50 text-brand-coral font-mono font-extrabold text-base">
                  <Clock className="w-4 h-4" />
                  {String(Math.floor(examSecondsLeft / 60)).padStart(2, '0')}:
                  {String(examSecondsLeft % 60).padStart(2, '0')}
                </div>
              </div>

              <div className="space-y-4">
                {activeExam.questions.map((q, qIdx) => (
                  <div
                    key={q.id || qIdx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5"
                  >
                    <p className="text-sm font-bold">
                      {qIdx + 1}. {q.prompt}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const selected = examAnswers[qIdx] === oIdx;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              setExamAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                            }
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition ${
                              selected
                                ? 'border-brand-primary bg-blue-50 dark:bg-blue-950/50 text-brand-primary dark:text-white'
                                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setActiveExamId(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={submitCurrentExam}
                  className="px-6 py-3 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white text-sm font-extrabold"
                >
                  Submit Exam & Calculate Score
                </button>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {data.exams.map((exam) => (
                <div
                  key={exam.id}
                  className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-blue-300 text-xs font-bold">
                        Level {exam.level}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          exam.status === 'completed'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {exam.status === 'completed' ? `Score: ${exam.score}%` : 'Available'}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold">{exam.title}</h3>
                    {lang !== 'en' && exam.arabicNote && (
                      <p className="text-xs text-slate-500 font-arabic">{exam.arabicNote}</p>
                    )}
                    <p className="text-xs text-slate-400">
                      {exam.questions.length} Questions • {Math.round((exam.durationSeconds || 300) / 60)} Minutes
                    </p>
                  </div>

                  {exam.status === 'available' ? (
                    <button
                      type="button"
                      onClick={() => startExam(exam)}
                      className="w-full rounded-xl bg-brand-primary hover:bg-brand-navy text-white py-2.5 text-sm font-extrabold transition"
                    >
                      Start Timed Exam
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setReviewExamId(reviewExamId === exam.id ? null : exam.id)
                      }
                      className="w-full rounded-xl border border-brand-primary/40 text-brand-primary dark:text-brand-gold py-2.5 text-sm font-extrabold hover:bg-blue-50/50 dark:hover:bg-slate-800 transition"
                    >
                      {reviewExamId === exam.id ? 'Hide Answer Key' : 'Review Answer Key'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Full Answer Key Review */}
          {reviewedExam && (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold">
                  Answer Key Review — {reviewedExam.title}
                </h3>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                  Final Score: {reviewedExam.score}%
                </span>
              </div>

              <div className="space-y-3">
                {reviewedExam.questions.map((q, idx) => {
                  const chosen = reviewedExam.userAnswers?.[idx];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id || idx}
                      className={`p-4 rounded-2xl border ${
                        isCorrect
                          ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50'
                          : 'bg-red-50/50 dark:bg-red-950/20 border-red-200 dark:border-red-900/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold">
                          {idx + 1}. {q.prompt}
                        </p>
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-brand-coral shrink-0" />
                        )}
                      </div>
                      <p className="text-xs mt-1.5">
                        Your answer:{' '}
                        <span className="font-bold">
                          {chosen !== undefined ? q.options[chosen] : 'No answer'}
                        </span>
                        {!isCorrect && (
                          <>
                            {' '}
                            • Correct answer:{' '}
                            <span className="font-bold text-emerald-700 dark:text-emerald-300">
                              {q.options[q.correctIndex]}
                            </span>
                          </>
                        )}
                      </p>
                      {q.explanation && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                          <span className="font-bold text-slate-700 dark:text-slate-200">Note:</span> {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. ATTENDANCE CALENDAR */}
      {subTab === 'attendance' && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold">December 2026 Attendance</h2>
              <p className={`text-xs text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
                {lang === 'en'
                  ? 'Synced live with your instructor’s attendance sheet'
                  : 'متزامن لحظياً مع كشف حضور الإنستراكتور'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-brand-emerald" /> Present
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-brand-coral" /> Absent
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-brand-gold" /> Late
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-brand-primary" /> Upcoming
              </span>
            </div>
          </div>

          <div dir="ltr" className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-[11px] sm:text-xs font-bold text-slate-400">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div dir="ltr" className="grid grid-cols-7 gap-1 sm:gap-2">
            {/* Empty leading cells for Dec 1, 2026 (Tuesday -> 2 empty cells) */}
            <div />
            <div />
            {decDays.map((cell) => {
              const style =
                cell.status === 'present'
                  ? 'bg-emerald-500 text-white border-emerald-500'
                  : cell.status === 'absent'
                  ? 'bg-brand-coral text-white border-brand-coral'
                  : cell.status === 'late'
                  ? 'bg-brand-gold text-brand-navy border-brand-gold'
                  : cell.status === 'upcoming'
                  ? 'bg-brand-primary text-white border-brand-primary'
                  : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300';

              return (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => setSelectedCalDay(cell)}
                  className={`h-10 sm:h-14 rounded-xl sm:rounded-2xl border flex flex-col items-center justify-center text-xs sm:text-sm font-extrabold transition hover:scale-105 ${style}`}
                >
                  <span>{cell.day}</span>
                  {cell.status && (
                    <span className="text-[9px] uppercase tracking-tight opacity-90 hidden sm:inline">
                      {cell.status}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {selectedCalDay && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-extrabold">{selectedCalDay.iso}</p>
                <p className="text-slate-500">
                  {selectedCalDay.topic || 'No live class scheduled on this date.'}
                </p>
              </div>
              {selectedCalDay.status && (
                <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-bold capitalize">
                  {selectedCalDay.status}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* 3. MONTHLY PROGRESS REPORT */}
      {subTab === 'report' && (
        <div className="space-y-4">
          <div className="no-print flex justify-end">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-5 py-2.5 text-sm font-extrabold shadow"
            >
              <Printer className="w-4 h-4 text-brand-gold" />
              Print / Export PDF
            </button>
          </div>

          <div className="printable-report rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-card space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <EfeLogo size="sm" variant="badge" />
                <div>
                  <h2 className="text-xl font-extrabold">Monthly Executive Progress Report</h2>
                  <p className="text-xs text-slate-500">
                    Student: <span className="font-bold">{currentStudent?.name}</span> • Level{' '}
                    {currentStudent?.level} • December 2026
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                  <Award className="w-3.5 h-3.5" />
                  Overall Standing: Excellent
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Attendance Rate', val: `${studentAttendanceStats.rate}%` },
                { label: 'Avg Exam Score', val: `${studentExamAvg}%` },
                { label: 'Total XP Earned', val: currentStudent?.xp?.toLocaleString() },
                { label: 'Current Streak', val: `${currentStudent?.streak} Days` },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                >
                  <p className="text-xs text-slate-500 font-semibold">{kpi.label}</p>
                  <p className="text-xl font-extrabold text-brand-primary dark:text-brand-gold mt-1">
                    {kpi.val}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                <h3 className="text-sm font-extrabold mb-2">5-Skill Proficiency Radar</h3>
                <div className="h-72 w-full min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#cbd5e1" />
                      <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                      <Radar
                        name={currentStudent?.name}
                        dataKey="score"
                        stroke="#1D35B3"
                        fill="#1D35B3"
                        fillOpacity={0.35}
                      />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                <h3 className="text-sm font-extrabold mb-2">4-Month Assessment Growth (%)</h3>
                <div className="h-72 w-full min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="score" fill="#FBBF24" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand-primary dark:text-brand-gold">
                Instructor Summary Note (Ms. Sarah Nabil)
              </p>
              <p className={`text-sm text-slate-700 dark:text-slate-200 mt-1 leading-relaxed ${lang === 'en' ? '' : 'font-arabic'}`}>
                {lang === 'en'
                  ? 'Omar stays highly consistent with pre-session prep and speaks with greater fluency every week. Next month’s focus is using phrasal verbs more automatically during live conversations.'
                  : 'عمر ملتزم جداً في التحضير قبل الحصص وبيشارك بطلاقة أكبر كل أسبوع. التركيز الشهر الجاي هيكون على استخدام الـ Phrasal Verbs بشكل تلقائي أكتر في المحادثات.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
