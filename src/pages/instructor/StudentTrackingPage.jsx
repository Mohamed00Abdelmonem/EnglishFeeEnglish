import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  FileBarChart2,
  Flame,
  Printer,
  Save,
  Search,
  Send,
  Users,
  X,
} from 'lucide-react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { CURRENT_STUDENT_ID } from '../../data/mockData';
import EfeLogo from '../../components/common/EfeLogo';

export default function StudentTrackingPage() {
  const {
    data,
    studentAttendanceStats,
    studentExamAvg,
    sendEncouragement,
    updateStudentNote,
    lang,
    tr,
  } = useApp();

  const [levelFilter, setLevelFilter] = useState('All');
  const [groupFilter, setGroupFilter] = useState('All');
  const [commitmentFilter, setCommitmentFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');

  const groupMap = useMemo(
    () => Object.fromEntries((data.groups || []).map((g) => [g.id, g])),
    [data.groups]
  );

  // Enrich students with live computed stats for Omar Hassan (stu-1) & consistent defaults for all others
  const enrichedStudents = useMemo(() => {
    const videosTotal = (data.videos || []).length;
    const videosWatchedStu1 = (data.videos || []).filter((v) => v.watched).length;
    const hwTotal = (data.assignments || []).length;
    const hwDoneStu1 = (data.assignments || []).filter((a) => a.status !== 'pending').length;
    const tasksTotal = (data.studyTasks || []).length;
    const tasksDoneStu1 = (data.studyTasks || []).filter((t) => t.status === 'done').length;

    return (data.students || []).map((stu) => {
      const grp = groupMap[stu.groupId];
      if (stu.id === CURRENT_STUDENT_ID) {
        const attRate = studentAttendanceStats.rate;
        const hwPct = hwTotal ? Math.round((hwDoneStu1 / hwTotal) * 100) : 100;
        const vidPct = videosTotal ? Math.round((videosWatchedStu1 / videosTotal) * 100) : 100;
        const tskPct = tasksTotal ? Math.round((tasksDoneStu1 / tasksTotal) * 100) : 100;
        const liveCommitment = Math.round(
          attRate * 0.4 + hwPct * 0.25 + vidPct * 0.2 + tskPct * 0.15
        );
        return {
          ...stu,
          groupName: grp?.name || stu.groupId,
          batch: grp?.batch || 'Batch 14 — Dec 2026',
          attendanceRate: attRate,
          avgScore: studentExamAvg,
          commitmentScore: liveCommitment,
          homeworkDone: hwDoneStu1,
          homeworkTotal: hwTotal,
          videosWatched: videosWatchedStu1,
          videosTotal,
          tasksDone: tasksDoneStu1,
          tasksTotal,
        };
      }

      const attRate = stu.skillScores?.Attendance ?? 85;
      const hwTotalOther = stu.homeworkTotal || 5;
      const hwDoneOther = stu.homeworkDone ?? 3;
      const vidTotalOther = stu.videosTotal || 6;
      const vidDoneOther = stu.videosWatched ?? 3;
      const tskTotalOther = stu.tasksTotal || 5;
      const tskDoneOther = stu.tasksDone ?? 3;
      const commitment =
        stu.commitmentScore ??
        Math.round(
          attRate * 0.4 +
            (hwDoneOther / hwTotalOther) * 25 +
            (vidDoneOther / vidTotalOther) * 20 +
            (tskDoneOther / tskTotalOther) * 15
        );

      return {
        ...stu,
        groupName: grp?.name || stu.groupId,
        batch: grp?.batch || 'Batch 14 — Dec 2026',
        attendanceRate: attRate,
        commitmentScore: commitment,
        homeworkDone: hwDoneOther,
        homeworkTotal: hwTotalOther,
        videosWatched: vidDoneOther,
        videosTotal: vidTotalOther,
        tasksDone: tskDoneOther,
        tasksTotal: tskTotalOther,
      };
    });
  }, [data, groupMap, studentAttendanceStats, studentExamAvg]);

  const filtered = enrichedStudents.filter((s) => {
    const matchLevel = levelFilter === 'All' || s.level === levelFilter;
    const matchGroup = groupFilter === 'All' || s.groupId === groupFilter;
    const matchCommit =
      commitmentFilter === 'All' ||
      (commitmentFilter === 'excellent' && s.commitmentScore >= 85) ||
      (commitmentFilter === 'track' && s.commitmentScore >= 70 && s.commitmentScore < 85) ||
      (commitmentFilter === 'attention' && s.commitmentScore < 70);
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q || s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
    return matchLevel && matchGroup && matchCommit && matchSearch;
  });

  const avgAttendance = filtered.length
    ? Math.round(filtered.reduce((acc, s) => acc + s.attendanceRate, 0) / filtered.length)
    : 0;
  const avgCommitment = filtered.length
    ? Math.round(filtered.reduce((acc, s) => acc + s.commitmentScore, 0) / filtered.length)
    : 0;
  const avgExam = filtered.length
    ? Math.round(filtered.reduce((acc, s) => acc + s.avgScore, 0) / filtered.length)
    : 0;

  const selectedStudent =
    enrichedStudents.find((s) => s.id === selectedStudentId) || null;

  const openReport = (stu) => {
    setSelectedStudentId(stu.id);
    setNoteDraft(stu.instructorNote || '');
  };

  const radarData = selectedStudent
    ? [
        { skill: 'Listening', score: selectedStudent.skillScores?.Listening ?? 80 },
        { skill: 'Vocabulary', score: selectedStudent.skillScores?.Vocabulary ?? 82 },
        { skill: 'Grammar', score: selectedStudent.skillScores?.Grammar ?? 78 },
        { skill: 'Speaking', score: selectedStudent.skillScores?.Speaking ?? 84 },
        { skill: 'Attendance', score: selectedStudent.attendanceRate },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div className="no-print">
        <h1 className="text-2xl font-extrabold flex items-center gap-2">
          <Users className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
          {tr.instructorPages.studentsTitle}
        </h1>
        <p className={`text-sm text-slate-500 dark:text-slate-400 ${lang === 'en' ? '' : 'font-arabic'}`}>
          {lang === 'en'
            ? 'Track every student across all levels and cohorts: attendance rate, commitment, homework, and individual reports.'
            : 'تابع كل طالب في كل ليفيل وكل دفعة: نسبة الحضور، الالتزام، الواجبات، وتقرير شامل لكل طالب'}
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="no-print rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {['All', 'A1', 'A2', 'B1', 'B2', 'C1'].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
                levelFilter === lvl
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {lvl === 'All' ? 'All Levels' : `Level ${lvl}`}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
          >
            <option value="All">All Batches & Groups</option>
            {(data.groups || []).map((g) => (
              <option key={g.id} value={g.id}>
                {g.batch} — {g.name}
              </option>
            ))}
          </select>

          <select
            value={commitmentFilter}
            onChange={(e) => setCommitmentFilter(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
          >
            <option value="All">All Commitment Levels</option>
            <option value="excellent">Excellent Commitment (85%+)</option>
            <option value="track">On Track (70%–84%)</option>
            <option value="attention">Needs Follow-up (&lt;70%)</option>
          </select>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student name or email..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Filtered Cohort Summary KPIs */}
      <div className="no-print grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Students Shown', val: filtered.length },
          { label: 'Avg Attendance', val: `${avgAttendance}%` },
          { label: lang === 'en' ? 'Avg Commitment' : 'متوسط الالتزام', val: `${avgCommitment}%` },
          { label: 'Avg Exam Score', val: `${avgExam}%` },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card"
          >
            <p className="text-xs font-bold text-slate-500">{kpi.label}</p>
            <p className="text-2xl font-extrabold text-brand-primary dark:text-brand-gold mt-1">
              {kpi.val}
            </p>
          </div>
        ))}
      </div>

      {/* Mobile Student Cards (< md) */}
      <div className="no-print md:hidden space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 text-center text-sm text-slate-500">
            No students match these filters.
          </div>
        ) : (
          filtered.map((stu) => (
            <div
              key={stu.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-extrabold text-sm truncate">{stu.name}</p>
                  <p className="text-[11px] text-slate-400 truncate">
                    {stu.batch} • {stu.groupName}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-brand-gold text-[11px] font-extrabold shrink-0">
                  {stu.level}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-[10px] text-slate-500">Attendance</span>
                  <p className="font-extrabold text-brand-emerald">{stu.attendanceRate}%</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-[10px] text-slate-500">Commitment</span>
                  <p className="font-extrabold text-brand-primary dark:text-brand-gold">
                    {stu.commitmentScore}%
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  HW: {stu.homeworkDone}/{stu.homeworkTotal} • Vid: {stu.videosWatched}/{stu.videosTotal}
                </span>
                <span>{stu.avgScore}% avg</span>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => openReport(stu)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-brand-primary text-white text-xs font-extrabold"
                >
                  <FileBarChart2 className="w-3.5 h-3.5 text-brand-gold" />
                  Full Report
                </button>
                <button
                  type="button"
                  onClick={() => sendEncouragement(stu.id)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700"
                  aria-label="Send encouragement"
                >
                  <Send className="w-4 h-4 text-brand-primary dark:text-brand-gold" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop Students Table (md+) */}
      <div className="no-print hidden md:block rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-card">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 uppercase text-[11px] font-bold">
            <tr>
              <th className="px-5 py-3.5">Student</th>
              <th className="px-4 py-3.5">Level & Batch</th>
              <th className="px-4 py-3.5">Attendance %</th>
              <th className="px-4 py-3.5">Commitment %</th>
              <th className="px-4 py-3.5">Homework / Videos</th>
              <th className="px-4 py-3.5">Score & Streak</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-10 text-center text-slate-500">
                  No students match these filters.
                </td>
              </tr>
            ) : (
              filtered.map((stu) => {
                const attCls =
                  stu.attendanceRate >= 85
                    ? 'bg-brand-emerald'
                    : stu.attendanceRate >= 70
                    ? 'bg-brand-gold'
                    : 'bg-brand-coral';
                const comCls =
                  stu.commitmentScore >= 85
                    ? 'bg-brand-primary'
                    : stu.commitmentScore >= 70
                    ? 'bg-brand-gold'
                    : 'bg-brand-coral';

                return (
                  <tr key={stu.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-3.5">
                      <p className="font-extrabold">{stu.name}</p>
                      <p className="text-[11px] text-slate-400">{stu.email}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-brand-gold text-[11px] font-extrabold">
                        {stu.level}
                      </span>
                      <p className="text-[11px] text-slate-500 mt-1">{stu.batch}</p>
                      <p className="text-[10px] text-slate-400">{stu.groupName}</p>
                    </td>
                    <td className="px-4 py-3.5 w-32">
                      <div className="flex justify-between text-xs font-extrabold mb-1">
                        <span>{stu.attendanceRate}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${attCls}`}
                          style={{ width: `${stu.attendanceRate}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3.5 w-32">
                      <div className="flex justify-between text-xs font-extrabold mb-1">
                        <span>{stu.commitmentScore}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${comCls}`}
                          style={{ width: `${stu.commitmentScore}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-semibold">
                      <p>HW: {stu.homeworkDone}/{stu.homeworkTotal}</p>
                      <p className="text-slate-400">
                        Vid: {stu.videosWatched}/{stu.videosTotal} • Tsk: {stu.tasksDone}/{stu.tasksTotal}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-bold">
                      <p>{stu.avgScore}% avg</p>
                      <p className="text-amber-600 dark:text-brand-gold inline-flex items-center gap-1">
                        <Flame className="w-3 h-3" /> {stu.streak}d
                      </p>
                    </td>
                    <td className="px-5 py-3.5 text-right space-x-1.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openReport(stu)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-brand-primary hover:bg-brand-navy text-white text-xs font-bold"
                      >
                        <FileBarChart2 className="w-3.5 h-3.5 text-brand-gold" />
                        Full Report
                      </button>
                      <button
                        type="button"
                        onClick={() => sendEncouragement(stu.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-brand-primary text-xs font-bold"
                        title="Send encouragement notification"
                      >
                        <Send className="w-3.5 h-3.5 text-brand-primary dark:text-brand-gold" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Individual Student Full Report Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="no-print fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setSelectedStudentId(null)}
          />
          <div className="printable-report relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <EfeLogo size="sm" variant="badge" />
                <div>
                  <h2 className="text-xl font-extrabold">{selectedStudent.name}</h2>
                  <p className="text-xs text-slate-500">
                    Level {selectedStudent.level} • {selectedStudent.batch} • {selectedStudent.groupName}
                  </p>
                </div>
              </div>

              <div className="no-print flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-primary text-white px-3.5 py-2 text-xs font-bold"
                >
                  <Printer className="w-3.5 h-3.5 text-brand-gold" />
                  Print PDF
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedStudentId(null)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 4 Report KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Attendance Rate', val: `${selectedStudent.attendanceRate}%` },
                { label: lang === 'en' ? 'Commitment' : 'الالتزام', val: `${selectedStudent.commitmentScore}%` },
                {
                  label: 'Homework Done',
                  val: `${selectedStudent.homeworkDone}/${selectedStudent.homeworkTotal}`,
                },
                { label: 'Exam Average', val: `${selectedStudent.avgScore}%` },
              ].map((k) => (
                <div
                  key={k.label}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                >
                  <p className="text-[11px] font-semibold text-slate-500">{k.label}</p>
                  <p className="text-xl font-extrabold text-brand-primary dark:text-brand-gold mt-1">
                    {k.val}
                  </p>
                </div>
              ))}
            </div>

            {/* Skill Radar & Commitment Breakdown */}
            <div className="grid md:grid-cols-2 gap-5 items-center">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                  Skill Proficiency Radar
                </h3>
                <div className="h-64 w-full min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#cbd5e1" />
                      <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11 }} />
                      <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9 }} />
                      <Radar
                        name={selectedStudent.name}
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

              <div className="space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Commitment Breakdown
                </h3>
                {[
                  { label: 'Class Attendance', pct: selectedStudent.attendanceRate },
                  {
                    label: 'Homework Completion',
                    pct: Math.round(
                      (selectedStudent.homeworkDone / selectedStudent.homeworkTotal) * 100
                    ),
                  },
                  {
                    label: 'Videos Watched',
                    pct: Math.round(
                      (selectedStudent.videosWatched / selectedStudent.videosTotal) * 100
                    ),
                  },
                  {
                    label: 'Study Tasks Done',
                    pct: Math.round(
                      (selectedStudent.tasksDone / selectedStudent.tasksTotal) * 100
                    ),
                  },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{bar.label}</span>
                      <span>{bar.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-primary"
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                  </div>
                ))}

                <div className="pt-2 flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <Award className="w-4 h-4 text-brand-gold" />
                  <span>
                    {selectedStudent.commitmentScore >= 85
                      ? 'Excellent commitment — ready for next CEFR milestone'
                      : selectedStudent.commitmentScore >= 70
                      ? 'Steady progress — encourage completing pending videos/tasks'
                      : 'Needs close follow-up on attendance & homework'}
                  </span>
                </div>
              </div>
            </div>

            {/* Editable Instructor Follow-up Note */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="block text-xs font-extrabold text-slate-500">
                Instructor Follow-up Note
              </label>
              <textarea
                rows={2}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Write observations about attendance, pronunciation, or commitment..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm"
              />
              <div className="no-print flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => updateStudentNote(selectedStudent.id, noteDraft)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-emerald hover:bg-emerald-600 text-white px-4 py-2 text-xs font-extrabold"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Note
                </button>
                <button
                  type="button"
                  onClick={() =>
                    sendEncouragement(
                      selectedStudent.id,
                      `Progress Update from Ms. Sarah: Your attendance is ${selectedStudent.attendanceRate}% and commitment is ${selectedStudent.commitmentScore}%. ${noteDraft || 'Keep up the great effort!'}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gold hover:bg-amber-300 text-brand-navy px-4 py-2 text-xs font-extrabold"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Send Report Summary to Student
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
