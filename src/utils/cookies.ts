export function setCookie(name: string, value: string, days = 365): void {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(
    value
  )}; expires=${expires}; path=/; SameSite=Lax`;
}

export function getCookie(name: string): string {
  const key = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(key)) {
      return decodeURIComponent(trimmed.slice(key.length));
    }
  }
  return '';
}

export function getStoredFavorites(): string[] {
  try {
    const raw = localStorage.getItem('dailyspark_favorites');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveStoredFavorites(ids: string[]): void {
  try {
    localStorage.setItem('dailyspark_favorites', JSON.stringify(ids));
  } catch {
    // ignore storage quota errors
  }
}

export function updateAndGetStreak(): { streak: number; totalVisits: number } {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const lastVisit = localStorage.getItem('dailyspark_last_visit') || '';
    let streak = Number(localStorage.getItem('dailyspark_streak') || '0');
    let totalVisits = Number(localStorage.getItem('dailyspark_visits') || '0');

    if (lastVisit === today) {
      return { streak: Math.max(1, streak), totalVisits: Math.max(1, totalVisits) };
    }

    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = yesterdayDate.toISOString().slice(0, 10);

    if (lastVisit === yesterday) {
      streak = streak + 1;
    } else {
      streak = 1;
    }

    totalVisits = totalVisits + 1;
    localStorage.setItem('dailyspark_last_visit', today);
    localStorage.setItem('dailyspark_streak', String(streak));
    localStorage.setItem('dailyspark_visits', String(totalVisits));

    return { streak, totalVisits };
  } catch {
    return { streak: 1, totalVisits: 1 };
  }
}
