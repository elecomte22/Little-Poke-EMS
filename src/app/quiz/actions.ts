"use server";

import { revalidatePath } from "next/cache";
import { requireProfile } from "@/lib/session";
import { buildReward, getStats } from "@/lib/stats";
import { EMPTY_STATS, type Reward } from "@/lib/gamify";

export type AnswerInput = { questionId: string; choiceIds: string[]; seconds: number };
export type QuizMode = "practice_exam" | "level_up" | "custom";
export type QuizResult = { attemptId?: string; correct: number; total: number; xp: number; reward?: Reward; error?: string };

const DAY = 86_400_000;

// Grades answers against the database (never trusts the client), stores the attempt,
// and schedules missed questions for spaced review.
export async function recordQuiz(certId: string, mode: QuizMode, answers: AnswerInput[]): Promise<QuizResult> {
  const { supabase, userId } = await requireProfile();
  if (!answers.length) return { correct: 0, total: 0, xp: 0, error: "No answers to save." };
  const ids = answers.map((a) => a.questionId);

  const { data: choices, error: cErr } = await supabase
    .from("question_choices").select("id, question_id, is_correct").in("question_id", ids);
  if (cErr) return { correct: 0, total: 0, xp: 0, error: cErr.message };

  const graded = answers.map((a) => {
    const right = (choices ?? []).filter((c) => c.question_id === a.questionId && c.is_correct).map((c) => c.id).sort();
    const picked = [...a.choiceIds].sort();
    return { ...a, isCorrect: right.length > 0 && right.length === picked.length && right.every((id, i) => id === picked[i]) };
  });
  const correct = graded.filter((g) => g.isCorrect).length;
  // 10 XP per correct answer, +25 for a perfect score on 5 or more questions, +20 for finishing an exam.
  const perfect = correct === graded.length && graded.length >= 5;
  const xp = correct * 10 + (perfect ? 25 : 0) + (mode === "practice_exam" ? 20 : 0);
  const now = new Date();
  const before = (await getStats(supabase, userId)) ?? EMPTY_STATS;

  const { data: attempt, error } = await supabase.from("attempts").insert({
    user_id: userId, cert_id: certId, mode, started_at: now.toISOString(), finished_at: now.toISOString(),
    score: correct / graded.length, xp,
  }).select("id").single();
  if (error || !attempt) return { correct, total: graded.length, xp: 0, error: error?.message ?? "Could not save." };

  await supabase.from("attempt_answers").insert(graded.map((g) => ({
    attempt_id: attempt.id, question_id: g.questionId, selected_choice_ids: g.choiceIds,
    is_correct: g.isCorrect, seconds_spent: Math.round(g.seconds),
  })));

  // Spaced review: misses come back tomorrow; hits double the interval and graduate after 16 days.
  const { data: queue } = await supabase.from("review_queue").select("question_id, interval_days").eq("user_id", userId).in("question_id", ids);
  const inQueue = new Map((queue ?? []).map((r) => [r.question_id as string, r.interval_days as number]));
  const upserts = [];
  const graduate: string[] = [];
  for (const g of graded) {
    if (!g.isCorrect) upserts.push({ user_id: userId, question_id: g.questionId, interval_days: 1, due_at: new Date(now.getTime() + DAY).toISOString() });
    else if (inQueue.has(g.questionId)) {
      const next = inQueue.get(g.questionId)! * 2;
      if (next > 16) graduate.push(g.questionId);
      else upserts.push({ user_id: userId, question_id: g.questionId, interval_days: next, due_at: new Date(now.getTime() + next * DAY).toISOString() });
    }
  }
  if (upserts.length) await supabase.from("review_queue").upsert(upserts);
  if (graduate.length) await supabase.from("review_queue").delete().eq("user_id", userId).in("question_id", graduate);

  const after = (await getStats(supabase, userId)) ?? before;
  revalidatePath("/dashboard");
  revalidatePath("/u/[username]", "page");
  return { attemptId: attempt.id, correct, total: graded.length, xp, reward: buildReward(before, after, xp) };
}
