import Link from "next/link";

const levels = ["EMR", "EMT", "AEMT", "Paramedic", "CCP-C", "FP-C", "TP-C", "CP-C"];
const features = [
  ["Practice exams", "NREMT- and IBSC-style tests weighted by domain, with rationales for every answer."],
  ["Level-up quizzes", "Ten quick questions a day that adapt to your weak spots."],
  ["Progress by domain", "See exactly where you stand in airway, cardiology, trauma, medical and operations."],
  ["Peer-validated questions", "Licensed medics flag questions so the bank stays accurate."],
];

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="space-y-5 py-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Study smarter for every <span className="text-brand">prehospital</span> exam.
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted">
          From EMR through Paramedic and on to critical care and flight. Practice tests, quick quizzes,
          videos and current literature, all in one place.
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/login?mode=signup" className="btn">Create free account</Link>
          <Link href="/login" className="btn-ghost">Sign in</Link>
        </div>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {levels.map((l) => (
            <span key={l} className="rounded-full border border-line bg-white px-3 py-1 text-sm">{l}</span>
          ))}
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2">
        {features.map(([title, body]) => (
          <div key={title} className="card">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-muted">{body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
