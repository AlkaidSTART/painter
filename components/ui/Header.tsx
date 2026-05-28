"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const NAV = [
  { name: "Home", path: "/", num: "01" },
  { name: "Explore", path: "/explore", num: "02" },
  { name: "Create", path: "/create", num: "03" },
];

export default function Header() {
  const pathname = usePathname();
  const railRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.from(".rail-item", {
        x: -20,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.15,
      });
      gsap.from(".rail-brand, .rail-spine", {
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
      });
    },
    { scope: railRef }
  );

  useGSAP(
    () => {
      const active = railRef.current?.querySelector<HTMLElement>(
        `[data-path="${pathname}"]`
      );
      if (!active || !indicatorRef.current) return;
      const railTop =
        railRef.current?.getBoundingClientRect().top ?? 0;
      const rect = active.getBoundingClientRect();
      gsap.to(indicatorRef.current, {
        y: rect.top - railTop + rect.height / 2 - 1,
        duration: 0.55,
        ease: "expo.out",
      });
    },
    { dependencies: [pathname] }
  );

  return (
    <header
      ref={railRef}
      className="fixed left-0 top-0 z-40 flex h-screen w-16 flex-col items-center justify-between border-r border-[#1a1a1a]/10 bg-[#f3efe7] py-6 md:w-20"
    >
      {/* brand */}
      <Link
        href="/"
        className="rail-brand grid h-10 w-10 place-items-center rounded-full bg-[#1a1a1a] font-serif text-base italic text-[#f3efe7]"
      >
        p
      </Link>

      {/* nav */}
      <nav className="relative flex flex-col items-center gap-7">
        <span
          ref={indicatorRef}
          aria-hidden
          className="pointer-events-none absolute left-[-14px] top-0 h-[2px] w-3 -translate-y-1/2 bg-[#1a1a1a]"
        />
        {NAV.map((link) => {
          const isActive = pathname === link.path;
          return (
            <Link
              key={link.path}
              href={link.path}
              data-path={link.path}
              className="rail-item group flex flex-col items-center gap-1"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.15em] transition ${
                  isActive ? "text-[#1a1a1a]" : "text-[#1a1a1a]/35"
                }`}
              >
                {link.num}
              </span>
              <span
                className={`[writing-mode:vertical-rl] rotate-180 font-mono text-[11px] uppercase tracking-[0.3em] transition ${
                  isActive
                    ? "text-[#1a1a1a]"
                    : "text-[#1a1a1a]/45 group-hover:text-[#1a1a1a]"
                }`}
              >
                {link.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* spine wordmark */}
      <div className="rail-spine [writing-mode:vertical-rl] rotate-180 font-mono text-[10px] uppercase tracking-[0.4em] text-[#1a1a1a]/40">
        painter · studio
      </div>
    </header>
  );
}
