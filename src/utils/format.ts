import {
  AppLanguage,
  getActiveLanguage,
  LANGUAGE_BY_CODE,
} from '../i18n/languages';
import {resolveVaultName, TRANSLATIONS} from '../i18n/translations';
import {
  BucketId,
  BudgetAppState,
  DEFAULT_PROFILE,
  DEFAULT_SECURITY,
  DEFAULT_SETUP,
  DEFAULT_VAULT_CONFIG,
  deriveShortName,
  EMPTY_APP_STATE,
  TransactionRecord,
  VaultConfigMap,
} from '../types/budget';

export const STORAGE_KEY = 'bn_orbital_wealth_vault_v2';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => BN_DIGITS[Number(digit)] ?? digit);
}

export function formatDigit(
  value: string | number,
  lang: AppLanguage = getActiveLanguage()
): string {
  return lang === 'bn' ? toBengaliDigits(value) : String(value);
}

export function formatNumber(
  amount: number,
  lang: AppLanguage = getActiveLanguage()
): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  if (lang === 'bn') {
    const formatted = new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0,
    }).format(safe);
    return toBengaliDigits(formatted);
  }
  const locale = LANGUAGE_BY_CODE[lang]?.locale ?? 'en-US';
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatBDT(
  amount: number,
  masked = false,
  lang: AppLanguage = getActiveLanguage()
): string {
  if (masked) {
    return '৳ •••••';
  }
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  const absFormatted = formatNumber(Math.abs(safe), lang);
  return safe < 0 ? `-৳ ${absFormatted}` : `৳ ${absFormatted}`;
}

export function getTodayISODate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatBengaliDate(
  isoDate: string,
  lang: AppLanguage = getActiveLanguage()
): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [y, m, d] = parts.map(Number);
  const dateObj = new Date(y, m - 1, d);
  if (Number.isNaN(dateObj.getTime())) return isoDate;

  const locale = LANGUAGE_BY_CODE[lang]?.locale ?? 'bn-BD';
  try {
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(dateObj);
  } catch {
    return isoDate;
  }
}

export function formatBengaliMonth(
  yearMonth: string,
  lang: AppLanguage = getActiveLanguage()
): string {
  const parts = yearMonth.split('-');
  if (parts.length !== 2) return yearMonth;
  const [y, m] = parts.map(Number);
  const dateObj = new Date(y, m - 1, 1);
  if (Number.isNaN(dateObj.getTime())) return yearMonth;

  const locale = LANGUAGE_BY_CODE[lang]?.locale ?? 'bn-BD';
  try {
    return new Intl.DateTimeFormat(locale, {
      month: 'long',
      year: 'numeric',
    }).format(dateObj);
  } catch {
    return yearMonth;
  }
}

function normalizeVaultEntry(
  raw: Partial<{name: string; shortName: string; quickAmounts: number[]}> | undefined,
  fallback: {name: string; shortName: string; quickAmounts: number[]}
) {
  const name =
    typeof raw?.name === 'string' && raw.name.trim()
      ? raw.name.trim()
      : fallback.name;
  const shortName =
    typeof raw?.shortName === 'string' && raw.shortName.trim()
      ? raw.shortName.trim()
      : deriveShortName(name);
  const quickAmounts = Array.isArray(raw?.quickAmounts)
    ? raw.quickAmounts
        .map((n) => Math.round(Number(n)))
        .filter((n) => Number.isFinite(n) && n > 0)
        .slice(0, 4)
    : fallback.quickAmounts;

  return {name, shortName, quickAmounts};
}

