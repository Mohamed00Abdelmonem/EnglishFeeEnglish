import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCheck,
  Hash,
  MessageSquare,
  Mic,
  Pause,
  Pin,
  Play,
  Plus,
  Reply,
  Search,
  Send,
  Square,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INITIAL_COMMUNITY_ROOMS } from '../../data/communityData';
import { AudioEqualizer } from '../../components/common/MotionPrimitives';
import { speakText, stopSpeech } from '../../utils/speech';
import { playCorrectSound } from '../../utils/sound';

const COMMUNITY_STORAGE_KEY = 'efe_community_v1';

function loadCommunityRooms() {
  try {
    const raw = localStorage.getItem(COMMUNITY_STORAGE_KEY);
    if (!raw) return INITIAL_COMMUNITY_ROOMS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : INITIAL_COMMUNITY_ROOMS;
  } catch {
    return INITIAL_COMMUNITY_ROOMS;
  }
}

const STARTER_CHIPS = [
  'I totally agree!',
  'Could you give an example?',
  'In my opinion, ...',
];

export default function CommunityPage() {
  const { activeRole, currentStudent, currentInstructor, addXp, soundMuted, showToast, lang, tr } =
    useApp();

  const isInstructor = activeRole === 'instructor';
  const meName = isInstructor
    ? currentInstructor?.name || 'Ms. Sarah Nabil'
    : currentStudent?.name || 'Omar Hassan';
  const meInitials = meName
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const [rooms, setRooms] = useState(loadCommunityRooms);
  const [selectedId, setSelectedId] = useState('grp-b1');
  const [mobilePane, setMobilePane] = useState('list'); // 'list' | 'chat'
  const [filterKind, setFilterKind] = useState('all'); // 'all' | 'level' | 'room'
  const [search, setSearch] = useState('');

  // New room form
  const [showNewRoom, setShowNewRoom] = useState(false);
  const [newName, setNewName] = useState('');
  const [newLevel, setNewLevel] = useState('B1');
  const [newRule, setNewRule] = useState('');

  // Chat composer
  const [draft, setDraft] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [recordingVoice, setRecordingVoice] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const [playingMsgId, setPlayingMsgId] = useState(null);

  const feedEndRef = useRef(null);
  const recIntervalRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(rooms));
    } catch {
      // Ignore quota errors
    }
  }, [rooms]);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [selectedId, rooms.find((r) => r.id === selectedId)?.messages?.length]);

  useEffect(() => {
    return () => {
      stopSpeech();
      if (recIntervalRef.current) clearInterval(recIntervalRef.current);
    };
  }, []);

  const filteredRooms = rooms.filter((r) => {
    const matchKind = filterKind === 'all' || r.kind === filterKind;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.level.toLowerCase().includes(q) ||
      r.pinnedRule.toLowerCase().includes(q);
    return matchKind && matchSearch;
  });

  const activeRoom = rooms.find((r) => r.id === selectedId) || rooms[0];

  const handleSelectRoom = (roomId) => {
    stopSpeech();
    setPlayingMsgId(null);
    setSelectedId(roomId);
    setMobilePane('chat');
    setReplyTo(null);
    setRooms((prev) =>
      prev.map((r) => (r.id === roomId && r.unread > 0 ? { ...r, unread: 0 } : r))
    );
  };

  const handleCreateRoom = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const badgeText = newLevel.slice(0, 3).toUpperCase();
    const created = {
      id: `room-${Date.now()}`,
      kind: 'room',
      level: newLevel,
      badge: badgeText,
      badgeColor: 'bg-[#1D35B3] text-white',
      name: newName.trim(),
      members: 1,
      online: 1,
      pinnedRule: newRule.trim() || 'Welcome! Practise speaking & writing in English here.',
      unread: 0,
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: meName,
          initials: meInitials,
          role: isInstructor ? 'instructor' : 'student',
          time: 'Just now',
          text: `Room "${newName.trim()}" is now open! Say hello in English.`,
          reactions: {},
        },
      ],
    };
    setRooms((prev) => [created, ...prev]);
    setNewName('');
    setNewRule('');
    setShowNewRoom(false);
    setSelectedId(created.id);
    setMobilePane('chat');
    showToast(`Created room "${created.name}"`, 'success');
  };

  const appendMessage = (text, extra = {}) => {
    const clean = text.trim();
    if (!clean || !activeRoom) return;
    const msg = {
      id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      sender: meName,
      initials: meInitials,
      role: isInstructor ? 'instructor' : 'student',
      isMine: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: clean,
      replyTo: replyTo ? { sender: replyTo.sender, text: replyTo.text } : undefined,
      reactions: {},
      ...extra,
    };

    setRooms((prev) =>
      prev.map((r) =>
        r.id === activeRoom.id
          ? { ...r, unread: 0, messages: [...r.messages, msg] }
          : r
      )
    );
    setDraft('');
    setReplyTo(null);
    playCorrectSound(soundMuted);
    if (!isInstructor) {
      addXp(5, `Participated in ${activeRoom.name}`);
    }
  };

  const handleSendText = (e) => {
    e.preventDefault();
    appendMessage(draft);
  };

  const handleToggleVoiceRecord = () => {
    if (!recordingVoice) {
      setRecordingVoice(true);
      setRecSeconds(1);
      recIntervalRef.current = setInterval(() => {
        setRecSeconds((s) => s + 1);
      }, 1000);
      return;
    }

    if (recIntervalRef.current) clearInterval(recIntervalRef.current);
    const dur = `0:${String(Math.max(2, recSeconds)).padStart(2, '0')}`;
    setRecordingVoice(false);
    setRecSeconds(0);
    appendMessage(
      draft.trim() || `Voice practice note in ${activeRoom?.name || 'group'}.`,
      { voiceDuration: dur }
    );
  };

  const handlePlayMessage = (msg) => {
    if (playingMsgId === msg.id) {
      stopSpeech();
      setPlayingMsgId(null);
      return;
    }
    setPlayingMsgId(msg.id);
    speakText(msg.text, {
      onEnd: () => setPlayingMsgId(null),
    });
  };

  const handleToggleReaction = (msgId, emoji) => {
    if (!activeRoom) return;
    setRooms((prev) =>
      prev.map((r) => {
        if (r.id !== activeRoom.id) return r;
        return {
          ...r,
          messages: r.messages.map((m) => {
            if (m.id !== msgId) return m;
            const current = m.reactions || {};
            const myFlagKey = `_mine_${emoji}`;
            const already = Boolean(current[myFlagKey]);
            const nextCount = Math.max(0, (current[emoji] || 0) + (already ? -1 : 1));
            return {
              ...m,
              reactions: {
                ...current,
                [emoji]: nextCount,
                [myFlagKey]: !already,
              },
            };
          }),
        };
      })
    );
  };

  return (
    <div className="lg:space-y-4">
      <div className="hidden lg:flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[#1D35B3] dark:text-[#FBBF24]" />
            {tr.studentPages?.communityTitle || 'Community & Level Groups'}
          </h1>
          <p className={`text-sm text-slate-500 dark:text-slate-400 ${lang === 'en' ? '' : 'font-arabic'}`}>
            {lang === 'en'
              ? 'Chat with peers in your CEFR group (A1–C1) or join topic rooms using text and voice notes in English.'
              : 'تواصل مع زمايلك في نفس مستواك (A1–C1) أو ادخل غرف المحادثة وشارك برسائل نصية وصوتية بالإنجليزي'}
          </p>
        </div>
      </div>

      {/* WhatsApp-Style Split Chat Container (Full-Screen on Mobile) */}
      <div
        className={
          mobilePane === 'chat'
            ? 'fixed inset-0 z-50 h-[100dvh] w-full bg-white dark:bg-slate-900 flex flex-col lg:static lg:z-auto lg:grid lg:grid-cols-12 lg:rounded-2xl lg:border lg:border-slate-200 lg:dark:border-slate-800 lg:shadow-card lg:h-[calc(100vh-200px)] lg:min-h-[560px] lg:max-h-[780px] overflow-hidden'
            : '-mx-3 -mt-5 sm:-mx-6 sm:-mt-6 lg:mx-0 lg:mt-0 h-[calc(100dvh-116px)] lg:h-[calc(100vh-200px)] lg:min-h-[560px] lg:max-h-[780px] bg-white dark:bg-slate-900 lg:rounded-2xl lg:border lg:border-slate-200 lg:dark:border-slate-800 lg:shadow-card overflow-hidden grid lg:grid-cols-12'
        }
      >
        {/* LEFT PANEL: LEVEL GROUPS & ROOMS LIST */}
        <aside
          className={`min-w-0 lg:col-span-4 border-e border-slate-200 dark:border-slate-800 flex flex-col min-h-0 ${
            mobilePane === 'chat' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* List Header & Filters */}
          <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 space-y-2.5 bg-slate-50/70 dark:bg-slate-950/60">
            <div className="flex items-center justify-between gap-2">
              <div className="relative flex-1 min-w-0">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search A1, B1, rooms..."
                  className="w-full ps-8 pe-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-[#1D35B3]"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowNewRoom((s) => !s)}
                className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#1D35B3] hover:bg-[#16288A] text-white text-xs font-bold transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Room
              </button>
            </div>

            {/* Filter Pills */}
            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-200/60 dark:bg-slate-800 text-[11px] font-bold">
              {[
                { id: 'all', label: 'All' },
                { id: 'level', label: 'Levels A1–C1' },
                { id: 'room', label: 'Rooms' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterKind(tab.id)}
                  className={`py-1.5 px-2 rounded-md transition truncate ${
                    filterKind === tab.id
                      ? 'bg-white dark:bg-slate-900 text-[#1D35B3] dark:text-[#FBBF24] shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Inline Create Room Form */}
            {showNewRoom && (
              <form
                onSubmit={handleCreateRoom}
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-[#1D35B3]/30 space-y-2"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Create Study Room</span>
                  <button
                    type="button"
                    onClick={() => setShowNewRoom(false)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Room name (e.g. IELTS Prep)"
                    className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <select
                    value={newLevel}
                    onChange={(e) => setNewLevel(e.target.value)}
                    className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
                  >
                    {['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'].map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  value={newRule}
                  onChange={(e) => setNewRule(e.target.value)}
                  placeholder="Topic or pinned rule (optional)"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <button
                  type="submit"
                  className="w-full py-1.5 rounded-lg bg-[#1D35B3] text-white text-xs font-bold"
                >
                  Open Room
                </button>
              </form>
            )}
          </div>

          {/* Scrollable Groups & Rooms List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {filteredRooms.map((room) => {
              const active = room.id === activeRoom?.id;
              const lastMsg = room.messages[room.messages.length - 1];
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => handleSelectRoom(room.id)}
                  className={`w-full text-start p-3.5 flex items-center gap-3 transition ${
                    active
                      ? 'bg-[#EEF2FF] dark:bg-slate-800/80'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-full ${room.badgeColor} font-extrabold text-xs flex items-center justify-center shrink-0`}
                  >
                    {room.badge}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {room.name}
                      </p>
                      <span className="text-[10px] font-semibold text-slate-400 shrink-0">
                        {lastMsg?.time || ''}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {lastMsg ? `${lastMsg.sender.split(' ')[0]}: ${lastMsg.text}` : room.pinnedRule}
                      </p>
                      {room.unread > 0 && (
                        <span className="min-w-[18px] h-[18px] px-1.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold flex items-center justify-center shrink-0">
                          {room.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* RIGHT PANEL: WHATSAPP-STYLE CHAT STAGE */}
        <section
          dir="ltr"
          className={`min-w-0 flex-1 lg:col-span-8 flex flex-col min-h-0 text-left ${
            mobilePane === 'list' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {activeRoom && (
            <>
              {/* Chat Header */}
              <div className="px-3 sm:px-5 py-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => setMobilePane('list')}
                    aria-label="Back to groups"
                    className="lg:hidden w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <span
                    className={`w-10 h-10 rounded-full ${activeRoom.badgeColor} font-extrabold text-xs flex items-center justify-center shrink-0`}
                  >
                    {activeRoom.badge}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-extrabold text-slate-950 dark:text-white truncate">
                      {activeRoom.name}
                    </h2>
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2 truncate">
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {activeRoom.online} online
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {activeRoom.members} members
                      </span>
                    </p>
                  </div>
                </div>

                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300 shrink-0">
                  <Hash className="w-3 h-3 text-[#1D35B3] dark:text-[#FBBF24]" />
                  {activeRoom.kind === 'level' ? `Level ${activeRoom.level}` : 'Topic Room'}
                </span>
              </div>

              {/* Pinned Rule Strip */}
              <div className="px-4 py-2 bg-amber-50/80 dark:bg-amber-950/30 border-b border-amber-200/70 dark:border-amber-900/50 flex items-center gap-2 text-xs text-amber-900 dark:text-amber-200">
                <Pin className="w-3.5 h-3.5 text-amber-600 dark:text-[#FBBF24] shrink-0" />
                <p className="truncate font-medium">{activeRoom.pinnedRule}</p>
              </div>

              {/* Scrollable Messages Feed */}
              <div className="flex-1 overflow-y-auto bg-slate-100/80 dark:bg-slate-950/60 p-3.5 sm:p-5 space-y-3">
                {activeRoom.messages.map((msg) => {
                  const mine = msg.isMine || msg.sender === meName;
                  const isPlaying = playingMsgId === msg.id;
                  const thumbsCount = msg.reactions?.['👍'] || 0;
                  const clapCount = msg.reactions?.['👏'] || 0;

                  return (
                    <div
                      key={msg.id}
                      className={`flex ${mine ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-3.5 py-2.5 shadow-xs space-y-1.5 ${
                          mine
                            ? 'bg-[#1D35B3] text-white rounded-br-sm'
                            : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-bl-sm'
                        }`}
                      >
                        {/* Sender Row */}
                        {!mine && (
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-extrabold text-[#1D35B3] dark:text-[#FBBF24]">
                              {msg.sender}
                            </span>
                            {msg.role === 'instructor' && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-[#FBBF24] text-[9px] font-extrabold uppercase">
                                Coach
                              </span>
                            )}
                          </div>
                        )}

                        {/* Quoted Reply */}
                        {msg.replyTo && (
                          <div
                            className={`rounded-lg px-2.5 py-1.5 text-[11px] border-s-2 ${
                              mine
                                ? 'bg-white/10 border-[#FBBF24] text-blue-100'
                                : 'bg-slate-100 dark:bg-slate-800 border-[#1D35B3] text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            <p className="font-bold">{msg.replyTo.sender}</p>
                            <p className="truncate opacity-90">{msg.replyTo.text}</p>
                          </div>
                        )}

                        {/* Voice Note Bubble */}
                        {msg.voiceDuration && (
                          <div
                            className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl ${
                              mine ? 'bg-white/15' : 'bg-slate-100 dark:bg-slate-800'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => handlePlayMessage(msg)}
                              aria-label="Play voice message"
                              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                                mine
                                  ? 'bg-[#FBBF24] text-[#0B1535]'
                                  : 'bg-[#1D35B3] text-white'
                              }`}
                            >
                              {isPlaying ? (
                                <Pause className="w-3.5 h-3.5" />
                              ) : (
                                <Play className="w-3.5 h-3.5 ms-0.5" />
                              )}
                            </button>
                            <AudioEqualizer
                              active={isPlaying}
                              bars={12}
                              heightClass="h-4"
                              barColor={mine ? 'bg-[#FBBF24]' : 'bg-[#1D35B3]'}
                              idleColor={mine ? 'bg-white/40' : 'bg-slate-300 dark:bg-slate-600'}
                            />
                            <span className="text-[11px] font-mono font-bold opacity-85 shrink-0">
                              {msg.voiceDuration}
                            </span>
                          </div>
                        )}

                        {/* Message Text */}
                        <p className="text-sm leading-relaxed break-words">{msg.text}</p>

                        {/* Footer: Actions + Reactions + Timestamp */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleToggleReaction(msg.id, '👍')}
                              className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold transition ${
                                mine
                                  ? 'bg-white/10 hover:bg-white/20 text-white'
                                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              👍 {thumbsCount > 0 ? thumbsCount : ''}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleReaction(msg.id, '👏')}
                              className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold transition ${
                                mine
                                  ? 'bg-white/10 hover:bg-white/20 text-white'
                                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              👏 {clapCount > 0 ? clapCount : ''}
                            </button>
                            <button
                              type="button"
                              onClick={() => setReplyTo(msg)}
                              title="Reply"
                              className="opacity-75 hover:opacity-100 p-0.5"
                            >
                              <Reply className="w-3 h-3" />
                            </button>
                            {!msg.voiceDuration && (
                              <button
                                type="button"
                                onClick={() => handlePlayMessage(msg)}
                                title="Listen"
                                className="opacity-75 hover:opacity-100 p-0.5"
                              >
                                <Volume2 className="w-3 h-3" />
                              </button>
                            )}
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 text-[10px] ${
                              mine ? 'text-blue-100' : 'text-slate-400'
                            }`}
                          >
                            {msg.time}
                            {mine && <CheckCheck className="w-3.5 h-3.5 text-[#FBBF24]" />}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={feedEndRef} />
              </div>

              {/* Chat Composer */}
              <div className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] space-y-2 shrink-0">
                {replyTo && (
                  <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border-s-4 border-[#1D35B3] text-xs">
                    <div className="min-w-0">
                      <p className="font-bold text-[#1D35B3] dark:text-[#FBBF24]">
                        Replying to {replyTo.sender}
                      </p>
                      <p className="truncate text-slate-500 dark:text-slate-400">{replyTo.text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReplyTo(null)}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Quick English Starter Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {STARTER_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setDraft(chip)}
                      className="shrink-0 whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#EEF2FF] text-[11px] font-semibold text-slate-600 dark:text-slate-300 transition"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSendText} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleVoiceRecord}
                    title={recordingVoice ? 'Stop & send voice note' : 'Record voice note'}
                    className={`shrink-0 h-10 px-3 rounded-xl inline-flex items-center gap-1.5 text-xs font-bold transition ${
                      recordingVoice
                        ? 'bg-red-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {recordingVoice ? (
                      <>
                        <Square className="w-3.5 h-3.5" />
                        <span className="font-mono">0:{String(recSeconds).padStart(2, '0')}</span>
                      </>
                    ) : (
                      <Mic className="w-4 h-4 text-[#1D35B3] dark:text-[#FBBF24]" />
                    )}
                  </button>

                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={`Message ${activeRoom.name} in English...`}
                    className="flex-1 min-w-0 h-10 px-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D35B3]"
                  />

                  <button
                    type="submit"
                    disabled={!draft.trim()}
                    aria-label="Send message"
                    className="shrink-0 w-10 h-10 rounded-xl bg-[#1D35B3] hover:bg-[#16288A] disabled:opacity-40 text-white flex items-center justify-center transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
