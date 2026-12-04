import {createContext, ReactNode, useContext, useEffect, useMemo, useState} from 'react';
import {
  AppLanguage,
  getInitialLanguage,
  LANGUAGE_BY_CODE,
  LANGUAGE_STORAGE_KEY,
  LanguageMeta,
  setActiveLanguageRuntime,
} from './languages';
import {TRANSLATIONS, TranslationDict} from './translations';

interface LanguageContextValue {
  language: AppLanguage;
  languageMeta: LanguageMeta;
  setLanguage: (lang: AppLanguage) => void;
  t: TranslationDict;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [language, setLanguageState] = useState<AppLanguage>(() => getInitialLanguage());

  useEffect(() => {
    setActiveLanguageRuntime(language);
    if (typeof document !== 'undefined') {
      document.title = TRANSLATIONS[language].pageTitle;
    }
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language]);

  const setLanguage = (next: AppLanguage) => {
    setActiveLanguageRuntime(next);
    setLanguageState(next);
  };

  const value = useMemo<LanguageContextValue>(() => {
    const meta = LANGUAGE_BY_CODE[language] ?? LANGUAGE_BY_CODE.bn;
    return {
      language,
      languageMeta: meta,
      setLanguage,
      t: TRANSLATIONS[language] ?? TRANSLATIONS.bn,
      isRTL: meta.dir === 'rtl',
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
