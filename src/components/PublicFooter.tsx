import {
  ExternalLink,
  FileText,
  Info,
  LockOpen,
  Shield,
  ShieldCheck,
  X,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {useLanguage} from '../i18n/LanguageContext';

const WHATSAPP_INQUIRY_URL =
  'https://wa.me/8801791951375?text=%E0%A6%86%E0%A6%B8%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%AE%E0%A7%81%20%E0%A6%86%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%95%E0%A7%81%E0%A6%AE%2C%20%E0%A6%86%E0%A6%AE%E0%A6%BF%20%E0%A6%86%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%AC%E0%A6%B8%E0%A6%BE%20%E0%A6%AC%E0%A6%BE%20%E0%A6%A6%E0%A7%8B%E0%A6%95%E0%A6%BE%E0%A6%A8%E0%A7%87%E0%A6%B0%20%E0%A6%9C%E0%A6%A8%E0%A7%8D%E0%A6%AF%20%E0%A6%8F%E0%A6%95%E0%A6%9F%E0%A6%BF%20%E0%A6%95%E0%A6%BE%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A6%AE%20%E0%A6%93%E0%A7%9F%E0%A7%87%E0%A6%AC%20%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AA%20%E0%A6%AC%E0%A6%BE%E0%A6%A8%E0%A6%BE%E0%A6%A4%E0%A7%87%20%E0%A6%9A%E0%A6%BE%E0%A6%87%E0%A5%A4';

type LegalDocId = 'about' | 'privacy' | 'terms';

export function PublicFooter() {
  const {language, t} = useLanguage();
  const [activeDoc, setActiveDoc] = useState<LegalDocId | null>(null);

  useEffect(() => {
    if (!activeDoc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDoc(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc]);

  const legalTabs: {id: LegalDocId; label: string}[] = [
    {id: 'about', label: t.footer.aboutBtn},
    {id: 'privacy', label: t.footer.privacyBtn},
    {id: 'terms', label: t.footer.termsBtn},
  ];

  return (
    <>
      <footer className="mt-8 pt-6 pb-6 border-t border-white/10 text-center">
        <div className="max-w-5xl mx-auto px-4 flex flex-col items-center gap-3.5">
          {/* WhatsApp Custom Business App CTA + Policy / About Links Row */}
          <div className="w-full flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <a
              href={WHATSAPP_INQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.whatsappCta}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 hover:from-emerald-400/30 hover:to-cyan-400/30 border border-emerald-400/45 text-xs sm:text-sm font-bold text-emerald-100 hover:text-white shadow-[0_0_24px_rgba(16,185,129,0.28)] hover:shadow-[0_0_32px_rgba(6,182,212,0.38)] transition-all leading-[1.5]"
            >
              <span>{t.footer.whatsappCta}</span>
              <ExternalLink
                className="w-3.5 h-3.5 text-cyan-300 shrink-0"
                aria-hidden="true"
              />
            </a>

            <nav
              aria-label="Legal and Information Links"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                aria-label={t.footer.aboutBtn}
                onClick={() => setActiveDoc('about')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/12 hover:border-cyan-400/40 text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                <Info className="w-3.5 h-3.5 text-cyan-300 shrink-0" aria-hidden="true" />
                <span>{t.footer.aboutBtn}</span>
              </button>

              <button
                type="button"
                aria-label={t.footer.privacyBtn}
                onClick={() => setActiveDoc('privacy')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/12 hover:border-emerald-400/40 text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                <span>{t.footer.privacyBtn}</span>
              </button>

              <button
                type="button"
                aria-label={t.footer.termsBtn}
                onClick={() => setActiveDoc('terms')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/12 hover:border-amber-400/40 text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                <span>{t.footer.termsBtn}</span>
              </button>
            </nav>
          </div>

          {/* Open-Source & Privacy Badge */}
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-[#0e1629]/85 border border-emerald-400/25 text-xs sm:text-sm font-semibold text-emerald-200 leading-[1.6]">
            <LockOpen className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
            <span>{t.footer.openSourceBadge}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-slate-400 leading-[1.5]">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
              <span>{t.footer.licenseLabel}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.tagline}</span>
          </div>

          {/* Ready-to-Use Ad Banner Slot */}
          <div
            id="ad-banner-slot"
            className="w-full max-w-[728px] mx-auto my-3 flex items-center justify-center overflow-hidden"
          >
            {/* Google AdSense Auto Ads / Banner Slot */}
          </div>
        </div>
      </footer>

      {/* Expandable Legal & Information Modal */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveDoc(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
        >
          <div className="w-full max-w-2xl rounded-3xl bg-[#0b1324] border border-emerald-400/30 shadow-[0_0_50px_rgba(16,185,129,0.2)] p-5 sm:p-6 my-auto max-h-[88vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/10 shrink-0">
              <div>
                <h2
                  id="legal-modal-title"
                  className="text-lg sm:text-xl font-bold text-white leading-[1.5]"
                >
                  {activeDoc === 'about' && t.footer.aboutTitle}
                  {activeDoc === 'privacy' && t.footer.privacyTitle}
                  {activeDoc === 'terms' && t.footer.termsTitle}
                </h2>
                <p className="text-xs font-medium text-slate-400 leading-[1.5]">
                  {t.footer.modalUpdated}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label={t.close}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Legal sections"
              className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[#070b14] border border-white/10 shrink-0"
            >
              {legalTabs.map((tab) => {
                const selected = activeDoc === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={tab.label}
                    onClick={() => setActiveDoc(tab.id)}
                    className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selected
                        ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/45'
                        : 'text-slate-300 hover:text-white border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Body (Active Language + English AdSense Clarity) */}
            <div className="mt-4 overflow-y-auto pr-1 space-y-5 text-left text-xs sm:text-sm text-slate-200 leading-[1.7]">
              {activeDoc === 'about' && (
                <>
                  <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2">
                    <h3 className="text-sm sm:text-base font-bold text-emerald-300">
                      {t.footer.aboutBtn}
                    </h3>
                    <p>{t.footer.aboutP1}</p>
                    <p>{t.footer.aboutP2}</p>
                  </section>

                  {language !== 'en' && (
                    <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2">
                      <h3 className="text-sm sm:text-base font-bold text-cyan-300">
                        About Us (English)
                      </h3>
                      <p>
                        <strong>Orbital Wealth Vault</strong> is a free, modern personal finance and monthly salary tracking web application built for individuals, professionals, and students. It helps users organize monthly income across four customizable vaults, monitor daily expenses, track personal savings goals, manage receivables/payables, and export clean CSV or JSON backups.
                      </p>
                      <p>
                        Built with real-time Firebase cloud synchronization and offline-capable Progressive Web App (PWA) technology. For custom business software inquiries, reach us via WhatsApp (+880 1791-951375).
                      </p>
                    </section>
                  )}
                </>
              )}

              {activeDoc === 'privacy' && (
                <>
                  <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2.5">
                    <h3 className="text-sm sm:text-base font-bold text-emerald-300">
                      {t.footer.privacyBtn}
                    </h3>
                    <p>
                      <strong>{t.footer.privacyP1Title}</strong> {t.footer.privacyP1Body}
                    </p>
                    <p>
                      <strong>{t.footer.privacyP2Title}</strong> {t.footer.privacyP2Body}
                    </p>
                    <p>
                      <strong>{t.footer.privacyP3Title}</strong> {t.footer.privacyP3Body}{' '}
                      <a
                        href="https://adssettings.google.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-300 underline hover:text-cyan-200"
                      >
                        Google Ads Settings
                      </a>
                      .
                    </p>
                  </section>

                  {language !== 'en' && (
                    <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2.5">
                      <h3 className="text-sm sm:text-base font-bold text-cyan-300">
                        Privacy Policy (English)
                      </h3>
                      <p>
                        <strong>1. Firebase Authentication &amp; Data Security:</strong> Authentication is managed securely by Google Firebase Authentication. Your personal budget vaults, income setup, transactions, loan records, and compressed profile avatar are stored over encrypted HTTPS strictly within your dedicated Cloud Firestore user document (<code>users/&#123;user.uid&#125;</code>). We never sell, rent, or trade your personal financial data.
                      </p>
                      <p>
                        <strong>2. Google AdSense &amp; Third-Party Cookies:</strong> We use <strong>Google AdSense</strong> to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on prior visits. Users may opt out of personalized advertising via{' '}
                        <a
                          href="https://adssettings.google.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-300 underline hover:text-cyan-200"
                        >
                          Google Ads Settings
                        </a>
                        .
                      </p>
                    </section>
                  )}
                </>
              )}

              {activeDoc === 'terms' && (
                <>
                  <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2.5">
                    <h3 className="text-sm sm:text-base font-bold text-emerald-300">
                      {t.footer.termsBtn}
                    </h3>
                    <p>
                      <strong>{t.footer.termsP1Title}</strong> {t.footer.termsP1Body}
                    </p>
                    <p>
                      <strong>{t.footer.termsP2Title}</strong> {t.footer.termsP2Body}
                    </p>
                    <p>
                      <strong>{t.footer.termsP3Title}</strong> {t.footer.termsP3Body}
                    </p>
                  </section>

                  {language !== 'en' && (
                    <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2.5">
                      <h3 className="text-sm sm:text-base font-bold text-cyan-300">
                        Terms &amp; Conditions (English)
                      </h3>
                      <p>
                        <strong>1. Informational Personal Finance Tool:</strong> Orbital Wealth Vault is provided as a personal budgeting utility. Automated summaries are for informational convenience only and do not constitute certified financial, tax, or legal advice.
                      </p>
                      <p>
                        <strong>2. Open-Source License &amp; Responsibility:</strong> You are responsible for safeguarding your login credentials, optional 4-digit PIN, and periodic JSON/CSV backups. Offered under the MIT Open-Source License &ldquo;as-is&rdquo;.
                      </p>
                    </section>
                  )}
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3 shrink-0">
              <a
                href={WHATSAPP_INQUIRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1"
              >
                <span>{t.footer.whatsappShort}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                aria-label={t.close}
                onClick={() => setActiveDoc(null)}
                className="min-h-[40px] px-5 py-2 text-xs sm:text-sm font-bold text-[#041210] bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-xl cursor-pointer"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