export function normalizeBudgetState(parsed: Partial<BudgetAppState>): BudgetAppState {
  const mergedSetup = {
    ...DEFAULT_SETUP,
    ...(parsed.setup ?? {}),
  };

  if (
    typeof parsed.setup?.offDaysCount === 'number' &&
    typeof parsed.setup?.offDayRate === 'number'
  ) {
    mergedSetup.overtimeIncome =
      Math.max(0, parsed.setup.offDaysCount) * Math.max(0, parsed.setup.offDayRate);
  }

  const rawPin = typeof parsed.security?.pinCode === 'string' ? parsed.security.pinCode : '';
  const validPin = /^\d{4}$/.test(rawPin) ? rawPin : '';

  const buckets = {
    home: {
      allocated: Number(parsed.buckets?.home?.allocated) || 0,
      spent: Number(parsed.buckets?.home?.spent) || 0,
    },
    officeFood: {
      allocated: Number(parsed.buckets?.officeFood?.allocated) || 0,
      spent: Number(parsed.buckets?.officeFood?.spent) || 0,
    },
    savings: {
      allocated: Number(parsed.buckets?.savings?.allocated) || 0,
      spent: Number(parsed.buckets?.savings?.spent) || 0,
    },
    personal: {
      allocated: Number(parsed.buckets?.personal?.allocated) || 0,
      spent: Number(parsed.buckets?.personal?.spent) || 0,
    },
  };

  const hasLegacyActivity =
    buckets.home.allocated > 0 ||
    buckets.officeFood.allocated > 0 ||
    buckets.savings.allocated > 0 ||
    buckets.personal.allocated > 0 ||
    (Array.isArray(parsed.transactions) && parsed.transactions.length > 0);

  const onboardingCompleted =
    typeof parsed.onboardingCompleted === 'boolean'
      ? parsed.onboardingCompleted
      : hasLegacyActivity;

  const vaultConfig: VaultConfigMap = {
    home: normalizeVaultEntry(parsed.vaultConfig?.home, DEFAULT_VAULT_CONFIG.home),
    officeFood: normalizeVaultEntry(
      parsed.vaultConfig?.officeFood,
      DEFAULT_VAULT_CONFIG.officeFood
    ),
    savings: normalizeVaultEntry(
      parsed.vaultConfig?.savings,
      DEFAULT_VAULT_CONFIG.savings
    ),
    personal: normalizeVaultEntry(
      parsed.vaultConfig?.personal,
      DEFAULT_VAULT_CONFIG.personal
    ),
  };

  return {
    onboardingCompleted,
    setup: mergedSetup,
    profile: {
      name:
        typeof parsed.profile?.name === 'string' && parsed.profile.name.trim()
          ? parsed.profile.name.trim()
          : DEFAULT_PROFILE.name,
      avatarUrl:
        typeof parsed.profile?.avatarUrl === 'string' ? parsed.profile.avatarUrl : '',
    },
    vaultConfig,
    security: {
      pinEnabled: Boolean(parsed.security?.pinEnabled && validPin),
      pinCode: validPin,
      soundEnabled:
        typeof parsed.security?.soundEnabled === 'boolean'
          ? parsed.security.soundEnabled
          : DEFAULT_SECURITY.soundEnabled,
      privacyMasked: Boolean(parsed.security?.privacyMasked),
    },
    savingsGoal:
      typeof parsed.savingsGoal === 'number' &&
      Number.isFinite(parsed.savingsGoal) &&
      parsed.savingsGoal >= 0
        ? parsed.savingsGoal
        : EMPTY_APP_STATE.savingsGoal,
    buckets,
    transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
    loans: Array.isArray(parsed.loans) ? parsed.loans : [],
  };
}

export function loadBudgetState(): BudgetAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return EMPTY_APP_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<BudgetAppState>;
    return normalizeBudgetState(parsed);
  } catch {
    return EMPTY_APP_STATE;
  }
}

export function saveBudgetState(state: BudgetAppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearBudgetState(): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...EMPTY_APP_STATE,
        onboardingCompleted: true,
      })
    );
  } catch {
    // Ignore storage errors gracefully
  }
}

const GUEST_STORAGE_KEY = 'bn_orbital_guest_demo_v1';

export function createGuestDemoState(): BudgetAppState {
  const today = getTodayISODate();
  return {
    onboardingCompleted: true,
    setup: {
      basicSalary: 14000,
      offDaysCount: 4,
      offDayRate: 700,
      overtimeIncome: 2800,
      homeContribution: 9500,
      officeFoodBudget: 3000,
      savingsPercent: 60,
    },
    profile: {
      name: 'অতিথি ব্যবহারকারী',
      avatarUrl: '',
    },
    vaultConfig: {
      home: {...DEFAULT_VAULT_CONFIG.home},
      officeFood: {...DEFAULT_VAULT_CONFIG.officeFood},
      savings: {...DEFAULT_VAULT_CONFIG.savings},
      personal: {...DEFAULT_VAULT_CONFIG.personal},
    },
    security: {
      pinEnabled: false,
      pinCode: '',
      soundEnabled: true,
      privacyMasked: false,
    },
    savingsGoal: 20000,
    buckets: {
      home: {allocated: 9500, spent: 0},
      officeFood: {allocated: 3000, spent: 280},
      savings: {allocated: 2580, spent: 0},
      personal: {allocated: 1720, spent: 150},
    },
    transactions: [
      {
        id: 'demo-salary-1',
        type: 'salary',
        date: today,
        createdAt: new Date().toISOString(),
        bucketId: 'home',
        note: 'ডেমো মাসিক আয় (বেসিক ১৪,০০০ + অফ-ডে ২,৮০০)',
        amount: 16800,
        salaryBreakdown: {
          home: 9500,
          officeFood: 3000,
          savings: 2580,
          personal: 1720,
        },
      },
      {
        id: 'demo-food-1',
        type: 'expense',
        date: today,
        createdAt: new Date().toISOString(),
        bucketId: 'officeFood',
        note: 'দুপুরের খাবার ও চা',
        amount: 280,
      },
      {
        id: 'demo-personal-1',
        type: 'expense',
        date: today,
        createdAt: new Date().toISOString(),
        bucketId: 'personal',
        note: 'যাতায়াত ভাড়া',
        amount: 150,
      },
    ],
    loans: [
      {
        id: 'demo-loan-1',
        type: 'receivable',
        personName: 'রাফি (বন্ধু)',
        amount: 1000,
        date: today,
        note: 'গত সপ্তাহের ধার',
        settled: false,
      },
    ],
  };
}

