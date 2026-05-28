"use client";

import { useRef, useState, useMemo } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type Plate = {
  id: string;
  title: string;
  author: string;
  tag: string;
  mood: string;
  img: string;
  ratio: "tall" | "wide" | "square";
};

const TAGS = ["all", "studio", "field", "portrait", "object", "weather"];

const PLATES: Plate[] = [
  { id: "027", title: "Linen at Noon", author: "M. Arai", tag: "studio", mood: "quiet", img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800", ratio: "tall" },
  { id: "031", title: "Concrete Ghost", author: "L. Vogel", tag: "object", mood: "brutal", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800", ratio: "wide" },
  { id: "044", title: "Rainwindow", author: "S. Park", tag: "weather", mood: "tender", img: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=800", ratio: "square" },
  { id: "051", title: "Amber Hours", author: "J. Holm", tag: "field", mood: "saturated", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800", ratio: "tall" },
  { id: "062", title: "Marble Fold", author: "Y. Tan", tag: "object", mood: "quiet", img: "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?auto=format&fit=crop&q=80&w=800", ratio: "square" },
  { id: "078", title: "Velvet Static", author: "N. Cruz", tag: "studio", mood: "weightless", img: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&q=80&w=800", ratio: "wide" },
  { id: "083", title: "Porcelain Mass", author: "R. Okafor", tag: "portrait", mood: "tender", img: "https://images.unsplash.com/photo-1488554378835-f7acf46e6c98?auto=format&fit=crop&q=80&w=800", ratio: "tall" },
  { id: "091", title: "Monsoon", author: "K. Mehta", tag: "weather", mood: "saturated", img: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=800", ratio: "wide" },
  { id: "104", title: "Cathedral", author: "B. Lange", tag: "field", mood: "brutal", img: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&q=80&w=800", ratio: "tall" },
  { id: "117", title: "Smoke Index", author: "F. Russo", tag: "object", mood: "weightless", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=800", ratio: "square" },
  { id: "129", title: "Halo", author: "A. Sato", tag: "portrait", mood: "quiet", img: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800", ratio: "wide" },
  { id: "136", title: "Thread Garden", author: "D. Wei", tag: "studio", mood: "tender", img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800", ratio: "tall" },
];

const SIZE = {
  tall: "row-span-2",
  wide: "col-span-2",
  square: "",
} as const;

export default function ExplorePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const [activeTag, setActiveTag] = useState("all");
  const [hover, setHover] = useState<Plate | null>(null);

  const filtered = useMemo(
    () => (activeTag === "all" ? PLATES : PLATES.filter((p) => p.tag === activeTag)),
    [activeTag]
  );

  useGSAP(
    () => {
      gsap.from(".rise", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.06,
      });
    },
    { scope: rootRef }
  );

  useGSAP(
    () => {
      gsap.from(".plate-card", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "expo.out",
        stagger: { amount: 0.5, from: "start" },
      });
    },
    { dependencies: [activeTag], scope: gridRef }
  );

  const handleMove = (e: React.MouseEvent) => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.25,
      ease: "power3.out",
    });
  };

  return (
    <main
      ref={rootRef}
      onMouseMove={handleMove}
      className="relative min-h-screen overflow-hidden bg-[#f3efe7] text-[#1a1a1a] selection:bg-[#1a1a1a] selection:text-[#f3efe7]"
    >
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.06] mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0,0,0,0.6) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
      />

      {/* trailing cursor preview */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2"
        style={{ opacity: hover ? 1 : 0, transition: "opacity 0.2s" }}
      >
        <div className="rounded-sm bg-[#1a1a1a] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#f3efe7]">
          {hover ? `№${hover.id} · ${hover.author}` : ""}
        </div>
      </div>

      {/* MASTHEAD */}
      <section className="relative z-10 px-8 pt-12 md:px-16 md:pt-16">
        <div className="flex items-start justify-between">
          <div className="rise font-mono text-[11px] uppercase tracking-[0.3em] text-[#1a1a1a]/55">
            The Archive · {filtered.length.toString().padStart(3, "0")} plates on file
          </div>
          <div className="rise font-mono text-[11px] uppercase tracking-[0.3em] text-[#1a1a1a]/55">
            2026 / 05 / 28
          </div>
        </div>

        <h1 className="rise mt-10 font-serif text-7xl leading-[0.9] tracking-[-0.03em] md:text-[10rem]">
          <span className="italic text-[#1a1a1a]/40">other</span>
          <br />
          people&apos;s
          <br />
          <span className="italic">drafts.</span>
        </h1>

        <div className="rise mt-10 max-w-2xl border-t border-[#1a1a1a]/15 pt-6 font-serif text-lg leading-relaxed text-[#1a1a1a]/75 md:text-xl">
          Loose pages from the studio. Hover to inspect, click to remix. Every
          plate carries the wordbook that summoned it — nothing is hidden.
        </div>
      </section>

      {/* FILTER STRIP */}
      <section className="sticky top-0 z-30 mt-16 border-y border-[#1a1a1a]/15 bg-[#f3efe7]/85 px-8 py-4 backdrop-blur md:px-16">
        <div className="flex items-center justify-between gap-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#1a1a1a]/50">
            filter by /
          </div>
          <div className="flex flex-1 items-center justify-center gap-1 overflow-x-auto">
            {TAGS.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTag(t)}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] transition ${
                  activeTag === t
                    ? "bg-[#1a1a1a] text-[#f3efe7]"
                    : "text-[#1a1a1a]/55 hover:text-[#1a1a1a]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-[#1a1a1a]/50 md:block">
            {filtered.length} of {PLATES.length}
          </div>
        </div>
      </section>

      {/* GRID */}
      <section
        ref={gridRef}
        className="relative z-10 px-8 py-14 md:px-16 md:py-20"
      >
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
          {filtered.map((p) => (
            <article
              key={p.id}
              onMouseEnter={() => setHover(p)}
              onMouseLeave={() => setHover(null)}
              className={`plate-card group relative cursor-pointer overflow-hidden bg-[#1a1a1a]/5 ${SIZE[p.ratio]}`}
            >
              <Image
                src={p.img}
                alt={p.title}
                fill
                unoptimized
                className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-[#1a1a1a]/0 transition group-hover:bg-[#1a1a1a]/30" />

              <div className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white opacity-0 transition group-hover:opacity-100">
                №{p.id}
              </div>
              <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <div className="font-serif text-base italic text-white md:text-lg">
                  {p.title}
                </div>
                <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.3em] text-white/80">
                  {p.author} · {p.mood}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <section
        ref={previewRef}
        className="relative z-10 border-t border-[#1a1a1a]/15 px-8 py-14 md:px-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#1a1a1a]/55">
              End of file
            </div>
            <div className="mt-3 font-serif text-3xl italic md:text-4xl">
              Make the next one.
            </div>
          </div>
          <a
            href="/create"
            className="group inline-flex items-center gap-3 rounded-full bg-[#1a1a1a] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.25em] text-[#f3efe7] transition hover:gap-5"
          >
            Open the studio
            <span aria-hidden>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
