import React, { useState } from 'react';
import { CalendarCheck2, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AttendanceSheet() {
  const { data, setStudentAttendance, showToast, tr } = useApp();

  const sessions = data.attendanceSessions || [];
  const [selectedGroupId, setSelectedGroupId] = useState('grp-b1-eve');
  const [selectedDate, setSelectedDate] = useState(
    sessions[sessions.length - 1]?.date || '2026-12-13'
  );

  const groupStudents = data.students.filter((s) => s.groupId === selectedGroupId);
  const activeSession = sessions.find((s) => s.date === selectedDate);

  const handleToggle = (studentId, status) => {
    setStudentAttendance(
      selectedDate,
      studentId,
      status,
      activeSession?.topic || 'Live Speaking Session'
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <CalendarCheck2 className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
            {tr.instructorPages.attendanceTitle}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Toggling Present / Absent / Late syncs directly with the Student Attendance Calendar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedGroupId}
            onChange={(e) => setSelectedGroupId(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold"
          >
            {(data.groups || []).map((g) => (
              <option key={g.id} value={g.id}>
                {g.level} • {g.batch} — {g.name}
              </option>
            ))}
          </select>

          <select
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-bold"
          >
            {sessions.map((s) => (
              <option key={s.date} value={s.date}>
                {s.date} — {s.topic}
              </option>
            ))}
            <option value="2026-12-16">2026-12-16 — Upcoming Session #14</option>
          </select>

          <button
            type="button"
            onClick={() => showToast('Attendance saved & synced with student calendars!', 'success')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-primary hover:bg-brand-navy text-white px-4 py-2 text-xs font-extrabold"
          >
            <Check className="w-4 h-4 text-brand-gold" />
            Save Sheet
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-card">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {groupStudents.map((stu) => {
            const currentStatus = activeSession?.records?.[stu.id] || 'present';
            return (
              <div
                key={stu.id}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-extrabold">{stu.name}</p>
                  <p className="text-xs text-slate-500">
                    {stu.email} • Level {stu.level}
                  </p>
                </div>

                <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 gap-1 self-start sm:self-auto">
                  {[
                    { id: 'present', label: 'Present', activeCls: 'bg-brand-emerald text-white' },
                    { id: 'late', label: 'Late', activeCls: 'bg-brand-gold text-brand-navy' },
                    { id: 'absent', label: 'Absent', activeCls: 'bg-brand-coral text-white' },
                  ].map((opt) => {
                    const active = currentStatus === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleToggle(stu.id, opt.id)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition ${
                          active
                            ? `${opt.activeCls} shadow-xs`
                            : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
