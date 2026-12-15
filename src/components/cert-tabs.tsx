import Link from "next/link";

// Switches between certifications that have content. Hidden when only one exists.
export function CertTabs({ certs, current, basePath }: { certs: string[]; current: string; basePath: string }) {
  if (certs.length < 2) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {certs.map((c) => (
        <Link key={c} href={`${basePath}?cert=${c}`}
          className={`rounded-full border px-3 py-1 text-sm ${c === current ? "border-brand bg-brand text-white" : "border-line bg-white"}`}>
          {c}
        </Link>
      ))}
    </div>
  );
}
