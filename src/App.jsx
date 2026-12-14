import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import { PwaProvider } from './context/PwaContext';
import { PageTransition } from './components/common/MotionPrimitives';
import ToastContainer from './components/common/ToastContainer';
import PwaInstallModal from './components/common/PwaInstallModal';
import LandingPage from './pages/landing/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import StudentDashboard from './pages/student/StudentDashboard';
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';

function AppRouter() {
  const { activeRole } = useApp();

  return (
    <>
      <AnimatePresence mode="wait">
        <PageTransition key={activeRole}>
          {activeRole === 'landing' && <LandingPage />}
          {activeRole === 'login' && <LoginPage />}
          {activeRole === 'student' && <StudentDashboard />}
          {activeRole === 'instructor' && <InstructorDashboard />}
          {activeRole === 'admin' && <AdminDashboard />}
        </PageTransition>
      </AnimatePresence>
      <PwaInstallModal />
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <PwaProvider>
        <AppRouter />
      </PwaProvider>
    </AppProvider>
  );
}
