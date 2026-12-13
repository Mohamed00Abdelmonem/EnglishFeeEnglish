import React from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  BookOpenCheck,
  CalendarCheck2,
  ClipboardEdit,
  FolderKanban,
  LayoutDashboard,
  MessageSquare,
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
import CommunityPage from '../student/CommunityPage';

export default function InstructorDashboard() {
  const { data, instructorTab, setInstructorTab, currentInstructor, tr } = useApp();

  const gradingCount = (data.assignments || []).filter(
    (a) => a.status === 'submitted'
  ).length;

  const navItems = [
    { id: 'overview', label: tr.instructorNav.overview, shortLabel: tr.instructorNav.overviewShort, icon: LayoutDashboard },
    { id: 'students', label: tr.instructorNav.students, shortLabel: tr.instructorNav.studentsShort, icon: Users },
    { id: 'content', label: tr.instructorNav.content, shortLabel: tr.instructorNav.contentShort, icon: FolderKanban },
    { id: 'prep', label: tr.instructorNav.prep, shortLabel: tr.instructorNav.prepShort, icon: BookOpenCheck },
    { id: 'attendance', label: tr.instructorNav.attendance, shortLabel: tr.instructorNav.attendanceShort, icon: CalendarCheck2 },
    {
      id: 'homework',
      label: tr.instructorNav.homework,
      shortLabel: tr.instructorNav.homeworkShort,
      icon: ClipboardEdit,
      badge: gradingCount,
    },
    { id: 'community', label: tr.instructorNav.community, shortLabel: tr.instructorNav.communityShort, icon: MessageSquare },
  ];

  return (
    <DashboardShell
      roleLabel={currentInstructor?.name || 'Ms. Sarah Nabil'}
      roleSubtitle={tr.instructorNav.roleSubtitle}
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
          {instructorTab === 'community' && <CommunityPage />}
        </PageTransition>
      </AnimatePresence>
    </DashboardShell>
  );
}
