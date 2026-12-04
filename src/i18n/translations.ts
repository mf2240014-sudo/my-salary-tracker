import {AppLanguage} from './languages';
import {BucketId, DEFAULT_VAULT_CONFIG, VaultConfigMap} from '../types/budget';

export interface TranslationDict {
  appName: string;
  pageTitle: string;
  languageLabel: string;
  selectLanguageAria: string;
  close: string;
  cancel: string;
  save: string;
  deleteLabel: string;
  optional: string;

  // Landing & Auth
  auth: {
    heroTitle: string;
    heroSubtitle: string;
    guestDemoBtn: string;
    guestDemoHint: string;
    moreDetailsShow: string;
    moreDetailsHide: string;
    featureCloudSync: string;
    featureFirebaseSecurity: string;
    featureAISmartReport: string;
    cardTitle: string;
    cardSubtitle: string;
    googleBtn: string;
    googleLoading: string;
    orEmailDivider: string;
    tabsAria: string;
    loginTab: string;
    registerTab: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholderLogin: string;
    passwordPlaceholderRegister: string;
    showPasswordAria: string;
    hidePasswordAria: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    forgotPasswordBtn: string;
    sendingReset: string;
    loginSubmit: string;
    loggingIn: string;
    registerSubmit: string;
    creatingAccount: string;
    footerSecurityNote: string;
    errInvalidEmail: string;
    errWeakPassword: string;
    errPasswordMismatch: string;
    errMissingPassword: string;
    errResetNeedEmail: string;
    resetEmailSent: string;
  };

  // Loading & Status Banners
  loadingCloudData: string;
  offlineBanner: string;
  guestBannerText: string;
  guestBannerLoginBtn: string;
  pace: {
    negativeVault: string;
    highSpendPct: string;
    vaultReady: string;
    safeTrack: string;
  };
  alerts: {
    title: string;
    updatesCount: string;
    overVault: string;
    allSafe: string;
    overtimeAdded: string;
    goalReachedPct: string;
  };

  // Header & Navigation
  nav: {
    openMenuAria: string;
    closeMenuAria: string;
    sidebarAria: string;
    dashboard: string;
    incomeSetup: string;
    dailyExpense: string;
    loans: string;
    history: string;
    aiReport: string;
    aiReportShort: string;
    installApp: string;
    settings: string;
    cloudLogin: string;
    logout: string;
    backupBtn: string;
    backupMenuAria: string;
    saveJsonBackup: string;
    restoreJsonBackup: string;
    csvDownload: string;
    soundMuteAria: string;
    soundUnmuteAria: string;
    soundOnTitle: string;
    soundOffTitle: string;
    privacyShowAria: string;
    privacyHideAria: string;
    privacyOnTitle: string;
    privacyOffTitle: string;
    notifAria: string;
    profileTitleSuffix: string;
  };

  // Vault defaults & Orbital Flow
  vaults: {
    homeName: string;
    homeShort: string;
    officeFoodName: string;
    officeFoodShort: string;
    savingsName: string;
    savingsShort: string;
    personalName: string;
    personalShort: string;
    genericVault: string;
    order1: string;
    order2: string;
    order3: string;
    order4: string;
    editVaultAria: string;
    editVaultTitle: string;
    quickExpenseTitle: string;
    transferToHomeTitle: string;
    transferToSavingsTitle: string;
    remainingPctSavings: string;
    remainingPctOther: string;
    orbitalAria: string;
    totalMonthlyIncome: string;
    basicAndOvertime: string;
    basicAndOvertimeMasked: string;
    clickToChange: string;
    openIncomeSetupTitle: string;
  };

  // Liquid Savings Tank
  savingsTank: {
    title: string;
    subtitle: string;
    ariaProgress: string;
    targetLabel: string;
    savedLabel: string;
    goalReachedCongrats: string;
    remainingNeeded: string;
  };

  // Quick Expense Panel
  quickExpense: {
    title: string;
    subtitle: string;
    selectVaultLabel: string;
    amountLabel: string;
    amountPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    defaultNote: string;
    submitBtn: string;
    errInvalidAmount: string;
  };

  // Recent Transactions & Full History
  transactions: {
    recentTitle: string;
    recentSubtitle: string;
    viewAll: string;
    emptyTitle: string;
    emptySubtitle: string;
    monthlyIncomeLabel: string;
    deleteAndRefundTitle: string;
    fullTitle: string;
    fullSubtitle: string;
    filterAll: string;
    filterExpense: string;
    filterTransfer: string;
    filterSalary: string;
    searchPlaceholder: string;
    searchAria: string;
    monthFilterAria: string;
    allMonths: string;
    vaultFilterAria: string;
    allVaults: string;
    allVaultsSalary: string;
    totalFound: string;
    totalExpenseInList: string;
    noneFound: string;
    colDate: string;
    colVault: string;
    colNote: string;
    colAmount: string;
    colAction: string;
    csvHeaders: [string, string, string, string, string];
  };

  // Loans View
  loans: {
    summaryTitle: string;
    summaryActiveCount: string;
    summaryEmptyHint: string;
    totalReceivable: string;
    totalPayable: string;
    viewLoansBtn: string;
    cardReceivableTitle: string;
    cardPayableTitle: string;
    cardNetTitle: string;
    formTitle: string;
    formSubtitle: string;
    typeReceivable: string;
    typePayable: string;
    personLabel: string;
    personPlaceholder: string;
    amountLabel: string;
    amountPlaceholder: string;
    dateLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    submitBtn: string;
    errNoPerson: string;
    errInvalidAmount: string;
    listTitle: string;
    listSubtitle: string;
    listEmpty: string;
    badgeReceivable: string;
    badgePayable: string;
    badgeSettled: string;
    markSettledBtn: string;
    settleModalTitle: string;
    settleModalDesc: string;
    settleAddToVault: string;
    settleMarkOnly: string;
  };

  // Income Setup Modal
  incomeModal: {
    title: string;
    subtitle: string;
    basicLabel: string;
    offDayTitle: string;
    offDayFormula: string;
    offDaysLabel: string;
    offRateLabel: string;
    totalMonthlyIncome: string;
    savingsRateLabel: string;
    errOverFixed: string;
    updateCurrentBtn: string;
    addNewMonthBtn: string;
  };

  // Vault Edit Modal
  vaultEdit: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    quickButtonsLabel: string;
    countOfFour: string;
    newAmountPlaceholder: string;
    addBtn: string;
    errInvalidAmount: string;
    errMaxFour: string;
    errNoName: string;
  };

  // AI Smart Report Modal
  aiReport: {
    title: string;
    subtitle: string;
    healthOver: string;
    healthStrong: string;
    healthStable: string;
    summarySentence: string;
    cardSavingsRateTitle: string;
    cardGoalProgress: string;
    cardDailyFoodTitle: string;
    cardDailyFoodSub: string;
    cardDailyPersonalTitle: string;
    cardDailyPersonalSub: string;
    adviceTitle: string;
    adviceProjected: string;
    adviceDailyLimits: string;
    adviceLoans: string;
    understoodBtn: string;
  };

  // Profile & PIN & Reset & iOS Install
  profile: {
    title: string;
    guestSubtitle: string;
    cloudActiveSubtitle: string;
    uploadPhoto: string;
    processingPhoto: string;
    removePhoto: string;
    nameLabel: string;
    namePlaceholder: string;
    defaultAccountName: string;
    errInvalidImage: string;
    errProcessImage: string;
    errCanvasUnsupported: string;
  };

  pinLock: {
    subtitle: string;
    errWrongPin: string;
    clearBtn: string;
    backspaceAria: string;
  };

  resetModal: {
    title: string;
    description: string;
    confirmBtn: string;
  };

  iosInstall: {
    title: string;
    step1: string;
    step2: string;
    step3: string;
  };

  // Settings View
  settings: {
    transferTitle: string;
    transferSubtitle: string;
    fromLabel: string;
    toLabel: string;
    amountLabel: string;
    amountPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    transferBtn: string;
    errSameVault: string;
    errInvalidAmount: string;
    errInsufficientBalance: string;
    goalBackupTitle: string;
    goalBackupSubtitle: string;
    goalLabel: string;
    exportJsonBtn: string;
    importJsonBtn: string;
    reopenWizardBtn: string;
    resetAllBtn: string;
    pinSectionTitle: string;
    pinSectionSubtitle: string;
    pinEnabledBadge: string;
    pinEnableBtn: string;
    lockNowBtn: string;
    pinChangeLabel: string;
    pinSetLabel: string;
    pinPlaceholder: string;
    pinUpdateBtn: string;
    pinSaveBtn: string;
    pinClearBtn: string;
    errPinFourDigits: string;
    errPinNeedSetFirst: string;
  };

  // Welcome Onboarding Modal
  onboarding: {
    title: string;
    subtitle: string;
    backToAuth: string;
    restoreBackup: string;
    templatesPrompt: string;
    tplEmployee: string;
    tplCorporate: string;
    tplStudent: string;
    photoOptional: string;
    yourNameLabel: string;
    yourNamePlaceholder: string;
    basicSalaryLabel: string;
    basicPlaceholder: string;
    extraIncomeLabel: string;
    totalIncomeLabel: string;
    vaultsSectionTitle: string;
    vault1Badge: string;
    vault2Badge: string;
    vault3Badge: string;
    vault4Badge: string;
    allocationPlaceholder1: string;
    allocationPlaceholder2: string;
    remainingSplitLabel: string;
    errNoIncome: string;
    errOverFixed: string;
    submitBtn: string;
  };

  // Public Footer & Legal Modals
  footer: {
    whatsappCta: string;
    aboutBtn: string;
    privacyBtn: string;
    termsBtn: string;
    openSourceBadge: string;
    licenseLabel: string;
    tagline: string;
    modalUpdated: string;
    aboutTitle: string;
    privacyTitle: string;
    termsTitle: string;
    whatsappShort: string;
    aboutP1: string;
    aboutP2: string;
    privacyP1Title: string;
    privacyP1Body: string;
    privacyP2Title: string;
    privacyP2Body: string;
    privacyP3Title: string;
    privacyP3Body: string;
    termsP1Title: string;
    termsP1Body: string;
    termsP2Title: string;
    termsP2Body: string;
    termsP3Title: string;
    termsP3Body: string;
  };

  // Toasts & Firebase Errors
  toasts: {
    privacyOn: string;
    privacyOff: string;
    soundOn: string;
    soundOff: string;
    pwaInstalled: string;
    profileUpdated: string;
    salaryUpdated: string;
    salaryNewMonthAdded: string;
    expenseAdded: string;
    vaultSaved: string;
    welcomeOnboarding: string;
    transferDone: string;
    transferInsufficient: string;
    expenseDeleted: string;
    transferDeleted: string;
    salaryDeleted: string;
    loanAddedReceivable: string;
    loanAddedPayable: string;
    loanSettledVault: string;
    loanSettledOnly: string;
    loanDeleted: string;
    resetDone: string;
    guestWelcome: string;
    logoutDone: string;
    logoutError: string;
    csvEmpty: string;
    csvStarted: string;
    jsonStarted: string;
    jsonInvalid: string;
    jsonRestored: string;
    fileReadError: string;
    pinSavedEnabled: string;
    pinPaused: string;
    pinEnabled: string;
    pinCleared: string;
  };

  firebaseErrors: {
    apiKeyNotValid: string;
    popupClosed: string;
    popupBlocked: string;
    invalidEmail: string;
    userDisabled: string;
    userNotFound: string;
    wrongPassword: string;
    emailInUse: string;
    weakPassword: string;
    tooManyRequests: string;
    networkFailed: string;
    operationNotAllowed: string;
    unauthorizedDomain: string;
    generic: string;
  };
}

