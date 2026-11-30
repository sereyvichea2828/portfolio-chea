// Only display preferences (theme, language, panel) are remembered. Demo data never is.
const PREFIX = 'stockpilot:';

export function readPreference(key) {
  try {
    return localStorage.getItem(PREFIX + key);
  } catch {
    return null; // storage can be blocked, for example in private windows
  }
}

export function writePreference(key, value) {
  try {
    localStorage.setItem(PREFIX + key, value);
  } catch {
    // The app works without saved preferences.
  }
}
