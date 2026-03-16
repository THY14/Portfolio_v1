import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative">
      {/* Left decorative dots */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 grid grid-cols-3 gap-2 opacity-20 pl-4">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[#a9b1d6]" />
        ))}
      </div>
      {/* Right decorative element */}
      <div className="absolute right-0 top-1/3 w-1.5 h-20 bg-purple-500/30" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <h2 className="font-mono text-white text-2xl">
              <span className="text-purple-400">#</span>projects
            </h2>
            <div className="h-px bg-purple-500/40 w-32 hidden sm:block" />
          </div>
          <a
            href="#"
            className="font-mono text-[#a9b1d6] text-sm hover:text-white transition-colors flex items-center gap-2"
          >
            View all
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
              <path d="M1 5H15M11 1L15 5L11 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