const bnDict: TranslationDict = {
  appName: 'অরবিটাল ওয়েলথ ভল্ট',
  pageTitle: 'অরবিটাল ওয়েলথ ভল্ট — ব্যক্তিগত বাজেট ও সঞ্চয় ব্যবস্থাপনা',
  languageLabel: 'ভাষা',
  selectLanguageAria: 'অ্যাপের ভাষা নির্বাচন করুন',
  close: 'বন্ধ করুন',
  cancel: 'বাতিল',
  save: 'সেভ করুন',
  deleteLabel: 'মুছুন',
  optional: 'ঐচ্ছিক',

  auth: {
    heroTitle: 'আপনার স্যালারি, ৪টি ভল্ট ও দৈনিক হিসাব — এখন রিয়েল-টাইম ক্লাউড সিঙ্কে',
    heroSubtitle: 'একবার লগইন করলেই মোবাইল ও কম্পিউটারে আপনার সম্পূর্ণ বাজেট স্বয়ংক্রিয়ভাবে সিঙ্ক থাকবে।',
    guestDemoBtn: '👀 অতিথি হিসেবে ডেমো দেখুন',
    guestDemoHint: 'লগইন ছাড়াই এক ক্লিকে সম্পূর্ণ ড্যাশবোর্ড ঘুরে দেখুন',
    moreDetailsShow: 'আরও বিস্তারিত দেখুন',
    moreDetailsHide: 'বিস্তারিত লুকান',
    featureCloudSync: 'যেকোনো ফোন বা কম্পিউটার থেকে লগইন করলেই সাথে সাথে আপনার সকল ভল্ট লোড হবে',
    featureFirebaseSecurity: 'Firebase Cloud Auth ও Firestore দ্বারা আপনার নিজস্ব অ্যাকাউন্ট সুরক্ষিত',
    featureAISmartReport: 'এআই স্মার্ট মাসিক রিপোর্ট, সঞ্চয় লক্ষ্য, ধার-দেনা ও CSV/JSON ব্যাকআপ',
    cardTitle: 'অরবিটাল ওয়েলথ ভল্ট — ক্লাউড লগইন',
    cardSubtitle: 'নিরাপদ ক্লাউড সিঙ্ক শুরু করতে লগইন করুন অথবা নতুন অ্যাকাউন্ট খুলুন',
    googleBtn: 'Google দিয়ে ১-ক্লিকে লগইন করুন',
    googleLoading: 'Google-এ সংযুক্ত হচ্ছে...',
    orEmailDivider: 'অথবা ইমেইল ব্যবহার করুন',
    tabsAria: 'ইমেইল লগইন অথবা রেজিস্ট্রেশন',
    loginTab: 'লগইন (Login)',
    registerTab: 'নতুন অ্যাকাউন্ট (Register)',
    nameLabel: 'আপনার নাম (ঐচ্ছিক)',
    namePlaceholder: 'যেমন: তানভীর আহমেদ',
    emailLabel: 'ইমেইল ঠিকানা',
    emailPlaceholder: 'name@example.com',
    passwordLabel: 'পাসওয়ার্ড',
    passwordPlaceholderLogin: 'আপনার পাসওয়ার্ড দিন',
    passwordPlaceholderRegister: 'কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড',
    showPasswordAria: 'পাসওয়ার্ড দেখুন',
    hidePasswordAria: 'পাসওয়ার্ড লুকান',
    confirmPasswordLabel: 'পাসওয়ার্ড নিশ্চিত করুন',
    confirmPasswordPlaceholder: 'পুনরায় পাসওয়ার্ড লিখুন',
    forgotPasswordBtn: 'পাসওয়ার্ড ভুলে গেছেন?',
    sendingReset: 'পাঠানো হচ্ছে...',
    loginSubmit: 'লগইন করুন',
    loggingIn: 'লগইন হচ্ছে...',
    registerSubmit: 'নতুন অ্যাকাউন্ট তৈরি করুন',
    creatingAccount: 'অ্যাকাউন্ট তৈরি হচ্ছে...',
    footerSecurityNote: 'আপনার সকল বাজেট ও সঞ্চয়ের তথ্য রিয়েল-টাইমে আপনার নিজস্ব ক্লাউড অ্যাকাউন্টে সংরক্ষিত থাকে।',
    errInvalidEmail: 'দয়া করে একটি সঠিক ইমেইল ঠিকানা লিখুন।',
    errWeakPassword: 'নিরাপত্তার জন্য পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের দিন।',
    errPasswordMismatch: 'পাসওয়ার্ড দুটি মিলছে না। দয়া করে আবার যাচাই করুন।',
    errMissingPassword: 'দয়া করে আপনার পাসওয়ার্ড দিন।',
    errResetNeedEmail: 'পাসওয়ার্ড রিসেট লিংক পেতে আগে উপরের ঘরে আপনার ইমেইল ঠিকানাটি লিখুন।',
    resetEmailSent: '{email} ঠিকানায় পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে। ইনবক্স বা স্প্যাম ফোল্ডার চেক করুন।',
  },

  loadingCloudData: 'ক্লাউড ডাটা লোড হচ্ছে...',
  offlineBanner: 'অফলাইন মোড চালু — আপনার সকল হিসাব ডিভাইসে নিরাপদে সংরক্ষিত আছে',
  guestBannerText: 'অতিথি / ডেমো মোডে আছেন — যেকোনো ডিভাইস থেকে ক্লাউড সিঙ্ক পেতে লগইন করুন',
  guestBannerLoginBtn: 'ক্লাউড অ্যাকাউন্টে লগইন করুন',
  pace: {
    negativeVault: '⚠ সতর্কতা: কোনো ভল্টে ব্যালেন্সের চেয়ে বেশি খরচ হয়েছে',
    highSpendPct: '⚡ সতর্ক গতি: মোট বাজেটের {pct}% খরচ হয়েছে',
    vaultReady: '✔ ভল্ট প্রস্তুত: নতুন মাসের আয় সেটআপ করুন',
    safeTrack: '✔ নিরাপদ গতি: ৪টি ভল্ট সুরক্ষিত আছে',
  },
  alerts: {
    title: 'স্মার্ট বাজেট বার্তা',
    updatesCount: '{count}টি আপডেট',
    overVault: '⚠ একটি ভল্টে বরাদ্দের চেয়ে বেশি খরচ হয়েছে — ব্যালেন্স সমন্বয় করুন।',
    allSafe: '🔔 ৪টি ভল্টই নিরাপদ সীমার মধ্যে আছে',
    overtimeAdded: '💡 এই মাসে অফ-ডে আয় থেকে {amount} যুক্ত হয়েছে',
    goalReachedPct: '🎯 সঞ্চয় লক্ষ্যমাত্রার {pct}% ({amount}) পূর্ণ হয়েছে',
  },

  nav: {
    openMenuAria: 'নেভিগেশন মেনু খুলুন',
    closeMenuAria: 'মেনু বন্ধ করুন',
    sidebarAria: 'সাইডবার নেভিগেশন',
    dashboard: 'ড্যাশবোর্ড',
    incomeSetup: 'আয় সেটআপ',
    dailyExpense: 'দৈনিক খরচ',
    loans: '🤝 ধার-দেনা',
    history: 'লেনদেনের তালিকা',
    aiReport: '✨ এআই স্মার্ট রিপোর্ট',
    aiReportShort: 'রিপোর্ট',
    installApp: '📲 অ্যাপ ইনস্টল করুন',
    settings: 'রিসেট / সেটিংস',
    cloudLogin: 'ক্লাউড লগইন করুন',
    logout: 'লগআউট করুন',
    backupBtn: 'ব্যাকআপ',
    backupMenuAria: 'ডাটা ব্যাকআপ ও রিস্টোর মেনু',
    saveJsonBackup: 'JSON ব্যাকআপ সেভ করুন',
    restoreJsonBackup: 'ব্যাকআপ রিস্টোর (.json)',
    csvDownload: 'CSV ডাউনলোড',
    soundMuteAria: 'সাউন্ড ইফেক্ট মিউট করুন',
    soundUnmuteAria: 'সাউন্ড ইফেক্ট চালু করুন',
    soundOnTitle: 'সাউন্ড চালু আছে (মিউট করতে ক্লিক করুন)',
    soundOffTitle: 'সাউন্ড মিউট আছে (চালু করতে ক্লিক করুন)',
    privacyShowAria: 'টাকার পরিমাণ দেখান',
    privacyHideAria: 'টাকার পরিমাণ লুকান',
    privacyOnTitle: 'প্রাইভেসি মোড চালু আছে',
    privacyOffTitle: 'প্রাইভেসি মোড চালু করুন',
    notifAria: 'বাজেট নোটিফিকেশন দেখুন',
    profileTitleSuffix: 'প্রোফাইল ও ছবি সেটিংস',
  },

  vaults: {
    homeName: DEFAULT_VAULT_CONFIG.home.name,
    homeShort: DEFAULT_VAULT_CONFIG.home.shortName,
    officeFoodName: DEFAULT_VAULT_CONFIG.officeFood.name,
    officeFoodShort: DEFAULT_VAULT_CONFIG.officeFood.shortName,
    savingsName: DEFAULT_VAULT_CONFIG.savings.name,
    savingsShort: DEFAULT_VAULT_CONFIG.savings.shortName,
    personalName: DEFAULT_VAULT_CONFIG.personal.name,
    personalShort: DEFAULT_VAULT_CONFIG.personal.shortName,
    genericVault: 'ভল্ট',
    order1: '১.',
    order2: '২.',
    order3: '৩.',
    order4: '৪.',
    editVaultAria: '{name} এডিট করুন',
    editVaultTitle: 'নাম ও কুইক বাটন এডিট করুন',
    quickExpenseTitle: '{name} থেকে {amount} খরচ যোগ করুন',
    transferToHomeTitle: '{from} থেকে {amount} {to}-এ আনুন',
    transferToSavingsTitle: '{from} থেকে {amount} {to}-এ পাঠান',
    remainingPctSavings: 'বাকি টাকার {pct}% সঞ্চয়',
    remainingPctOther: 'বাকি টাকার {pct}% {name}',
    orbitalAria: 'অরবিটাল স্যালারি ফ্লো',
    totalMonthlyIncome: 'মোট মাসিক আয়',
    basicAndOvertime: 'বেসিক {basic} + অফ-ডে {overtime}',
    basicAndOvertimeMasked: 'বেসিক ••••• + অফ-ডে ••••',
    clickToChange: 'পরিবর্তন করতে ক্লিক করুন',
    openIncomeSetupTitle: 'মাসিক আয় সেটআপ খুলুন',
  },

  savingsTank: {
    title: 'সঞ্চয় লক্ষ্যমাত্রা',
    subtitle: '{name}-এর জমানো অর্থের অগ্রগতি',
    ariaProgress: 'সঞ্চয় লক্ষ্যমাত্রার {pct} শতাংশ পূর্ণ',
    targetLabel: 'সঞ্চয়ের টার্গেট:',
    savedLabel: 'জমা:',
    goalReachedCongrats: 'অভিনন্দন! আপনার সঞ্চয়ের লক্ষ্যমাত্রা পূরণ হয়েছে।',
    remainingNeeded: 'লক্ষ্যে পৌঁছাতে আরও প্রয়োজন:',
  },

  quickExpense: {
    title: 'প্রতিদিনের খরচ যোগ করুন',
    subtitle: 'যেকোনো ভল্ট বেছে নিয়ে তাৎক্ষণিক খরচ বিয়োগ করুন',
    selectVaultLabel: 'ভল্ট নির্বাচন করুন',
    amountLabel: 'টাকার পরিমাণ ৳',
    amountPlaceholder: 'যেমন: ১৫০',
    noteLabel: 'বিবরণ যেমন: দুপুরের খাবার, বাসায় পাঠানো',
    notePlaceholder: 'বিবরণ লিখুন...',
    defaultNote: 'দৈনন্দিন খরচ',
    submitBtn: 'ভল্ট থেকে বিয়োগ করুন',
    errInvalidAmount: 'দয়া করে ০-এর চেয়ে বেশি টাকার পরিমাণ লিখুন।',
  },

  transactions: {
    recentTitle: 'সাম্প্রতিক লেনদেন',
    recentSubtitle: 'মুছে দিলে ব্যয়কৃত টাকা ভল্টে ফেরত যাবে',
    viewAll: 'সব দেখুন',
    emptyTitle: 'এখনো কোনো লেনদেন নেই',
    emptySubtitle: 'বাম পাশের ফর্ম বা ভল্টের কুইক বাটন ব্যবহার করে লেনদেন যোগ করুন।',
    monthlyIncomeLabel: 'মাসিক আয় বণ্টন',
    deleteAndRefundTitle: 'মুছুন ও ভল্টে ফেরত দিন',
    fullTitle: 'লেনদেনের তালিকা',
    fullSubtitle: 'মাস ও ভল্ট অনুযায়ী খরচ খুঁজুন অথবা মুছে দিয়ে ভল্টে টাকা ফেরত আনুন',
    filterAll: 'সব',
    filterExpense: 'খরচ',
    filterTransfer: 'সমন্বয়',
    filterSalary: 'মাসিক আয়',
    searchPlaceholder: 'বিবরণ খুঁজুন...',
    searchAria: 'খরচের তালিকা খুঁজুন',
    monthFilterAria: 'মাস ও বছর ফিল্টার',
    allMonths: 'সকল মাস ও বছর',
    vaultFilterAria: 'ভল্ট ফিল্টার',
    allVaults: 'সকল ভল্ট',
    allVaultsSalary: 'সকল ভল্ট (মাসিক আয়)',
    totalFound: 'মোট পাওয়া গেছে: {count} লেনদেন',
    totalExpenseInList: 'এই তালিকায় মোট খরচ:',
    noneFound: 'কোনো লেনদেন পাওয়া যায়নি।',
    colDate: 'তারিখ',
    colVault: 'ভল্ট',
    colNote: 'বিবরণ / নোট',
    colAmount: 'পরিমাণ (৳)',
    colAction: 'অ্যাকশন',
    csvHeaders: ['তারিখ', 'ধরন', 'ভল্ট', 'বিবরণ / নোট', 'পরিমাণ (টাকা)'],
  },

  loans: {
    summaryTitle: 'বকেয়া ও ধার-দেনা ট্র্যাকার',
    summaryActiveCount: 'চলমান {count}টি হিসাব (মূল ৪ ভল্ট থেকে আলাদা)',
    summaryEmptyHint: 'বন্ধু বা সহকর্মীদের সাথে পাওনা ও দেনার হিসাব আলাদা রাখুন',
    totalReceivable: 'মোট পাওনা',
    totalPayable: 'মোট দেনা',
    viewLoansBtn: 'ধার-দেনা দেখুন',
    cardReceivableTitle: 'মোট পাওনা টাকা (পাবেন)',
    cardPayableTitle: 'মোট দেনা টাকা (দিবেন)',
    cardNetTitle: 'নিট পাওনা-দেনা অবস্থান',
    formTitle: 'বকেয়া ও ধার-দেনা যোগ করুন',
    formSubtitle: 'এটি আপনার মাসিক ৪টি বেতন ভল্ট থেকে আলাদা হিসেবে সংরক্ষিত থাকবে',
    typeReceivable: 'পাওনা টাকা (দিলাম)',
    typePayable: 'দেনা টাকা (নিলাম)',
    personLabel: 'ব্যক্তির নাম',
    personPlaceholder: 'যেমন: করিম ভাই, সহকর্মী রাকিব',
    amountLabel: 'পরিমাণ (৳)',
    amountPlaceholder: 'যেমন: ১০০০',
    dateLabel: 'তারিখ',
    noteLabel: 'বিবরণ / নোট (ঐচ্ছিক)',
    notePlaceholder: 'যেমন: অফিসে নাস্তার বিল বা জরুরি ধার',
    submitBtn: 'হিসাব যোগ করুন',
    errNoPerson: 'দয়া করে ব্যক্তির নাম লিখুন।',
    errInvalidAmount: 'দয়া করে ০-এর চেয়ে বেশি টাকার পরিমাণ লিখুন।',
    listTitle: 'বকেয়া ও ধার-দেনার তালিকা',
    listSubtitle: 'পাওনা টাকা পরিশোধিত হলে সরাসরি মূল সঞ্চয় বা হাতখরচ ভল্টে যোগ করতে পারবেন',
    listEmpty: 'এখনো কোনো পাওনা বা দেনার হিসাব যোগ করা হয়নি।',
    badgeReceivable: 'পাওনা টাকা',
    badgePayable: 'দেনা টাকা',
    badgeSettled: '✔ পরিশোধিত',
    markSettledBtn: '✔ পরিশোধিত (Settled)',
    settleModalTitle: 'আদায়কৃত টাকা কোন ভল্টে যোগ করবেন?',
    settleModalDesc: '{name}-এর কাছ থেকে পাওয়া {amount} সরাসরি আপনার ভল্টে যুক্ত করতে নিচের যেকোনো একটি অপশন বেছে নিন:',
    settleAddToVault: '{vault}-এ যোগ করুন',
    settleMarkOnly: 'শুধু পরিশোধিত হিসেবে চিহ্নিত করুন (ভল্টে যোগ নয়)',
  },

  incomeModal: {
    title: 'আয় সেটআপ ও মাসিক বণ্টন',
    subtitle: 'বেসিক স্যালারি, অফ-ডে ডিউটি ও ফিক্সড খরচ ঠিক করে ৪টি ভল্টে বণ্টন করুন',
    basicLabel: 'বেসিক স্যালারি (৳)',
    offDayTitle: 'অফ-ডে ডিউটি',
    offDayFormula: '{days} দিন × {rate} = {total}',
    offDaysLabel: 'অফ-ডে সংখ্যা (দিন)',
    offRateLabel: 'দৈনিক রেট (৳)',
    totalMonthlyIncome: 'মোট মাসিক আয়',
    savingsRateLabel: 'সঞ্চয়ের হার % (অবশিষ্ট {remaining})',
    errOverFixed: 'বাসা ও অফিস খাবারের পরিমাণ মোট আয়ের চেয়ে বেশি হয়ে গেছে।',
    updateCurrentBtn: 'বর্তমান মাসের হিসাব আপডেট করুন',
    addNewMonthBtn: 'নতুন মাস যোগ করুন',
  },

  vaultEdit: {
    title: '{order} ভল্ট কাস্টমাইজ করুন',
    subtitle: 'ভল্টের নাম ও দ্রুত খরচ বিয়োগের বাটন পরিবর্তন করুন',
    nameLabel: 'ভল্টের নাম',
    namePlaceholder: 'যেমন: বাজার খরচ, গাড়ির তেল',
    quickButtonsLabel: 'কুইক খরচ বাটন (এক ক্লিকে বিয়োগ)',
    countOfFour: '{count} / ৪টি',
    newAmountPlaceholder: 'নতুন অংক (যেমন: ১৫০)',
    addBtn: 'যোগ',
    errInvalidAmount: '০-এর চেয়ে বেশি টাকার পরিমাণ লিখুন।',
    errMaxFour: 'সর্বোচ্চ ৪টি কুইক বাটন রাখা যাবে।',
    errNoName: 'দয়া করে ভল্টের নাম লিখুন।',
  },

  aiReport: {
    title: 'এআই স্মার্ট মাসিক রিপোর্ট ও পরামর্শ',
    subtitle: 'আপনার ৪টি ভল্টের বর্তমান অবস্থা ও ব্যয়ের গতির তাৎক্ষণিক বিশ্লেষণ',
    healthOver: 'সতর্কতা: কিছু ভল্টে বাজেট অতিক্রম হয়েছে',
    healthStrong: 'চমৎকার আর্থিক শৃঙ্খলা! আপনার সঞ্চয়ের হার বেশ শক্তিশালী।',
    healthStable: 'বাজেট স্থিতিশীল আছে — খরচ নিয়ন্ত্রণে রাখলে সঞ্চয় আরও বাড়বে।',
    summarySentence: 'এই মাসে মোট বরাদ্দ {allocated}-এর মধ্যে এখন পর্যন্ত খরচ হয়েছে {spent} এবং অবশিষ্ট রয়েছে {remaining}।',
    cardSavingsRateTitle: 'মোট আয়ের তুলনায় সঞ্চয়',
    cardGoalProgress: 'লক্ষ্যমাত্রার {pct}% পূর্ণ',
    cardDailyFoodTitle: 'দৈনিক {name} সীমা (বাকি {days} দিন)',
    cardDailyFoodSub: 'প্রতিদিন {name} খরচযোগ্য',
    cardDailyPersonalTitle: 'দৈনিক {name} সীমা',
    cardDailyPersonalSub: 'মাস শেষ পর্যন্ত প্রতিদিন ব্যবহারযোগ্য',
    adviceTitle: 'ব্যক্তিগত আর্থিক পরামর্শ ও মাস শেষের পূর্বাভাস',
    adviceProjected: 'বর্তমান গতির ওপর ভিত্তি করে মাস শেষে আপনার সম্ভাব্য মোট সঞ্চয় দাঁড়াতে পারে প্রায় {amount}।',
    adviceDailyLimits: '{food} দৈনিক {foodDaily} এবং {personal} দৈনিক {personalDaily} সীমার মধ্যে থাকলে কোনো বাড়তি চাপ ছাড়াই মাস শেষ করা সম্ভব।',
    adviceLoans: 'আপনার বকেয়া হিসাবে {receivable} পাওনা এবং {payable} দেনা রয়েছে — পাওনা আদায় হলে সরাসরি {savings} ভল্টে যোগ করতে পারবেন।',
    understoodBtn: 'বুঝেছি, ধন্যবাদ',
  },

  profile: {
    title: 'প্রোফাইল ও ক্লাউড অ্যাকাউন্ট',
    guestSubtitle: 'অতিথি ডেমো মোড (স্থানীয় ব্রাউজার)',
    cloudActiveSubtitle: 'ক্লাউড অ্যাকাউন্ট সক্রিয়',
    uploadPhoto: 'নতুন ছবি আপলোড',
    processingPhoto: 'প্রসেস হচ্ছে...',
    removePhoto: 'ছবি সরান',
    nameLabel: 'আপনার নাম',
    namePlaceholder: 'আপনার নাম লিখুন',
    defaultAccountName: 'আমার অ্যাকাউন্ট',
    errInvalidImage: 'দয়া করে একটি সঠিক ছবি (JPG, PNG বা WebP) নির্বাচন করুন।',
    errProcessImage: 'ছবিটি প্রসেস করা যায়নি।',
    errCanvasUnsupported: 'ব্রাউজারে ছবি কম্প্রেশন সমর্থিত নয়।',
  },

  pinLock: {
    subtitle: 'স্বাগতম {name} — আনলক করতে ৪ সংখ্যার পিন দিন',
    errWrongPin: 'পিন সঠিক হয়নি, আবার চেষ্টা করুন।',
    clearBtn: 'মুছুন',
    backspaceAria: 'একটি সংখ্যা মুছুন',
  },

  resetModal: {
    title: 'সব হিসাব রিসেট করবেন?',
    description: 'এটি করলে আপনার ৪টি ভল্টের বর্তমান ব্যালেন্স, মাসিক আয় এবং খরচের সম্পূর্ণ তালিকা শূন্য হয়ে যাবে। আপনি চাইলে আগে CSV বা JSON ব্যাকআপ ডাউনলোড করে রাখতে পারেন।',
    confirmBtn: 'হ্যাঁ, সব মুছে ফেলুন',
  },

  iosInstall: {
    title: '📲 আইফোনে অ্যাপ ইনস্টল করুন',
    step1: '১. Safari ব্রাউজারের নিচে Share (শেয়ার) আইকনে ট্যাপ করুন।',
    step2: '২. তালিকা থেকে "Add to Home Screen" অপশনটি বেছে নিন।',
    step3: '৩. ডান কোণায় Add চাপলেই অ্যাপটি হোম স্ক্রিনে যুক্ত হবে।',
  },

  settings: {
    transferTitle: 'ভল্ট ব্যালেন্স সমন্বয় (ট্রান্সফার)',
    transferSubtitle: 'যেকোনো দুটি ভল্টের মধ্যে প্রয়োজনীয় টাকা স্থানান্তর করুন',
    fromLabel: 'কোন ভল্ট থেকে',
    toLabel: 'কোন ভল্টে',
    amountLabel: 'পরিমাণ (৳)',
    amountPlaceholder: 'যেমন: ১০০০',
    noteLabel: 'কারণ / নোট',
    notePlaceholder: 'যেমন: জরুরি সমন্বয়',
    transferBtn: 'ব্যালেন্স স্থানান্তর করুন',
    errSameVault: 'একই ভল্টের মধ্যে স্থানান্তর করা যাবে না।',
    errInvalidAmount: '০-এর চেয়ে বেশি টাকার পরিমাণ লিখুন।',
    errInsufficientBalance: '"{vault}"-এ পর্যাপ্ত ব্যালেন্স নেই (বর্তমান: {balance})।',
    goalBackupTitle: 'সঞ্চয়ের টার্গেট ও ডাটা ব্যাকআপ',
    goalBackupSubtitle: 'কাস্টম সঞ্চয় লক্ষ্যমাত্রা সেট করুন এবং JSON ব্যাকআপ সংরক্ষণ করুন',
    goalLabel: 'সঞ্চয়ের টার্গেট (৳)',
    exportJsonBtn: 'Export Backup (.json)',
    importJsonBtn: 'Import Backup',
    reopenWizardBtn: 'নতুন সেটআপ / টেমপ্লেট উইজার্ড',
    resetAllBtn: 'সব হিসাব রিসেট করুন',
    pinSectionTitle: 'প্রাইভেসি ও ৪-ডিজিট পিন লক',
    pinSectionSubtitle: 'অ্যাপ খোলার সময় ৪ সংখ্যার সিকিউরিটি পিন লক চালু রাখুন যাতে আপনার হিসাব সুরক্ষিত থাকে',
    pinEnabledBadge: 'পিন লক চালু আছে',
    pinEnableBtn: 'পিন লক চালু করুন',
    lockNowBtn: 'এখনই লক করুন',
    pinChangeLabel: 'নতুন ৪-ডিজিট পিন কোড (পরিবর্তন করতে)',
    pinSetLabel: '৪ সংখ্যার পিন কোড সেট করুন',
    pinPlaceholder: 'যেমন: ১২৩৪',
    pinUpdateBtn: 'পিন পরিবর্তন ও চালু করুন',
    pinSaveBtn: 'পিন সংরক্ষণ করুন',
    pinClearBtn: 'পিন মুছে ফেলুন',
    errPinFourDigits: 'দয়া করে ঠিক ৪ সংখ্যার (০-৯) একটি পিন কোড লিখুন।',
    errPinNeedSetFirst: 'চালু করার আগে নিচে ৪ সংখ্যার নতুন পিন লিখে সংরক্ষণ করুন।',
  },

  onboarding: {
    title: 'অরবিটাল ওয়েলথ ভল্টে স্বাগতম',
    subtitle: 'আপনার নিজের আয়, ৪টি ভল্টের নাম ও বাজেট অনুযায়ী ড্যাশবোর্ড সাজিয়ে নিন',
    backToAuth: 'অ্যাকাউন্ট স্ক্রিনে ফিরুন',
    restoreBackup: 'ব্যাকআপ (.json) রিস্টোর',
    templatesPrompt: 'এক ক্লিকে শুরু করতে যেকোনো কুইক টেমপ্লেট বেছে নিন (অথবা নিচে কাস্টম তথ্য দিন):',
    tplEmployee: '💼 চাকরিজীবী (১৪,০০০ + ২,৮০০ ৳)',
    tplCorporate: '🏢 কর্পোরেট (৩০,০০০ ৳)',
    tplStudent: '🎓 ছাত্র / পার্সোনাল (১০,০০০ ৳)',
    photoOptional: 'ছবি (ঐচ্ছিক)',
    yourNameLabel: 'আপনার নাম',
    yourNamePlaceholder: 'যেমন: তানভীর আহমেদ',
    basicSalaryLabel: 'মাসিক মূল বেতন (৳)',
    basicPlaceholder: 'যেমন: ২০০০০',
    extraIncomeLabel: 'অতিরিক্ত / ওভারটাইম আয় (৳)',
    totalIncomeLabel: 'মোট মাসিক আয়',
    vaultsSectionTitle: '৪টি ভল্টের নাম ও প্রাথমিক বরাদ্দ সেট করুন',
    vault1Badge: '১ম ভল্ট (ফিক্সড খরচ)',
    vault2Badge: '২য় ভল্ট (দৈনন্দিন / বাজার)',
    vault3Badge: '৩য় ভল্ট ({pct}%)',
    vault4Badge: '৪র্থ ভল্ট ({pct}%)',
    allocationPlaceholder1: 'বরাদ্দ (৳) যেমন: ৯৫০০',
    allocationPlaceholder2: 'বরাদ্দ (৳) যেমন: ৩০০০',
    remainingSplitLabel: 'অবশিষ্ট টাকা বণ্টন ({amount})',
    errNoIncome: 'দয়া করে আপনার মাসিক মূল বেতন বা আয় লিখুন (অথবা উপরের যেকোনো টেমপ্লেট বেছে নিন)।',
    errOverFixed: 'প্রথম দুটি ভল্টের মোট বরাদ্দ আপনার মোট মাসিক আয়ের চেয়ে বেশি হয়ে গেছে।',
    submitBtn: 'আমার ভল্ট তৈরি করুন',
  },

  footer: {
    whatsappCta: '💼 আপনার ব্যবসা বা দোকানের জন্য এমন অ্যাপ বানাতে চান? যোগাযোগ করুন',
    aboutBtn: 'আমাদের সম্পর্কে (About Us)',
    privacyBtn: 'প্রাইভেসি পলিসি (Privacy Policy)',
    termsBtn: 'শর্তাবলী (Terms & Conditions)',
    openSourceBadge: '🔓 উন্মুক্ত ও স্বাধীন প্ল্যাটফর্ম • আপনার সকল হিসাব Firebase ক্লাউড ও আপনার ডিভাইসে সুরক্ষিত থাকে',
    licenseLabel: 'MIT Open-Source License',
    tagline: 'অরবিটাল ওয়েলথ ভল্ট — সবার জন্য উন্মুক্ত ব্যক্তিগত অর্থ ব্যবস্থাপনা',
    modalUpdated: 'অরবিটাল ওয়েলথ ভল্ট (Orbital Wealth Vault) • সর্বশেষ হালনাগাদ: নভেম্বর ২০২৬',
    aboutTitle: 'আমাদের সম্পর্কে — About Us',
    privacyTitle: 'প্রাইভেসি পলিসি — Privacy Policy',
    termsTitle: 'শর্তাবলী — Terms & Conditions',
    whatsappShort: 'যোগাযোগ (WhatsApp)',
    aboutP1: 'অরবিটাল ওয়েলথ ভল্ট একটি আধুনিক, সম্পূর্ণ ফ্রি ব্যক্তিগত স্যালারি ও বাজেট ব্যবস্থাপনা ওয়েব অ্যাপ। চাকরিজীবী, ফ্রিল্যান্সার ও শিক্ষার্থীদের জন্য মাসিক বেতন ও অতিরিক্ত আয়কে ৪টি স্বচ্ছ ভল্টে ভাগ করে দৈনিক খরচ, সঞ্চয়ের লক্ষ্য এবং ধার-দেনার হিসাব সহজে সংরক্ষণের উদ্দেশ্যে এটি তৈরি করা হয়েছে।',
    aboutP2: 'ব্যবহারকারীরা Google বা ইমেইল দিয়ে লগইন করে মোবাইল ও কম্পিউটারের মধ্যে রিয়েল-টাইম ক্লাউড সিঙ্ক সুবিধা নিতে পারেন, অথবা লগইন ছাড়াই অতিথি ডেমো মোডে অ্যাপটি পরীক্ষা করতে পারেন। কাস্টম ব্যবসা বা দোকানের ওয়েব অ্যাপ সংক্রান্ত প্রয়োজনে আমাদের WhatsApp (+880 1791-951375)-এ যোগাযোগ করতে পারেন।',
    privacyP1Title: '১. Google Firebase নিরাপত্তা ও আপনার ডাটা:',
    privacyP1Body: 'আপনি যখন Google লগইন বা ইমেইল/পাসওয়ার্ড দিয়ে অ্যাকাউন্ট ব্যবহার করেন, তখন আপনার অথেনটিকেশন তথ্য Google Firebase Authentication দ্বারা সুরক্ষিত থাকে। আপনার বাজেট, ৪টি ভল্ট, লেনদেন, ধার-দেনা এবং কম্প্রেস করা প্রোফাইল ছবি এনক্রিপ্টেড HTTPS সংযোগের মাধ্যমে শুধুমাত্র আপনার ব্যক্তিগত Firestore ডকুমেন্টে (users/{uid}) সংরক্ষিত হয়। আপনার ব্যক্তিগত আর্থিক তথ্য কখনোই বিক্রি বা তৃতীয় পক্ষের মার্কেটিংয়ের জন্য শেয়ার করা হয় না।',
    privacyP2Title: '২. অতিথি মোড ও লোকাল স্টোরেজ:',
    privacyP2Body: 'লগইন ছাড়া অতিথি ডেমো মোড ব্যবহার করলে সকল হিসাব কেবল আপনার ব্রাউজারের localStorage-এ সংরক্ষিত থাকে এবং সার্ভারে পাঠানো হয় না।',
    privacyP3Title: '৩. Google AdSense ও কুকিজ (Cookies):',
    privacyP3Body: 'আমাদের ওয়েবসাইটে বিজ্ঞাপন প্রদর্শনের জন্য Google AdSense ব্যবহার করা হয়। Google ও তার সহযোগী তৃতীয় পক্ষের বিজ্ঞাপনদাতারা পূর্ববর্তী ভিজিটের ওপর ভিত্তি করে প্রাসঙ্গিক বিজ্ঞাপন দেখাতে কুকিজ ব্যবহার করতে পারে। আপনি চাইলে Google Ads Settings থেকে পার্সোনালাইজড বিজ্ঞাপন বন্ধ (opt out) করতে পারেন।',
    termsP1Title: '১. ব্যক্তিগত হিসাব সহায়িকা:',
    termsP1Body: 'অরবিটাল ওয়েলথ ভল্ট একটি ব্যক্তিগত বাজেট ও হিসাব রাখার ডিজিটাল টুল। এখানে প্রদর্শিত এআই স্মার্ট রিপোর্ট বা সঞ্চয় বিশ্লেষণ কেবল তথ্যগত সহায়তার জন্য—এটিকে পেশাদার আর্থিক, কর বা বিনিয়োগ পরামর্শ হিসেবে গণ্য করা যাবে না।',
    termsP2Title: '২. অ্যাকাউন্ট ও ব্যাকআপের দায়িত্ব:',
    termsP2Body: 'আপনার লগইন তথ্য, ৪-ডিজিট অ্যাপ পিন এবং নিয়মিত JSON/CSV ব্যাকআপ সংরক্ষণের দায়িত্ব ব্যবহারকারীর নিজের। অ্যাপটি ওপেন-সোর্স (MIT License) ভিত্তিতে "যেমন আছে" (as-is) হিসেবে প্রদান করা হয়েছে।',
    termsP3Title: '৩. নীতিমালা পরিবর্তন:',
    termsP3Body: 'প্রয়োজনে আমরা এই শর্তাবলী বা প্রাইভেসি পলিসি হালনাগাদ করতে পারি। ওয়েবসাইট ব্যবহার অব্যাহত রাখলে পরিবর্তিত শর্তাবলীর প্রতি আপনার সম্মতি রয়েছে বলে বিবেচিত হবে।',
  },

  toasts: {
    privacyOn: 'প্রাইভেসি মোড চালু: টাকার পরিমাণ লুকানো হয়েছে।',
    privacyOff: 'টাকার পরিমাণ দৃশ্যমান করা হয়েছে।',
    soundOn: 'সাউন্ড ইফেক্ট চালু করা হয়েছে।',
    soundOff: 'সাউন্ড ইফেক্ট মিউট করা হয়েছে।',
    pwaInstalled: 'অরবিটাল ওয়েলথ ভল্ট অ্যাপটি সফলভাবে ইনস্টল হয়েছে!',
    profileUpdated: 'প্রোফাইল তথ্য সফলভাবে আপডেট করা হয়েছে।',
    salaryUpdated: 'বর্তমান মাসের হিসাব {amount} অনুযায়ী আপডেট করা হয়েছে।',
    salaryNewMonthAdded: 'নতুন মাসের {amount} ৪টি ভল্টে যোগ করা হয়েছে।',
    expenseAdded: '{vault} থেকে {amount} বিয়োগ হয়েছে।',
    vaultSaved: '"{name}" ভল্টের সেটিংস সেভ করা হয়েছে।',
    welcomeOnboarding: 'স্বাগতম {name}! আপনার ৪টি কাস্টম ভল্ট তৈরি হয়েছে।',
    transferDone: '{from} থেকে {to}-এ {amount} স্থানান্তর হয়েছে।',
    transferInsufficient: '"{vault}"-এ {amount} স্থানান্তরের জন্য পর্যাপ্ত ব্যালেন্স নেই।',
    expenseDeleted: 'খরচ মুছে ফেলা হয়েছে এবং {amount} "{vault}"-এ ফেরত দেওয়া হয়েছে।',
    transferDeleted: 'ভল্ট সমন্বয় বাতিল করে পূর্বের অবস্থায় ফেরত নেওয়া হয়েছে।',
    salaryDeleted: 'আয়ের এন্ট্রিটি মুছে ফেলা হয়েছে।',
    loanAddedReceivable: '{person}-এর সাথে {amount} পাওনা হিসাব যোগ হয়েছে।',
    loanAddedPayable: '{person}-এর সাথে {amount} দেনা হিসাব যোগ হয়েছে।',
    loanSettledVault: '{person}-এর {amount} "{vault}"-এ যোগ করা হয়েছে!',
    loanSettledOnly: '{person}-এর হিসাবটি পরিশোধিত হিসেবে চিহ্নিত হয়েছে।',
    loanDeleted: 'ধার-দেনার এন্ট্রিটি মুছে ফেলা হয়েছে।',
    resetDone: 'সব ভল্টের ব্যালেন্স ও তালিকা রিসেট করা হয়েছে।',
    guestWelcome: 'অতিথি ডেমো মোডে স্বাগতম! ক্লাউডে সেভ করতে চাইলে যেকোনো সময় লগইন করতে পারবেন।',
    logoutDone: 'সফলভাবে লগআউট করা হয়েছে।',
    logoutError: 'লগআউট করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।',
    csvEmpty: 'ডাউনলোড করার মতো কোনো লেনদেন এখনো নেই।',
    csvStarted: 'CSV ফাইল ডাউনলোড শুরু হয়েছে।',
    jsonStarted: 'সম্পূর্ণ তথ্যের JSON ব্যাকআপ ডাউনলোড শুরু হয়েছে।',
    jsonInvalid: 'দুঃখিত, এটি সঠিক JSON ব্যাকআপ ফাইল নয়।',
    jsonRestored: 'ব্যাকআপ থেকে আপনার সকল ভল্ট ও হিসাব পুনরুদ্ধার হয়েছে।',
    fileReadError: 'ফাইলটি পড়তে সমস্যা হয়েছে।',
    pinSavedEnabled: '৪-ডিজিট পিন লক সফলভাবে চালু ও সংরক্ষণ করা হয়েছে।',
    pinPaused: 'পিন লক সাময়িকভাবে বন্ধ করা হয়েছে।',
    pinEnabled: '৪-ডিজিট পিন লক চালু করা হয়েছে।',
    pinCleared: 'পিন কোড মুছে ফেলা হয়েছে।',
  },

  firebaseErrors: {
    apiKeyNotValid: 'Firebase Authentication API Key-টি এখনো সক্রিয় নয়। অনুগ্রহ করে Google Cloud Console থেকে Identity Toolkit API অনুমতি দিন।',
    popupClosed: 'Google লগইন পপআপটি বন্ধ করা হয়েছে। আবার চেষ্টা করুন।',
    popupBlocked: 'ব্রাউজারে পপআপ ব্লক করা আছে। অনুগ্রহ করে পপআপ অনুমতি দিয়ে আবার চেষ্টা করুন।',
    invalidEmail: 'ইমেইল ঠিকানাটি সঠিক নয়।',
    userDisabled: 'এই অ্যাকাউন্টটি সাময়িকভাবে নিষ্ক্রিয় করা হয়েছে।',
    userNotFound: 'এই ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি। নতুন অ্যাকাউন্ট তৈরি করুন।',
    wrongPassword: 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।',
    emailInUse: 'এই ইমেইল দিয়ে ইতোমধ্যে একটি অ্যাকাউন্ট তৈরি করা আছে। অনুগ্রহ করে লগইন করুন।',
    weakPassword: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।',
    tooManyRequests: 'অনেকবার চেষ্টা করা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।',
    networkFailed: 'ইন্টারনেট সংযোগে সমস্যা হচ্ছে। নেটওয়ার্ক পরীক্ষা করে আবার চেষ্টা করুন।',
    operationNotAllowed: 'Firebase কনসোলে এই লগইন পদ্ধতিটি (Google / Email) এখনো চালু করা হয়নি।',
    unauthorizedDomain: 'এই ডোমেইনটি Firebase Authentication Authorized Domains তালিকায় যুক্ত নেই।',
    generic: 'লগইন করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।',
  },
};

