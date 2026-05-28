"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Sparkles, ArrowRight } from "lucide-react";

const placeholders = [
  "A cinematic cyberpunk city at midnight...",
  "Anime girl in watercolor style, pastel colors...",
  "Hyper-realistic portrait of a cyborg astronaut...",
  "A cozy cabin in the woods, snowy night, photorealistic...",
  "Oil painting of a majestic lion wearing a crown...",
];

export default function PromptCenter() {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useGSAP(
    () => {
      if (!textRef.current) return;
      const tl = gsap.timeline({ repeat: -1 });

      placeholders.forEach((_, index) => {
        tl.to(textRef.current, {
          y: -15,
          opacity: 0,
          duration: 0.4,
          ease: "power2.in",
          onComplete: () => {
            setCurrentIndex((prev) => (prev + 1) % placeholders.length);
          },
        })
          .set(textRef.current, { y: 15 })
          .to(textRef.current, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            delay: 0.1,
          })
          .to({}, { duration: 3.5 }); // hold for reading
      });
    },
    { scope: container },
  );

  return (
    <div ref={container} className="w-full max-w-3xl mx-auto px-4 z-50">
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-200 via-indigo-100 to-purple-200 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200" />

        {/* Input container */}
        <div className="relative flex items-center bg-white/70 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl px-6 py-4 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
          <Sparkles className="w-6 h-6 text-indigo-400 mr-4 shrink-0" />

          <div className="flex-1 relative h-6 overflow-hidden">
            <input
              type="text"
              className="w-full h-full bg-transparent outline-none text-gray-800 placeholder-transparent z-10 relative"
            />
            {/* The animated placeholder */}
            <span
              ref={textRef}
              className="absolute left-0 top-0 h-full text-gray-400 pointer-events-none flex items-center"
            >
              {placeholders[currentIndex]}
            </span>
          </div>

          <button className="ml-4 bg-[#111] text-white p-2.5 rounded-xl flex items-center justify-center hover:scale-105 hover:bg-black transition-all duration-300">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
