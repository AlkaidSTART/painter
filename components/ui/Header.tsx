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
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 },
      );
    },
    { scope: navRef },
  );

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Login", path: "/login" },
  ];

  return (
    <div
      ref={navRef}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none"
    >
      <nav className="pointer-events-auto bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg shadow-gray-200/50 rounded-full px-2 py-2 flex items-center gap-2">
        {navLinks.map((link) => {
          const isActive = pathname === link.path;
          return (
            <Link
              key={link.path}
              href={link.path}
              className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 ${
                isActive
                  ? "text-white"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/50"
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-[#7C6CFF] rounded-full shadow-md z-0" />
              )}
              <span className="relative z-10">{link.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
