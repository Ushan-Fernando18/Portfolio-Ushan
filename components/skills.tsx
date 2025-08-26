import { Code2, Database, Palette, Cloud, Smartphone, Zap } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    color: "from-blue-500/20 to-blue-500/5",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
    ],
  },
  {
    title: "Backend",
    icon: Cloud,
    color: "from-green-500/20 to-green-500/5",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "Java",
      "PHP",
      "Laravel",
      "REST APIs",
      "Spring Boot",
    ],
  },
  {
    title: "Database",
    icon: Database,
    color: "from-purple-500/20 to-purple-500/5",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    title: "Tools",
    icon: Palette,
    color: "from-orange-500/20 to-orange-500/5",
    skills: ["Git", "Postman", "VS Code", "IntelliJ IDEA", "Vercel"],
  },
  {
    title: "Mobile Development",
    icon: Smartphone,
    color: "from-cyan-500/20 to-cyan-500/5",
    skills: [
      "Flutter",
      "Dart",
      "Firebase Authentication",
      "Firestore (Database)",
      "Firebase Storage",
      "REST API Integration",
      "App Deployment (Android)",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-black">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="bg-gradient-to-r from-white to-blue-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Technical Skills
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
            A comprehensive toolkit for building modern, scalable web and mobile applications
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className={`rounded-2xl border border-white/10 bg-gradient-to-br ${category.color} p-6 hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/10 transition`}
              >
                {/* Header */}
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-lg bg-white/10 p-2">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                </div>

                {/* Skills badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300 hover:bg-blue-500/20 hover:text-white transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Always learning section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-6 py-3">
            <Zap className="h-5 w-5 text-blue-400" />
            <span className="font-medium text-blue-400">
              Always learning and exploring new technologies
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
