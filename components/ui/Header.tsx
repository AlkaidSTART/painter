"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Header() {
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        navRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.2 },
      );
    },
    { scope: navRef },
  );

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
  ];

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-8 pointer-events-none"
    >
      <nav className="pointer-events-auto flex items-center p-1 bg-white/30 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)] rounded-full">
        {navLinks.map((link) => {
          const isActive = pathname === link.path;
          return (
            <Link
              key={link.path}
              href={link.path}
              className={`relative px-6 py-2 rounded-full text-[14px] font-medium tracking-wide transition-all duration-500 ease-out ${
                isActive
                  ? "text-gray-900"
                  : "text-gray-500 hover:text-gray-900 hover:bg-white/50"
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04] z-0" />
              )}
              <span className="relative z-10">{link.name}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
