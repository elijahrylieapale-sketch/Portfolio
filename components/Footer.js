import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="py-8 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} {profile.name}. All rights reserved.
    </footer>
  );
}