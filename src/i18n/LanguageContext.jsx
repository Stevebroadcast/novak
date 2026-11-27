import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS } from './translations.js';

const LanguageContext = createContext(null);
const LANG_KEY = 'novak-lang';

function readStoredLang() {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return v === 'fr' || v === 'en' ? v : 'en';
  } catch (e) {
    return 'en';
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readStoredLang);
  const [swapping, setSwapping] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next) => {
    if (next === lang) return;
    setSwapping(true);
    // Fade content out, switch copy, fade back in.
    window.setTimeout(() => {
      setLangState(next);
      try { localStorage.setItem(LANG_KEY, next); } catch (e) { /* storage unavailable */ }
      window.setTimeout(() => setSwapping(false), 30);
    }, 160);
  }, [lang]);

  const value = { lang, setLang, t: TRANSLATIONS[lang], swapping };
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
