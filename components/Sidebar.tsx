import Image from "next/image";

const sidebarLinks = [
  { name: "GitHub", href: "#", icon: "/github.svg" },
  { name: "Dribble", href: "#", icon: "/dribble.svg" },
  { name: "Figma", href: "#", icon: "/figma.svg" },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-5">
      {sidebarLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          aria-label={link.name}
          className="opacity-40 hover:opacity-100 transition-opacity"
        >
          <Image src={link.icon} alt={link.name} width={18} height={18} />
        </a>
      ))}
    </aside>
  );
}
