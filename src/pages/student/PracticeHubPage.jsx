import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  BookmarkPlus,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Layers,
  Mic,
  Play,
  RotateCw,
  Square,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AudioEqualizer, PageTransition } from '../../components/common/MotionPrimitives';
import { speakText, stopSpeech } from '../../utils/speech';
import { playCorrectSound, playWrongSound } from '../../utils/sound';
import ReadingPracticeSection from './ReadingPracticeSection';

export default function PracticeHubPage() {
  const { data, toggleVocabMastery, addXp, addNote, soundMuted, setStudentTab, lang, tr } = useApp();
  const hub = data.practiceHub;

  const [tab, setTab] = useState('reading');

  // Listening state
  const [clipIdx, setClipIdx] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [speechRate, setSpeechRate] = useState(1);
  const [playingClip, setPlayingClip] = useState(false);
  const [activeLine, setActiveLine] = useState(-1);
  const [listeningAnswer, setListeningAnswer] = useState(null);

  // Vocab Deck state
  const [vocabFilter, setVocabFilter] = useState('all'); // all | mastered | review
  const [vocabCat, setVocabCat] = useState('All');
  const [flippedIds, setFlippedIds] = useState({});

  // Grammar state
  const [grammarAnswers, setGrammarAnswers] = useState({});

  // Daily Speaking timer
  const [speakTimer, setSpeakTimer] = useState(60);
  const [speakRunning, setSpeakRunning] = useState(false);
  const [speakChecks, setSpeakChecks] = useState([false, false, false]);
  const timerRef = useRef(null);

  useEffect(() => {
    if (speakRunning) {
      timerRef.current = setInterval(() => {
        setSpeakTimer((t) => {
          if (t <= 1) {
            setSpeakRunning(false);
            addXp(25, 'Completed 60s Daily Speaking Prompt');
            return 60;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [speakRunning]);

  useEffect(() => () => stopSpeech(), []);

  const currentClip = hub.listeningClips[clipIdx] || hub.listeningClips[0];

  const handlePlayListening = () => {
    if (playingClip) {
      stopSpeech();
      setPlayingClip(false);
      setActiveLine(-1);
      return;
    }

    const lines = currentClip.lines || [];
    setPlayingClip(true);
    let idx = 0;

    const next = () => {
      if (idx >= lines.length) {
        setPlayingClip(false);
        setActiveLine(-1);
        return;
      }
      setActiveLine(idx);
      const line = lines[idx];
      idx += 1;
      speakText(line.text, { rate: speechRate, onEnd: next });
    };
    next();
  };

  const categories = ['All', ...Array.from(new Set(hub.vocabDeck.map((c) => c.category)))];
  const filteredDeck = hub.vocabDeck.filter((c) => {
    const matchStatus = vocabFilter === 'all' || c.status === vocabFilter;
    const matchCat = vocabCat === 'All' || c.category === vocabCat;
    return matchStatus && matchCat;
  });

  const masteredCount = hub.vocabDeck.filter((c) => c.status === 'mastered').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">{tr.studentPages.practiceTitle}</h1>
          <p className={`text-sm text-slate-500 dark:text-slate-400 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Practice reading, listening, vocabulary, grammar, and daily speaking across focused tracks.'
              : 'تدرّب على الاستماع والكلمات والجرامر والمحادثة اليومية في 4 أقسام سريعة'}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1.5 rounded-2xl">
          {[
            { id: 'reading', label: 'Reading', icon: FileText },
            { id: 'listening', label: 'Listening', icon: Headphones },
            { id: 'vocab', label: 'Vocab Deck', icon: Layers },
            { id: 'grammar', label: 'Grammar', icon: BookOpen },
            { id: 'speaking', label: 'Daily Speaking', icon: Mic },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  stopSpeech();
                  setPlayingClip(false);
                  setTab(t.id);
                }}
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

      {/* READING & OTHER PRACTICE TABS */}
      <AnimatePresence mode="wait">
      <PageTransition key={tab}>
      {tab === 'reading' && (
        <ReadingPracticeSection
          addXp={addXp}
          addNote={addNote}
          soundMuted={soundMuted}
          onSwitchPracticeTab={setTab}
          setStudentTab={setStudentTab}
        />
      )}

      {tab === 'listening' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="min-w-0 lg:col-span-4 space-y-2.5">
            {hub.listeningClips.map((clip, idx) => (
              <button
                key={clip.id}
                type="button"
                onClick={() => {
                  stopSpeech();
                  setPlayingClip(false);
                  setActiveLine(-1);
                  setClipIdx(idx);
                  setListeningAnswer(null);
                }}
                className={`w-full text-left p-4 rounded-2xl border transition ${
                  clipIdx === idx
                    ? 'bg-brand-primary text-white border-brand-primary shadow-soft'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-primary/40'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                  <span className={clipIdx === idx ? 'text-brand-gold' : 'text-brand-primary dark:text-brand-gold'}>
                    Level {clip.level}
                  </span>
                  <span className="opacity-80">{clip.duration}</span>
                </div>
                <p className="text-sm font-extrabold">{clip.title}</p>
              </button>
            ))}
          </div>

          <div className="min-w-0 lg:col-span-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 shadow-card space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold">{currentClip.title}</h2>
                {lang !== 'en' && currentClip.arabicTip && (
                  <p className="text-xs text-slate-500 font-arabic mt-0.5">{currentClip.arabicTip}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                {[0.8, 1, 1.2].map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setSpeechRate(rate)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                      speechRate === rate
                        ? 'bg-brand-primary text-white border-brand-primary'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handlePlayListening}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white transition ${
                  playingClip ? 'bg-brand-coral' : 'bg-brand-primary hover:bg-brand-navy'
                }`}
              >
                {playingClip ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {playingClip ? 'Stop Audio' : 'Play Dialogue'}
              </motion.button>

              <AudioEqualizer
                active={playingClip}
                bars={9}
                heightClass="h-5"
                barColor="bg-brand-primary dark:bg-brand-gold"
                idleColor="bg-slate-300 dark:bg-slate-600"
              />

              <button
                type="button"
                onClick={() => setShowTranscript((s) => !s)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold hover:border-brand-primary"
              >
                {showTranscript ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showTranscript ? 'Hide Transcript' : 'Show Transcript'}
              </button>
            </div>

            {showTranscript ? (
              <div className="space-y-2">
                {currentClip.lines.map((line, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-xl border text-sm flex items-start gap-2.5 transition ${
                      activeLine === i
                        ? 'bg-blue-50 dark:bg-blue-950/50 border-brand-primary'
                        : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/70 dark:border-slate-700'
                    }`}
                  >
                    <span className="text-xs font-extrabold text-brand-primary dark:text-brand-gold shrink-0 mt-0.5">
                      {line.speaker}:
                    </span>
                    <span>{line.text}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-5 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-xs text-slate-500">
                Transcript hidden for pure listening comprehension! Click “Show Transcript” anytime to shadow-read.
              </div>
            )}

            {/* Quick Comprehension Check */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <p className="text-sm font-bold">Comprehension Check: {currentClip.question}</p>
              <div className="grid sm:grid-cols-3 gap-2">
                {currentClip.options.map((opt, idx) => {
                  const chosen = listeningAnswer === idx;
                  const isCorrect = idx === currentClip.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setListeningAnswer(idx);
                        if (isCorrect) {
                          playCorrectSound(soundMuted);
                          addXp(15, 'Listening check correct');
                        } else {
                          playWrongSound(soundMuted);
                        }
                      }}
                      className={`p-3 rounded-xl border text-xs font-bold text-left transition ${
                        chosen
                          ? isCorrect
                            ? 'bg-emerald-50 border-brand-emerald text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'bg-red-50 border-brand-coral text-red-700 dark:bg-red-950/40 dark:text-red-300'
                          : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-brand-primary/40'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. VOCABULARY DECK */}
      {tab === 'vocab' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setVocabCat(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    vocabCat === cat
                      ? 'bg-brand-primary text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-brand-emerald">
                {masteredCount}/{hub.vocabDeck.length} Mastered
              </span>
              {['all', 'review', 'mastered'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setVocabFilter(st)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold capitalize ${
                    vocabFilter === st
                      ? 'bg-brand-gold text-brand-navy'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {st === 'review' ? 'Needs Review' : st}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDeck.map((card) => {
              const flipped = Boolean(flippedIds[card.id]);
              return (
                <div key={card.id} className="perspective h-56">
                  <div
                    onClick={() =>
                      setFlippedIds((prev) => ({ ...prev, [card.id]: !prev[card.id] }))
                    }
                    className={`relative w-full h-full cursor-pointer transition-transform duration-500 preserve-3d ${
                      flipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* Front */}
                    <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-card flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-brand-primary dark:text-brand-gold">
                          {card.category}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            card.status === 'mastered'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {card.status === 'mastered' ? 'Mastered' : 'Needs Review'}
                        </span>
                      </div>
                      <div className="text-center space-y-1">
                        <h3 className="text-xl font-extrabold">{card.word}</h3>
                        <p className="text-xs text-slate-400">{card.ipa}</p>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakText(card.word);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary dark:text-blue-300"
                        >
                          <Volume2 className="w-4 h-4" />
                          Listen
                        </button>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                          <RotateCw className="w-3 h-3" />
                          Tap to flip
                        </span>
                      </div>
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-[#16288A] text-white p-5 shadow-card flex flex-col justify-between">
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-brand-gold uppercase">Meaning & Example</p>
                        <p className="text-sm font-bold">{card.meaning}</p>
                        <p className="text-xs italic text-blue-100">“{card.example}”</p>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleVocabMastery(card.id);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                            card.status === 'mastered'
                              ? 'bg-white/20 text-white'
                              : 'bg-brand-gold text-brand-navy'
                          }`}
                        >
                          {card.status === 'mastered' ? 'Move to Review' : 'Mark Mastered ✓'}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            addNote({
                              title: card.word,
                              folder: 'Restaurant & Dining',
                              tags: ['#Vocabulary'],
                              color: 'gold',
                              content: `${card.meaning}\nExample: ${card.example}`,
                            });
                          }}
                          className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25"
                          title="Save to Notebook"
                        >
                          <BookmarkPlus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. GRAMMAR IN ACTION */}
      {tab === 'grammar' && (
        <div className="grid md:grid-cols-2 gap-5">
          {hub.grammarRules.map((rule) => (
            <div
              key={rule.id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4"
            >
              <div>
                <h3 className="text-lg font-extrabold">{rule.title}</h3>
                <p className="mt-1.5 px-3 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-brand-primary dark:text-blue-200 text-xs font-bold font-mono">
                  {rule.formula}
                </p>
                {lang !== 'en' && rule.arabicTip && (
                  <p className="mt-2 text-xs text-amber-700 dark:text-brand-gold font-arabic font-semibold">
                    <span className="font-sans font-bold text-slate-700 dark:text-slate-200">Tip:</span> {rule.arabicTip}
                  </p>
                )}
              </div>

              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {rule.examples.map((ex) => (
                  <p key={ex}>• {ex}</p>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  3 Instant Practice Questions
                </p>
                {rule.questions.map((q, qIdx) => {
                  const key = `${rule.id}-${qIdx}`;
                  const picked = grammarAnswers[key];
                  return (
                    <div key={key} className="space-y-1.5">
                      <p className="text-xs font-bold">{qIdx + 1}. {q.q}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {q.options.map((opt, oIdx) => {
                          const isPicked = picked === oIdx;
                          const isRight = oIdx === q.correct;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setGrammarAnswers((p) => ({ ...p, [key]: oIdx }));
                                if (isRight) {
                                  playCorrectSound(soundMuted);
                                  if (picked !== oIdx) addXp(10, 'Grammar practice');
                                } else {
                                  playWrongSound(soundMuted);
                                }
                              }}
                              className={`px-3 py-1 rounded-lg border text-xs font-semibold transition ${
                                isPicked
                                  ? isRight
                                    ? 'bg-emerald-100 border-brand-emerald text-emerald-800'
                                    : 'bg-red-100 border-brand-coral text-red-700'
                                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {picked !== undefined && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">{q.explanation}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. DAILY SPEAKING PROMPT */}
      {tab === 'speaking' && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-card max-w-3xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary dark:text-brand-gold uppercase">
                <Mic className="w-4 h-4" />
                Today’s Speaking Challenge
              </span>
              <h2 className="text-2xl font-extrabold mt-1">{hub.dailySpeaking.topic}</h2>
              {lang !== 'en' && hub.dailySpeaking.arabicPrompt && (
                <p className="text-sm text-slate-500 font-arabic mt-1">{hub.dailySpeaking.arabicPrompt}</p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xl font-extrabold font-mono">
                00:{String(speakTimer).padStart(2, '0')}
              </div>
              <button
                type="button"
                onClick={() => setSpeakRunning((r) => !r)}
                className={`px-4 py-2.5 rounded-xl text-xs font-extrabold text-white ${
                  speakRunning ? 'bg-brand-coral' : 'bg-brand-primary hover:bg-brand-navy'
                }`}
              >
                {speakRunning ? 'Pause' : 'Start 60s Timer'}
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Tap any phrase to hear native pronunciation
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {hub.dailySpeaking.phrases.map((phrase) => (
                <button
                  key={phrase}
                  type="button"
                  onClick={() => speakText(phrase)}
                  className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-brand-primary text-left text-xs sm:text-sm font-semibold transition"
                >
                  <span>“{phrase}”</span>
                  <Volume2 className="w-4 h-4 text-brand-primary dark:text-brand-gold shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/50 space-y-2.5">
            <p className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
              Self-Check After Speaking
            </p>
            {hub.dailySpeaking.checklist.map((item, idx) => (
              <button
                key={item}
                type="button"
                onClick={() =>
                  setSpeakChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                }
                className="w-full flex items-center gap-2.5 text-left text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 ${
                    speakChecks[idx] ? 'text-brand-emerald' : 'text-slate-300 dark:text-slate-600'
                  }`}
                />
                <span>{item}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      </PageTransition>
      </AnimatePresence>
    </div>
  );
}
