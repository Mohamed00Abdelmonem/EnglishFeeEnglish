import React, { useState } from 'react';
import { ArrowRight, Heart, HelpCircle, RotateCcw } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { playCorrectSound, playSuccessSound, playWrongSound } from '../../../utils/sound';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const MAX_LIVES = 6;

export default function WordGuessGame({ bank = [], soundMuted, recordGameScore }) {
  const { lang } = useApp();
  const [idx, setIdx] = useState(0);
  const [guessed, setGuessed] = useState([]);
  const [score, setScore] = useState(0);
  const [showArabic, setShowArabic] = useState(false);

  const current = bank[idx % bank.length] || {
    word: 'FLUENCY',
    clue: 'Speaking smoothly without translating',
    arabicHint: 'الطلاقة',
    category: 'Speaking',
  };
  const target = current.word.toUpperCase();

  const wrongGuesses = guessed.filter((ch) => !target.includes(ch));
  const livesLeft = Math.max(0, MAX_LIVES - wrongGuesses.length);
  const isWon = target.split('').every((ch) => guessed.includes(ch));
  const isLost = livesLeft === 0 && !isWon;

  const handleGuess = (letter) => {
    if (isWon || isLost || guessed.includes(letter)) return;
    const nextGuessed = [...guessed, letter];
    setGuessed(nextGuessed);

    if (target.includes(letter)) {
      const allFound = target.split('').every((ch) => nextGuessed.includes(ch));
      if (allFound) {
        playSuccessSound(soundMuted);
        const pts = 20 + livesLeft * 5;
        setScore((s) => s + pts);
        recordGameScore('Word Guess', pts, 25);
      } else {
        playCorrectSound(soundMuted);
      }
    } else {
      playWrongSound(soundMuted);
    }
  };

  const nextWord = () => {
    setIdx((i) => (i + 1) % bank.length);
    setGuessed([]);
    setShowArabic(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold">Mystery Word Guess</h2>
          <p className={`text-xs text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Guess the word letter by letter before you run out of 6 hearts!'
              : 'خمّن الكلمة حرف بحرف قبل ما تخلص الـ 6 قلوب!'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-50 dark:bg-red-950/40">
            {[...Array(MAX_LIVES)].map((_, i) => (
              <Heart
                key={i}
                className={`w-4 h-4 transition ${
                  i < livesLeft
                    ? 'text-brand-coral fill-brand-coral'
                    : 'text-slate-300 dark:text-slate-700'
                }`}
              />
            ))}
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-brand-gold text-xs font-extrabold">
            {score} pts
          </span>
        </div>
      </div>

      {/* Clue Card */}
      <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase text-brand-primary dark:text-brand-gold">
            {current.category}
          </span>
          <p className="text-sm font-bold mt-0.5">Clue: {current.clue}</p>
          {lang !== 'en' && showArabic && (
            <p className="text-xs font-arabic font-bold text-amber-600 dark:text-brand-gold mt-1">
              <span className="font-sans text-slate-600 dark:text-slate-300">Tip:</span> {current.arabicHint}
            </p>
          )}
        </div>
        {lang !== 'en' && (
          <button
            type="button"
            onClick={() => setShowArabic((s) => !s)}
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary dark:text-brand-gold hover:underline shrink-0"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            {showArabic ? 'Hide Arabic Hint' : 'Arabic Hint'}
          </button>
        )}
      </div>

      {/* Letter Slots */}
      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 py-3">
        {target.split('').map((ch, i) => {
          const revealed = guessed.includes(ch) || isLost;
          return (
            <div
              key={`${ch}-${i}`}
              className={`w-8 h-10 sm:w-11 sm:h-12 rounded-xl border-2 flex items-center justify-center text-base sm:text-lg font-extrabold transition ${
                isWon
                  ? 'border-brand-emerald bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                  : isLost && !guessed.includes(ch)
                  ? 'border-brand-coral bg-red-50 dark:bg-red-950/40 text-brand-coral'
                  : revealed
                  ? 'border-brand-primary bg-blue-50 dark:bg-blue-950/50 text-brand-primary dark:text-white'
                  : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
              }`}
            >
              {revealed ? ch : ''}
            </div>
          );
        })}
      </div>

      {/* Win / Loss Banner */}
      {(isWon || isLost) && (
        <div
          className={`p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 ${
            isWon
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800'
              : 'bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800'
          }`}
        >
          <p className="text-sm font-extrabold">
            {isWon
              ? `Awesome! You solved "${target}" (+25 XP)`
              : `Out of hearts! The word was "${target}".`}
          </p>
          <button
            type="button"
            onClick={nextWord}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-primary hover:bg-brand-navy text-white px-4 py-2 text-xs font-extrabold"
          >
            Next Word
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* A-Z Keyboard */}
      <div className="flex flex-wrap justify-center gap-1 sm:gap-1.5">
        {ALPHABET.map((letter) => {
          const used = guessed.includes(letter);
          const hit = used && target.includes(letter);
          const miss = used && !target.includes(letter);
          return (
            <button
              key={letter}
              type="button"
              disabled={used || isWon || isLost}
              onClick={() => handleGuess(letter)}
              className={`w-8 h-9 sm:w-9 sm:h-10 rounded-lg text-xs sm:text-sm font-extrabold transition ${
                hit
                  ? 'bg-brand-emerald text-white'
                  : miss
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 opacity-50'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand-primary hover:bg-blue-50/60 dark:hover:bg-slate-700'
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={nextWord}
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-brand-primary"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Skip to another word
        </button>
      </div>
    </div>
  );
}
