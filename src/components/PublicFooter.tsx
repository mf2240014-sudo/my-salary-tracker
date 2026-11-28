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

const WHATSAPP_INQUIRY_URL =
  'https://wa.me/8801791951375?text=%E0%A6%86%E0%A6%B8%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%AE%E0%A7%81%20%E0%A6%86%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%95%E0%A7%81%E0%A6%AE%2C%20%E0%A6%86%E0%A6%AE%E0%A6%BF%20%E0%A6%86%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%AC%E0%A6%B8%E0%A6%BE%20%E0%A6%AC%E0%A6%BE%20%E0%A6%A6%E0%A7%8B%E0%A6%95%E0%A6%BE%E0%A6%A8%E0%A7%87%E0%A6%B0%20%E0%A6%9C%E0%A6%A8%E0%A7%8D%E0%A6%AF%20%E0%A6%8F%E0%A6%95%E0%A6%9F%E0%A6%BF%20%E0%A6%95%E0%A6%BE%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A6%AE%20%E0%A6%93%E0%A7%9F%E0%A7%87%E0%A6%AC%20%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AA%20%E0%A6%AC%E0%A6%BE%E0%A6%A8%E0%A6%BE%E0%A6%A4%E0%A7%87%20%E0%A6%9A%E0%A6%BE%E0%A6%87%E0%A5%A4';

type LegalDocId = 'about' | 'privacy' | 'terms';

interface LegalTabMeta {
  id: LegalDocId;
  bnLabel: string;
  enLabel: string;
}

const LEGAL_TABS: LegalTabMeta[] = [
  {id: 'about', bnLabel: 'আমাদের সম্পর্কে', enLabel: 'About Us'},
  {id: 'privacy', bnLabel: 'প্রাইভেসি পলিসি', enLabel: 'Privacy Policy'},
  {id: 'terms', bnLabel: 'শর্তাবলী', enLabel: 'Terms & Conditions'},
];

