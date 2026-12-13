import React, { createContext, useContext, useState, useEffect } from 'react';
import { LanguageMode, LocalizedString, LocalizedText } from '../types/i18n';

interface LanguageContextValue {
  mode: LanguageMode;
  setMode: (mode: LanguageMode) => void;
  primaryLang: 'en' | 'vi';
  t: (text: LocalizedText) => string;
  nameOf: (loc: LocalizedString) => string;
  subNameOf: (loc: LocalizedString) => string | null;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<LanguageMode>(() => {
    const saved = localStorage.getItem('nta_lang_mode');
    if (saved === 'en' || saved === 'vi' || saved === 'bilingual') return saved;
    return 'bilingual';
  });

  const setMode = (next: LanguageMode) => {
    setModeState(next);
    localStorage.setItem('nta_lang_mode', next);
  };

  useEffect(() => {
    document.documentElement.lang = mode === 'en' ? 'en' : 'vi';
  }, [mode]);

  const primaryLang: 'en' | 'vi' = mode === 'en' ? 'en' : 'vi';

  const t = (text: LocalizedText) => text[primaryLang];

  const nameOf = (loc: LocalizedString) => loc[primaryLang];

  const subNameOf = (loc: LocalizedString) => {
    if (mode !== 'bilingual') return null;
    return loc.vi === loc.en ? null : loc.en;
  };

  return (
    <LanguageContext.Provider value={{ mode, setMode, primaryLang, t, nameOf, subNameOf }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
