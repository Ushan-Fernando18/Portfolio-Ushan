import { Github, FolderGit2 } from "lucide-react";

type Project = {
  id: number;
  title: string;
  summary: string;
  image: string; // kept for compatibility, not used
  technologies: string[];
  liveUrl: string; // kept for compatibility, not used
  githubUrl: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Sri Route Mobile App",
    summary:
      "Sri Route is a feature-rich spiritual travel app designed to help users explore religious sites, plan pilgrimages, and gain cultural insights. With AI-powered planning, virtual tours, and a gamified experience, Sri Route makes every journey meaningful.",
    image: "/modern-dashboard.png",
    technologies: ["Flutter", "Dart", "Firebase"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/DaphneKodithuwakku/sriroute-frontend",
  },
  {
    id: 2,
    title: "Personal Finance Tracker",
    summary:
      "A Python-based Personal Finance Tracker that allows users to add, update, delete, and view transactions with a clear expense summary.",
    image: "/chat-application-interface.png",
    technologies: ["Python", "TKinter"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Ushan-Fernando18/Python_Coursework/tree/main",
  },
  {
    id: 3,
    title: "Bookstore REST API",
    summary:
      "A Java-based RESTful API built with JAX-RS to manage books, authors, customers, carts, and orders. Implements core REST principles with JSON data handling, in-memory storage, and exception management. Tested with Postman to simulate real-world e-commerce workflows.",
    image: "/kanban-board-interface.png",
    technologies: ["Java","JAX-RS", "RESTful API" , "JSON", "Postman"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Ushan-Fernando18/bookstore-api",
  },
  {
    id: 4,
    title: "Estate Agent Web Application",
    summary:
      "A responsive React-based SPA that enables users to search and view properties by type, price, bedrooms, date, and location. Includes property detail pages with image galleries, floor plans, and Google Maps integration. Features favourites management with drag-and-drop, local storage, and a responsive design.",
    image: "/weather-app-interface.png",
    technologies: ["React","JavaScript", "JSON"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/project",
  },

  {
    id: 5,
    title: "Real-Time Event Ticketing System",
    summary:
      "A Ticketing System built with a React frontend and a Spring Boot backend, designed to handle real-time operations smoothly. The application supports creating, updating, and tracking tickets while ensuring fast communication between the client and server. The system provides an efficient way to manage support workflows and streamline ticket resolution.",
    image: "/weather-app-interface.png",
    technologies: ["Java","React", "Spring Boot"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/project",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            Featured Projects
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">
            A collection of projects showcasing my skills in web development,
            mobile apps, and modern technologies.
          </p>
        </div>

        {/* 2 cards per row */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-zinc-900/50 p-8 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-zinc-900/70 hover:shadow-lg focus-within:ring-2 focus-within:ring-blue-500"
            >
              {/* Decorative top gradient line */}
              <span className="pointer-events-none absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-blue-500/60 via-fuchsia-500/60 to-blue-500/60 opacity-60" />

              {/* Header with icon */}
              <div className="mb-6 flex items-start gap-4">
                <div className="rounded-lg bg-blue-500/15 p-3 ring-1 ring-white/10">
                  <FolderGit2 className="h-7 w-7 text-blue-300" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-white transition-colors group-hover:text-blue-400">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-300">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Tech chips */}
              <div className="mb-8 flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-zinc-800/80 px-3 py-1.5 text-sm text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Only GitHub button */}
              <div className="mt-auto">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-base font-medium text-slate-200 transition hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <Github className="h-5 w-5" />
                  View on GitHub
                </a>
              </div>

              {/* Glow effect on hover */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-blue-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