export function PublicFooter() {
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
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 hover:from-emerald-400/30 hover:to-cyan-400/30 border border-emerald-400/45 text-xs sm:text-sm font-bold text-emerald-100 hover:text-white shadow-[0_0_24px_rgba(16,185,129,0.28)] hover:shadow-[0_0_32px_rgba(6,182,212,0.38)] transition-all leading-[1.5]"
            >
              <span>
                💼 আপনার ব্যবসা বা দোকানের জন্য এমন অ্যাপ বানাতে চান? যোগাযোগ করুন
              </span>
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
                onClick={() => setActiveDoc('about')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/12 hover:border-cyan-400/40 text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                <Info className="w-3.5 h-3.5 text-cyan-300 shrink-0" aria-hidden="true" />
                <span>আমাদের সম্পর্কে (About Us)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveDoc('privacy')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/12 hover:border-emerald-400/40 text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                <span>প্রাইভেসি পলিসি (Privacy Policy)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveDoc('terms')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/12 hover:border-amber-400/40 text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                <span>শর্তাবলী (Terms &amp; Conditions)</span>
              </button>
            </nav>
          </div>

          {/* Open-Source & Privacy Badge */}
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-[#0e1629]/85 border border-emerald-400/25 text-xs sm:text-sm font-semibold text-emerald-200 leading-[1.6]">
            <LockOpen className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
            <span>
              🔓 উন্মুক্ত ও স্বাধীন প্ল্যাটফর্ম • আপনার সকল হিসাব Firebase ক্লাউড ও আপনার ডিভাইসে সুরক্ষিত থাকে
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-slate-400 leading-[1.5]">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
              <span>MIT Open-Source License</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>অরবিটাল ওয়েলথ ভল্ট — সবার জন্য উন্মুক্ত ব্যক্তিগত অর্থ ব্যবস্থাপনা</span>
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

      {/* Expandable Bilingual Legal & Information Modal */}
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
                  {activeDoc === 'about' && 'আমাদের সম্পর্কে — About Us'}
                  {activeDoc === 'privacy' && 'প্রাইভেসি পলিসি — Privacy Policy'}
                  {activeDoc === 'terms' && 'শর্তাবলী — Terms & Conditions'}
                </h2>
                <p className="text-xs font-medium text-slate-400 leading-[1.5]">
                  অরবিটাল ওয়েলথ ভল্ট (Orbital Wealth Vault) • সর্বশেষ হালনাগাদ: নভেম্বর ২০২৬
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="বন্ধ করুন"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Switcher Tabs */}
            <div
              role="tablist"
              aria-label="নীতিমালা ও তথ্য বিভাগ"
              className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[#070b14] border border-white/10 shrink-0"
            >
              {LEGAL_TABS.map((tab) => {
                const selected = activeDoc === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveDoc(tab.id)}
                    className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selected
                        ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/45'
                        : 'text-slate-300 hover:text-white border border-transparent'
                    }`}
                  >
                    {tab.bnLabel} ({tab.enLabel})
                  </button>
                );
              })}
            </div>

            {/* Scrollable Bilingual Body */}
            <div className="mt-4 overflow-y-auto pr-1 space-y-5 text-left text-xs sm:text-sm text-slate-200 leading-[1.7]">
              {activeDoc === 'about' && (
                <>
                  <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2">
                    <h3 className="text-sm sm:text-base font-bold text-emerald-300">
                      বাংলায় পরিচিতি (About Orbital Wealth Vault)
                    </h3>
                    <p>
                      <strong>অরবিটাল ওয়েলথ ভল্ট (Orbital Wealth Vault)</strong> একটি আধুনিক, সম্পূর্ণ ফ্রি এবং বাংলাভাষী ব্যবহারকারীদের উপযোগী ব্যক্তিগত স্যালারি ও বাজেট ব্যবস্থাপনা ওয়েব অ্যাপ। চাকরিজীবী, ফ্রিল্যান্সার ও শিক্ষার্থীদের জন্য মাসিক বেতন ও অতিরিক্ত আয়কে ৪টি স্বচ্ছ ভল্টে (বাসা/ভাড়া, খাবার, মূল সঞ্চয় ও ব্যক্তিগত খরচ) ভাগ করে দৈনিক খরচ, সঞ্চয়ের লক্ষ্য এবং ধার-দেনার হিসাব সহজে সংরক্ষণের উদ্দেশ্যে এটি তৈরি করা হয়েছে।
                    </p>
                    <p>
                      ব্যবহারকারীরা Google বা ইমেইল অ্যাকাউন্ট দিয়ে লগইন করে মোবাইল ও কম্পিউটারের মধ্যে রিয়েল-টাইম ক্লাউড সিঙ্ক সুবিধা নিতে পারেন, অথবা লগইন ছাড়াই অতিথি ডেমো মোডে অ্যাপটি পরীক্ষা করতে পারেন। কাস্টম ব্যবসা বা দোকানের ওয়েব অ্যাপ সংক্রান্ত যেকোনো প্রয়োজনে আমাদের হোয়াটসঅ্যাপ সাপোর্টে (+880 1791-951375) যোগাযোগ করতে পারেন।
                    </p>
                  </section>

                  <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2">
                    <h3 className="text-sm sm:text-base font-bold text-cyan-300">
                      About Us (English)
                    </h3>
                    <p>
                      <strong>Orbital Wealth Vault</strong> is a free, modern personal finance and monthly salary tracking web application built for individuals, professionals, and students. It helps users organize monthly income across four customizable vaults, monitor daily expenses, track personal savings goals, manage receivables/payables, and export clean CSV or JSON backups.
                    </p>
                    <p>
                      Built with real-time Firebase cloud synchronization and offline-capable Progressive Web App (PWA) technology, Orbital Wealth Vault ensures your financial workspace stays accessible across mobile and desktop devices. For custom business software inquiries or support, reach us via our official WhatsApp link (+880 1791-951375).
                    </p>
                  </section>
                </>
              )}

              {activeDoc === 'privacy' && (
                <>
                  <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2.5">
                    <h3 className="text-sm sm:text-base font-bold text-emerald-300">
                      প্রাইভেসি পলিসি (বাংলা)
                    </h3>
                    <p>
                      <strong>১. Google Firebase নিরাপত্তা ও আপনার ডাটা:</strong> আপনি যখন Google লগইন বা ইমেইল/পাসওয়ার্ড দিয়ে অ্যাকাউন্ট ব্যবহার করেন, তখন আপনার অথেনটিকেশন তথ্য Google Firebase Authentication দ্বারা সুরক্ষিত থাকে। আপনার বাজেট, ৪টি ভল্ট, লেনদেন, ধার-দেনা এবং কম্প্রেস করা প্রোফাইল ছবি এনক্রিপ্টেড HTTPS সংযোগের মাধ্যমে শুধুমাত্র আপনার ব্যক্তিগত Firestore ডকুমেন্টে (<code>users/&#123;uid&#125;</code>) সংরক্ষিত হয়। আপনার ব্যক্তিগত আর্থিক তথ্য কখনোই বিক্রি বা তৃতীয় পক্ষের মার্কেটিংয়ের জন্য শেয়ার করা হয় না।
                    </p>
                    <p>
                      <strong>২. অতিথি মোড ও লোকাল স্টোরেজ:</strong> লগইন ছাড়া অতিথি ডেমো মোড ব্যবহার করলে সকল হিসাব কেবল আপনার ব্রাউজারের <code>localStorage</code>-এ সংরক্ষিত থাকে এবং সার্ভারে পাঠানো হয় না।
                    </p>
                    <p>
                      <strong>৩. Google AdSense ও কুকিজ (Cookies):</strong> আমাদের ওয়েবসাইটে বিজ্ঞাপন প্রদর্শনের জন্য <strong>Google AdSense</strong> ব্যবহার করা হয়। Google ও তার সহযোগী তৃতীয় পক্ষের বিজ্ঞাপনদাতারা এই সাইট এবং ইন্টারনেটের অন্যান্য ওয়েবসাইটে আপনার পূর্ববর্তী ভিজিটের ওপর ভিত্তি করে প্রাসঙ্গিক বিজ্ঞাপন দেখাতে কুকিজ (যেমন DoubleClick/DART cookie) ব্যবহার করতে পারে। আপনি চাইলে যেকোনো সময়{' '}
                      <a
                        href="https://adssettings.google.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-300 underline hover:text-cyan-200"
                      >
                        Google Ads Settings
                      </a>{' '}
                      থেকে পার্সোনালাইজড বিজ্ঞাপন বন্ধ (opt out) করতে পারেন।
                    </p>
                  </section>

                  <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2.5">
                    <h3 className="text-sm sm:text-base font-bold text-cyan-300">
                      Privacy Policy (English)
                    </h3>
                    <p>
                      <strong>1. Firebase Authentication &amp; Data Security:</strong> When you create an account or sign in via Google or Email/Password, authentication is managed securely by Google Firebase Authentication. Your personal budget vaults, income setup, transactions, loan records, and compressed profile avatar are stored over encrypted HTTPS connections strictly within your dedicated Cloud Firestore user document (<code>users/&#123;user.uid&#125;</code>). We never sell, rent, or trade your personal financial data to third parties.
                    </p>
                    <p>
                      <strong>2. Guest Demo Mode &amp; Local Storage:</strong> If you explore the app in Guest Demo Mode without signing in, your demo state stays strictly inside your browser&apos;s <code>localStorage</code>.
                    </p>
                    <p>
                      <strong>3. Google AdSense &amp; Third-Party Cookies:</strong> We use <strong>Google AdSense</strong> to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites on the Internet. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites. Users may opt out of personalized advertising by visiting{' '}
                      <a
                        href="https://adssettings.google.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-300 underline hover:text-cyan-200"
                      >
                        Google Ads Settings
                      </a>{' '}
                      or{' '}
                      <a
                        href="https://www.aboutads.info/choices/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-300 underline hover:text-cyan-200"
                      >
                        aboutads.info
                      </a>
                      . We also use privacy-friendly Vercel Web Analytics for aggregate traffic measurement.
                    </p>
                  </section>
                </>
              )}

              {activeDoc === 'terms' && (
                <>
                  <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2.5">
                    <h3 className="text-sm sm:text-base font-bold text-emerald-300">
                      ব্যবহারের শর্তাবলী (বাংলা)
                    </h3>
                    <p>
                      <strong>১. ব্যক্তিগত হিসাব সহায়িকা:</strong> অরবিটাল ওয়েলথ ভল্ট একটি ব্যক্তিগত বাজেট ও হিসাব রাখার ডিজিটাল টুল। এখানে প্রদর্শিত এআই স্মার্ট রিপোর্ট বা সঞ্চয় বিশ্লেষণ কেবল তথ্যগত সহায়তার জন্য—এটিকে পেশাদার আর্থিক, কর বা বিনিয়োগ পরামর্শ হিসেবে গণ্য করা যাবে না।
                    </p>
                    <p>
                      <strong>২. অ্যাকাউন্ট ও ব্যাকআপের দায়িত্ব:</strong> আপনার লগইন তথ্য, ৪-ডিজিট অ্যাপ পিন এবং নিয়মিত JSON/CSV ব্যাকআপ সংরক্ষণের দায়িত্ব ব্যবহারকারীর নিজের। অ্যাপটি ওপেন-সোর্স (MIT License) ভিত্তিতে &ldquo;যেমন আছে&rdquo; (as-is) হিসেবে প্রদান করা হয়েছে।
                    </p>
                    <p>
                      <strong>৩. নীতিমালা পরিবর্তন:</strong> প্রয়োজনে আমরা এই শর্তাবলী বা প্রাইভেসি পলিসি হালনাগাদ করতে পারি। ওয়েবসাইট ব্যবহার অব্যাহত রাখলে পরিবর্তিত শর্তাবলীর প্রতি আপনার সম্মতি রয়েছে বলে বিবেচিত হবে।
                    </p>
                  </section>

                  <section className="rounded-2xl bg-[#070b14]/80 border border-white/10 p-4 space-y-2.5">
                    <h3 className="text-sm sm:text-base font-bold text-cyan-300">
                      Terms &amp; Conditions (English)
                    </h3>
                    <p>
                      <strong>1. Informational Personal Finance Tool:</strong> Orbital Wealth Vault is provided as a personal budgeting and expense-tracking utility. Automated monthly summaries and insights are for informational convenience only and do not constitute certified financial, tax, or legal advice.
                    </p>
                    <p>
                      <strong>2. User Responsibility &amp; Backups:</strong> You are responsible for safeguarding your Firebase login credentials, optional 4-digit PIN lock, and maintaining periodic JSON or CSV exports of your records.
                    </p>
                    <p>
                      <strong>3. Open-Source License &amp; Availability:</strong> This software is offered under the MIT Open-Source License on an &ldquo;as-is&rdquo; basis without warranties of any kind. We reserve the right to update features, advertisements, or these terms at any time. Continued use of the service constitutes acceptance of the current terms.
                    </p>
                  </section>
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
                <span>যোগাযোগ (WhatsApp)</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="min-h-[40px] px-5 py-2 text-xs sm:text-sm font-bold text-[#041210] bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-xl cursor-pointer"
              >
                বন্ধ করুন (Close)
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
