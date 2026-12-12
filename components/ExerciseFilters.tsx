"use client";

import {
  CATEGORIES,
  LEVELS,
  type Category,
  type Level,
} from "@/lib/types";

export type CategoryFilter = Category | "Toutes";
export type LevelFilter = Level | "Tous";

type Props = {
  category: CategoryFilter;
  level: LevelFilter;
  query: string;
  onCategory: (c: CategoryFilter) => void;
  onLevel: (l: LevelFilter) => void;
  onQuery: (q: string) => void;
};

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "rounded-full px-3 py-2 text-sm " +
        (active
          ? "bg-green-500 font-semibold text-slate-950"
          : "bg-slate-800 text-slate-300")
      }
    >
      {children}
    </button>
  );
}

export default function ExerciseFilters({
  category,
  level,
  query,
  onCategory,
  onLevel,
  onQuery,
}: Props) {
  const categories: CategoryFilter[] = ["Toutes", ...CATEGORIES];
  const levels: LevelFilter[] = ["Tous", ...LEVELS];

  return (
    <div className="space-y-3">
      <input
        type="search"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder="Rechercher un exercice ou un muscle…"
        className="w-full rounded-xl bg-slate-900 px-4 py-3 text-base text-slate-100 ring-1 ring-slate-700 placeholder:text-slate-500 focus:outline-none focus:ring-green-500"
      />
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <Chip key={c} active={category === c} onClick={() => onCategory(c)}>
            {c}
          </Chip>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {levels.map((l) => (
          <Chip key={l} active={level === l} onClick={() => onLevel(l)}>
            {l}
          </Chip>
        ))}
      </div>
    </div>
  );
}
