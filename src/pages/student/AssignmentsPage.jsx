import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileEdit,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Send,
  Square,
  X,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AudioEqualizer } from '../../components/common/MotionPrimitives';
import { createSimulatedVoiceBlobUrl } from '../../utils/sound';

const STATUS_BADGE = {
  pending: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  submitted: 'bg-blue-100 text-brand-primary dark:bg-blue-950/60 dark:text-blue-300',
  reviewed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
};

const TYPE_LABEL = {
  quiz: 'Auto-Graded Quiz',
  writing: 'Writing Task',
  speaking: 'Speaking Voice Note',
};

export default function AssignmentsPage() {
  const {
    data,
    saveAssignmentDraft,
    submitQuizAssignment,
    submitWritingAssignment,
    submitSpeakingAssignment,
    getAssignmentAudioUrl,
    setStudentTab,
    lang,
    tr,
  } = useApp();

  const [filter, setFilter] = useState('pending');
  const [selectedId, setSelectedId] = useState(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState({});
  // Writing state
  const [draftText, setDraftText] = useState('');
  const [draftStatus, setDraftStatus] = useState('Auto-saved ✓');
  // Voice recorder state
  const [recording, setRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const [recordedBlobUrl, setRecordedBlobUrl] = useState(null);
  const [isSimulatedAudio, setIsSimulatedAudio] = useState(false);
  const [playingAudio, setPlayingAudio] = useState(false);

  const mediaRecorderRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const recTimerRef = useRef(null);
  const audioElRef = useRef(null);

  const assignments = data.assignments || [];
  const filtered = assignments.filter((a) => a.status === filter);
  const activeAssignment = assignments.find((a) => a.id === selectedId) || null;

  useEffect(() => {
    if (activeAssignment?.type === 'writing') {
      setDraftText(activeAssignment.draftText || activeAssignment.submittedText || '');
      setDraftStatus('Auto-saved ✓');
    }
    setQuizAnswers({});
    setRecording(false);
    setRecSeconds(0);
    setRecordedBlobUrl(
      activeAssignment ? getAssignmentAudioUrl(activeAssignment.id) : null
    );
    setPlayingAudio(false);

    return () => {
      if (recTimerRef.current) clearInterval(recTimerRef.current);
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, [selectedId]);

  const counts = {
    pending: assignments.filter((a) => a.status === 'pending').length,
    submitted: assignments.filter((a) => a.status === 'submitted').length,
    reviewed: assignments.filter((a) => a.status === 'reviewed').length,
  };

  const handleDraftChange = (val) => {
    setDraftText(val);
    setDraftStatus('Saving draft...');
    if (activeAssignment) {
      saveAssignmentDraft(activeAssignment.id, val);
    }
    setTimeout(() => setDraftStatus('Auto-saved ✓'), 300);
  };

  const handleStartRecording = async () => {
    setRecordedBlobUrl(null);
    setRecSeconds(0);
    setIsSimulatedAudio(false);

    if (navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined') {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        const recorder = new MediaRecorder(stream);
        const chunks = [];

        recorder.ondataavailable = (ev) => {
          if (ev.data.size > 0) chunks.push(ev.data);
        };
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          setRecordedBlobUrl(URL.createObjectURL(blob));
          stream.getTracks().forEach((t) => t.stop());
        };

        mediaRecorderRef.current = recorder;
        recorder.start();
        setRecording(true);
        recTimerRef.current = setInterval(() => {
          setRecSeconds((s) => s + 1);
        }, 1000);
        return;
      } catch {
        // Fall back seamlessly to simulated voice recorder
      }
    }

    // Fallback Simulated Mic Recorder (guaranteed to work even without mic permission)
    setIsSimulatedAudio(true);
    setRecording(true);
    recTimerRef.current = setInterval(() => {
      setRecSeconds((s) => s + 1);
    }, 1000);
  };

  const handleStopRecording = () => {
    setRecording(false);
    if (recTimerRef.current) clearInterval(recTimerRef.current);

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    } else {
      const simUrl = createSimulatedVoiceBlobUrl(Math.max(2, recSeconds));
      setRecordedBlobUrl(simUrl);
    }
  };

  const togglePlayback = () => {
    if (!audioElRef.current) return;
    if (playingAudio) {
      audioElRef.current.pause();
      setPlayingAudio(false);
    } else {
      audioElRef.current.play().catch(() => {});
      setPlayingAudio(true);
    }
  };

  const wordCount = draftText.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">{tr.studentPages.homeworkTitle}</h1>
          <p className={`text-sm text-slate-500 dark:text-slate-400 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Interactive homework: auto-graded quizzes, writing tasks with live word counters, and speaking voice notes.'
              : 'واجبات تفاعلية: اختبارات بتتصحح فوراً، كتابة بعدّاد كلمات، ورسائل صوتية'}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="inline-flex rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 shadow-xs">
          {[
            { id: 'pending', label: 'Pending' },
            { id: 'submitted', label: 'Submitted' },
            { id: 'reviewed', label: 'Reviewed' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                filter === tab.id
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  filter === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                }`}
              >
                {counts[tab.id]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Homework Progress Banner & Shortcuts */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
          Homework Progress:{' '}
          <span className="text-brand-primary dark:text-brand-gold">
            {counts.submitted + counts.reviewed} of {assignments.length} Completed
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => setStudentTab('videos')}
            className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-brand-primary dark:text-blue-300 hover:underline"
          >
            Watch Lesson Videos →
          </button>
          <button
            type="button"
            onClick={() => setStudentTab('tasks')}
            className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-brand-gold hover:underline"
          >
            Open Study Tasks →
          </button>
        </div>
      </div>

      {/* Assignments Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-2">
          <ClipboardCheck className="w-10 h-10 text-brand-emerald mx-auto" />
          <h3 className="text-base font-extrabold">No {filter} assignments right now!</h3>
          <p className={`text-xs text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'All caught up! New assignments or reviewed work will appear right here.'
              : 'عاش! لما يوصلك واجب جديد أو يتصحح واجب هتلاقيه هنا علطول.'}
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((asg) => (
            <div
              key={asg.id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card flex flex-col justify-between space-y-4 hover:border-brand-primary/50 transition"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {TYPE_LABEL[asg.type] || 'Task'}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full capitalize ${
                      STATUS_BADGE[asg.status]
                    }`}
                  >
                    {asg.status}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                  {asg.title}
                </h3>
                {lang !== 'en' && asg.arabicHint && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-arabic leading-relaxed">
                    {asg.arabicHint}
                  </p>
                )}
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Due: {asg.dueDate}
                  </span>
                  <span className="font-bold text-amber-600 dark:text-brand-gold">
                    +{asg.xpReward || 60} XP
                  </span>
                </div>

                {asg.status === 'reviewed' && asg.grade !== undefined && (
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 text-xs">
                    <span className="font-extrabold text-emerald-700 dark:text-emerald-300">
                      Grade: {asg.grade}/100
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">
                      {asg.feedback}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedId(asg.id)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary hover:bg-brand-navy text-white py-2.5 text-xs font-bold transition"
                >
                  {asg.status === 'pending' ? (
                    <>
                      <FileEdit className="w-3.5 h-3.5 text-brand-gold" />
                      Open & Complete
                    </>
                  ) : (
                    'View Details & Feedback'
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Interactive Assignment Modal */}
      <AnimatePresence>
      {activeAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setSelectedId(null)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-elevated"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0F172A] text-white">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                  {TYPE_LABEL[activeAssignment.type]}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold">{activeAssignment.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="p-1.5 rounded-lg hover:bg-white/15"
                aria-label="Close assignment modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* 1. AUTO-GRADED QUIZ */}
              {activeAssignment.type === 'quiz' && (
                <div className="space-y-4">
                  {(activeAssignment.questions || []).map((q, qIdx) => {
                    const isReviewed = activeAssignment.status === 'reviewed';
                    const chosen = isReviewed
                      ? activeAssignment.userAnswers?.[qIdx]
                      : quizAnswers[qIdx];

                    return (
                      <div
                        key={q.id || qIdx}
                        className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
                      >
                        <p className="text-sm font-bold">
                          {qIdx + 1}. {q.prompt}
                        </p>
                        <div className="space-y-2">
                          {q.options.map((opt, oIdx) => {
                            const selected = chosen === oIdx;
                            const isCorrect = oIdx === q.correctIndex;
                            let cls =
                              'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900';
                            if (isReviewed) {
                              if (isCorrect) {
                                cls =
                                  'border-brand-emerald bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200';
                              } else if (selected && !isCorrect) {
                                cls =
                                  'border-brand-coral bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300';
                              }
                            } else if (selected) {
                              cls =
                                'border-brand-primary bg-blue-50 dark:bg-blue-950/50 text-brand-primary dark:text-white';
                            }

                            return (
                              <button
                                key={oIdx}
                                type="button"
                                disabled={isReviewed}
                                onClick={() =>
                                  setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                                }
                                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-between transition ${cls}`}
                              >
                                <span>{opt}</span>
                                {isReviewed && isCorrect && (
                                  <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                                )}
                                {isReviewed && selected && !isCorrect && (
                                  <XCircle className="w-4 h-4 text-brand-coral shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                        {isReviewed && q.explanation && (
                          <p className="text-xs text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-slate-900/70 p-2.5 rounded-lg">
                            <span className="font-bold text-slate-700 dark:text-slate-200">Note:</span> {q.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  {activeAssignment.status === 'pending' ? (
                    <button
                      type="button"
                      disabled={
                        Object.keys(quizAnswers).length <
                        (activeAssignment.questions?.length || 0)
                      }
                      onClick={() => submitQuizAssignment(activeAssignment.id, quizAnswers)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy disabled:opacity-40 text-white py-3 text-sm font-extrabold transition"
                    >
                      <Send className="w-4 h-4 text-brand-gold" />
                      Submit Quiz & Get Instant Grade
                    </button>
                  ) : (
                    <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                      <p className="text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                        Score: {activeAssignment.grade}/100
                      </p>
                      <p className="text-xs text-slate-700 dark:text-slate-200 mt-1">
                        {activeAssignment.feedback}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* 2. WRITING TASK */}
              {activeAssignment.type === 'writing' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 text-sm text-slate-800 dark:text-slate-200">
                    {activeAssignment.prompt}
                  </div>

                  {activeAssignment.status === 'pending' ? (
                    <>
                      <textarea
                        rows={7}
                        value={draftText}
                        onChange={(e) => handleDraftChange(e.target.value)}
                        placeholder="Start writing your response in English here..."
                        className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-emerald-600 font-semibold">{draftStatus}</span>
                        <span
                          className={`font-bold px-2.5 py-1 rounded-full ${
                            activeAssignment.targetWords &&
                            wordCount >= activeAssignment.targetWords.min
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          Word Count: {wordCount}
                          {activeAssignment.targetWords
                            ? ` (Target: ${activeAssignment.targetWords.min}–${activeAssignment.targetWords.max})`
                            : ''}
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={wordCount < 5}
                        onClick={() => {
                          submitWritingAssignment(activeAssignment.id, draftText);
                          setSelectedId(null);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy disabled:opacity-40 text-white py-3 text-sm font-extrabold transition"
                      >
                        <Send className="w-4 h-4 text-brand-gold" />
                        Submit Writing Task
                      </button>
                    </>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm whitespace-pre-line">
                        {activeAssignment.submittedText}
                      </div>
                      {activeAssignment.status === 'reviewed' && (
                        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                          <p className="text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                            Instructor Grade: {activeAssignment.grade}/100
                          </p>
                          <p className="text-xs text-slate-700 dark:text-slate-200 mt-1 font-arabic leading-relaxed">
                            {activeAssignment.feedback}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* 3. SPEAKING VOICE NOTE */}
              {activeAssignment.type === 'speaking' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 text-sm text-slate-800 dark:text-slate-200">
                    {activeAssignment.prompt}
                  </div>

                  {activeAssignment.usefulStarters && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-slate-500">Useful Starters:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeAssignment.usefulStarters.map((phrase) => (
                          <span
                            key={phrase}
                            className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium"
                          >
                            “{phrase}”
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeAssignment.status === 'pending' ? (
                    <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-5 text-center space-y-4">
                      {/* Animated Audio Equalizer */}
                      <div className="h-14 flex items-center justify-center">
                        <AudioEqualizer
                          active={recording || playingAudio}
                          bars={16}
                          heightClass="h-12"
                          barColor={recording ? 'bg-brand-coral' : 'bg-brand-emerald'}
                          idleColor={recordedBlobUrl ? 'bg-brand-emerald/75' : 'bg-slate-300 dark:bg-slate-600'}
                        />
                      </div>

                      <p className="text-lg font-extrabold font-mono">
                        00:{String(recSeconds).padStart(2, '0')}
                      </p>

                      {!recordedBlobUrl ? (
                        <button
                          type="button"
                          onClick={recording ? handleStopRecording : handleStartRecording}
                          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white transition shadow ${
                            recording
                              ? 'bg-brand-coral hover:bg-red-600'
                              : 'bg-brand-primary hover:bg-brand-navy'
                          }`}
                        >
                          {recording ? (
                            <>
                              <Square className="w-4 h-4 fill-white" />
                              Stop Recording
                            </>
                          ) : (
                            <>
                              <Mic className="w-4 h-4 text-brand-gold" />
                              Start Voice Recording
                            </>
                          )}
                        </button>
                      ) : (
                        <div className="space-y-3">
                          <audio
                            ref={audioElRef}
                            src={recordedBlobUrl}
                            onEnded={() => setPlayingAudio(false)}
                          />
                          <div className="flex flex-wrap items-center justify-center gap-2.5">
                            <button
                              type="button"
                              onClick={togglePlayback}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 text-xs font-bold"
                            >
                              {playingAudio ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                              {playingAudio ? 'Pause' : 'Play Recording'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRecordedBlobUrl(null);
                                setRecSeconds(0);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-600 px-4 py-2 text-xs font-bold"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              Re-record
                            </button>
                          </div>
                          {isSimulatedAudio && (
                            <p className="text-[11px] text-slate-500">
                              Microphone unavailable/blocked — simulated voice sample ready for demo submission.
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              submitSpeakingAssignment(activeAssignment.id, {
                                blobUrl: recordedBlobUrl,
                                duration: Math.max(1, recSeconds),
                                simulated: isSimulatedAudio,
                              });
                              setSelectedId(null);
                            }}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white py-3 text-sm font-extrabold"
                          >
                            <Send className="w-4 h-4 text-brand-gold" />
                            Submit Voice Note
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                      <p className="text-sm font-bold">
                        Voice Note Submitted ({activeAssignment.audioDuration || 18}s)
                      </p>
                      {recordedBlobUrl && (
                        <audio controls src={recordedBlobUrl} className="w-full" />
                      )}
                      {activeAssignment.status === 'reviewed' && (
                        <p className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold">
                          Grade: {activeAssignment.grade}/100 — {activeAssignment.feedback}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
      </AnimatePresence>
    </div>
  );
}
