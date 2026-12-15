"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import { recordQuiz, type AnswerInput, type QuizMode, type QuizResult } from "./actions";
import type { Question } from "@/lib/types";
import { RewardBanner } from "@/components/reward-banner";

type Props = { certId: string; mode: QuizMode; title: string; questions: Question[]; tutor: boolean };

export function QuizRunner({ certId, mode, title, questions, tutor }: Props) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<AnswerInput[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [saving, startSaving] = useTransition();
  const shownAt = useRef<number | null>(null);

  const q = questions[index];
  const done = answers.length === questions.length;

  function elapsed() {
    const start = shownAt.current ?? performance.now();
    shownAt.current = performance.now();
    return (performance.now() - start) / 1000;
  }

  function commit(choiceId: string) {
    const next = [...answers, { questionId: q.id, choiceIds: [choiceId], seconds: elapsed() }];
    setAnswers(next);
    return next;
  }

  function finish(all: AnswerInput[]) {
    startSaving(async () => setResult(await recordQuiz(certId, mode, all)));
  }

  function onSubmit() {
    if (!picked) return;
    if (tutor) { setRevealed(true); return; }
    const all = commit(picked);
    if (all.length === questions.length) finish(all);
    else { setIndex(index + 1); setPicked(null); }
  }

  function onNext() {
    const all = commit(picked!);
    setRevealed(false);
    setPicked(null);
    if (all.length === questions.length) finish(all);
    else setIndex(index + 1);
  }

  if (!questions.length) {
    return (
      <div className="card space-y-3">
        <h1 className="text-xl font-bold">No questions here yet</h1>
        <p className="text-muted">Try a different topic, or come back after you miss a few for review.</p>
        <Link href="/quiz" className="btn">Back to quizzes</Link>
      </div>
    );
  }

  if (done) {
    return <Results questions={questions} answers={answers} result={result} saving={saving} title={title} />;
  }

  const correctId = q.question_choices.find((c) => c.is_correct)?.id;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>{title}</span>
        <span>Question {index + 1} of {questions.length}</span>
      </div>
      <div className="h-1.5 rounded-full bg-line">
        <div className="h-1.5 rounded-full bg-brand transition-all" style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>
      <div className="card space-y-4">
        <h2 className="text-lg font-semibold leading-snug">{q.stem}</h2>
        <ul className="space-y-2">
          {q.question_choices.map((c, i) => {
            let tone = picked === c.id ? "border-brand bg-brand/5" : "border-line hover:bg-paper";
            if (revealed && c.id === correctId) tone = "border-ok bg-ok/10";
            else if (revealed && c.id === picked) tone = "border-brand bg-brand/10";
            return (
              <li key={c.id}>
                <button type="button" disabled={revealed} onClick={() => setPicked(c.id)}
                  className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left ${tone}`}>
                  <span className="font-semibold text-muted">{String.fromCharCode(65 + i)}.</span>
                  <span>{c.label}</span>
                </button>
                {revealed && c.rationale && (c.id === picked || c.id === correctId) && (
                  <p className="px-4 pt-1 text-sm text-muted">{c.rationale}</p>
                )}
              </li>
            );
          })}
        </ul>
        {revealed && (
          <div className={`rounded-lg p-4 text-sm ${picked === correctId ? "bg-ok/10" : "bg-brand/5"}`}>
            <p className="font-semibold">{picked === correctId ? "Correct" : "Not quite"}</p>
            {q.explanation && <p className="mt-1">{q.explanation}</p>}
          </div>
        )}
        <div className="flex justify-end">
          {revealed
            ? <button className="btn" onClick={onNext}>{index + 1 === questions.length ? "See results" : "Next question"}</button>
            : <button className="btn" disabled={!picked} onClick={onSubmit}>{tutor ? "Check answer" : index + 1 === questions.length ? "Finish" : "Next"}</button>}
        </div>
      </div>
    </div>
  );
}

function Results({ questions, answers, result, saving, title }: {
  questions: Question[]; answers: AnswerInput[]; result: QuizResult | null; saving: boolean; title: string;
}) {
  const rows = questions.map((q) => {
    const a = answers.find((x) => x.questionId === q.id);
    const correct = q.question_choices.find((c) => c.is_correct);
    const chosen = q.question_choices.find((c) => c.id === a?.choiceIds[0]);
    return { q, correct, chosen, ok: chosen?.id === correct?.id };
  });
  const score = rows.filter((r) => r.ok).length;
  const pct = Math.round((score / rows.length) * 100);
  return (
    <div className="space-y-4">
      <div className="card space-y-2 text-center">
        <p className="text-sm text-muted">{title}</p>
        <p className={`text-5xl font-extrabold ${pct >= 70 ? "text-ok" : "text-brand"}`}>{pct}%</p>
        <p className="text-muted">{score} of {rows.length} correct</p>
        {saving && <p className="text-sm text-muted">Saving...</p>}
        {result?.error && <p className="text-sm text-brand">Could not save: {result.error}</p>}
        {result?.reward && <RewardBanner reward={result.reward} />}
        {result && !result.error && score < rows.length && <p className="text-xs text-muted">Misses were added to your review queue.</p>}
        <div className="flex justify-center gap-2 pt-2">
          <Link href="/quiz" className="btn-ghost">New quiz</Link>
          <Link href="/dashboard" className="btn">Dashboard</Link>
        </div>
      </div>
      <div className="space-y-3">
        {rows.map(({ q, correct, chosen, ok }, i) => (
          <details key={q.id} className="card p-4" open={!ok}>
            <summary className="cursor-pointer font-medium">
              <span className={ok ? "text-ok" : "text-brand"}>{ok ? "✓" : "✗"}</span> {i + 1}. {q.stem}
            </summary>
            <div className="mt-3 space-y-1 text-sm">
              {!ok && <p><span className="text-muted">Your answer:</span> {chosen?.label ?? "none"}</p>}
              <p><span className="text-muted">Correct answer:</span> {correct?.label}</p>
              {q.explanation && <p className="text-muted">{q.explanation}</p>}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
