import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  ListChecks,
  Plus,
  Trash2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { playCorrectSound } from '../../utils/sound';

const CATEGORIES = ['All', 'Speaking Mission', 'Listening Task', 'Vocabulary Goal', 'Daily Habit'];
const PRIORITY_BADGE = {
  high: 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300',
  medium: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  low: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
};

export default function TasksPage() {
  const {
    data,
    setTaskStatus,
    toggleTaskSubtask,
    addStudyTask,
    deleteStudyTask,
    setStudentTab,
    soundMuted,
    lang,
    tr,
  } = useApp();

  const tasks = data.studyTasks || [];
  const [statusFilter, setStatusFilter] = useState('all'); // all | todo | in-progress | done
  const [catFilter, setCatFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Daily Habit');
  const [priority, setPriority] = useState('medium');
  const [dueLabel, setDueLabel] = useState('Tomorrow');

  const doneCount = tasks.filter((t) => t.status === 'done').length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  const filtered = tasks.filter((t) => {
    const matchStatus = statusFilter === 'all' || t.status === statusFilter;
    const matchCat = catFilter === 'All' || t.category === catFilter;
    return matchStatus && matchCat;
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addStudyTask(
      {
        title: title.trim(),
        category,
        priority,
        dueLabel: dueLabel.trim() || 'This Week',
      },
      false
    );
    setTitle('');
    setShowForm(false);
  };

  const handleStatusChange = (taskId, nextStatus) => {
    if (nextStatus === 'done') {
      playCorrectSound(soundMuted);
    }
    setTaskStatus(taskId, nextStatus);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <ListChecks className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
            {tr.studentPages.tasksTitle}
          </h1>
          <p className={`text-sm text-slate-500 dark:text-slate-400 mt-0.5 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Practical daily and weekly missions to practice English step-by-step and earn XP.'
              : 'مهام عملية يومية وأسبوعية بتساعدك تمارس انجلش خطوة بخطوة وتجمع نقط XP'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs font-extrabold">
            Completed: {doneCount}/{tasks.length} ({pct}%)
          </div>
          <button
            type="button"
            onClick={() => setShowForm((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-4 py-2.5 text-xs font-extrabold shadow"
          >
            <Plus className="w-4 h-4 text-brand-gold" />
            Add Personal Task
          </button>
        </div>
      </div>

      {/* Add Personal Task Form */}
      {showForm && (
        <form
          onSubmit={handleCreate}
          className="rounded-3xl bg-white dark:bg-slate-900 border border-brand-primary/30 p-5 shadow-card grid sm:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What English task do you want to finish?"
            className="lg:col-span-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-xs font-semibold"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-xs font-bold"
          >
            {CATEGORIES.slice(1).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <div className="flex flex-wrap gap-2">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2.5 text-xs font-bold"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <input
              type="text"
              value={dueLabel}
              onChange={(e) => setDueLabel(e.target.value)}
              placeholder="Due"
              className="w-24 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2.5 text-xs"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-brand-gold hover:bg-amber-300 text-brand-navy py-2.5 px-4 text-xs font-extrabold"
          >
            Save Task
          </button>
        </form>
      )}

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 w-fit">
          {[
            { id: 'all', label: 'All' },
            { id: 'todo', label: 'To Do' },
            { id: 'in-progress', label: 'In Progress' },
            { id: 'done', label: 'Completed' },
          ].map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStatusFilter(st.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                statusFilter === st.id
                  ? 'bg-brand-primary text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCatFilter(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                catFilter === c
                  ? 'bg-brand-gold text-brand-navy'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Tasks List */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((task) => {
          const isDone = task.status === 'done';
          return (
            <div
              key={task.id}
              className={`rounded-3xl border p-5 shadow-card flex flex-col justify-between space-y-4 transition ${
                isDone
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/15 border-emerald-200 dark:border-emerald-900/50'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-blue-300 text-[11px] font-bold">
                      {task.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        PRIORITY_BADGE[task.priority] || PRIORITY_BADGE.medium
                      }`}
                    >
                      {task.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-amber-600 dark:text-brand-gold">
                      +{task.xpReward || 25} XP
                    </span>
                    {task.isPersonal && (
                      <button
                        type="button"
                        onClick={() => deleteStudyTask(task.id)}
                        className="p-1 text-slate-400 hover:text-brand-coral"
                        aria-label="Delete personal task"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <h3
                    className={`text-base font-extrabold ${
                      isDone ? 'line-through text-slate-400' : ''
                    }`}
                  >
                    {task.title}
                  </h3>
                  {lang !== 'en' && task.arabicHint && (
                    <p className="text-xs text-slate-500 font-arabic mt-0.5">
                      {task.arabicHint}
                    </p>
                  )}
                </div>

                {task.subtasks && task.subtasks.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    {task.subtasks.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => toggleTaskSubtask(task.id, st.id)}
                        className="w-full flex items-center gap-2 text-left text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        {st.done ? (
                          <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" />
                        )}
                        <span className={st.done ? 'line-through text-slate-400' : ''}>
                          {st.text}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  {task.dueLabel}
                </span>

                <div className="flex items-center gap-2">
                  {task.linkedTab && (
                    <button
                      type="button"
                      onClick={() => setStudentTab(task.linkedTab)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-bold hover:text-brand-primary"
                    >
                      Open
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}

                  <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px] font-bold">
                    {[
                      { id: 'todo', label: 'To Do' },
                      { id: 'in-progress', label: 'Doing' },
                      { id: 'done', label: 'Done' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleStatusChange(task.id, opt.id)}
                        className={`px-2.5 py-1 rounded-lg transition ${
                          task.status === opt.id
                            ? opt.id === 'done'
                              ? 'bg-brand-emerald text-white'
                              : opt.id === 'in-progress'
                              ? 'bg-brand-gold text-brand-navy'
                              : 'bg-brand-primary text-white'
                            : 'text-slate-500'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
