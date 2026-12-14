import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Crown,
  Flame,
  Gamepad2,
  Grid2x2,
  Heart,
  HelpCircle,
  Layers,
  Puzzle,
  RotateCcw,
  Timer,
  Trophy,
  Volume2,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageTransition } from '../../components/common/MotionPrimitives';
import {
  playCorrectSound,
  playSuccessSound,
  playWrongSound,
} from '../../utils/sound';
import FlashcardBlitzGame from './games/FlashcardBlitzGame';
import MemoryMatchGame from './games/MemoryMatchGame';
import WordGuessGame from './games/WordGuessGame';
import ListenSpellGame from './games/ListenSpellGame';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function scrambleWord(word) {
  let letters = shuffleArray(word.split(''));
  if (letters.join('') === word && word.length > 1) {
    letters = [...letters.slice(1), letters[0]];
  }
  return letters;
}

export default function GamesArenaPage() {
  const { data, currentStudent, recordGameScore, addNote, soundMuted, lang, tr } = useApp();
  const games = data.gamesData;

  const [activeGame, setActiveGame] = useState('flashcards');

  // --- GAME 1: WORD SCRAMBLE ---
  const [scrIdx, setScrIdx] = useState(0);
  const [scrLetters, setScrLetters] = useState(() =>
    scrambleWord(games.scrambleWords[0].word)
  );
  const [scrGuess, setScrGuess] = useState('');
  const [scrScore, setScrScore] = useState(0);
  const [scrTime, setScrTime] = useState(45);
  const [scrRunning, setScrRunning] = useState(false);
  const [scrShowHint, setScrShowHint] = useState(false);
  const [scrFeedback, setScrFeedback] = useState(null);

  // --- GAME 2: SENTENCE BUILDER ---
  const [sbIdx, setSbIdx] = useState(0);
  const [sbBank, setSbBank] = useState(() =>
    shuffleArray(
      games.sentenceBuilder[0].sentence.split(' ').map((w, i) => ({ id: `${w}-${i}`, text: w }))
    )
  );
  const [sbPlaced, setSbPlaced] = useState([]);
  const [sbScore, setSbScore] = useState(0);
  const [sbFeedback, setSbFeedback] = useState(null);

  // --- GAME 3: 60-SECOND SPEED QUIZ ---
  const [sqRunning, setSqRunning] = useState(false);
  const [sqTime, setSqTime] = useState(60);
  const [sqIdx, setSqIdx] = useState(0);
  const [sqScore, setSqScore] = useState(0);
  const [sqCombo, setSqCombo] = useState(0);
  const [sqFinished, setSqFinished] = useState(false);
  const [sqFlash, setSqFlash] = useState(null);

  // Word Scramble Timer
  useEffect(() => {
    if (!scrRunning) return undefined;
    const id = setInterval(() => {
      setScrTime((t) => {
        if (t <= 1) {
          setScrRunning(false);
          playSuccessSound(soundMuted);
          recordGameScore('Word Scramble', scrScore, Math.max(10, Math.round(scrScore / 2)));
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [scrRunning, scrScore]);

  // Speed Quiz Timer
  useEffect(() => {
    if (!sqRunning) return undefined;
    const id = setInterval(() => {
      setSqTime((t) => {
        if (t <= 1) {
          setSqRunning(false);
          setSqFinished(true);
          playSuccessSound(soundMuted);
          recordGameScore('60s Speed Quiz', sqScore, Math.max(15, Math.round(sqScore / 3)));
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [sqRunning, sqScore]);

  const startScramble = () => {
    const first = games.scrambleWords[0];
    setScrIdx(0);
    setScrLetters(scrambleWord(first.word));
    setScrGuess('');
    setScrScore(0);
    setScrTime(45);
    setScrShowHint(false);
    setScrFeedback(null);
    setScrRunning(true);
  };

  const handleScrambleCheck = (e) => {
    e.preventDefault();
    const target = games.scrambleWords[scrIdx].word;
    if (scrGuess.trim().toUpperCase() === target) {
      playCorrectSound(soundMuted);
      const nextScore = scrScore + (scrShowHint ? 15 : 25);
      setScrScore(nextScore);
      setScrFeedback('correct');
      setTimeout(() => {
        const nextIdx = (scrIdx + 1) % games.scrambleWords.length;
        setScrIdx(nextIdx);
        setScrLetters(scrambleWord(games.scrambleWords[nextIdx].word));
        setScrGuess('');
        setScrShowHint(false);
        setScrFeedback(null);
      }, 450);
    } else {
      playWrongSound(soundMuted);
      setScrFeedback('wrong');
    }
  };

  // Sentence Builder handlers
  const loadSentenceRound = (index) => {
    const item = games.sentenceBuilder[index % games.sentenceBuilder.length];
    setSbIdx(index % games.sentenceBuilder.length);
    setSbBank(
      shuffleArray(item.sentence.split(' ').map((w, i) => ({ id: `${index}-${w}-${i}`, text: w })))
    );
    setSbPlaced([]);
    setSbFeedback(null);
  };

  const pickTile = (tile) => {
    setSbBank((prev) => prev.filter((t) => t.id !== tile.id));
    setSbPlaced((prev) => [...prev, tile]);
    setSbFeedback(null);
  };

  const returnTile = (tile) => {
    setSbPlaced((prev) => prev.filter((t) => t.id !== tile.id));
    setSbBank((prev) => [...prev, tile]);
    setSbFeedback(null);
  };

  const checkSentence = () => {
    const target = games.sentenceBuilder[sbIdx].sentence;
    const built = sbPlaced.map((t) => t.text).join(' ');
    if (built === target) {
      playCorrectSound(soundMuted);
      setSbScore((s) => s + 30);
      setSbFeedback('correct');
      recordGameScore('Sentence Builder', 30, 20);
    } else {
      playWrongSound(soundMuted);
      setSbFeedback('wrong');
    }
  };

  // Speed Quiz handlers
  const startSpeedQuiz = () => {
    setSqIdx(0);
    setSqScore(0);
    setSqCombo(0);
    setSqTime(60);
    setSqFinished(false);
    setSqFlash(null);
    setSqRunning(true);
  };

  const answerSpeedQuiz = (optIdx) => {
    if (!sqRunning) return;
    const q = games.speedQuiz[sqIdx % games.speedQuiz.length];
    if (optIdx === q.correct) {
      playCorrectSound(soundMuted);
      const nextCombo = sqCombo + 1;
      const pts = 10 * Math.min(3, 1 + Math.floor(nextCombo / 3));
      setSqCombo(nextCombo);
      setSqScore((s) => s + pts);
      setSqFlash('correct');
    } else {
      playWrongSound(soundMuted);
      setSqCombo(0);
      setSqFlash('wrong');
    }
    setTimeout(() => {
      setSqFlash(null);
      setSqIdx((i) => (i + 1) % games.speedQuiz.length);
    }, 260);
  };

  const leaderboard = [...data.students]
    .filter((s) => s.groupId === currentStudent?.groupId)
    .sort((a, b) => b.xp - a.xp);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
            {tr.studentPages.gamesTitle}
          </h1>
          <p className={`text-sm text-slate-500 dark:text-slate-400 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Play 7 interactive mini-games (flashcards, memory, word guess, dictation & speed quiz), earn XP, and climb your group leaderboard.'
              : 'العب 7 ألعاب تفاعلية (فلاش كاردز، ميموري، تخمين، إملاء، وسرعة) واكسب نقط XP ونافس جروبك'}
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto max-w-full no-scrollbar bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-2xl shadow-xs">
          {[
            { id: 'flashcards', label: 'Flashcard Blitz', icon: Layers, tag: 'New' },
            { id: 'memory', label: 'Memory Match', icon: Grid2x2, tag: 'New' },
            { id: 'guess', label: 'Word Guess', icon: Heart, tag: 'New' },
            { id: 'listen', label: 'Listen & Spell', icon: Volume2, tag: 'New' },
            { id: 'scramble', label: 'Word Scramble', icon: Puzzle },
            { id: 'sentence', label: 'Sentence Builder', icon: Zap },
            { id: 'speed', label: '60s Speed Quiz', icon: Timer },
          ].map((g) => {
            const Icon = g.icon;
            const active = activeGame === g.id;
            return (
              <motion.button
                key={g.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveGame(g.id)}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition ${
                  active
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-brand-gold' : ''}`} />
                <span>{g.label}</span>
                {g.tag && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                      active
                        ? 'bg-brand-gold text-brand-navy'
                        : 'bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-brand-gold'
                    }`}
                  >
                    {g.tag}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 min-w-0">
        {/* Game Stage (kept LTR so English words/tiles never invert in RTL) */}
        <div
          dir="ltr"
          className="min-w-0 lg:col-span-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 sm:p-6 shadow-card text-left"
        >
          <AnimatePresence mode="wait">
            <PageTransition key={activeGame}>
          {activeGame === 'flashcards' && (
            <FlashcardBlitzGame
              cards={games.flashcardBlitz || []}
              soundMuted={soundMuted}
              recordGameScore={recordGameScore}
              addNote={addNote}
            />
          )}

          {activeGame === 'memory' && (
            <MemoryMatchGame
              pairs={games.memoryPairs || []}
              soundMuted={soundMuted}
              recordGameScore={recordGameScore}
            />
          )}

          {activeGame === 'guess' && (
            <WordGuessGame
              bank={games.wordGuessBank || []}
              soundMuted={soundMuted}
              recordGameScore={recordGameScore}
            />
          )}

          {activeGame === 'listen' && (
            <ListenSpellGame
              bank={games.listenSpellBank || []}
              soundMuted={soundMuted}
              recordGameScore={recordGameScore}
            />
          )}

          {/* 1. WORD SCRAMBLE */}
          {activeGame === 'scramble' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start sm:items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold">Word Scramble</h2>
                  <p className="text-xs text-slate-500">Unscramble lesson vocabulary before time runs out!</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span className="whitespace-nowrap px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-brand-gold text-xs font-extrabold">
                    Score: {scrScore}
                  </span>
                  <span
                    className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-extrabold font-mono ${
                      scrTime <= 10 ? 'bg-red-100 text-red-700' : 'bg-blue-50 text-brand-primary dark:bg-blue-950/60 dark:text-blue-300'
                    }`}
                  >
                    00:{String(scrTime).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {!scrRunning ? (
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-8 text-center space-y-4">
                  <Trophy className="w-12 h-12 text-brand-gold mx-auto" />
                  <h3 className="text-xl font-extrabold">
                    {scrTime === 0 ? `Time’s Up! Final Score: ${scrScore}` : 'Ready to Scramble?'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Type or tap the shuffled letters to spell as many words as possible in 45 seconds.
                  </p>
                  <button
                    type="button"
                    onClick={startScramble}
                    className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-6 py-3 text-sm font-extrabold"
                  >
                    {scrTime === 0 ? 'Play Again' : 'Start 45s Challenge'}
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 py-4">
                    {scrLetters.map((letter, idx) => (
                      <button
                        key={`${letter}-${idx}`}
                        type="button"
                        onClick={() => setScrGuess((g) => g + letter)}
                        className="w-9 h-10 sm:w-11 sm:h-12 rounded-xl bg-brand-primary hover:bg-brand-navy text-white text-base sm:text-lg font-extrabold shadow-sm active:scale-95 transition"
                      >
                        {letter}
                      </button>
                    ))}
                  </div>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setScrShowHint((h) => !h)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary dark:text-brand-gold hover:underline"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {scrShowHint ? games.scrambleWords[scrIdx].clue : 'Need a clue?'}
                    </button>
                  </div>

                  <form onSubmit={handleScrambleCheck} className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={scrGuess}
                      onChange={(e) => {
                        setScrGuess(e.target.value.toUpperCase());
                        setScrFeedback(null);
                      }}
                      placeholder="Type the word..."
                      className={`w-full min-w-0 flex-1 rounded-xl border-2 px-4 py-3 text-center text-base font-extrabold tracking-widest uppercase focus:outline-none ${
                        scrFeedback === 'correct'
                          ? 'border-brand-emerald bg-emerald-50 dark:bg-emerald-950/40'
                          : scrFeedback === 'wrong'
                          ? 'border-brand-coral bg-red-50 dark:bg-red-950/40'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800'
                      }`}
                    />
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="submit"
                        className="flex-1 sm:flex-none px-5 py-3 rounded-xl bg-brand-gold hover:bg-amber-300 text-brand-navy text-sm font-extrabold"
                      >
                        Check
                      </button>
                      <button
                        type="button"
                        onClick={() => setScrGuess('')}
                        className="px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500"
                        title="Clear"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* 2. SENTENCE BUILDER */}
          {activeGame === 'sentence' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start sm:items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold">Sentence Builder</h2>
                  <p className="text-xs text-slate-500">Tap the shuffled word tiles in order to build natural English.</p>
                </div>
                <span className="whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-brand-gold text-xs font-extrabold">
                  Round {sbIdx + 1}/{games.sentenceBuilder.length} • {sbScore} pts
                </span>
              </div>

              {/* Answer Drop Zone */}
              <div
                className={`min-h-[84px] rounded-2xl border-2 border-dashed p-4 flex flex-wrap gap-2 items-center ${
                  sbFeedback === 'correct'
                    ? 'border-brand-emerald bg-emerald-50/70 dark:bg-emerald-950/30'
                    : sbFeedback === 'wrong'
                    ? 'border-brand-coral bg-red-50/70 dark:bg-red-950/30'
                    : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50'
                }`}
              >
                {sbPlaced.length === 0 ? (
                  <span className="text-xs text-slate-400">Tap words below to place them here...</span>
                ) : (
                  sbPlaced.map((tile) => (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => returnTile(tile)}
                      className="px-3 py-1.5 rounded-xl bg-brand-primary text-white text-sm font-bold shadow-xs hover:bg-brand-navy"
                    >
                      {tile.text}
                    </button>
                  ))
                )}
              </div>

              {/* Word Bank */}
              <div className="flex flex-wrap gap-2">
                {sbBank.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => pickTile(tile)}
                    className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand-primary text-sm font-bold shadow-xs transition"
                  >
                    {tile.text}
                  </button>
                ))}
              </div>

              {sbFeedback === 'correct' && (
                <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 text-xs font-bold">
                  ✓ Spot on! Grammar Tip: {games.sentenceBuilder[sbIdx].tip}
                </div>
              )}
              {sbFeedback === 'wrong' && (
                <div className="p-3 rounded-xl bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-300 text-xs font-bold">
                  Not quite—tap a word above to move it back and try again!
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  disabled={sbBank.length > 0}
                  onClick={checkSentence}
                  className="px-5 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-navy disabled:opacity-40 text-white text-xs font-extrabold"
                >
                  Check Sentence
                </button>
                <button
                  type="button"
                  onClick={() => loadSentenceRound(sbIdx + 1)}
                  className="px-4 py-2.5 rounded-xl bg-brand-gold hover:bg-amber-300 text-brand-navy text-xs font-extrabold"
                >
                  Next Sentence →
                </button>
              </div>
            </div>
          )}

          {/* 3. 60-SECOND SPEED QUIZ */}
          {activeGame === 'speed' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start sm:items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold">60-Second Speed Quiz</h2>
                  <p className="text-xs text-slate-500">Answer fast to build up to a 3x combo multiplier!</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {sqCombo >= 2 && (
                    <span className="whitespace-nowrap inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-orange-100 text-orange-700 text-xs font-extrabold">
                      <Flame className="w-3.5 h-3.5" />
                      {sqCombo}x Combo
                    </span>
                  )}
                  <span className="whitespace-nowrap px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-brand-gold text-xs font-extrabold">
                    {sqScore} pts
                  </span>
                  <span className="whitespace-nowrap px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-blue-300 text-xs font-extrabold font-mono">
                    00:{String(sqTime).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {!sqRunning ? (
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-8 text-center space-y-4">
                  <Zap className="w-12 h-12 text-brand-gold mx-auto fill-brand-gold" />
                  <h3 className="text-xl font-extrabold">
                    {sqFinished ? `Final Score: ${sqScore} Points!` : '60-Second Rapid Fire'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Test your reflexes on everyday vocabulary, idioms, and B1 grammar.
                  </p>
                  <button
                    type="button"
                    onClick={startSpeedQuiz}
                    className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-6 py-3 text-sm font-extrabold"
                  >
                    {sqFinished ? 'Play Again' : 'Start 60s Blitz'}
                  </button>
                </div>
              ) : (
                <div
                  className={`p-5 rounded-2xl border-2 transition space-y-4 ${
                    sqFlash === 'correct'
                      ? 'border-brand-emerald bg-emerald-50/50 dark:bg-emerald-950/20'
                      : sqFlash === 'wrong'
                      ? 'border-brand-coral bg-red-50/50 dark:bg-red-950/20'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50'
                  }`}
                >
                  <p className="text-base font-extrabold">
                    {games.speedQuiz[sqIdx % games.speedQuiz.length].q}
                  </p>
                  <div className="grid gap-2.5">
                    {games.speedQuiz[sqIdx % games.speedQuiz.length].options.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => answerSpeedQuiz(idx)}
                        className="w-full text-left px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-brand-primary hover:bg-blue-50/50 dark:hover:bg-slate-800 text-sm font-bold transition"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
            </PageTransition>
          </AnimatePresence>
        </div>

        {/* Live Group Leaderboard */}
        <aside className="min-w-0 lg:col-span-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-card space-y-4 h-fit">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-extrabold flex items-center gap-2">
              <Crown className="w-5 h-5 text-brand-gold shrink-0" />
              Group Leaderboard
            </h3>
            <span className="text-xs font-bold text-slate-400 shrink-0 whitespace-nowrap">B1-Evening</span>
          </div>

          <div className="space-y-2.5">
            {leaderboard.map((stu, idx) => {
              const isMe = stu.id === currentStudent?.id;
              return (
                <div
                  key={stu.id}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl border ${
                    isMe
                      ? 'bg-blue-50/80 dark:bg-blue-950/40 border-brand-primary/40'
                      : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/70 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 ${
                        idx === 0
                          ? 'bg-brand-gold text-brand-navy'
                          : idx === 1
                          ? 'bg-slate-300 text-slate-800'
                          : idx === 2
                          ? 'bg-amber-700 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">
                        {stu.name} {isMe ? '(You)' : ''}
                      </p>
                      <p className="text-[10px] text-slate-500">{stu.streak}d streak</p>
                    </div>
                  </div>
                  <span className="shrink-0 whitespace-nowrap text-xs font-extrabold text-brand-primary dark:text-brand-gold tabular-nums">
                    {stu.xp.toLocaleString()} XP
                  </span>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
