import React, { useEffect, useState } from 'react';
import { Grid2x2, RotateCcw, Trophy } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { playCorrectSound, playSuccessSound, playWrongSound } from '../../../utils/sound';

function shuffleCards(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildBoard(pairs) {
  const chosen = shuffleCards(pairs).slice(0, 6);
  const deck = [];
  chosen.forEach((p) => {
    deck.push({ uid: `${p.id}-w`, pairId: p.id, kind: 'word', text: p.word });
    deck.push({ uid: `${p.id}-m`, pairId: p.id, kind: 'meaning', text: p.meaning });
  });
  return shuffleCards(deck);
}

export default function MemoryMatchGame({ pairs = [], soundMuted, recordGameScore }) {
  const { lang } = useApp();
  const [board, setBoard] = useState(() => buildBoard(pairs));
  const [selected, setSelected] = useState([]);
  const [matchedIds, setMatchedIds] = useState([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [locked, setLocked] = useState(false);
  const [won, setWon] = useState(false);

  useEffect(() => {
    if (won) return undefined;
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [won]);

  const dealNewGame = () => {
    setBoard(buildBoard(pairs));
    setSelected([]);
    setMatchedIds([]);
    setMoves(0);
    setSeconds(0);
    setLocked(false);
    setWon(false);
  };

  const handleCardClick = (card) => {
    if (locked || won) return;
    if (matchedIds.includes(card.pairId)) return;
    if (selected.some((c) => c.uid === card.uid)) return;

    const nextSelected = [...selected, card];
    setSelected(nextSelected);

    if (nextSelected.length === 2) {
      setLocked(true);
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [first, second] = nextSelected;

      if (first.pairId === second.pairId && first.kind !== second.kind) {
        playCorrectSound(soundMuted);
        const nextMatched = [...matchedIds, first.pairId];
        setMatchedIds(nextMatched);
        setSelected([]);
        setLocked(false);

        if (nextMatched.length === 6) {
          setWon(true);
          playSuccessSound(soundMuted);
          const finalScore = Math.max(40, 180 - nextMoves * 6 - seconds);
          recordGameScore('Memory Pair Match', finalScore, 35);
        }
      } else {
        playWrongSound(soundMuted);
        setTimeout(() => {
          setSelected([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Grid2x2 className="w-5 h-5 text-brand-primary dark:text-brand-gold" />
            Memory Pair Match
          </h2>
          <p className={`text-xs text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Match every word with its meaning in as few moves as possible!'
              : 'وصّل كل كلمة بالمعنى بتاعها في أقل عدد محاولات!'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
            Pairs: {matchedIds.length}/6
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-brand-gold text-xs font-extrabold">
            Moves: {moves}
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-blue-300 text-xs font-extrabold font-mono">
            {seconds}s
          </span>
          <button
            type="button"
            onClick={dealNewGame}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-brand-primary text-slate-500"
            title="Deal new pairs"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {won ? (
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-8 text-center space-y-4">
          <Trophy className="w-12 h-12 text-brand-gold mx-auto" />
          <h3 className="text-xl font-extrabold">
            All 6 Pairs Matched in {moves} Moves ({seconds}s)!
          </h3>
          <p className="text-xs text-slate-500">+35 XP added to your profile and leaderboard.</p>
          <button
            type="button"
            onClick={dealNewGame}
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-6 py-3 text-sm font-extrabold"
          >
            <RotateCcw className="w-4 h-4 text-brand-gold" />
            Deal 6 New Pairs
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {board.map((card) => {
            const isMatched = matchedIds.includes(card.pairId);
            const isFlipped = isMatched || selected.some((c) => c.uid === card.uid);

            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleCardClick(card)}
                className={`h-24 sm:h-28 rounded-2xl border-2 p-2 sm:p-3 text-center flex flex-col items-center justify-center transition-all duration-200 ${
                  isMatched
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-brand-emerald text-emerald-800 dark:text-emerald-200'
                    : isFlipped
                    ? card.kind === 'word'
                      ? 'bg-brand-primary text-white border-brand-primary shadow-md'
                      : 'bg-amber-50 dark:bg-amber-950/50 border-brand-gold text-slate-900 dark:text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-brand-primary/60 text-slate-400'
                }`}
              >
                {isFlipped ? (
                  <>
                    <span
                      className={`text-[9px] font-extrabold uppercase tracking-wider mb-1 ${
                        isMatched
                          ? 'text-emerald-600 dark:text-emerald-300'
                          : card.kind === 'word'
                          ? 'text-brand-gold'
                          : 'text-brand-primary dark:text-brand-gold'
                      }`}
                    >
                      {card.kind}
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold leading-tight">
                      {card.text}
                    </span>
                  </>
                ) : (
                  <span className="text-sm font-extrabold tracking-widest text-slate-300 dark:text-slate-600">EFE</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
