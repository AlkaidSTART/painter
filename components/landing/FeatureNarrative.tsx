"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const features = [
  {
    title: "Generate",
    description:
      "Type your vision. Our advanced models construct pixel-perfect artistry in seconds, interpreting nuance like never before.",
    color: "from-[#7C6CFF]/20 to-[#6AA6FF]/5",
    img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Remix",
    description:
      "Tweak compositions, alter lighting, and iterate flawlessly. Keep the essence, refine the details.",
    color: "from-[#6AA6FF]/20 to-[#7C6CFF]/5",
    img: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Share",
    description:
      "Export in ultra-high resolution. Publish to the community or embed instantly into your own workflow.",
    color: "from-gray-200/50 to-[#6AA6FF]/5",
    img: "https://images.unsplash.com/photo-1618005192384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
  },
];

export default function FeatureNarrative() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>(".feature-panel");

      panels.forEach((panel) => {
        const textElements = panel.querySelectorAll(".feature-text");
        const imageWrapper = panel.querySelector(".feature-image-wrapper");
        const imgContainer = panel.querySelector(".img-parallax");

        // Reveal animation for text and images
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: panel,
            start: "top 80%",
            end: "top 40%",
            scrub: 1.5,
          },
        });

        tl.fromTo(
          imageWrapper,
          { opacity: 0, scale: 0.9, filter: "blur(15px)", y: 60 },
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            y: 0,
            ease: "power3.out",
          },
        ).fromTo(
          textElements,
          { opacity: 0, y: 40, filter: "blur(10px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            stagger: 0.1,
            ease: "power3.out",
          },
          "<0.2",
        );

        // Smooth continuous parallax for the image inside the container
        if (imgContainer) {
          gsap.fromTo(
            imgContainer,
            { y: "-15%" },
            {
              y: "15%",
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="py-24 bg-[#FAFAFA] relative overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-black/5 border border-black/10 text-sm font-medium tracking-widest text-gray-600 mb-6 shadow-sm">
            <span>PERFORMANCE</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter text-gray-900 mb-8">
            A seamless workflow
          </h2>
          <p className="text-xl md:text-2xl text-gray-500 font-light text-balance leading-relaxed">
            We’ve removed the friction between imagination and reality. Build
            faster, create better.
          </p>
        </div>

        <div className="space-y-24">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`feature-panel flex flex-col md:flex-row gap-12 lg:gap-16 items-center ${
                idx % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Graphic Side */}
              <div className="feature-image-wrapper w-full md:w-1/2 aspect-video rounded-[2.5rem] bg-gradient-to-br border border-white/60 flex items-center justify-center p-4 relative overflow-hidden backdrop-blur-2xl shadow-2xl shadow-gray-200/50">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-40`}
                />
                <div className="w-full h-full relative rounded-[2rem] overflow-hidden shadow-inner border border-white/40">
                  <div className="img-parallax w-full h-[130%] -top-[15%] relative">
                    <Image
                      src={feature.img}
                      alt={feature.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Text Narrative */}
              <div className="w-full md:w-1/2 space-y-6">
                <div className="feature-text inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white border border-gray-200 text-gray-600 text-sm font-medium tracking-widest shadow-sm">
                  Step 0{idx + 1}
                </div>
                <h3 className="feature-text text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900">
                  {feature.title}
                </h3>
                <p className="feature-text text-lg md:text-xl text-gray-500 font-light leading-relaxed text-balance">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
