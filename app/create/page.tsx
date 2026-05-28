"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";

const DRIFT_WORDS = [
  "silence", "amber", "velvet", "rain", "fracture", "halo",
  "marble", "smoke", "linen", "dusk", "static", "ember",
  "porcelain", "thread", "monsoon", "cathedral", "neon", "wax",
];

const MOODS = ["quiet", "saturated", "weightless", "brutal", "tender"];

export default function CreatePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const summonRef = useRef<HTMLButtonElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const driftLayerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [prompt, setPrompt] = useState("");
  const [mood, setMood] = useState("quiet");
  const [stage, setStage] = useState<"idle" | "summoning" | "revealed">("idle");
  const [draftNo] = useState(() => String(Math.floor(Math.random() * 900) + 100));

  useGSAP(
    () => {
      gsap.from(".rise", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.07,
      });

      gsap.to(caretRef.current, {
        opacity: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "steps(1)",
      });

      const words = gsap.utils.toArray<HTMLSpanElement>(".drift-word");
      words.forEach((w) => {
        gsap.to(w, {
          x: `+=${gsap.utils.random(-60, 60)}`,
          y: `+=${gsap.utils.random(-40, 40)}`,
          rotation: gsap.utils.random(-8, 8),
          duration: gsap.utils.random(8, 14),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: gsap.utils.random(0, 3),
        });
      });

      gsap.to(ringRef.current, {
        rotate: 360,
        duration: 22,
        repeat: -1,
        ease: "none",
      });
    },
    { scope: rootRef }
  );

  // pulse the summon button when prompt becomes valid
  useEffect(() => {
    if (!summonRef.current) return;
    gsap.to(summonRef.current, {
      scale: prompt.trim() && stage === "idle" ? 1 : 0.92,
      opacity: prompt.trim() && stage === "idle" ? 1 : 0.55,
      duration: 0.35,
      ease: "expo.out",
    });
  }, [prompt, stage]);

  const insertWord = (w: string) => {
    if (stage !== "idle") return;
    const next = prompt ? `${prompt.trim()} ${w}` : w;
    setPrompt(next);
    inputRef.current?.focus();
    // little kick on the headline
    gsap.fromTo(
      headlineRef.current,
      { letterSpacing: "-0.04em" },
      { letterSpacing: "-0.02em", duration: 0.5, ease: "expo.out" }
    );
  };

  const summon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || stage !== "idle") return;
    setStage("summoning");

    const tl = gsap.timeline();

    // All drifting words rush toward the canvas center
    tl.to(".drift-word", {
      x: () => (canvasRef.current?.offsetLeft ?? 0) + 200,
      y: () => (canvasRef.current?.offsetTop ?? 0) + 200,
      opacity: 0,
      scale: 0.4,
      duration: 1.2,
      ease: "power3.in",
      stagger: { amount: 0.4, from: "random" },
    });

    tl.to(
      headlineRef.current,
      { y: -10, opacity: 0.35, duration: 0.6, ease: "power2.out" },
      "<0.1"
    );

    tl.to(
      ringRef.current,
      { scale: 6, opacity: 0, duration: 1.0, ease: "expo.out" },
      "<"
    );

    tl.fromTo(
      canvasRef.current,
      { autoAlpha: 0, scale: 0.6, filter: "blur(40px)" },
      {
        autoAlpha: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.4,
        ease: "expo.out",
        onStart: () => setStage("revealed"),
      },
      "-=0.5"
    );
  };

  const reset = () => {
    setStage("idle");
    setPrompt("");
    gsap.set(".drift-word", { clearProps: "all" });
    gsap.set(headlineRef.current, { clearProps: "all" });
    gsap.set(ringRef.current, { clearProps: "all" });
    gsap.set(canvasRef.current, { autoAlpha: 0 });
  };

  return (
    <main
      ref={rootRef}
      className="relative min-h-screen overflow-hidden bg-[#f3efe7] text-[#1a1a1a] selection:bg-[#1a1a1a] selection:text-[#f3efe7]"
    >
      {/* paper grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0,0,0,0.6) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
      />

      {/* drifting words */}
      <div
        ref={driftLayerRef}
        aria-hidden={stage !== "idle"}
        className="pointer-events-auto absolute inset-0 z-10"
      >
        {DRIFT_WORDS.map((w, i) => {
          const top = (i * 53) % 88 + 6;
          const left = (i * 37) % 92 + 4;
          const size = 11 + ((i * 7) % 10);
          return (
            <span
              key={w}
              onClick={() => insertWord(w)}
              className="drift-word absolute cursor-pointer font-serif italic text-[#1a1a1a]/35 transition-colors hover:text-[#1a1a1a]"
              style={{
                top: `${top}%`,
                left: `${left}%`,
                fontSize: `${size}px`,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>

      {/* top meta row */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-10 md:px-12">
        <div className="rise font-mono text-[11px] uppercase tracking-[0.3em] text-[#1a1a1a]/55">
          Draft №{draftNo} · 2026.05.28
        </div>
        <div className="rise flex items-center gap-1 rounded-full border border-[#1a1a1a]/15 bg-[#f3efe7]/60 p-1 backdrop-blur">
          {MOODS.map((m) => (
            <button
              key={m}
              onClick={() => setMood(m)}
              className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition ${
                mood === m
                  ? "bg-[#1a1a1a] text-[#f3efe7]"
                  : "text-[#1a1a1a]/60 hover:text-[#1a1a1a]"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* the headline — also the prompt */}
      <section className="relative z-20 mx-auto flex min-h-[60vh] w-full max-w-7xl flex-col justify-center px-6 py-16 md:px-12">
        <p className="rise mb-6 font-mono text-[11px] uppercase tracking-[0.35em] text-[#1a1a1a]/50">
          — Today I want to paint —
        </p>

        <h1
          ref={headlineRef}
          onClick={() => inputRef.current?.focus()}
          className="rise relative cursor-text font-serif text-5xl leading-[1.05] tracking-[-0.02em] md:text-7xl lg:text-[88px]"
        >
          {prompt || (
            <span className="text-[#1a1a1a]/30">
              something I&apos;ve never seen before
            </span>
          )}
          <span
            ref={caretRef}
            className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] bg-[#1a1a1a] align-middle"
          />
        </h1>

        {/* invisible input that captures the text */}
        <input
          ref={inputRef}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={stage !== "idle"}
          autoFocus
          aria-label="Prompt"
          className="sr-only"
        />

        <form onSubmit={summon} className="rise mt-14 flex items-end justify-between gap-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#1a1a1a]/50">
            <span className="text-[#1a1a1a]">{prompt.length}</span> / 240 chars
            <span className="mx-3 text-[#1a1a1a]/30">·</span>
            mood: <span className="text-[#1a1a1a]">{mood}</span>
            <span className="mx-3 text-[#1a1a1a]/30">·</span>
            tap any drifting word to weave it in
          </div>

          <button
            ref={summonRef}
            type="submit"
            disabled={!prompt.trim() || stage !== "idle"}
            className="relative grid h-24 w-24 place-items-center rounded-full bg-[#1a1a1a] text-[#f3efe7] disabled:cursor-not-allowed md:h-28 md:w-28"
          >
            <span
              ref={ringRef}
              aria-hidden
              className="absolute inset-[-10px] rounded-full border border-dashed border-[#1a1a1a]/60"
            />
            <span className="font-serif text-sm italic md:text-base">summon</span>
          </button>
        </form>
      </section>

      {/* footer rule */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="rise h-px w-full bg-[#1a1a1a]/15" />
        <div className="rise mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-[#1a1a1a]/40">
          <span>painter / studio</span>
          <span>{stage === "idle" ? "awaiting input" : stage === "summoning" ? "summoning…" : "revealed"}</span>
        </div>
      </div>

      {/* reveal canvas overlay */}
      <div
        ref={canvasRef}
        className="invisible fixed inset-0 z-30 flex items-center justify-center bg-[#1a1a1a] p-6 opacity-0 md:p-12"
        style={{ visibility: "hidden" }}
      >
        <div className="relative h-full w-full max-w-6xl overflow-hidden rounded-2xl">
          <Image
            src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1600&ixlib=rb-4.0.3"
            alt="Generated"
            fill
            unoptimized
            className="object-cover"
          />
          <div className="absolute left-6 top-6 max-w-md font-serif text-2xl italic leading-tight text-white/95 drop-shadow-lg md:text-3xl">
            “{prompt}”
          </div>
          <div className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-[0.3em] text-white/80">
            Draft №{draftNo} · mood / {mood}
          </div>
          <button
            onClick={reset}
            className="absolute bottom-6 right-6 rounded-full border border-white/40 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-white transition hover:bg-white hover:text-[#1a1a1a]"
          >
            begin again
          </button>
        </div>
      </div>
    </main>
  );
}
