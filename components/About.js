import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="scroll-mt-28 py-20">
      <h2 className="text-3xl font-bold text-slate-900">About me</h2>
      <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-slate-600">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <dl className="mt-10 grid gap-4 sm:grid-cols-3">
        {profile.details.map((detail) => (
          <div key={detail.label} className="rounded-xl border border-slate-200 bg-white p-5">
            <dt className="text-sm font-medium text-indigo-600">{detail.label}</dt>
            <dd className="mt-1 font-semibold text-slate-900">{detail.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}