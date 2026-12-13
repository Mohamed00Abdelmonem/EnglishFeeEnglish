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
import NotebookPage from './NotebookPage';

export default function StudentDashboard() {
  const { data, studentTab, setStudentTab, currentStudent } = useApp();

  const pendingHomeworkCount = (data.assignments || []).filter(
    (a) => a.status === 'pending'
  ).length;
  const unwatchedVideosCount = (data.videos || []).filter((v) => !v.watched).length;
  const openTasksCount = (data.studyTasks || []).filter((t) => t.status !== 'done').length;

  const navItems = [
    { id: 'overview', label: 'Overview', shortLabel: 'Home', icon: Home },
    { id: 'prep', label: 'Next Session Prep', shortLabel: 'Prep', icon: BookOpenCheck },
    {
      id: 'videos',
      label: 'Videos',
      shortLabel: 'Videos',
      icon: PlayCircle,
      badge: unwatchedVideosCount,
    },
    {
      id: 'tasks',
      label: 'Tasks',
      shortLabel: 'Tasks',
      icon: ListChecks,
      badge: openTasksCount,
    },
    {
      id: 'assignments',
      label: 'Homework',
      shortLabel: 'HW',
      icon: ClipboardList,
      badge: pendingHomeworkCount,
    },
    { id: 'practice', label: 'Practice', shortLabel: 'Practice', icon: Headphones },
    { id: 'games', label: 'Games', shortLabel: 'Games', icon: Gamepad2 },
    { id: 'exams', label: 'Exams & Reports', shortLabel: 'Exams', icon: FileBarChart2 },
    { id: 'notes', label: 'My Notes', shortLabel: 'Notes', icon: NotebookPen },
  ];

  return (
    <>
      <DashboardShell
        roleLabel={currentStudent?.name || 'Omar Hassan'}
        roleSubtitle={`Level ${currentStudent?.level || 'B1'} • B1-Evening`}
        navItems={navItems}
        activeTab={studentTab}
        onTabChange={setStudentTab}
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
            {studentTab === 'notes' && <NotebookPage />}
          </PageTransition>
        </AnimatePresence>
      </DashboardShell>
      <QuickNoteDrawer />
    </>
  );
}
