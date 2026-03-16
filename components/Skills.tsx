import { skillCategories } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative">
      {/* Decorative dots left */}
      <div className="absolute left-4 top-1/3 grid grid-cols-3 gap-2 opacity-15">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[#a9b1d6]" />
        ))}
      </div>
      {/* Decorative dots bottom left */}
      <div className="absolute left-4 bottom-1/4 grid grid-cols-4 gap-2 opacity-15">
        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[#a9b1d6]" />
        ))}
      </div>
      {/* Geometric shapes */}
      <div className="absolute left-32 top-24 w-10 h-10 border border-purple-500/30 hidden lg:block" />
      <div className="absolute left-44 bottom-24 w-8 h-8 border border-purple-500/25 hidden lg:block" />
      <div className="absolute right-4 bottom-1/3 grid grid-cols-3 gap-2 opacity-15">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[#a9b1d6]" />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-12">
          <h2 className="font-mono text-white text-2xl">
            <span className="text-purple-400">#</span>skills
          </h2>
          <div className="h-px bg-purple-500/40 w-32 hidden sm:block" />
        </div>

        {/* Skills layout - decorative left + grid right */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left decorative pattern (visible on large screens) */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-56 h-56">
              {/* Dot matrix */}
              <div className="absolute top-0 left-0 grid grid-cols-5 gap-3 opacity-30">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#a9b1d6]" />
                ))}
              </div>
              <div className="absolute bottom-0 right-0 grid grid-cols-5 gap-3 opacity-30">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#a9b1d6]" />
                ))}
              </div>
              {/* Nested rectangles */}
              <div className="absolute top-8 left-10 w-16 h-16 border border-white/10" />
              <div className="absolute top-12 left-14 w-16 h-16 border border-purple-500/20" />
            </div>
          </div>

          {/* Skills grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="border border-white/10 bg-[#1e1e32] p-3"
              >
                <h3 className="font-mono text-white text-xs font-semibold mb-2 border-b border-white/10 pb-2">
                  {category.title}
                </h3>
                <ul className="space-y-0.5">
                  {category.skills.map((skill) => (
                    <li key={skill} className="font-mono text-[#a9b1d6] text-[11px] leading-relaxed">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
