// components/Footer.tsx
import { Github, Linkedin, Mail } from "lucide-react";

const GITHUB_URL = "https://github.com/Ushan-Fernando18";
const LINKEDIN_URL = "https://www.linkedin.com/in/ushan-fernando18/";
const EMAIL = "ushanfernando18@gmail.com";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-white/10 bg-gradient-to-b from-transparent to-black/70">
      {/* ↓ smaller container padding, narrower width */}
      <div className="mx-auto max-w-4xl px-4 py-6 text-center">
        {/* name a bit bigger */}
        <h3 className="bg-gradient-to-r from-blue-400 to-fuchsia-400 bg-clip-text text-2xl font-semibold text-transparent">
          Ushan Fernando
        </h3>
        {/* role a bit bigger */}
        <p className="mt-1 text-sm text-zinc-400">Full-Stack & Mobile Developer</p>

        {/* tighter icon row */}
        <div className="mt-3 flex justify-center gap-4">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="group rounded-full bg-zinc-900 p-2 transition hover:bg-blue-500"
          >
            <Github className="h-5 w-5 text-zinc-300 transition group-hover:text-white" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="group rounded-full bg-zinc-900 p-2 transition hover:bg-blue-500"
          >
            <Linkedin className="h-5 w-5 text-zinc-300 transition group-hover:text-white" />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            aria-label="Email"
            className="group rounded-full bg-zinc-900 p-2 transition hover:bg-blue-500"
          >
            <Mail className="h-5 w-5 text-zinc-300 transition group-hover:text-white" />
          </a>
        </div>

        {/* slimmer divider */}
        <hr className="my-4 border-white/10" />

        {/* tiny copyright, but a touch bigger than before */}
        <p className="text-xs sm:text-sm leading-none text-zinc-500">
          © {year} Ushan Fernando. Built with{" "}
          <a
            // href="https://nextjs.org"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-white/20 hover:text-zinc-300"
          >
            Next.js
          </a>{" "}
          &{" "}
          <a
            // href="https://tailwindcss.com"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-white/20 hover:text-zinc-300"
          >
            Tailwind CSS
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
