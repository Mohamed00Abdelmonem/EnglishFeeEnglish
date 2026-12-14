import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CURRENT_INSTRUCTOR_ID, CURRENT_STUDENT_ID, initialMockData } from '../data/mockData';
import { getTranslations } from '../utils/i18n';

const STORAGE_KEY = 'efe_platform_v1';
const UI_PREFS_KEY = 'efe_ui_prefs_v1';

const AppContext = createContext(null);

function loadPersistedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialMockData;
    const parsed = JSON.parse(raw);

    // Backfill batch labels & newly added groups safely
    const existingGroups = Array.isArray(parsed.groups) ? parsed.groups : initialMockData.groups;
    const defaultGroupById = Object.fromEntries(initialMockData.groups.map((g) => [g.id, g]));
    const mergedGroups = existingGroups.map((g) => ({
      ...(defaultGroupById[g.id] || { batch: 'Batch 14 — Dec 2026' }),
      ...g,
      batch: g.batch || defaultGroupById[g.id]?.batch || 'Batch 14 — Dec 2026',
    }));
    initialMockData.groups.forEach((dg) => {
      if (!mergedGroups.some((g) => g.id === dg.id)) mergedGroups.push(dg);
    });

    // Backfill commitment metrics & multi-level students safely
    const existingStudents = Array.isArray(parsed.students)
      ? parsed.students
      : initialMockData.students;
    const defaultStuById = Object.fromEntries(initialMockData.students.map((s) => [s.id, s]));
    const mergedStudents = existingStudents.map((s) => {
      const def = defaultStuById[s.id] || {};
      return {
        commitmentScore: 82,
        homeworkDone: 3,
        homeworkTotal: 5,
        videosWatched: 3,
        videosTotal: 6,
        tasksDone: 2,
        tasksTotal: 5,
        instructorNote: '',
        ...def,
        ...s,
      };
    });
    initialMockData.students.forEach((ds) => {
      if (!mergedStudents.some((s) => s.id === ds.id)) mergedStudents.push(ds);
    });

    return {
      ...initialMockData,
      ...parsed,
      groups: mergedGroups,
      students: mergedStudents,
      practiceHub: {
        ...initialMockData.practiceHub,
        ...(parsed.practiceHub || {}),
      },
      sessionPrep: {
        ...initialMockData.sessionPrep,
        ...(parsed.sessionPrep || {}),
      },
      gamesData: {
        ...initialMockData.gamesData,
        ...(parsed.gamesData || {}),
      },
      videos:
        Array.isArray(parsed.videos) && parsed.videos.length
          ? parsed.videos
          : initialMockData.videos,
      studyTasks:
        Array.isArray(parsed.studyTasks) && parsed.studyTasks.length
          ? parsed.studyTasks
          : initialMockData.studyTasks,
      platformSettings: {
        ...initialMockData.platformSettings,
        ...(parsed.platformSettings || {}),
      },
    };
  } catch {
    return initialMockData;
  }
}

export const DEMO_ACCOUNTS = [
  {
    id: 'demo-student',
    role: 'student',
    name: 'Omar Hassan',
    email: 'student@efe.com',
    password: '123456',
    level: 'B1',
    group: 'B1-Evening SpeakUp',
  },
  {
    id: 'demo-instructor',
    role: 'instructor',
    name: 'Ms. Sarah Nabil',
    email: 'teacher@efe.com',
    password: '123456',
    title: 'Lead Speaking Coach',
  },
  {
    id: 'demo-admin',
    role: 'admin',
    name: 'EFE Operations',
    email: 'admin@efe.com',
    password: '123456',
    title: 'Platform Admin',
  },
];

function loadUiPrefs() {
  try {
    const raw = localStorage.getItem(UI_PREFS_KEY);
    if (!raw) return { activeRole: 'landing', authUser: null, darkMode: false, soundMuted: false, lang: 'en' };
    const parsed = { activeRole: 'landing', authUser: null, darkMode: false, soundMuted: false, lang: 'en', ...JSON.parse(raw) };
    const isProtected = ['student', 'instructor', 'admin'].includes(parsed.activeRole);
    if (isProtected && !parsed.authUser) {
      parsed.activeRole = 'login';
    }
    return parsed;
  } catch {
    return { activeRole: 'landing', authUser: null, darkMode: false, soundMuted: false, lang: 'en' };
  }
}

