import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  BookmarkPlus,
  CheckCircle2,
  Clock,
  Play,
  PlayCircle,
  Search,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { speakText } from '../../utils/speech';
import { playCorrectSound, playWrongSound } from '../../utils/sound';

export default function VideosPage() {
  const {
    data,
    toggleVideoWatched,
    answerVideoCheck,
    addNote,
    soundMuted,
    lang,
    tr,
  } = useApp();

  const videos = data.videos || [];
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(videos.map((v) => v.category)))],
    [videos]
  );

  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(videos[0]?.id || null);
  const [checkPick, setCheckPick] = useState({});
  const [speakingPhrase, setSpeakingPhrase] = useState(null);
  const [justSelected, setJustSelected] = useState(false);
  const playerSectionRef = useRef(null);

  const handleSelectVideo = (videoId, event) => {
    event?.currentTarget?.blur?.();
    setSelectedId(videoId);
    setJustSelected(true);
    setTimeout(() => setJustSelected(false), 700);

    setTimeout(() => {
      const targetEl = playerSectionRef.current;
      if (!targetEl) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const currentScrollY =
        window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      const targetY = Math.max(0, targetEl.getBoundingClientRect().top + currentScrollY - 76);
      window.scrollTo({ top: targetY, behavior: 'smooth' });

      // Also scroll any scrollable ancestor container (used by some mobile PWAs/simulators)
      let parent = targetEl.parentElement;
      while (parent && parent !== document.body && parent !== document.documentElement) {
        const style = window.getComputedStyle(parent);
        const overflowY = style.overflowY;
        if (
          (overflowY === 'auto' || overflowY === 'scroll') &&
          parent.scrollHeight > parent.clientHeight
        ) {
          const offsetInside =
            targetEl.getBoundingClientRect().top -
            parent.getBoundingClientRect().top +
            parent.scrollTop -
            76;
          parent.scrollTo({ top: Math.max(0, offsetInside), behavior: 'smooth' });
        }
        parent = parent.parentElement;
      }

      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const filteredVideos = videos.filter((v) => {
    const matchCat = category === 'All' || v.category === category;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      v.title.toLowerCase().includes(q) ||
      (v.arabicSummary || '').toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const activeVideo =
    videos.find((v) => v.id === selectedId) || filteredVideos[0] || videos[0] || null;

  const watchedCount = videos.filter((v) => v.watched).length;
  const watchPercent = videos.length
    ? Math.round((watchedCount / videos.length) * 100)
    : 0;

  const handlePlayPhrase = (phrase) => {
    setSpeakingPhrase(phrase);
    speakText(phrase, { onEnd: () => setSpeakingPhrase(null) });
  };

  const handleCheckOption = (videoId, optIdx) => {
    setCheckPick((prev) => ({ ...prev, [videoId]: optIdx }));
    const ok = answerVideoCheck(videoId, optIdx);
    if (ok) {
      playCorrectSound(soundMuted);
    } else {
      playWrongSound(soundMuted);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Watch Progress */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <PlayCircle className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
            {tr.studentPages.videosTitle}
          </h1>
          <p className={`text-sm text-slate-500 dark:text-slate-400 mt-0.5 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Watch short lesson videos, listen to key phrases clearly, and earn XP for every clip.'
              : 'شاهد فيديوهات قصيرة، اسمع الجمل المهمة بصوت واضح، واكسب نقط XP على كل فيديو'}
          </p>
        </div>

        <div className="md:w-72 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <span>Videos Completed</span>
            <span className="text-brand-primary dark:text-brand-gold">
              {watchedCount}/{videos.length} ({watchPercent}%)
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1D35B3] transition-all duration-300"
              style={{ width: `${watchPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                category === cat
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search videos..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
          />
        </div>
      </div>

      {/* Featured Video Theater */}
      {activeVideo && (
        <section
          ref={playerSectionRef}
          className={`scroll-mt-20 rounded-3xl bg-white dark:bg-slate-900 border p-4 sm:p-6 shadow-card grid lg:grid-cols-12 gap-6 transition-all duration-300 ${
            justSelected
              ? 'border-[#1D35B3] ring-2 ring-[#1D35B3]/25 dark:border-[#FBBF24] dark:ring-[#FBBF24]/25'
              : 'border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="min-w-0 lg:col-span-7 space-y-4">
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800">
              <iframe
                key={activeVideo.id}
                className="w-full h-full"
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-brand-primary dark:text-brand-gold">
                  <span>{activeVideo.category}</span>
                  <span>•</span>
                  <span>Level {activeVideo.level}</span>
                  <span>•</span>
                  <span>{activeVideo.duration}</span>
                </div>
                <h2 className="text-xl font-extrabold mt-1">{activeVideo.title}</h2>
                {lang !== 'en' && activeVideo.arabicSummary && (
                  <p className="text-xs text-slate-500 font-arabic mt-0.5">
                    {activeVideo.arabicSummary}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggleVideoWatched(activeVideo.id)}
                className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-extrabold transition shrink-0 ${
                  activeVideo.watched
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-brand-primary hover:bg-brand-navy text-white shadow'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {activeVideo.watched
                  ? 'Watched ✓'
                  : `Mark Watched (+${activeVideo.xpReward || 30} XP)`}
              </button>
            </div>
          </div>

          {/* Right Panel: Key Phrases + Quick Check */}
          <div className="min-w-0 lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand-primary dark:text-brand-gold flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                Key Phrases from This Video
              </p>
              <div className="space-y-2">
                {(activeVideo.keyPhrases || []).map((phrase) => (
                  <div
                    key={phrase}
                    className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2"
                  >
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      “{phrase}”
                    </p>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handlePlayPhrase(phrase)}
                        className={`p-1.5 rounded-lg transition ${
                          speakingPhrase === phrase
                            ? 'bg-brand-gold text-brand-navy'
                            : 'bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-blue-300'
                        }`}
                        title="Listen"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          addNote({
                            title: `Video Phrase: ${activeVideo.title.slice(0, 26)}`,
                            folder: 'Restaurant & Dining',
                            tags: ['#Phrases'],
                            color: 'blue',
                            content: phrase,
                          })
                        }
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-brand-primary"
                        title="Save to My Notes"
                      >
                        <BookmarkPlus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {activeVideo.quickCheck && (
              <div className="rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-brand-primary dark:text-brand-gold">
                    Quick Video Check (+20 XP)
                  </span>
                  {activeVideo.checkSolved && (
                    <span className="text-[11px] font-bold text-brand-emerald">Passed ✓</span>
                  )}
                </div>
                <p className="text-xs font-bold">{activeVideo.quickCheck.prompt}</p>
                <div className="space-y-1.5">
                  {activeVideo.quickCheck.options.map((opt, idx) => {
                    const picked = checkPick[activeVideo.id] === idx;
                    const isRight = idx === activeVideo.quickCheck.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleCheckOption(activeVideo.id, idx)}
                        className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-semibold transition ${
                          picked || (activeVideo.checkSolved && isRight)
                            ? isRight
                              ? 'bg-emerald-100 border-brand-emerald text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                              : 'bg-red-100 border-brand-coral text-red-700'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Video Playlist Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVideos.map((vid) => {
          const isSelected = activeVideo?.id === vid.id;
          return (
            <button
              key={vid.id}
              type="button"
              onClick={(e) => handleSelectVideo(vid.id, e)}
              className={`text-left rounded-3xl border p-5 transition flex flex-col justify-between space-y-3 ${
                isSelected
                  ? 'bg-blue-50/60 dark:bg-blue-950/30 border-brand-primary shadow-soft'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-primary/40 shadow-card'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-brand-primary dark:text-brand-gold">
                    {vid.category}
                  </span>
                  {vid.watched ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-emerald">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Watched
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-amber-600 dark:text-brand-gold">
                      +{vid.xpReward || 30} XP
                    </span>
                  )}
                </div>
                <h3 className="text-sm sm:text-base font-extrabold leading-snug">
                  {vid.title}
                </h3>
                {lang !== 'en' && vid.arabicSummary && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-arabic line-clamp-2">
                    {vid.arabicSummary}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {vid.duration} • {vid.level}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-brand-primary dark:text-brand-gold">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  {isSelected ? 'Playing' : 'Watch'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
