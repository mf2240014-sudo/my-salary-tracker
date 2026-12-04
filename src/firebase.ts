import {getApp, getApps, initializeApp} from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import {
  doc,
  DocumentData,
  getDoc,
  getFirestore,
  onSnapshot,
  setDoc,
  Unsubscribe,
} from 'firebase/firestore';
import {AppLanguage, getActiveLanguage} from './i18n/languages';
import {TRANSLATIONS} from './i18n/translations';
import {BudgetAppState} from './types/budget';
import {normalizeBudgetState} from './utils/format';

export const firebaseConfig = {
  apiKey: 'AIzaSyDmwuGGN_bGVzPisnx_T9SzehAydzCrrCc',
  authDomain: 'orbital-vault.firebaseapp.com',
  projectId: 'orbital-vault',
  storageBucket: 'orbital-vault.firebasestorage.app',
  messagingSenderId: '756866523354',
  appId: '1:756866523354:web:aba909922fbe0216f885e3',
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({prompt: 'select_account'});

function sanitizeForFirestore<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeForFirestore(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        result[k] = sanitizeForFirestore(v);
      }
    }
    return result as T;
  }
  return value;
}

export function extractFirebaseErrorDetails(error: unknown): {
  code: string;
  message: string;
} {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as {code?: unknown}).code ?? '')
      : '';
  const message =
    typeof error === 'object' && error !== null && 'message' in error
      ? String((error as {message?: unknown}).message ?? '')
      : error instanceof Error
        ? error.message
        : String(error ?? '');
  return {code, message};
}

export function mapFirebaseAuthError(
  error: unknown,
  lang: AppLanguage = getActiveLanguage()
): string {
  const {code, message} = extractFirebaseErrorDetails(error);
  const errs = (TRANSLATIONS[lang] ?? TRANSLATIONS.bn).firebaseErrors;

  if (code.startsWith('auth/api-key-not-valid')) {
    return errs.apiKeyNotValid;
  }

  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return errs.popupClosed;
    case 'auth/popup-blocked':
      return errs.popupBlocked;
    case 'auth/invalid-email':
      return errs.invalidEmail;
    case 'auth/user-disabled':
      return errs.userDisabled;
    case 'auth/user-not-found':
      return errs.userNotFound;
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return errs.wrongPassword;
    case 'auth/email-already-in-use':
      return errs.emailInUse;
    case 'auth/weak-password':
      return errs.weakPassword;
    case 'auth/too-many-requests':
      return errs.tooManyRequests;
    case 'auth/network-request-failed':
      return errs.networkFailed;
    case 'auth/operation-not-allowed':
      return errs.operationNotAllowed;
    case 'auth/unauthorized-domain':
      return errs.unauthorizedDomain;
    default:
      return message || errs.generic;
  }
}

export async function loginWithGooglePopup(): Promise<User> {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function loginWithEmail(
  email: string,
  password: string
): Promise<User> {
  const credential = await signInWithEmailAndPassword(
    auth,
    email.trim(),
    password
  );
  return credential.user;
}

export async function registerWithEmail(
  email: string,
  password: string,
  displayName?: string
): Promise<User> {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email.trim(),
    password
  );
  if (displayName && displayName.trim()) {
    await updateProfile(credential.user, {
      displayName: displayName.trim(),
    });
  }
  return credential.user;
}

export async function sendResetPasswordEmail(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email.trim());
}

export async function logoutFirebaseUser(): Promise<void> {
  await signOut(auth);
}

function hydrateStateFromFirestoreDoc(data: DocumentData): BudgetAppState {
  const rawState = (data.budgetState ?? data) as Partial<BudgetAppState>;
  const normalized = normalizeBudgetState(rawState);
  const syncedProfileImage =
    typeof data.profileImage === 'string'
      ? data.profileImage
      : normalized.profile.avatarUrl;

  return {
    ...normalized,
    profile: {
      ...normalized.profile,
      avatarUrl: syncedProfileImage,
    },
  };
}

export async function fetchUserBudgetState(
  uid: string
): Promise<BudgetAppState | null> {
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) {
    return null;
  }
  return hydrateStateFromFirestoreDoc(snap.data() as DocumentData);
}

export async function saveUserBudgetState(
  uid: string,
  state: BudgetAppState,
  meta?: {email?: string | null; displayName?: string | null}
): Promise<void> {
  const userRef = doc(db, 'users', uid);
  const cleanState = sanitizeForFirestore(state);
  await setDoc(
    userRef,
    sanitizeForFirestore({
      uid,
      email: meta?.email ?? null,
      displayName: meta?.displayName ?? state.profile.name,
      profileImage: state.profile.avatarUrl ?? '',
      updatedAt: new Date().toISOString(),
      budgetState: cleanState,
    }),
    {merge: true}
  );
}

export function subscribeUserBudgetState(
  uid: string,
  onData: (state: BudgetAppState | null, isLocalPending: boolean) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const userRef = doc(db, 'users', uid);
  return onSnapshot(
    userRef,
    (snap) => {
      if (!snap.exists()) {
        onData(null, snap.metadata.hasPendingWrites);
        return;
      }
      onData(
        hydrateStateFromFirestoreDoc(snap.data() as DocumentData),
        snap.metadata.hasPendingWrites
      );
    },
    (err) => {
      onError?.(err);
    }
  );
}