export function loadGuestBudgetState(): BudgetAppState {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) {
      return createGuestDemoState();
    }
    return {
      ...normalizeBudgetState(JSON.parse(raw) as Partial<BudgetAppState>),
      onboardingCompleted: true,
    };
  } catch {
    return createGuestDemoState();
  }
}

export function saveGuestBudgetState(state: BudgetAppState): void {
  try {
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function exportBackupJSON(state: BudgetAppState): void {
  const payload = {
    version: 4,
    exportedAt: new Date().toISOString(),
    data: state,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `orbital-wealth-vault-backup-${getTodayISODate()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function parseBackupJSON(rawText: string): BudgetAppState | null {
  try {
    const parsed = JSON.parse(rawText) as {data?: Partial<BudgetAppState>} & Partial<BudgetAppState>;
    const candidate = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    if (!candidate || typeof candidate !== 'object' || !candidate.buckets) {
      return null;
    }
    const validBucketKeys: BucketId[] = ['home', 'officeFood', 'savings', 'personal'];
    for (const key of validBucketKeys) {
      if (!candidate.buckets[key] || typeof candidate.buckets[key] !== 'object') {
        return null;
      }
    }
    const normalized = normalizeBudgetState(candidate);
    return {
      ...normalized,
      onboardingCompleted: true,
    };
  } catch {
    return null;
  }
}

function escapeCSVField(value: string): string {
  const escaped = value.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function exportTransactionsToCSV(
  transactions: TransactionRecord[],
  vaultConfig: VaultConfigMap = DEFAULT_VAULT_CONFIG,
  lang: AppLanguage = getActiveLanguage()
): void {
  const dict = TRANSLATIONS[lang] ?? TRANSLATIONS.bn;
  const headers = dict.transactions.csvHeaders;

  const rows = transactions.map((tx) => {
    const bucketName = resolveVaultName(vaultConfig, tx.bucketId, lang);
    let typeLabel = dict.transactions.filterExpense;
    let bucketLabel = resolveVaultName(vaultConfig, tx.bucketId, lang, {
      withOrder: true,
    });

    if (tx.type === 'transfer' && tx.toBucketId) {
      const toName = resolveVaultName(vaultConfig, tx.toBucketId, lang);
      typeLabel = dict.transactions.filterTransfer;
      bucketLabel = `${bucketName} → ${toName}`;
    } else if (tx.type === 'salary') {
      typeLabel = dict.transactions.filterSalary;
      bucketLabel = dict.transactions.allVaults;
    }

    return [
      escapeCSVField(tx.date),
      escapeCSVField(typeLabel),
      escapeCSVField(bucketLabel),
      escapeCSVField(tx.note),
      escapeCSVField(String(tx.amount)),
    ].join(',');
  });

  const csvContent = '\uFEFF' + [headers.map(escapeCSVField).join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], {type: 'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `orbital-wealth-vault-history-${getTodayISODate()}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function compressProfileImage(
  file: File,
  maxDimension = 200,
  quality = 0.7
): Promise<string> {
  const dict = TRANSLATIONS[getActiveLanguage()] ?? TRANSLATIONS.bn;
  if (!file.type.startsWith('image/')) {
    throw new Error(dict.profile.errInvalidImage);
  }

  const loadImage = (src: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(dict.profile.errProcessImage));
      img.src = src;
    });

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImage(objectUrl);
    const srcWidth = img.naturalWidth || img.width || maxDimension;
    const srcHeight = img.naturalHeight || img.height || maxDimension;
    const scale = Math.min(1, maxDimension / srcWidth, maxDimension / srcHeight);
    const targetWidth = Math.max(1, Math.round(srcWidth * scale));
    const targetHeight = Math.max(1, Math.round(srcHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error(dict.profile.errCanvasUnsupported);
    }

    // Fill white background so transparent PNGs don't render black in JPEG
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    return canvas.toDataURL('image/jpeg', quality);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
