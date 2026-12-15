// Levels, ranks and badges. Everything is derived from profile_stats(), so nothing
// extra needs to be stored and old attempts count retroactively.

export type Stats = {
  xp: number; quizzes: number; exams: number; exams_passed: number; games: number; flawless_games: number;
  perfect_quizzes: number; answered: number; correct: number; active_days: number; best_streak: number;
  current_streak: number; modules_mastered: number; modules_total: number;
  recent: { mode: string; score: number | null; xp: number; finished_at: string }[];
};

export const EMPTY_STATS: Stats = {
  xp: 0, quizzes: 0, exams: 0, exams_passed: 0, games: 0, flawless_games: 0, perfect_quizzes: 0, answered: 0,
  correct: 0, active_days: 0, best_streak: 0, current_streak: 0, modules_mastered: 0, modules_total: 0, recent: [],
};

// XP needed to reach a level: 0, 100, 300, 600, 1000, 1500 ... (each level costs 100 more than the last).
export const xpForLevel = (level: number) => 50 * level * (level - 1);

export function levelFor(xp: number) {
  let level = 1;
  while (xp >= xpForLevel(level + 1)) level++;
  const floor = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return { level, rank: rankFor(level), floor, next, into: xp - floor, needed: next - floor, pct: Math.round(((xp - floor) / (next - floor)) * 100) };
}

const RANKS: [number, string][] = [
  [1, "Rookie"], [3, "Probie"], [5, "Third Rider"], [8, "Partner"], [12, "Crew Lead"],
  [16, "Preceptor"], [20, "Field Supervisor"], [25, "Chief"], [30, "Legend"],
];
export function rankFor(level: number) {
  return [...RANKS].reverse().find(([min]) => level >= min)![1];
}

export type Badge = { id: string; icon: string; name: string; desc: string; goal: number; value: (s: Stats) => number };

export const BADGES: Badge[] = [
  { id: "first-shift", icon: "🚑", name: "First Shift", desc: "Finish your first quiz or game", goal: 1, value: (s) => s.quizzes + s.exams + s.games },
  { id: "regular", icon: "📋", name: "Regular", desc: "Finish 10 quizzes", goal: 10, value: (s) => s.quizzes },
  { id: "frequent-flyer", icon: "🔁", name: "Frequent Flyer", desc: "Finish 50 quizzes", goal: 50, value: (s) => s.quizzes },
  { id: "perfect-call", icon: "🎯", name: "Perfect Call", desc: "Score 100% on a quiz", goal: 1, value: (s) => s.perfect_quizzes },
  { id: "sharpshooter", icon: "🏹", name: "Sharpshooter", desc: "Score 100% on 10 quizzes", goal: 10, value: (s) => s.perfect_quizzes },
  { id: "test-day", icon: "📝", name: "Test Day", desc: "Finish a practice exam", goal: 1, value: (s) => s.exams },
  { id: "board-ready", icon: "🎓", name: "Board Ready", desc: "Pass 3 practice exams with 70% or better", goal: 3, value: (s) => s.exams_passed },
  { id: "matchmaker", icon: "🧩", name: "Matchmaker", desc: "Finish 5 matching games", goal: 5, value: (s) => s.games },
  { id: "flawless", icon: "✨", name: "Flawless", desc: "Finish a matching game with no mistakes", goal: 1, value: (s) => s.flawless_games },
  { id: "century", icon: "💯", name: "Century", desc: "Answer 100 questions", goal: 100, value: (s) => s.answered },
  { id: "thousand-calls", icon: "🏆", name: "Thousand Calls", desc: "Answer 1,000 questions", goal: 1000, value: (s) => s.answered },
  { id: "on-shift", icon: "🔥", name: "On Shift", desc: "Study 3 days in a row", goal: 3, value: (s) => s.best_streak },
  { id: "full-rotation", icon: "📅", name: "Full Rotation", desc: "Study 7 days in a row", goal: 7, value: (s) => s.best_streak },
  { id: "module-master", icon: "⭐", name: "Module Master", desc: "Get every question in a module right", goal: 1, value: (s) => s.modules_mastered },
  { id: "all-domains", icon: "🩺", name: "Well Rounded", desc: "Master every module", goal: 12, value: (s) => s.modules_mastered },
];

export function badgeProgress(s: Stats) {
  return BADGES.map((b) => {
    const v = Math.min(b.value(s), b.goal);
    return { ...b, current: v, earned: v >= b.goal };
  });
}

export function newlyEarned(before: Stats, after: Stats) {
  return BADGES.filter((b) => b.value(before) < b.goal && b.value(after) >= b.goal)
    .map(({ id, icon, name, desc }) => ({ id, icon, name, desc }));
}

export type Reward = {
  xp: number;
  levelBefore: number;
  levelAfter: number;
  rank: string;
  badges: { id: string; icon: string; name: string; desc: string }[];
  streak: number;
};
