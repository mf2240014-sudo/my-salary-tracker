import {
  CheckCircle2,
  ChevronDown,
  Cloud,
  Eye,
  EyeOff,
  LogIn,
  Mail,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import {useState} from 'react';
import {
  extractFirebaseErrorDetails,
  loginWithEmail,
  loginWithGooglePopup,
  mapFirebaseAuthError,
  registerWithEmail,
  sendResetPasswordEmail,
} from '../firebase';
import {useLanguage} from '../i18n/LanguageContext';
import {tFormat} from '../i18n/translations';
import {LanguageSelector} from './LanguageSelector';
import {PublicFooter} from './PublicFooter';

type AuthMode = 'login' | 'register';

interface CloudAuthScreenProps {
  onEnterGuestMode: () => void;
}

export function CloudAuthScreen({onEnterGuestMode}: CloudAuthScreenProps) {
  const {language, t} = useLanguage();
  const [mode, setMode] = useState<AuthMode>('login');
  const [showDetails, setShowDetails] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isResetLoading, setIsResetLoading] = useState(false);
  const [error, setError] = useState('');
  const [rawError, setRawError] = useState<{code: string; message: string} | null>(
    null
  );
  const [infoMessage, setInfoMessage] = useState('');

  const clearErrors = () => {
    setError('');
    setRawError(null);
  };

  const applyFirebaseError = (err: unknown) => {
    setError(mapFirebaseAuthError(err, language));
    const details = extractFirebaseErrorDetails(err);
    if (details.code || details.message) {
      setRawError(details);
    } else {
      setRawError(null);
    }
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    clearErrors();
    setInfoMessage('');
  };

  const handleGoogleSignIn = async () => {
    clearErrors();
    setInfoMessage('');
    setIsGoogleLoading(true);
    try {
      await loginWithGooglePopup();
    } catch (err) {
      applyFirebaseError(err);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();
    setInfoMessage('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError(t.auth.errInvalidEmail);
      return;
    }

    if (mode === 'register') {
      if (password.length < 6) {
        setError(t.auth.errWeakPassword);
        return;
      }
      if (password !== confirmPassword) {
        setError(t.auth.errPasswordMismatch);
        return;
      }

      setIsEmailLoading(true);
      try {
        await registerWithEmail(trimmedEmail, password, name.trim());
      } catch (err) {
        applyFirebaseError(err);
      } finally {
        setIsEmailLoading(false);
      }
      return;
    }

    if (!password) {
      setError(t.auth.errMissingPassword);
      return;
    }

    setIsEmailLoading(true);
    try {
      await loginWithEmail(trimmedEmail, password);
    } catch (err) {
      applyFirebaseError(err);
    } finally {
      setIsEmailLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    clearErrors();
    setInfoMessage('');
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError(t.auth.errResetNeedEmail);
      return;
    }

    setIsResetLoading(true);
    try {
      await sendResetPasswordEmail(trimmedEmail);
      setInfoMessage(tFormat(t.auth.resetEmailSent, {email: trimmedEmail}));
    } catch (err) {
      applyFirebaseError(err);
    } finally {
      setIsResetLoading(false);
    }
  };

  const busy = isGoogleLoading || isEmailLoading || isResetLoading;

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col justify-between relative overflow-x-hidden">
      {/* Ambient Radial Glows */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-36 left-1/5 w-[480px] h-[480px] rounded-full bg-emerald-500/10 blur-[140px]" />
        <div className="absolute top-1/3 right-1/6 w-[440px] h-[440px] rounded-full bg-cyan-500/10 blur-[140px]" />
      </div>

      {/* Top Landing Header with Brand & Global Language Selector */}
      <header className="relative z-20 border-b border-white/10 bg-[#070b14]/85 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 bg-emerald-500/15 border border-emerald-400/50 shadow-[0_0_16px_rgba(16,185,129,0.35)]"
              aria-hidden="true"
            >
              <div className="w-4 h-4 rounded-full border-2 border-emerald-400" />
            </div>
            <span className="text-base sm:text-lg font-bold text-white leading-[1.4] truncate whitespace-nowrap">
              {t.appName}
            </span>
          </div>

          <LanguageSelector />
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Clean Headline, 1-Line Subtitle, Guest Demo Button & Collapsible More Details */}
          <section
            aria-labelledby="landing-hero-heading"
            className="lg:col-span-6 flex flex-col justify-center rounded-3xl bg-[#0b1324]/85 backdrop-blur-xl border border-white/10 p-6 sm:p-9 space-y-6"
          >
            <div className="space-y-3">
              <h1
                id="landing-hero-heading"
                className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-white leading-[1.35] text-balance"
              >
                {t.auth.heroTitle}
              </h1>
              <p className="text-sm sm:text-base font-medium text-slate-300 leading-[1.6]">
                {t.auth.heroSubtitle}
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onEnterGuestMode}
                aria-label={t.auth.guestDemoBtn}
                className="w-full min-h-[48px] px-5 py-3 inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-cyan-200 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.18)] transition-all cursor-pointer"
              >
                <span>{t.auth.guestDemoBtn}</span>
              </button>
              <p className="text-xs text-slate-400 text-center leading-[1.5]">
                {t.auth.guestDemoHint}
              </p>
            </div>

            {/* Collapsible More Details Toggle */}
            <div className="pt-2 border-t border-white/10">
              <button
                type="button"
                aria-expanded={showDetails}
                aria-controls="landing-more-details-list"
                aria-label={showDetails ? t.auth.moreDetailsHide : t.auth.moreDetailsShow}
                onClick={() => setShowDetails((prev) => !prev)}
                className="inline-flex items-center gap-1.5 min-h-[36px] text-xs sm:text-sm font-semibold text-emerald-300 hover:text-emerald-200 transition-colors cursor-pointer"
              >
                <span>
                  {showDetails ? t.auth.moreDetailsHide : t.auth.moreDetailsShow}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    showDetails ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {showDetails && (
                <div id="landing-more-details-list" className="mt-3">
                  <h3 className="sr-only">{t.auth.moreDetailsShow}</h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-slate-200 leading-[1.6]">
                    <li className="flex items-start gap-2.5">
                      <Cloud className="w-4 h-4 text-cyan-300 shrink-0 mt-1" aria-hidden="true" />
                      <span>{t.auth.featureCloudSync}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0 mt-1" aria-hidden="true" />
                      <span>{t.auth.featureFirebaseSecurity}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-1" aria-hidden="true" />
                      <span>{t.auth.featureAISmartReport}</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </section>

          {/* Right Column: Google 1-Click + Email/Password Auth Card */}
          <section
            aria-labelledby="auth-card-heading"
            className="lg:col-span-6 rounded-3xl bg-[#0b1324]/90 backdrop-blur-xl border border-emerald-400/25 shadow-[0_0_50px_rgba(16,185,129,0.14)] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="mb-5">
                <h2
                  id="auth-card-heading"
                  className="text-lg sm:text-xl font-bold text-white leading-[1.4]"
                >
                  {t.auth.cardTitle}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-300 leading-[1.5] mt-1">
                  {t.auth.cardSubtitle}
                </p>
              </div>

              {/* Primary 1-Click Google Login Button */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={busy}
                aria-label={t.auth.googleBtn}
                className="w-full min-h-[50px] px-5 py-3 inline-flex items-center justify-center gap-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm sm:text-base shadow-[0_4px_24px_rgba(255,255,255,0.14)] transition-all disabled:opacity-60 cursor-pointer"
              >
                <svg
                  className="w-5 h-5 shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                <span>
                  {isGoogleLoading ? t.auth.googleLoading : t.auth.googleBtn}
                </span>
              </button>

              {/* Divider */}
              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs font-medium text-slate-400">
                  {t.auth.orEmailDivider}
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* Email / Password Tabs */}
              <div
                role="tablist"
                aria-label={t.auth.tabsAria}
                className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#070b14] border border-white/10"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  aria-label={t.auth.loginTab}
                  onClick={() => switchMode('login')}
                  className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    mode === 'login'
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/45'
                      : 'text-slate-300 hover:text-white border border-transparent'
                  }`}
                >
                  <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.auth.loginTab}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  aria-label={t.auth.registerTab}
                  onClick={() => switchMode('register')}
                  className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    mode === 'register'
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/45'
                      : 'text-slate-300 hover:text-white border border-transparent'
                  }`}
                >
                  <UserPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.auth.registerTab}</span>
                </button>
              </div>

              <form onSubmit={handleEmailSubmit} className="mt-5 space-y-4">
                {mode === 'register' && (
                  <div>
                    <label
                      htmlFor="cloud-name"
                      className="block text-sm font-semibold text-slate-200 leading-[1.5] mb-1.5"
                    >
                      {t.auth.nameLabel}
                    </label>
                    <input
                      id="cloud-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearErrors();
                      }}
                      placeholder={t.auth.namePlaceholder}
                      className="w-full min-h-[44px] px-3.5 py-2 bg-[#070b14] border border-white/15 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="cloud-email"
                    className="block text-sm font-semibold text-slate-200 leading-[1.5] mb-1.5"
                  >
                    {t.auth.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="cloud-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearErrors();
                        setInfoMessage('');
                      }}
                      placeholder={t.auth.emailPlaceholder}
                      className="w-full min-h-[44px] pl-10 pr-3.5 py-2 bg-[#070b14] border border-white/15 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="cloud-password"
                      className="block text-sm font-semibold text-slate-200 leading-[1.5]"
                    >
                      {t.auth.passwordLabel}
                    </label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        disabled={busy}
                        aria-label={t.auth.forgotPasswordBtn}
                        className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 underline-offset-2 hover:underline cursor-pointer disabled:opacity-60"
                      >
                        {isResetLoading ? t.auth.sendingReset : t.auth.forgotPasswordBtn}
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      id="cloud-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={
                        mode === 'register' ? 'new-password' : 'current-password'
                      }
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        clearErrors();
                      }}
                      placeholder={
                        mode === 'register'
                          ? t.auth.passwordPlaceholderRegister
                          : t.auth.passwordPlaceholderLogin
                      }
                      className="w-full min-h-[44px] pl-3.5 pr-10 py-2 bg-[#070b14] border border-white/15 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={
                        showPassword
                          ? t.auth.hidePasswordAria
                          : t.auth.showPasswordAria
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {mode === 'register' && (
                  <div>
                    <label
                      htmlFor="cloud-confirm-password"
                      className="block text-sm font-semibold text-slate-200 leading-[1.5] mb-1.5"
                    >
                      {t.auth.confirmPasswordLabel}
                    </label>
                    <input
                      id="cloud-confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        clearErrors();
                      }}
                      placeholder={t.auth.confirmPasswordPlaceholder}
                      className="w-full min-h-[44px] px-3.5 py-2 bg-[#070b14] border border-white/15 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="text-xs sm:text-sm font-semibold text-rose-200 bg-rose-500/15 border border-rose-500/35 px-3.5 py-2.5 rounded-xl space-y-1.5"
                  >
                    <p>{error}</p>
                    {rawError && (
                      <div className="pt-1.5 border-t border-rose-400/25 text-[11px] sm:text-xs font-mono text-rose-300/95 break-all space-y-0.5">
                        {rawError.code && (
                          <p>
                            <span className="font-bold text-rose-200">error.code:</span>{' '}
                            {rawError.code}
                          </p>
                        )}
                        {rawError.message && (
                          <p>
                            <span className="font-bold text-rose-200">error.message:</span>{' '}
                            {rawError.message}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {infoMessage && (
                  <div
                    role="status"
                    className="text-xs sm:text-sm font-semibold text-emerald-200 bg-emerald-500/15 border border-emerald-400/35 px-3.5 py-2.5 rounded-xl flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{infoMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  aria-label={
                    mode === 'login' ? t.auth.loginSubmit : t.auth.registerSubmit
                  }
                  className="w-full min-h-[48px] px-5 py-2.5 inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-[#041210] bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-xl shadow-[0_0_24px_rgba(16,185,129,0.3)] transition-all disabled:opacity-60 cursor-pointer"
                >
                  {mode === 'login' ? (
                    <>
                      <LogIn className="w-4 h-4" aria-hidden="true" />
                      <span>{isEmailLoading ? t.auth.loggingIn : t.auth.loginSubmit}</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {isEmailLoading
                          ? t.auth.creatingAccount
                          : t.auth.registerSubmit}
                      </span>
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 text-center leading-[1.5]">
              {t.auth.footerSecurityNote}
            </div>
          </section>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
