import React from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  BookOpenCheck,
  ClipboardList,
  FileBarChart2,
  Gamepad2,
  Headphones,
  Home,
  ListChecks,
  MessageSquare,
  NotebookPen,
  PlayCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageTransition } from '../../components/common/MotionPrimitives';
import DashboardShell from '../../components/layout/DashboardShell';
import QuickNoteDrawer from '../../components/common/QuickNoteDrawer';
import StudentOverview from './StudentOverview';
import SessionPrepPage from './SessionPrepPage';
import VideosPage from './VideosPage';
import TasksPage from './TasksPage';
import AssignmentsPage from './AssignmentsPage';
import PracticeHubPage from './PracticeHubPage';
import GamesArenaPage from './GamesArenaPage';
import ExamsReportsPage from './ExamsReportsPage';
import CommunityPage from './CommunityPage';
import NotebookPage from './NotebookPage';

export default function StudentDashboard() {
  const { data, studentTab, setStudentTab, setExamsSubTab, currentStudent, tr, isRtl } = useApp();

  const pendingHomeworkCount = (data.assignments || []).filter(
    (a) => a.status === 'pending'
  ).length;
  const unwatchedVideosCount = (data.videos || []).filter((v) => !v.watched).length;
  const openTasksCount = (data.studyTasks || []).filter((t) => t.status !== 'done').length;

  const navItems = [
    { id: 'overview', label: tr.studentNav.overview, shortLabel: tr.studentNav.overviewShort, icon: Home },
    { id: 'prep', label: tr.studentNav.prep, shortLabel: tr.studentNav.prepShort, icon: BookOpenCheck },
    {
      id: 'videos',
      label: tr.studentNav.videos,
      shortLabel: tr.studentNav.videosShort,
      icon: PlayCircle,
      badge: unwatchedVideosCount,
    },
    {
      id: 'tasks',
      label: tr.studentNav.tasks,
      shortLabel: tr.studentNav.tasksShort,
      icon: ListChecks,
      badge: openTasksCount,
    },
    {
      id: 'assignments',
      label: tr.studentNav.assignments,
      shortLabel: tr.studentNav.assignmentsShort,
      icon: ClipboardList,
      badge: pendingHomeworkCount,
    },
    { id: 'practice', label: tr.studentNav.practice, shortLabel: tr.studentNav.practiceShort, icon: Headphones },
    { id: 'games', label: tr.studentNav.games, shortLabel: tr.studentNav.gamesShort, icon: Gamepad2 },
    { id: 'exams', label: tr.studentNav.exams, shortLabel: tr.studentNav.examsShort, icon: FileBarChart2 },
    { id: 'community', label: tr.studentNav.community, shortLabel: tr.studentNav.communityShort, icon: MessageSquare },
    { id: 'notes', label: tr.studentNav.notes, shortLabel: tr.studentNav.notesShort, icon: NotebookPen },
  ];

  return (
    <>
      <DashboardShell
        roleLabel={currentStudent?.name || 'Omar Hassan'}
        roleSubtitle={`${isRtl ? 'المستوى' : 'Level'} ${currentStudent?.level || 'B1'} • B1-Evening`}
        navItems={navItems}
        bottomNavIds={['overview', 'prep', 'practice', 'games', 'community']}
        activeTab={studentTab}
        onTabChange={(nextTab) => {
          if (nextTab === 'exams') {
            setExamsSubTab('exams');
          }
          setStudentTab(nextTab);
        }}
      >
        <AnimatePresence mode="wait">
          <PageTransition key={studentTab}>
            {studentTab === 'overview' && <StudentOverview />}
            {studentTab === 'prep' && <SessionPrepPage />}
            {studentTab === 'videos' && <VideosPage />}
            {studentTab === 'tasks' && <TasksPage />}
            {studentTab === 'assignments' && <AssignmentsPage />}
            {studentTab === 'practice' && <PracticeHubPage />}
            {studentTab === 'games' && <GamesArenaPage />}
            {studentTab === 'exams' && <ExamsReportsPage />}
            {studentTab === 'community' && <CommunityPage />}
            {studentTab === 'notes' && <NotebookPage />}
          </PageTransition>
        </AnimatePresence>
      </DashboardShell>
      <QuickNoteDrawer hideOnMobile={studentTab === 'community'} />
    </>
  );
}
