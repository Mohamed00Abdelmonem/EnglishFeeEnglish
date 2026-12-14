import React, { Component } from 'react';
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

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected error' };
  }

  handleResetAndReload = () => {
    try {
      localStorage.removeItem('efe_platform_v1');
      localStorage.removeItem('efe_ui_prefs_v1');
    } catch {
      // Ignore storage errors
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-brand-surface dark:bg-slate-950 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-elevated text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-[#EEF2FF] dark:bg-blue-950/60 text-[#1D35B3] dark:text-[#FBBF24] flex items-center justify-center font-extrabold text-lg">
              EFE
            </div>
            <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Something went wrong
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 break-words">
              {this.state.message}
            </p>
            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="flex-1 rounded-xl bg-[#1D35B3] hover:bg-[#16288A] text-white py-2.5 px-4 text-xs font-extrabold transition"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 py-2.5 px-4 text-xs font-bold transition"
              >
                Reset Demo Data
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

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
    <AppErrorBoundary>
      <AppProvider>
        <PwaProvider>
          <AppRouter />
        </PwaProvider>
      </AppProvider>
    </AppErrorBoundary>
  );
}
