type Props = {
  today: number;
  week: number;
  streak: number;
};

function Stat({ label, value, unit }: { label: string; value: number; unit?: string }) {
  return (
    <div className="rounded-2xl bg-slate-900 p-3 text-center ring-1 ring-slate-800">
      <div className="text-3xl font-extrabold text-green-400">{value}</div>
      <div className="mt-1 text-xs text-slate-400">
        {label}
        {unit ? ` ${unit}` : ""}
      </div>
    </div>
  );
}

export default function Dashboard({ today, week, streak }: Props) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <Stat label="Aujourd'hui" value={today} />
      <Stat label="7 derniers jours" value={week} />
      <Stat label="Série 🔥" value={streak} unit={streak > 1 ? "jours" : "jour"} />
    </div>
  );
}
