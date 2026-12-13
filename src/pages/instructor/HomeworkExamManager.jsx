import React, { useState } from 'react';
import { CheckCircle2, ClipboardEdit, ListChecks, PlayCircle, Plus, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function HomeworkExamManager() {
  const {
    data,
    gradeSubmission,
    createAssignment,
    createExam,
    getAssignmentAudioUrl,
    addVideo,
    addStudyTask,
  } = useApp();
  const [tab, setTab] = useState('grading');

  // Grading state
  const [grades, setGrades] = useState({});
  const [feedbacks, setFeedbacks] = useState({});

  // Create Assignment state
  const [asgTitle, setAsgTitle] = useState('');
  const [asgType, setAsgType] = useState('writing');
  const [asgDue, setAsgDue] = useState('Dec 20, 2026');
  const [asgPrompt, setAsgPrompt] = useState('');
  const [quizQ, setQuizQ] = useState('');
  const [quizOptA, setQuizOptA] = useState('');
  const [quizOptB, setQuizOptB] = useState('');
  const [quizOptC, setQuizOptC] = useState('');

  // Create Exam state
  const [examTitle, setExamTitle] = useState('');
  const [examMinutes, setExamMinutes] = useState(5);
  const [examQPrompt, setExamQPrompt] = useState('');
  const [examOpt0, setExamOpt0] = useState('');
  const [examOpt1, setExamOpt1] = useState('');
  const [examOpt2, setExamOpt2] = useState('');

  // Publish Video state
  const [vidTitle, setVidTitle] = useState('');
  const [vidCategory, setVidCategory] = useState('Real-Life Dialogues');
  const [vidDuration, setVidDuration] = useState('06:00');
  const [vidUrl, setVidUrl] = useState('https://www.youtube.com/embed/bgfdqVmVjfk');
  const [vidArabic, setVidArabic] = useState('');

  // Assign Study Task state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCategory, setTaskCategory] = useState('Speaking Mission');
  const [taskPriority, setTaskPriority] = useState('high');
  const [taskDue, setTaskDue] = useState('Tomorrow • 8 PM');

  const submittedWork = (data.assignments || []).filter((a) => a.status === 'submitted');

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    if (!asgTitle.trim()) return;

    if (asgType === 'quiz') {
      createAssignment({
        title: asgTitle.trim(),
        arabicHint: 'واجب جديد مضاف من الإنستراكتور',
        type: 'quiz',
        dueDate: asgDue,
        xpReward: 65,
        questions: [
          {
            id: `q-${Date.now()}`,
            prompt: quizQ.trim() || 'Choose the most polite English request:',
            options: [
              quizOptA.trim() || 'Could I have the menu, please?',
              quizOptB.trim() || 'Give menu now!',
              quizOptC.trim() || 'Bring to me menu.',
            ],
            correctIndex: 0,
            explanation: 'Option A uses polite modal structure.',
          },
        ],
      });
    } else {
      createAssignment({
        title: asgTitle.trim(),
        arabicHint: 'واجب جديد مضاف من الإنستراكتور',
        type: asgType,
        dueDate: asgDue,
        xpReward: 70,
        prompt: asgPrompt.trim() || 'Complete this task in natural English.',
        targetWords: asgType === 'writing' ? { min: 50, max: 120 } : undefined,
      });
    }

    setAsgTitle('');
    setAsgPrompt('');
    setQuizQ('');
    setQuizOptA('');
    setQuizOptB('');
    setQuizOptC('');
  };

  const handleCreateExam = (e) => {
    e.preventDefault();
    if (!examTitle.trim()) return;
    createExam({
      title: examTitle.trim(),
      arabicNote: 'امتحان جديد من الإنستراكتور',
      durationSeconds: Number(examMinutes) * 60,
      dueDate: 'Dec 22, 2026',
      questions: [
        {
          id: `exq-${Date.now()}`,
          prompt: examQPrompt.trim() || 'Which phrase is used to split a restaurant bill?',
          options: [
            examOpt0.trim() || 'Could we split the bill?',
            examOpt1.trim() || 'Could we break the bill?',
            examOpt2.trim() || 'Could we slice the bill?',
          ],
          correctIndex: 0,
          explanation: '"Split the bill" is the standard natural expression.',
        },
      ],
    });
    setExamTitle('');
    setExamQPrompt('');
    setExamOpt0('');
    setExamOpt1('');
    setExamOpt2('');
  };

  const handlePublishVideo = (e) => {
    e.preventDefault();
    if (!vidTitle.trim()) return;
    addVideo({
      title: vidTitle.trim(),
      category: vidCategory,
      duration: vidDuration.trim() || '05:30',
      embedUrl: vidUrl.trim() || 'https://www.youtube.com/embed/bgfdqVmVjfk',
      arabicSummary: vidArabic.trim() || 'فيديو جديد مضاف من الإنستراكتور لتقوية المحادثة.',
    });
    setVidTitle('');
    setVidArabic('');
  };

  const handleAssignTask = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addStudyTask(
      {
        title: taskTitle.trim(),
        category: taskCategory,
        priority: taskPriority,
        dueLabel: taskDue.trim() || 'This Week',
      },
      true
    );
    setTaskTitle('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <ClipboardEdit className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
            Homework & Exam Builder
          </h1>
          <p className="text-sm text-slate-500">
            Grade submissions or publish new homework & exams directly to students.
          </p>
        </div>

        <div className="flex flex-wrap rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 gap-1">
          {[
            { id: 'grading', label: `Grading Queue (${submittedWork.length})` },
            { id: 'create-asg', label: 'New Homework' },
            { id: 'create-exam', label: 'New Exam' },
            { id: 'publish-media', label: 'Publish Video / Task' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                tab === t.id
                  ? 'bg-brand-primary text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. GRADING QUEUE */}
      {tab === 'grading' && (
        <div className="space-y-4">
          {submittedWork.length === 0 ? (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-brand-emerald mx-auto" />
              <h3 className="text-base font-extrabold">Grading Queue is Clear!</h3>
              <p className="text-xs text-slate-500">
                When a student submits a writing task or voice note, it appears here immediately.
              </p>
            </div>
          ) : (
            submittedWork.map((item) => {
              const audioUrl = getAssignmentAudioUrl(item.id);
              const scoreVal = grades[item.id] ?? 90;
              const fbVal = feedbacks[item.id] ?? '';
              return (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-brand-primary dark:text-brand-gold uppercase">
                        Submitted by Omar Hassan • {item.submittedAt}
                      </span>
                      <h3 className="text-lg font-extrabold">{item.title}</h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-brand-primary text-xs font-bold capitalize">
                      {item.type}
                    </span>
                  </div>

                  {item.submittedText && (
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm whitespace-pre-line">
                      {item.submittedText}
                    </div>
                  )}

                  {item.type === 'speaking' && (
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                      <p className="text-xs font-bold">
                        Voice Note Duration: {item.audioDuration || 15}s
                      </p>
                      {audioUrl && <audio controls src={audioUrl} className="w-full" />}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-12 gap-3 pt-2">
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-bold text-slate-500 mb-1">
                        Score (0–100)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={scoreVal}
                        onChange={(e) =>
                          setGrades((p) => ({ ...p, [item.id]: e.target.value }))
                        }
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-extrabold"
                      />
                    </div>
                    <div className="sm:col-span-6">
                      <label className="block text-xs font-bold text-slate-500 mb-1">
                        Written Feedback
                      </label>
                      <input
                        type="text"
                        value={fbVal}
                        onChange={(e) =>
                          setFeedbacks((p) => ({ ...p, [item.id]: e.target.value }))
                        }
                        placeholder="Great flow and vocabulary! Watch out for..."
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-3 flex items-end">
                      <button
                        type="button"
                        onClick={() => gradeSubmission(item.id, scoreVal, fbVal)}
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-emerald hover:bg-emerald-600 text-white py-2.5 text-xs font-extrabold"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Publish Grade
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* 2. CREATE ASSIGNMENT */}
      {tab === 'create-asg' && (
        <form
          onSubmit={handleCreateAssignment}
          className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4 max-w-2xl"
        >
          <h2 className="text-lg font-extrabold">Publish New Student Assignment</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Title</label>
              <input
                type="text"
                required
                value={asgTitle}
                onChange={(e) => setAsgTitle(e.target.value)}
                placeholder="e.g., Hotel Check-in Roleplay"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Task Type</label>
              <select
                value={asgType}
                onChange={(e) => setAsgType(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm font-semibold"
              >
                <option value="writing">Writing Task</option>
                <option value="speaking">Speaking Voice Note</option>
                <option value="quiz">Auto-Graded Quiz</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Due Date</label>
            <input
              type="text"
              value={asgDue}
              onChange={(e) => setAsgDue(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm"
            />
          </div>

          {asgType === 'quiz' ? (
            <div className="space-y-2.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <input
                type="text"
                value={quizQ}
                onChange={(e) => setQuizQ(e.target.value)}
                placeholder="MCQ Question prompt..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold"
              />
              <input
                type="text"
                value={quizOptA}
                onChange={(e) => setQuizOptA(e.target.value)}
                placeholder="Correct Option (A)"
                className="w-full rounded-xl border border-emerald-300 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={quizOptB}
                onChange={(e) => setQuizOptB(e.target.value)}
                placeholder="Distractor Option (B)"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={quizOptC}
                onChange={(e) => setQuizOptC(e.target.value)}
                placeholder="Distractor Option (C)"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Instructions / Prompt</label>
              <textarea
                rows={3}
                value={asgPrompt}
                onChange={(e) => setAsgPrompt(e.target.value)}
                placeholder="Describe what the student should write or record..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm"
              />
            </div>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-5 py-2.5 text-sm font-extrabold"
          >
            <Plus className="w-4 h-4 text-brand-gold" />
            Publish Assignment to Students
          </button>
        </form>
      )}

      {/* 3. CREATE EXAM */}
      {tab === 'create-exam' && (
        <form
          onSubmit={handleCreateExam}
          className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4 max-w-2xl"
        >
          <h2 className="text-lg font-extrabold">Publish Timed MCQ Exam</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-500 mb-1">Exam Title</label>
              <input
                type="text"
                required
                value={examTitle}
                onChange={(e) => setExamTitle(e.target.value)}
                placeholder="e.g., Unit 3 Quick Grammar Check"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Minutes</label>
              <input
                type="number"
                min={1}
                max={60}
                value={examMinutes}
                onChange={(e) => setExamMinutes(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <input
              type="text"
              value={examQPrompt}
              onChange={(e) => setExamQPrompt(e.target.value)}
              placeholder="Exam Question..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold"
            />
            <input
              type="text"
              value={examOpt0}
              onChange={(e) => setExamOpt0(e.target.value)}
              placeholder="Correct Answer"
              className="w-full rounded-xl border border-emerald-300 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={examOpt1}
              onChange={(e) => setExamOpt1(e.target.value)}
              placeholder="Wrong Option 1"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={examOpt2}
              onChange={(e) => setExamOpt2(e.target.value)}
              placeholder="Wrong Option 2"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-5 py-2.5 text-sm font-extrabold"
          >
            <Plus className="w-4 h-4 text-brand-gold" />
            Publish Exam to Students
          </button>
        </form>
      )}

      {/* 4. PUBLISH VIDEO / ASSIGN TASK */}
      {tab === 'publish-media' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <form
            onSubmit={handlePublishVideo}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4"
          >
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <PlayCircle className="w-5 h-5 text-brand-primary dark:text-brand-gold" />
              Publish Lesson Video
            </h2>
            <input
              type="text"
              required
              value={vidTitle}
              onChange={(e) => setVidTitle(e.target.value)}
              placeholder="Video title (e.g., Polite Phone Calls at Work)"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm font-semibold"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={vidCategory}
                onChange={(e) => setVidCategory(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-xs font-bold"
              >
                <option value="Real-Life Dialogues">Real-Life Dialogues</option>
                <option value="Live Session Replays">Live Session Replays</option>
                <option value="Pronunciation Hacks">Pronunciation Hacks</option>
                <option value="Grammar Micro-Lessons">Grammar Micro-Lessons</option>
              </select>
              <input
                type="text"
                value={vidDuration}
                onChange={(e) => setVidDuration(e.target.value)}
                placeholder="Duration (06:00)"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-xs"
              />
            </div>
            <input
              type="text"
              value={vidUrl}
              onChange={(e) => setVidUrl(e.target.value)}
              placeholder="YouTube Embed URL"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-xs"
            />
            <textarea
              rows={2}
              value={vidArabic}
              onChange={(e) => setVidArabic(e.target.value)}
              placeholder="Arabic summary for students..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-xs font-arabic"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-5 py-2.5 text-sm font-extrabold"
            >
              <Plus className="w-4 h-4 text-brand-gold" />
              Publish Video to Students
            </button>
          </form>

          <form
            onSubmit={handleAssignTask}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4"
          >
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <ListChecks className="w-5 h-5 text-brand-primary dark:text-brand-gold" />
              Assign Study Task
            </h2>
            <input
              type="text"
              required
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Task title (e.g., Shadow 5 restaurant phrases)"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm font-semibold"
            />
            <div className="grid grid-cols-3 gap-2.5">
              <select
                value={taskCategory}
                onChange={(e) => setTaskCategory(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2.5 text-xs font-bold"
              >
                <option value="Speaking Mission">Speaking Mission</option>
                <option value="Listening Task">Listening Task</option>
                <option value="Vocabulary Goal">Vocabulary Goal</option>
                <option value="Daily Habit">Daily Habit</option>
              </select>
              <select
                value={taskPriority}
                onChange={(e) => setTaskPriority(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2.5 text-xs font-bold"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <input
                type="text"
                value={taskDue}
                onChange={(e) => setTaskDue(e.target.value)}
                placeholder="Due label"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2.5 text-xs"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-brand-gold hover:bg-amber-300 text-brand-navy px-5 py-2.5 text-sm font-extrabold"
            >
              <Plus className="w-4 h-4" />
              Assign Task to Students
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