const enDict: TranslationDict = {
  appName: 'Orbital Wealth Vault',
  pageTitle: 'Orbital Wealth Vault — Free Salary, Expense & 4-Vault Budget Tracker',
  languageLabel: 'Language',
  selectLanguageAria: 'Select application language',
  close: 'Close',
  cancel: 'Cancel',
  save: 'Save',
  deleteLabel: 'Delete',
  optional: 'Optional',

  auth: {
    heroTitle: 'Your salary, 4 vaults, and daily expenses — synced in real time',
    heroSubtitle: 'Sign in once to keep your entire monthly budget synced across mobile and desktop.',
    guestDemoBtn: '👀 View Demo as Guest',
    guestDemoHint: 'Explore the complete interactive dashboard with one click, no login required',
    moreDetailsShow: 'More Details',
    moreDetailsHide: 'Hide Details',
    featureCloudSync: 'Log in from any phone or computer to load all your vaults instantly',
    featureFirebaseSecurity: 'Your personal account is secured by Firebase Cloud Auth & Firestore',
    featureAISmartReport: 'AI Smart Monthly Report, savings goal tracker, loans & CSV/JSON backups',
    cardTitle: 'Orbital Wealth Vault — Cloud Login',
    cardSubtitle: 'Sign in or create a new account to enable secure real-time cloud sync',
    googleBtn: 'Continue with Google (1-Click)',
    googleLoading: 'Connecting to Google...',
    orEmailDivider: 'or continue with email',
    tabsAria: 'Email login or registration',
    loginTab: 'Login',
    registerTab: 'Register',
    nameLabel: 'Your Name (Optional)',
    namePlaceholder: 'e.g. Alex Rahman',
    emailLabel: 'Email Address',
    emailPlaceholder: 'name@example.com',
    passwordLabel: 'Password',
    passwordPlaceholderLogin: 'Enter your password',
    passwordPlaceholderRegister: 'At least 6 characters',
    showPasswordAria: 'Show password',
    hidePasswordAria: 'Hide password',
    confirmPasswordLabel: 'Confirm Password',
    confirmPasswordPlaceholder: 'Re-enter password',
    forgotPasswordBtn: 'Forgot password?',
    sendingReset: 'Sending...',
    loginSubmit: 'Sign In',
    loggingIn: 'Signing in...',
    registerSubmit: 'Create Account',
    creatingAccount: 'Creating account...',
    footerSecurityNote: 'All your budgets and savings are stored privately in real time inside your cloud account.',
    errInvalidEmail: 'Please enter a valid email address.',
    errWeakPassword: 'Password must be at least 6 characters long.',
    errPasswordMismatch: 'Passwords do not match. Please verify.',
    errMissingPassword: 'Please enter your password.',
    errResetNeedEmail: 'Enter your email address above first to receive a password reset link.',
    resetEmailSent: 'Password reset link sent to {email}. Check your inbox or spam folder.',
  },

  loadingCloudData: 'Loading cloud data...',
  offlineBanner: 'Offline mode active — your records are safely saved on this device',
  guestBannerText: 'Guest Demo Mode — sign in anytime to sync across all devices',
  guestBannerLoginBtn: 'Sign In to Cloud',
  pace: {
    negativeVault: '⚠ Alert: One or more vaults exceeded allocated balance',
    highSpendPct: '⚡ Caution: {pct}% of total budget spent',
    vaultReady: '✔ Vaults Ready: Set up this month’s income',
    safeTrack: '✔ Safe Pace: All 4 vaults are on track',
  },
  alerts: {
    title: 'Smart Budget Alerts',
    updatesCount: '{count} updates',
    overVault: '⚠ Spending exceeded allocation in a vault — adjust balances.',
    allSafe: '🔔 All 4 vaults are within safe limits',
    overtimeAdded: '💡 Added {amount} from off-day / extra income this month',
    goalReachedPct: '🎯 {pct}% ({amount}) of your savings goal achieved',
  },

  nav: {
    openMenuAria: 'Open navigation menu',
    closeMenuAria: 'Close menu',
    sidebarAria: 'Sidebar navigation',
    dashboard: 'Dashboard',
    incomeSetup: 'Income Setup',
    dailyExpense: 'Daily Expense',
    loans: '🤝 Loans & Dues',
    history: 'Transactions',
    aiReport: '✨ AI Smart Report',
    aiReportShort: 'Report',
    installApp: '📲 Install App',
    settings: 'Reset / Settings',
    cloudLogin: 'Cloud Sign In',
    logout: 'Sign Out',
    backupBtn: 'Backup',
    backupMenuAria: 'Data backup and restore menu',
    saveJsonBackup: 'Save JSON Backup',
    restoreJsonBackup: 'Restore Backup (.json)',
    csvDownload: 'Download CSV',
    soundMuteAria: 'Mute sound effects',
    soundUnmuteAria: 'Enable sound effects',
    soundOnTitle: 'Sound enabled (click to mute)',
    soundOffTitle: 'Sound muted (click to enable)',
    privacyShowAria: 'Show amounts',
    privacyHideAria: 'Hide amounts',
    privacyOnTitle: 'Privacy mode is on',
    privacyOffTitle: 'Enable privacy mode',
    notifAria: 'View budget alerts',
    profileTitleSuffix: 'Profile & avatar settings',
  },

  vaults: {
    homeName: 'Home / Rent',
    homeShort: 'Home',
    officeFoodName: 'Office / Food',
    officeFoodShort: 'Food',
    savingsName: 'Main Savings',
    savingsShort: 'Savings',
    personalName: 'Personal Allowance',
    personalShort: 'Personal',
    genericVault: 'Vault',
    order1: '1.',
    order2: '2.',
    order3: '3.',
    order4: '4.',
    editVaultAria: 'Edit {name}',
    editVaultTitle: 'Edit vault name and quick buttons',
    quickExpenseTitle: 'Subtract {amount} expense from {name}',
    transferToHomeTitle: 'Move {amount} from {from} to {to}',
    transferToSavingsTitle: 'Move {amount} from {from} to {to}',
    remainingPctSavings: '{pct}% of remaining saved',
    remainingPctOther: '{pct}% of remaining for {name}',
    orbitalAria: 'Orbital salary flow',
    totalMonthlyIncome: 'Total Monthly Income',
    basicAndOvertime: 'Base {basic} + Extra {overtime}',
    basicAndOvertimeMasked: 'Base ••••• + Extra ••••',
    clickToChange: 'Click to edit',
    openIncomeSetupTitle: 'Open monthly income setup',
  },

  savingsTank: {
    title: 'Savings Goal',
    subtitle: 'Accumulated progress in {name}',
    ariaProgress: '{pct} percent of savings goal reached',
    targetLabel: 'Target:',
    savedLabel: 'Saved:',
    goalReachedCongrats: 'Congratulations! You reached your savings goal.',
    remainingNeeded: 'Remaining to reach goal:',
  },

  quickExpense: {
    title: 'Add Daily Expense',
    subtitle: 'Pick any vault and deduct an expense instantly',
    selectVaultLabel: 'Select Vault',
    amountLabel: 'Amount (৳)',
    amountPlaceholder: 'e.g. 150',
    noteLabel: 'Note (e.g. Lunch, Home transfer)',
    notePlaceholder: 'Write a short note...',
    defaultNote: 'Daily expense',
    submitBtn: 'Deduct from Vault',
    errInvalidAmount: 'Please enter an amount greater than 0.',
  },

  transactions: {
    recentTitle: 'Recent Transactions',
    recentSubtitle: 'Deleting an expense refunds the amount back to its vault',
    viewAll: 'View All',
    emptyTitle: 'No transactions yet',
    emptySubtitle: 'Use the expense form or quick vault buttons to record your first entry.',
    monthlyIncomeLabel: 'Monthly Income Allocation',
    deleteAndRefundTitle: 'Delete and refund vault',
    fullTitle: 'Transaction History',
    fullSubtitle: 'Search by month or vault, or delete entries to refund vaults',
    filterAll: 'All',
    filterExpense: 'Expense',
    filterTransfer: 'Transfer',
    filterSalary: 'Income',
    searchPlaceholder: 'Search description...',
    searchAria: 'Search transactions',
    monthFilterAria: 'Filter by month and year',
    allMonths: 'All Months & Years',
    vaultFilterAria: 'Filter by vault',
    allVaults: 'All Vaults',
    allVaultsSalary: 'All Vaults (Income)',
    totalFound: 'Found: {count} transactions',
    totalExpenseInList: 'Total Expense in List:',
    noneFound: 'No matching transactions found.',
    colDate: 'Date',
    colVault: 'Vault',
    colNote: 'Description / Note',
    colAmount: 'Amount (৳)',
    colAction: 'Action',
    csvHeaders: ['Date', 'Type', 'Vault', 'Description / Note', 'Amount (BDT)'],
  },

  loans: {
    summaryTitle: 'Loans & Dues Tracker',
    summaryActiveCount: '{count} active records (separate from 4 salary vaults)',
    summaryEmptyHint: 'Track money lent or borrowed separately from your main vaults',
    totalReceivable: 'Receivable',
    totalPayable: 'Payable',
    viewLoansBtn: 'Manage Loans',
    cardReceivableTitle: 'Total Receivable (Owed to You)',
    cardPayableTitle: 'Total Payable (You Owe)',
    cardNetTitle: 'Net Loan Balance',
    formTitle: 'Add Loan or Due',
    formSubtitle: 'Kept separate from your 4 monthly salary vaults',
    typeReceivable: 'Receivable (Lent)',
    typePayable: 'Payable (Borrowed)',
    personLabel: 'Person Name',
    personPlaceholder: 'e.g. Karim, Colleague Rakib',
    amountLabel: 'Amount (৳)',
    amountPlaceholder: 'e.g. 1000',
    dateLabel: 'Date',
    noteLabel: 'Note (Optional)',
    notePlaceholder: 'e.g. Shared lunch or emergency loan',
    submitBtn: 'Add Record',
    errNoPerson: 'Please enter the person’s name.',
    errInvalidAmount: 'Please enter an amount greater than 0.',
    listTitle: 'Loans & Dues List',
    listSubtitle: 'When a receivable is repaid, add it directly to Savings or Personal vault',
    listEmpty: 'No loans or dues recorded yet.',
    badgeReceivable: 'Receivable',
    badgePayable: 'Payable',
    badgeSettled: '✔ Settled',
    markSettledBtn: '✔ Mark Settled',
    settleModalTitle: 'Which vault should receive this repayment?',
    settleModalDesc: 'Choose where to credit {amount} received from {name}:',
    settleAddToVault: 'Add to {vault}',
    settleMarkOnly: 'Mark as settled only (do not add to vault)',
  },

  incomeModal: {
    title: 'Income Setup & Monthly Split',
    subtitle: 'Set base salary, overtime duty, and fixed allocations across 4 vaults',
    basicLabel: 'Base Salary (৳)',
    offDayTitle: 'Off-Day / Overtime Duty',
    offDayFormula: '{days} days × {rate} = {total}',
    offDaysLabel: 'Off-Days Count',
    offRateLabel: 'Daily Rate (৳)',
    totalMonthlyIncome: 'Total Monthly Income',
    savingsRateLabel: 'Savings Ratio % (Remaining {remaining})',
    errOverFixed: 'Fixed allocations exceed your total monthly income.',
    updateCurrentBtn: 'Update Current Month',
    addNewMonthBtn: 'Add New Month',
  },

  vaultEdit: {
    title: '{order} Customize Vault',
    subtitle: 'Rename this vault and configure one-tap expense shortcuts',
    nameLabel: 'Vault Name',
    namePlaceholder: 'e.g. Groceries, Fuel',
    quickButtonsLabel: 'Quick Expense Buttons (1-Click)',
    countOfFour: '{count} / 4',
    newAmountPlaceholder: 'New amount (e.g. 150)',
    addBtn: 'Add',
    errInvalidAmount: 'Enter an amount greater than 0.',
    errMaxFour: 'Maximum of 4 quick buttons allowed.',
    errNoName: 'Please enter a vault name.',
  },

  aiReport: {
    title: 'AI Smart Monthly Report & Insights',
    subtitle: 'Instant breakdown of your 4 vaults and daily spending pace',
    healthOver: 'Alert: Spending exceeded budget in one or more vaults',
    healthStrong: 'Great financial discipline! Your savings rate is strong.',
    healthStable: 'Budget is stable — keeping daily spend steady will boost savings.',
    summarySentence: 'Out of {allocated} allocated this month, you have spent {spent} so far with {remaining} remaining.',
    cardSavingsRateTitle: 'Savings Rate of Income',
    cardGoalProgress: '{pct}% of goal reached',
    cardDailyFoodTitle: 'Daily {name} Limit ({days}d left)',
    cardDailyFoodSub: 'Safe daily food allowance',
    cardDailyPersonalTitle: 'Daily {name} Limit',
    cardDailyPersonalSub: 'Safe daily personal allowance',
    adviceTitle: 'Smart Financial Insights & Month-End Forecast',
    adviceProjected: 'At your current pace, projected end-of-month savings is around {amount}.',
    adviceDailyLimits: 'Staying within {foodDaily}/day for {food} and {personalDaily}/day for {personal} will finish the month comfortably.',
    adviceLoans: 'You have {receivable} receivable and {payable} payable — collected receivables can be credited straight into {savings}.',
    understoodBtn: 'Got It, Thanks',
  },

  profile: {
    title: 'Profile & Cloud Account',
    guestSubtitle: 'Guest Demo Mode (Local Browser)',
    cloudActiveSubtitle: 'Cloud Sync Active',
    uploadPhoto: 'Upload Photo',
    processingPhoto: 'Processing...',
    removePhoto: 'Remove',
    nameLabel: 'Display Name',
    namePlaceholder: 'Enter your name',
    defaultAccountName: 'My Account',
    errInvalidImage: 'Please select a valid image file (JPG, PNG, or WebP).',
    errProcessImage: 'Could not process the selected image.',
    errCanvasUnsupported: 'Image compression is not supported in this browser.',
  },

  pinLock: {
    subtitle: 'Welcome {name} — enter 4-digit PIN to unlock',
    errWrongPin: 'Incorrect PIN, please try again.',
    clearBtn: 'Clear',
    backspaceAria: 'Delete digit',
  },

  resetModal: {
    title: 'Reset all balances?',
    description: 'This clears your 4 vault balances, monthly income, and transaction history. Consider exporting a CSV or JSON backup first.',
    confirmBtn: 'Yes, Reset All',
  },

  iosInstall: {
    title: '📲 Install App on iPhone',
    step1: '1. Tap the Share icon at the bottom of Safari.',
    step2: '2. Select "Add to Home Screen" from the menu.',
    step3: '3. Tap Add in the top corner to install.',
  },

  settings: {
    transferTitle: 'Vault Balance Transfer',
    transferSubtitle: 'Move funds smoothly between any two vaults',
    fromLabel: 'From Vault',
    toLabel: 'To Vault',
    amountLabel: 'Amount (৳)',
    amountPlaceholder: 'e.g. 1000',
    noteLabel: 'Reason / Note',
    notePlaceholder: 'e.g. Rebalance',
    transferBtn: 'Transfer Balance',
    errSameVault: 'Cannot transfer to the same vault.',
    errInvalidAmount: 'Enter an amount greater than 0.',
    errInsufficientBalance: 'Insufficient balance in "{vault}" (available: {balance}).',
    goalBackupTitle: 'Savings Goal & Data Backup',
    goalBackupSubtitle: 'Adjust your custom savings target and export JSON backups',
    goalLabel: 'Savings Target (৳)',
    exportJsonBtn: 'Export Backup (.json)',
    importJsonBtn: 'Import Backup',
    reopenWizardBtn: 'Setup / Template Wizard',
    resetAllBtn: 'Reset All Data',
    pinSectionTitle: 'Privacy & 4-Digit PIN Lock',
    pinSectionSubtitle: 'Protect your financial dashboard with an app lock PIN',
    pinEnabledBadge: 'PIN Lock Active',
    pinEnableBtn: 'Enable PIN Lock',
    lockNowBtn: 'Lock Now',
    pinChangeLabel: 'New 4-Digit PIN (to update)',
    pinSetLabel: 'Set 4-Digit PIN Code',
    pinPlaceholder: 'e.g. 1234',
    pinUpdateBtn: 'Update & Enable PIN',
    pinSaveBtn: 'Save PIN',
    pinClearBtn: 'Remove PIN',
    errPinFourDigits: 'Please enter a valid 4-digit PIN (0-9).',
    errPinNeedSetFirst: 'Set and save a 4-digit PIN below before enabling.',
  },

  onboarding: {
    title: 'Welcome to Orbital Wealth Vault',
    subtitle: 'Personalize your income, 4 custom vaults, and monthly budget goals',
    backToAuth: 'Back to Sign In',
    restoreBackup: 'Restore Backup (.json)',
    templatesPrompt: 'Pick a quick template to start in 1 click (or enter custom numbers below):',
    tplEmployee: '💼 Salaried (14,000 + 2,800 ৳)',
    tplCorporate: '🏢 Corporate (30,000 ৳)',
    tplStudent: '🎓 Student / Personal (10,000 ৳)',
    photoOptional: 'Photo (Optional)',
    yourNameLabel: 'Your Name',
    yourNamePlaceholder: 'e.g. Alex Rahman',
    basicSalaryLabel: 'Monthly Base Salary (৳)',
    basicPlaceholder: 'e.g. 20000',
    extraIncomeLabel: 'Extra / Overtime Income (৳)',
    totalIncomeLabel: 'Total Monthly Income',
    vaultsSectionTitle: 'Customize Your 4 Vault Names & Allocations',
    vault1Badge: '1st Vault (Fixed)',
    vault2Badge: '2nd Vault (Daily / Food)',
    vault3Badge: '3rd Vault ({pct}%)',
    vault4Badge: '4th Vault ({pct}%)',
    allocationPlaceholder1: 'Amount (৳) e.g. 9500',
    allocationPlaceholder2: 'Amount (৳) e.g. 3000',
    remainingSplitLabel: 'Remaining Split ({amount})',
    errNoIncome: 'Please enter your monthly income or choose a template above.',
    errOverFixed: 'The first two vaults exceed your total monthly income.',
    submitBtn: 'Create My Vaults',
  },

  footer: {
    whatsappCta: '💼 Want a custom web app for your business or shop? Contact Us',
    aboutBtn: 'About Us',
    privacyBtn: 'Privacy Policy',
    termsBtn: 'Terms & Conditions',
    openSourceBadge: '🔓 Open & Independent Platform • Your records stay secure in Firebase Cloud & on your device',
    licenseLabel: 'MIT Open-Source License',
    tagline: 'Orbital Wealth Vault — Open personal finance management for everyone',
    modalUpdated: 'Orbital Wealth Vault • Last Updated: November 2026',
    aboutTitle: 'About Us',
    privacyTitle: 'Privacy Policy',
    termsTitle: 'Terms & Conditions',
    whatsappShort: 'Contact (WhatsApp)',
    aboutP1: 'Orbital Wealth Vault is a free, modern personal finance and monthly salary tracking web application built for salaried professionals, freelancers, and students. It organizes monthly income into four clear vaults (Home/Rent, Food, Main Savings, and Personal) alongside daily expenses, savings goals, and loan tracking.',
    aboutP2: 'Sign in with Google or Email for real-time cloud sync across mobile and desktop devices, or explore instantly in Guest Demo Mode. For custom business apps or inquiries, reach us on WhatsApp (+880 1791-951375).',
    privacyP1Title: '1. Firebase Authentication & Data Security:',
    privacyP1Body: 'When you sign in via Google or Email/Password, authentication is managed securely by Google Firebase Authentication. Your budget vaults, income setup, transactions, loan records, and compressed profile image are stored over encrypted HTTPS strictly inside your personal Firestore document (users/{uid}). We never sell or share your personal financial data.',
    privacyP2Title: '2. Guest Demo Mode & Local Storage:',
    privacyP2Body: 'If you use Guest Demo Mode without signing in, all data stays strictly inside your browser localStorage and is never sent to servers.',
    privacyP3Title: '3. Google AdSense & Cookies:',
    privacyP3Body: 'We use Google AdSense to display advertisements. Google and third-party vendors may use cookies to serve relevant ads based on prior visits to this or other websites. You can opt out of personalized ads anytime in Google Ads Settings.',
    termsP1Title: '1. Informational Personal Finance Tool:',
    termsP1Body: 'Orbital Wealth Vault is a personal budgeting and expense-tracking utility. Automated monthly reports and insights are for informational convenience only and do not constitute certified financial, tax, or investment advice.',
    termsP2Title: '2. User Responsibility & Backups:',
    termsP2Body: 'You are responsible for safeguarding your login credentials, optional 4-digit PIN, and keeping periodic JSON or CSV backups. Provided under the MIT Open-Source License on an "as-is" basis.',
    termsP3Title: '3. Policy Updates:',
    termsP3Body: 'We may update these terms or the privacy policy as needed. Continued use of the service indicates acceptance of the updated terms.',
  },

  toasts: {
    privacyOn: 'Privacy mode enabled: balances are hidden.',
    privacyOff: 'Balances are now visible.',
    soundOn: 'Sound effects enabled.',
    soundOff: 'Sound effects muted.',
    pwaInstalled: 'Orbital Wealth Vault has been installed!',
    profileUpdated: 'Profile updated successfully.',
    salaryUpdated: 'Current month updated to {amount}.',
    salaryNewMonthAdded: 'Added {amount} for the new month across 4 vaults.',
    expenseAdded: 'Deducted {amount} from {vault}.',
    vaultSaved: 'Saved settings for "{name}".',
    welcomeOnboarding: 'Welcome {name}! Your 4 custom vaults are ready.',
    transferDone: 'Transferred {amount} from {from} to {to}.',
    transferInsufficient: 'Insufficient balance in "{vault}" to transfer {amount}.',
    expenseDeleted: 'Expense deleted and {amount} refunded to "{vault}".',
    transferDeleted: 'Vault transfer reversed.',
    salaryDeleted: 'Income entry deleted.',
    loanAddedReceivable: 'Added {amount} receivable with {person}.',
    loanAddedPayable: 'Added {amount} payable with {person}.',
    loanSettledVault: 'Credited {amount} from {person} to "{vault}"!',
    loanSettledOnly: 'Marked {person} record as settled.',
    loanDeleted: 'Loan record deleted.',
    resetDone: 'All vault balances and lists have been reset.',
    guestWelcome: 'Welcome to Guest Demo Mode! Sign in anytime to save to the cloud.',
    logoutDone: 'Signed out successfully.',
    logoutError: 'Failed to sign out. Please try again.',
    csvEmpty: 'No transactions available to export yet.',
    csvStarted: 'CSV download started.',
    jsonStarted: 'Full JSON backup download started.',
    jsonInvalid: 'Sorry, that is not a valid JSON backup file.',
    jsonRestored: 'Restored all vaults and records from backup.',
    fileReadError: 'Failed to read the selected file.',
    pinSavedEnabled: '4-digit PIN lock saved and enabled.',
    pinPaused: 'PIN lock paused.',
    pinEnabled: '4-digit PIN lock enabled.',
    pinCleared: 'PIN code removed.',
  },

  firebaseErrors: {
    apiKeyNotValid: 'Firebase Authentication API key is not active yet (Identity Toolkit API permission needed).',
    popupClosed: 'Google sign-in popup was closed. Please try again.',
    popupBlocked: 'Popup was blocked by your browser. Allow popups and try again.',
    invalidEmail: 'Invalid email address.',
    userDisabled: 'This account has been temporarily disabled.',
    userNotFound: 'No account found with this email. Please register first.',
    wrongPassword: 'Incorrect email or password.',
    emailInUse: 'An account already exists with this email. Please sign in.',
    weakPassword: 'Password must be at least 6 characters.',
    tooManyRequests: 'Too many attempts. Please wait a moment and try again.',
    networkFailed: 'Network connection failed. Check your internet and try again.',
    operationNotAllowed: 'This sign-in method is not enabled in Firebase Console yet.',
    unauthorizedDomain: 'This domain is not in Firebase Authorized Domains.',
    generic: 'Authentication failed. Please try again.',
  },
};

