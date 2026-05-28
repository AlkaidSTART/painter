"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".hero-text", {
        y: 40,
        opacity: 0,
        filter: "blur(20px)",
        duration: 1.8,
        stagger: 0.15,
      }).from(
        ".floating-img",
        {
          scale: 0.8,
          opacity: 0,
          y: 40,
          filter: "blur(20px)",
          duration: 1.8,
          stagger: 0.15,
        },
        "-=1.4"
      );

      gsap.to(".floating-img-1", {
        y: "-=15",
        rotation: 2,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".floating-img-2", {
        y: "+=20",
        rotation: -2,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".floating-img-3", {
        y: "-=10",
        rotation: 3,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".bg-glow", {
        scale: 1.2,
        opacity: 0.8,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      
      // Parallax scroll effect
      gsap.to(".hero-content", {
        y: "20%",
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FAFAFA] pt-32 pb-20"
    >
      <div className="bg-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-[#7C6CFF]/20 via-[#6AA6FF]/10 to-transparent rounded-full blur-[100px] opacity-40 pointer-events-none" />

      <div className="hero-content container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="max-w-2xl">
          <div className="hero-text inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/5 border border-black/10 text-xs font-semibold uppercase tracking-widest text-[#7C6CFF] mb-6 shadow-sm backdrop-blur-md">
            <span>✨ Introducing Painter 2.0</span>
          </div>
          <h1 className="hero-text text-6xl md:text-8xl font-semibold tracking-tighter text-gray-900 leading-[1.05] mb-6">
            Imagine it. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C6CFF] to-[#6AA6FF]">
              Generate it.
            </span>
          </h1>
          <p className="hero-text text-lg md:text-xl text-gray-500 mb-10 leading-relaxed font-light text-balance max-w-lg">
            Premium AI image generation that bridges the gap between thought and
            creation. Soft, precise, and uniquely yours.
          </p>
          <div className="hero-text flex flex-wrap items-center gap-4">
            <button className="px-8 py-4 bg-gray-900 text-white rounded-full font-medium transition-all duration-300 hover:bg-gray-800 hover:scale-105 active:scale-95 shadow-xl shadow-gray-200/50">
              Start Creating
            </button>
            <button className="px-8 py-4 bg-white/40 backdrop-blur-md border border-gray-200/80 text-gray-900 rounded-full font-medium transition-all duration-300 hover:bg-white hover:shadow-lg hover:scale-105 active:scale-95">
              View Gallery
            </button>
          </div>
        </div>

        <div className="relative h-[600px] w-full hidden lg:block">
          <div className="floating-img floating-img-1 absolute top-10 left-0 w-64 h-80 rounded-[2rem] overflow-hidden shadow-2xl shadow-gray-300/40 z-10 border border-white/60">
            <Image
              src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3"
              alt="Abstract gradient"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
          <div className="floating-img floating-img-2 absolute top-32 right-0 w-72 h-[380px] rounded-[2rem] overflow-hidden shadow-2xl shadow-gray-300/40 z-20 backdrop-blur-md border border-white/80">
            <Image
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3"
              alt="Abstract shapes"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
          <div className="floating-img floating-img-3 absolute -bottom-4 left-16 w-56 h-64 rounded-[2rem] overflow-hidden shadow-2xl shadow-gray-300/40 z-30 border border-white/60">
            <Image
              src="https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3"
              alt="Dark modern shapes"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
