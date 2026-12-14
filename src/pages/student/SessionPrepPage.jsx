import React, { useState } from 'react';
import {
  BookOpenCheck,
  BookmarkPlus,
  CheckCircle2,
  Circle,
  MessageSquare,
  Play,
  Square,
  Target,
  Video,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AnimatedProgressBar, AudioEqualizer } from '../../components/common/MotionPrimitives';
import { speakText, stopSpeech } from '../../utils/speech';

export default function SessionPrepPage() {
  const { data, togglePrepStep, saveIceBreakerAnswer, addNote, lang, tr } = useApp();
  const prep = data.sessionPrep;

  const [speakingWordId, setSpeakingWordId] = useState(null);
  const [mediaMode, setMediaMode] = useState('dialogue'); // 'dialogue' | 'video'
  const [playingDialogue, setPlayingDialogue] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState(-1);
  const [saveLabel, setSaveLabel] = useState('Auto-saved in browser ✓');

  const steps = prep.completedSteps || [false, false, false, false];
  const completedCount = steps.filter(Boolean).length;
  const readiness = Math.round((completedCount / 4) * 100);

  const handleSpeakVocab = (item) => {
    setSpeakingWordId(item.id);
    speakText(`${item.word}. ${item.example}`, {
      onEnd: () => setSpeakingWordId(null),
    });
  };

  const handleSaveWordToNotes = (item) => {
    addNote({
      title: `Prep Word: ${item.word}`,
      folder: 'Restaurant & Dining',
      tags: ['#Vocabulary', '#Phrases'],
      color: 'blue',
      content:
        lang === 'en'
          ? `${item.word} (${item.ipa})\nMeaning: ${item.meaning}\nExample: ${item.example}`
          : `${item.word} (${item.ipa})\nMeaning: ${item.meaning}\nArabic: ${item.arabicHint}\nExample: ${item.example}`,
    });
  };

  const handlePlayDialogue = () => {
    if (playingDialogue) {
      stopSpeech();
      setPlayingDialogue(false);
      setActiveLineIdx(-1);
      return;
    }

    const lines = prep.warmupDialogue || [];
    if (!lines.length) return;

    setPlayingDialogue(true);
    let idx = 0;

    const speakNext = () => {
      if (idx >= lines.length) {
        setPlayingDialogue(false);
        setActiveLineIdx(-1);
        return;
      }
      setActiveLineIdx(idx);
      const line = lines[idx];
      idx += 1;
      speakText(line.text || line.line, {
        rate: 0.94,
        onEnd: speakNext,
      });
    };

    speakNext();
  };

  const handleIceBreakerChange = (e) => {
    setSaveLabel('Saving...');
    saveIceBreakerAnswer(e.target.value);
    setTimeout(() => setSaveLabel('Auto-saved in browser ✓'), 350);
  };

  return (
    <div className="space-y-6">
      {/* Header & Live Readiness Bar */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-brand-primary dark:text-brand-gold uppercase tracking-wider">
              <BookOpenCheck className="w-4 h-4" />
              {tr.studentPages.prepTitle} • #{prep.sessionNumber}
            </div>
            <h1 className="text-2xl font-extrabold mt-1">{prep.topic}</h1>
            <p className={`text-sm text-slate-500 dark:text-slate-400 mt-0.5 ${lang === 'en' ? '' : 'font-arabic'}`}>
              {(lang === 'en' ? prep.englishSubtitle : prep.arabicSubtitle) && (
                <>
                  {lang === 'en' ? prep.englishSubtitle : prep.arabicSubtitle} •{' '}
                </>
              )}
              <span className="font-sans font-semibold">{prep.dateLabel}</span>
            </p>
          </div>

          <div className="md:w-72 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span>Class Readiness</span>
              <span className={readiness === 100 ? 'text-brand-emerald' : 'text-brand-primary dark:text-brand-gold'}>
                {readiness}% ({completedCount}/4 Steps)
              </span>
            </div>
            <AnimatedProgressBar
              percent={readiness}
              heightClass="h-3"
              barClass={
                readiness === 100
                  ? 'bg-brand-emerald'
                  : 'bg-[#1D35B3]'
              }
            />
          </div>
        </div>
      </section>

      {/* Step 1: Session Goals & Overview */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-brand-gold flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold">1. Session Goals & Overview</h2>
              <p className={`text-xs text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
                {lang === 'en'
                  ? 'What will we practice in the upcoming session?'
                  : 'هنتعلم إيه في السيشن الجاي؟'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => togglePrepStep(0)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              steps[0]
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-brand-primary hover:text-white'
            }`}
          >
            {steps[0] ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
            {steps[0] ? 'Completed' : 'Mark Ready'}
          </button>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {(prep.goals || []).map((goal, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700 text-sm"
            >
              <span className="w-6 h-6 rounded-full bg-brand-primary text-white text-xs font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <span className="text-slate-700 dark:text-slate-200">{goal}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Step 2: Key Vocabulary Flashcards */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold">
              2. Key Vocabulary Flashcards ({prep.vocabulary?.length || 0} Words)
            </h2>
            <p className={`text-xs text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
              {lang === 'en'
                ? 'Listen to native pronunciation and save key phrases to your notes before class'
                : 'اسمع النطق الصح واحفظ الكلمات المهمة في دفترك قبل الحصة'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => togglePrepStep(1)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              steps[1]
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-brand-primary hover:text-white'
            }`}
          >
            {steps[1] ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
            {steps[1] ? 'Reviewed All Words' : 'Mark Vocabulary Ready'}
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(prep.vocabulary || []).map((item) => {
            const isSpeaking = speakingWordId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 flex flex-col justify-between space-y-3 hover:border-brand-primary/50 transition"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-primary dark:text-brand-gold">
                        {item.pos} • {item.ipa}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {item.word}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSpeakVocab(item)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition ${
                        isSpeaking
                          ? 'bg-brand-gold text-brand-navy scale-105'
                          : 'bg-brand-primary text-white hover:bg-brand-navy'
                      }`}
                      aria-label={`Pronounce ${item.word}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300">{item.meaning}</p>
                  {lang !== 'en' && item.arabicHint && (
                    <p className="text-xs font-arabic font-semibold text-amber-700 dark:text-brand-gold">
                      <span className="font-sans font-bold text-slate-700 dark:text-slate-200">Note:</span> {item.arabicHint}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-700 space-y-2">
                  <p className="text-xs italic text-slate-500 dark:text-slate-400">
                    “{item.example}”
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSaveWordToNotes(item)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-primary dark:text-blue-300 hover:underline"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5" />
                    Save to My Notes
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Step 3: Warm-up Media */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-brand-gold flex items-center justify-center">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold">3. Warm-up Media & Listening</h2>
              <p className={`text-xs text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
                {lang === 'en'
                  ? 'Watch or listen to a quick warm-up dialogue on this session topic'
                  : 'اتفرج أو اسمع حوار سريع في نفس موضوع الحصة'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
              <button
                type="button"
                onClick={() => setMediaMode('dialogue')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  mediaMode === 'dialogue' ? 'bg-white dark:bg-slate-900 shadow-sm text-brand-primary dark:text-brand-gold' : 'text-slate-500'
                }`}
              >
                Audio Dialogue
              </button>
              <button
                type="button"
                onClick={() => setMediaMode('video')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  mediaMode === 'video' ? 'bg-white dark:bg-slate-900 shadow-sm text-brand-primary dark:text-brand-gold' : 'text-slate-500'
                }`}
              >
                Video Clip
              </button>
            </div>

            <button
              type="button"
              onClick={() => togglePrepStep(2)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                steps[2]
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-brand-primary hover:text-white'
              }`}
            >
              {steps[2] ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              {steps[2] ? 'Watched' : 'Mark Watched'}
            </button>
          </div>
        </div>

        {mediaMode === 'dialogue' ? (
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Interactive Restaurant Warm-up Audio
                </p>
                <AudioEqualizer
                  active={playingDialogue}
                  bars={8}
                  heightClass="h-4"
                  barColor="bg-brand-primary dark:bg-brand-gold"
                  idleColor="bg-slate-300 dark:bg-slate-600"
                />
              </div>
              <button
                type="button"
                onClick={handlePlayDialogue}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  playingDialogue
                    ? 'bg-brand-coral text-white'
                    : 'bg-brand-primary hover:bg-brand-navy text-white'
                }`}
              >
                {playingDialogue ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {playingDialogue ? 'Stop Audio' : 'Play Full Dialogue'}
              </button>
            </div>

            <div className="space-y-2.5">
              {(prep.warmupDialogue || []).map((entry, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border transition flex items-start gap-3 ${
                    activeLineIdx === idx
                      ? 'bg-blue-50 dark:bg-blue-950/50 border-brand-primary'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span className="px-2 py-0.5 rounded-md bg-brand-primary/10 text-brand-primary dark:text-brand-gold text-[11px] font-bold shrink-0">
                    {entry.speaker}
                  </span>
                  <p className="text-sm text-slate-800 dark:text-slate-200">{entry.line}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700">
            <iframe
              className="w-full h-full"
              src={prep.videoUrl}
              title="Warm-up Session Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </section>

      {/* Step 4: Ice-Breaker Question */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-brand-emerald flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold">4. Ice-Breaker Prep Question</h2>
              <p className={`text-xs text-slate-500 ${lang === 'en' ? '' : 'font-arabic'}`}>
                {lang === 'en'
                  ? 'Write your answer in English here so you are ready to speak right when class starts'
                  : 'اكتب إجابتك بالانجلش هنا علشان تكون جاهز تشارك أول ما تبدأ الحصة'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => togglePrepStep(3)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              steps[3]
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-brand-primary hover:text-white'
            }`}
          >
            {steps[3] ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
            {steps[3] ? 'Prepared' : 'Mark Prepared'}
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 text-sm font-semibold text-brand-navy dark:text-blue-200">
          “{prep.iceBreakerPrompt}”
        </div>

        <div className="space-y-2">
          <textarea
            rows={4}
            value={prep.iceBreakerAnswer || ''}
            onChange={handleIceBreakerChange}
            placeholder="Type your 2-3 sentence answer in English here... (e.g., At my favorite grill restaurant, I would politely say: 'Could I possibly get the garlic sauce on the side?')"
            className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{saveLabel}</span>
            <span>
              {(prep.iceBreakerAnswer || '').trim().split(/\s+/).filter(Boolean).length} words
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