function makeDict(overrides: PartialTranslationOverrides): TranslationDict {
  return {
    ...enDict,
    ...overrides,
    auth: {...enDict.auth, ...overrides.auth},
    pace: {...enDict.pace, ...overrides.pace},
    alerts: {...enDict.alerts, ...overrides.alerts},
    nav: {...enDict.nav, ...overrides.nav},
    vaults: {...enDict.vaults, ...overrides.vaults},
    savingsTank: {...enDict.savingsTank, ...overrides.savingsTank},
    quickExpense: {...enDict.quickExpense, ...overrides.quickExpense},
    transactions: {...enDict.transactions, ...overrides.transactions},
    loans: {...enDict.loans, ...overrides.loans},
    incomeModal: {...enDict.incomeModal, ...overrides.incomeModal},
    vaultEdit: {...enDict.vaultEdit, ...overrides.vaultEdit},
    aiReport: {...enDict.aiReport, ...overrides.aiReport},
    profile: {...enDict.profile, ...overrides.profile},
    pinLock: {...enDict.pinLock, ...overrides.pinLock},
    resetModal: {...enDict.resetModal, ...overrides.resetModal},
    iosInstall: {...enDict.iosInstall, ...overrides.iosInstall},
    settings: {...enDict.settings, ...overrides.settings},
    onboarding: {...enDict.onboarding, ...overrides.onboarding},
    footer: {...enDict.footer, ...overrides.footer},
    toasts: {...enDict.toasts, ...overrides.toasts},
    firebaseErrors: {...enDict.firebaseErrors, ...overrides.firebaseErrors},
  };
}

