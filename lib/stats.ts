import type { Entry } from "./types";

/** Date locale au format AAAA-MM-JJ */
export function dateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Les n derniers jours, du plus ancien au plus récent (aujourd'hui en dernier). */
export function lastDays(n: number): { key: string; date: Date }[] {
  const days: { key: string; date: Date }[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - i);
    days.push({ key: dateKey(d), date: d });
  }
  return days;
}

export function countOn(entries: Entry[], key: string): number {
  return entries.filter((e) => e.date === key).length;
}

/**
 * Série de jours consécutifs avec au moins un exercice validé.
 * Si rien n'est encore validé aujourd'hui, la série d'hier reste active.
 */
export function currentStreak(entries: Entry[]): number {
  const active = new Set(entries.map((e) => e.date));
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  if (!active.has(dateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (active.has(dateKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function formatDay(key: string): string {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
