import { badgeProgress, type Stats } from "@/lib/gamify";

// Earned badges in color; locked ones greyed out with progress toward the goal.
export function BadgeGrid({ stats, showLocked = true }: { stats: Stats; showLocked?: boolean }) {
  const all = badgeProgress(stats);
  const list = showLocked ? all : all.filter((b) => b.earned);
  if (!list.length) return <p className="text-sm text-muted">No badges yet.</p>;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {list.map((b) => (
        <li key={b.id} title={b.desc}
          className={`rounded-lg border p-3 text-center ${b.earned ? "border-amber-300 bg-amber-50" : "border-line bg-paper opacity-60 grayscale"}`}>
          <div className="text-3xl">{b.icon}</div>
          <p className="mt-1 text-sm font-semibold">{b.name}</p>
          <p className="text-xs text-muted">{b.earned ? b.desc : `${b.current.toLocaleString()} / ${b.goal.toLocaleString()}`}</p>
        </li>
      ))}
    </ul>
  );
}
