import React, { useMemo, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Flame,
  Layers,
  RotateCcw,
  RotateCw,
  Shuffle,
  Trophy,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { speakText } from '../../../utils/speech';
import { playCorrectSound, playSuccessSound } from '../../../utils/sound';

function shuffleList(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function FlashcardBlitzGame({
  cards = [],
  soundMuted,
  recordGameScore,
  addNote,
}) {
  const { lang } = useApp();
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(cards.map((c) => c.category)))],
    [cards]
  );

  const [category, setCategory] = useState('All');
  const [deck, setDeck] = useState(() => shuffleList(cards));
  const [flipped, setFlipped] = useState(false);
  const [masteredCount, setMasteredCount] = useState(0);
  const [totalGoal, setTotalGoal] = useState(cards.length);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [completed, setCompleted] = useState(false);

  const startDeck = (selectedCat = category) => {
    const filtered =
      selectedCat === 'All' ? cards : cards.filter((c) => c.category === selectedCat);
    const shuffled = shuffleList(filtered);
    setCategory(selectedCat);
    setDeck(shuffled);
    setTotalGoal(shuffled.length);
    setMasteredCount(0);
    setStreak(0);
    setScore(0);
    setFlipped(false);
    setCompleted(false);
  };

  const currentCard = deck[0] || null;

  const handleSpeak = (e) => {
    e.stopPropagation();
    if (!currentCard) return;
    setSpeaking(true);
    speakText(`${currentCard.word}. ${currentCard.example}`, {
      onEnd: () => setSpeaking(false),
    });
  };

  const handleGotIt = () => {
    if (!currentCard) return;
    playCorrectSound(soundMuted);
    const nextStreak = streak + 1;
    const pts = 15 + Math.min(15, nextStreak * 2);
    const nextScore = score + pts;
    const nextMastered = masteredCount + 1;

    setStreak(nextStreak);
    setScore(nextScore);
    setMasteredCount(nextMastered);
    setFlipped(false);

    const remaining = deck.slice(1);
    setDeck(remaining);

    if (remaining.length === 0) {
      setCompleted(true);
      playSuccessSound(soundMuted);
      recordGameScore('Flashcard Blitz', nextScore, Math.max(20, Math.round(nextScore / 4)));
    }
  };

  const handleReviewAgain = () => {
    if (!currentCard) return;
    setStreak(0);
    setFlipped(false);
    if (deck.length > 1) {
      setDeck([...deck.slice(1), currentCard]);
    }
  };

  const progress = totalGoal > 0 ? Math.round((masteredCount / totalGoal) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Layers className="w-5 h-5 text-brand-primary dark:text-brand-gold" />
            Flashcard Blitz
          </h2>
          <p className={`text-xs text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Flip the card, listen to pronunciation, and tap "I Got It" to earn XP!'
              : 'اقلب الكارت، اسمع النطق، ولو افتكرته دوس "I Got It" واكسب XP!'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-orange-100 text-orange-700 text-xs font-extrabold">
              <Flame className="w-3.5 h-3.5" />
              {streak} Streak
            </span>
          )}
          <span className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-brand-gold text-xs font-extrabold">
            {score} pts
          </span>
        </div>
      </div>

      {/* Category Filter Pills & Shuffle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => startDeck(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                category === cat
                  ? 'bg-brand-primary text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => startDeck(category)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:border-brand-primary"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Shuffle Deck
        </button>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-[11px] font-bold text-slate-500">
          <span>
            Mastered {masteredCount} of {totalGoal} cards
          </span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#1D35B3] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {completed || !currentCard ? (
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-8 text-center space-y-4">
          <Trophy className="w-12 h-12 text-brand-gold mx-auto" />
          <h3 className="text-xl font-extrabold">
            Deck Cleared! Score: {score} Points
          </h3>
          <p className={`text-xs text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Awesome! You cleared every card in this deck and earned XP.'
              : 'عاش! خلصت كل الكروت في المجموعة دي واخدت نقط XP على طول.'}
          </p>
          <button
            type="button"
            onClick={() => startDeck(category)}
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-6 py-3 text-sm font-extrabold"
          >
            <RotateCcw className="w-4 h-4 text-brand-gold" />
            Play Deck Again
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* 3D Interactive Flashcard */}
          <div className="perspective h-64 sm:h-72 max-w-xl mx-auto">
            <div
              onClick={() => setFlipped((f) => !f)}
              className={`relative w-full h-full cursor-pointer transition-transform duration-500 preserve-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 sm:p-6 shadow-card flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-brand-gold text-xs font-extrabold">
                    {currentCard.category}
                  </span>
                  <button
                    type="button"
                    onClick={handleSpeak}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                      speaking
                        ? 'bg-brand-gold text-brand-navy'
                        : 'bg-brand-primary text-white hover:bg-brand-navy'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Listen
                  </button>
                </div>

                <div className="text-center space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    {currentCard.word}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-mono">{currentCard.ipa}</p>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-400">
                  <RotateCw className="w-3.5 h-3.5" />
                  Tap card to flip & see meaning
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-[#16288A] text-white p-4 sm:p-6 shadow-card flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                    Meaning & Context
                  </span>
                  {addNote && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addNote({
                          title: currentCard.word,
                          folder: 'Restaurant & Dining',
                          tags: ['#Vocabulary'],
                          color: 'gold',
                          content:
                            lang === 'en'
                              ? `${currentCard.meaning}\nExample: ${currentCard.example}`
                              : `${currentCard.meaning}\nArabic: ${currentCard.arabicHint}\nExample: ${currentCard.example}`,
                        });
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-bold"
                    >
                      <BookmarkPlus className="w-3.5 h-3.5" />
                      Save Note
                    </button>
                  )}
                </div>

                <div className="space-y-2 text-center">
                  <p className="text-base sm:text-lg font-extrabold leading-snug">
                    {currentCard.meaning}
                  </p>
                  {lang !== 'en' && currentCard.arabicHint && (
                    <p className="text-sm font-arabic font-bold text-brand-gold">
                      <span className="font-sans text-xs uppercase tracking-wider text-blue-200">Tip:</span> {currentCard.arabicHint}
                    </p>
                  )}
                </div>

                <p className="text-xs sm:text-sm italic text-blue-100 text-center bg-white/10 rounded-xl px-3 py-2">
                  “{currentCard.example}”
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="max-w-xl mx-auto grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleReviewAgain}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 dark:border-slate-700 hover:border-brand-gold py-3 text-sm font-extrabold text-slate-700 dark:text-slate-200 transition"
            >
              <RotateCcw className="w-4 h-4 text-amber-500" />
              Review Again
            </button>
            <button
              type="button"
              onClick={handleGotIt}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-emerald hover:bg-emerald-600 text-white py-3 text-sm font-extrabold shadow transition"
            >
              <Check className="w-4 h-4" />
              I Got It (+XP)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