interface PartialTranslationOverrides {
  appName?: string;
  pageTitle?: string;
  languageLabel?: string;
  selectLanguageAria?: string;
  close?: string;
  cancel?: string;
  save?: string;
  deleteLabel?: string;
  optional?: string;
  auth?: Partial<TranslationDict['auth']>;
  loadingCloudData?: string;
  offlineBanner?: string;
  guestBannerText?: string;
  guestBannerLoginBtn?: string;
  pace?: Partial<TranslationDict['pace']>;
  alerts?: Partial<TranslationDict['alerts']>;
  nav?: Partial<TranslationDict['nav']>;
  vaults?: Partial<TranslationDict['vaults']>;
  savingsTank?: Partial<TranslationDict['savingsTank']>;
  quickExpense?: Partial<TranslationDict['quickExpense']>;
  transactions?: Partial<TranslationDict['transactions']>;
  loans?: Partial<TranslationDict['loans']>;
  incomeModal?: Partial<TranslationDict['incomeModal']>;
  vaultEdit?: Partial<TranslationDict['vaultEdit']>;
  aiReport?: Partial<TranslationDict['aiReport']>;
  profile?: Partial<TranslationDict['profile']>;
  pinLock?: Partial<TranslationDict['pinLock']>;
  resetModal?: Partial<TranslationDict['resetModal']>;
  iosInstall?: Partial<TranslationDict['iosInstall']>;
  settings?: Partial<TranslationDict['settings']>;
  onboarding?: Partial<TranslationDict['onboarding']>;
  footer?: Partial<TranslationDict['footer']>;
  toasts?: Partial<TranslationDict['toasts']>;
  firebaseErrors?: Partial<TranslationDict['firebaseErrors']>;
}

