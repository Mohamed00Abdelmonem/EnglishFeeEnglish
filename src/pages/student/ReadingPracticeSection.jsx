import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookmarkPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Heart,
  HelpCircle,
  Play,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { READING_LEVELS, READING_LESSONS } from '../../data/readingLessons';
import { useApp } from '../../context/AppContext';
import { speakText, stopSpeech } from '../../utils/speech';
import { playCorrectSound, playWrongSound } from '../../utils/sound';

const PROGRESS_KEY = 'efe_reading_progress_v1';

function loadReadingProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { favoriteIds: [], completedIds: [] };
    return { favoriteIds: [], completedIds: [], ...JSON.parse(raw) };
  } catch {
    return { favoriteIds: [], completedIds: [] };
  }
}

export default function ReadingPracticeSection({
  addXp,
  addNote,
  soundMuted,
  onSwitchPracticeTab,
  setStudentTab,
}) {
  const { lang } = useApp();
  const [progress, setProgress] = useState(loadReadingProgress);
  const [activeLevel, setActiveLevel] = useState('A2');
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const [lessonFilter, setLessonFilter] = useState('all'); // 'all' | 'saved'

  // Active lesson interaction state
  const [prepOpen, setPrepOpen] = useState(true);
  const [prepPicks, setPrepPicks] = useState({});
  const [prepChecked, setPrepChecked] = useState(false);
  const [showArabicHints, setShowArabicHints] = useState(false);

  const [task1Picks, setTask1Picks] = useState({});
  const [task1Submitted, setTask1Submitted] = useState(false);

  const [task2Picks, setTask2Picks] = useState({});
  const [task2Submitted, setTask2Submitted] = useState(false);

  const [readingAudio, setReadingAudio] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [selectedLessonId]);

  const currentLevelMeta =
    READING_LEVELS.find((l) => l.code === activeLevel) || READING_LEVELS[1];

  const levelLessons = READING_LESSONS.filter((lesson) => {
    if (lesson.level !== activeLevel) return false;
    if (lessonFilter === 'saved') return progress.favoriteIds.includes(lesson.id);
    return true;
  });

  const activeLesson = READING_LESSONS.find((l) => l.id === selectedLessonId) || null;

  const toggleFavorite = (e, lessonId) => {
    if (e) e.stopPropagation();
    setProgress((prev) => {
      const exists = prev.favoriteIds.includes(lessonId);
      return {
        ...prev,
        favoriteIds: exists
          ? prev.favoriteIds.filter((id) => id !== lessonId)
          : [...prev.favoriteIds, lessonId],
      };
    });
  };

  const openLesson = (lessonId) => {
    stopSpeech();
    setReadingAudio(false);
    setSelectedLessonId(lessonId);
    setPrepOpen(true);
    setPrepPicks({});
    setPrepChecked(false);
    setShowArabicHints(false);
    setTask1Picks({});
    setTask1Submitted(false);
    setTask2Picks({});
    setTask2Submitted(false);
  };

  const selectLevel = (code) => {
    stopSpeech();
    setReadingAudio(false);
    setActiveLevel(code);
    setSelectedLessonId(null);
    setLessonFilter('all');
  };

  const handleToggleAudio = () => {
    if (!activeLesson) return;
    if (readingAudio) {
      stopSpeech();
      setReadingAudio(false);
      return;
    }
    setReadingAudio(true);
    speakText(activeLesson.paragraphs.join(' '), {
      rate: 0.94,
      onEnd: () => setReadingAudio(false),
    });
  };

  const handleCheckTask1 = () => {
    if (!activeLesson) return;
    setTask1Submitted(true);
    const correctCount = activeLesson.task1.filter(
      (q, i) => task1Picks[i] === q.correct
    ).length;
    if (correctCount >= 2) {
      playCorrectSound(soundMuted);
      addXp(35, `Completed ${activeLesson.level} reading quiz`);
    } else {
      playWrongSound(soundMuted);
    }
  };

  const handleCheckTask2 = () => {
    if (!activeLesson) return;
    setTask2Submitted(true);
    const correctCount = activeLesson.task2.filter(
      (item, i) => task2Picks[i] === item.answer
    ).length;
    if (correctCount >= 2) {
      playCorrectSound(soundMuted);
    } else {
      playWrongSound(soundMuted);
    }
  };

  const handleCompleteLesson = () => {
    if (!activeLesson) return;
    const alreadyDone = progress.completedIds.includes(activeLesson.id);
    if (!alreadyDone) {
      setProgress((prev) => ({
        ...prev,
        completedIds: [...prev.completedIds, activeLesson.id],
      }));
      playCorrectSound(soundMuted);
      addXp(25, `Finished "${activeLesson.title}"`);
    }
    setSelectedLessonId(null);
  };

  const handleSaveLessonVocab = () => {
    if (!activeLesson) return;
    const content = activeLesson.prepVocab
      .map((v) =>
        lang === 'en'
          ? `• ${v.word}: ${v.definition}`
          : `• ${v.word}: ${v.definition} (${v.arabicHint})`
      )
      .join('\n');
    addNote({
      title: `${activeLesson.level} Reading: ${activeLesson.title}`,
      folder: 'Travel & Daily Life',
      tags: ['#Vocabulary', '#Phrases'],
      color: 'blue',
      content,
    });
  };

  return (
    <div dir="ltr" className="text-left space-y-5">
      {/* Editorial Breadcrumb */}
      <nav
        aria-label="Reading breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400"
      >
        <span>Practice</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <button
          type="button"
          onClick={() => setSelectedLessonId(null)}
          className="hover:text-[#1D35B3] dark:hover:text-[#FBBF24] underline underline-offset-2"
        >
          Reading
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <button
          type="button"
          onClick={() => setSelectedLessonId(null)}
          className={`underline-offset-2 ${
            activeLesson
              ? 'hover:text-[#1D35B3] dark:hover:text-[#FBBF24] underline'
              : 'text-slate-900 dark:text-white font-bold no-underline'
          }`}
        >
          {currentLevelMeta.label}
        </button>
        {activeLesson && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 dark:text-white font-bold truncate max-w-[220px] sm:max-w-xs">
              {activeLesson.title}
            </span>
          </>
        )}
      </nav>

      {/* Main Editorial 2-Column Layout */}
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* LEFT MAIN CONTENT (8 cols) */}
        <div className="min-w-0 lg:col-span-8 space-y-6">
          {!activeLesson ? (
            <>
              <div className="space-y-5">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                  {currentLevelMeta.label}
                </h2>

                {/* Editorial Hero Image with EFE Royal Blue + Gold Offset Accent Frame */}
                <div className="relative pt-3 ps-3 sm:pt-4 sm:ps-4">
                  <div
                    className="absolute top-0 start-0 w-[62%] h-[78%] rounded-xl bg-[#1D35B3]"
                    aria-hidden="true"
                  />
                  <div
                    className="hidden sm:block absolute top-0 end-0 w-[34%] h-[42%] rounded-xl bg-[#FBBF24]/90"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-elevated bg-white dark:bg-slate-900">
                    <img
                      src={currentLevelMeta.heroImage}
                      alt={currentLevelMeta.label}
                      className="w-full aspect-[16/9] object-cover"
                    />
                  </div>
                </div>

                {/* Editorial Intro Copy */}
                <div className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
                  <p>
                    {currentLevelMeta.description}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    Each lesson has a preparation task, a reading text and two tasks to check your
                    understanding and to practise a variety of reading skills. Make a start today.
                  </p>
                </div>
              </div>

              {/* Lesson List Header + Filter */}
              <div className="pt-2 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h3 className="text-xl font-extrabold text-slate-950 dark:text-white">
                    Choose a reading lesson
                  </h3>
                  <div className="flex items-center gap-1.5">
                    {[
                      { id: 'all', label: 'All Lessons' },
                      { id: 'saved', label: `Saved (${progress.favoriteIds.length})` },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setLessonFilter(f.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                          lessonFilter === f.id
                            ? 'bg-[#1D35B3] text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {levelLessons.length === 0 ? (
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2">
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                      No saved lessons in {currentLevelMeta.label} yet.
                    </p>
                    <p className="text-xs text-slate-500">
                      Tap the heart icon on any lesson thumbnail to bookmark it here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {levelLessons.map((lesson) => {
                      const isFav = progress.favoriteIds.includes(lesson.id);
                      const isDone = progress.completedIds.includes(lesson.id);
                      return (
                        <article
                          key={lesson.id}
                          onClick={() => openLesson(lesson.id)}
                          className="group cursor-pointer rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#1D35B3]/45 p-4 shadow-card hover:shadow-elevated transition flex flex-col sm:flex-row gap-4 sm:gap-5"
                        >
                          {/* Thumbnail + Top-Left Favorite Heart */}
                          <div className="relative shrink-0 w-full sm:w-52 aspect-[16/10] sm:aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
                            <img
                              src={lesson.image}
                              alt={lesson.title}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                            />
                            <button
                              type="button"
                              onClick={(e) => toggleFavorite(e, lesson.id)}
                              aria-label={isFav ? 'Remove from saved' : 'Save lesson'}
                              className={`absolute top-2.5 start-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition ${
                                isFav
                                  ? 'bg-[#EF4444] text-white'
                                  : 'bg-white/95 text-slate-500 hover:text-[#EF4444]'
                              }`}
                            >
                              <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                            </button>
                            {isDone && (
                              <span className="absolute bottom-2 end-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-bold shadow">
                                <CheckCircle2 className="w-3 h-3" />
                                Done
                              </span>
                            )}
                          </div>

                          {/* Lesson Details */}
                          <div className="min-w-0 flex-1 flex flex-col justify-center space-y-2">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                              <span className="px-2 py-0.5 rounded bg-[#EEF2FF] dark:bg-slate-800 text-[#1D35B3] dark:text-[#FBBF24]">
                                {lesson.textType}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {lesson.readTime}
                              </span>
                            </div>

                            <h4 className="text-lg font-extrabold text-[#1D35B3] dark:text-[#FBBF24] underline decoration-2 underline-offset-4 group-hover:text-[#16288A]">
                              {lesson.title}
                            </h4>

                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              {lesson.summary}
                            </p>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          ) : (
            /* ACTIVE READING LESSON VIEW */
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedLessonId(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D35B3] dark:text-[#FBBF24] hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to {currentLevelMeta.label}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveLessonVocab}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5 text-[#1D35B3] dark:text-[#FBBF24]" />
                    Save Vocab to Notes
                  </button>
                  <button
                    type="button"
                    onClick={(e) => toggleFavorite(e, activeLesson.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition ${
                      progress.favoriteIds.includes(activeLesson.id)
                        ? 'bg-red-50 border-red-200 text-red-600 dark:bg-red-950/40 dark:border-red-900 dark:text-red-300'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        progress.favoriteIds.includes(activeLesson.id) ? 'fill-current' : ''
                      }`}
                    />
                    {progress.favoriteIds.includes(activeLesson.id) ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>

              {/* Lesson Hero Header */}
              <div className="rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
                <div className="relative h-44 sm:h-56">
                  <img
                    src={activeLesson.image}
                    alt={activeLesson.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1535] via-[#0B1535]/35 to-transparent" />
                  <div className="absolute bottom-4 inset-x-4 sm:inset-x-6 text-white space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="px-2 py-0.5 rounded bg-[#FBBF24] text-[#0B1535]">
                        {activeLesson.level}
                      </span>
                      <span className="text-blue-100">{activeLesson.textType}</span>
                      <span className="text-blue-200">· {activeLesson.readTime}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold">{activeLesson.title}</h2>
                  </div>
                </div>
              </div>

              {/* 1. PREPARATION TASK */}
              <section className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setPrepOpen((o) => !o)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800"
                >
                  <div className="text-left">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D35B3] dark:text-[#FBBF24]">
                      Step 1 · Preparation
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Match the vocabulary to its definition before reading
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 transition-transform ${
                      prepOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {prepOpen && (
                  <div className="p-5 space-y-4">
                    {lang !== 'en' && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => setShowArabicHints((h) => !h)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#1D35B3] dark:text-[#FBBF24] hover:underline"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {showArabicHints ? 'Hide Arabic Hints' : 'Show Arabic Hints'}
                        </button>
                      </div>
                    )}

                    <div className="space-y-3">
                      {activeLesson.prepVocab.map((item, idx) => {
                        const chosen = prepPicks[idx] || '';
                        const isRight = chosen === item.definition;
                        return (
                          <div
                            key={item.word}
                            className={`p-3.5 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                              prepChecked
                                ? isRight
                                  ? 'border-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 dark:border-emerald-800'
                                  : 'border-red-300 bg-red-50/70 dark:bg-red-950/30 dark:border-red-800'
                                : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40'
                            }`}
                          >
                            <div>
                              <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                                {item.word}
                              </p>
                              {lang !== 'en' && showArabicHints && (
                                <p className="text-xs text-amber-700 dark:text-[#FBBF24] font-arabic mt-0.5">
                                  {item.arabicHint}
                                </p>
                              )}
                            </div>

                            <select
                              value={chosen}
                              disabled={prepChecked}
                              onChange={(e) =>
                                setPrepPicks((prev) => ({ ...prev, [idx]: e.target.value }))
                              }
                              className="sm:w-72 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100"
                            >
                              <option value="">Select meaning...</option>
                              {activeLesson.prepVocab
                                .slice()
                                .sort((a, b) => a.definition.localeCompare(b.definition))
                                .map((opt) => (
                                  <option key={opt.definition} value={opt.definition}>
                                    {opt.definition}
                                  </option>
                                ))}
                            </select>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {!prepChecked ? (
                        <button
                          type="button"
                          onClick={() => setPrepChecked(true)}
                          className="px-4 py-2 rounded-lg bg-[#1D35B3] hover:bg-[#16288A] text-white text-xs font-bold transition"
                        >
                          Check Preparation
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setPrepChecked(false);
                            setPrepPicks({});
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Try Again
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </section>

              {/* 2. READING TEXT */}
              <section className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-card space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D35B3] dark:text-[#FBBF24]">
                      Step 2 · Reading Text ({activeLesson.textType})
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-950 dark:text-white mt-0.5">
                      {activeLesson.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleAudio}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                      readingAudio
                        ? 'bg-red-600 text-white'
                        : 'bg-[#1D35B3] hover:bg-[#16288A] text-white'
                    }`}
                  >
                    {readingAudio ? (
                      <>
                        <Square className="w-3.5 h-3.5" />
                        Stop Audio
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-[#FBBF24]" />
                        Listen to Text
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-slate-800 dark:text-slate-200">
                  {activeLesson.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              </section>

              {/* 3. TASK 1 — MULTIPLE CHOICE COMPREHENSION */}
              <section className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-card space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D35B3] dark:text-[#FBBF24]">
                    Step 3 · Task 1
                  </span>
                  <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
                    Choose the best answer
                  </h3>
                </div>

                <div className="space-y-4">
                  {activeLesson.task1.map((q, qIdx) => {
                    const chosen = task1Picks[qIdx];
                    return (
                      <div
                        key={q.q}
                        className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2.5"
                      >
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {qIdx + 1}. {q.q}
                        </p>
                        <div className="space-y-2">
                          {q.options.map((opt, oIdx) => {
                            const selected = chosen === oIdx;
                            const isCorrect = oIdx === q.correct;
                            let cls =
                              'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200';
                            if (task1Submitted) {
                              if (isCorrect) {
                                cls =
                                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200';
                              } else if (selected && !isCorrect) {
                                cls =
                                  'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300';
                              }
                            } else if (selected) {
                              cls =
                                'border-[#1D35B3] bg-blue-50 dark:bg-blue-950/40 text-[#1D35B3] dark:text-white';
                            }

                            return (
                              <button
                                key={opt}
                                type="button"
                                disabled={task1Submitted}
                                onClick={() =>
                                  setTask1Picks((prev) => ({ ...prev, [qIdx]: oIdx }))
                                }
                                className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold flex items-center justify-between transition ${cls}`}
                              >
                                <span>{opt}</span>
                                {task1Submitted && isCorrect && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                )}
                                {task1Submitted && selected && !isCorrect && (
                                  <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                        {task1Submitted && (
                          <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                            <span className="font-bold">Explanation:</span> {q.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {!task1Submitted ? (
                  <button
                    type="button"
                    disabled={Object.keys(task1Picks).length < activeLesson.task1.length}
                    onClick={handleCheckTask1}
                    className="px-5 py-2.5 rounded-lg bg-[#1D35B3] hover:bg-[#16288A] disabled:opacity-40 text-white text-xs font-bold transition"
                  >
                    Check Task 1 (+35 XP)
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setTask1Submitted(false);
                      setTask1Picks({});
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Task 1
                  </button>
                )}
              </section>

              {/* 4. TASK 2 — TRUE OR FALSE */}
              <section className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-card space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D35B3] dark:text-[#FBBF24]">
                    Step 4 · Task 2
                  </span>
                  <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
                    Are the sentences true or false?
                  </h3>
                </div>

                <div className="space-y-3">
                  {activeLesson.task2.map((item, idx) => {
                    const picked = task2Picks[idx];
                    const isRight = picked === item.answer;
                    return (
                      <div
                        key={item.statement}
                        className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2.5"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <p className="text-sm font-bold text-slate-900 dark:text-white">
                            {idx + 1}. {item.statement}
                          </p>
                          <div className="flex items-center gap-2 shrink-0">
                            {[true, false].map((val) => {
                              const selected = picked === val;
                              let btnCls =
                                'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200';
                              if (task2Submitted) {
                                if (val === item.answer) {
                                  btnCls = 'border-emerald-500 bg-emerald-600 text-white';
                                } else if (selected && val !== item.answer) {
                                  btnCls = 'border-red-500 bg-red-600 text-white';
                                }
                              } else if (selected) {
                                btnCls = 'border-[#1D35B3] bg-[#1D35B3] text-white';
                              }
                              return (
                                <button
                                  key={String(val)}
                                  type="button"
                                  disabled={task2Submitted}
                                  onClick={() =>
                                    setTask2Picks((prev) => ({ ...prev, [idx]: val }))
                                  }
                                  className={`px-3.5 py-1.5 rounded-lg border text-xs font-bold transition ${btnCls}`}
                                >
                                  {val ? 'True' : 'False'}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        {task2Submitted && (
                          <p
                            className={`text-xs font-medium ${
                              isRight
                                ? 'text-emerald-700 dark:text-emerald-300'
                                : 'text-red-600 dark:text-red-300'
                            }`}
                          >
                            {item.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  {!task2Submitted ? (
                    <button
                      type="button"
                      disabled={Object.keys(task2Picks).length < activeLesson.task2.length}
                      onClick={handleCheckTask2}
                      className="px-5 py-2.5 rounded-lg bg-[#1D35B3] hover:bg-[#16288A] disabled:opacity-40 text-white text-xs font-bold transition"
                    >
                      Check Task 2
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setTask2Submitted(false);
                        setTask2Picks({});
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset Task 2
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCompleteLesson}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {progress.completedIds.includes(activeLesson.id)
                      ? 'Completed ✓ (Back to List)'
                      : 'Complete Lesson (+25 XP)'}
                  </button>
                </div>
              </section>
            </div>
          )}
        </div>

        {/* RIGHT EDITORIAL SIDEBAR (4 cols) */}
        <aside className="min-w-0 lg:col-span-4 space-y-5">
          {/* CEFR Level Checklist */}
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Reading Levels (CEFR)
            </h3>
            <ul className="space-y-1">
              {READING_LEVELS.map((lvl) => {
                const isSelected = activeLevel === lvl.code;
                const totalForLevel = READING_LESSONS.filter((l) => l.level === lvl.code).length;
                const doneForLevel = READING_LESSONS.filter(
                  (l) => l.level === lvl.code && progress.completedIds.includes(l.id)
                ).length;

                return (
                  <li key={lvl.code}>
                    <button
                      type="button"
                      onClick={() => selectLevel(lvl.code)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm transition ${
                        isSelected
                          ? 'bg-[#EEF2FF] dark:bg-slate-800 text-[#1D35B3] dark:text-[#FBBF24] font-extrabold'
                          : 'text-[#1D35B3] dark:text-blue-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 font-semibold'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Check
                          className={`w-4 h-4 ${
                            isSelected ? 'text-[#1D35B3] dark:text-[#FBBF24]' : 'text-slate-400'
                          }`}
                        />
                        <span className="underline underline-offset-4">{lvl.label}</span>
                      </span>
                      <span className="text-[11px] font-bold text-slate-400 tabular-nums">
                        {doneForLevel}/{totalForLevel}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Photographic Study Card (Inspired by Reference Promo Box) */}
          <div className="rounded-xl overflow-hidden bg-[#0B1535] border border-slate-200 dark:border-slate-800 shadow-card">
            <div className="relative h-40">
              <img
                src="/images/landing/hero-efe.png"
                alt="EFE Live Sessions & Guided Study"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0B1535]/75 p-4 flex flex-col justify-between text-white">
                <p className="text-xs leading-relaxed font-medium text-blue-50">
                  Practise reading before class, then join live speaking sessions with personal
                  coaches to build real fluency.
                </p>
                <div className="flex items-center justify-between text-xs pt-2 border-t border-white/15">
                  <span className="font-bold text-[#FBBF24] tabular-nums">
                    {progress.completedIds.length}/{READING_LESSONS.length} Completed
                  </span>
                  <button
                    type="button"
                    onClick={() => setStudentTab('prep')}
                    className="inline-flex items-center gap-1 font-bold text-white hover:text-[#FBBF24] transition"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    Session Prep
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* More Practice Links */}
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card space-y-4">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-2.5">
                More Practice Skills
              </h3>
              <ul className="space-y-1.5 text-sm">
                {[
                  { id: 'listening', label: 'Listening & Shadowing' },
                  { id: 'vocab', label: 'Vocabulary Flashcard Deck' },
                  { id: 'grammar', label: 'Grammar in Action' },
                  { id: 'speaking', label: 'Daily Speaking Prompt' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onSwitchPracticeTab(link.id)}
                      className="inline-flex items-center gap-2 text-[#1D35B3] dark:text-blue-300 font-semibold hover:underline underline-offset-4"
                    >
                      <Check className="w-3.5 h-3.5 text-slate-400" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-2.5">
                Study Tools
              </h3>
              <ul className="space-y-1.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => setStudentTab('notes')}
                    className="inline-flex items-center gap-2 text-[#1D35B3] dark:text-blue-300 font-semibold hover:underline underline-offset-4"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                    My Smart Notebook
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setStudentTab('games')}
                    className="inline-flex items-center gap-2 text-[#1D35B3] dark:text-blue-300 font-semibold hover:underline underline-offset-4"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    English Games Arena
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
