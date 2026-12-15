import { levelFor, type Stats } from "@/lib/gamify";

// Level badge, rank and XP bar toward the next level.
export function LevelCard({ stats, compact = false }: { stats: Stats; compact?: boolean }) {
  const lv = levelFor(stats.xp);
  return (
    <div className={`card ${compact ? "p-4" : ""} flex items-center gap-4`}>
      <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full bg-gradient-to-br from-brand to-amber-500 text-white shadow">
        <span className="text-[10px] font-semibold uppercase leading-none">Level</span>
        <span className="text-2xl font-extrabold leading-none">{lv.level}</span>
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-semibold">{lv.rank}</p>
          <p className="text-xs text-muted">{stats.xp.toLocaleString()} XP</p>
        </div>
        <div className="h-2 rounded-full bg-paper">
          <div className="h-2 rounded-full bg-gradient-to-r from-brand to-amber-500" style={{ width: `${lv.pct}%` }} />
        </div>
        <p className="text-xs text-muted">
          {(lv.needed - lv.into).toLocaleString()} XP to level {lv.level + 1}
          {stats.current_streak > 0 && <> · 🔥 {stats.current_streak}-day streak</>}
        </p>
      </div>
    </div>
  );
}
