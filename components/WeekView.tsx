export type WeekDay = {
  key: string;
  label: string;
  active: boolean;
  isToday: boolean;
};

export default function WeekView({ days }: { days: WeekDay[] }) {
  return (
    <div className="rounded-2xl bg-slate-900 p-4 ring-1 ring-slate-800">
      <h2 className="mb-3 text-sm font-semibold text-slate-300">
        Les 7 derniers jours
      </h2>
      <div className="grid grid-cols-7 gap-2">
        {days.map((d) => (
          <div key={d.key} className="flex flex-col items-center gap-1">
            <div
              className={
                "flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold " +
                (d.active
                  ? "bg-green-500 text-slate-950"
                  : "bg-slate-800 text-slate-600") +
                (d.isToday ? " ring-2 ring-green-300" : "")
              }
              aria-label={d.active ? "Jour actif" : "Jour sans exercice"}
            >
              {d.active ? "✓" : ""}
            </div>
            <span
              className={
                "text-xs " + (d.isToday ? "font-bold text-green-300" : "text-slate-400")
              }
            >
              {d.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
