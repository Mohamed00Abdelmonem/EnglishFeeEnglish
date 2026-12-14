import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  Moon,
  Presentation,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import EfeLogo from '../../components/common/EfeLogo';
import LanguageSwitcher from '../../components/common/LanguageSwitcher';
import { DEMO_ACCOUNTS, useApp } from '../../context/AppContext';

const ROLE_ICONS = {
  student: GraduationCap,
  instructor: Presentation,
  admin: ShieldCheck,
};

export default function LoginPage() {
  const { setActiveRole, login, darkMode, toggleDarkMode, lang, isRtl, tr } = useApp();

  const [email, setEmail] = useState('student@efe.com');
  const [password, setPassword] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      setError(tr.auth.invalidError);
    } else {
      setError('');
    }
  };

  const handleQuickLogin = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
    login(account.email, account.password);
  };

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-[#FAFAFA] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Editorial Photographic Left Panel (Desktop) */}
      <aside className="hidden lg:flex lg:col-span-5 relative overflow-hidden bg-[#0F172A] text-white p-10 flex-col justify-between border-e border-slate-800">
        <img
          src="/images/landing/hero-efe.png"
          alt="EFE Live English Learning"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0F172A]/80" />

        <div className="relative z-10">
          <EfeLogo size="md" variant="onBlue" />
        </div>

        <div className="relative z-10 space-y-8 max-w-sm">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
              {tr.auth.badge}
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight leading-snug">
              {tr.auth.title}
            </h1>
            <p className="text-sm text-blue-100/85 leading-relaxed">
              {tr.auth.subtitle}
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-white/15">
            {[
              { num: '01', text: 'Flipped-classroom prep before live sessions' },
              { num: '02', text: 'Structured homework, audio notes & instant feedback' },
              { num: '03', text: 'Attendance & monthly CEFR progress analytics' },
            ].map((item) => (
              <div key={item.num} className="flex items-start gap-3">
                <span className="text-xs font-mono font-bold text-[#FBBF24] pt-0.5">
                  {item.num}
                </span>
                <p className="text-xs text-blue-50/90 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-blue-200/70">
          © 2026 EFE — {lang === 'en' ? 'English in English' : 'انجلش في انجلش'}
        </p>
      </aside>

      {/* Right Form Panel */}
      <div className="lg:col-span-7 flex flex-col min-h-screen">
        {/* Top Controls */}
        <header className="w-full max-w-2xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setActiveRole('landing')}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
            <BackIcon className="w-3.5 h-3.5" />
            <span>{tr.auth.backHome}</span>
          </button>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-amber-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-6 sm:py-10">
          <div className="w-full max-w-md space-y-6">
            {/* Mobile Photographic Brand Banner */}
            <div className="lg:hidden space-y-3">
              <div className="h-32 rounded-xl overflow-hidden relative flex items-center px-5 bg-[#0F172A]">
                <img
                  src="/images/landing/hero-efe.png"
                  alt="EFE"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#0F172A]/80" />
                <div className="relative z-10 flex items-center justify-between w-full gap-3">
                  <EfeLogo size="xs" variant="onBlue" />
                  <span className="px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/35 text-[#FBBF24] text-[10px] font-bold">
                    {tr.auth.badge}
                  </span>
                </div>
              </div>
              <div>
                <h1 className="text-xl font-extrabold">{tr.auth.title}</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {tr.auth.subtitle}
                </p>
              </div>
            </div>

            {/* Clean Hairline Form Card */}
            <form
              onSubmit={handleSubmit}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-card space-y-4"
            >
              {error && (
                <div className="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-xs font-medium text-red-700 dark:text-red-300">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {tr.auth.emailLabel}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                  <input
                    type="email"
                    dir="ltr"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder={tr.auth.emailPlaceholder}
                    className="w-full ps-9 pe-3 py-2.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D35B3] dark:focus:ring-[#FBBF24]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {tr.auth.passwordLabel}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    dir="ltr"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder={tr.auth.passwordPlaceholder}
                    className="w-full ps-9 pe-10 py-2.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D35B3] dark:focus:ring-[#FBBF24]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label="Toggle password visibility"
                    className="absolute top-1/2 -translate-y-1/2 end-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#1D35B3] hover:bg-[#16288A] text-white font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                <span>{tr.auth.signInBtn}</span>
                <ForwardIcon className="w-4 h-4" />
              </button>
            </form>

            {/* Clean Hairline Demo Accounts List */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-card">
              <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {tr.auth.demoBoxTitle}
                </p>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {DEMO_ACCOUNTS.map((acc) => {
                  const Icon = ROLE_ICONS[acc.role] || ShieldCheck;
                  const isStudent = acc.role === 'student';
                  return (
                    <div
                      key={acc.id}
                      className="px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Icon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {tr.auth.roles[acc.role]}
                          </span>
                          {isStudent && (
                            <span className="px-1.5 py-0.5 rounded bg-[#EEF2FF] dark:bg-blue-950/60 text-[#1D35B3] dark:text-blue-300 text-[10px] font-bold">
                              Default
                            </span>
                          )}
                        </div>
                        <p
                          dir="ltr"
                          className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5 truncate"
                        >
                          {acc.email} / {acc.password}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleQuickLogin(acc)}
                        className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                          isStudent
                            ? 'bg-[#1D35B3] hover:bg-[#16288A] text-white'
                            : 'border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {tr.auth.fillCredentials}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
