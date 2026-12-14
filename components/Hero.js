import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="py-28 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
        {profile.role}
      </p>
      <h1 className="mt-4 text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
        Hi, I'm {profile.name}
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600">{profile.intro}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href="#projects" className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700">
          View my work
        </a>
        <a href="#contact" className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900 hover:border-indigo-600">
          Hire me
        </a>
      </div>
    </section>
  );
}