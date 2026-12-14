import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Award, CheckCircle2, RotateCcw, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AnimatedProgressBar } from '../../components/common/MotionPrimitives';

const LEVEL_RESULTS = [
  {
    level: 'A1',
    title: 'Beginner Starter',
    en: 'Great start! We will help you build everyday sentences and speak confidently from week one without word-by-word translation.',
    arabic: 'بداية ممتازة! هنساعدك تبني جمل يومية وتنطق بثقة من أول أسبوع من غير أي ترجمة حرفية.',
    color: 'from-sky-500 to-brand-primary',
  },
  {
    level: 'A1',
    title: 'Beginner Starter',
    en: 'Solid foundation! With quick daily speaking and vocabulary practice, you will start forming full sentences effortlessly.',
    arabic: 'أساسك كويس، ومحتاج ممارسة سريعة في الكلمات اليومية والمحادثة المباشرة.',
    color: 'from-sky-500 to-brand-primary',
  },
  {
    level: 'A2',
    title: 'Elementary Communicator',
    en: 'Nice foundation! In Group A2, you will break speaking hesitation and practice real everyday conversations.',
    arabic: 'مستواك حلو جداً كبداية! في جروب A2 هتكسر رهبة الكلام وتتكلم في مواقف حقيقية.',
    color: 'from-blue-600 to-brand-primary',
  },
  {
    level: 'B1',
    title: 'Intermediate Speaker',
    en: 'Awesome! Your level is B1 — ready to join live conversation groups and speak smoothly at restaurants, work, and travel.',
    arabic: 'عاش! مستواك B1 — جاهز تدخل جروبات المحادثة وتتكلم بسلاسة في المطعم والشغل والسفر.',
    color: 'from-brand-primary to-brand-navy',
  },
  {
    level: 'B2',
    title: 'Upper-Intermediate Fluency',
    en: 'Excellent! At B2, you will focus on natural idioms, spontaneous discussions, and fast spoken fluency.',
    arabic: 'ممتاز جداً! مستواك B2 — هتركز معانا على التعبيرات الطبيعية والـ Idioms والطلاقة السريعة.',
    color: 'from-emerald-600 to-brand-navy',
  },
  {
    level: 'C1',
    title: 'Advanced Mastery',
    en: 'Impressive C1 level! You will polish executive and academic communication through advanced debates and roleplays.',
    arabic: 'مستوى رائع C1! هتصقل لغتك الأكاديمية والبيزنس مع مناقشات متقدمة.',
    color: 'from-amber-500 to-brand-navy',
  },
];

export default function PlacementTestModal({ open, onClose }) {
  const { data, setActiveRole, showToast, lang, tr } = useApp();
  const questions = data.placementQuestions || [];
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const currentQ = questions[step];
  const progress = Math.round(((step + (finished ? 1 : 0)) / Math.max(1, questions.length)) * 100);

  const scoreCount = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const result = LEVEL_RESULTS[scoreCount] || LEVEL_RESULTS[2];

  const handleSelect = (optIndex) => {
    setAnswers((prev) => ({ ...prev, [step]: optIndex }));
  };

  const handleNext = () => {
    if (answers[step] === undefined) return;
    if (step + 1 < questions.length) {
      setStep((s) => s + 1);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setStep(0);
    setAnswers({});
    setFinished(false);
  };

  const handleStartStudentDemo = () => {
    onClose();
    setActiveRole('login');
    showToast(
      `Recommended track: ${result.level} (${result.title}) — Sign in with student@efe.com / 123456`,
      'gold'
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-elevated overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-[#0F172A] text-white">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-brand-gold" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold">{tr.landing.placement.title}</h3>
                  <p className={`text-xs text-blue-100 ${lang === 'en' ? '' : 'font-arabic'}`}>{tr.landing.placement.subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-white/15 transition"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <AnimatedProgressBar
              percent={finished ? 100 : progress}
              heightClass="h-1.5"
              trackClass="bg-slate-100 dark:bg-slate-800"
              barClass="bg-brand-gold"
            />

            <div className="p-6">
              <AnimatePresence mode="wait">
                {!finished && currentQ ? (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-500 dark:text-slate-400">
                        {tr.landing.placement.questionOf
                          .replace('{n}', String(step + 1))
                          .replace('{total}', String(questions.length))}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-brand-primary dark:text-blue-300">
                        CEFR Check: {currentQ.levelTag}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {currentQ.question}
                    </h4>

                    <div className="space-y-2.5">
                      {currentQ.options.map((opt, idx) => {
                        const selected = answers[step] === idx;
                        return (
                          <motion.button
                            key={opt}
                            type="button"
                            whileTap={{ scale: 0.99 }}
                            onClick={() => handleSelect(idx)}
                            className={`w-full text-left px-4 py-3 rounded-2xl border-2 text-sm font-semibold transition flex items-center justify-between ${
                              selected
                                ? 'border-brand-primary bg-blue-50/70 text-brand-primary dark:bg-blue-950/40 dark:text-white'
                                : 'border-slate-200 dark:border-slate-700 hover:border-brand-primary/40 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            <span>{opt}</span>
                            <span
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                selected
                                  ? 'border-brand-primary bg-brand-primary text-white'
                                  : 'border-slate-300 dark:border-slate-600'
                              }`}
                            >
                              {selected && <CheckCircle2 className="w-3.5 h-3.5" />}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        disabled={step === 0}
                        onClick={() => setStep((s) => Math.max(0, s - 1))}
                        className="px-4 py-2 rounded-full text-sm font-semibold text-slate-500 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        {tr.landing.placement.back}
                      </button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        disabled={answers[step] === undefined}
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 rounded-full bg-brand-primary hover:bg-brand-navy disabled:opacity-40 text-white px-6 py-2.5 text-sm font-bold transition shadow"
                      >
                        {step + 1 === questions.length
                          ? tr.landing.placement.finish
                          : tr.landing.placement.next}
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-5 py-2"
                  >
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="mx-auto w-20 h-20 rounded-2xl bg-[#1D35B3] text-white flex flex-col items-center justify-center shadow-sm"
                    >
                      <Award className="w-6 h-6 text-brand-gold mb-0.5" />
                      <span className="text-2xl font-extrabold">{result.level}</span>
                    </motion.div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
                        Score: {scoreCount} / {questions.length} Correct
                      </p>
                      <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                        {result.level} — {result.title}
                      </h4>
                      <p className={`mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed ${lang === 'en' ? '' : 'font-arabic'}`}>
                        {lang === 'en' ? result.en : result.arabic}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={handleStartStudentDemo}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D35B3] hover:bg-[#16288A] text-white px-5 py-3 text-sm font-bold transition"
                      >
                        Explore Student Dashboard ({result.level})
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Retake
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
