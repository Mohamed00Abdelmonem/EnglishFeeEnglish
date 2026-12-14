import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  Gamepad2,
  MonitorSmartphone,
  PlusSquare,
  Share,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { usePwa } from '../../context/PwaContext';

const COPY = {
  en: {
    badge: 'Fast · Free · < 1 MB',
    appTitle: 'EFE — English in English',
    appSub: 'Official Learning App',
    headline: 'Install EFE as an App on your device',
    desc: 'Launch EFE straight from your home screen in full-screen app mode — zero browser bars, faster loading, and instant access to your lessons.',
    benefits: [
      { icon: Smartphone, text: 'Full-screen native app layout without browser tabs' },
      { icon: Gamepad2, text: '1-tap access to Session Prep, Games & Level Chat' },
      { icon: WifiOff, text: 'Ultra-lightweight with instant offline Notebook access' },
    ],
    installCta: 'Install EFE App',
    installing: 'Opening install prompt...',
    continueBrowser: 'Continue in Browser',
    dontAsk: "Don't show this again",
    iosTitle: 'Install on iPhone / iPad (Safari)',
    iosStep1: 'Tap the Share button at the bottom bar of Safari.',
    iosStep2: 'Scroll down and tap "Add to Home Screen", then tap Add.',
    manualTitle: 'Quick Browser Install (2 Seconds)',
    manualStep1: 'Look for the Install App icon in your browser address bar or ⋮ menu.',
    manualStep2: 'Click "Install EFE" to launch it as a standalone app.',
    gotIt: 'Got it, close',
  },
  eg: {
    badge: 'سريع · مجاني · أقل من 1 MB',
    appTitle: 'EFE — انجلش في انجلش',
    appSub: 'التطبيق الرسمي للمنصة',
    headline: 'نزّل منصة EFE كـ أبلكيشن على جهازك',
    desc: 'افتح المنصة بضغطة واحدة من شاشة موبايلك أو الكمبيوتر بشكل تطبيق كامل — من غير شريط المتصفح وبسرعة رهيبة.',
    benefits: [
      { icon: Smartphone, text: 'شاشة كاملة وتصميم تطبيق حقيقي بدون زحمة المتصفح' },
      { icon: Gamepad2, text: 'دخول فوري على تحضير السيشن والألعاب وشات جروبك' },
      { icon: WifiOff, text: 'خفيف جداً على الجهاز وكشكولك الذكي شغال معاك دايماً' },
    ],
    installCta: 'تثبيت التطبيق الآن',
    installing: 'جاري فتح نافذة التثبيت...',
    continueBrowser: 'أكمل على المتصفح',
    dontAsk: 'عدم الإظهار مرة أخرى',
    iosTitle: 'التثبيت على iPhone / iPad (Safari)',
    iosStep1: 'اضغط على زرار المشاركة (Share) في شريط Safari بالأسفل.',
    iosStep2: 'اختار "Add to Home Screen / إضافة إلى الشاشة الرئيسية" واضغط Add.',
    manualTitle: 'خطوة سريعة للتثبيت من المتصفح',
    manualStep1: 'اضغط على أيقونة التثبيت في شريط العنوان فوق أو افتح قائمة المتصفح (⋮).',
    manualStep2: 'اختار "Install EFE / تثبيت التطبيق" وهيشتغل كأبلكيشن مستقل.',
    gotIt: 'تمام، فهمت',
  },
  sa: {
    badge: 'سريع · مجاني · أقل من 1 MB',
    appTitle: 'EFE — انجلش في انجلش',
    appSub: 'التطبيق الرسمي للمنصة',
    headline: 'ثبّت منصة EFE كتطبيق على جهازك',
    desc: 'افتح المنصة بضغطة واحدة من شاشتك الرئيسية بتجربة تطبيق متكاملة — بدون أشرطة المتصفح وبأداء أسرع.',
    benefits: [
      { icon: Smartphone, text: 'واجهة تطبيق كاملة بدون تبويبات المتصفح' },
      { icon: Gamepad2, text: 'وصول فوري لتحضير الجلسات والألعاب وشات القروب' },
      { icon: WifiOff, text: 'حجم خفيف جداً وحفظ فوري لملاحظاتك حتى بدون إنترنت' },
    ],
    installCta: 'تثبيت التطبيق الآن',
    installing: 'جاري فتح نافذة التثبيت...',
    continueBrowser: 'المتابعة عبر المتصفح',
    dontAsk: 'عدم الإظهار مجدداً',
    iosTitle: 'التثبيت على iPhone / iPad (Safari)',
    iosStep1: 'اضغط على أيقونة المشاركة (Share) في شريط Safari السفلي.',
    iosStep2: 'اختر "Add to Home Screen / إضافة إلى الصفحة الرئيسية" ثم Add.',
    manualTitle: 'خطوة سريعة للتثبيت من المتصفح',
    manualStep1: 'اضغط على أيقونة التثبيت في شريط العنوان بالأعلى أو قائمة المتصفح (⋮).',
    manualStep2: 'اختر "Install EFE / تثبيت التطبيق" وسيعمل كتطبيق مستقل.',
    gotIt: 'تم، إغلاق',
  },
};

