"use client";

import type { Exercise, Level, Target } from "@/lib/types";

const LEVEL_STYLE: Record<Level, string> = {
  Débutant: "bg-emerald-900 text-emerald-300",
  Intermédiaire: "bg-amber-900 text-amber-300",
  Avancé: "bg-rose-900 text-rose-300",
};

export function targetLabel(t: Target): string {
  return t.kind === "reps" ? `${t.sets} séries × ${t.reps} répétitions` : `${t.seconds} secondes`;
}

type Props = {
  exercise: Exercise;
  onStart: (e: Exercise) => void;
};

export default function ExerciseCard({ exercise, onStart }: Props) {
  return (
    <article className="rounded-2xl bg-slate-900 p-4 ring-1 ring-slate-800">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-300">
          {exercise.category}
        </span>
        <span
          className={`rounded-full px-2 py-1 text-xs ${LEVEL_STYLE[exercise.level]}`}
        >
          {exercise.level}
        </span>
      </div>

      <h3 className="mt-2 text-lg font-bold">{exercise.name}</h3>
      <p className="mt-1 text-sm text-slate-400">
        Muscles ciblés : {exercise.muscles.join(", ")}
      </p>

      <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-slate-300">
        {exercise.steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>

      <p className="mt-3 text-sm font-semibold text-green-400">
        Objectif : {targetLabel(exercise.target)}
      </p>

      <button
        type="button"
        onClick={() => onStart(exercise)}
        className="mt-3 w-full rounded-xl bg-green-500 py-3 font-bold text-slate-950"
      >
        Commencer
      </button>
    </article>
  );
}
