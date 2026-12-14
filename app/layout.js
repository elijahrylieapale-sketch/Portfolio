import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profile } from "@/data/portfolio";
import "./globals.css";

export const metadata = {
  title: `${profile.name} | Portfolio`,
  description: profile.intro,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className="bg-slate-50 pt-4 font-sans text-slate-800 antialiased">
        <Navbar />
        <main className="mx-auto max-w-5xl px-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}