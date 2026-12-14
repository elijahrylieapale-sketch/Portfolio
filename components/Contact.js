import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 py-20 text-center">
      <h2 className="text-3xl font-bold text-slate-900">Contact me</h2>
      <p className="mt-4 text-slate-600">Feel free to reach out or check my work on GitHub.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href={`mailto:${profile.email}`} className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700">
          Email me
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900 hover:border-indigo-600">
          GitHub
        </a>
      </div>
      <p className="mt-6 break-all text-sm text-slate-500">{profile.email}</p>
    </section>
  );
}