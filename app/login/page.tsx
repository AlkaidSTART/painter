"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Mail } from "lucide-react";

export default function LoginPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Left column floating artwork animation
      gsap.to(".float-shape-1", {
        y: "random(-40, 40)",
        x: "random(-40, 40)",
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".float-shape-2", {
        y: "random(-50, 50)",
        x: "random(-50, 50)",
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });

      // Right column glass panel entry animation
      gsap.fromTo(
        ".glass-panel",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
      );

      gsap.fromTo(
        ".form-element",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          delay: 0.3,
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="flex min-h-screen bg-[#FAFAFA] flex-col lg:flex-row overflow-hidden"
    >
      {/* Left Column: Visual Brand Area */}
      <div className="relative flex-1 hidden lg:flex items-center justify-center overflow-hidden bg-white">
        {/* Animated Background Glows */}
        <div className="absolute inset-0 bg-[#FAFAFA]">
          <div className="float-shape-1 absolute top-1/4 left-1/4 w-96 h-96 bg-[#7C6CFF] rounded-full mix-blend-multiply filter blur-[120px] opacity-70"></div>
          <div className="float-shape-2 absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] bg-[#6AA6FF] rounded-full mix-blend-multiply filter blur-[120px] opacity-70"></div>
          <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]"></div>{" "}
          {/* Overlay to soften */}
        </div>

        {/* Floating Brand Elements / Artwork */}
        <div className="relative z-10 text-center max-w-lg p-8 right-panel-exclude form-element">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
            Imagine Without Limits
          </h1>
          <p className="text-xl text-gray-700">
            Dive into the next generation of AI image generation. Seamlessly
            create, edit, and explore your ideas.
          </p>
        </div>
      </div>

      {/* Right Column: Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative z-10 shadow-[-20px_0_40px_rgba(0,0,0,0.05)] lg:bg-transparent bg-[#FAFAFA]">
        {/* Mobile background (fallback) */}
        <div className="absolute inset-0 lg:hidden overflow-hidden pointer-events-none">
          <div className="float-shape-1 absolute top-0 -left-1/4 w-64 h-64 bg-[#7C6CFF] rounded-full mix-blend-multiply filter blur-[100px] opacity-60"></div>
          <div className="float-shape-2 absolute bottom-0 -right-1/4 w-64 h-64 bg-[#6AA6FF] rounded-full mix-blend-multiply filter blur-[100px] opacity-60"></div>
        </div>

        {/* Glassmorphism Card */}
        <div className="glass-panel relative w-full max-w-md bg-[rgba(255,255,255,0.65)] backdrop-blur-2xl border border-white/30 shadow-2xl rounded-3xl p-8 sm:p-10">
          <div className="form-element flex justify-center mb-8">
            {/* Logo placeholder */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7C6CFF] to-[#6AA6FF] flex items-center justify-center shadow-inner">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2L2 22H22L12 2Z" fill="white" />
              </svg>
            </div>
          </div>

          <div className="text-center mb-10 form-element">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome Back
            </h2>
            <p className="text-sm text-gray-500">
              Sign in to continue your creative journey.
            </p>
          </div>

          <div className="space-y-4">
            {/* OAuth Buttons */}
            <button className="form-element w-full flex items-center justify-center gap-3 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all rounded-xl py-3 px-4 font-medium shadow-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </button>
            <button className="form-element w-full flex items-center justify-center gap-3 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all rounded-xl py-3 px-4 font-medium shadow-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              Continue with GitHub
            </button>

            <div className="form-element relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-[rgba(255,255,255,0.65)] backdrop-blur-md rounded-full text-gray-400">
                  or
                </span>
              </div>
            </div>

            {/* Magic Link Form */}
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="form-element">
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C6CFF]/50 focus:border-[#7C6CFF] transition-all"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="form-element w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-semibold text-white bg-gradient-to-r from-[#7C6CFF] to-[#6AA6FF] hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#7C6CFF]"
              >
                Send Magic Link
              </button>
            </form>
          </div>

          <div className="mt-8 text-center form-element">
            <p className="text-xs text-gray-500">
              By continuing, you agree to our{" "}
              <a
                href="#"
                className="font-medium text-[#7C6CFF] hover:text-[#6AA6FF]"
              >
                Terms of Service
              </a>{" "}
              and{" "}
              <a
                href="#"
                className="font-medium text-[#7C6CFF] hover:text-[#6AA6FF]"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
