import React from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  BookOpenCheck,
  CalendarCheck2,
  ClipboardEdit,
  FolderKanban,
  LayoutDashboard,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageTransition } from '../../components/common/MotionPrimitives';
import DashboardShell from '../../components/layout/DashboardShell';
import InstructorOverview from './InstructorOverview';
import StudentTrackingPage from './StudentTrackingPage';
import ContentStudio from './ContentStudio';
import SessionPrepManager from './SessionPrepManager';
import AttendanceSheet from './AttendanceSheet';
import HomeworkExamManager from './HomeworkExamManager';

export default function InstructorDashboard() {
  const { data, instructorTab, setInstructorTab, currentInstructor } = useApp();

  const gradingCount = (data.assignments || []).filter(
    (a) => a.status === 'submitted'
  ).length;

  const navItems = [
    { id: 'overview', label: 'Overview & Alerts', shortLabel: 'Overview', icon: LayoutDashboard },
    { id: 'students', label: 'Students & Reports', shortLabel: 'Students', icon: Users },
    { id: 'content', label: 'Content Manager', shortLabel: 'Content', icon: FolderKanban },
    { id: 'prep', label: 'Session Prep', shortLabel: 'Prep', icon: BookOpenCheck },
    { id: 'attendance', label: 'Attendance Sheet', shortLabel: 'Attend', icon: CalendarCheck2 },
    {
      id: 'homework',
      label: 'Grading & Exams',
      shortLabel: 'Grading',
      icon: ClipboardEdit,
      badge: gradingCount,
    },
  ];

  return (
    <DashboardShell
      roleLabel={currentInstructor?.name || 'Ms. Sarah Nabil'}
      roleSubtitle="Lead Speaking Coach"
      navItems={navItems}
      activeTab={instructorTab}
      onTabChange={setInstructorTab}
    >
      <AnimatePresence mode="wait">
        <PageTransition key={instructorTab}>
          {instructorTab === 'overview' && <InstructorOverview />}
          {instructorTab === 'students' && <StudentTrackingPage />}
          {instructorTab === 'content' && <ContentStudio />}
          {instructorTab === 'prep' && <SessionPrepManager />}
          {instructorTab === 'attendance' && <AttendanceSheet />}
          {instructorTab === 'homework' && <HomeworkExamManager />}
        </PageTransition>
      </AnimatePresence>
    </DashboardShell>
  );
}