export function AppProvider({ children }) {
  const [data, setData] = useState(loadPersistedData);
  const initialPrefs = useMemo(loadUiPrefs, []);
  const [activeRole, setActiveRole] = useState(initialPrefs.activeRole);
  const [authUser, setAuthUser] = useState(initialPrefs.authUser);
  const [darkMode, setDarkMode] = useState(initialPrefs.darkMode);
  const [soundMuted, setSoundMuted] = useState(initialPrefs.soundMuted);
  const [lang, setLang] = useState(initialPrefs.lang || 'en');
  const [studentTab, setStudentTab] = useState('overview');
  const [examsSubTab, setExamsSubTab] = useState('exams');
  const [instructorTab, setInstructorTab] = useState('overview');
  const [adminTab, setAdminTab] = useState('kpis');
  const [dismissedAnnouncementIds, setDismissedAnnouncementIds] = useState([]);
  const [toasts, setToasts] = useState([]);
  // Keep in-memory blob URLs for recorded voice notes (never stored in localStorage)
  const audioBlobRegistryRef = useRef({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors
    }
  }, [data]);

  useEffect(() => {
    try {
      localStorage.setItem(
        UI_PREFS_KEY,
        JSON.stringify({ activeRole, authUser, darkMode, soundMuted, lang })
      );
    } catch {
      // Ignore storage errors
    }
  }, [activeRole, authUser, darkMode, soundMuted, lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', darkMode ? '#0F172A' : '#1D35B3');
    }
  }, [darkMode]);

  useEffect(() => {
    const root = document.documentElement;
    const rtl = lang === 'eg' || lang === 'sa';
    root.dir = rtl ? 'rtl' : 'ltr';
    root.lang = lang === 'sa' ? 'ar-SA' : lang === 'eg' ? 'ar-EG' : 'en';
  }, [lang]);

  const isRtl = lang === 'eg' || lang === 'sa';
  const tr = useMemo(() => getTranslations(lang), [lang]);
  const toggleLang = () =>
    setLang((prev) => (prev === 'en' ? 'eg' : prev === 'eg' ? 'sa' : 'en'));

  const showToast = (message, variant = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const resetDemoData = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    audioBlobRegistryRef.current = {};
    setData(initialMockData);
    setDismissedAnnouncementIds([]);
    showToast('Demo data restored to fresh defaults!', 'info');
  };

  const pushNotification = (notif) => {
    setData((prev) => ({
      ...prev,
      notifications: [
        {
          id: `notif-${Date.now()}`,
          time: 'Just now',
          read: false,
          type: 'info',
          ...notif,
        },
        ...prev.notifications,
      ],
    }));
  };

  // Current student & instructor helpers
  const currentStudent =
    data.students.find((s) => s.id === CURRENT_STUDENT_ID) || data.students[0];
  const currentInstructor =
    data.instructors.find((i) => i.id === CURRENT_INSTRUCTOR_ID) || data.instructors[0];

  // Computed student metrics
  const studentAttendanceStats = useMemo(() => {
    const sessions = data.attendanceSessions || [];
    let present = 0;
    let late = 0;
    let absent = 0;
    sessions.forEach((sess) => {
      const status = sess.records?.[CURRENT_STUDENT_ID];
      if (status === 'present') present += 1;
      else if (status === 'late') late += 1;
      else if (status === 'absent') absent += 1;
    });
    const total = present + late + absent;
    const rate = total > 0 ? Math.round(((present + late * 0.75) / total) * 100) : 100;
    return { present, late, absent, total, rate };
  }, [data.attendanceSessions]);

  const studentExamAvg = useMemo(() => {
    const completed = (data.exams || []).filter((e) => e.status === 'completed');
    if (completed.length === 0) return currentStudent?.avgScore || 85;
    const sum = completed.reduce((acc, e) => acc + (e.score || 0), 0);
    return Math.round(sum / completed.length);
  }, [data.exams, currentStudent]);

  // --- STUDENT ACTIONS ---
  const addXp = (amount, reason) => {
    if (!amount) return;
    setData((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === CURRENT_STUDENT_ID ? { ...s, xp: s.xp + amount } : s
      ),
    }));
    if (reason) {
      showToast(`+${amount} XP — ${reason}`, 'gold');
    }
  };

  const toggleChecklistItem = (id) => {
    let awardedXp = 0;
    let label = '';
    setData((prev) => ({
      ...prev,
      dailyChecklist: prev.dailyChecklist.map((item) => {
        if (item.id !== id) return item;
        const nextDone = !item.done;
        if (nextDone) {
          awardedXp = item.xp;
          label = item.title;
        }
        return { ...item, done: nextDone };
      }),
    }));
    if (awardedXp > 0) {
      addXp(awardedXp, `Completed: ${label}`);
    }
  };

  const togglePrepStep = (stepIndex) => {
    let becameDone = false;
    setData((prev) => {
      const steps = [...(prev.sessionPrep.completedSteps || [false, false, false, false])];
      steps[stepIndex] = !steps[stepIndex];
      becameDone = steps[stepIndex];
      return {
        ...prev,
        sessionPrep: {
          ...prev.sessionPrep,
          completedSteps: steps,
        },
      };
    });
    if (becameDone) {
      addXp(20, 'Session Prep step completed');
    }
  };

  const saveIceBreakerAnswer = (text) => {
    setData((prev) => {
      const steps = [...(prev.sessionPrep.completedSteps || [false, false, false, false])];
      if (text.trim().length >= 8) {
        steps[3] = true;
      }
      return {
        ...prev,
        sessionPrep: {
          ...prev.sessionPrep,
          iceBreakerAnswer: text,
          completedSteps: steps,
        },
      };
    });
  };

  const saveAssignmentDraft = (assignmentId, draftText) => {
    setData((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === assignmentId ? { ...a, draftText } : a
      ),
    }));
  };

  const submitQuizAssignment = (assignmentId, selectedAnswers) => {
    const target = data.assignments.find((a) => a.id === assignmentId);
    if (!target) return null;
    const total = target.questions.length;
    const correctCount = target.questions.reduce(
      (acc, q, idx) => (selectedAnswers[idx] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const score = Math.round((correctCount / total) * 100);
    const feedback =
      score >= 80
        ? 'Awesome accuracy! Your polite phrases and grammar choices are super natural.'
        : 'Good effort! Review the highlighted explanations below and try using these phrases in class.';

    setData((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === assignmentId
          ? {
              ...a,
              status: 'reviewed',
              userAnswers: selectedAnswers,
              grade: score,
              feedback,
              submittedAt: 'Just now',
            }
          : a
      ),
    }));
    addXp(target.xpReward || 50, `Quiz graded (${score}%)`);
    return { score, correctCount, total };
  };

  const submitWritingAssignment = (assignmentId, text) => {
    const target = data.assignments.find((a) => a.id === assignmentId);
    setData((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === assignmentId
          ? {
              ...a,
              status: 'submitted',
              submittedText: text,
              draftText: text,
              submittedAt: 'Just now',
            }
          : a
      ),
    }));
    addXp(target?.xpReward || 60, 'Writing homework submitted');
    showToast('Homework submitted! Your instructor can review it now.', 'success');
  };

  const submitSpeakingAssignment = (assignmentId, audioMeta) => {
    const target = data.assignments.find((a) => a.id === assignmentId);
    if (audioMeta?.blobUrl) {
      audioBlobRegistryRef.current[assignmentId] = audioMeta.blobUrl;
    }
    setData((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === assignmentId
          ? {
              ...a,
              status: 'submitted',
              audioDuration: audioMeta?.duration || 12,
              audioSimulated: Boolean(audioMeta?.simulated),
              submittedAt: 'Just now',
            }
          : a
      ),
    }));
    addXp(target?.xpReward || 70, 'Speaking voice note submitted');
    showToast('Voice note submitted to Ms. Sarah!', 'success');
  };

  const getAssignmentAudioUrl = (assignmentId) =>
    audioBlobRegistryRef.current[assignmentId] || null;

  const toggleVocabMastery = (cardId) => {
    let nowMastered = false;
    setData((prev) => ({
      ...prev,
      practiceHub: {
        ...prev.practiceHub,
        vocabDeck: prev.practiceHub.vocabDeck.map((card) => {
          if (card.id !== cardId) return card;
          const nextStatus = card.status === 'mastered' ? 'review' : 'mastered';
          nowMastered = nextStatus === 'mastered';
          return { ...card, status: nextStatus };
        }),
      },
    }));
    if (nowMastered) {
      addXp(10, 'Word mastered');
    }
  };

  const completeExam = (examId, userAnswers, score) => {
    setData((prev) => ({
      ...prev,
      exams: prev.exams.map((ex) =>
        ex.id === examId
          ? {
              ...ex,
              status: 'completed',
              userAnswers,
              score,
              completedAt: 'Just now',
            }
          : ex
      ),
    }));
    addXp(90, `Exam completed (${score}%)`);
  };

  const recordGameScore = (gameName, score, xpEarned) => {
    if (xpEarned > 0) {
      addXp(xpEarned, `${gameName}: ${score} pts`);
    } else {
      showToast(`${gameName} finished (${score} pts). Play again to earn XP!`, 'info');
    }
  };

  const addNote = (note) => {
    const newNote = {
      id: `note-${Date.now()}`,
      title: note.title?.trim() || 'Untitled Note',
      folder: note.folder || 'Restaurant & Dining',
      tags: note.tags?.length ? note.tags : ['#Vocabulary'],
      color: note.color || 'blue',
      content: note.content || '',
      updatedAt: 'Just now',
    };
    setData((prev) => ({
      ...prev,
      notes: [newNote, ...prev.notes],
    }));
    showToast('Saved to Smart Notebook ✓', 'success');
    return newNote;
  };

  const updateNote = (noteId, patch) => {
    setData((prev) => ({
      ...prev,
      notes: prev.notes.map((n) =>
        n.id === noteId ? { ...n, ...patch, updatedAt: 'Auto-saved just now' } : n
      ),
    }));
  };

  const deleteNote = (noteId) => {
    setData((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
    }));
    showToast('Note deleted', 'info');
  };

  const markNotificationRead = (id) => {
    setData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  };

  const markAllNotificationsRead = () => {
    setData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const dismissAnnouncement = (id) => {
    setDismissedAnnouncementIds((prev) => [...prev, id]);
  };

  // --- INSTRUCTOR ACTIONS (Sync live to Student Dashboard) ---
  const updateSessionPrep = (prepPatch) => {
    setData((prev) => ({
      ...prev,
      sessionPrep: {
        ...prev.sessionPrep,
        ...prepPatch,
      },
    }));
    pushNotification({
      title: 'Session Prep Updated',
      body: `Ms. Sarah updated prep for "${prepPatch.topic || data.sessionPrep.topic}".`,
      type: 'session',
    });
    showToast('Session Prep published! Student Dashboard updated.', 'success');
  };

  const setStudentAttendance = (date, studentId, status, topic = 'Live Speaking Session') => {
    setData((prev) => {
      const existingIdx = prev.attendanceSessions.findIndex((s) => s.date === date);
      let nextSessions;
      if (existingIdx >= 0) {
        nextSessions = prev.attendanceSessions.map((sess, idx) =>
          idx === existingIdx
            ? { ...sess, records: { ...sess.records, [studentId]: status } }
            : sess
        );
      } else {
        nextSessions = [
          ...prev.attendanceSessions,
          { date, topic, records: { [studentId]: status } },
        ];
      }

      // Recompute attendance % for this student from recorded sessions
      let present = 0;
      let late = 0;
      let total = 0;
      nextSessions.forEach((sess) => {
        const st = sess.records?.[studentId];
        if (st) {
          total += 1;
          if (st === 'present') present += 1;
          else if (st === 'late') late += 1;
        }
      });
      const computedRate = total > 0 ? Math.round(((present + late * 0.75) / total) * 100) : 100;
      const nextStudents = prev.students.map((stu) =>
        stu.id === studentId
          ? {
              ...stu,
              skillScores: {
                ...(stu.skillScores || {}),
                Attendance: computedRate,
              },
            }
          : stu
      );

      return { ...prev, attendanceSessions: nextSessions, students: nextStudents };
    });
  };

  const updateAssignment = (assignmentId, patch) => {
    setData((prev) => ({
      ...prev,
      assignments: (prev.assignments || []).map((a) =>
        a.id === assignmentId ? { ...a, ...patch } : a
      ),
    }));
    showToast('Homework updated & synced to Student Dashboard!', 'success');
  };

  const deleteAssignment = (assignmentId) => {
    setData((prev) => ({
      ...prev,
      assignments: (prev.assignments || []).filter((a) => a.id !== assignmentId),
    }));
    showToast('Homework removed', 'info');
  };

  const updateVideo = (videoId, patch) => {
    setData((prev) => ({
      ...prev,
      videos: (prev.videos || []).map((v) =>
        v.id === videoId ? { ...v, ...patch } : v
      ),
    }));
    showToast('Video updated & synced to Student Videos!', 'success');
  };

  const deleteVideo = (videoId) => {
    setData((prev) => ({
      ...prev,
      videos: (prev.videos || []).filter((v) => v.id !== videoId),
    }));
    showToast('Video removed', 'info');
  };

  const updateStudyTask = (taskId, patch) => {
    setData((prev) => ({
      ...prev,
      studyTasks: (prev.studyTasks || []).map((t) =>
        t.id === taskId ? { ...t, ...patch } : t
      ),
    }));
    showToast('Study task updated & synced to Student Tasks!', 'success');
  };

  const updateStudentNote = (studentId, instructorNote) => {
    setData((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === studentId ? { ...s, instructorNote } : s
      ),
    }));
    showToast('Student report note saved ✓', 'success');
  };

  const createAssignment = (assignment) => {
    const newAsg = {
      id: `asg-${Date.now()}`,
      status: 'pending',
      xpReward: 65,
      ...assignment,
    };
    setData((prev) => ({
      ...prev,
      assignments: [newAsg, ...prev.assignments],
    }));
    pushNotification({
      title: 'New Homework Assigned',
      body: `"${newAsg.title}" due ${newAsg.dueDate}. Complete it for +${newAsg.xpReward} XP!`,
      type: 'homework',
    });
    showToast('Assignment published to Student Dashboard!', 'success');
  };

  const createExam = (exam) => {
    const newExam = {
      id: `exam-${Date.now()}`,
      status: 'available',
      level: 'B1',
      ...exam,
    };
    setData((prev) => ({
      ...prev,
      exams: [newExam, ...prev.exams],
    }));
    pushNotification({
      title: 'New Timed Exam Available',
      body: `"${newExam.title}" is now open in your Exams & Reports tab.`,
      type: 'session',
    });
    showToast('Exam published to Student Dashboard!', 'success');
  };

  const gradeSubmission = (assignmentId, grade, feedback) => {
    const target = data.assignments.find((a) => a.id === assignmentId);
    setData((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === assignmentId
          ? {
              ...a,
              status: 'reviewed',
              grade: Number(grade),
              feedback: feedback.trim() || 'Great job! Keep practicing.',
            }
          : a
      ),
    }));
    pushNotification({
      title: 'Assignment Reviewed & Graded',
      body: `Ms. Sarah graded "${target?.title || 'your homework'}": ${grade}/100 🌟`,
      type: 'feedback',
    });
    showToast('Grade & feedback sent to Student Dashboard!', 'success');
  };

  const sendEncouragement = (studentId, customMsg) => {
    const student = data.students.find((s) => s.id === studentId);
    pushNotification({
      title: `Message from ${currentInstructor.name}`,
      body:
        customMsg ||
        `Keep going, ${student?.name?.split(' ')[0] || 'champ'}! We missed you in class—review this week's prep and join us tomorrow! 💪`,
      type: 'feedback',
    });
    showToast(`Encouragement sent to ${student?.name || 'student'}!`, 'success');
  };

  // --- ADMIN ACTIONS ---
  const addStudent = (student) => {
    const newStudent = {
      id: `stu-${Date.now()}`,
      streak: 1,
      xp: 100,
      avgScore: 80,
      skillScores: { Listening: 80, Vocabulary: 80, Grammar: 78, Speaking: 82, Attendance: 100 },
      status: 'active',
      ...student,
    };
    setData((prev) => ({
      ...prev,
      students: [newStudent, ...prev.students],
    }));
    showToast(`Added student ${newStudent.name}`, 'success');
  };

  const updateStudent = (id, patch) => {
    setData((prev) => ({
      ...prev,
      students: prev.students.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
    showToast('Student updated', 'success');
  };

  const deleteStudent = (id) => {
    if (id === CURRENT_STUDENT_ID) {
      showToast('Demo student Omar Hassan cannot be deleted.', 'info');
      return;
    }
    setData((prev) => ({
      ...prev,
      students: prev.students.filter((s) => s.id !== id),
    }));
    showToast('Student removed', 'info');
  };

  const addInstructor = (instructor) => {
    const colors = ['bg-brand-primary', 'bg-emerald-600', 'bg-amber-600', 'bg-indigo-600'];
    const newInst = {
      id: `inst-${Date.now()}`,
      rating: 5.0,
      status: 'active',
      groups: [],
      avatarColor: colors[data.instructors.length % colors.length],
      ...instructor,
    };
    setData((prev) => ({
      ...prev,
      instructors: [...prev.instructors, newInst],
    }));
    showToast(`Added instructor ${newInst.name}`, 'success');
  };

  const updateInstructor = (id, patch) => {
    setData((prev) => ({
      ...prev,
      instructors: prev.instructors.map((inst) =>
        inst.id === id ? { ...inst, ...patch } : inst
      ),
    }));
    showToast('Instructor status updated', 'success');
  };

  const deleteInstructor = (id) => {
    if (id === CURRENT_INSTRUCTOR_ID) {
      showToast('Primary demo instructor cannot be deleted.', 'info');
      return;
    }
    setData((prev) => ({
      ...prev,
      instructors: prev.instructors.filter((inst) => inst.id !== id),
    }));
    showToast('Instructor removed', 'info');
  };

  const addGroup = (group) => {
    const newGroup = {
      id: `grp-${Date.now()}`,
      capacity: 12,
      batch: 'Batch 15 — Jan 2027',
      ...group,
    };
    setData((prev) => ({
      ...prev,
      groups: [...prev.groups, newGroup],
    }));
    showToast(`Created group ${newGroup.name}`, 'success');
  };

  const updateGroup = (groupId, patch) => {
    setData((prev) => ({
      ...prev,
      groups: prev.groups.map((g) => (g.id === groupId ? { ...g, ...patch } : g)),
    }));
    showToast('Batch / Group updated', 'success');
  };

  const deleteGroup = (groupId) => {
    setData((prev) => ({
      ...prev,
      groups: prev.groups.filter((g) => g.id !== groupId),
    }));
    showToast('Group removed', 'info');
  };

  const togglePlatformSetting = (key) => {
    setData((prev) => ({
      ...prev,
      platformSettings: {
        ...(prev.platformSettings || initialMockData.platformSettings),
        [key]: !(prev.platformSettings?.[key] ?? true),
      },
    }));
    showToast('Platform setting updated ✓', 'success');
  };

  const postAnnouncement = (announcement) => {
    const newAnn = {
      id: `ann-${Date.now()}`,
      createdAt: 'Just now',
      type: 'info',
      ...announcement,
    };
    setData((prev) => ({
      ...prev,
      announcements: [newAnn, ...prev.announcements],
    }));
    pushNotification({
      title: `Announcement: ${newAnn.title}`,
      body: newAnn.message,
      type: 'info',
    });
    showToast('Global announcement published across all dashboards!', 'success');
  };

  const deleteAnnouncement = (id) => {
    setData((prev) => ({
      ...prev,
      announcements: prev.announcements.filter((a) => a.id !== id),
    }));
  };

  // --- VIDEOS & STUDY TASKS ACTIONS ---
  const toggleVideoWatched = (videoId) => {
    let newlyWatched = false;
    let xpAmt = 30;
    setData((prev) => ({
      ...prev,
      videos: (prev.videos || []).map((v) => {
        if (v.id !== videoId) return v;
        const nextWatched = !v.watched;
        if (nextWatched) {
          newlyWatched = true;
          xpAmt = v.xpReward || 30;
        }
        return { ...v, watched: nextWatched };
      }),
    }));
    if (newlyWatched) {
      addXp(xpAmt, 'Video lesson completed');
    }
  };

  const answerVideoCheck = (videoId, optionIndex) => {
    const target = (data.videos || []).find((v) => v.id === videoId);
    if (!target || !target.quickCheck) return false;
    const isCorrect = optionIndex === target.quickCheck.correctIndex;
    if (isCorrect && !target.checkSolved) {
      setData((prev) => ({
        ...prev,
        videos: prev.videos.map((v) =>
          v.id === videoId ? { ...v, checkSolved: true, watched: true } : v
        ),
      }));
      addXp(20, 'Quick Video Check passed');
    }
    return isCorrect;
  };

  const addVideo = (video) => {
    const newVid = {
      id: `vid-${Date.now()}`,
      level: 'B1',
      instructor: currentInstructor?.name || 'Ms. Sarah Nabil',
      watched: false,
      checkSolved: false,
      xpReward: 30,
      keyPhrases: ['Practice this phrase out loud!', 'Use it in our next live class.'],
      ...video,
    };
    setData((prev) => ({
      ...prev,
      videos: [newVid, ...(prev.videos || [])],
    }));
    pushNotification({
      title: 'New Lesson Video Published',
      body: `"${newVid.title}" is now ready in your Videos section!`,
      type: 'session',
    });
    showToast('Video published to Student Videos section!', 'success');
  };

  const setTaskStatus = (taskId, status) => {
    let earnedXp = 0;
    let taskTitle = '';
    setData((prev) => ({
      ...prev,
      studyTasks: (prev.studyTasks || []).map((t) => {
        if (t.id !== taskId) return t;
        if (status === 'done' && t.status !== 'done') {
          earnedXp = t.xpReward || 25;
          taskTitle = t.title;
        }
        return { ...t, status };
      }),
    }));
    if (earnedXp > 0) {
      addXp(earnedXp, `Task completed: ${taskTitle}`);
    }
  };

  const toggleTaskSubtask = (taskId, subtaskId) => {
    let earnedXp = 0;
    let taskTitle = '';
    setData((prev) => ({
      ...prev,
      studyTasks: (prev.studyTasks || []).map((t) => {
        if (t.id !== taskId) return t;
        const nextSubs = (t.subtasks || []).map((st) =>
          st.id === subtaskId ? { ...st, done: !st.done } : st
        );
        const allDone = nextSubs.length > 0 && nextSubs.every((st) => st.done);
        const nextStatus = allDone ? 'done' : t.status === 'done' ? 'in-progress' : t.status;
        if (allDone && t.status !== 'done') {
          earnedXp = t.xpReward || 25;
          taskTitle = t.title;
        }
        return { ...t, subtasks: nextSubs, status: nextStatus };
      }),
    }));
    if (earnedXp > 0) {
      addXp(earnedXp, `All subtasks done: ${taskTitle}`);
    }
  };

  const addStudyTask = (task, fromInstructor = false) => {
    const newTask = {
      id: `tsk-${Date.now()}`,
      arabicHint: fromInstructor ? 'مهمة جديدة من الإنستراكتور' : 'مهمة شخصية أضفتها لجدولك',
      category: task.category || 'Daily Habit',
      priority: task.priority || 'medium',
      dueLabel: task.dueLabel || 'This Week',
      status: 'todo',
      xpReward: fromInstructor ? 40 : 20,
      subtasks: task.subtasks || [],
      isPersonal: !fromInstructor,
      ...task,
    };
    setData((prev) => ({
      ...prev,
      studyTasks: [newTask, ...(prev.studyTasks || [])],
    }));
    if (fromInstructor) {
      pushNotification({
        title: 'New Study Task Assigned',
        body: `${currentInstructor?.name || 'Your instructor'} added a task: "${newTask.title}"`,
        type: 'homework',
      });
      showToast('Task assigned to Student Tasks section!', 'success');
    } else {
      showToast('Task added to your checklist!', 'success');
    }
  };

  const deleteStudyTask = (taskId) => {
    setData((prev) => ({
      ...prev,
      studyTasks: (prev.studyTasks || []).filter((t) => t.id !== taskId),
    }));
    showToast('Task removed', 'info');
  };

  const login = (emailInput, passwordInput) => {
    const cleanEmail = String(emailInput || '').trim().toLowerCase();
    const cleanPass = String(passwordInput || '');
    const matched = DEMO_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === cleanEmail && acc.password === cleanPass
    );
    if (!matched) {
      return { ok: false };
    }
    const sessionUser = {
      id: matched.id,
      role: matched.role,
      name: matched.name,
      email: matched.email,
      level: matched.level || null,
      group: matched.group || null,
      title: matched.title || null,
    };
    setAuthUser(sessionUser);
    setActiveRole(matched.role);
    showToast(`${tr.auth.welcomeToast}, ${matched.name}!`, 'gold');
    return { ok: true, account: sessionUser };
  };

  const logout = () => {
    setAuthUser(null);
    setActiveRole('landing');
    showToast(tr.auth.loggedOutToast, 'info');
  };

  const value = {
    data,
    activeRole,
    setActiveRole,
    authUser,
    login,
    logout,
    darkMode,
    setDarkMode,
    toggleDarkMode: () => setDarkMode((d) => !d),
    soundMuted,
    setSoundMuted,
    toggleSoundMuted: () => setSoundMuted((m) => !m),
    lang,
    setLang,
    toggleLang,
    isRtl,
    tr,
    studentTab,
    setStudentTab,
    examsSubTab,
    setExamsSubTab,
    instructorTab,
    setInstructorTab,
    adminTab,
    setAdminTab,
    currentStudent,
    currentInstructor,
    studentAttendanceStats,
    studentExamAvg,
    dismissedAnnouncementIds,
    dismissAnnouncement,
    toasts,
    showToast,
    dismissToast,
    resetDemoData,
    // Student
    addXp,
    toggleChecklistItem,
    togglePrepStep,
    saveIceBreakerAnswer,
    saveAssignmentDraft,
    submitQuizAssignment,
    submitWritingAssignment,
    submitSpeakingAssignment,
    getAssignmentAudioUrl,
    toggleVocabMastery,
    completeExam,
    recordGameScore,
    addNote,
    updateNote,
    deleteNote,
    markNotificationRead,
    markAllNotificationsRead,
    toggleVideoWatched,
    answerVideoCheck,
    addVideo,
    setTaskStatus,
    toggleTaskSubtask,
    addStudyTask,
    deleteStudyTask,
    // Instructor
    updateSessionPrep,
    setStudentAttendance,
    createAssignment,
    updateAssignment,
    deleteAssignment,
    updateVideo,
    deleteVideo,
    updateStudyTask,
    updateStudentNote,
    createExam,
    gradeSubmission,
    sendEncouragement,
    // Admin
    addStudent,
    updateStudent,
    deleteStudent,
    addInstructor,
    updateInstructor,
    deleteInstructor,
    addGroup,
    updateGroup,
    deleteGroup,
    togglePlatformSetting,
    postAnnouncement,
    deleteAnnouncement,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