const arDict = makeDict({
  appName: 'خزنة الثروة المدارية',
  pageTitle: 'خزنة الثروة المدارية — إدارة الميزانية والادخار',
  languageLabel: 'اللغة',
  selectLanguageAria: 'اختر لغة التطبيق',
  close: 'إغلاق',
  cancel: 'إلغاء',
  save: 'حفظ',
  deleteLabel: 'حذف',
  optional: 'اختياري',
  auth: {
    heroTitle: 'راتبك، ٤ خزائن ومصاريفك اليومية — بمزامنة سحابية فورية',
    heroSubtitle: 'سجّل دخولك مرة واحدة لتبقى ميزانيتك متزامنة تلقائياً على الهاتف والكمبيوتر.',
    guestDemoBtn: '👀 جرّب العرض التجريبي كضيف',
    guestDemoHint: 'استكشف لوحة التحكم الكاملة بنقرة واحدة بدون تسجيل دخول',
    moreDetailsShow: 'مزيد من التفاصيل',
    moreDetailsHide: 'إخفاء التفاصيل',
    featureCloudSync: 'سجّل الدخول من أي هاتف أو جهاز كمبيوتر لتحميل جميع خزائنك فوراً',
    featureFirebaseSecurity: 'حسابك محمي عبر Firebase Cloud Auth و Firestore',
    featureAISmartReport: 'تقرير ذكي شهري، تتبع هدف الادخار، الديون ونسخ CSV/JSON',
    cardTitle: 'خزنة الثروة المدارية — الدخول السحابي',
    cardSubtitle: 'سجّل الدخول أو أنشئ حساباً جديداً لبدء المزامنة السحابية الآمنة',
    googleBtn: 'تسجيل الدخول بنقرة واحدة عبر Google',
    googleLoading: 'جارٍ الاتصال بـ Google...',
    orEmailDivider: 'أو استخدم البريد الإلكتروني',
    loginTab: 'تسجيل الدخول',
    registerTab: 'حساب جديد',
    nameLabel: 'الاسم (اختياري)',
    namePlaceholder: 'مثال: أحمد علي',
    emailLabel: 'البريد الإلكتروني',
    passwordLabel: 'كلمة المرور',
    passwordPlaceholderLogin: 'أدخل كلمة المرور',
    passwordPlaceholderRegister: '٦ أحرف على الأقل',
    confirmPasswordLabel: 'تأكيد كلمة المرور',
    confirmPasswordPlaceholder: 'أعد كتابة كلمة المرور',
    forgotPasswordBtn: 'نسيت كلمة المرور؟',
    loginSubmit: 'دخول',
    registerSubmit: 'إنشاء حساب',
    footerSecurityNote: 'جميع بيانات ميزانيتك ومدخراتك محفوظة بشكل خاص في حسابك السحابي.',
  },
  loadingCloudData: 'جارٍ تحميل البيانات السحابية...',
  offlineBanner: 'وضع عدم الاتصال — جميع بياناتك محفوظة بأمان على هذا الجهاز',
  guestBannerText: 'وضع الضيف التجريبي — سجّل الدخول للمزامنة عبر جميع الأجهزة',
  guestBannerLoginBtn: 'تسجيل الدخول السحابي',
  pace: {
    negativeVault: '⚠ تنبيه: تجاوزت المصاريف رصيد إحدى الخزائن',
    highSpendPct: '⚡ تنبيه: تم إنفاق {pct}% من إجمالي الميزانية',
    vaultReady: '✔ الخزائن جاهزة: قم بإعداد دخل هذا الشهر',
    safeTrack: '✔ مسار آمن: جميع الخزائن الأربعة في وضع آمن',
  },
  nav: {
    dashboard: 'لوحة التحكم',
    incomeSetup: 'إعداد الدخل',
    dailyExpense: 'مصروف يومي',
    loans: '🤝 الديون والمستحقات',
    history: 'سجل المعاملات',
    aiReport: '✨ التقرير الذكي AI',
    aiReportShort: 'التقرير',
    installApp: '📲 تثبيت التطبيق',
    settings: 'الإعدادات / إعادة الضبط',
    cloudLogin: 'تسجيل الدخول السحابي',
    logout: 'تسجيل الخروج',
    backupBtn: 'نسخ احتياطي',
    csvDownload: 'تحميل CSV',
  },
  vaults: {
    homeName: 'المنزل / الإيجار',
    homeShort: 'المنزل',
    officeFoodName: 'العمل / الطعام',
    officeFoodShort: 'الطعام',
    savingsName: 'المدخرات الرئيسية',
    savingsShort: 'الادخار',
    personalName: 'المصروف الشخصي',
    personalShort: 'شخصي',
    totalMonthlyIncome: 'إجمالي الدخل الشهري',
    clickToChange: 'انقر للتعديل',
  },
  savingsTank: {
    title: 'هدف الادخار',
    subtitle: 'تقدم الادخار في {name}',
    targetLabel: 'الهدف:',
    savedLabel: 'المدخر:',
    goalReachedCongrats: 'تهانينا! لقد حققت هدف الادخار الخاص بك.',
    remainingNeeded: 'المتبقي للوصول إلى الهدف:',
  },
  quickExpense: {
    title: 'إضافة مصروف يومي',
    subtitle: 'اختر أي خزنة واخصم المصروف فوراً',
    selectVaultLabel: 'اختر الخزنة',
    amountLabel: 'المبلغ (৳)',
    noteLabel: 'ملاحظة',
    submitBtn: 'خصم من الخزنة',
  },
  transactions: {
    recentTitle: 'أحدث المعاملات',
    viewAll: 'عرض الكل',
    emptyTitle: 'لا توجد معاملات بعد',
    fullTitle: 'سجل المعاملات',
    filterAll: 'الكل',
    filterExpense: 'مصروف',
    filterTransfer: 'تحويل',
    filterSalary: 'دخل',
  },
  footer: {
    whatsappCta: '💼 هل تريد تطبيق ويب مخصص لمتجرك أو عملك؟ تواصل معنا',
    aboutBtn: 'من نحن',
    privacyBtn: 'سياسة الخصوصية',
    termsBtn: 'الشروط والأحكام',
  },
});

