import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Award, CheckCircle2, RotateCcw, Sparkles, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AnimatedProgressBar } from '../../components/common/MotionPrimitives';

const LEVEL_RESULTS = [
  {
    level: 'A1',
    title: 'Beginner Starter',
    arabic: 'بداية ممتازة! هنساعدك تبني جمل يومية وتنطق بثقة من أول أسبوع من غير أي ترجمة حرفية.',
    color: 'from-sky-500 to-brand-primary',
  },
  {
    level: 'A1',
    title: 'Beginner Starter',
    arabic: 'أساسك كويس، ومحتاج ممارسة سريعة في الكلمات اليومية والمحادثة المباشرة.',
    color: 'from-sky-500 to-brand-primary',
  },
  {
    level: 'A2',
    title: 'Elementary Communicator',
    arabic: 'مستواك حلو جداً كبداية! في جروب A2 هتكسر رهبة الكلام وتتكلم في مواقف حقيقية.',
    color: 'from-blue-600 to-brand-primary',
  },
  {
    level: 'B1',
    title: 'Intermediate Speaker',
    arabic: 'عاش! مستواك B1 — جاهز تدخل جروبات المحادثة وتتكلم بسلاسة في المطعم والشغل والسفر.',
    color: 'from-brand-primary to-brand-navy',
  },
  {
    level: 'B2',
    title: 'Upper-Intermediate Fluency',
    arabic: 'ممتاز جداً! مستواك B2 — هتركز معانا على التعبيرات الطبيعية والـ Idioms والطلاقة السريعة.',
    color: 'from-emerald-600 to-brand-navy',
  },
  {
    level: 'C1',
    title: 'Advanced Mastery',
    arabic: 'مستوى رائع C1! هتصقل لغتك الأكاديمية والبيزنس مع مناقشات متقدمة.',
    color: 'from-amber-500 to-brand-navy',
  },
];

export default function PlacementTestModal({ open, onClose }) {
  const { data, setActiveRole, showToast } = useApp();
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
    setActiveRole('student');
    showToast(`Welcome to EFE! Recommended track: ${result.level} (${result.title})`, 'gold');
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-efe-hero text-white">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-brand-gold" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold">2-Minute Free Placement Test</h3>
                  <p className="text-xs text-blue-100 font-arabic">اختبار تحديد مستوى سريع من A1 لـ C1</p>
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
                        Question {step + 1} of {questions.length}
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
                        Back
                      </button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        disabled={answers[step] === undefined}
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 rounded-full bg-brand-primary hover:bg-brand-navy disabled:opacity-40 text-white px-6 py-2.5 text-sm font-bold transition shadow"
                      >
                        {step + 1 === questions.length ? 'See My CEFR Level' : 'Next Question'}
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
                      initial={{ scale: 0.6, rotate: -8 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className={`mx-auto w-20 h-20 rounded-3xl bg-gradient-to-br ${result.color} text-white flex flex-col items-center justify-center shadow-lg`}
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
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 font-arabic leading-relaxed">
                        {result.arabic}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={handleStartStudentDemo}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold hover:bg-amber-400 text-brand-navy px-5 py-3 text-sm font-extrabold transition shadow-gold-glow"
                      >
                        Explore Student Dashboard ({result.level})
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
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
