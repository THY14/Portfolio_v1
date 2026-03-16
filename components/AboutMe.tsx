import Image from "next/image";

export default function AboutMe() {
  return (
    <section id="about-me" className="py-20 relative">
      {/* Left decorative bar */}
      <div className="absolute left-0 top-1/4 w-1.5 h-16 bg-purple-500/30" />
      {/* Right dots */}
      <div className="absolute right-6 top-1/3 grid grid-cols-4 gap-2 opacity-15">
        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[#a9b1d6]" />
        ))}
      </div>
      <div className="absolute right-6 bottom-1/4 grid grid-cols-4 gap-2 opacity-15">
        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[#a9b1d6]" />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-10">
          <h2 className="font-mono text-white text-2xl">
            <span className="text-purple-400">#</span>about-me
          </h2>
          <div className="h-px bg-purple-500/40 w-32 hidden sm:block" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left text */}
          <div className="space-y-4">
            <p className="font-mono text-white text-sm">Hello, i&apos;m Elias!</p>

            <p className="font-mono text-[#a9b1d6] text-sm leading-relaxed">
              I&apos;m a self-taught front-end developer based in Kyiv,
              Ukraine. I can develop responsive websites from scratch and raise
              them into modern user-friendly web experiences.
            </p>

            <p className="font-mono text-[#a9b1d6] text-sm leading-relaxed">
              Transforming my creativity and knowledge into a websites has been
              my passion for over a year. I have been helping various clients to
              establish their presence online. I always strive to learn about the
              newest technologies and frameworks.
            </p>

            <a
              href="#"
              className="inline-flex items-center gap-2 border border-white/30 text-white font-mono text-sm px-4 py-2 hover:bg-white/10 transition-colors mt-2"
            >
              Read more
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M1 5H13M9 1L13 5L9 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Right image */}
          <div className="relative flex justify-center md:justify-end">
            <div className="relative">
              {/* Dot decorations */}
              <div className="absolute -top-4 -right-4 grid grid-cols-4 gap-2 opacity-20 z-0">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#a9b1d6]" />
                ))}
              </div>
              <div className="absolute -bottom-4 -left-4 grid grid-cols-4 gap-2 opacity-20 z-0">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#a9b1d6]" />
                ))}
              </div>
              <Image
                src="/avatar.png"
                alt="Elias"
                width={280}
                height={360}
                className="object-contain relative z-10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
