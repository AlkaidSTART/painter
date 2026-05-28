"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Blur reveal for text elements
      gsap.fromTo(
        ".hero-text",
        { opacity: 0, filter: "blur(12px)", y: 30 },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
        },
      );

      // Floating animation for images (parallax style)
      gsap.to(".floating-img", {
        y: -20,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.4,
      });

      // Radial gradient glow background
      gsap.to(".bg-glow", {
        scale: 1.1,
        opacity: 0.7,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FAFAFA] pt-32 pb-20"
    >
      {/* Background Soft Glow */}
      <div className="bg-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#7C6CFF]/20 to-[#6AA6FF]/20 rounded-full blur-[100px] opacity-40 pointer-events-none" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Side: Text */}
        <div className="max-w-2xl">
          <h1 className="hero-text text-5xl md:text-7xl font-semibold tracking-tight text-gray-900 leading-tight mb-6 mt-10 lg:mt-0">
            Imagine it. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C6CFF] to-[#6AA6FF]">
              Generate it.
            </span>
          </h1>
          <p className="hero-text text-lg md:text-xl text-gray-500 mb-10 leading-relaxed font-light">
            Premium AI image generation that bridges the gap between thought and
            creation. Soft, precise, and uniquely yours.
          </p>
          <div className="hero-text flex flex-wrap items-center gap-4">
            <button className="px-8 py-4 bg-gray-900 text-white rounded-full font-medium transition duration-300 hover:bg-gray-800 shadow-xl shadow-gray-200/50">
              Start Creating
            </button>
            <button className="px-8 py-4 bg-white/40 backdrop-blur-md border border-gray-200/80 text-gray-700 rounded-full font-medium transition duration-300 hover:bg-white hover:shadow-sm">
              View Gallery
            </button>
          </div>
        </div>

        {/* Right Side: Floating AI Artwork Grid */}
        <div className="relative h-[600px] w-full hidden lg:block">
          <div className="floating-img absolute top-10 left-0 w-64 h-80 rounded-[2rem] overflow-hidden shadow-2xl shadow-[#7C6CFF]/10 z-10 border border-white/50">
            <img
              src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3"
              alt="Abstract gradient"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="floating-img absolute top-32 right-0 w-72 h-[380px] rounded-[2rem] overflow-hidden shadow-2xl shadow-[#6AA6FF]/10 z-20 backdrop-blur-md border border-white/60">
            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3"
              alt="Abstract shapes"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="floating-img absolute -bottom-4 left-16 w-56 h-64 rounded-[2rem] overflow-hidden shadow-2xl shadow-[#7C6CFF]/10 z-30 border border-white/50">
            <img
              src="https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3"
              alt="Dark modern shapes"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
