"use client";

import { useMemo, useState } from "react";
import { EXERCISES } from "@/data/exercises";
import type { Exercise } from "@/lib/types";
import { useTracker } from "@/lib/useTracker";
import { countOn, currentStreak, lastDays } from "@/lib/stats";
import Dashboard from "@/components/Dashboard";
import WeekView, { type WeekDay } from "@/components/WeekView";
import History from "@/components/History";
import ExerciseFilters, {
  type CategoryFilter,
  type LevelFilter,
} from "@/components/ExerciseFilters";
import ExerciseCard from "@/components/ExerciseCard";
import ExerciseModal from "@/components/ExerciseModal";

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export default function Page() {
  const { entries, ready, add, remove, reset } = useTracker();

  const [category, setCategory] = useState<CategoryFilter>("Toutes");
  const [level, setLevel] = useState<LevelFilter>("Tous");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Exercise | null>(null);

  // Les dates dépendent du navigateur : on ne les calcule qu'une fois les données chargées
  const stats = useMemo(() => {
    if (!ready) return null;
    const days = lastDays(7);
    const keys = new Set(days.map((d) => d.key));
    const todayKey = days[days.length - 1].key;
    const week: WeekDay[] = days.map((d) => ({
      key: d.key,
      label: d.date
        .toLocaleDateString("fr-FR", { weekday: "short" })
        .replace(".", ""),
      active: countOn(entries, d.key) > 0,
      isToday: d.key === todayKey,
    }));
    return {
      today: countOn(entries, todayKey),
      week: entries.filter((e) => keys.has(e.date)).length,
      streak: currentStreak(entries),
      days: week,
    };
  }, [entries, ready]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return EXERCISES.filter((e) => {
      if (category !== "Toutes" && e.category !== category) return false;
      if (level !== "Tous" && e.level !== level) return false;
      if (!q) return true;
      return normalize(`${e.name} ${e.category} ${e.muscles.join(" ")}`).includes(q);
    });
  }, [category, level, query]);

  return (
    <main className="mx-auto max-w-lg space-y-6 px-4 py-6">
      <header>
        <h1 className="text-2xl font-extrabold">💪 Fitness Tracker</h1>
        <p className="text-sm text-slate-400">
          Choisis un exercice, fais-le, valide-le et suis ta progression.
        </p>
      </header>

      {stats ? (
        <section className="space-y-4" aria-label="Suivi personnel">
          <Dashboard today={stats.today} week={stats.week} streak={stats.streak} />
          <WeekView days={stats.days} />
          <History entries={entries} onDelete={remove} onReset={reset} />
        </section>
      ) : (
        <p className="text-sm text-slate-500">Chargement de ton suivi…</p>
      )}

      <section className="space-y-4" aria-label="Exercices">
        <h2 className="text-lg font-bold">Exercices</h2>
        <ExerciseFilters
          category={category}
          level={level}
          query={query}
          onCategory={setCategory}
          onLevel={setLevel}
          onQuery={setQuery}
        />

        {filtered.length === 0 ? (
          <p className="rounded-2xl bg-slate-900 p-4 text-sm text-slate-400">
            Aucun exercice ne correspond à ta recherche.
          </p>
        ) : (
          <div className="space-y-4">
            {filtered.map((e) => (
              <ExerciseCard key={e.id} exercise={e} onStart={setSelected} />
            ))}
          </div>
        )}
      </section>

      {selected && (
        <ExerciseModal
          key={selected.id}
          exercise={selected}
          onClose={() => setSelected(null)}
          onValidate={(entry) => {
            add(entry);
            setSelected(null);
          }}
        />
      )}
    </main>
  );
}
