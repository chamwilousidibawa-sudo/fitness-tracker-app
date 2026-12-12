"use client";

import { useCallback, useEffect, useState } from "react";
import type { Entry } from "./types";
import { dateKey } from "./stats";

const STORAGE_KEY = "fitness_tracker_v1";

export type NewEntry = {
  exerciseId: string;
  name: string;
  sets?: number;
  reps?: number;
  seconds?: number;
};

export function useTracker() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [ready, setReady] = useState(false);

  // Chargement au démarrage (uniquement côté navigateur)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) setEntries(parsed as Entry[]);
      }
    } catch {
      // données illisibles : on repart de zéro
    }
    setReady(true);
  }, []);

  // Sauvegarde automatique à chaque changement
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // stockage plein ou bloqué : on ignore
    }
  }, [entries, ready]);

  const add = useCallback((data: NewEntry) => {
    const now = new Date();
    const entry: Entry = {
      ...data,
      id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
      ts: now.getTime(),
      date: dateKey(now),
    };
    setEntries((prev) => [entry, ...prev]);
  }, []);

  const remove = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const reset = useCallback(() => setEntries([]), []);

  return { entries, ready, add, remove, reset };
}
