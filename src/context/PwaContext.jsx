import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useApp } from './AppContext';

const SESSION_DISMISS_KEY = 'efe_pwa_dismissed_v1';
const NEVER_ASK_KEY = 'efe_pwa_never_v1';

const PwaContext = createContext(null);

function detectStandalone() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function detectIos() {
  if (typeof navigator === 'undefined') return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent || '');
}

function detectMobile() {
  if (typeof navigator === 'undefined') return false;
  return /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent || '');
}

export function PwaProvider({ children }) {
  const { showToast, lang } = useApp();
  const deferredPromptRef = useRef(null);

  const [isStandalone, setIsStandalone] = useState(detectStandalone);
  const [canNativeInstall, setCanNativeInstall] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [isIos] = useState(detectIos);
  const [isMobile] = useState(detectMobile);

  useEffect(() => {
    const media = window.matchMedia('(display-mode: standalone)');
    const handleDisplayChange = () => {
      const standaloneNow = detectStandalone();
      setIsStandalone(standaloneNow);
      if (standaloneNow) setModalOpen(false);
    };

    if (media.addEventListener) {
      media.addEventListener('change', handleDisplayChange);
    }

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      deferredPromptRef.current = e;
      setCanNativeInstall(true);
    };

    const handleAppInstalled = () => {
      deferredPromptRef.current = null;
      setCanNativeInstall(false);
      setIsStandalone(true);
      setModalOpen(false);
      showToast(
        lang === 'sa'
          ? 'تم تثبيت تطبيق EFE على جهازك بنجاح!'
          : lang === 'eg'
          ? 'تطبيق EFE نزل على جهازك بنجاح!'
          : 'EFE App installed on your device!',
        'gold'
      );
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      if (media.removeEventListener) {
        media.removeEventListener('change', handleDisplayChange);
      }
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [lang, showToast]);

  // Auto-prompt student when visiting on web (non-standalone)
  useEffect(() => {
    if (isStandalone) return undefined;
    try {
      const dismissedThisSession = sessionStorage.getItem(SESSION_DISMISS_KEY) === '1';
      const neverAsk = localStorage.getItem(NEVER_ASK_KEY) === '1';
      if (dismissedThisSession || neverAsk) return undefined;
    } catch {
      // Ignore storage access errors
    }

    const timer = setTimeout(() => {
      setModalOpen(true);
    }, 1100);

    return () => clearTimeout(timer);
  }, [isStandalone]);

  const openInstallModal = () => {
    setModalOpen(true);
  };

  const dismissInstallModal = () => {
    setModalOpen(false);
    try {
      sessionStorage.setItem(SESSION_DISMISS_KEY, '1');
    } catch {
      // Ignore
    }
  };

  const dismissForever = () => {
    setModalOpen(false);
    try {
      sessionStorage.setItem(SESSION_DISMISS_KEY, '1');
      localStorage.setItem(NEVER_ASK_KEY, '1');
    } catch {
      // Ignore
    }
  };

  const triggerInstall = async () => {
    const promptEvent = deferredPromptRef.current;
    if (!promptEvent) {
      return 'manual';
    }
    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      deferredPromptRef.current = null;
      setCanNativeInstall(false);
      if (choice?.outcome === 'accepted') {
        setModalOpen(false);
        return 'accepted';
      }
      return 'dismissed';
    } catch {
      return 'manual';
    }
  };

  return (
    <PwaContext.Provider
      value={{
        isStandalone,
        isIos,
        isMobile,
        canNativeInstall,
        modalOpen,
        openInstallModal,
        dismissInstallModal,
        dismissForever,
        triggerInstall,
      }}
    >
      {children}
    </PwaContext.Provider>
  );
}

export function usePwa() {
  const ctx = useContext(PwaContext);
  if (!ctx) throw new Error('usePwa must be used inside PwaProvider');
  return ctx;
}
