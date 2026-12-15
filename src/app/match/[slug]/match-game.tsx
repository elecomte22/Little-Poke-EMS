"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { recordMatch } from "../actions";
import { shuffle } from "@/lib/shuffle";
import type { MatchingPair } from "@/lib/types";
import type { Reward } from "@/lib/gamify";
import { RewardBanner } from "@/components/reward-banner";

type Props = { certId: string; title: string; pairs: MatchingPair[]; matchOrder: MatchingPair[] };

// Click a term, then its match. Correct pairs lock in; wrong picks count as mistakes.
export function MatchGame({ certId, title, pairs, matchOrder }: Props) {
  const [round, setRound] = useState(0);
  // Pairs arrive pre-shuffled from the server; replays reshuffle in the click handler.
  const [terms, setTerms] = useState<MatchingPair[]>(pairs);
  const [matches, setMatches] = useState<MatchingPair[]>(() => [...matchOrder]);
  const [term, setTerm] = useState<string | null>(null);
  const [solved, setSolved] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [saved, setSaved] = useState<string | null>(null);
  const [reward, setReward] = useState<Reward | null>(null);
  const savedRound = useRef(-1);
  const done = solved.size === pairs.length;

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [done, round]);

  useEffect(() => {
    if (!done || savedRound.current === round) return;
    savedRound.current = round;
    recordMatch(certId, pairs.length, mistakes, seconds).then((r) => {
      setSaved(r.error ? `Could not save: ${r.error}` : "");
      setReward(r.reward ?? null);
    });
  }, [done, round, certId, pairs.length, mistakes, seconds]);

  function pickMatch(id: string) {
    if (!term || solved.has(id)) return;
    if (id === term) {
      setSolved(new Set([...solved, id]));
      setTerm(null);
    } else {
      setMistakes((m) => m + 1);
      setWrong(id);
      setTimeout(() => setWrong(null), 500);
    }
  }

  function replay() {
    setSolved(new Set()); setTerm(null); setMistakes(0); setSeconds(0); setSaved(null); setReward(null);
    setTerms(shuffle(pairs));
    setMatches(shuffle(pairs));
    setRound((r) => r + 1);
  }

  const cell = "w-full rounded-lg border px-3 py-3 text-left text-sm transition";
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">{title}</h1>
        <div className="flex gap-4 text-sm text-muted">
          <span>{solved.size}/{pairs.length} matched</span>
          <span>{mistakes} mistakes</span>
          <span>{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</span>
        </div>
      </div>

      {done ? (
        <div className="card space-y-3 text-center">
          <p className="text-4xl font-extrabold text-ok">All matched!</p>
          <p className="text-muted">{mistakes} mistakes in {seconds} seconds. {saved ?? "Saving..."}</p>
          {reward && <RewardBanner reward={reward} />}
          <div className="flex justify-center gap-2">
            <button className="btn-ghost" onClick={replay}>Play again</button>
            <Link href="/match" className="btn">More games</Link>
          </div>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted">Pick a term on the left, then its match on the right.</p>
          <div className="grid grid-cols-2 gap-3">
            <ul className="space-y-2">
              {terms.map((p) => (
                <li key={p.id}>
                  <button type="button" disabled={solved.has(p.id)} onClick={() => setTerm(p.id)}
                    className={`${cell} font-medium ${solved.has(p.id) ? "border-ok bg-ok/10 text-ok"
                      : term === p.id ? "border-brand bg-brand/10" : "border-line bg-white hover:bg-paper"}`}>
                    {p.term}
                  </button>
                </li>
              ))}
            </ul>
            <ul className="space-y-2">
              {matches.map((p) => (
                <li key={p.id}>
                  <button type="button" disabled={solved.has(p.id)} onClick={() => pickMatch(p.id)}
                    className={`${cell} ${solved.has(p.id) ? "border-ok bg-ok/10 text-ok"
                      : wrong === p.id ? "border-brand bg-brand/20" : "border-line bg-white hover:bg-paper"}`}>
                    {p.match}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
