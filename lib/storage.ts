
export const THEME_STORAGE_KEY = 'circleup_mvp_theme_v1';
export const ACCOUNT_STORAGE_PREFIX = 'circleup_mvp_account_v1_';

export function loadThemePreference() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveThemePreference(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export function loadAccountFromStorage(uid) {
  try {
    const raw = localStorage.getItem(`${ACCOUNT_STORAGE_PREFIX}${uid}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAccountToStorage(uid, accountData) {
  try {
    localStorage.setItem(`${ACCOUNT_STORAGE_PREFIX}${uid}`, JSON.stringify(accountData));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export function clearAccountFromStorage(uid) {
  try {
    localStorage.removeItem(`${ACCOUNT_STORAGE_PREFIX}${uid}`);
  } catch {
    // Ignore storage errors
  }
}

