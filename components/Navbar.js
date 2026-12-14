import { profile } from "@/data/portfolio";

const links = ["About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  return (
    <header className="sticky top-4 z-10 px-4">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/80 px-5 py-3 shadow-sm backdrop-blur">
        <a href="#home" className="text-lg font-extrabold text-indigo-600">{profile.name}</a>
        <div className="flex flex-wrap gap-1 text-sm font-medium text-slate-600">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="rounded-lg px-3 py-2 hover:bg-indigo-50 hover:text-indigo-600">
              {link}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}