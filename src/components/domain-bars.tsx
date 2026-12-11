import type { Domain, DomainProgress } from "@/lib/types";

// Accuracy per exam domain. Domains with no answers yet show as empty.
export function DomainBars({ domains, progress }: { domains: Domain[]; progress: DomainProgress[] }) {
  return (
    <ul className="space-y-3">
      {domains.map((d) => {
        const p = progress.find((x) => x.domain_id === d.id);
        const pct = p && p.answered > 0 ? Math.round((p.correct / p.answered) * 100) : null;
        return (
          <li key={d.id}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium">{d.name}</span>
              <span className="text-muted">
                {pct === null ? "Not started" : `${pct}% · ${p!.answered} answered`}
              </span>
            </div>
            <div className="h-2 rounded-full bg-paper">
              <div
                className={`h-2 rounded-full ${pct !== null && pct >= 70 ? "bg-ok" : "bg-brand"}`}
                style={{ width: `${pct ?? 0}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
