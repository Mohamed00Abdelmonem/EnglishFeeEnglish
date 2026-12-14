import React, { useState } from 'react';
import { BookOpenCheck, Plus, Save, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function SessionPrepManager() {
  const { data, updateSessionPrep, lang, tr } = useApp();
  const prep = data.sessionPrep;

  const [topic, setTopic] = useState(prep.topic);
  const [dateLabel, setDateLabel] = useState(prep.dateLabel);
  const [videoUrl, setVideoUrl] = useState(prep.videoUrl);
  const [iceBreakerPrompt, setIceBreakerPrompt] = useState(prep.iceBreakerPrompt);
  const [vocabulary, setVocabulary] = useState(prep.vocabulary || []);

  // Quick new vocab word
  const [newWord, setNewWord] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [newArabic, setNewArabic] = useState('');
  const [newExample, setNewExample] = useState('');

  const handleAddWord = (e) => {
    e.preventDefault();
    if (!newWord.trim()) return;
    const item = {
      id: `pv-${Date.now()}`,
      word: newWord.trim(),
      ipa: '/ˈkʌstəm/',
      pos: 'Phrase',
      meaning: newMeaning.trim() || 'Key session expression',
      arabicHint: newArabic.trim() || 'تعبير مهم في الحصة',
      example: newExample.trim() || `Let’s practice using "${newWord.trim()}" today.`,
    };
    setVocabulary((prev) => [item, ...prev]);
    setNewWord('');
    setNewMeaning('');
    setNewArabic('');
    setNewExample('');
  };

  const handlePublish = (e) => {
    e.preventDefault();
    updateSessionPrep({
      topic,
      dateLabel,
      videoUrl,
      iceBreakerPrompt,
      vocabulary,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold flex items-center gap-2">
          <BookOpenCheck className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
          {tr.instructorPages.prepTitle}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Updates you publish here immediately appear on the Student Dashboard’s Next Session Prep!
        </p>
      </div>

      <form
        onSubmit={handlePublish}
        className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4"
      >
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">
              Session Topic
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm font-semibold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">
              Date & Time Label
            </label>
            <input
              type="text"
              value={dateLabel}
              onChange={(e) => setDateLabel(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm font-semibold"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">
            Warm-up Embed Video URL
          </label>
          <input
            type="text"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">
            Ice-Breaker Question
          </label>
          <textarea
            rows={2}
            value={iceBreakerPrompt}
            onChange={(e) => setIceBreakerPrompt(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-5 py-2.5 text-sm font-extrabold shadow"
          >
            <Save className="w-4 h-4 text-brand-gold" />
            Publish Prep to Students
          </button>
        </div>
      </form>

      {/* Vocabulary Manager */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4">
        <h2 className="text-lg font-extrabold">
          Prep Vocabulary Cards ({vocabulary.length})
        </h2>

        <form onSubmit={handleAddWord} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          <input
            type="text"
            value={newWord}
            onChange={(e) => setNewWord(e.target.value)}
            placeholder="Word / Phrase"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
          />
          <input
            type="text"
            value={newMeaning}
            onChange={(e) => setNewMeaning(e.target.value)}
            placeholder="English meaning"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
          />
          <input
            type="text"
            value={newArabic}
            onChange={(e) => setNewArabic(e.target.value)}
            placeholder="Arabic hint"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-arabic"
          />
          <input
            type="text"
            value={newExample}
            onChange={(e) => setNewExample(e.target.value)}
            placeholder="Example sentence"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-brand-gold hover:bg-amber-300 text-brand-navy px-3 py-2 text-xs font-extrabold"
          >
            <Plus className="w-4 h-4" />
            Add Word
          </button>
        </form>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {vocabulary.map((v) => (
            <div
              key={v.id}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-start justify-between gap-2"
            >
              <div>
                <p className="text-sm font-extrabold">{v.word}</p>
                <p className="text-xs text-slate-500">{v.meaning}</p>
                {lang !== 'en' && v.arabicHint && (
                  <p className="text-[11px] text-amber-700 dark:text-brand-gold font-arabic mt-0.5">
                    {v.arabicHint}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  setVocabulary((prev) => prev.filter((item) => item.id !== v.id))
                }
                className="p-1 text-slate-400 hover:text-brand-coral"
                aria-label={`Remove ${v.word}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
