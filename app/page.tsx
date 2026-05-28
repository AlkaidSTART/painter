"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const PLATES = [
  {
    no: "I.",
    title: "The Quiet Atelier",
    body: "Begin in silence. The page is paper, the cursor a pencil. Whatever you whisper here becomes pigment.",
    img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1200",
  },
  {
    no: "II.",
    title: "A Vocabulary of Light",
    body: "Eighteen wandering words drift across the canvas. Catch them, weave them, watch the sentence become an image.",
    img: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=1200",
  },
  {
    no: "III.",
    title: "Plates from the Studio",
    body: "Every draft is numbered, dated, archived. Wander through other people's mistakes and miracles.",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
  },
];

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".rise", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.08,
      });

      gsap.from(".issue-mark", {
        scale: 0.6,
        opacity: 0,
        duration: 1.4,
        ease: "expo.out",
        delay: 0.3,
      });
      gsap.to(".issue-mark", {
        rotation: 360,
        duration: 40,
        repeat: -1,
        ease: "none",
      });

      // letter-by-letter shimmer on the masthead
      const letters = gsap.utils.toArray<HTMLSpanElement>(".mast-letter");
      gsap.from(letters, {
        y: 80,
        opacity: 0,
        skewY: 6,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.04,
        delay: 0.2,
      });

      // plates scroll-in
      gsap.utils.toArray<HTMLElement>(".plate").forEach((p) => {
        const img = p.querySelector(".plate-img");
        const text = p.querySelectorAll(".plate-text");

        gsap.from(img, {
          y: 80,
          opacity: 0,
          scale: 0.92,
          filter: "blur(20px)",
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: p, start: "top 80%" },
        });

        gsap.from(text, {
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: p, start: "top 75%" },
        });

        if (img) {
          gsap.to(img, {
            yPercent: -12,
            ease: "none",
            scrollTrigger: {
              trigger: p,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });
    },
    { scope: rootRef }
  );

  const masthead = "Painter".split("");

  return (
    <main
      ref={rootRef}
      className="min-h-screen overflow-hidden bg-[#f3efe7] text-[#1a1a1a] selection:bg-[#1a1a1a] selection:text-[#f3efe7]"
    >
      {/* paper grain */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.06] mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0,0,0,0.6) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
      />

      {/* COVER */}
      <section className="relative z-10 px-8 pt-12 md:px-16 md:pt-16">
        <div className="flex items-start justify-between">
          <div className="rise font-mono text-[11px] uppercase tracking-[0.3em] text-[#1a1a1a]/55">
            Vol. 04 · Issue №27 · 2026
          </div>
          <div ref={markRef} className="issue-mark relative h-16 w-16">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <defs>
                <path
                  id="circle"
                  d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
                />
              </defs>
              <text className="fill-[#1a1a1a] font-mono text-[9px] uppercase tracking-[0.3em]">
                <textPath href="#circle">
                  painter studio · the editorial ai ·{" "}
                </textPath>
              </text>
              <circle cx="50" cy="50" r="3" className="fill-[#1a1a1a]" />
            </svg>
          </div>
        </div>

        {/* masthead */}
        <h1 className="mt-10 font-serif text-[18vw] leading-[0.85] tracking-[-0.04em] md:text-[14vw]">
          {masthead.map((l, i) => (
            <span key={i} className="mast-letter inline-block">
              {l}
            </span>
          ))}
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-10 border-t border-[#1a1a1a]/15 pt-8 md:grid-cols-12">
          <div className="rise md:col-span-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[#1a1a1a]/55">
            Inside →
          </div>
          <p className="rise md:col-span-6 font-serif text-2xl leading-snug md:text-3xl">
            A slow, deliberate way to make pictures with a machine. No
            dashboards, no toolbars — only the page, the word, and the wait.
          </p>
          <div className="rise flex items-end justify-start gap-3 md:col-span-4 md:justify-end">
            <Link
              href="/create"
              className="group inline-flex items-center gap-3 rounded-full bg-[#1a1a1a] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.25em] text-[#f3efe7] transition hover:gap-5"
            >
              Open the studio
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CONTENTS */}
      <section className="relative z-10 mt-32 px-8 md:px-16">
        <div className="rise mb-10 flex items-baseline justify-between">
          <h2 className="font-serif text-3xl italic md:text-4xl">Contents</h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#1a1a1a]/50">
            Three plates
          </span>
        </div>

        <div className="space-y-32 pb-32">
          {PLATES.map((p, i) => (
            <article
              key={p.no}
              className={`plate grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-16 ${
                i % 2 === 1 ? "md:[&>.plate-figure]:order-2" : ""
              }`}
            >
              <figure className="plate-figure relative md:col-span-7">
                <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-[#1a1a1a]/5">
                  <div className="plate-img absolute inset-[-10%]">
                    <Image
                      src={p.img}
                      alt={p.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                </div>
                <figcaption className="plate-text mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-[#1a1a1a]/55">
                  <span>Plate {p.no}</span>
                  <span>filed under / studio</span>
                </figcaption>
              </figure>

              <div className="md:col-span-5">
                <div className="plate-text font-mono text-[11px] uppercase tracking-[0.3em] text-[#1a1a1a]/55">
                  Chapter {p.no}
                </div>
                <h3 className="plate-text mt-3 font-serif text-4xl leading-tight tracking-[-0.02em] md:text-5xl">
                  {p.title}
                </h3>
                <p className="plate-text mt-5 max-w-md font-serif text-lg leading-relaxed text-[#1a1a1a]/75">
                  {p.body}
                </p>
                <div className="plate-text mt-8 h-px w-16 bg-[#1a1a1a]/40" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* COLOPHON */}
      <section className="relative z-10 border-t border-[#1a1a1a]/15 px-8 py-14 md:px-16">
        <div className="grid grid-cols-2 gap-8 font-mono text-[10px] uppercase tracking-[0.3em] text-[#1a1a1a]/55 md:grid-cols-4">
          <div>
            <div className="text-[#1a1a1a]">Editor</div>
            <div className="mt-2">you, today</div>
          </div>
          <div>
            <div className="text-[#1a1a1a]">Typeset in</div>
            <div className="mt-2">serif & mono</div>
          </div>
          <div>
            <div className="text-[#1a1a1a]">Pressed on</div>
            <div className="mt-2">2026 / 05 / 28</div>
          </div>
          <div>
            <div className="text-[#1a1a1a]">Next issue</div>
            <div className="mt-2">whenever you write it</div>
          </div>
        </div>
      </section>
    </main>
  );
}
