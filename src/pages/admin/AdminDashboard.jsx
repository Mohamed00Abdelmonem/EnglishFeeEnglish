import React, { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Layers,
  ListChecks,
  Megaphone,
  PlayCircle,
  Plus,
  Printer,
  Search,
  Settings2,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { PageTransition } from '../../components/common/MotionPrimitives';
import DashboardShell from '../../components/layout/DashboardShell';

const SYSTEM_TOGGLES = [
  {
    key: 'registrationOpen',
    title: 'Student Registration & Enrollment',
    desc: 'Allow new students to enroll via Landing Page or Placement Test.',
  },
  {
    key: 'placementTestEnabled',
    title: '2-Minute Free Placement Test',
    desc: 'Show interactive CEFR placement modal on the public Landing Page.',
  },
  {
    key: 'instructorPublishingEnabled',
    title: 'Instructor Content Publishing',
    desc: 'Allow instructors to publish new videos, homework, tasks, and exams.',
  },
  {
    key: 'gamesLeaderboardEnabled',
    title: 'Games Arena & Group Leaderboard',
    desc: 'Enable XP rewards and live student ranking in Games Arena.',
  },
  {
    key: 'voiceNotesEnabled',
    title: 'Speaking Voice Note Recorder',
    desc: 'Allow students to record and submit audio homework responses.',
  },
];

export default function AdminDashboard() {
  const {
    data,
    adminTab,
    setAdminTab,
    addStudent,
    updateStudent,
    deleteStudent,
    addInstructor,
    updateInstructor,
    deleteInstructor,
    addGroup,
    updateGroup,
    deleteGroup,
    deleteVideo,
    deleteAssignment,
    deleteStudyTask,
    togglePlatformSetting,
    postAnnouncement,
    deleteAnnouncement,
    lang,
    tr,
  } = useApp();

  // Filters & Forms
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('All');

  const [newStuName, setNewStuName] = useState('');
  const [newStuEmail, setNewStuEmail] = useState('');
  const [newStuLevel, setNewStuLevel] = useState('B1');
  const [newStuGroup, setNewStuGroup] = useState(data.groups[0]?.id || 'grp-b1-eve');

  const [newInstName, setNewInstName] = useState('');
  const [newInstEmail, setNewInstEmail] = useState('');
  const [newInstSpec, setNewInstSpec] = useState('');

  const [grpName, setGrpName] = useState('');
  const [grpBatch, setGrpBatch] = useState('Batch 15 — Jan 2027');
  const [grpLevel, setGrpLevel] = useState('B1');
  const [grpSchedule, setGrpSchedule] = useState('Mon & Thu • 8:00 PM Cairo');
  const [grpInst, setGrpInst] = useState(data.instructors[0]?.id || 'inst-1');
  const [grpCap, setGrpCap] = useState(12);

  const [annTitle, setAnnTitle] = useState('');
  const [annMsg, setAnnMsg] = useState('');
  const [annAudience, setAnnAudience] = useState('All Users');

  const navItems = [
    { id: 'kpis', label: tr.adminNav.kpis, shortLabel: tr.adminNav.kpisShort, icon: BarChart3 },
    { id: 'groups', label: tr.adminNav.groups, shortLabel: tr.adminNav.groupsShort, icon: Layers },
    { id: 'users', label: tr.adminNav.users, shortLabel: tr.adminNav.usersShort, icon: Users },
    { id: 'oversight', label: tr.adminNav.oversight, shortLabel: tr.adminNav.oversightShort, icon: Settings2 },
    {
      id: 'announcements',
      label: tr.adminNav.announcements,
      shortLabel: tr.adminNav.announcementsShort,
      icon: Megaphone,
      badge: data.announcements.length,
    },
  ];

  // Live Platform Aggregates
  const students = data.students || [];
  const instructors = data.instructors || [];
  const groups = data.groups || [];
  const videos = data.videos || [];
  const assignments = data.assignments || [];
  const studyTasks = data.studyTasks || [];
  const exams = data.exams || [];

  const totalStudents = students.length;
  const activeInstructorsCount = instructors.filter((i) => i.status !== 'paused').length;
  const overallAttendance = Math.round(
    students.reduce((acc, s) => acc + (s.skillScores?.Attendance ?? 85), 0) /
      Math.max(1, totalStudents)
  );
  const avgCommitment = Math.round(
    students.reduce((acc, s) => acc + (s.commitmentScore ?? 82), 0) /
      Math.max(1, totalStudents)
  );
  const totalContentCount =
    videos.length + assignments.length + studyTasks.length + exams.length;

  const flaggedStudents = students.filter(
    (s) => (s.skillScores?.Attendance ?? 100) < 75 || (s.commitmentScore ?? 100) < 70
  );

  const levelDistribution = ['A1', 'A2', 'B1', 'B2', 'C1'].map((lvl) => ({
    level: lvl,
    students: students.filter((s) => s.level === lvl).length,
  }));

  const instructorMap = useMemo(
    () => Object.fromEntries(instructors.map((i) => [i.id, i])),
    [instructors]
  );

  const filteredStudents = students.filter((s) => {
    const matchLvl = levelFilter === 'All' || s.level === levelFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q || s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
    return matchLvl && matchSearch;
  });

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStuName.trim()) return;
    addStudent({
      name: newStuName.trim(),
      email:
        newStuEmail.trim() ||
        `${newStuName.trim().toLowerCase().replace(/\s+/g, '.')}@efe.edu.eg`,
      level: newStuLevel,
      groupId: newStuGroup,
    });
    setNewStuName('');
    setNewStuEmail('');
  };

  const handleAddInstructor = (e) => {
    e.preventDefault();
    if (!newInstName.trim()) return;
    addInstructor({
      name: newInstName.trim(),
      email: newInstEmail.trim() || 'coach@efe.edu.eg',
      specialty: newInstSpec.trim() || 'Speaking & Fluency',
    });
    setNewInstName('');
    setNewInstEmail('');
    setNewInstSpec('');
  };

  const handleAddGroup = (e) => {
    e.preventDefault();
    if (!grpName.trim()) return;
    addGroup({
      name: grpName.trim(),
      batch: grpBatch.trim() || 'Batch 15 — Jan 2027',
      level: grpLevel,
      schedule: grpSchedule.trim() || 'Sun & Wed • 8:00 PM Cairo',
      instructorId: grpInst,
      capacity: Number(grpCap) || 12,
    });
    setGrpName('');
  };

  const handlePostAnnouncement = (e) => {
    e.preventDefault();
    if (!annTitle.trim() || !annMsg.trim()) return;
    postAnnouncement({
      title: `[${annAudience}] ${annTitle.trim()}`,
      message: annMsg.trim(),
      type: 'info',
    });
    setAnnTitle('');
    setAnnMsg('');
  };

  return (
    <DashboardShell
      roleLabel={tr.adminNav.roleLabel}
      roleSubtitle={tr.adminNav.roleSubtitle}
      navItems={navItems}
      activeTab={adminTab}
      onTabChange={setAdminTab}
    >
      <AnimatePresence mode="wait">
        <PageTransition key={adminTab}>
          {/* 1. EXECUTIVE OVERVIEW */}
      {adminTab === 'kpis' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
                {tr.adminPages.kpisTitle}
              </h1>
              <p className={`text-sm text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
                {lang === 'en'
                  ? 'Full platform overview: learners, instructors, batches, commitment, and content volume.'
                  : 'رؤية شاملة للمنصة بالكامل: الطلاب، المدرسين، الدفعات، الالتزام، وحجم المحتوى'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-4 py-2.5 text-xs font-extrabold shadow"
            >
              <Printer className="w-4 h-4 text-brand-gold" />
              Print Executive Summary
            </button>
          </div>

          {/* 6 Bird's-Eye KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
            {[
              { label: 'Total Students', value: totalStudents, icon: GraduationCap, cls: 'text-brand-primary bg-blue-50 dark:bg-blue-950/60 dark:text-blue-300' },
              { label: 'Active Instructors', value: `${activeInstructorsCount}/${instructors.length}`, icon: UserCheck, cls: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300' },
              { label: 'Batches & Groups', value: groups.length, icon: Layers, cls: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-300' },
              { label: 'Overall Attendance', value: `${overallAttendance}%`, icon: CheckCircle2, cls: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300' },
              { label: 'Avg Commitment', value: `${avgCommitment}%`, icon: BarChart3, cls: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-brand-gold' },
              { label: 'Published Content', value: totalContentCount, icon: BookOpen, cls: 'text-brand-primary bg-blue-50 dark:bg-blue-950/60 dark:text-blue-300' },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-slate-500">{card.label}</span>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${card.cls}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl font-extrabold mt-2">{card.value}</p>
                </div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card">
              <h2 className="text-base font-extrabold mb-3">
                Weekly Attendance & Completion Trend (%)
              </h2>
              <div className="h-72 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.monthlyTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                    <YAxis domain={[50, 100]} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="attendance"
                      stroke="#1D35B3"
                      fill="#1D35B3"
                      fillOpacity={0.2}
                      name="Attendance %"
                    />
                    <Area
                      type="monotone"
                      dataKey="completion"
                      stroke="#10B981"
                      fill="#10B981"
                      fillOpacity={0.2}
                      name="Completion %"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card">
              <h2 className="text-base font-extrabold mb-3">
                Students Across All CEFR Levels (A1–C1)
              </h2>
              <div className="h-72 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={levelDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="level" tick={{ fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="students" fill="#FBBF24" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Instructor Workload & Performance + Flagged Students */}
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="min-w-0 lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 shadow-card space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-extrabold">Instructors Oversight Snapshot</h2>
                <button
                  type="button"
                  onClick={() => setAdminTab('users')}
                  className="text-xs font-bold text-brand-primary dark:text-brand-gold hover:underline"
                >
                  Manage Instructors →
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-xs">
                  <thead className="text-slate-400 uppercase border-b border-slate-100 dark:border-slate-800">
                    <tr>
                      <th className="py-2.5">Instructor</th>
                      <th className="py-2.5">Groups</th>
                      <th className="py-2.5">Students</th>
                      <th className="py-2.5">Avg Attendance</th>
                      <th className="py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {instructors.map((inst) => {
                      const instGroups = groups.filter((g) => g.instructorId === inst.id);
                      const instStudents = students.filter((s) =>
                        instGroups.some((g) => g.id === s.groupId)
                      );
                      const avgAtt = instStudents.length
                        ? Math.round(
                            instStudents.reduce(
                              (acc, s) => acc + (s.skillScores?.Attendance ?? 85),
                              0
                            ) / instStudents.length
                          )
                        : 100;
                      const paused = inst.status === 'paused';
                      return (
                        <tr key={inst.id}>
                          <td className="py-3">
                            <p className="font-bold">{inst.name}</p>
                            <p className="text-[11px] text-slate-400">{inst.specialty}</p>
                          </td>
                          <td className="py-3 font-bold">{instGroups.length}</td>
                          <td className="py-3 font-bold">{instStudents.length}</td>
                          <td className="py-3 font-bold">{avgAtt}%</td>
                          <td className="py-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                                paused
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-emerald-100 text-emerald-700'
                              }`}
                            >
                              {paused ? 'Paused' : 'Active'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 shadow-card space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-extrabold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-brand-coral" />
                  Platform Risk Watch ({flaggedStudents.length})
                </h2>
                <span className="text-[11px] text-slate-400">Attendance &lt;75% or Commit &lt;70%</span>
              </div>
              <div className="space-y-2.5 max-h-64 overflow-y-auto">
                {flaggedStudents.map((stu) => (
                  <div
                    key={stu.id}
                    className="p-3 rounded-2xl bg-red-50/60 dark:bg-red-950/20 border border-red-200/70 dark:border-red-900/50 flex items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <p className="font-extrabold">{stu.name}</p>
                      <p className="text-[11px] text-slate-500">
                        Level {stu.level} • Att: {stu.skillScores?.Attendance ?? 0}% • Commit:{' '}
                        {stu.commitmentScore ?? 0}%
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold">
                      Flagged
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. BATCHES & GROUPS */}
      {adminTab === 'groups' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-extrabold flex items-center gap-2">
              <Layers className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
              {tr.adminPages.groupsTitle}
            </h1>
            <p className="text-sm text-slate-500">
              Create cohorts, monitor capacity & health, and reassign instructors across batches.
            </p>
          </div>

          <form
            onSubmit={handleAddGroup}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card grid sm:grid-cols-2 lg:grid-cols-6 gap-3"
          >
            <input
              type="text"
              required
              value={grpName}
              onChange={(e) => setGrpName(e.target.value)}
              placeholder="Group name (e.g. B1-Weekend)"
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
            />
            <input
              type="text"
              value={grpBatch}
              onChange={(e) => setGrpBatch(e.target.value)}
              placeholder="Batch (e.g. Batch 15)"
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
            />
            <select
              value={grpLevel}
              onChange={(e) => setGrpLevel(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
            >
              {['A1', 'A2', 'B1', 'B2', 'C1'].map((l) => (
                <option key={l} value={l}>
                  Level {l}
                </option>
              ))}
            </select>
            <select
              value={grpInst}
              onChange={(e) => setGrpInst(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
            >
              {instructors.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={grpSchedule}
              onChange={(e) => setGrpSchedule(e.target.value)}
              placeholder="Schedule"
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-primary hover:bg-brand-navy text-white px-4 py-2 text-xs font-extrabold"
            >
              <Plus className="w-4 h-4 text-brand-gold" />
              Create Batch
            </button>
          </form>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {groups.map((grp) => {
              const enrolled = students.filter((s) => s.groupId === grp.id);
              const capPct = Math.min(
                100,
                Math.round((enrolled.length / Math.max(1, grp.capacity || 12)) * 100)
              );
              const avgAtt = enrolled.length
                ? Math.round(
                    enrolled.reduce((acc, s) => acc + (s.skillScores?.Attendance ?? 85), 0) /
                      enrolled.length
                  )
                : 100;
              const avgCom = enrolled.length
                ? Math.round(
                    enrolled.reduce((acc, s) => acc + (s.commitmentScore ?? 82), 0) /
                      enrolled.length
                  )
                : 100;

              return (
                <div
                  key={grp.id}
                  className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card space-y-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-brand-primary text-white text-[11px] font-extrabold">
                          {grp.level}
                        </span>
                        <span className="text-[11px] font-bold text-slate-500">{grp.batch}</span>
                      </div>
                      <h3 className="text-base font-extrabold mt-1.5">{grp.name}</h3>
                      <p className="text-xs text-slate-500">{grp.schedule}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteGroup(grp.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-brand-coral"
                      aria-label={`Delete ${grp.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span>Enrolled</span>
                      <span>
                        {enrolled.length}/{grp.capacity || 12}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-primary"
                        style={{ width: `${capPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center text-xs">
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <p className="text-[10px] text-slate-500">Attendance</p>
                      <p className="font-extrabold text-emerald-600">{avgAtt}%</p>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <p className="text-[10px] text-slate-500">Commitment</p>
                      <p className="font-extrabold text-brand-primary dark:text-brand-gold">
                        {avgCom}%
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                      Assigned Instructor
                    </label>
                    <select
                      value={grp.instructorId}
                      onChange={(e) =>
                        updateGroup(grp.id, { instructorId: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
                    >
                      {instructors.map((i) => (
                        <option key={i.id} value={i.id}>
                          {i.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. USERS & ROLES */}
      {adminTab === 'users' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold">{tr.adminPages.usersTitle}</h1>
              <p className="text-sm text-slate-500">
                Enroll or suspend students, change levels/batches, and manage instructors.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold"
              >
                <option value="All">All Levels</option>
                {['A1', 'A2', 'B1', 'B2', 'C1'].map((l) => (
                  <option key={l} value={l}>
                    Level {l}
                  </option>
                ))}
              </select>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search students..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                />
              </div>
            </div>
          </div>

          {/* Add Student Form */}
          <form
            onSubmit={handleAddStudent}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card grid sm:grid-cols-2 lg:grid-cols-5 gap-3"
          >
            <input
              type="text"
              required
              value={newStuName}
              onChange={(e) => setNewStuName(e.target.value)}
              placeholder="Student full name"
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
            />
            <input
              type="email"
              value={newStuEmail}
              onChange={(e) => setNewStuEmail(e.target.value)}
              placeholder="Email (optional)"
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
            />
            <select
              value={newStuLevel}
              onChange={(e) => setNewStuLevel(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
            >
              {['A1', 'A2', 'B1', 'B2', 'C1'].map((l) => (
                <option key={l} value={l}>
                  Level {l}
                </option>
              ))}
            </select>
            <select
              value={newStuGroup}
              onChange={(e) => setNewStuGroup(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
            >
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-primary hover:bg-brand-navy text-white px-4 py-2 text-xs font-extrabold"
            >
              <Plus className="w-4 h-4 text-brand-gold" />
              Add Student
            </button>
          </form>

          {/* Mobile Student Cards (< md) */}
          <div className="md:hidden space-y-3">
            {filteredStudents.map((stu) => {
              const isSuspended = stu.status === 'suspended';
              return (
                <div
                  key={stu.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-extrabold text-sm truncate">{stu.name}</p>
                      <p className="text-xs text-slate-400 truncate">{stu.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateStudent(stu.id, {
                          status: isSuspended ? 'active' : 'suspended',
                        })
                      }
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 ${
                        isSuspended ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {isSuspended ? 'Suspended' : 'Active'}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={stu.level}
                      onChange={(e) => updateStudent(stu.id, { level: e.target.value })}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2 text-xs font-bold"
                    >
                      {['A1', 'A2', 'B1', 'B2', 'C1'].map((l) => (
                        <option key={l} value={l}>
                          Level {l}
                        </option>
                      ))}
                    </select>
                    <select
                      value={stu.groupId}
                      onChange={(e) => updateStudent(stu.id, { groupId: e.target.value })}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2 text-xs font-semibold"
                    >
                      {groups.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <span className="font-bold text-slate-500">
                      {stu.xp} XP • {stu.avgScore}%
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteStudent(stu.id)}
                      className="inline-flex items-center gap-1 text-brand-coral font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Students Table (md+) */}
          <div className="hidden md:block rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-card">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 uppercase text-[11px] font-bold">
                <tr>
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-4 py-3.5">Level</th>
                  <th className="px-4 py-3.5">Assigned Group</th>
                  <th className="px-4 py-3.5">Access</th>
                  <th className="px-4 py-3.5">XP / Avg</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredStudents.map((stu) => {
                  const isSuspended = stu.status === 'suspended';
                  return (
                    <tr key={stu.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="px-5 py-3.5">
                        <p className="font-bold">{stu.name}</p>
                        <p className="text-xs text-slate-400">{stu.email}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={stu.level}
                          onChange={(e) => updateStudent(stu.id, { level: e.target.value })}
                          className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs font-bold"
                        >
                          {['A1', 'A2', 'B1', 'B2', 'C1'].map((l) => (
                            <option key={l} value={l}>
                              {l}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={stu.groupId}
                          onChange={(e) => updateStudent(stu.id, { groupId: e.target.value })}
                          className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs font-semibold"
                        >
                          {groups.map((g) => (
                            <option key={g.id} value={g.id}>
                              {g.name}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateStudent(stu.id, {
                              status: isSuspended ? 'active' : 'suspended',
                            })
                          }
                          className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                            isSuspended
                              ? 'bg-red-100 text-red-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {isSuspended ? 'Suspended' : 'Active'}
                        </button>
                      </td>
                      <td className="px-4 py-3.5 font-bold text-xs">
                        {stu.xp} XP • {stu.avgScore}%
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => deleteStudent(stu.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-brand-coral"
                          aria-label={`Delete ${stu.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Instructors Management */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4">
            <h2 className="text-lg font-extrabold">Instructors ({instructors.length})</h2>
            <form onSubmit={handleAddInstructor} className="grid sm:grid-cols-4 gap-2.5">
              <input
                type="text"
                required
                value={newInstName}
                onChange={(e) => setNewInstName(e.target.value)}
                placeholder="Instructor name"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
              />
              <input
                type="email"
                value={newInstEmail}
                onChange={(e) => setNewInstEmail(e.target.value)}
                placeholder="Email"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={newInstSpec}
                onChange={(e) => setNewInstSpec(e.target.value)}
                placeholder="Specialty"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-brand-gold hover:bg-amber-300 text-brand-navy px-4 py-2 text-xs font-extrabold"
              >
                <Plus className="w-4 h-4" />
                Add Instructor
              </button>
            </form>

            <div className="grid sm:grid-cols-3 gap-3">
              {instructors.map((inst) => {
                const paused = inst.status === 'paused';
                const assignedCount = groups.filter((g) => g.instructorId === inst.id).length;
                return (
                  <div
                    key={inst.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-extrabold">{inst.name}</p>
                        <button
                          type="button"
                          onClick={() => deleteInstructor(inst.id)}
                          className="text-slate-400 hover:text-brand-coral"
                          aria-label={`Remove ${inst.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{inst.specialty}</p>
                      <p className="text-[11px] font-bold text-brand-primary dark:text-brand-gold pt-1">
                        ★ {inst.rating} • {assignedCount} Groups
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateInstructor(inst.id, {
                          status: paused ? 'active' : 'paused',
                        })
                      }
                      className={`w-full py-1.5 rounded-xl text-xs font-extrabold ${
                        paused
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {paused ? 'Paused (Click to Activate)' : 'Active'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 4. CONTENT RADAR & SYSTEM CONTROLS */}
      {adminTab === 'oversight' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-extrabold flex items-center gap-2">
              <Settings2 className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
              {tr.adminPages.oversightTitle}
            </h1>
            <p className={`text-sm text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
              {lang === 'en'
                ? 'Overview of all published platform content plus system-wide feature & access controls.'
                : 'نظرة عامة على كل المحتوى المنشور في المنصة + التحكم في صلاحيات ومميزات السيستم'}
            </p>
          </div>

          {/* Content Volume Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Lesson Videos', count: videos.length, icon: PlayCircle },
              { label: 'Homework Items', count: assignments.length, icon: ClipboardList },
              { label: 'Study Tasks', count: studyTasks.length, icon: ListChecks },
              { label: 'Timed Exams', count: exams.length, icon: CheckCircle2 },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.label}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-500">{c.label}</p>
                    <p className="text-2xl font-extrabold mt-1">{c.count}</p>
                  </div>
                  <Icon className="w-7 h-7 text-brand-primary dark:text-brand-gold" />
                </div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Global System Feature Switches */}
            <div className="min-w-0 lg:col-span-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 shadow-card space-y-4">
              <h2 className="text-base font-extrabold">Global Platform Controls</h2>
              <div className="space-y-3">
                {SYSTEM_TOGGLES.map((item) => {
                  const enabled = data.platformSettings?.[item.key] ?? true;
                  return (
                    <div
                      key={item.key}
                      className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-xs sm:text-sm font-extrabold">{item.title}</p>
                        <p className="text-[11px] text-slate-500">{item.desc}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => togglePlatformSetting(item.key)}
                        className={`w-12 h-6 rounded-full transition p-0.5 shrink-0 ${
                          enabled ? 'bg-brand-emerald' : 'bg-slate-300 dark:bg-slate-600'
                        }`}
                        aria-label={`Toggle ${item.title}`}
                      >
                        <span
                          className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                            enabled ? 'translate-x-6' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* High-Level Content Moderation Radar */}
            <div className="min-w-0 lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 shadow-card space-y-4">
              <h2 className="text-base font-extrabold">Published Content Moderation Feed</h2>
              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                {videos.map((v) => (
                  <div
                    key={v.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="px-2 py-0.5 rounded-md bg-blue-100 text-brand-primary font-bold text-[10px] mr-2">
                        VIDEO
                      </span>
                      <span className="font-bold">{v.title}</span>
                      <span className="text-slate-400 ml-2">({v.instructor || 'Coach'})</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteVideo(v.id)}
                      className="text-slate-400 hover:text-brand-coral shrink-0"
                      title="Remove video"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {assignments.map((a) => (
                  <div
                    key={a.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 font-bold text-[10px] mr-2 uppercase">
                        HW • {a.type}
                      </span>
                      <span className="font-bold">{a.title}</span>
                      <span className="text-slate-400 ml-2">Due {a.dueDate}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteAssignment(a.id)}
                      className="text-slate-400 hover:text-brand-coral shrink-0"
                      title="Remove homework"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {studyTasks.map((t) => (
                  <div
                    key={t.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 font-bold text-[10px] mr-2">
                        TASK
                      </span>
                      <span className="font-bold">{t.title}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteStudyTask(t.id)}
                      className="text-slate-400 hover:text-brand-coral shrink-0"
                      title="Remove task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. GLOBAL ANNOUNCEMENTS */}
      {adminTab === 'announcements' && (
        <div className="space-y-6 max-w-3xl">
          <div>
            <h1 className="text-2xl font-extrabold flex items-center gap-2">
              <Megaphone className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
              {tr.adminPages.announcementsTitle}
            </h1>
            <p className="text-sm text-slate-500">
              Announcements published here broadcast immediately across Student & Instructor dashboards.
            </p>
          </div>

          <form
            onSubmit={handlePostAnnouncement}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4"
          >
            <div className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder="Announcement title"
                className="sm:col-span-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-sm font-bold"
              />
              <select
                value={annAudience}
                onChange={(e) => setAnnAudience(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-xs font-bold"
              >
                <option value="All Users">All Users</option>
                <option value="Students">Students Only</option>
                <option value="Instructors">Instructors Only</option>
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={annMsg}
              onChange={(e) => setAnnMsg(e.target.value)}
              placeholder="Write your announcement message in English or Arabic..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-5 py-2.5 text-sm font-extrabold"
            >
              <Megaphone className="w-4 h-4 text-brand-gold" />
              Broadcast Announcement
            </button>
          </form>

          <div className="space-y-3">
            {data.announcements.map((ann) => (
              <div
                key={ann.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-extrabold">{ann.title}</p>
                  <p className={`text-xs text-slate-600 dark:text-slate-300 mt-1 ${lang === 'en' ? '' : 'font-arabic'}`}>
                    {lang === 'en' ? (ann.messageEn || ann.message) : ann.message}
                  </p>
                  <span className="text-[10px] text-slate-400 mt-1 block">{ann.createdAt}</span>
                </div>
                <button
                  type="button"
                  onClick={() => deleteAnnouncement(ann.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-brand-coral"
                  aria-label="Delete announcement"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
        </PageTransition>
      </AnimatePresence>
    </DashboardShell>
  );
}
