"use client";

import Image from "next/image";

export default function Hero() {
  const scrollToContact = () => {
    const el = document.getElementById("contacts");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-14 relative overflow-hidden">
      {/* Background decorative dots */}
      <div className="absolute right-8 top-32 grid grid-cols-5 gap-2 opacity-20">
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[#a9b1d6]" />
        ))}
      </div>
      <div className="absolute right-8 bottom-32 grid grid-cols-5 gap-2 opacity-20">
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[#a9b1d6]" />
        ))}
      </div>

      {/* Purple geometric shapes */}
      <div className="absolute right-52 top-24 w-12 h-12 border border-purple-500/40 rotate-12" />
      <div className="absolute right-40 top-36 w-8 h-8 border border-purple-500/30" />

      <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center py-20">
        {/* Left content */}
        <div className="space-y-6">
          <h1 className="font-mono text-3xl md:text-4xl leading-tight text-white">
            Elias is a{" "}
            <span className="text-green-400">web designer</span>
            {" "}and
            <br />
            <span className="text-purple-400">front-end developer</span>
          </h1>

          <p className="text-[#a9b1d6] font-mono text-sm leading-relaxed max-w-sm">
            He crafts responsive websites where technologies
            <br />
            meet creativity
          </p>

          <button
            onClick={scrollToContact}
            className="border border-white/30 text-white font-mono text-sm px-4 py-2 hover:bg-white/10 transition-colors"
          >
            Contact me!!
          </button>
        </div>

        {/* Right - avatar */}
        <div className="relative flex justify-center md:justify-end">
          <div className="relative">
            <Image
              src="/avatar.png"
              alt="Elias"
              width={320}
              height={400}
              className="object-contain relative z-10"
              priority
            />
            {/* Currently working badge */}
            <div className="absolute -bottom-2 left-0 right-0 flex justify-center z-20">
              <div className="bg-[#252540] border border-white/10 px-4 py-2 font-mono text-xs text-[#a9b1d6] flex items-center gap-2 whitespace-nowrap">
                <span className="w-2 h-2 bg-purple-400 inline-block flex-shrink-0" />
                Currently working on{" "}
                <span className="text-white font-bold">Portfolio</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
