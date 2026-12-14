import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, NotebookPen, Plus, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const FOLDERS = ['Restaurant & Dining', 'Grammar Rules', 'Travel & Daily Life', 'Pronunciation Tips'];
const TAGS = ['#Vocabulary', '#Grammar', '#Phrases', '#Homework'];
const COLORS = [
  { id: 'blue', dot: 'bg-brand-primary', card: 'border-l-4 border-l-brand-primary' },
  { id: 'gold', dot: 'bg-brand-gold', card: 'border-l-4 border-l-brand-gold' },
  { id: 'emerald', dot: 'bg-brand-emerald', card: 'border-l-4 border-l-brand-emerald' },
  { id: 'rose', dot: 'bg-brand-coral', card: 'border-l-4 border-l-brand-coral' },
];

export default function QuickNoteDrawer({ hideOnMobile = false }) {
  const { data, addNote, setStudentTab, lang, isRtl, tr } = useApp();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [folder, setFolder] = useState(FOLDERS[0]);
  const [selectedTags, setSelectedTags] = useState(['#Vocabulary']);
  const [color, setColor] = useState('blue');
  const [content, setContent] = useState('');
  const [justSaved, setJustSaved] = useState(false);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? (prev.length > 1 ? prev.filter((t) => t !== tag) : prev) : [...prev, tag]
    );
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;
    addNote({
      title: title.trim() || 'Quick Study Note',
      folder,
      tags: selectedTags,
      color,
      content: content.trim(),
    });
    setTitle('');
    setContent('');
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  };

  return (
    <>
      {/* Floating Quick-Note Trigger (RTL-aware) */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.06, y: -2 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen(true)}
        className={`no-print fixed bottom-[76px] lg:bottom-6 ${
          isRtl ? 'left-3.5 lg:left-6' : 'right-3.5 lg:right-6'
        } z-40 ${
          hideOnMobile ? 'hidden lg:inline-flex' : 'inline-flex'
        } items-center gap-2 rounded-full bg-[#1D35B3] hover:bg-[#16288A] text-white p-3 sm:px-4 sm:py-3 shadow-elevated`}
      >
        <NotebookPen className="w-5 h-5 text-brand-gold" />
        <span className="text-sm font-bold hidden sm:inline">{tr.common.quickNote}</span>
      </motion.button>

      {/* Slide-over Drawer */}
      <AnimatePresence>
        {open && (
          <div className={`no-print fixed inset-0 z-50 flex ${isRtl ? 'justify-start' : 'justify-end'}`}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/45"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: isRtl ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '-100%' : '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className={`relative z-10 w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl ${
                isRtl ? 'border-r' : 'border-l'
              } border-slate-200 dark:border-slate-800 flex flex-col`}
            >
              <div className="flex items-center justify-between px-5 py-4 bg-[#0F172A] text-white">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                    <NotebookPen className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold">{tr.common.quickNote}</h2>
                    <p className={`text-[11px] text-blue-100 ${lang === 'en' ? '' : 'font-arabic'}`}>
                      {lang === 'en'
                        ? 'Jot down any phrase or rule — saved instantly.'
                        : 'اكتب أي كلمة أو قاعدة بسرعة وهتتحفظ فوراً'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/15 transition"
                  aria-label="Close quick note drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                <form
                  onSubmit={handleSave}
                  className="space-y-3.5 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700"
                >
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Note title (e.g., Polite Ordering Phrases)..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={folder}
                      onChange={(e) => setFolder(e.target.value)}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    >
                      {FOLDERS.map((f) => (
                        <option key={f} value={f}>
                          📁 {f}
                        </option>
                      ))}
                    </select>

                    <div className="flex items-center justify-end gap-2 px-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                      <span className="text-[11px] text-slate-400 me-auto">Highlight</span>
                      {COLORS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setColor(c.id)}
                          className={`w-4 h-4 rounded-full ${c.dot} transition ${
                            color === c.id
                              ? 'ring-2 ring-offset-2 ring-slate-400 dark:ring-offset-slate-900 scale-110'
                              : 'opacity-70'
                          }`}
                          aria-label={`Color ${c.id}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {TAGS.map((tag) => {
                      const active = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold transition ${
                            active
                              ? 'bg-brand-primary text-white'
                              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>

                  <textarea
                    rows={4}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write an English phrase, meaning, or example..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  />

                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary hover:bg-brand-navy text-white py-2.5 text-sm font-bold transition shadow-sm"
                  >
                    {justSaved ? (
                      <>
                        <Check className="w-4 h-4 text-brand-gold" />
                        {tr.common.savedToNotebook}
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 text-brand-gold" />
                        {tr.common.saveQuickNote}
                      </>
                    )}
                  </motion.button>
                </form>

                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {tr.common.recentNotes} ({data.notes.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setStudentTab('notes');
                        setOpen(false);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary dark:text-brand-gold hover:underline"
                    >
                      {tr.common.openFullNotebook}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {data.notes.slice(0, 4).map((note) => {
                      const colorStyle =
                        COLORS.find((c) => c.id === note.color)?.card || COLORS[0].card;
                      return (
                        <div
                          key={note.id}
                          className={`p-3 rounded-xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 ${colorStyle}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {note.title}
                            </h4>
                            <span className="text-[10px] text-slate-400 shrink-0">
                              {note.updatedAt}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 whitespace-pre-line line-clamp-2">
                            {note.content}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 flex items-center justify-between text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Auto-synced with localStorage
                </span>
                <span className="font-semibold text-brand-primary dark:text-brand-gold">
                  {data.notes.length} notes
                </span>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
