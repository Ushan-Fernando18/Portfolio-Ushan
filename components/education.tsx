// components/education.tsx
import { GraduationCap, Calendar, BookOpen } from "lucide-react";

type Edu = {
  label: "Institution" | "School";
  school: string;
  degree: string;
  dates: string;
  courses: string[];
};

const education: Edu[] = [
  {
    label: "Institution",
    school: "Informatics Institute of Technology (University of Westminster)", 
            
    degree: "Bsc (Hons) Computer Science",
    dates: "Sept 2023 – Present",
    courses: [
      "Software Development I",
      "Software Development II", 
      "Web Design and Development", 
      "Computer Systems Fundamentals",
      "Trends in Computer Science",
      "Mathematics for Computing",
      "Object Oriented Programming",
      "Database Systems",
      "Advanced Client-Side Web Development",
      "Server-Side Web Development",
      "Client-Server Architectures",
      "Software Development Group Project",  
    ],
  },
  {
    label: "School", // ← changed
    school: "St. Peter's College Colombo 04", // ← changed
    degree: "Advanced Level • Physical Science",
    dates: "2008 – 2022",
    courses: ["Combined Mathematics", "Physics", "Chemistry", "GIT"],
  },
];

export default function Education() {
  return (
    <section id="education" className="bg-black py-20 px-6 scroll-mt-28" aria-label="Education">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="bg-gradient-to-r from-white to-blue-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Education
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-blue-500/70" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {education.map((e) => (
            <article
              key={e.school}
              className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6 shadow-xl shadow-black/10 backdrop-blur transition hover:border-blue-400/40"
            >
              <header className="mb-4">
                <div className="mb-2 flex items-center gap-2 text-blue-300">
                  <GraduationCap className="h-5 w-5" />
                  <span className="text-sm font-medium">{e.label}</span>
                </div>

                <h3 className="text-2xl font-semibold text-white">{e.school}</h3>

                <p className="mt-2 text-lg font-medium text-blue-300">{e.degree}</p>

                <p className="mt-1 flex items-center gap-2 text-sm italic text-zinc-400">
                  <Calendar className="h-4 w-4" />
                  {e.dates}
                </p>
              </header>

              <div>
                <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                  <BookOpen className="h-4 w-4 text-blue-300" />
                  Key Courses:
                </p>

                <div className="flex flex-wrap gap-2">
                  {e.courses.map((c) => (
                    <span
                      key={c}
                      className="rounded-md border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-sm text-blue-200"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
