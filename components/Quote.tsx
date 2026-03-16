export default function Quote() {
  return (
    <section className="py-16 relative">
      {/* Right side decorative element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-16 bg-purple-500/30" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-lg mx-auto border border-white/10 bg-[#1e1e32] p-8 relative">
          {/* Opening quote */}
          <div className="absolute -top-4 left-6 text-4xl text-purple-400 font-serif leading-none select-none">
            ❝
          </div>

          <p className="font-mono text-white text-lg leading-relaxed mt-2">
            With great power comes great electricity bill
          </p>

          {/* Closing quote + attribution */}
          <div className="flex justify-end mt-4">
            <div className="text-right">
              <div className="text-2xl text-purple-400 font-serif leading-none mb-1 select-none">❞</div>
              <span className="font-mono text-[#a9b1d6] text-sm">- Dr. Who</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
