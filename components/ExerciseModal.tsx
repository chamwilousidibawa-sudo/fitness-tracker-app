"use client";

import { useState } from "react";
import type { Exercise } from "@/lib/types";
import type { NewEntry } from "@/lib/useTracker";
import Timer from "./Timer";
import { targetLabel } from "./ExerciseCard";

type Props = {
  exercise: Exercise;
  onClose: () => void;
  onValidate: (entry: NewEntry) => void;
};

function toPositiveInt(value: string, fallback: number): number {
  const n = parseInt(value, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block text-sm text-slate-300">
      {label}
      <input
        type="number"
        inputMode="numeric"
        min={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl bg-slate-950 px-4 py-3 text-base text-slate-100 ring-1 ring-slate-700 focus:outline-none focus:ring-green-500"
      />
    </label>
  );
}

export default function ExerciseModal({ exercise, onClose, onValidate }: Props) {
  const { target } = exercise;
  const [sets, setSets] = useState(target.kind === "reps" ? String(target.sets) : "");
  const [reps, setReps] = useState(target.kind === "reps" ? String(target.reps) : "");
  const [seconds, setSeconds] = useState(
    target.kind === "time" ? String(target.seconds) : ""
  );

  function validate() {
    if (target.kind === "reps") {
      onValidate({
        exerciseId: exercise.id,
        name: exercise.name,
        sets: toPositiveInt(sets, target.sets),
        reps: toPositiveInt(reps, target.reps),
      });
    } else {
      onValidate({
        exerciseId: exercise.id,
        name: exercise.name,
        seconds: toPositiveInt(seconds, target.seconds),
      });
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={exercise.name}
    >
      <div className="max-h-[92vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-t-3xl bg-slate-900 p-5 sm:rounded-3xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">{exercise.name}</h2>
            <p className="text-sm text-green-400">
              Objectif : {targetLabel(target)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-800 px-3 py-2 text-sm"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        {target.kind === "time" && <Timer key={exercise.id} seconds={target.seconds} />}

        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-300">
            Ce que tu as réalisé
          </p>
          {target.kind === "reps" ? (
            <div className="grid grid-cols-2 gap-3">
              <NumberField label="Séries" value={sets} onChange={setSets} />
              <NumberField label="Répétitions" value={reps} onChange={setReps} />
            </div>
          ) : (
            <NumberField
              label="Durée (secondes)"
              value={seconds}
              onChange={setSeconds}
            />
          )}
        </div>

        <button
          type="button"
          onClick={validate}
          className="w-full rounded-xl bg-green-500 py-4 text-lg font-bold text-slate-950"
        >
          Valider l&apos;exercice
        </button>
      </div>
    </div>
  );
}
