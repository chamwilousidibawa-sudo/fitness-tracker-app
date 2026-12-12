"use client";

import { useEffect, useState } from "react";

function format(total: number): string {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function Timer({ seconds }: { seconds: number }) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);

  // Décompte : un tick par seconde tant que le minuteur tourne
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setLeft((l) => Math.max(l - 1, 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  // Arrêt automatique à zéro
  useEffect(() => {
    if (running && left === 0) setRunning(false);
  }, [running, left]);

  function toggle() {
    if (left === 0) setLeft(seconds);
    setRunning((r) => !r);
  }

  function reset() {
    setRunning(false);
    setLeft(seconds);
  }

  const finished = left === 0;

  return (
    <div className="rounded-2xl bg-slate-950 p-4 text-center ring-1 ring-slate-800">
      <div
        className={
          "font-mono text-5xl font-extrabold " +
          (finished ? "text-green-400" : "text-slate-100")
        }
        aria-live="polite"
      >
        {format(left)}
      </div>
      {finished && (
        <p className="mt-1 text-sm text-green-400">Temps écoulé, bravo !</p>
      )}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={toggle}
          className="rounded-xl bg-green-500 py-3 font-bold text-slate-950"
        >
          {running ? "Pause" : left === seconds || finished ? "Démarrer" : "Reprendre"}
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-xl bg-slate-800 py-3 font-semibold text-slate-200"
        >
          Réinitialiser
        </button>
      </div>
    </div>
  );
}
