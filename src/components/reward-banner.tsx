import type { Reward } from "@/lib/gamify";

// Celebration shown after a quiz or game: XP, level-ups, new badges and streak.
export function RewardBanner({ reward }: { reward: Reward }) {
  const leveled = reward.levelAfter > reward.levelBefore;
  return (
    <div className="space-y-3">
      {leveled && (
        <div className="animate-[pulse_1.2s_ease-in-out_2] rounded-xl bg-gradient-to-r from-brand to-amber-500 p-5 text-center text-white shadow">
          <p className="text-xs font-semibold uppercase tracking-widest">Level up!</p>
          <p className="text-3xl font-extrabold">Level {reward.levelAfter}</p>
          <p className="text-sm opacity-90">{reward.rank}</p>
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-2 text-sm">
        <span className="rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-800">+{reward.xp} XP</span>
        {reward.streak > 0 && (
          <span className="rounded-full bg-orange-100 px-3 py-1 font-semibold text-orange-800">🔥 {reward.streak}-day streak</span>
        )}
      </div>
      {reward.badges.length > 0 && (
        <div className="space-y-2">
          <p className="text-center text-xs font-semibold uppercase tracking-wide text-muted">New badge{reward.badges.length > 1 ? "s" : ""}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {reward.badges.map((b) => (
              <div key={b.id} className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2">
                <span className="text-2xl">{b.icon}</span>
                <div className="text-left">
                  <p className="text-sm font-semibold">{b.name}</p>
                  <p className="text-xs text-muted">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