const hiDict = makeDict({
  appName: 'ऑर्बिटल वेल्थ वॉल्ट',
  pageTitle: 'ऑर्बिटल वेल्थ वॉल्ट — व्यक्तिगत बजट और बचत प्रबंधक',
  languageLabel: 'भाषा',
  selectLanguageAria: 'ऐप की भाषा चुनें',
  close: 'बंद करें',
  cancel: 'रद्द करें',
  save: 'सहेजें',
  deleteLabel: 'हटाएं',
  optional: 'वैकल्पिक',
  auth: {
    heroTitle: 'आपकी सैलरी, 4 वॉल्ट और दैनिक खर्च — अब रीयल-टाइम क्लाउड सिंक में',
    heroSubtitle: 'एक बार लॉगिन करें और मोबाइल व कंप्यूटर पर अपना पूरा बजट ऑटोमैटिक सिंक रखें।',
    guestDemoBtn: '👀 गेस्ट के रूप में डेमो देखें',
    guestDemoHint: 'बिना लॉगिन किए एक क्लिक में पूरा डैशबोर्ड देखें',
    moreDetailsShow: 'अधिक विवरण',
    moreDetailsHide: 'विवरण छुपाएं',
    featureCloudSync: 'किसी भी फोन या कंप्यूटर से लॉगिन करें और तुरंत अपने सभी वॉल्ट लोड करें',
    featureFirebaseSecurity: 'आपका खाता Firebase Cloud Auth और Firestore से सुरक्षित है',
    featureAISmartReport: 'AI स्मार्ट मासिक रिपोर्ट, बचत लक्ष्य, उधार-लेनदेन और CSV/JSON बैकअप',
    cardTitle: 'ऑर्बिटल वेल्थ वॉल्ट — क्लाउड लॉगिन',
    cardSubtitle: 'सुरक्षित क्लाउड सिंक शुरू करने के लिए लॉगिन करें या नया खाता बनाएं',
    googleBtn: 'Google से 1-क्लिक में लॉगिन करें',
    googleLoading: 'Google से जुड़ रहा है...',
    orEmailDivider: 'या ईमेल का उपयोग करें',
    loginTab: 'लॉगिन',
    registerTab: 'नया खाता',
    nameLabel: 'आपका नाम (वैकल्पिक)',
    emailLabel: 'ईमेल पता',
    passwordLabel: 'पासवर्ड',
    confirmPasswordLabel: 'पासवर्ड की पुष्टि करें',
    forgotPasswordBtn: 'पासवर्ड भूल गए?',
    loginSubmit: 'लॉगिन करें',
    registerSubmit: 'खाता बनाएं',
    footerSecurityNote: 'आपका सारा बजट और बचत डेटा रीयल-टाइम में आपके क्लाउड खाते में सुरक्षित रहता है।',
  },
  loadingCloudData: 'क्लाउड डेटा लोड हो रहा है...',
  offlineBanner: 'ऑफ़लाइन मोड चालू — आपका डेटा इस डिवाइस पर सुरक्षित है',
  guestBannerText: 'गेस्ट डेमो मोड — सभी डिवाइस पर सिंक के लिए लॉगिन करें',
  guestBannerLoginBtn: 'क्लाउड में लॉगिन करें',
  pace: {
    negativeVault: '⚠ चेतावनी: किसी वॉल्ट में बजट से अधिक खर्च हुआ है',
    highSpendPct: '⚡ सतर्क: कुल बजट का {pct}% खर्च हो चुका है',
    vaultReady: '✔ वॉल्ट तैयार: इस महीने की आय सेट करें',
    safeTrack: '✔ सुरक्षित गति: सभी 4 वॉल्ट सुरक्षित हैं',
  },
  nav: {
    dashboard: 'डैशबोर्ड',
    incomeSetup: 'आय सेटअप',
    dailyExpense: 'दैनिक खर्च',
    loans: '🤝 उधार / लेन-देन',
    history: 'लेन-देन सूची',
    aiReport: '✨ AI स्मार्ट रिपोर्ट',
    aiReportShort: 'रिपोर्ट',
    installApp: '📲 ऐप इंस्टॉल करें',
    settings: 'रीसेट / सेटिंग्स',
    cloudLogin: 'क्लाउड लॉगिन',
    logout: 'लॉगआउट',
    backupBtn: 'बैकअप',
    csvDownload: 'CSV डाउनलोड',
  },
  vaults: {
    homeName: 'घर / किराया',
    homeShort: 'घर',
    officeFoodName: 'ऑफिस / भोजन',
    officeFoodShort: 'भोजन',
    savingsName: 'मुख्य बचत',
    savingsShort: 'बचत',
    personalName: 'व्यक्तिगत खर्च',
    personalShort: 'व्यक्तिगत',
    totalMonthlyIncome: 'कुल मासिक आय',
    clickToChange: 'बदलने के लिए क्लिक करें',
  },
  savingsTank: {
    title: 'बचत लक्ष्य',
    subtitle: '{name} में जमा प्रगति',
    targetLabel: 'लक्ष्य:',
    savedLabel: 'जमा:',
    goalReachedCongrats: 'बधाई हो! आपका बचत लक्ष्य पूरा हो गया है।',
    remainingNeeded: 'लक्ष्य तक पहुंचने के लिए शेष:',
  },
  quickExpense: {
    title: 'दैनिक खर्च जोड़ें',
    subtitle: 'कोई भी वॉल्ट चुनें और तुरंत खर्च घटाएं',
    selectVaultLabel: 'वॉल्ट चुनें',
    amountLabel: 'राशि (৳)',
    noteLabel: 'विवरण / नोट',
    submitBtn: 'वॉल्ट से घटाएं',
  },
  transactions: {
    recentTitle: 'हाल के लेन-देन',
    viewAll: 'सभी देखें',
    emptyTitle: 'अभी कोई लेन-देन नहीं है',
    fullTitle: 'लेन-देन का इतिहास',
    filterAll: 'सभी',
    filterExpense: 'खर्च',
    filterTransfer: 'ट्रांसफर',
    filterSalary: 'आय',
  },
  footer: {
    whatsappCta: '💼 अपने व्यवसाय या दुकान के लिए ऐसा वेब ऐप बनवाना चाहते हैं? संपर्क करें',
    aboutBtn: 'हमारे बारे में',
    privacyBtn: 'गोपनीयता नीति',
    termsBtn: 'नियम एवं शर्तें',
  },
});

const esDict = makeDict({
  appName: 'Orbital Wealth Vault',
  pageTitle: 'Orbital Wealth Vault — Presupuesto y Ahorro Personal',
  languageLabel: 'Idioma',
  selectLanguageAria: 'Seleccionar idioma',
  close: 'Cerrar',
  cancel: 'Cancelar',
  save: 'Guardar',
  deleteLabel: 'Eliminar',
  optional: 'Opcional',
  auth: {
    heroTitle: 'Tu salario, 4 bóvedas y gastos diarios — sincronizados en tiempo real',
    heroSubtitle: 'Inicia sesión una vez para mantener todo tu presupuesto sincronizado entre móvil y escritorio.',
    guestDemoBtn: '👀 Ver Demo como Invitado',
    guestDemoHint: 'Explora el panel completo con un clic, sin iniciar sesión',
    moreDetailsShow: 'Más detalles',
    moreDetailsHide: 'Ocultar detalles',
    featureCloudSync: 'Inicia sesión desde cualquier dispositivo para cargar tus bóvedas al instante',
    featureFirebaseSecurity: 'Tu cuenta personal está protegida con Firebase Cloud Auth y Firestore',
    featureAISmartReport: 'Informe mensual inteligente con IA, metas de ahorro, préstamos y respaldo CSV/JSON',
    cardTitle: 'Orbital Wealth Vault — Acceso en la Nube',
    cardSubtitle: 'Inicia sesión o crea una cuenta para activar la sincronización segura',
    googleBtn: 'Continuar con Google (1 clic)',
    googleLoading: 'Conectando con Google...',
    orEmailDivider: 'o usa tu correo',
    loginTab: 'Iniciar sesión',
    registerTab: 'Registrarse',
    nameLabel: 'Tu nombre (Opcional)',
    emailLabel: 'Correo electrónico',
    passwordLabel: 'Contraseña',
    confirmPasswordLabel: 'Confirmar contraseña',
    forgotPasswordBtn: '¿Olvidaste tu contraseña?',
    loginSubmit: 'Entrar',
    registerSubmit: 'Crear cuenta',
    footerSecurityNote: 'Todos tus presupuestos y ahorros se guardan en tiempo real de forma privada en tu cuenta.',
  },
  loadingCloudData: 'Cargando datos de la nube...',
  offlineBanner: 'Modo sin conexión — tus registros están guardados en este dispositivo',
  guestBannerText: 'Modo Demo — inicia sesión en cualquier momento para sincronizar en la nube',
  guestBannerLoginBtn: 'Iniciar sesión',
  pace: {
    negativeVault: '⚠ Alerta: una bóveda superó su saldo asignado',
    highSpendPct: '⚡ Precaución: {pct}% del presupuesto gastado',
    vaultReady: '✔ Bóvedas listas: configura los ingresos de este mes',
    safeTrack: '✔ Ritmo seguro: las 4 bóvedas están protegidas',
  },
  nav: {
    dashboard: 'Panel',
    incomeSetup: 'Configurar Ingresos',
    dailyExpense: 'Gasto Diario',
    loans: '🤝 Préstamos',
    history: 'Historial',
    aiReport: '✨ Informe IA',
    aiReportShort: 'Informe',
    installApp: '📲 Instalar App',
    settings: 'Ajustes / Reiniciar',
    cloudLogin: 'Acceso Nube',
    logout: 'Cerrar sesión',
    backupBtn: 'Respaldo',
    csvDownload: 'Descargar CSV',
  },
  vaults: {
    homeName: 'Hogar / Alquiler',
    homeShort: 'Hogar',
    officeFoodName: 'Comida / Oficina',
    officeFoodShort: 'Comida',
    savingsName: 'Ahorro Principal',
    savingsShort: 'Ahorro',
    personalName: 'Gastos Personales',
    personalShort: 'Personal',
    totalMonthlyIncome: 'Ingreso Mensual Total',
    clickToChange: 'Clic para editar',
  },
  savingsTank: {
    title: 'Meta de Ahorro',
    subtitle: 'Progreso acumulado en {name}',
    targetLabel: 'Meta:',
    savedLabel: 'Ahorrado:',
    goalReachedCongrats: '¡Felicidades! Alcanzaste tu meta de ahorro.',
    remainingNeeded: 'Falta para la meta:',
  },
  quickExpense: {
    title: 'Agregar Gasto Diario',
    subtitle: 'Elige una bóveda y descuenta un gasto al instante',
    selectVaultLabel: 'Seleccionar Bóveda',
    amountLabel: 'Monto (৳)',
    noteLabel: 'Nota',
    submitBtn: 'Descontar de Bóveda',
  },
  transactions: {
    recentTitle: 'Movimientos Recientes',
    viewAll: 'Ver todo',
    emptyTitle: 'Aún no hay movimientos',
    fullTitle: 'Historial de Movimientos',
    filterAll: 'Todos',
    filterExpense: 'Gasto',
    filterTransfer: 'Transferencia',
    filterSalary: 'Ingreso',
  },
  footer: {
    whatsappCta: '💼 ¿Quieres una app web para tu negocio o tienda? Contáctanos',
    aboutBtn: 'Sobre nosotros',
    privacyBtn: 'Privacidad',
    termsBtn: 'Términos y condiciones',
  },
});

const frDict = makeDict({
  appName: 'Orbital Wealth Vault',
  pageTitle: 'Orbital Wealth Vault — Budget Personnel & Épargne',
  languageLabel: 'Langue',
  selectLanguageAria: 'Choisir la langue',
  close: 'Fermer',
  cancel: 'Annuler',
  save: 'Enregistrer',
  deleteLabel: 'Supprimer',
  optional: 'Optionnel',
  auth: {
    heroTitle: 'Votre salaire, 4 coffres et dépenses quotidiennes — synchronisés en temps réel',
    heroSubtitle: 'Connectez-vous une fois pour synchroniser tout votre budget sur mobile et ordinateur.',
    guestDemoBtn: '👀 Voir la Démo (Invité)',
    guestDemoHint: 'Explorez le tableau de bord complet en un clic, sans inscription',
    moreDetailsShow: 'Plus de détails',
    moreDetailsHide: 'Masquer les détails',
    featureCloudSync: 'Connectez-vous depuis n’importe quel appareil pour charger vos coffres',
    featureFirebaseSecurity: 'Compte protégé par Firebase Cloud Auth & Firestore',
    featureAISmartReport: 'Rapport mensuel intelligent IA, objectif d’épargne, prêts et sauvegardes CSV/JSON',
    cardTitle: 'Orbital Wealth Vault — Connexion Cloud',
    cardSubtitle: 'Connectez-vous ou créez un compte pour activer la synchronisation sécurisée',
    googleBtn: 'Continuer avec Google (1 clic)',
    orEmailDivider: 'ou par e-mail',
    loginTab: 'Connexion',
    registerTab: 'Créer un compte',
    nameLabel: 'Votre nom (Optionnel)',
    emailLabel: 'Adresse e-mail',
    passwordLabel: 'Mot de passe',
    confirmPasswordLabel: 'Confirmer le mot de passe',
    forgotPasswordBtn: 'Mot de passe oublié ?',
    loginSubmit: 'Se connecter',
    registerSubmit: 'Créer un compte',
  },
  nav: {
    dashboard: 'Tableau de bord',
    incomeSetup: 'Revenus',
    dailyExpense: 'Dépense du jour',
    loans: '🤝 Prêts & Dettes',
    history: 'Transactions',
    aiReport: '✨ Rapport IA',
    aiReportShort: 'Rapport',
    installApp: '📲 Installer l’app',
    settings: 'Paramètres / Reset',
    cloudLogin: 'Connexion Cloud',
    logout: 'Déconnexion',
    backupBtn: 'Sauvegarde',
    csvDownload: 'Exporter CSV',
  },
  vaults: {
    homeName: 'Maison / Loyer',
    homeShort: 'Maison',
    officeFoodName: 'Repas / Bureau',
    officeFoodShort: 'Repas',
    savingsName: 'Épargne Principale',
    savingsShort: 'Épargne',
    personalName: 'Dépenses Perso',
    personalShort: 'Perso',
    totalMonthlyIncome: 'Revenu Mensuel Total',
    clickToChange: 'Cliquer pour modifier',
  },
  footer: {
    whatsappCta: '💼 Besoin d’une app web pour votre entreprise ? Contactez-nous',
    aboutBtn: 'À propos',
    privacyBtn: 'Confidentialité',
    termsBtn: 'Conditions',
  },
});

