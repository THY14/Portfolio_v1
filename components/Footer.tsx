import Image from "next/image";

const mediaLinks = [
  { name: "GitHub", href: "#", icon: "/github.svg" },
  { name: "Figma", href: "#", icon: "/figma.svg" },
  { name: "Discord", href: "#", icon: "/discord.svg" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Left */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Image src="/github.svg" alt="logo" width={14} height={14} className="opacity-60" />
              <span className="font-mono text-white text-sm font-semibold">Elias</span>
              <span className="font-mono text-[#a9b1d6] text-xs">elias@elias-dev.ml</span>
            </div>
            <p className="font-mono text-[#a9b1d6] text-xs">Web designer and front-end developer</p>
          </div>

          {/* Right - Media */}
          <div className="space-y-3">
            <h4 className="font-mono text-white text-sm font-semibold">Media</h4>
            <div className="flex items-center gap-4">
              {mediaLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  aria-label={link.name}
                  className="opacity-50 hover:opacity-100 transition-opacity"
                >
                  <Image src={link.icon} alt={link.name} width={18} height={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 pt-4 border-t border-white/5 text-center">
          <p className="font-mono text-[#a9b1d6] text-xs">
            © Copyright 2022. Made by Elias
          </p>
        </div>
      </div>
    </footer>
  );
}
