// components/Hero.tsx
import { ArrowDown, Download, MapPin, Globe2, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-start justify-center overflow-hidden bg-black pt-28 scroll-mt-28"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-black to-fuchsia-500/10" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 text-center text-white">
        {/* Profile image */}
        <div className="mb-8">
          <div className="mx-auto h-32 w-32 rounded-full bg-gradient-to-br from-blue-500 to-fuchsia-500 p-1">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-zinc-900">
              <img
                src="/professional-headshot.png"
                alt="Profile"
                className="h-28 w-28 rounded-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Name */}
        <h1 className="mb-6 bg-gradient-to-r from-white via-blue-300 to-fuchsia-300 bg-clip-text text-5xl font-bold text-transparent md:text-7xl">
          Ushan Fernando
        </h1>

        {/* Tagline */}
        <p className="mx-auto mb-8 max-w-3xl text-xl leading-relaxed text-zinc-300 md:text-2xl">
          Full-Stack & Mobile Developer focused on clean UX, scalable APIs, and
          reliable deployments — I build fast, accessible web & mobile apps
          using modern frameworks and cloud services.
        </p>

        {/* CTAs */}
        <div className="mb-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-transparent px-8 py-3 text-lg font-medium text-white transition hover:scale-[1.02] hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Get In Touch
          </a>

          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-xl bg-blue-500 px-8 py-3 text-lg font-medium text-white transition hover:scale-[1.02] hover:bg-blue-500/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            View Projects
          </a>

          <a
            href="/Ushan_Fernando_Resume.pdf"
            download
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-transparent px-8 py-3 text-lg font-medium text-white transition hover:scale-[1.02] hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Download Resume (PDF)"
          >
            <Download className="h-5 w-5" />
            Download Resume
          </a>
        </div>

        {/* ===== About Me (single card) ===== */}
        <div className="mx-auto max-w-5xl">
          <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6 text-left shadow-xl shadow-black/10 backdrop-blur md:p-8">
            <h3 className="mb-3 bg-gradient-to-r from-white to-blue-300 bg-clip-text text-2xl font-semibold text-transparent">
              About Me
            </h3>

            <p className="text-zinc-300 leading-relaxed">
              I’m a Computer Science undergraduate and full-stack & mobile developer who loves turning ideas into reliable, user-focused products.
               I build modern web and mobile apps end-to-end—from polished, accessible interfaces to scalable APIs and solid data layers. 
               I thrive in collaborative teams, enjoy breaking down complex problems, and write clean, efficient code that ships with confidence.
                Always learning and improving, I’m excited to take on challenging projects and create impactful solutions with talented people.
            </p>

            {/* meta chips */}
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300">
                <MapPin className="h-4 w-4 text-blue-300" />
                Colombo, Sri Lanka
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300">
                <Globe2 className="h-4 w-4 text-blue-300" />
                Available for Remote
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300">
                <Sparkles className="h-4 w-4 text-blue-300" />
                Open to Opportunities
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-10 animate-bounce">
          <ArrowDown className="mx-auto h-6 w-6 text-zinc-400" />
        </div>
      </div>

      {/* Decorative blobs */}
      <div className="pointer-events-none absolute left-10 top-20 h-20 w-20 rounded-full bg-blue-500/20 blur-xl" />
      <div className="pointer-events-none absolute bottom-20 right-10 h-32 w-32 rounded-full bg-fuchsia-500/20 blur-xl" />
    </section>
  );
}
