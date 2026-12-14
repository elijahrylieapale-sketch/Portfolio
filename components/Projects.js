import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 py-20">
      <h2 className="text-3xl font-bold text-slate-900">Projects</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {projects.map((project) => (
          <div key={project.title} className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <h3 className="font-semibold text-slate-900">{project.title}</h3>
            <p className="mt-3 inline-block rounded-full bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-600">
              Coming soon
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}