const deDict = makeDict({
  appName: 'Orbital Wealth Vault',
  pageTitle: 'Orbital Wealth Vault — Persönliches Budget & Sparen',
  languageLabel: 'Sprache',
  selectLanguageAria: 'Sprache auswählen',
  close: 'Schließen',
  cancel: 'Abbrechen',
  save: 'Speichern',
  deleteLabel: 'Löschen',
  optional: 'Optional',
  auth: {
    heroTitle: 'Ihr Gehalt, 4 Tresore & tägliche Ausgaben — in Echtzeit synchronisiert',
    heroSubtitle: 'Einmal anmelden, um Ihr gesamtes Budget auf Mobilgeräten und Desktop synchron zu halten.',
    guestDemoBtn: '👀 Demo als Gast ansehen',
    guestDemoHint: 'Vollständiges Dashboard mit einem Klick ohne Anmeldung testen',
    moreDetailsShow: 'Mehr Details',
    moreDetailsHide: 'Details ausblenden',
    featureCloudSync: 'Von jedem Telefon oder PC anmelden und Tresore sofort laden',
    featureFirebaseSecurity: 'Ihr Konto wird durch Firebase Cloud Auth & Firestore geschützt',
    featureAISmartReport: 'KI-Monatsbericht, Sparziel-Tracker, Darlehen & CSV/JSON-Backups',
    cardTitle: 'Orbital Wealth Vault — Cloud-Login',
    cardSubtitle: 'Melden Sie sich an oder erstellen Sie ein Konto für die Cloud-Synchronisierung',
    googleBtn: 'Mit Google fortfahren (1-Klick)',
    orEmailDivider: 'oder per E-Mail',
    loginTab: 'Anmelden',
    registerTab: 'Registrieren',
    emailLabel: 'E-Mail-Adresse',
    passwordLabel: 'Passwort',
    forgotPasswordBtn: 'Passwort vergessen?',
    loginSubmit: 'Anmelden',
    registerSubmit: 'Konto erstellen',
  },
  nav: {
    dashboard: 'Übersicht',
    incomeSetup: 'Einkommen',
    dailyExpense: 'Tagesausgabe',
    loans: '🤝 Darlehen',
    history: 'Verlauf',
    aiReport: '✨ KI-Bericht',
    aiReportShort: 'Bericht',
    installApp: '📲 App installieren',
    settings: 'Einstellungen / Reset',
    logout: 'Abmelden',
    backupBtn: 'Backup',
    csvDownload: 'CSV Export',
  },
  vaults: {
    homeName: 'Wohnen / Miete',
    homeShort: 'Wohnen',
    officeFoodName: 'Essen / Büro',
    officeFoodShort: 'Essen',
    savingsName: 'Hauptsparen',
    savingsShort: 'Sparen',
    personalName: 'Persönlich',
    personalShort: 'Persönlich',
    totalMonthlyIncome: 'Monatliches Gesamteinkommen',
    clickToChange: 'Klicken zum Bearbeiten',
  },
  footer: {
    whatsappCta: '💼 Eine individuelle Web-App für Ihr Geschäft? Kontaktieren Sie uns',
    aboutBtn: 'Über uns',
    privacyBtn: 'Datenschutz',
    termsBtn: 'AGB',
  },
});

const ptDict = makeDict({
  appName: 'Orbital Wealth Vault',
  pageTitle: 'Orbital Wealth Vault — Orçamento Pessoal e Poupança',
  languageLabel: 'Idioma',
  selectLanguageAria: 'Selecionar idioma',
  close: 'Fechar',
  cancel: 'Cancelar',
  save: 'Salvar',
  deleteLabel: 'Excluir',
  optional: 'Opcional',
  auth: {
    heroTitle: 'Seu salário, 4 cofres e gastos diários — sincronizados em tempo real',
    heroSubtitle: 'Entre uma vez para manter todo o seu orçamento sincronizado no celular e computador.',
    guestDemoBtn: '👀 Ver Demo como Visitante',
    guestDemoHint: 'Explore o painel completo com um clique, sem login',
    moreDetailsShow: 'Mais detalhes',
    moreDetailsHide: 'Ocultar detalhes',
    featureCloudSync: 'Acesse de qualquer dispositivo e carregue todos os seus cofres na hora',
    featureFirebaseSecurity: 'Conta protegida com Firebase Cloud Auth e Firestore',
    featureAISmartReport: 'Relatório mensal inteligente com IA, metas de poupança e backups CSV/JSON',
    cardTitle: 'Orbital Wealth Vault — Login na Nuvem',
    cardSubtitle: 'Entre ou crie sua conta para ativar a sincronização segura na nuvem',
    googleBtn: 'Continuar com Google (1 clique)',
    orEmailDivider: 'ou use seu e-mail',
    loginTab: 'Entrar',
    registerTab: 'Criar conta',
    emailLabel: 'E-mail',
    passwordLabel: 'Senha',
    forgotPasswordBtn: 'Esqueceu a senha?',
    loginSubmit: 'Entrar',
    registerSubmit: 'Criar conta',
  },
  nav: {
    dashboard: 'Painel',
    incomeSetup: 'Renda Mensal',
    dailyExpense: 'Gasto Diário',
    loans: '🤝 Empréstimos',
    history: 'Transações',
    aiReport: '✨ Relatório IA',
    aiReportShort: 'Relatório',
    installApp: '📲 Instalar App',
    settings: 'Ajustes / Reset',
    logout: 'Sair',
    backupBtn: 'Backup',
    csvDownload: 'Baixar CSV',
  },
  vaults: {
    homeName: 'Casa / Aluguel',
    homeShort: 'Casa',
    officeFoodName: 'Alimentação',
    officeFoodShort: 'Comida',
    savingsName: 'Poupança Principal',
    savingsShort: 'Poupança',
    personalName: 'Gastos Pessoais',
    personalShort: 'Pessoal',
    totalMonthlyIncome: 'Renda Mensual Total',
    clickToChange: 'Clique para editar',
  },
  footer: {
    whatsappCta: '💼 Quer um app web sob medida para seu negócio? Fale conosco',
    aboutBtn: 'Sobre nós',
    privacyBtn: 'Privacidade',
    termsBtn: 'Termos de Uso',
  },
});

const jaDict = makeDict({
  appName: 'Orbital Wealth Vault',
  pageTitle: 'Orbital Wealth Vault — 個人予算・貯蓄管理',
  languageLabel: '言語',
  selectLanguageAria: '言語を選択',
  close: '閉じる',
  cancel: 'キャンセル',
  save: '保存',
  deleteLabel: '削除',
  optional: '任意',
  auth: {
    heroTitle: '給与、4つの保管庫、日々の支出をリアルタイムでクラウド同期',
    heroSubtitle: '一度ログインするだけで、スマホやPCの予算データを自動同期します。',
    guestDemoBtn: '👀 ゲストとしてデモを見る',
    guestDemoHint: 'ログイン不要でワンクリックでダッシュボードを体験',
    moreDetailsShow: '詳細を見る',
    moreDetailsHide: '詳細を隠す',
    featureCloudSync: 'どのスマホやPCからログインしても、すぐにすべての保管庫を読み込みます',
    featureFirebaseSecurity: 'Firebase Cloud Auth & Firestore により安全に保護されています',
    featureAISmartReport: 'AIスマート月次レポート、貯蓄目標、貸借管理、CSV/JSONバックアップ',
    cardTitle: 'Orbital Wealth Vault — クラウドログイン',
    cardSubtitle: '安全なクラウド同期を始めるにはログインまたは新規登録してください',
    googleBtn: 'Googleでワンクリックログイン',
    orEmailDivider: 'またはメールで続行',
    loginTab: 'ログイン',
    registerTab: '新規登録',
    emailLabel: 'メールアドレス',
    passwordLabel: 'パスワード',
    forgotPasswordBtn: 'パスワードをお忘れですか？',
    loginSubmit: 'ログイン',
    registerSubmit: 'アカウント作成',
  },
  nav: {
    dashboard: 'ダッシュボード',
    incomeSetup: '収入設定',
    dailyExpense: '日々の支出',
    loans: '🤝 貸借管理',
    history: '取引履歴',
    aiReport: '✨ AIレポート',
    aiReportShort: 'レポート',
    installApp: '📲 アプリをインストール',
    settings: '設定 / リセット',
    logout: 'ログアウト',
    backupBtn: 'バックアップ',
    csvDownload: 'CSV出力',
  },
  vaults: {
    homeName: '住居・家賃',
    homeShort: '住居',
    officeFoodName: '食費・ランチ',
    officeFoodShort: '食費',
    savingsName: 'メイン貯蓄',
    savingsShort: '貯蓄',
    personalName: '自由・個人費',
    personalShort: '個人',
    totalMonthlyIncome: '月間総収入',
    clickToChange: 'クリックして編集',
  },
  footer: {
    whatsappCta: '💼 ビジネスや店舗向けのカスタムWebアプリをご希望ですか？お問い合わせ',
    aboutBtn: '私たちについて',
    privacyBtn: 'プライバシーポリシー',
    termsBtn: '利用規約',
  },
});

const zhDict = makeDict({
  appName: 'Orbital Wealth Vault',
  pageTitle: 'Orbital Wealth Vault — 个人预算与储蓄管理',
  languageLabel: '语言',
  selectLanguageAria: '选择语言',
  close: '关闭',
  cancel: '取消',
  save: '保存',
  deleteLabel: '删除',
  optional: '可选',
  auth: {
    heroTitle: '您的薪资、4个资金库与日常支出 — 实时云端同步',
    heroSubtitle: '登录一次即可在手机和电脑之间自动同步您的全部预算数据。',
    guestDemoBtn: '👀 以访客身份查看演示',
    guestDemoHint: '无需登录，一键体验完整仪表板',
    moreDetailsShow: '更多详情',
    moreDetailsHide: '收起详情',
    featureCloudSync: '从任何手机或电脑登录即可立即加载您的所有资金库',
    featureFirebaseSecurity: '您的个人账户受 Firebase Cloud Auth 和 Firestore 保护',
    featureAISmartReport: 'AI 智能月度报告、储蓄目标追踪、借贷记录与 CSV/JSON 备份',
    cardTitle: 'Orbital Wealth Vault — 云端登录',
    cardSubtitle: '登录或创建新账户以开启安全的实时云端同步',
    googleBtn: '使用 Google 一键登录',
    orEmailDivider: '或使用邮箱',
    loginTab: '登录',
    registerTab: '注册',
    emailLabel: '电子邮箱',
    passwordLabel: '密码',
    forgotPasswordBtn: '忘记密码？',
    loginSubmit: '登录',
    registerSubmit: '创建账户',
  },
  nav: {
    dashboard: '仪表板',
    incomeSetup: '收入设置',
    dailyExpense: '日常支出',
    loans: '🤝 借贷往来',
    history: '交易记录',
    aiReport: '✨ AI 智能报告',
    aiReportShort: '报告',
    installApp: '📲 安装应用',
    settings: '设置 / 重置',
    logout: '退出登录',
    backupBtn: '备份',
    csvDownload: '导出 CSV',
  },
  vaults: {
    homeName: '住房 / 房租',
    homeShort: '住房',
    officeFoodName: '餐饮 / 日常',
    officeFoodShort: '餐饮',
    savingsName: '核心储蓄',
    savingsShort: '储蓄',
    personalName: '个人零用',
    personalShort: '个人',
    totalMonthlyIncome: '每月总收入',
    clickToChange: '点击编辑',
  },
  footer: {
    whatsappCta: '💼 想为您的企业或商店定制专属网页应用？联系我们',
    aboutBtn: '关于我们',
    privacyBtn: '隐私政策',
    termsBtn: '服务条款',
  },
});

export const TRANSLATIONS: Record<AppLanguage, TranslationDict> = {
  bn: bnDict,
  en: enDict,
  ar: arDict,
  hi: hiDict,
  es: esDict,
  fr: frDict,
  de: deDict,
  pt: ptDict,
  ja: jaDict,
  zh: zhDict,
};

export function tFormat(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in vars ? String(vars[key]) : `{${key}}`
  );
}

export function resolveVaultName(
  vaultConfig: VaultConfigMap,
  bucketId: BucketId,
  lang: AppLanguage,
  options?: {short?: boolean; withOrder?: boolean}
): string {
  const dict = TRANSLATIONS[lang] ?? TRANSLATIONS.bn;
  const current = vaultConfig[bucketId];
  const defaultBn = DEFAULT_VAULT_CONFIG[bucketId];

  const isDefaultName = !current?.name?.trim() || current.name.trim() === defaultBn.name;
  let label: string;
  if (options?.short) {
    const isDefaultShort =
      !current?.shortName?.trim() || current.shortName.trim() === defaultBn.shortName;
    if (isDefaultName && isDefaultShort) {
      label =
        bucketId === 'home'
          ? dict.vaults.homeShort
          : bucketId === 'officeFood'
            ? dict.vaults.officeFoodShort
            : bucketId === 'savings'
              ? dict.vaults.savingsShort
              : dict.vaults.personalShort;
    } else {
      label = current.shortName.trim() || current.name.trim();
    }
  } else if (isDefaultName) {
    label =
      bucketId === 'home'
        ? dict.vaults.homeName
        : bucketId === 'officeFood'
          ? dict.vaults.officeFoodName
          : bucketId === 'savings'
            ? dict.vaults.savingsName
            : dict.vaults.personalName;
  } else {
    label = current.name.trim();
  }

  if (!options?.withOrder) {
    return label;
  }

  const order =
    bucketId === 'home'
      ? dict.vaults.order1
      : bucketId === 'officeFood'
        ? dict.vaults.order2
        : bucketId === 'savings'
          ? dict.vaults.order3
          : dict.vaults.order4;

  return `${order} ${label}`;
}
