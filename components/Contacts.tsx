import Image from "next/image";

export default function Contacts() {
  return (
    <section id="contacts" className="py-20 relative">
      {/* Left dots */}
      <div className="absolute left-4 top-1/3 grid grid-cols-3 gap-2 opacity-15">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[#a9b1d6]" />
        ))}
      </div>
      <div className="absolute left-4 bottom-1/3 grid grid-cols-3 gap-2 opacity-15">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[#a9b1d6]" />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-10">
          <h2 className="font-mono text-white text-2xl">
            <span className="text-purple-400">#</span>contacts
          </h2>
          <div className="h-px bg-purple-500/40 w-32 hidden sm:block" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left text */}
          <div className="space-y-3">
            <p className="font-mono text-[#a9b1d6] text-sm leading-relaxed max-w-xs">
              I&apos;m interested in freelance opportunities. However, if you
              have other request or question, don&apos;t hesitate to contact me
            </p>
          </div>

          {/* Right contact box */}
          <div className="border border-white/10 bg-[#1e1e32] p-5 max-w-xs">
            <h3 className="font-mono text-white text-sm font-semibold mb-4">
              Message me here
            </h3>
            <div className="space-y-3">
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-mono text-[#a9b1d6] text-xs hover:text-white transition-colors group"
              >
                <Image
                  src="/discord.svg"
                  alt="Discord"
                  width={18}
                  height={18}
                  className="opacity-70 group-hover:opacity-100 transition-opacity"
                />
                <span>!Elias#3519</span>
              </a>
              <a
                href="mailto:elias@elias.me"
                className="flex items-center gap-3 font-mono text-[#a9b1d6] text-xs hover:text-white transition-colors group"
              >
                <Image
                  src="/email.svg"
                  alt="Email"
                  width={18}
                  height={18}
                  className="opacity-70 group-hover:opacity-100 transition-opacity"
                />
                <span>elias@elias.me</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
