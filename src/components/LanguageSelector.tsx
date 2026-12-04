import {Check, ChevronDown, Globe} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {SUPPORTED_LANGUAGES} from '../i18n/languages';
import {useLanguage} from '../i18n/LanguageContext';

interface LanguageSelectorProps {
  compact?: boolean;
  align?: 'left' | 'right';
}

export function LanguageSelector({
  compact = false,
  align = 'right',
}: LanguageSelectorProps) {
  const {language, languageMeta, setLanguage, t} = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={t.selectLanguageAria}
        title={t.selectLanguageAria}
        className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-semibold text-slate-100 bg-white/8 hover:bg-white/15 border border-white/15 hover:border-cyan-400/45 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        <Globe className="w-4 h-4 text-cyan-300 shrink-0" aria-hidden="true" />
        <span className={compact ? 'hidden sm:inline' : 'inline'}>
          {languageMeta.nativeName}
        </span>
        {compact && <span className="sm:hidden">{languageMeta.shortCode}</span>}
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={t.selectLanguageAria}
          className={`absolute ${
            align === 'left' ? 'left-0' : 'right-0'
          } mt-2 w-60 max-h-80 overflow-y-auto rounded-2xl bg-[#0b1324]/95 backdrop-blur-xl border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.7)] p-1.5 z-50 space-y-0.5`}
        >
          {SUPPORTED_LANGUAGES.map((item) => {
            const selected = item.code === language;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  setLanguage(item.code);
                  setIsOpen(false);
                }}
                className={`w-full min-h-[40px] px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                  selected
                    ? 'bg-emerald-500/20 text-emerald-200 font-bold border border-emerald-400/40'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white font-medium border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 w-6 shrink-0">
                    {item.shortCode}
                  </span>
                  <span className="truncate">{item.nativeName}</span>
                  {item.englishName !== item.nativeName && (
                    <span className="text-[11px] text-slate-400 truncate">
                      ({item.englishName})
                    </span>
                  )}
                </span>
                {selected && (
                  <Check
                    className="w-4 h-4 text-emerald-300 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
