"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Mail, Lock, ArrowRight, Hexagon } from "lucide-react";

export default function LoginPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const orbsRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useGSAP(
    () => {
      gsap.to(".glow-orb-1", {
        y: "random(-100, 100)",
        x: "random(-100, 100)",
        scale: "random(0.8, 1.2)",
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".glow-orb-2", {
        y: "random(-100, 100)",
        x: "random(-100, 100)",
        scale: "random(0.8, 1.2)",
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2,
      });

      gsap.fromTo(
        ".svg-path",
        { strokeDasharray: "1000", strokeDashoffset: "1000" },
        {
          strokeDashoffset: "0",
          duration: 3,
          ease: "power2.inOut",
          stagger: 0.2,
        },
      );

      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power4.out" },
      );

      gsap.fromTo(
        ".form-reveal",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          delay: 0.4,
        },
      );
    },
    { scope: containerRef },
  );

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    const xPos = (clientX / innerWidth - 0.5) * 2;
    const yPos = (clientY / innerHeight - 0.5) * 2;

    gsap.to(cardRef.current, {
      rotateY: xPos * 10,
      rotateX: -yPos * 10,
      translateZ: 20,
      transformPerspective: 1000,
      ease: "power2.out",
      duration: 0.5,
    });

    gsap.to(orbsRef.current, {
      x: xPos * -30,
      y: yPos * -30,
      ease: "power2.out",
      duration: 1,
    });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      translateZ: 0,
      ease: "power3.out",
      duration: 1,
    });
    gsap.to(orbsRef.current, {
      x: 0,
      y: 0,
      ease: "power3.out",
      duration: 1,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen bg-[#FAFAFA] flex-col items-center justify-center overflow-hidden font-sans"
    >
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-gray-900"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <path
            className="svg-path"
            d="M -100 200 C 300 100 500 800 1200 400"
            fill="none"
            stroke="#7C6CFF"
            strokeWidth="2"
            style={{ mixBlendMode: "multiply" }}
          />
          <path
            className="svg-path"
            d="M -100 600 C 400 800 600 100 1200 500"
            fill="none"
            stroke="#6AA6FF"
            strokeWidth="2"
            style={{ mixBlendMode: "multiply" }}
          />
        </svg>
      </div>

      <div
        ref={orbsRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="glow-orb-1 absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-gradient-to-tr from-[#7C6CFF]/20 to-transparent rounded-full blur-[80px]" />
        <div className="glow-orb-2 absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] bg-gradient-to-bl from-[#6AA6FF]/20 to-transparent rounded-full blur-[100px]" />
      </div>

      <div
        style={{ perspective: "1200px" }}
        className="z-10 w-full px-4 sm:px-6 flex justify-center"
      >
        <div
          ref={cardRef}
          className="relative w-full max-w-sm bg-white/70 backdrop-blur-3xl border border-white/80 shadow-[0_8px_32px_rgba(0,0,0,0.04)] rounded-2xl p-8 sm:p-10 transform-gpu"
        >
          <div className="absolute inset-0 rounded-2xl border border-white/50 pointer-events-none mix-blend-overlay"></div>

          <div className="form-reveal flex justify-center mb-6">
            <div className="w-12 h-12 rounded-xl bg-gray-900 flex items-center justify-center shadow-md relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#7C6CFF]/40 to-[#6AA6FF]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <Hexagon className="w-6 h-6 text-white" />
            </div>
          </div>

          <div className="form-reveal text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              Welcome back
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              Enter your credentials to continue.
            </p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="form-reveal space-y-1.5">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors group-focus-within:text-[#7C6CFF]">
                  <Mail className="w-4 h-4 text-gray-400 group-focus-within:text-[#7C6CFF] transition-colors" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/50 border border-gray-200 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C6CFF]/20 focus:border-[#7C6CFF] transition-all"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="form-reveal space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-gray-400 group-focus-within:text-[#7C6CFF] transition-colors" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/50 border border-gray-200 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C6CFF]/20 focus:border-[#7C6CFF] transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="form-reveal group relative w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-transparent rounded-lg text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Sign In
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
            </button>
          </form>

          <div className="form-reveal mt-6 text-center">
            <p className="text-sm text-gray-500">
              Don&apos;t have an account?{" "}
              <a href="#" className="font-medium text-gray-900 hover:underline">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
