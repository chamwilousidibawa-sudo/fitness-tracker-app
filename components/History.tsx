"use client";

import type { Entry } from "@/lib/types";
import { formatDay } from "@/lib/stats";

type Props = {
  entries: Entry[];
  onDelete: (id: string) => void;
  onReset: () => void;
};

function detail(e: Entry): string {
  if (e.seconds) return `${e.seconds} s`;
  if (e.sets && e.reps) return `${e.sets} × ${e.reps}`;
  return "";
}

export default function History({ entries, onDelete, onReset }: Props) {
  const recent = [...entries].sort((a, b) => b.ts - a.ts).slice(0, 15);

  function handleDelete(e: Entry) {
    if (window.confirm(`Supprimer « ${e.name} » de l'historique ?`)) {
      onDelete(e.id);
    }
  }

  function handleReset() {
    if (
      window.confirm(
        "Réinitialiser tout le suivi ? Tous tes exercices validés seront effacés."
      )
    ) {
      onReset();
    }
  }

  return (
    <div className="rounded-2xl bg-slate-900 p-4 ring-1 ring-slate-800">
      <h2 className="mb-3 text-sm font-semibold text-slate-300">
        Historique récent
      </h2>

      {recent.length === 0 ? (
        <p className="text-sm text-slate-500">
          Aucun exercice validé pour l&apos;instant. Choisis-en un ci-dessous !
        </p>
      ) : (
        <ul className="divide-y divide-slate-800">
          {recent.map((e) => (
            <li key={e.id} className="flex items-center justify-between gap-3 py-2">
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">{e.name}</div>
                <div className="text-xs text-slate-400">
                  {formatDay(e.date)} · {detail(e)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(e)}
                className="shrink-0 rounded-lg px-3 py-2 text-xs text-red-400 ring-1 ring-slate-700"
                aria-label={`Supprimer ${e.name}`}
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}

      {entries.length > 0 && (
        <button
          type="button"
          onClick={handleReset}
          className="mt-4 w-full rounded-xl py-3 text-sm text-red-400 ring-1 ring-red-900"
        >
          Réinitialiser le suivi
        </button>
      )}
    </div>
  );
}
