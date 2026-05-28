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
    { name: "Create", path: "/create" },
  ];

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex justify-end pt-8 pr-12 pointer-events-none"
    >
      <nav className="pointer-events-auto flex items-center gap-8">
        {navLinks.map((link) => {
          const isActive = pathname === link.path;
          return (
            <Link
              key={link.path}
              href={link.path}
              className={`relative text-sm tracking-wide transition-all duration-300 ease-out ${
                isActive
                  ? "text-gray-900 font-semibold"
                  : "text-gray-400 hover:text-gray-900"
              }`}
            >
              {link.name}
              {isActive && (
                <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gray-900 rounded-full" />
              )}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
