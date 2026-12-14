import { skillGroups } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 py-20">
      <h2 className="text-3xl font-extrabold text-slate-900">Skills</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-indigo-600">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-lg bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}