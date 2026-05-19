"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { t, type Lang } from "@/lib/i18n";
import LangToggle from "@/components/LangToggle";

export default function SiteHeader({ lang = "zh" }: { lang?: Lang }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const s = t(lang);

  const LINKS = [
    { href: "/agents", label: s.navAgents },
    { href: "/roundtable", label: s.navRoundtable },
    { href: "/about", label: s.navAbout },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass hairline-top" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-2">
          <span className="font-serif text-lg tracking-wide text-parchment">
            {lang === "en" ? "Baijia" : "百家"}
          </span>
          <span className="text-lg font-light tracking-[0.3em] text-gold transition group-hover:text-gold-lt">
            AGORA
          </span>
        </Link>
        <div className="flex items-center gap-1 text-sm">
          {LINKS.map((l) => {
            const active =
              pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-4 py-2 transition ${
                  active ? "text-parchment" : "text-muted hover:text-parchment"
                }`}
              >
                {l.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-px gold-line transition-opacity duration-300 ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
          <LangToggle current={lang} />
        </div>
      </nav>
    </header>
  );
}
