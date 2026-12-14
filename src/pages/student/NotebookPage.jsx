import React, { useState } from 'react';
import { Folder, NotebookPen, Plus, Search, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const FOLDERS = ['All Folders', 'Restaurant & Dining', 'Grammar Rules', 'Travel & Daily Life', 'Pronunciation Tips'];
const TAGS = ['All Tags', '#Vocabulary', '#Grammar', '#Phrases', '#Homework'];
const COLOR_MAP = {
  blue: { border: 'border-l-4 border-l-brand-primary', dot: 'bg-brand-primary' },
  gold: { border: 'border-l-4 border-l-brand-gold', dot: 'bg-brand-gold' },
  emerald: { border: 'border-l-4 border-l-brand-emerald', dot: 'bg-brand-emerald' },
  rose: { border: 'border-l-4 border-l-brand-coral', dot: 'bg-brand-coral' },
};

export default function NotebookPage() {
  const { data, addNote, updateNote, deleteNote, lang, tr } = useApp();

  const [folderFilter, setFolderFilter] = useState('All Folders');
  const [tagFilter, setTagFilter] = useState('All Tags');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(data.notes[0]?.id || null);

  const filteredNotes = (data.notes || []).filter((n) => {
    const matchFolder = folderFilter === 'All Folders' || n.folder === folderFilter;
    const matchTag = tagFilter === 'All Tags' || (n.tags || []).includes(tagFilter);
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q);
    return matchFolder && matchTag && matchSearch;
  });

  const activeNote =
    data.notes.find((n) => n.id === selectedId) || filteredNotes[0] || null;

  const handleCreateNote = () => {
    const created = addNote({
      title: 'New English Note',
      folder: folderFilter === 'All Folders' ? 'Restaurant & Dining' : folderFilter,
      tags: [tagFilter === 'All Tags' ? '#Vocabulary' : tagFilter],
      color: 'blue',
      content: '',
    });
    setSelectedId(created.id);
  };

  const toggleNoteTag = (tag) => {
    if (!activeNote) return;
    const current = activeNote.tags || [];
    const next = current.includes(tag)
      ? current.length > 1
        ? current.filter((t) => t !== tag)
        : current
      : [...current, tag];
    updateNote(activeNote.id, { tags: next });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <NotebookPen className="w-6 h-6 text-brand-primary dark:text-brand-gold" />
            {tr.studentPages.notesTitle}
          </h1>
          <p className={`text-sm text-slate-500 dark:text-slate-400 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Your smart notebook — organize vocabulary, grammar notes, and phrases by folder, color, and tag.'
              : 'كشكولك الذكي — كل ملاحظاتك متقسمة بالمجلدات والألوان وبتتحفظ تلقائياً'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreateNote}
          className="w-full sm:w-auto justify-center inline-flex items-center gap-2 rounded-2xl bg-brand-primary hover:bg-brand-navy text-white px-4 py-2.5 text-sm font-extrabold shadow"
        >
          <Plus className="w-4 h-4 text-brand-gold" />
          New Note
        </button>
      </div>

      {/* Filters Bar */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes, phrases, or rules..."
              className="w-full ps-10 pe-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setTagFilter(tag)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  tagFilter === tag
                    ? 'bg-brand-gold text-brand-navy'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FOLDERS.map((folder) => (
            <button
              key={folder}
              type="button"
              onClick={() => setFolderFilter(folder)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                folderFilter === folder
                  ? 'bg-brand-primary text-white'
                  : 'bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <Folder className="w-3.5 h-3.5" />
              {folder}
            </button>
          ))}
        </div>
      </div>

      {/* Master-Detail Editor */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="min-w-0 lg:col-span-5 space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
          {filteredNotes.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
              No notes match your search.
            </div>
          ) : (
            filteredNotes.map((note) => {
              const active = activeNote?.id === note.id;
              const style = COLOR_MAP[note.color] || COLOR_MAP.blue;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setSelectedId(note.id)}
                  className={`w-full text-start p-4 rounded-2xl border transition ${style.border} ${
                    active
                      ? 'bg-blue-50/70 dark:bg-blue-950/30 border-brand-primary shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-primary/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold truncate">{note.title}</h3>
                    <span className="text-[10px] text-slate-400 shrink-0">{note.updatedAt}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 whitespace-pre-line">
                    {note.content || 'Empty note...'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="text-[10px] font-bold text-slate-400">📁 {note.folder}</span>
                    {(note.tags || []).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-brand-primary dark:text-brand-gold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="min-w-0 lg:col-span-7">
          {activeNote ? (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4">
              <div className="flex items-center justify-between gap-3">
                <input
                  type="text"
                  value={activeNote.title}
                  onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
                  className="flex-1 text-lg font-extrabold bg-transparent border-b border-transparent focus:border-brand-primary focus:outline-none pb-1"
                />
                <button
                  type="button"
                  onClick={() => deleteNote(activeNote.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-brand-coral hover:bg-red-50 dark:hover:bg-red-950/30"
                  aria-label="Delete note"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <select
                  value={activeNote.folder}
                  onChange={(e) => updateNote(activeNote.id, { folder: e.target.value })}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-bold"
                >
                  {FOLDERS.slice(1).map((f) => (
                    <option key={f} value={f}>
                      📁 {f}
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-2">
                  {Object.entries(COLOR_MAP).map(([key, val]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => updateNote(activeNote.id, { color: key })}
                      className={`w-5 h-5 rounded-full ${val.dot} ${
                        activeNote.color === key ? 'ring-2 ring-offset-2 ring-slate-400 dark:ring-offset-slate-900' : 'opacity-65'
                      }`}
                      aria-label={`Highlight ${key}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {TAGS.slice(1).map((tag) => {
                  const has = (activeNote.tags || []).includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleNoteTag(tag)}
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        has
                          ? 'bg-brand-primary text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              <textarea
                rows={11}
                value={activeNote.content}
                onChange={(e) => updateNote(activeNote.id, { content: e.target.value })}
                placeholder="Write vocabulary, grammar formulas, or useful speaking phrases..."
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-brand-primary"
              />

              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="text-emerald-600 font-semibold">Auto-saved ✓</span>
                <span>{activeNote.updatedAt}</span>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center text-slate-500">
              Select a note or create a new one to start writing!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
