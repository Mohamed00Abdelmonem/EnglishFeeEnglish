import React, { useState } from 'react';
import {
  ClipboardList,
  Edit3,
  FolderKanban,
  ListChecks,
  PlayCircle,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ContentStudio() {
  const {
    data,
    addVideo,
    updateVideo,
    deleteVideo,
    createAssignment,
    updateAssignment,
    deleteAssignment,
    addStudyTask,
    updateStudyTask,
    deleteStudyTask,
    lang,
    tr,
  } = useApp();

  const [tab, setTab] = useState('videos'); // videos | homework | tasks

  // --- VIDEOS STATE ---
  const [vidFilter, setVidFilter] = useState('All');
  const [showAddVideo, setShowAddVideo] = useState(false);
  const [editingVideoId, setEditingVideoId] = useState(null);
  const [vidForm, setVidForm] = useState({
    title: '',
    category: 'Real-Life Dialogues',
    level: 'B1',
    duration: '06:00',
    embedUrl: 'https://www.youtube.com/embed/bgfdqVmVjfk',
    arabicSummary: '',
    keyPhrasesText: '',
    xpReward: 30,
  });

  // --- HOMEWORK STATE ---
  const [hwFilter, setHwFilter] = useState('all');
  const [showAddHw, setShowAddHw] = useState(false);
  const [editingHwId, setEditingHwId] = useState(null);
  const [hwForm, setHwForm] = useState({
    title: '',
    type: 'writing',
    dueDate: 'Dec 20, 2026',
    prompt: '',
    arabicHint: '',
    xpReward: 70,
    quizQ: '',
    quizOptA: '',
    quizOptB: '',
    quizOptC: '',
  });

  // --- TASKS STATE ---
  const [taskFilter, setTaskFilter] = useState('All');
  const [showAddTask, setShowAddTask] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [taskForm, setTaskForm] = useState({
    title: '',
    category: 'Speaking Mission',
    priority: 'high',
    dueLabel: 'Tomorrow • 8 PM',
    arabicHint: '',
    xpReward: 35,
  });

  const videos = data.videos || [];
  const assignments = data.assignments || [];
  const tasks = data.studyTasks || [];

  // Video Handlers
  const openEditVideo = (v) => {
    setEditingVideoId(v.id);
    setShowAddVideo(false);
    setVidForm({
      title: v.title || '',
      category: v.category || 'Real-Life Dialogues',
      level: v.level || 'B1',
      duration: v.duration || '06:00',
      embedUrl: v.embedUrl || '',
      arabicSummary: v.arabicSummary || '',
      keyPhrasesText: (v.keyPhrases || []).join('\n'),
      xpReward: v.xpReward || 30,
    });
  };

  const handleSaveVideo = (e) => {
    e.preventDefault();
    if (!vidForm.title.trim()) return;
    const phrases = vidForm.keyPhrasesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: vidForm.title.trim(),
      category: vidForm.category,
      level: vidForm.level,
      duration: vidForm.duration.trim() || '05:30',
      embedUrl: vidForm.embedUrl.trim() || 'https://www.youtube.com/embed/bgfdqVmVjfk',
      arabicSummary: vidForm.arabicSummary.trim(),
      keyPhrases: phrases.length ? phrases : ['Practice this phrase out loud!'],
      xpReward: Number(vidForm.xpReward) || 30,
    };

    if (editingVideoId) {
      updateVideo(editingVideoId, payload);
      setEditingVideoId(null);
    } else {
      addVideo(payload);
      setShowAddVideo(false);
    }
    setVidForm({
      title: '',
      category: 'Real-Life Dialogues',
      level: 'B1',
      duration: '06:00',
      embedUrl: 'https://www.youtube.com/embed/bgfdqVmVjfk',
      arabicSummary: '',
      keyPhrasesText: '',
      xpReward: 30,
    });
  };

  // Homework Handlers
  const openEditHw = (a) => {
    setEditingHwId(a.id);
    setShowAddHw(false);
    setHwForm({
      title: a.title || '',
      type: a.type || 'writing',
      dueDate: a.dueDate || 'Dec 20, 2026',
      prompt: a.prompt || '',
      arabicHint: a.arabicHint || '',
      xpReward: a.xpReward || 70,
      quizQ: a.questions?.[0]?.prompt || '',
      quizOptA: a.questions?.[0]?.options?.[0] || '',
      quizOptB: a.questions?.[0]?.options?.[1] || '',
      quizOptC: a.questions?.[0]?.options?.[2] || '',
    });
  };

  const handleSaveHw = (e) => {
    e.preventDefault();
    if (!hwForm.title.trim()) return;

    if (editingHwId) {
      updateAssignment(editingHwId, {
        title: hwForm.title.trim(),
        dueDate: hwForm.dueDate.trim(),
        prompt: hwForm.prompt.trim(),
        arabicHint: hwForm.arabicHint.trim(),
        xpReward: Number(hwForm.xpReward) || 65,
      });
      setEditingHwId(null);
    } else if (hwForm.type === 'quiz') {
      createAssignment({
        title: hwForm.title.trim(),
        arabicHint: hwForm.arabicHint.trim() || 'اختبار واجب جديد من الإنستراكتور',
        type: 'quiz',
        dueDate: hwForm.dueDate.trim() || 'Dec 20, 2026',
        xpReward: Number(hwForm.xpReward) || 65,
        questions: [
          {
            id: `q-${Date.now()}`,
            prompt: hwForm.quizQ.trim() || 'Choose the most polite English request:',
            options: [
              hwForm.quizOptA.trim() || 'Could I have the menu, please?',
              hwForm.quizOptB.trim() || 'Give menu now!',
              hwForm.quizOptC.trim() || 'Bring to me menu.',
            ],
            correctIndex: 0,
            explanation: 'Option A uses polite modal structure.',
          },
        ],
      });
      setShowAddHw(false);
    } else {
      createAssignment({
        title: hwForm.title.trim(),
        arabicHint: hwForm.arabicHint.trim() || 'واجب جديد مضاف من الإنستراكتور',
        type: hwForm.type,
        dueDate: hwForm.dueDate.trim() || 'Dec 20, 2026',
        xpReward: Number(hwForm.xpReward) || 70,
        prompt: hwForm.prompt.trim() || 'Complete this homework in natural English.',
        targetWords: hwForm.type === 'writing' ? { min: 50, max: 120 } : undefined,
      });
      setShowAddHw(false);
    }

    setHwForm({
      title: '',
      type: 'writing',
      dueDate: 'Dec 20, 2026',
      prompt: '',
      arabicHint: '',
      xpReward: 70,
      quizQ: '',
      quizOptA: '',
      quizOptB: '',
      quizOptC: '',
    });
  };

  // Task Handlers
  const openEditTask = (t) => {
    setEditingTaskId(t.id);
    setShowAddTask(false);
    setTaskForm({
      title: t.title || '',
      category: t.category || 'Speaking Mission',
      priority: t.priority || 'medium',
      dueLabel: t.dueLabel || 'This Week',
      arabicHint: t.arabicHint || '',
      xpReward: t.xpReward || 30,
    });
  };

  const handleSaveTask = (e) => {
    e.preventDefault();
    if (!taskForm.title.trim()) return;
    const payload = {
      title: taskForm.title.trim(),
      category: taskForm.category,
      priority: taskForm.priority,
      dueLabel: taskForm.dueLabel.trim() || 'This Week',
      arabicHint: taskForm.arabicHint.trim() || 'مهمة محدثة من الإنستراكتور',
      xpReward: Number(taskForm.xpReward) || 30,
    };
    if (editingTaskId) {
      updateStudyTask(editingTaskId, payload);
      setEditingTaskId(null);
    } else {
      addStudyTask(payload, true);
      setShowAddTask(false);
    }
    setTaskForm({
      title: '',
      category: 'Speaking Mission',
      priority: 'high',
      dueLabel: 'Tomorrow • 8 PM',
      arabicHint: '',
      xpReward: 35,
    });
  };

  const filteredVideos = videos.filter(
    (v) => vidFilter === 'All' || v.category === vidFilter
  );
  const filteredHw = assignments.filter(
    (a) => hwFilter === 'all' || a.type === hwFilter
  );
  const filteredTasks = tasks.filter(
    (t) => taskFilter === 'All' || t.category === taskFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <FolderKanban className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
            {tr.instructorPages.contentTitle}
          </h1>
          <p className={`text-sm text-slate-500 dark:text-slate-400 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Full control over student content: add, edit, or delete videos, homework, and tasks with instant updates.'
              : 'تحكم كامل في محتوى الطالب: أضف، عدّل، أو احذف الفيديوهات والواجبات والمهام بتحديث فوري'}
          </p>
        </div>

        <div className="inline-flex rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
          {[
            { id: 'videos', label: `Videos (${videos.length})`, icon: PlayCircle },
            { id: 'homework', label: `Homework (${assignments.length})`, icon: ClipboardList },
            { id: 'tasks', label: `Tasks (${tasks.length})`, icon: ListChecks },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  active
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-brand-gold' : ''}`} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. VIDEOS MANAGER */}
      {tab === 'videos' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Real-Life Dialogues', 'Live Session Replays', 'Pronunciation Hacks', 'Grammar Micro-Lessons'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setVidFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                    vidFilter === cat
                      ? 'bg-brand-gold text-brand-navy'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setEditingVideoId(null);
                setShowAddVideo((s) => !s);
              }}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-4 py-2 text-xs font-extrabold"
            >
              <Plus className="w-4 h-4 text-brand-gold" />
              Add New Video
            </button>
          </div>

          {(showAddVideo || editingVideoId) && (
            <form
              onSubmit={handleSaveVideo}
              className="rounded-3xl bg-white dark:bg-slate-900 border-2 border-brand-primary/30 p-5 shadow-card space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold">
                  {editingVideoId ? 'Edit Student Video' : 'Add New Lesson Video'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddVideo(false);
                    setEditingVideoId(null);
                  }}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  value={vidForm.title}
                  onChange={(e) => setVidForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Video title"
                  className="lg:col-span-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
                />
                <select
                  value={vidForm.category}
                  onChange={(e) => setVidForm((p) => ({ ...p, category: e.target.value }))}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
                >
                  <option value="Real-Life Dialogues">Real-Life Dialogues</option>
                  <option value="Live Session Replays">Live Session Replays</option>
                  <option value="Pronunciation Hacks">Pronunciation Hacks</option>
                  <option value="Grammar Micro-Lessons">Grammar Micro-Lessons</option>
                </select>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={vidForm.level}
                    onChange={(e) => setVidForm((p) => ({ ...p, level: e.target.value }))}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2 text-xs font-bold"
                  >
                    {['A1', 'A2', 'B1', 'B2', 'C1'].map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={vidForm.duration}
                    onChange={(e) => setVidForm((p) => ({ ...p, duration: e.target.value }))}
                    placeholder="06:00"
                    className="w-20 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={vidForm.embedUrl}
                  onChange={(e) => setVidForm((p) => ({ ...p, embedUrl: e.target.value }))}
                  placeholder="YouTube Embed URL"
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={vidForm.arabicSummary}
                  onChange={(e) => setVidForm((p) => ({ ...p, arabicSummary: e.target.value }))}
                  placeholder="Arabic summary for students..."
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-arabic"
                />
              </div>

              <textarea
                rows={2}
                value={vidForm.keyPhrasesText}
                onChange={(e) => setVidForm((p) => ({ ...p, keyPhrasesText: e.target.value }))}
                placeholder="Key English phrases (one per line)..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
              />

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-emerald hover:bg-emerald-600 text-white px-5 py-2 text-xs font-extrabold"
              >
                <Save className="w-3.5 h-3.5" />
                {editingVideoId ? 'Save Video Changes' : 'Publish Video to Students'}
              </button>
            </form>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            {filteredVideos.map((v) => (
              <div
                key={v.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-brand-primary dark:text-brand-gold">
                      {v.category} • {v.level} • {v.duration}
                    </span>
                    <span className="text-amber-600">+{v.xpReward || 30} XP</span>
                  </div>
                  <h3 className="text-sm font-extrabold mt-1">{v.title}</h3>
                  {lang !== 'en' && v.arabicSummary && (
                    <p className="text-xs text-slate-500 font-arabic mt-0.5 line-clamp-2">
                      {v.arabicSummary}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => openEditVideo(v)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-brand-primary dark:text-blue-300 text-xs font-bold"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteVideo(v.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-50 dark:bg-red-950/40 text-brand-coral text-xs font-bold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. HOMEWORK MANAGER */}
      {tab === 'homework' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: 'All Types' },
                { id: 'quiz', label: 'Quizzes' },
                { id: 'writing', label: 'Writing' },
                { id: 'speaking', label: 'Speaking Voice' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setHwFilter(t.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                    hwFilter === t.id
                      ? 'bg-brand-gold text-brand-navy'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setEditingHwId(null);
                setShowAddHw((s) => !s);
              }}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-4 py-2 text-xs font-extrabold"
            >
              <Plus className="w-4 h-4 text-brand-gold" />
              Add New Homework
            </button>
          </div>

          {(showAddHw || editingHwId) && (
            <form
              onSubmit={handleSaveHw}
              className="rounded-3xl bg-white dark:bg-slate-900 border-2 border-brand-primary/30 p-5 shadow-card space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold">
                  {editingHwId ? 'Edit Homework Item' : 'Create New Student Homework'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddHw(false);
                    setEditingHwId(null);
                  }}
                  className="p-1 rounded-lg text-slate-400"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  value={hwForm.title}
                  onChange={(e) => setHwForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Homework title"
                  className="lg:col-span-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
                />
                {!editingHwId && (
                  <select
                    value={hwForm.type}
                    onChange={(e) => setHwForm((p) => ({ ...p, type: e.target.value }))}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
                  >
                    <option value="writing">Writing Task</option>
                    <option value="speaking">Speaking Voice Note</option>
                    <option value="quiz">Auto-Graded Quiz</option>
                  </select>
                )}
                <input
                  type="text"
                  value={hwForm.dueDate}
                  onChange={(e) => setHwForm((p) => ({ ...p, dueDate: e.target.value }))}
                  placeholder="Due Date"
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                />
              </div>

              <input
                type="text"
                value={hwForm.arabicHint}
                onChange={(e) => setHwForm((p) => ({ ...p, arabicHint: e.target.value }))}
                placeholder="Arabic guidance note for students..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-arabic"
              />

              {hwForm.type === 'quiz' && !editingHwId ? (
                <div className="grid sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={hwForm.quizQ}
                    onChange={(e) => setHwForm((p) => ({ ...p, quizQ: e.target.value }))}
                    placeholder="Quiz Question..."
                    className="sm:col-span-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={hwForm.quizOptA}
                    onChange={(e) => setHwForm((p) => ({ ...p, quizOptA: e.target.value }))}
                    placeholder="Correct Option"
                    className="rounded-xl border border-emerald-300 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={hwForm.quizOptB}
                    onChange={(e) => setHwForm((p) => ({ ...p, quizOptB: e.target.value }))}
                    placeholder="Wrong Option"
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                  />
                </div>
              ) : (
                <textarea
                  rows={2}
                  value={hwForm.prompt}
                  onChange={(e) => setHwForm((p) => ({ ...p, prompt: e.target.value }))}
                  placeholder="English prompt / instructions..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                />
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-emerald hover:bg-emerald-600 text-white px-5 py-2 text-xs font-extrabold"
              >
                <Save className="w-3.5 h-3.5" />
                {editingHwId ? 'Save Homework Changes' : 'Publish Homework to Students'}
              </button>
            </form>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            {filteredHw.map((a) => (
              <div
                key={a.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="uppercase text-brand-primary dark:text-brand-gold">
                      {a.type} • {a.status}
                    </span>
                    <span className="text-slate-400">Due: {a.dueDate}</span>
                  </div>
                  <h3 className="text-sm font-extrabold mt-1">{a.title}</h3>
                  {lang !== 'en' && a.arabicHint && (
                    <p className="text-xs text-slate-500 font-arabic mt-0.5 line-clamp-2">
                      {a.arabicHint}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => openEditHw(a)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-brand-primary dark:text-blue-300 text-xs font-bold"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteAssignment(a.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-50 dark:bg-red-950/40 text-brand-coral text-xs font-bold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. STUDY TASKS MANAGER */}
      {tab === 'tasks' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Speaking Mission', 'Listening Task', 'Vocabulary Goal', 'Daily Habit'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setTaskFilter(c)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                    taskFilter === c
                      ? 'bg-brand-gold text-brand-navy'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setEditingTaskId(null);
                setShowAddTask((s) => !s);
              }}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-4 py-2 text-xs font-extrabold"
            >
              <Plus className="w-4 h-4 text-brand-gold" />
              Add New Study Task
            </button>
          </div>

          {(showAddTask || editingTaskId) && (
            <form
              onSubmit={handleSaveTask}
              className="rounded-3xl bg-white dark:bg-slate-900 border-2 border-brand-primary/30 p-5 shadow-card space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold">
                  {editingTaskId ? 'Edit Study Task' : 'Assign New Study Task'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddTask(false);
                    setEditingTaskId(null);
                  }}
                  className="p-1 rounded-lg text-slate-400"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  value={taskForm.title}
                  onChange={(e) => setTaskForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Task title"
                  className="lg:col-span-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
                />
                <select
                  value={taskForm.category}
                  onChange={(e) => setTaskForm((p) => ({ ...p, category: e.target.value }))}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
                >
                  <option value="Speaking Mission">Speaking Mission</option>
                  <option value="Listening Task">Listening Task</option>
                  <option value="Vocabulary Goal">Vocabulary Goal</option>
                  <option value="Daily Habit">Daily Habit</option>
                </select>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={taskForm.priority}
                    onChange={(e) => setTaskForm((p) => ({ ...p, priority: e.target.value }))}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2 text-xs font-bold"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                  <input
                    type="text"
                    value={taskForm.dueLabel}
                    onChange={(e) => setTaskForm((p) => ({ ...p, dueLabel: e.target.value }))}
                    placeholder="Due label"
                    className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2 text-xs"
                  />
                </div>
              </div>

              <input
                type="text"
                value={taskForm.arabicHint}
                onChange={(e) => setTaskForm((p) => ({ ...p, arabicHint: e.target.value }))}
                placeholder="Arabic instructions..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-arabic"
              />

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-emerald hover:bg-emerald-600 text-white px-5 py-2 text-xs font-extrabold"
              >
                <Save className="w-3.5 h-3.5" />
                {editingTaskId ? 'Save Task Changes' : 'Publish Task to Students'}
              </button>
            </form>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            {filteredTasks.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-card flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-brand-primary dark:text-brand-gold">
                      {t.category} • {t.priority.toUpperCase()}
                    </span>
                    <span className="text-slate-400">{t.dueLabel}</span>
                  </div>
                  <h3 className="text-sm font-extrabold mt-1">{t.title}</h3>
                  {lang !== 'en' && t.arabicHint && (
                    <p className="text-xs text-slate-500 font-arabic mt-0.5">{t.arabicHint}</p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => openEditTask(t)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-brand-primary dark:text-blue-300 text-xs font-bold"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteStudyTask(t.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-50 dark:bg-red-950/40 text-brand-coral text-xs font-bold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
