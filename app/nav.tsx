"use client";

import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/study", label: "Study" },
  { href: "/learn", label: "Roadmap" },
  { href: "/interview", label: "Practice" },
  { href: "/mock", label: "Mock" },
  { href: "/progress", label: "Progress" },
  { href: "/account", label: "Account" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="Main">
      {LINKS.map((l) => {
        const on = l.href === "/" ? path === "/" : path.startsWith(l.href);
        return (
          <a key={l.href} href={l.href} className={on ? "on" : ""} aria-current={on ? "page" : undefined}>
            {l.label}
          </a>
        );
      })}
    </nav>
  );
}
