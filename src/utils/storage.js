const STORAGE_KEY = 'mindmate_logs';
const STREAK_KEY = 'mindmate_streak';
const THEME_KEY = 'mindmate_theme';

export function getLogs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLog(entry) {
  const logs = getLogs();
  logs.push(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  updateStreak();
  return logs;
}

export function clearLogs() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(STREAK_KEY);
}

export function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'light';
}

export function setTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

function dateOnly(d) {
  return new Date(d).toISOString().slice(0, 10);
}

export function updateStreak() {
  const logs = getLogs();
  if (logs.length === 0) return 0;

  const uniqueDates = [...new Set(logs.map((l) => dateOnly(l.date)))].sort(
    (a, b) => new Date(b) - new Date(a)
  );

  let streak = 0;
  let cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  for (let i = 0; i < uniqueDates.length; i++) {
    const expected = dateOnly(cursor);
    if (uniqueDates[i] === expected) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0 && uniqueDates[i] === dateOnly(new Date(cursor.getTime() + 86400000))) {
      // edge handling
      continue;
    } else {
      break;
    }
  }

  localStorage.setItem(STREAK_KEY, String(streak));
  return streak;
}

export function getStreak() {
  return parseInt(localStorage.getItem(STREAK_KEY) || '0', 10);
}
