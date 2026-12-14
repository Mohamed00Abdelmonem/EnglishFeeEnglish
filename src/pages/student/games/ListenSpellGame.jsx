import React, { useState } from 'react';
import { ArrowRight, HelpCircle, Volume2 } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { speakText } from '../../../utils/speech';
import { playCorrectSound, playWrongSound } from '../../../utils/sound';

export default function ListenSpellGame({ bank = [], soundMuted, recordGameScore }) {
  const { lang } = useApp();
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState(null); // 'correct' | 'wrong' | null
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const current = bank[idx % bank.length] || {
    word: 'restaurant',
    hint: 'Place where you order meals',
    example: 'Let’s book a cozy restaurant by the Nile.',
  };

  const playWord = (rate = 0.95) => {
    speakText(current.word, { rate });
  };

  const handleCheck = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    if (input.trim().toLowerCase() === current.word.toLowerCase()) {
      playCorrectSound(soundMuted);
      const nextStreak = streak + 1;
      const pts = 20 + Math.min(15, nextStreak * 3);
      setStreak(nextStreak);
      setScore((s) => s + pts);
      setStatus('correct');
      recordGameScore('Listen & Spell', pts, 20);
    } else {
      playWrongSound(soundMuted);
      setStreak(0);
      setStatus('wrong');
    }
  };

  const nextRound = () => {
    const nextIdx = (idx + 1) % bank.length;
    setIdx(nextIdx);
    setInput('');
    setStatus(null);
    setShowHint(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-brand-primary dark:text-brand-gold" />
            Listen & Spell
          </h2>
          <p className={`text-xs text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Listen to the English word and type the exact spelling to sharpen listening & accuracy.'
              : 'اسمع الكلمة بالانجلش واكتبها بالإملاء الصح علشان تقوي مهارة السمع والكتابة'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-blue-300 text-xs font-extrabold">
            Word {idx + 1}/{bank.length}
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-brand-gold text-xs font-extrabold">
            {score} pts
          </span>
        </div>
      </div>

      {/* Audio Buttons */}
      <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-6 text-center space-y-4">
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => playWord(0.95)}
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-6 py-3 text-sm font-extrabold shadow"
          >
            <Volume2 className="w-5 h-5 text-brand-gold" />
            Listen (Normal)
          </button>
          <button
            type="button"
            onClick={() => playWord(0.68)}
            className="inline-flex items-center gap-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-brand-primary px-5 py-3 text-sm font-bold"
          >
            <Volume2 className="w-4 h-4 text-brand-primary dark:text-brand-gold opacity-70" />
            Slow (0.7x)
          </button>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary dark:text-brand-gold hover:underline"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            {showHint
              ? `${current.hint} (${current.word.length} letters)`
              : 'Show meaning & letter count'}
          </button>
        </div>
      </div>

      <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (status) setStatus(null);
          }}
          placeholder="Type what you heard..."
          className={`flex-1 rounded-2xl border-2 px-4 py-3 text-base font-bold focus:outline-none ${
            status === 'correct'
              ? 'border-brand-emerald bg-emerald-50 dark:bg-emerald-950/40'
              : status === 'wrong'
              ? 'border-brand-coral bg-red-50 dark:bg-red-950/40'
              : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800'
          }`}
        />
        {status === 'correct' ? (
          <button
            type="button"
            onClick={nextRound}
            className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-2xl bg-brand-gold hover:bg-amber-300 text-brand-navy text-sm font-extrabold"
          >
            Next Word
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white text-sm font-extrabold"
          >
            Check Spelling
          </button>
        )}
      </form>

      {status === 'correct' && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-200">
          ✓ Spot on! “{current.example}” (+20 XP)
        </div>
      )}
      {status === 'wrong' && (
        <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs font-bold text-red-700 dark:text-red-300 flex items-center justify-between gap-2">
          <span>Not quite—listen slowly and try again, or skip to reveal!</span>
          <button
            type="button"
            onClick={() => setInput(current.word)}
            className="underline font-extrabold shrink-0"
          >
            Reveal
          </button>
        </div>
      )}
    </div>
  );
}
