export type AppLanguage =
  | 'bn'
  | 'en'
  | 'ar'
  | 'hi'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ja'
  | 'zh';

export interface LanguageMeta {
  code: AppLanguage;
  nativeName: string;
  englishName: string;
  locale: string;
  dir: 'ltr' | 'rtl';
  shortCode: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  {
    code: 'bn',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    locale: 'bn-BD',
    dir: 'ltr',
    shortCode: 'BN',
  },
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    locale: 'en-US',
    dir: 'ltr',
    shortCode: 'EN',
  },
  {
    code: 'ar',
    nativeName: 'العربية',
    englishName: 'Arabic',
    locale: 'ar-SA',
    dir: 'rtl',
    shortCode: 'AR',
  },
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    locale: 'hi-IN',
    dir: 'ltr',
    shortCode: 'HI',
  },
  {
    code: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    locale: 'es-ES',
    dir: 'ltr',
    shortCode: 'ES',
  },
  {
    code: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    locale: 'fr-FR',
    dir: 'ltr',
    shortCode: 'FR',
  },
  {
    code: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    locale: 'de-DE',
    dir: 'ltr',
    shortCode: 'DE',
  },
  {
    code: 'pt',
    nativeName: 'Português',
    englishName: 'Portuguese',
    locale: 'pt-BR',
    dir: 'ltr',
    shortCode: 'PT',
  },
  {
    code: 'ja',
    nativeName: '日本語',
    englishName: 'Japanese',
    locale: 'ja-JP',
    dir: 'ltr',
    shortCode: 'JA',
  },
  {
    code: 'zh',
    nativeName: '中文',
    englishName: 'Chinese',
    locale: 'zh-CN',
    dir: 'ltr',
    shortCode: 'ZH',
  },
];

export const LANGUAGE_BY_CODE: Record<AppLanguage, LanguageMeta> =
  SUPPORTED_LANGUAGES.reduce(
    (acc, item) => {
      acc[item.code] = item;
      return acc;
    },
    {} as Record<AppLanguage, LanguageMeta>
  );

export const LANGUAGE_STORAGE_KEY = 'orbital_vault_language_v1';

export function getInitialLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'bn';
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && saved in LANGUAGE_BY_CODE) {
      return saved as AppLanguage;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'bn';
}

let activeLanguageRuntime: AppLanguage = getInitialLanguage();

export function getActiveLanguage(): AppLanguage {
  return activeLanguageRuntime;
}

export function setActiveLanguageRuntime(lang: AppLanguage): void {
  activeLanguageRuntime = lang;
  if (typeof document !== 'undefined') {
    const meta = LANGUAGE_BY_CODE[lang];
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
  }
}
