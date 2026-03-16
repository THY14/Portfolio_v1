import Image from "next/image";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="border border-white/10 bg-[#1e1e32] flex flex-col hover:border-purple-500/40 transition-colors group">
      {/* Project image */}
      <div className="relative h-44 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Tags */}
      <div className="px-4 pt-3 pb-1">
        <p className="font-mono text-[10px] text-[#a9b1d6] leading-relaxed">
          {project.tags.join("  ")}
        </p>
      </div>

      {/* Title & description */}
      <div className="px-4 pb-3 flex-1">
        <h3 className="font-mono text-white text-base font-semibold leading-snug">
          {project.title}
        </h3>
        <p className="font-mono text-[#a9b1d6] text-xs mt-1">{project.description}</p>
      </div>

      {/* Buttons */}
      <div className="px-4 pb-4 flex gap-2 flex-wrap">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 text-white font-mono text-xs px-3 py-1.5 flex items-center gap-1.5 hover:bg-white/10 transition-colors"
          >
            Live
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              <path d="M1 5H13M9 1L13 5L9 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        )}
        {project.cachedUrl && (
          <a
            href={project.cachedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 text-white font-mono text-xs px-3 py-1.5 flex items-center gap-1.5 hover:bg-white/10 transition-colors"
          >
            Cached
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M9 3L12 6L9 9M3 6H12M6 1H1V11H6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}
