"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Sparkles, Settings2 } from "lucide-react";
import Image from "next/image";

export default function CreatePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState("");

  useGSAP(
    () => {
      gsap.fromTo(
        ".create-element",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out" },
      );
    },
    { scope: containerRef },
  );

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setIsGenerating(true);
    // Mock the generation for now
    setTimeout(() => setIsGenerating(false), 3000);
  };

  return (
    <main
      ref={containerRef}
      className="min-h-screen bg-[#FAFAFA] pt-32 px-6 flex flex-col items-center"
    >
      {/* Workspace Header */}
      <div className="w-full max-w-5xl mb-12 text-center create-element">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 mb-4">
          Creation Studio
        </h1>
        <p className="text-gray-500 font-light max-w-xl mx-auto">
          Transform your words into breathtaking visuals.
        </p>
      </div>

      {/* Input Area */}
      <div className="w-full max-w-3xl create-element z-10 relative">
        <form
          onSubmit={handleGenerate}
          className="relative bg-white/60 backdrop-blur-xl border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem] p-2 transition-all duration-300 focus-within:shadow-[0_8px_30px_rgb(0,0,0,0.08)] focus-within:bg-white/90"
        >
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe what you want to see... e.g. A futuristic city bathed in neon light"
            className="w-full h-32 bg-transparent outline-none resize-none p-6 text-gray-800 placeholder-gray-400 text-lg leading-relaxed rounded-3xl"
          ></textarea>

          <div className="flex justify-between items-center px-4 pb-2">
            <button
              type="button"
              className="text-gray-400 hover:text-gray-700 transition duration-300 flex items-center gap-2 text-sm ml-2"
            >
              <Settings2 className="w-5 h-5" />
              <span>Settings</span>
            </button>
            <button
              type="submit"
              disabled={isGenerating || !prompt.trim()}
              className="bg-gray-900 text-white px-8 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-black transition-all hover:scale-[1.02] disabled:opacity-40 disabled:hover:scale-100"
            >
              {isGenerating ? "Synthesizing..." : "Generate"}
              {!isGenerating && <Sparkles className="w-4 h-4" />}
            </button>
          </div>
        </form>
      </div>

      {/* Canvas Area */}
      <div className="w-full max-w-5xl mt-12 create-element flex-1 flex flex-col mb-12">
        <div className="flex-1 w-full border border-dashed border-gray-200 rounded-[2.5rem] bg-white/40 backdrop-blur-sm flex items-center justify-center min-h-[500px] overflow-hidden relative shadow-sm">
          {isGenerating ? (
            <div className="flex flex-col items-center text-gray-400 gap-4">
              <div className="w-10 h-10 border-2 border-gray-200 border-t-[#7C6CFF] rounded-full animate-spin" />
              <p className="text-sm tracking-widest uppercase font-medium animate-pulse">
                INITIALIZING...
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center text-gray-300 gap-4">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="opacity-40"
              >
                <path
                  d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 13.5L8 10L14 14.5L17 13L21 16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" />
              </svg>
              <p className="text-sm font-light tracking-wide">
                YOUR CANVAS IS EMPTY
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