export default function PwaInstallModal() {
  const { lang, isRtl } = useApp();
  const {
    modalOpen,
    isIos,
    canNativeInstall,
    dismissInstallModal,
    dismissForever,
    triggerInstall,
  } = usePwa();

  const [showGuide, setShowGuide] = useState(false);
  const [busy, setBusy] = useState(false);

  const c = COPY[lang] || COPY.en;
  const isArabic = lang !== 'en';

  const handleClose = () => {
    setShowGuide(false);
    dismissInstallModal();
  };

  const handleInstallClick = async () => {
    setBusy(true);
    const outcome = await triggerInstall();
    setBusy(false);
    if (outcome === 'manual') {
      setShowGuide(true);
    }
  };

  return (
    <AnimatePresence>
      {modalOpen && (
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
          />

          {/* Native Bottom Sheet on Mobile / Compact Card on Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="relative z-10 w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
          >
            {/* Mobile drag handle */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1">
              <span className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
            </div>

            {/* Cobalt Brand Top Strip */}
            <div className="relative px-5 pt-4 pb-5 bg-gradient-to-br from-[#1D35B3] via-[#192F9E] to-[#0F172A] text-white">
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close install prompt"
                className="absolute top-3.5 end-3.5 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3.5 pe-8">
                <img
                  src="/icons/icon-192.png"
                  alt="EFE App Icon"
                  className="w-14 h-14 rounded-2xl shadow-lg border border-white/20 shrink-0"
                />
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-[#FBBF24] text-[#0F172A] text-[10px] font-extrabold tracking-wide mb-1">
                    {c.badge}
                  </span>
                  <h3 className={`text-base font-extrabold leading-tight truncate ${isArabic ? 'font-arabic' : ''}`}>
                    {c.appTitle}
                  </h3>
                  <p className={`text-xs text-blue-100/85 ${isArabic ? 'font-arabic' : ''}`}>
                    {c.appSub}
                  </p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 pb-6 sm:pb-5 safe-bottom space-y-4">
              <div>
                <h2 className={`text-lg font-extrabold text-slate-900 dark:text-white leading-snug ${isArabic ? 'font-arabic' : ''}`}>
                  {c.headline}
                </h2>
                <p className={`text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed ${isArabic ? 'font-arabic' : ''}`}>
                  {c.desc}
                </p>
              </div>

              {!showGuide && !isIos ? (
                <div className="space-y-2.5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 rounded-xl p-3.5">
                  {c.benefits.map((b) => {
                    const Icon = b.icon;
                    return (
                      <div key={b.text} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                        <span className="w-6 h-6 rounded-lg bg-[#EEF2FF] dark:bg-blue-950/60 text-[#1D35B3] dark:text-[#FBBF24] flex items-center justify-center shrink-0">
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span className={isArabic ? 'font-arabic' : ''}>{b.text}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl bg-[#EEF2FF]/70 dark:bg-slate-900 border border-[#1D35B3]/20 dark:border-blue-400/25 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#1D35B3] dark:text-[#FBBF24]">
                    {isIos ? <Share className="w-4 h-4" /> : <MonitorSmartphone className="w-4 h-4" />}
                    <span className={isArabic ? 'font-arabic' : ''}>
                      {isIos ? c.iosTitle : c.manualTitle}
                    </span>
                  </div>
                  <div className="space-y-2 text-xs text-slate-700 dark:text-slate-200">
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#1D35B3] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                        1
                      </span>
                      <p className={`pt-0.5 leading-relaxed ${isArabic ? 'font-arabic' : ''}`}>
                        {isIos ? c.iosStep1 : c.manualStep1}
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#1D35B3] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                        2
                      </span>
                      <p className={`pt-0.5 leading-relaxed flex items-center gap-1.5 flex-wrap ${isArabic ? 'font-arabic' : ''}`}>
                        <span>{isIos ? c.iosStep2 : c.manualStep2}</span>
                        {isIos && <PlusSquare className="w-3.5 h-3.5 text-[#1D35B3] dark:text-[#FBBF24] inline" />}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                {!(showGuide || isIos) || canNativeInstall ? (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleInstallClick}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl bg-efe-gold-btn hover:brightness-105 text-[#0F172A] py-3 px-4 text-sm font-extrabold transition ${
                      isArabic ? 'font-arabic' : ''
                    }`}
                  >
                    <Download className="w-4 h-4" />
                    {busy ? c.installing : c.installCta}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleClose}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D35B3] hover:bg-[#16288A] text-white py-3 px-4 text-sm font-extrabold transition ${
                      isArabic ? 'font-arabic' : ''
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#FBBF24]" />
                    {c.gotIt}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleClose}
                  className={`w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 py-2.5 px-4 text-xs font-bold transition ${
                    isArabic ? 'font-arabic' : ''
                  }`}
                >
                  {c.continueBrowser}
                </button>

                <div className="text-center pt-0.5">
                  <button
                    type="button"
                    onClick={dismissForever}
                    className={`text-[11px] font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition ${
                      isArabic ? 'font-arabic' : ''
                    }`}
                  >
                    {c.dontAsk}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
